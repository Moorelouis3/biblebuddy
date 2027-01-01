import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { applyGiveTier, isGiveTier } from "@/lib/give/entitlements";

/**
 * Stripe webhook for Bible Buddy Give memberships (Louis, Jan 1 2027).
 *
 * The ONLY automatic writer of give_tier. Everything goes through
 * applyGiveTier, so the badge, is_paid and status always move together,
 * and a later Apple IAP handler can call the same function and behave
 * identically.
 *
 * Handled events:
 * - checkout.session.completed            -> membership on
 * - customer.subscription.updated         -> tier/status follows Stripe
 * - customer.subscription.deleted         -> membership off
 *
 * Inert until STRIPE_WEBHOOK_SECRET exists in env AND the endpoint is
 * registered in the Stripe dashboard (launch-day setup, documented in
 * Notion page 05). Signature is verified on the raw body; anything
 * unverifiable is rejected.
 */

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

async function userIdForCustomer(db: NonNullable<ReturnType<typeof admin>>, customerId: string): Promise<string | null> {
  const { data } = await db.from("profile_stats").select("user_id").eq("stripe_customer_id", customerId).maybeSingle();
  return (data?.user_id as string | undefined) ?? null;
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
        const userId = session.client_reference_id || session.metadata?.user_id;
        const tier = session.metadata?.give_tier;
        if (userId && isGiveTier(tier)) {
          await applyGiveTier(db, userId, tier, {
            status: "active",
            stripeCustomerId: typeof session.customer === "string" ? session.customer : undefined,
            stripeSubscriptionId: typeof session.subscription === "string" ? session.subscription : undefined,
          });
        }
        break;
      }
      case "customer.subscription.updated": {
        const sub = event.data.object;
        const userId =
          sub.metadata?.user_id ||
          (typeof sub.customer === "string" ? await userIdForCustomer(db, sub.customer) : null);
        const tier = sub.metadata?.give_tier;
        if (userId && isGiveTier(tier)) {
          // cancel_at_period_end keeps the membership until it actually ends;
          // Stripe sends subscription.deleted at that point.
          const active = ["active", "trialing", "past_due"].includes(sub.status);
          if (active) {
            await applyGiveTier(db, userId, tier, { status: sub.status });
          } else if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) {
            await applyGiveTier(db, userId, null);
          }
        }
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object;
        const userId =
          sub.metadata?.user_id ||
          (typeof sub.customer === "string" ? await userIdForCustomer(db, sub.customer) : null);
        if (userId) await applyGiveTier(db, userId, null);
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
