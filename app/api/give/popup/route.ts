import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { GIVE_LIVE } from "@/lib/giveConfig";

/**
 * Bible Buddy Give pop-up: who sees it, and remembering a dismissal
 * (Notion page 02, approved Jan 1 2027).
 *
 * Rules implemented here, server-side, per account (so they hold across
 * devices, logouts and restarts):
 * - Never first-time visitors: only people with 7+ distinct active days
 *   (the approved "actual repeat users" direction; the exact threshold is
 *   marked proposed in Notion and is one config change here).
 * - Never paying supporters.
 * - Dismissing it (X or Maybe later both) silences it for 30 full days.
 *   After expiry, eligibility is re-evaluated; nothing auto-fires.
 * - While GIVE_LIVE is off, nobody sees it at all.
 *
 * Storage is master_actions (action_type give_popup_dismissed), written
 * with the service role - no new table, no migration.
 */

const DISMISS_ACTION = "give_popup_dismissed";
const DISMISS_DAYS = 30;
const MIN_ACTIVE_DAYS = 7;

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

async function userIdFrom(req: NextRequest, db: NonNullable<ReturnType<typeof admin>>) {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user.id;
}

export async function GET(req: NextRequest) {
  const no = () => Response.json({ show: false });
  try {
    if (!GIVE_LIVE) return no();
    const db = admin();
    if (!db) return no();
    const userId = await userIdFrom(req, db);
    if (!userId) return no();

    // Paying supporters never see it.
    const { data: profile } = await db
      .from("profile_stats")
      .select("is_paid, membership_status")
      .eq("user_id", userId)
      .maybeSingle();
    const paid = Boolean(profile?.is_paid) || ["supporter", "pro"].includes(String(profile?.membership_status ?? ""));
    if (paid) return no();

    // Dismissed in the last 30 days (X and Maybe later both land here)?
    const since = new Date(Date.now() - DISMISS_DAYS * 24 * 60 * 60 * 1000).toISOString();
    const { count: dismissed } = await db
      .from("master_actions")
      .select("user_id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("action_type", DISMISS_ACTION)
      .gte("created_at", since);
    if ((dismissed ?? 0) > 0) return no();

    // Repeat users only: 7+ distinct active days, ever.
    const { data: actions } = await db
      .from("master_actions")
      .select("created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(2000);
    const days = new Set((actions ?? []).map((row) => String(row.created_at).slice(0, 10)));
    if (days.size < MIN_ACTIVE_DAYS) return no();

    return Response.json({ show: true });
  } catch {
    // Any hiccup means no popup. It is a prompt, not a feature.
    return no();
  }
}

export async function POST(req: NextRequest) {
  try {
    const db = admin();
    if (!db) return Response.json({ ok: true });
    const userId = await userIdFrom(req, db);
    if (!userId) return Response.json({ ok: true });
    await db
      .from("master_actions")
      .insert({ user_id: userId, action_type: DISMISS_ACTION, username: "server" })
      .then(() => null, () => null);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: true });
  }
}
