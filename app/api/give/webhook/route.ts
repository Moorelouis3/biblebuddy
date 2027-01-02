import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import {
  GIVE_LIFETIME_MIN_CENTS_DEFAULT,
  activateRecurring,
  endRecurring,
  grantForAmount,
  grantOneTime,
  revokeOneTime,
} from "@/lib/give/entitlements";

/**
 * Stripe webhook for Bible Buddy Give (single membership; Louis, Jan 1 2027).
 *
 * The ONLY automatic writer of membership state. Everything goes through
 * lib/give/entitlements, so a later Apple IAP handler behaves identically.
 *
 * Handled events:
 * - checkout.session.completed   subscription -> recurring membership on
 *                                payment      -> prepaid months / lifetime
 * - customer.subscription.updated / .deleted  -> recurring follows Stripe,
 *                                falling back to banked prepaid time
 * - charge.refunded              -> takes back exactly that payment's grant
 *
 * Duplicate-delivery protection: every grant first inserts into
 * give_payments, whose unique stripe_event_id / stripe_session_id reject
 * a second delivery — no insert, no grant. Benefits are only granted on
 * events Stripe has signature-verified and marked paid.
 *
 * Guest payments: a checkout made while signed out has no user id; the
 * row is stored unclaimed with the payer's email and granted when the
 * account with that (verified) email next loads its membership status.
 *
 * Inert until STRIPE_WEBHOOK_SECRET exists in env AND the endpoint is
 * registered in the Stripe dashboard (launch-day setup, Notion page 05).
 */

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

type Db = NonNullable<ReturnType<typeof admin>>;

async function userIdForCustomer(db: Db, customerId: string): Promise<string | null> {
  const { data } = await db.from("profile_stats").select("user_id").eq("stripe_customer_id", customerId).maybeSingle();
  return (data?.user_id as string | undefined) ?? null;
}

/** Insert the ledger row; false means this event/session was already handled. */
async function recordOnce(
  db: Db,
  row: {
    user_id: string | null;
    email: string | null;
    stripe_event_id: string;
    stripe_session_id: string | null;
    stripe_payment_intent: string | null;
    kind: "subscription" | "one_time";
    amount_cents: number;
    months_granted: number;
    lifetime: boolean;
  },
): Promise<boolean> {
  const { error } = await db.from("give_payments").insert({ ...row, status: "confirmed", claimed_at: row.user_id ? new Date().toISOString() : null });
  if (error) {
    // 23505 = unique violation: duplicate delivery, already granted.
    if ((error as { code?: string }).code === "23505") return false;
    throw error;
  }
  return true;
}

