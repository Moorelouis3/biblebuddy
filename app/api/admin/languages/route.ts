import { NextRequest, NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Languages: how many people use Bible Buddy in German (Louis, 2026-11-29).
 *
 * Everything here is read from what the app already stores, nothing new is
 * collected:
 * - account language: auth user metadata `app_language`, written when someone
 *   chooses German in Settings or opens the app on a German phone. English is
 *   the default and is never written, so "English" below means "not German".
 * - email list: email_subscribers.locale ('en' or 'de').
 * - active German readers: German accounts with any row in master_actions.
 * - /de visits: landing_page_events on the German landing page.
 *
 * Same gate as every admin route: bearer token, owner address only.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const ADMIN_EMAIL = "moorelouis3@gmail.com";
const CACHE_MS = 90_000;
let cache: { at: number; payload: unknown } | null = null;

async function requireLouis(request: NextRequest): Promise<{ admin: SupabaseClient } | NextResponse> {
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
  return { admin: createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } }) };
}

function dayKey(iso: string) {
  return iso.slice(0, 10);
}

async function countSubscribers(admin: SupabaseClient, locale?: string) {
  const base = admin.from("email_subscribers").select("*", { count: "exact", head: true });
  const { count: n, error } = locale ? await base.eq("locale", locale) : await base;
  if (error) throw new Error(`email_subscribers: ${error.message}`);
  return n ?? 0;
}

export async function GET(request: NextRequest) {
  const auth = await requireLouis(request);
  if (auth instanceof NextResponse) return auth;
  const { admin } = auth;

  if (cache && Date.now() - cache.at < CACHE_MS && request.nextUrl.searchParams.get("refresh") !== "1") {
    return NextResponse.json(cache.payload);
  }

  try {
    // 1. Every account, paged: total, and which are German.
    const german: Array<{ id: string; createdAt: string }> = [];
    let total = 0;
    for (let page = 1; page <= 60; page += 1) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw new Error(`users: ${error.message}`);
      const users = data?.users ?? [];
      total += users.length;
      for (const user of users) {
        if ((user.user_metadata as { app_language?: string } | null)?.app_language === "de") {
          german.push({ id: user.id, createdAt: user.created_at });
        }
      }
      if (users.length < 1000) break;
    }

    // 2. Sign-ups per day (German accounts), last 30 days.
    const now = Date.now();
    const days: Array<{ day: string; german: number }> = [];
    for (let i = 29; i >= 0; i -= 1) days.push({ day: dayKey(new Date(now - i * 864e5).toISOString()), german: 0 });
    const byDay = new Map(days.map((d) => [d.day, d]));
    for (const user of german) {
      const slot = byDay.get(dayKey(user.createdAt));
      if (slot) slot.german += 1;
    }
    const newGerman7 = german.filter((u) => now - Date.parse(u.createdAt) < 7 * 864e5).length;
    const newGerman30 = german.filter((u) => now - Date.parse(u.createdAt) < 30 * 864e5).length;

    // 3. Active German readers: any recorded action in the window.
    async function activeIn(daysBack: number) {
      const since = new Date(now - daysBack * 864e5).toISOString();
      const ids = german.map((u) => u.id);
      const active = new Set<string>();
      for (let i = 0; i < ids.length; i += 150) {
        const chunk = ids.slice(i, i + 150);
        for (let from = 0; ; from += 1000) {
          const { data, error } = await admin
            .from("master_actions")
            .select("user_id")
            .in("user_id", chunk)
            .gte("created_at", since)
            .range(from, from + 999);
          if (error) throw new Error(`master_actions: ${error.message}`);
          (data ?? []).forEach((row: { user_id: string }) => active.add(row.user_id));
          if (!data || data.length < 1000) break;
        }
      }
      return active.size;
    }
    const [active7, active30] = german.length ? await Promise.all([activeIn(7), activeIn(30)]) : [0, 0];

    // 4. Email list by language.
    const emailGerman = await countSubscribers(admin, "de");
    const emailAll = await countSubscribers(admin);

    // 5. Visits to the German landing page.
    const since30 = new Date(now - 30 * 864e5).toISOString();
    const sessions = new Set<string>();
    let deViews = 0;
    for (let from = 0; ; from += 1000) {
      const { data, error } = await admin
        .from("landing_page_events")
        .select("session_id")
        .eq("page_path", "/de")
        .gte("created_at", since30)
        .range(from, from + 999);
      if (error) throw new Error(`landing_page_events: ${error.message}`);
      (data ?? []).forEach((row: { session_id: string | null }) => {
        deViews += 1;
        if (row.session_id) sessions.add(row.session_id);
      });
      if (!data || data.length < 1000) break;
    }

    const payload = {
      generatedAt: new Date(now).toISOString(),
      accounts: { total, german: german.length, notGerman: total - german.length },
      newGerman: { last7: newGerman7, last30: newGerman30 },
      active: { last7: active7, last30: active30 },
      email: { total: emailAll, german: emailGerman },
      germanLanding: { events30d: deViews, visitors30d: sessions.size },
      signupsByDay: days,
    };
    cache = { at: Date.now(), payload };
    return NextResponse.json(payload);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
