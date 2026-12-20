import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { runOutreach } from "@/lib/outreach/run";

// Church outreach, every hour (vercel.json). Replies first, then at most one
// new email. Inert until Louis switches auto-send on in /admin/outreach.
// See lib/outreach/run.ts.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true;
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  try {
    return NextResponse.json(await runOutreach(db));
  } catch (x) {
    const message = x instanceof Error ? x.message : String(x);
    // The tables not existing yet is not an incident: the migration runs first.
    if (/outreach_|schema cache|does not exist/i.test(message)) return NextResponse.json({ ok: false, skipped: message });
    console.error("[church-outreach]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
