import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSignupWindows } from "@/lib/adminDashboard";

/**
 * New sign-ups in the last 24 hours, 7 days and 30 days, for the strip at the
 * top of Louis's own Home dashboard (2026-11-29). Owner only: a bearer token
 * from the signed-in session, checked against the owner address before any
 * service-role client exists.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ADMIN_EMAIL = "moorelouis3@gmail.com";

export async function GET(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "") || "";
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const auth = createClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || (data.user?.email || "").toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  const admin = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const signups = await getSignupWindows(admin).catch(() => null);
  if (!signups) return NextResponse.json({ error: "Could not read accounts." }, { status: 502 });
  return NextResponse.json(signups, { headers: { "Cache-Control": "private, no-store" } });
}
