import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { grantOneTime, readGiveMembership } from "@/lib/give/entitlements";

/**
 * Bible Buddy Give — the signed-in user's membership status (Jan 1 2027).
 *
 * GET with Bearer token ->
 *   { active, kind: 'recurring'|'prepaid'|'lifetime'|null, expiresAt }
 * used by the Give page and profile/membership settings to show
 * "Monthly Supporter", "Prepaid Supporter — until <date>" or
 * "Lifetime Supporter".
 *
 * Also the claim step for guest payments: any confirmed, unclaimed
 * give_payments row whose payer email matches this account's verified
 * email is granted to the account here, exactly once (claimed_at +
 * user_id set in the same update, guarded by .is('user_id', null)).
 */

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

export async function GET(req: NextRequest) {
  try {
    const db = admin();
    if (!db) return Response.json({ error: "unavailable" }, { status: 503 });

    const header = req.headers.get("authorization") || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return Response.json({ error: "sign_in_required" }, { status: 401 });
    const { data: userData, error: userError } = await db.auth.getUser(token);
    if (userError || !userData.user) return Response.json({ error: "sign_in_required" }, { status: 401 });
    const userId = userData.user.id;
    const email = (userData.user.email || "").toLowerCase();

    // Claim guest payments made with this (verified) email.
    if (email && userData.user.email_confirmed_at) {
      const { data: unclaimed } = await db
        .from("give_payments")
        .select("id, months_granted, lifetime")
        .is("user_id", null)
        .eq("status", "confirmed")
        .eq("kind", "one_time")
        .ilike("email", email)
        .limit(10);
      for (const payment of unclaimed ?? []) {
        const { data: claimed } = await db
          .from("give_payments")
          .update({ user_id: userId, claimed_at: new Date().toISOString() })
          .eq("id", payment.id)
          .is("user_id", null)
          .select("id");
        if (claimed && claimed.length > 0) {
          await grantOneTime(db, userId, {
            lifetime: Boolean(payment.lifetime),
            months: Number(payment.months_granted) || 0,
          });
        }
      }
    }

    const membership = await readGiveMembership(db, userId);
    return Response.json(
      { active: membership.active, kind: membership.kind, expiresAt: membership.expiresAt },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error("[GIVE_MEMBERSHIP]", error);
    return Response.json({ error: "failed" }, { status: 500 });
  }
}