async function lifetimeMin(db: Db): Promise<number> {
  const { data } = await db.from("game_config").select("value").eq("key", "give_lifetime_min_cents").maybeSingle();
  return Number(data?.value) || GIVE_LIFETIME_MIN_CENTS_DEFAULT;
}

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !webhookSecret) return Response.json({ error: "not_configured" }, { status: 503 });

  const db = admin();
  if (!db) return Response.json({ error: "unavailable" }, { status: 503 });

  const stripe = new Stripe(secret);
  let event: Stripe.Event;
  try {
    const raw = await req.text();
    const signature = req.headers.get("stripe-signature") || "";
    event = stripe.webhooks.constructEvent(raw, signature, webhookSecret);
  } catch (error) {
    console.error("[GIVE_WEBHOOK] Bad signature:", error);
    return Response.json({ error: "bad_signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        if (session.payment_status && !["paid", "no_payment_required"].includes(session.payment_status)) break;
        const userId = session.client_reference_id || session.metadata?.user_id || null;
        const email = session.customer_details?.email || session.customer_email || null;

        if (session.mode === "subscription") {
          const fresh = await recordOnce(db, {
            user_id: userId,
            email,
            stripe_event_id: event.id,
            stripe_session_id: session.id,
            stripe_payment_intent: null,
            kind: "subscription",
            amount_cents: session.amount_total ?? 0,
            months_granted: 0,
            lifetime: false,
          });
          if (fresh && userId) {
            await activateRecurring(db, userId, {
              status: "active",
              stripeCustomerId: typeof session.customer === "string" ? session.customer : undefined,
              stripeSubscriptionId: typeof session.subscription === "string" ? session.subscription : undefined,
            });
          }
          break;
        }

        if (session.mode === "payment") {
          const amountCents = session.amount_total ?? 0;
          const grant = grantForAmount(amountCents, await lifetimeMin(db));
          const fresh = await recordOnce(db, {
            user_id: userId,
            email,
            stripe_event_id: event.id,
            stripe_session_id: session.id,
            stripe_payment_intent: typeof session.payment_intent === "string" ? session.payment_intent : null,
            kind: "one_time",
            amount_cents: amountCents,
            months_granted: grant.months,
            lifetime: grant.lifetime,
          });
          if (fresh && userId) {
            await grantOneTime(db, userId, grant);
            // Lifetime upgrade (Louis, Jan 1 2027 amendment): a recurring
            // subscriber who buys lifetime must not keep being charged $5.
            // Cancel the Stripe subscription at period end — they paid for
            // the running month, and lifetime covers everything after. The
            // Give page's success state tells them; endRecurring() keeps
            // lifetime untouched when the subscription then ends. Apple-
            // managed subscriptions can't be canceled by us — the app shows
            // Apple's subscription management instructions instead.
            if (grant.lifetime) {
              const { data: prof } = await db
                .from("profile_stats")
                .select("stripe_subscription_id")
                .eq("user_id", userId)
                .maybeSingle();
              const subId = prof?.stripe_subscription_id;
              if (typeof subId === "string" && subId) {
                try {
                  await stripe.subscriptions.update(subId, {
                    cancel_at_period_end: true,
                    metadata: { canceled_reason: "upgraded_to_lifetime" },
                  });
                } catch (cancelError) {
                  // Never fail the grant over this; log so it can be done by hand.
                  console.error("[GIVE_WEBHOOK] lifetime upgrade: could not cancel subscription", subId, cancelError);
                }
              }
            }
          }
          // No userId: stays unclaimed; the membership-status API claims it
          // by verified email and grants it then.
          break;
        }
        break;
      }
      case "customer.subscription.updated": {
        const sub = event.data.object;
        const userId =
          sub.metadata?.user_id ||
          (typeof sub.customer === "string" ? await userIdForCustomer(db, sub.customer) : null);
        if (userId) {
          // cancel_at_period_end keeps the membership until it actually ends;
          // Stripe sends subscription.deleted at that point.
          if (["active", "trialing", "past_due"].includes(sub.status)) {
            await activateRecurring(db, userId, { status: sub.status });
          } else if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) {
            await endRecurring(db, userId);
          }
        }
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object;
        const userId =
          sub.metadata?.user_id ||
          (typeof sub.customer === "string" ? await userIdForCustomer(db, sub.customer) : null);
        if (userId) await endRecurring(db, userId);
        break;
      }
      case "charge.refunded": {
        const charge = event.data.object;
        const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : null;
        if (!pi) break;
        const { data: payment } = await db
          .from("give_payments")
          .select("id, user_id, months_granted, lifetime, status")
          .eq("stripe_payment_intent", pi)
          .maybeSingle();
        if (payment && payment.status === "confirmed") {
          await db.from("give_payments").update({ status: "refunded" }).eq("id", payment.id);
          if (payment.user_id) {
            await revokeOneTime(db, String(payment.user_id), {
              lifetime: Boolean(payment.lifetime),
              months: Number(payment.months_granted) || 0,
            });
          }
        }
        break;
      }
      default:
        break;
    }
    return Response.json({ received: true });
  } catch (error) {
    // 500 makes Stripe retry, which is what we want for a transient failure.
    console.error("[GIVE_WEBHOOK]", event.type, error);
    return Response.json({ error: "handler_failed" }, { status: 500 });
  }
}
