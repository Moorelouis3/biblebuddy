import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";
import { isGiveTier, type GiveTier } from "@/lib/give/entitlements";

/**
 * Bible Buddy Give — Stripe checkout (web memberships; Louis, Jan 1 2027).
 *
 * POST { tier } with the user's Bearer token. Creates a Stripe Checkout
 * session for the tier's subscription price and returns its url.
 *
 * DISABLED until launch, two ways at once:
 * - game_config give_payments must be 'on' (it is 'off'), and
 * - the four STRIPE_PRICE_* env vars plus STRIPE_SECRET_KEY must exist.
 * Until both hold, this returns 503 and no Stripe call is ever made.
 *
 * Price IDs come from env so live and test mode are a Vercel setting,
 * never code: STRIPE_PRICE_SUPPORTER, STRIPE_PRICE_PARTNER,
 * STRIPE_PRICE_STUDY_PARTNER, STRIPE_PRICE_LEGACY_PARTNER.
 * client_reference_id carries the Supabase user id to the webhook.
 */

const PRICE_ENV: Record<GiveTier, string> = {
  supporter: "STRIPE_PRICE_SUPPORTER",
  partner: "STRIPE_PRICE_PARTNER",
  study_partner: "STRIPE_PRICE_STUDY_PARTNER",
  legacy_partner: "STRIPE_PRICE_LEGACY_PARTNER",
};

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

    const { data: cfg } = await db.from("game_config").select("value").eq("key", "give_payments").maybeSingle();
    if (cfg?.value !== "on") return Response.json({ error: "payments_not_open" }, { status: 503 });

    const secret = process.env.STRIPE_SECRET_KEY;
    if (!secret) return Response.json({ error: "payments_not_configured" }, { status: 503 });

    const header = req.headers.get("authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return Response.json({ error: "sign_in_required" }, { status: 401 });
    const { data: userData, error: userError } = await db.auth.getUser(token);
    if (userError || !userData.user) return Response.json({ error: "sign_in_required" }, { status: 401 });

    const body = (await req.json().catch(() => ({}))) as { tier?: unknown };
    if (!isGiveTier(body.tier)) return Response.json({ error: "unknown_tier" }, { status: 400 });
    const priceId = process.env[PRICE_ENV[body.tier]];
    if (!priceId) return Response.json({ error: "payments_not_configured" }, { status: 503 });

    const stripe = new Stripe(secret);
    const origin = req.headers.get("origin") || "https://www.mybiblebuddy.net";
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      client_reference_id: userData.user.id,
      customer_email: userData.user.email ?? undefined,
      metadata: { give_tier: body.tier, user_id: userData.user.id },
      subscription_data: { metadata: { give_tier: body.tier, user_id: userData.user.id } },
      success_url: `${origin}/give?joined=1`,
      cancel_url: `${origin}/give`,
      allow_promotion_codes: true,
    });
    return Response.json({ url: session.url });
  } catch (error) {
    console.error("[GIVE_CHECKOUT]", error);
    return Response.json({ error: "checkout_failed" }, { status: 500 });
  }
}
