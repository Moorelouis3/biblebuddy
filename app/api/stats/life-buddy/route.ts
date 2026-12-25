import { createHash, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { berlinToday, isDay, statsFor, type SendRow } from "@/lib/lifeBuddyStats";

// Read-only totals for Louis's private Life Buddy app (2026-12-25). Its own
// key, because SECOND_BRAIN_STATS_SECRET also opens revenue. See lib/lifeBuddyStats.ts.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const PAGE = 1000;
const KEEP_MS = 5 * 60_000;
// Creation times only. Kept for five minutes so opening the app again, or
// stepping through days, does not walk the whole account list each time.
let accounts: { at: number; times: number[] } | null = null;

function isAuthorized(request: NextRequest) {
  const secret = process.env.LIFE_BUDDY_STATS_SECRET;
  if (!secret) return false; // fails closed
  const hash = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(hash(request.headers.get("authorization") || ""), hash(`Bearer ${secret}`));
}

async function registeredTimes(url: string, key: string) {
  if (accounts && Date.now() - accounts.at < KEEP_MS) return accounts;
  const at = Date.now();
  const seen = new Map<string, number>();
  for (let page = 1; ; page++) {
    const res = await fetch(`${url}/auth/v1/admin/users?page=${page}&per_page=${PAGE}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`accounts: ${res.status}`);
    const { users } = (await res.json()) as { users?: { id: string; created_at: string; is_anonymous?: boolean }[] };
    if (!Array.isArray(users)) throw new Error("accounts: unexpected answer");
    for (const u of users) if (!u.is_anonymous) seen.set(u.id, Date.parse(u.created_at));
    if (users.length < PAGE) break;
  }
  return (accounts = { at, times: [...seen.values()] });
}

async function sentLetters(url: string, key: string) {
  const db = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const rows: SendRow[] = [];
  for (;;) {
    const { data, error } = await db
      .from("outreach_sends")
      .select("church_id, to_email, sent_at")
      .eq("is_test", false)
      .order("sent_at")
      .order("id")
      .range(rows.length, rows.length + PAGE - 1);
    if (error) throw new Error(`letters: ${error.message}`);
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

export async function GET(request: NextRequest) {
  const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  if (!isAuthorized(request)) return reply({ error: "Unauthorized." }, 401);
  const date = request.nextUrl.searchParams.get("date") || berlinToday();
  if (!isDay(date) || date > berlinToday()) return reply({ error: "date must be a day up to today, YYYY-MM-DD." }, 400);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return reply({ error: "Server not configured." }, 500);
  try {
    const [sends, registered] = await Promise.all([sentLetters(url, key), registeredTimes(url, key)]);
    return reply({ date, timeZone: "Europe/Berlin", ...statsFor(date, sends, registered.times), asOf: new Date(registered.at).toISOString() });
  } catch (error) {
    // Never half an answer: a missing number must not look like a real one.
    console.error("[LIFE_BUDDY_STATS]", error instanceof Error ? error.message : error);
    return reply({ error: "The numbers could not be read." }, 502);
  }
}
