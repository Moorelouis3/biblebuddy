import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * "Created an account after clicking" for church outreach (2026-12-20).
 *
 * EmailArrivalRecorder remembers the church-<token> campaign of an outreach
 * click in localStorage and, once that browser has a signed-in session, posts
 * it here once. It only counts when the account was created AFTER the email
 * was sent: a pastor who already had an account is a click, not a sign-up.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SCANNER_WINDOW_MS = 2 * 60 * 1000;

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anon || !service) return NextResponse.json({ ok: false }, { status: 500 });

  const token = request.headers.get("authorization")?.replace(/^Bearer /, "") || "";
  const body = (await request.json().catch(() => null)) as { campaign?: unknown } | null;
  const campaign = typeof body?.campaign === "string" ? body.campaign : "";
  const sendToken = /^church-([a-f0-9]{24})$/.exec(campaign)?.[1];
  if (!token || !sendToken) return NextResponse.json({ ok: false }, { status: 400 });

  const reader = createClient(url, anon, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data: who } = await reader.auth.getUser(token);
  const user = who.user;
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });
  // Only a real account is a sign-up, never a guest (2026-12-23).
  if (user.is_anonymous || !user.email) return NextResponse.json({ ok: true, counted: false, reason: "guest" });

  const db = createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data: send } = await db
    .from("outreach_sends")
    .select("id, church_id, sent_at, signed_up_at")
    .eq("token", sendToken)
    .maybeSingle();
  if (!send) return NextResponse.json({ ok: true, counted: false });
  if (send.signed_up_at) return NextResponse.json({ ok: true, counted: false });
  if (new Date(user.created_at) < new Date(send.sent_at)) return NextResponse.json({ ok: true, counted: false });
  // Church mail filters (Microsoft Safe Links, Barracuda and the like) open
  // every link in a real browser seconds after delivery, and that makes a
  // guest. On 2026-12-20 two churches "joined" 26 seconds after their email.
  // Nobody reads, clicks and lands that fast, so it is not counted.
  if (new Date(user.created_at).getTime() - new Date(send.sent_at).getTime() < SCANNER_WINDOW_MS) {
    return NextResponse.json({ ok: true, counted: false, reason: "scanner" });
  }

  await db
    .from("outreach_sends")
    .update({ signed_up_at: user.created_at, signed_up_user: user.id })
    .eq("id", send.id)
    .is("signed_up_at", null);
  if (send.church_id) {
    await db.from("outreach_events").insert({ church_id: send.church_id, kind: "signup", detail: "Created a Bible Buddy account from the email" });
  }
  return NextResponse.json({ ok: true, counted: true });
}
