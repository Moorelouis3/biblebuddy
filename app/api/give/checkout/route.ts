import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { GIVE_LIFETIME_MIN_CENTS_DEFAULT, grantForAmount } from "@/lib/give/entitlements";

/**
 * Bible Buddy Give — Stripe checkout (single membership; Louis, Jan 1 2027).
 *
 * POST with the user's Bearer token and either:
 * - { kind: "subscription" }                    -> $5/month auto-renewing
 * - { kind: "one_time", amountUsd: 5..10000 }   -> whole dollars; one month
 *   per complete $5 under $100, lifetime at $100+ (threshold configurable
 *   via game_config give_lifetime_min_cents).
 *
 * DISABLED until launch, two ways at once: game_config give_payments must
 * be 'on' (it is 'off'), and STRIPE_SECRET_KEY (+ STRIPE_PRICE_SUPPORTER
 * for subscriptions) must exist in env. Until both hold this returns 503
 * and no Stripe call is ever made.
 *
 * client_reference_id carries the Supabase user id to the webhook. The
 * payer's email is also recorded there, which is what lets a payment made
 * while signed out be claimed later by the account with that email.
 */

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

export async function POST(req: NextRequest) {
  try {
    const db = admin();
    if (!db) return Response.json({ error: "unavailable" }, { status: 503 });

    const { data: cfgRows } = await db
      .from("game_config")
      .select("key, value")
      .in("key", ["give_payments", "give_lifetime_min_cents"]);
    const cfg = new Map((cfgRows ?? []).map((row) => [row.key as string, String(row.value)]));
    if (cfg.get("give_payments") !== "on") return Response.json({ error: "payments_not_open" }, { status: 503 });

    const secret = process.env.STRIPE_SECRET_KEY;
    if (!secret) return Response.json({ error: "payments_not_configured" }, { status: 503 });

    const header = req.headers.get("authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return Response.json({ error: "sign_in_required" }, { status: 401 });
    const { data: userData, error: userError } = await db.auth.getUser(token);
    if (userError || !userData.user) return Response.json({ error: "sign_in_required" }, { status: 401 });

    const body = (await req.json().catch(() => ({}))) as { kind?: unknown; amountUsd?: unknown };
    const stripe = new Stripe(secret);
    const origin = req.headers.get("origin") || "https://www.mybiblebuddy.net";
    const meta = { user_id: userData.user.id };

    if (body.kind === "subscription") {
      const priceId = process.env.STRIPE_PRICE_SUPPORTER;
      if (!priceId) return Response.json({ error: "payments_not_configured" }, { status: 503 });
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: priceId, quantity: 1 }],
        client_reference_id: userData.user.id,
        customer_email: userData.user.email ?? undefined,
        metadata: { ...meta, give_kind: "subscription" },
        subscription_data: { metadata: { ...meta, give_tier: "supporter" } },
        success_url: `${origin}/give?joined=1`,
        cancel_url: `${origin}/give`,
        allow_promotion_codes: true,
      });
      return Response.json({ url: session.url });
    }

    if (body.kind === "one_time") {
      const amountUsd = Number(body.amountUsd);
      if (!Number.isInteger(amountUsd) || amountUsd < 5 || amountUsd > 10000) {
        return Response.json({ error: "bad_amount" }, { status: 400 });
      }
      const amountCents = amountUsd * 100;
      const lifetimeMin = Number(cfg.get("give_lifetime_min_cents")) || GIVE_LIFETIME_MIN_CENTS_DEFAULT;
      const grant = grantForAmount(amountCents, lifetimeMin);
      const name = grant.lifetime
        ? "Bible Buddy Give — Lifetime Membership"
        : `Bible Buddy Give — ${grant.months} month${grant.months === 1 ? "" : "s"} of membership`;
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: [
          {
            quantity: 1,
            price_data: { currency: "usd", unit_amount: amountCents, product_data: { name } },
          },
        ],
        client_reference_id: userData.user.id,
        customer_email: userData.user.email ?? undefined,
        metadata: { ...meta, give_kind: "one_time", amount_cents: String(amountCents) },
        success_url: `${origin}/give?thanks=1`,
        cancel_url: `${origin}/give`,
      });
      return Response.json({ url: session.url });
    }

    return Response.json({ error: "unknown_kind" }, { status: 400 });
  } catch (error) {
    console.error("[GIVE_CHECKOUT]", error);
    return Response.json({ error: "checkout_failed" }, { status: 500 });
  }
}
