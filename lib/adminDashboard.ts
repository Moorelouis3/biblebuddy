import { isBotUserAgent } from "./botUserAgent";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAnalyticsSnapshot, writeAnalyticsSnapshot } from "@/lib/adminAnalyticsSnapshots";
import { BLOG_ARTICLES } from "@/lib/blogContent";
import { channelOf, sessionSource, SOURCE_ORDER, userSource, type SourceName } from "@/lib/trafficSource";
import { isQualifyingAction, isMeaningfulAction } from "@/lib/activityDefinitions";
import { TOTAL_BIBLE_CHAPTERS } from "@/lib/bibleBookChapters";
import chapterProgress from "@/data/chapter-blog/progress.json";
import { isOpenNow, startLabelFrom } from "@/lib/studyLibrary";
import { WELCOME_SEQUENCE } from "@/lib/email/welcomeSequence";
import { computeNewFeatures, type NewFeaturesReport } from "@/lib/newFeaturesReport";
import { computeClueGameReport, type ClueGameReport } from "@/lib/clueGameReport";
import { computeMatchGameReport, type MatchGameReport } from "@/lib/matchGameReport";
import { POPUP_CATALOG } from "@/lib/popups/catalog";
import { getCommunityEvent } from "@/lib/communityEvents";

/**
 * The owner analytics dashboard (2026-09-21), built from Louis's mockup.
 * One function computes every panel for a window; the API route caches the
 * result as a snapshot so the page opens instantly.
 *
 * Definitions, so the numbers never drift from what the page says:
 * - New users: every account created (profile_stats row) in the window.
 * - Picked a study path: a guest who reached their plan
 *   (bible_year_launch_seen_at) or any non-guest account.
 * - Visitors: distinct browser sessions seen on landing pages or blog posts.
 * - Active: did anything that writes master_actions, a landing/app event, or a
 *   blog view while signed in.
 * All day boundaries are Berlin midnight.
 */

import { appStoreConnectConfigured, fetchRecentSales } from "@/lib/appStoreConnect";
import { BETA_OPEN as ANDROID_BETA_OPEN, TESTERS_NEEDED as ANDROID_TESTERS_NEEDED } from "@/lib/androidBeta";

export type DashboardWindow = "today" | "yesterday" | "7d" | "30d";
export const DASHBOARD_WINDOWS: DashboardWindow[] = ["today", "yesterday", "7d", "30d"];

const OWNER_USER_ID = "669d4404-5eee-49ee-a112-2ecbd573e22a";
const DAY_MS = 86_400_000;
/**
 * Email reporting starts in September (2026-10-02, Louis). Before that the
 * list was a different era - a May send, then nothing back to February and
 * November 2025 - and mixing those in made the averages meaningless. The old
 * rows are still in the table, just not reported on.
 */
export const EMAIL_STATS_SINCE = "2026-09-01T00:00:00Z";

// ---------- time (Berlin) ----------

function berlinOffsetMinutes(at: Date) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Berlin", timeZoneName: "shortOffset" })
    .formatToParts(at)
    .find((p) => p.type === "timeZoneName")?.value || "GMT+1";
  const match = part.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!match) return 60;
  const sign = match[1] === "-" ? -1 : 1;
  return sign * (Number(match[2]) * 60 + Number(match[3] || 0));
}

/** Berlin calendar day (YYYY-MM-DD) of an instant. */
export function berlinDay(at: Date | string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(new Date(at));
}

/** The UTC instant of Berlin midnight at the start of a Berlin day. */
function berlinMidnight(day: string) {
  const guess = new Date(`${day}T00:00:00Z`);
  return new Date(guess.getTime() - berlinOffsetMinutes(guess) * 60_000);
}

function addDays(day: string, n: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

type Range = { start: Date; end: Date };

export function dashboardRanges(window: DashboardWindow, now = new Date()) {
  const today = berlinDay(now);
  const todayStart = berlinMidnight(today);
  let current: Range;
  let previous: Range;
  if (window === "today") {
    current = { start: todayStart, end: now };
    const yStart = berlinMidnight(addDays(today, -1));
    // Same stretch of yesterday, so a morning is not compared with a full day.
    previous = { start: yStart, end: new Date(yStart.getTime() + (now.getTime() - todayStart.getTime())) };
  } else if (window === "yesterday") {
    current = { start: berlinMidnight(addDays(today, -1)), end: todayStart };
    previous = { start: berlinMidnight(addDays(today, -2)), end: current.start };
  } else {
    const days = window === "7d" ? 7 : 30;
    current = { start: berlinMidnight(addDays(today, -(days - 1))), end: now };
    previous = { start: berlinMidnight(addDays(today, -(2 * days - 1))), end: current.start };
  }
  return { current, previous, today };
}

// ---------- data access ----------

async function fetchAll<T>(
  admin: SupabaseClient,
  table: string,
  columns: string,
  // The Supabase query builder's generic types do not survive being passed
  // around like this, so the filter callback is typed loosely on purpose.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  apply: (q: any) => any,
  orderColumn = "created_at",
): Promise<T[]> {
  // Count first, then pull pages several at a time.
  const head = await apply(admin.from(table).select("*", { count: "exact", head: true }));
  const total = head.count ?? 0;
  if (!total) return [];
  const pages = Math.ceil(total / 1000);
  const out: T[] = [];
  for (let first = 0; first < pages; first += 6) {
    const batch = await Promise.all(
      Array.from({ length: Math.min(6, pages - first) }, (_, i) =>
        apply(admin.from(table).select(columns))
          .order(orderColumn, { ascending: true })
          .range((first + i) * 1000, (first + i) * 1000 + 999),
      ),
    );
    for (const res of batch) {
      if (res.error) throw new Error(`${table}: ${res.error.message}`);
      out.push(...((res.data || []) as T[]));
    }
  }
  return out;
}

async function inBatches<T>(ids: string[], fn: (chunk: string[]) => Promise<T[]>) {
  const out: T[] = [];
  for (let i = 0; i < ids.length; i += 200) out.push(...(await fn(ids.slice(i, i + 200))));
  return out;
}

const within = (iso: string, r: Range) => {
  const t = new Date(iso).getTime();
  return t >= r.start.getTime() && t < r.end.getTime();
};

function change(current: number, previous: number) {
  if (!previous) return current ? 100 : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

// ---------- classification ----------
// The rules live in lib/trafficSource.ts, shared with the drilldown.

export type { SourceName } from "@/lib/trafficSource";
export { SOURCE_ORDER } from "@/lib/trafficSource";

// Threads links land on the homepage with a tag, so they count as Homepage.
type LandingKind = "Homepage" | "Blog post" | "Proverbs page" | "Bible reader" | "Other page";
function pageKind(path: string | null | undefined): LandingKind {
  const x = (path || "").toLowerCase().split("?")[0];
  if (/^\/(blog|bible-study-hub|bible-study-tips)\//.test(x)) return "Blog post";
  if (/^\/events\//.test(x)) return "Proverbs page";
  if (/^\/bible/.test(x)) return "Bible reader";
  if (x === "/" || x === "") return "Homepage";
  return "Other page";
}

// ---------- rows ----------

type ProfileRow = {
  user_id: string;
  created_at: string;
  account_type: string | null;
  bible_year_launch_seen_at: string | null;
  preferred_study_mode: string | null;
  signup_source: string | null;
  signup_utm_source: string | null;
  signup_first_touch_source: string | null;
  signup_referrer_url: string | null;
  signup_source_detail: string | null;
  signup_landing_session_id: string | null;
  registered_at: string | null;
  converted_from_guest_at: string | null;
};
type EventRow = {
  session_id: string | null;
  user_id: string | null;
  event_name: string;
  referrer: string | null;
  page_path: string | null;
  source: string | null;
  created_at: string;
};
type BlogViewRow = { session_id: string | null; user_id: string | null; article_slug: string; referrer: string | null; created_at: string; user_agent?: string | null };
type ActionRow = { user_id: string | null; action_type: string; action_label?: string | null; created_at: string };

const pickedAPath = (p: ProfileRow) =>
  Boolean(p.bible_year_launch_seen_at) ||
  Boolean(p.registered_at || p.converted_from_guest_at) ||
  (p.account_type !== null && p.account_type !== "guest");

/**
 * Every account, straight from auth (2026-09-25, Louis: "it's over 6,400,
 * something is wrong").
 *
 * The rest of this page counts profile_stats rows, but ~720 accounts have no
 * profile_stats row at all - 712 of them real email signups - so counting that
 * table understated the user base by hundreds. auth.users is the only
 * authoritative list, and it matches the group's own member count.
 *
 * Guests are Supabase anonymous users; everyone else has an email, so the two
 * add up to the total exactly.
 *
 * CACHED FOR 30 MINUTES (2026-09-26, Louis: "it don't need to load new every
 * time"). Walking auth is ~15s for 7 pages, and the number barely moves, so it
 * is read from a small file in the snapshot bucket instead. Only the first
 * caller after the cache expires pays for the walk; the recent-signup
 * timestamps ride along so the "+N new" pill stays auth-sourced for any
 * window without a second pass. A warm function keeps it in memory too.
 */
const AUTH_COUNT_CACHE_KEY = "auth-accounts";
/** Just under the 15-minute snapshot cron, so every run refreshes it. */
const AUTH_COUNT_TTL_MS = 14 * 60 * 1000;
/** Covers the widest window the card reports (30 days). */
const AUTH_RECENT_WINDOW_MS = 31 * 24 * 60 * 60 * 1000;

type AuthAccountCounts = {
  total: number;
  guests: number;
  withEmail: number;
  /** ISO creation times for accounts made in the last ~31 days, guests left out. */
  recentCreatedAt: string[];
  snapshotAt: string;
};

let authCountMemo: AuthAccountCounts | null = null;

const authCountIsFresh = (counts: AuthAccountCounts | null) =>
  Boolean(counts && Date.now() - Date.parse(counts.snapshotAt) < AUTH_COUNT_TTL_MS);

async function walkAuthAccounts(admin: SupabaseClient): Promise<AuthAccountCounts | null> {
  try {
    const recentSince = Date.now() - AUTH_RECENT_WINDOW_MS;
    let total = 0;
    let guests = 0;
    let withEmail = 0;
    const recentCreatedAt: string[] = [];
    for (let page = 1; page <= 60; page += 1) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw new Error(error.message);
      const users = data?.users || [];
      for (const user of users) {
        total += 1;
        if (user.is_anonymous) guests += 1;
        else if (user.email) withEmail += 1;
        // Sign-ups are people with an account, not guests (Louis, 2026-12-23: the strip said
        // 94 in a day when 9 people had signed up; the rest were church-link guests made by
        // email scanners opening the link).
        if (!user.is_anonymous && user.created_at && Date.parse(user.created_at) >= recentSince) recentCreatedAt.push(user.created_at);
      }
      if (users.length < 1000) break;
    }
    return { total, guests, withEmail, recentCreatedAt, snapshotAt: new Date().toISOString() };
  } catch (error) {
    console.error("[DASHBOARD] auth account walk failed:", error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * The sign-ups strip on its own (Louis, 2026-11-29). The dashboard serves a saved
 * snapshot, which was made before the strip existed or up to hours ago; this is
 * counted from the account list (itself cached for 14 minutes), so the strip is
 * always current and never waits for a Refresh.
 */
export async function getSignupWindows(admin: SupabaseClient) {
  const now = new Date();
  const counts = await countAuthAccounts(admin, { start: now, end: now });
  return counts ? counts.signupWindows : null;
}

async function countAuthAccounts(admin: SupabaseClient, current: { start: Date; end: Date }) {
  let counts = authCountIsFresh(authCountMemo) ? authCountMemo : null;

  if (!counts) {
    const stored = (await readAnalyticsSnapshot(admin, AUTH_COUNT_CACHE_KEY)) as AuthAccountCounts | null;
    if (authCountIsFresh(stored)) {
      counts = stored;
      authCountMemo = stored;
    } else {
      const walked = await walkAuthAccounts(admin);
      if (walked) {
        counts = walked;
        authCountMemo = walked;
        await writeAnalyticsSnapshot(admin, AUTH_COUNT_CACHE_KEY, walked as unknown as Record<string, unknown>);
      } else {
        // Auth unreachable: a number from earlier beats no card at all.
        counts = stored || authCountMemo;
      }
    }
  }

  if (!counts) return null;
  const newInWindow = counts.recentCreatedAt.filter((iso) => {
    const at = Date.parse(iso);
    return at >= current.start.getTime() && at < current.end.getTime();
  }).length;
  // Sign-ups in the last 24 hours, 7 days and 30 days, counted back from now
  // (not from the window picked on the page), so the strip at the top of the
  // overview always reads the same way.
  const since = (ms: number) => counts.recentCreatedAt.filter((iso) => Date.parse(iso) >= Date.now() - ms).length;
  const DAY = 24 * 60 * 60 * 1000;
  return {
    total: counts.total,
    guests: counts.guests,
    withEmail: counts.withEmail,
    newInWindow,
    signupWindows: { last24h: since(DAY), last7d: since(7 * DAY), last30d: since(30 * DAY), asOf: counts.snapshotAt },
  };
}

// ---------- retention tracker ----------

/**
 * Retention against normal apps (Louis, 2026-11-20): "It should let me know
 * days 1 to 7... days 8 to 14... days 15 to 30... a rolling tracker, up there
 * with new signups." He asked for it to be judged against what an average
 * app achieves, not against an ideal - so every figure sits next to the
 * industry one.
 *
 * Definitions, the same as docs/BIBLE_BUDDY_BETA_VS_VERSION_1_RETENTION_AUDIT_2026-11-12.md:
 *  - Version 1.0 accounts only (created 1 Oct 2026 or later), registered
 *    accounts (no guests), Louis's own account left out.
 *  - "Active" is any master_actions row: anything the person did in the app.
 *  - Windows are measured from the moment the account was created, in whole
 *    24-hour days: "days 1-7" is 24 hours to 8 days after signup.
 *  - An account counts in a window only once that whole window has passed.
 *
 * Rolling: the headline is the accounts whose window closed in the last 30
 * days, so it moves as new people come through. The month rows follow the
 * Version 1.0 reporting rule: a month's figure is filled in only once every
 * account in that month has had the full window, so no month is compared
 * with one that has had more time.
 *
 * Benchmarks: MWM, US Education & Knowledge apps, Q3 2025 median - 24.9% on
 * day 1, 8.6% on day 7, 3.6% on day 30. Those are the share active on that
 * single day; each sits beside the window it belongs to.
 */
const VERSION_1_START = Date.parse("2026-10-01T00:00:00Z");
export const RETENTION_WINDOWS = [
  { key: "d1_7", label: "Days 1–7", from: 1, to: 8, benchmark: 24.9, benchmarkLabel: "day 1" },
  { key: "d8_14", label: "Days 8–14", from: 8, to: 15, benchmark: 8.6, benchmarkLabel: "day 7" },
  { key: "d15_30", label: "Days 15–30", from: 15, to: 31, benchmark: 3.6, benchmarkLabel: "day 30" },
] as const;
export const RETENTION_BENCHMARK_SOURCE = "Typical education app (MWM, US, Q3 2025)";

export async function computeRetentionTracker(admin: SupabaseClient, now: Date) {
  const nowMs = now.getTime();
  const people = (
    await fetchAll<{ user_id: string; created_at: string; account_type: string | null }>(
      admin,
      "profile_stats",
      "user_id, created_at, account_type",
      (q) => q.gte("created_at", new Date(VERSION_1_START).toISOString()),
    )
  ).filter((p) => p.user_id !== OWNER_USER_ID && p.account_type !== "guest");

  // Only the first 31 days after each signup matter, so the read stops there.
  const actions = await inBatches<{ user_id: string; created_at: string }>(
    people.map((p) => p.user_id),
    (chunk) =>
      fetchAll<{ user_id: string; created_at: string }>(admin, "master_actions", "user_id, created_at", (q) =>
        q.in("user_id", chunk).gte("created_at", new Date(VERSION_1_START).toISOString()),
      ),
  );
  const activity = new Map<string, number[]>();
  for (const a of actions) {
    const list = activity.get(a.user_id) || [];
    list.push(Date.parse(a.created_at));
    activity.set(a.user_id, list);
  }

  const activeIn = (createdMs: number, userId: string, from: number, to: number) =>
    (activity.get(userId) || []).some((t) => t - createdMs >= from * DAY_MS && t - createdMs < to * DAY_MS);
  const measure = (group: typeof people, from: number, to: number) => {
    const eligible = group.filter((p) => nowMs - Date.parse(p.created_at) >= to * DAY_MS);
    const active = eligible.filter((p) => activeIn(Date.parse(p.created_at), p.user_id, from, to)).length;
    return { percent: eligible.length ? Math.round((active / eligible.length) * 1000) / 10 : null, active, eligible: eligible.length };
  };

  const rolling = RETENTION_WINDOWS.map((w) => {
    // Accounts whose window closed in the last 30 days.
    const closedFrom = nowMs - (w.to + 30) * DAY_MS;
    const closedTo = nowMs - w.to * DAY_MS;
    const group = people.filter((p) => {
      const c = Date.parse(p.created_at);
      return c >= closedFrom && c < closedTo;
    });
    return { ...w, ...measure(group, w.from, w.to) };
  });

  // Signup months, oldest first, from October 2026 to the current month.
  const months: Array<{ month: string; label: string; accounts: number; windows: Array<{ key: string; percent: number | null; active: number; eligible: number; fillsOn: string | null }> }> = [];
  for (let d = new Date(VERSION_1_START); d.getTime() <= nowMs; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) {
    const start = d.getTime();
    const end = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
    const group = people.filter((p) => {
      const c = Date.parse(p.created_at);
      return c >= start && c < end;
    });
    months.push({
      month: d.toISOString().slice(0, 7),
      label: d.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
      accounts: group.length,
      windows: RETENTION_WINDOWS.map((w) => {
        const closesAt = end + w.to * DAY_MS;
        if (closesAt > nowMs) return { key: w.key, percent: null, active: 0, eligible: 0, fillsOn: new Date(closesAt).toISOString().slice(0, 10) };
        return { key: w.key, ...measure(group, w.from, w.to), fillsOn: null };
      }),
    });
  }

  return { rolling, months, benchmarkSource: RETENTION_BENCHMARK_SOURCE };
}

// ---------- main ----------

export async function computeDashboard(admin: SupabaseClient, window: DashboardWindow) {
  const now = new Date();
  const { current, previous, today } = dashboardRanges(window, now);
  const earliest = previous.start;
  const sinceIso = earliest.toISOString();
  const thirtyAgo = berlinMidnight(addDays(today, -29));
  const sixtyAgo = berlinMidnight(addDays(today, -59));
  const cohortStart = berlinMidnight(addDays(today, -37)); // retention cohort, users 7-37 days old
  const widest = new Date(Math.min(earliest.getTime(), sixtyAgo.getTime(), cohortStart.getTime())).toISOString();

  const profileCols =
    "user_id, created_at, account_type, bible_year_launch_seen_at, preferred_study_mode, signup_source, signup_utm_source, signup_first_touch_source, signup_referrer_url, signup_source_detail, signup_landing_session_id, registered_at, converted_from_guest_at";

  // Independent of the chosen window, and read alongside everything else; a
  // failure leaves the card out rather than the page.
  const retentionTrackerPromise = computeRetentionTracker(admin, now).catch((error) => {
    console.error("[ADMIN_DASHBOARD] retention tracker failed:", error);
    return null;
  });

  const [profilesAll, events, blogViews, promoEvents, groupPosts, proverbsMembers, emailRowsAll, lifetimeCounts] = await Promise.all([
    fetchAll<ProfileRow>(admin, "profile_stats", profileCols, (q) => q.gte("created_at", widest)),
    fetchAll<EventRow>(admin, "landing_page_events", "session_id, user_id, event_name, referrer, page_path, source, created_at", (q) => q.gte("created_at", sinceIso)),
    fetchAll<BlogViewRow>(admin, "blog_page_views", "session_id, user_id, article_slug, referrer, created_at, user_agent", (q) => q.gte("created_at", sinceIso)).then((rows) => rows.filter((row) => !isBotUserAgent(row.user_agent))),
    fetchAll<{ event_type: string; created_at: string }>(admin, "blog_promo_events", "event_type, created_at", (q) => q.gte("created_at", sinceIso)),
    fetchAll<{ created_at: string; user_id: string | null }>(admin, "group_posts", "created_at, user_id", (q) => q.gte("created_at", sinceIso).is("parent_post_id", null)),
    fetchAll<{ user_id: string; joined_at: string }>(admin, "community_event_members", "user_id, joined_at", (q) => q.eq("event_slug", "wisdom-of-proverbs"), "joined_at"),
    admin.from("email_campaign_stats").select("id, name, sent_at, recipients, opens, clicks, site_visits").not("sent_at", "is", null).gte("sent_at", EMAIL_STATS_SINCE).order("sent_at", { ascending: false }).limit(24),
    // Lifetime account counts (2026-09-25, Louis: a total users card at the
    // top). Everything else on this page is window-scoped; these are all-time,
    // so they are counted server-side rather than derived from `profiles`,
    // which only reaches back as far as the comparison window needs.
    countAuthAccounts(admin, current),
  ]);
  const retentionTracker = await retentionTrackerPromise;

  const profiles = profilesAll.filter((p) => p.user_id !== OWNER_USER_ID);
  const inCur = (iso: string) => within(iso, current);
  const inPrev = (iso: string) => within(iso, previous);

  // ----- top cards -----
  const newCur = profiles.filter((p) => inCur(p.created_at));
  const newPrev = profiles.filter((p) => inPrev(p.created_at));
  const pickedCur = newCur.filter(pickedAPath);
  const pickedPrev = newPrev.filter(pickedAPath);

  /**
   * Sessions that belong to a person looking at a page.
   *
   * landing_page_events is not only the landing page any more: it is also
   * where the text-to-speech guard writes its allowed/blocked rows and where
   * the OpenAI budget ledger writes its spend, because both wanted a counter
   * without a migration. Those rows carry a session_id - a hashed IP for TTS,
   * the feature's own name for the ledger - so every blocked scraper was
   * arriving in this set as a visitor, and the two ledger names as two more.
   *
   * Small today (one session since 4 November) and growing, so it is excluded
   * by source rather than left to be noticed later as drift.
   */
  const NON_VISITOR_SOURCES = new Set(["tts", "openai"]);
  const sessionsIn = (r: Range) => {
    const s = new Set<string>();
    for (const e of events) {
      if (!e.session_id || !within(e.created_at, r)) continue;
      if (e.source && NON_VISITOR_SOURCES.has(e.source)) continue;
      s.add(e.session_id);
    }
    for (const v of blogViews) if (v.session_id && within(v.created_at, r)) s.add(v.session_id);
    return s;
  };
  const visitorsCur = sessionsIn(current).size;
  const visitorsPrev = sessionsIn(previous).size;
  const blogCur = blogViews.filter((v) => inCur(v.created_at));
  const blogPrevCount = blogViews.filter((v) => inPrev(v.created_at)).length;
  const rate = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);

  /**
   * A rate that refuses to invent a zero.
   *
   * rate() returns 0 when the denominator is 0, which is right for "0% of
   * visitors signed up" and badly wrong for retention: on the Today window
   * NOBODY is eligible for next-day return yet - their next day has not
   * happened - so the card read "0% Next-day return" as though everyone had
   * churned, when the honest answer is "ask again tomorrow". Returns null so
   * the UI can say so.
   */
  const rateOrNull = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : null);

  // Sparkline points: hourly for single days, daily otherwise.
  const bucketsFor = () => {
    if (window === "today" || window === "yesterday") {
      return Array.from({ length: 24 }, (_, h) => ({
        start: new Date(current.start.getTime() + h * 3_600_000),
        end: new Date(current.start.getTime() + (h + 1) * 3_600_000),
      }));
    }
    const days = window === "7d" ? 7 : 30;
    const firstDay = berlinDay(current.start);
    return Array.from({ length: days }, (_, i) => ({ start: berlinMidnight(addDays(firstDay, i)), end: berlinMidnight(addDays(firstDay, i + 1)) }));
  };
  const buckets = bucketsFor();
  const spark = (times: string[]) =>
    buckets.map((b) => times.filter((t) => within(t, b)).length);
  const sessionSpark = buckets.map((b) => sessionsIn(b).size);

  const topCards = {
    newUsers: { value: newCur.length, change: change(newCur.length, newPrev.length), spark: spark(newCur.map((p) => p.created_at)) },
    visitors: { value: visitorsCur, change: change(visitorsCur, visitorsPrev), spark: sessionSpark },
    blogViews: { value: blogCur.length, change: change(blogCur.length, blogPrevCount), spark: spark(blogCur.map((v) => v.created_at)) },
    signupRate: {
      value: rate(newCur.length, visitorsCur),
      change: Math.round((rate(newCur.length, visitorsCur) - rate(newPrev.length, visitorsPrev)) * 10) / 10,
      spark: buckets.map((b, i) => {
        const v = sessionSpark[i];
        const n = newCur.filter((p) => within(p.created_at, b)).length;
        return v ? Math.round((n / v) * 1000) / 10 : 0;
      }),
    },
  };

  // ----- new users over time (always 30 days) -----
  const overTime = Array.from({ length: 30 }, (_, i) => {
    const day = addDays(today, -29 + i);
    return { day, value: profiles.filter((p) => berlinDay(p.created_at) === day).length };
  });
  const last30 = profiles.filter((p) => new Date(p.created_at) >= thirtyAgo).length;
  const prev30 = profiles.filter((p) => new Date(p.created_at) >= sixtyAgo && new Date(p.created_at) < thirtyAgo).length;

  // ----- activity (for next-day return and retention) -----
  const cohort = profiles.filter((p) => new Date(p.created_at) >= cohortStart && new Date(p.created_at) < berlinMidnight(addDays(today, -7)));
  /**
   * The Returning card's next-day cohort (Louis, 2026-11-22: "it should be
   * based on the people yesterday that came back today"). Everyone whose day
   * after signing up falls inside the window: on Today that is yesterday's
   * signups and whether they came back today; on Yesterday, the day before's
   * signups; on 7 and 30 days, every signup whose next day is in the window.
   * Today counts as it stands, so the figure can still rise until midnight.
   */
  const nextDayCohort = profiles.filter((p) => {
    const nextDay = addDays(berlinDay(p.created_at), 1);
    return nextDay <= today && within(berlinMidnight(nextDay).toISOString(), current);
  });
  const activityUserIds = Array.from(new Set([...newCur.map((p) => p.user_id), ...cohort.map((p) => p.user_id), ...nextDayCohort.map((p) => p.user_id)]));
  const activityFrom = new Date(Math.min(current.start.getTime(), cohortStart.getTime())).toISOString();
  const actions = await inBatches<ActionRow>(activityUserIds, async (chunk) =>
    fetchAll<ActionRow>(admin, "master_actions", "user_id, action_type, action_label, created_at", (q) => q.in("user_id", chunk).gte("created_at", activityFrom)),
  );
  const devotionalActions = actions.filter((a) => a.action_type === "devotional_opened" || a.action_type === "devotional_day_opened");
  const activeDays = new Map<string, Set<string>>();
  const markActive = (userId: string | null, iso: string) => {
    if (!userId) return;
    const set = activeDays.get(userId) || new Set<string>();
    set.add(berlinDay(iso));
    activeDays.set(userId, set);
  };
  actions.forEach((a) => markActive(a.user_id, a.created_at));
  events.forEach((e) => markActive(e.user_id, e.created_at));
  blogViews.forEach((v) => markActive(v.user_id, v.created_at));

  const cameBackNextDay = (p: ProfileRow) => activeDays.get(p.user_id)?.has(addDays(berlinDay(p.created_at), 1)) || false;
  // Only users whose "next day" has already happened can count.
  const eligibleNextDay = newCur.filter((p) => addDays(berlinDay(p.created_at), 1) <= today);
  const returnedNextDay = eligibleNextDay.filter(cameBackNextDay).length;
  const nextDayCohortReturned = nextDayCohort.filter(cameBackNextDay).length;

  // ----- funnel -----
  const funnel = [
    { label: "Visitors", value: visitorsCur },
    { label: "Created account", value: newCur.length },
    { label: "Picked a study path", value: pickedCur.length },
    { label: "Returned next day", value: returnedNextDay },
  ];

  // ----- study paths -----
  const modeCount = { bible_year: 0, bible: 0, devotional: 0 };
  for (const p of pickedCur) {
    if (p.preferred_study_mode === "devotional") modeCount.devotional += 1;
    else if (p.preferred_study_mode === "bible") modeCount.bible += 1;
    else modeCount.bible_year += 1;
  }
  // Which devotional: the first devotional they opened. Its title is the
  // action_label on master_actions (devotional_progress is not written).
  const devotionalUsers = new Set(pickedCur.filter((p) => p.preferred_study_mode === "devotional").map((p) => p.user_id));
  const firstDevotional = new Map<string, string>();
  for (const a of devotionalActions.sort((x, y) => (x.created_at < y.created_at ? -1 : 1))) {
    if (a.user_id && devotionalUsers.has(a.user_id) && !firstDevotional.has(a.user_id) && a.action_label) {
      firstDevotional.set(a.user_id, a.action_label);
    }
  }
  const devotionalBreakdown: Record<string, number> = {};
  for (const title of firstDevotional.values()) devotionalBreakdown[title] = (devotionalBreakdown[title] || 0) + 1;
  const notStarted = devotionalUsers.size - firstDevotional.size;
  if (notStarted > 0) devotionalBreakdown["Picked, not opened yet"] = notStarted;

  // ----- traffic sources -----
  const firstEventBySession = new Map<string, { referrer: string | null; page_path: string | null; source: string | null; created_at: string }>();
  const sessionEvents = [
    ...events.filter((e) => inCur(e.created_at)).map((e) => ({ s: e.session_id, referrer: e.referrer, page_path: e.page_path, source: e.source, created_at: e.created_at })),
    ...blogCur.map((v) => ({ s: v.session_id, referrer: v.referrer, page_path: `/blog/${v.article_slug.replace(/^\/?blog\//, "").replace(/^\//, "")}`, source: null, created_at: v.created_at })),
  ].sort((a, b) => (a.created_at < b.created_at ? -1 : 1));
  for (const e of sessionEvents) if (e.s && !firstEventBySession.has(e.s)) firstEventBySession.set(e.s, e);
  // A signup with no trail at all is placed by its iPhone push token
  // (lib/trafficSource.ts userSource).
  const untraced = newCur.filter((p) => !p.signup_source && !p.signup_source_detail).map((p) => p.user_id);
  const iosAppUsers = new Set<string>();
  if (untraced.length) {
    const { data: tokens } = await admin.from("native_push_tokens").select("user_id").eq("platform", "ios").in("user_id", untraced);
    for (const t of tokens || []) iosAppUsers.add((t as { user_id: string }).user_id);
  }
  type SourceTally = { visitors: number; newUsers: number; detail: Map<string, { visitors: number; newUsers: number }> };
  const sourceRows = new Map<SourceName, SourceTally>();
  SOURCE_ORDER.forEach((s) => sourceRows.set(s, { visitors: 0, newUsers: 0, detail: new Map() }));
  const tally = (hit: { source: SourceName; detail?: string }, key: "visitors" | "newUsers") => {
    const row = sourceRows.get(hit.source)!;
    row[key] += 1;
    if (hit.detail) {
      const d = row.detail.get(hit.detail) || { visitors: 0, newUsers: 0 };
      d[key] += 1;
      row.detail.set(hit.detail, d);
    }
  };
  for (const e of firstEventBySession.values()) tally(sessionSource(e), "visitors");
  for (const p of newCur) tally(userSource(p, iosAppUsers.has(p.user_id)), "newUsers");
  // Email and search clicks often arrive without a referrer, so their visits
  // are undercounted; a rate over 100% would be nonsense, so show none.
  const rateOrDash = (n: number, v: number) => (n > v ? null : rate(n, v));
  const trafficSources = SOURCE_ORDER.map((name) => {
    const r = sourceRows.get(name)!;
    return {
      source: name,
      visitors: r.visitors,
      newUsers: r.newUsers,
      rate: rateOrDash(r.newUsers, r.visitors),
      // Search, AI chat and Other websites break down by engine / site.
      breakdown: [...r.detail.entries()]
        .map(([label, d]) => ({ label, visitors: d.visitors, newUsers: d.newUsers, rate: rateOrDash(d.newUsers, d.visitors) }))
        .sort((a, b) => b.newUsers - a.newUsers || b.visitors - a.visitors),
    };
  })
    .filter((row) => row.visitors > 0 || row.newUsers > 0)
    .sort((a, b) => b.newUsers - a.newUsers || b.visitors - a.visitors);

  // First landing page, by new users.
  const landingBySession = new Map<string, string | null>();
  for (const [s, e] of firstEventBySession) landingBySession.set(s, e.page_path);
  const landingCounts: Record<LandingKind, number> = { Homepage: 0, "Blog post": 0, "Proverbs page": 0, "Bible reader": 0, "Other page": 0 };
  let landingKnown = 0;
  for (const p of newCur) {
    const recorded = (p.signup_source_detail || "").match(/(?:^| )page:(\/\S*)/)?.[1];
    const blogSlug = (p.signup_source_detail || "").match(/^blog:([^:]+)/)?.[1];
    const path = recorded || (blogSlug ? `/blog/${blogSlug}` : null) || (p.signup_landing_session_id ? landingBySession.get(p.signup_landing_session_id) ?? null : null);
    if (!path) continue;
    landingCounts[pageKind(path)] += 1;
    landingKnown += 1;
  }
  const firstLandingPages = (Object.keys(landingCounts) as LandingKind[])
    .filter((k) => landingCounts[k] > 0 || k === "Homepage" || k === "Blog post")
    .map((k) => ({ page: k, newUsers: landingCounts[k], percent: rate(landingCounts[k], landingKnown) }));

  // ----- returning people -----
  // "Active today" used to be any master_actions row at all, so opening the
  // dashboard counted exactly as much as finishing a chapter. It now uses the
  // same rule the email sender uses to decide who is active - see
  // lib/activityDefinitions - and reports a stricter "finished something"
  // number beside it, because the two answer different questions.
  const activeToday = new Set<string>();
  const studiedToday = new Set<string>();
  const todayStart = berlinMidnight(today);
  const todayActions = await fetchAll<{ user_id: string | null; action_type: string | null; created_at: string }>(
    admin,
    "master_actions",
    "user_id, action_type, created_at",
    (q) => q.gte("created_at", todayStart.toISOString()).not("user_id", "is", null),
  );
  todayActions.forEach((a) => {
    if (!a.user_id || a.user_id === OWNER_USER_ID) return;
    if (isQualifyingAction(a.action_type)) activeToday.add(a.user_id);
    if (isMeaningfulAction(a.action_type)) studiedToday.add(a.user_id);
  });
  events.forEach((e) => e.user_id && e.user_id !== OWNER_USER_ID && new Date(e.created_at) >= todayStart && activeToday.add(e.user_id));
  // NOTE: blog_page_views.user_id is null on every row we have (checked
  // 2026-10-23, 1000/1000 sampled), so blog reading cannot contribute to
  // activity today. Kept so it starts working if that column is ever filled.
  blogViews.forEach((v) => v.user_id && v.user_id !== OWNER_USER_ID && new Date(v.created_at) >= todayStart && activeToday.add(v.user_id));

  // Exact-day retention: active ON day N, not "by" day N. The curve is what
  // the chart draws.
  const retention = Array.from({ length: 8 }, (_, day) => {
    const active = cohort.filter((p) => activeDays.get(p.user_id)?.has(addDays(berlinDay(p.created_at), day))).length;
    return { day, percent: rate(active, cohort.length) };
  });

  // Two different day-7 numbers were being shown as one. Both are kept and
  // both are now named: "still here" is anyone active on or after day 7,
  // "exactly day 7" is the point on the curve above.
  const stillHereAfter7 = cohort.filter((p) => {
    const start = addDays(berlinDay(p.created_at), 7);
    return Array.from(activeDays.get(p.user_id) || []).some((d) => d >= start);
  }).length;
  const onDay7 = cohort.filter((p) => activeDays.get(p.user_id)?.has(addDays(berlinDay(p.created_at), 7))).length;

  // ----- blog -----
  const titleBySlug = new Map(BLOG_ARTICLES.map((a) => [a.slug, a.title]));
  const slugOf = (raw: string) => raw.split("?")[0].replace(/\/$/, "").split("/").pop() || raw;
  const postCounts: Record<string, number> = {};
  for (const v of blogCur) postCounts[slugOf(v.article_slug)] = (postCounts[slugOf(v.article_slug)] || 0) + 1;
  // Readers per post, counted as distinct sessions. blog_page_views.user_id is
  // null on every row we have (checked 2026-10-23, 1000/1000 sampled), so a
  // "unique reader" here is a browser session and cannot be a person - two
  // visits from one person on two devices are two readers. Labelled as such in
  // the UI rather than quietly called people.
  const postSessions = new Map<string, Set<string>>();
  for (const v of blogCur) {
    const slug = slugOf(v.article_slug);
    const set = postSessions.get(slug) || new Set<string>();
    set.add(v.session_id || v.created_at);
    postSessions.set(slug, set);
  }
  const articleBySlug = new Map(BLOG_ARTICLES.map((a) => [a.slug, a]));
  const describePost = (slug: string, views: number) => {
    const article = articleBySlug.get(slug);
    return {
      slug,
      title: titleBySlug.get(slug) || slug.replace(/-/g, " "),
      views,
      readers: postSessions.get(slug)?.size ?? 0,
      category: article?.category ?? null,
      publishedAt: article?.publishedAt ?? null,
      path: article?.canonicalPath ?? `/blog/${slug}`,
    };
  };

  const topPosts = Object.entries(postCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([slug, views]) => describePost(slug, views));

  // The other end of the same list. Articles with NO views in the window are
  // included - they are the ones worth knowing about - so this is built from
  // BLOG_ARTICLES rather than from the rows that happen to exist.
  const bottomPosts = BLOG_ARTICLES.map((a) => describePost(a.slug, postCounts[a.slug] || 0))
    .sort((a, b) => a.views - b.views || (a.publishedAt || "").localeCompare(b.publishedAt || ""))
    .slice(0, 10);
  const blogSourceCounts: Record<string, number> = {};
  for (const v of blogCur) {
    const hit = channelOf(v.referrer);
    const label = hit
      ? hit.source === "Search" || hit.source === "AI chat" ? `${hit.source} · ${hit.detail}` : hit.source
      : /(mybiblebuddy)/.test(v.referrer || "") ? "Inside the site" : "Link from another app (no referrer)";
    blogSourceCounts[label] = (blogSourceCounts[label] || 0) + 1;
  }
  const blogSources = Object.entries(blogSourceCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([source, views]) => ({ source, percent: rate(views, blogCur.length) }));
  const newUsersFromBlog = newCur.filter((p) => {
    const d = p.signup_source_detail || "";
    return /^blog:/.test(d) || /(?:^| )page:\/(blog|bible-study-hub|bible-study-tips)\//.test(d) || (p.signup_source || "").toLowerCase() === "blog";
  }).length;
  const promoImpressions = promoEvents.filter((e) => e.event_type === "impression" && inCur(e.created_at)).length;
  const promoClicks = promoEvents.filter((e) => e.event_type === "click" && inCur(e.created_at)).length;
  // Extra blog detail: how many different readers, how views ran day by day,
  // how many posts went out, and how many views each post is averaging.
  const blogReaders = new Set(blogCur.map((v) => v.user_id || v.session_id || v.created_at)).size;
  const blogReadersPrev = new Set(
    blogViews.filter((v) => inPrev(v.created_at)).map((v) => v.user_id || v.session_id || v.created_at),
  ).size;
  const blogSpark = spark(blogCur.map((v) => v.created_at));
  const publishedInWindow = BLOG_ARTICLES.filter((a) => a.publishedAt && within(new Date(a.publishedAt).toISOString(), current)).length;
  const postsWithViews = Object.keys(postCounts).length;

  // ----- popular activities -----
  const actionCounts: Record<string, number> = {};
  const windowActionRows = await fetchAll<ActionRow>(admin, "master_actions", "user_id, action_type, created_at", (q) =>
    q.gte("created_at", current.start.toISOString()).lt("created_at", current.end.toISOString()).neq("user_id", OWNER_USER_ID),
  );
  for (const a of windowActionRows) actionCounts[a.action_type] = (actionCounts[a.action_type] || 0) + 1;
  const eventCount = (...names: string[]) => events.filter((e) => inCur(e.created_at) && names.includes(e.event_name)).length;
  const action = (...types: string[]) => types.reduce((s, t) => s + (actionCounts[t] || 0), 0);
  const popularActivities = [
    { label: "Opened a Bible in One Year day", value: action("bible_in_one_year_day_viewed") },
    { label: "Finished a reading", value: action("bible_in_one_year_reading_completed", "chapter_completed") },
    { label: "Took trivia", value: action("bible_in_one_year_trivia_completed", "trivia_chapter_completed", "trivia_started") },
    { label: "Wrote a reflection", value: action("bible_in_one_year_reflection_completed") },
    { label: "Opened a devotional day", value: action("devotional_day_opened", "devotional_opened") },
    { label: "Opened Verse of the Day", value: eventCount("votd_card_click", "votd_breakdown_open", "votd_page_view") },
    { label: "Read study notes", value: action("study_notes_viewed") },
    { label: "Posted in the group", value: groupPosts.filter((g) => inCur(g.created_at) && g.user_id !== OWNER_USER_ID).length },
    { label: "Joined Proverbs", value: proverbsMembers.filter((m) => inCur(m.joined_at)).length },
  ]
    .filter((a) => a.value > 0)
    .sort((a, b) => b.value - a.value);

  // ----- email -----
  //
  // "Last email" used to be max(email_campaign_stats.sent_at), and the sync
  // writes sent_at = campaign.started_at. That is the date a campaign was
  // ARMED, not the date anything was last sent, and for a rolling
  // transactional campaign it never moves: welcome was started on 10 October
  // and has been sending every day since, so the card sat on the newest
  // *marketing* start date (18 October) while mail went out daily.
  //
  // Both facts are now carried separately, and neither is guessed: the last
  // actual send comes from email_campaign_sends, and stats freshness from the
  // sync's own checked_at so a stalled sync is visible instead of silent.
  const [lastSendRes, freshnessRes] = await Promise.all([
    admin
      .from("email_campaign_sends")
      .select("sent_at, campaign_id")
      .eq("status", "sent")
      .not("sent_at", "is", null)
      .order("sent_at", { ascending: false })
      .limit(1),
    admin.from("email_campaign_stats").select("checked_at").order("checked_at", { ascending: false }).limit(1),
  ]);
  const lastSend = (lastSendRes.data || [])[0] as { sent_at: string; campaign_id: string } | undefined;
  const statsCheckedAt = ((freshnessRes.data || [])[0] as { checked_at: string | null } | undefined)?.checked_at ?? null;

  const lastEmail = (emailRowsAll.data || [])[0] as
    | { name: string; sent_at: string; recipients: number | null; opens: number | null; clicks: number | null }
    | undefined;
  let email: null | {
    subject: string;
    sentAt: string;
    sent: number;
    opens: number;
    clicks: number;
    newUsers: number;
    /** When mail was genuinely last sent, from email_campaign_sends. */
    lastSendAt: string | null;
    lastSendCampaign: string | null;
    /** When the stats sync last ran, so a stalled sync is visible. */
    statsCheckedAt: string | null;
  } = null;
  if (lastEmail) {
    const sentAt = new Date(lastEmail.sent_at);
    const until = new Date(sentAt.getTime() + 7 * DAY_MS);
    const { data: emailSignups } = await admin
      .from("profile_stats")
      .select("user_id, signup_source, signup_utm_source, signup_source_detail")
      .gte("created_at", sentAt.toISOString())
      .lt("created_at", until.toISOString())
      .limit(5000);
    email = {
      lastSendAt: lastSend?.sent_at ?? null,
      lastSendCampaign: lastSend?.campaign_id ?? null,
      statsCheckedAt,
      subject: lastEmail.name,
      sentAt: lastEmail.sent_at,
      sent: lastEmail.recipients || 0,
      opens: lastEmail.opens || 0,
      clicks: lastEmail.clicks || 0,
      newUsers: (emailSignups || []).filter((p: { signup_source: string | null; signup_utm_source: string | null; signup_source_detail: string | null }) =>
        channelOf(`${p.signup_source || ""} ${p.signup_utm_source || ""} ${p.signup_source_detail || ""}`)?.source === "Email",
      ).length,
    };
  }

  // Every send, newest first, so a month's emails can be compared side by side.
  const emailHistory = (emailRowsAll.data || []) as Array<{
    id: string;
    name: string;
    sent_at: string;
    recipients: number | null;
    opens: number | null;
    clicks: number | null;
    site_visits: number | null;
  }>;
  const emails = {
    sends: emailHistory.map((row) => ({
      id: row.id,
      subject: row.name,
      sentAt: row.sent_at,
      sent: row.recipients || 0,
      opens: row.opens || 0,
      clicks: row.clicks || 0,
      visits: row.site_visits || 0,
      openRate: rate(row.opens || 0, row.recipients || 0),
      clickRate: rate(row.clicks || 0, row.recipients || 0),
    })),
    last30: (() => {
      const since = berlinMidnight(addDays(today, -29)).getTime();
      const recent = emailHistory.filter((r) => new Date(r.sent_at).getTime() >= since);
      const sent = recent.reduce((n, r) => n + (r.recipients || 0), 0);
      const opens = recent.reduce((n, r) => n + (r.opens || 0), 0);
      const clicks = recent.reduce((n, r) => n + (r.clicks || 0), 0);
      const visits = recent.reduce((n, r) => n + (r.site_visits || 0), 0);
      return { count: recent.length, sent, opens, clicks, visits, openRate: rate(opens, sent), clickRate: rate(clicks, sent) };
    })(),
  };

  // ----- community -----
  const memberIds = new Set(proverbsMembers.map((m) => m.user_id));
  const joinClickers = new Set<string>();
  for (const e of events) {
    if (!inCur(e.created_at)) continue;
    if (!["wisdom_proverbs_popup_join_clicked", "community_event_join_click"].includes(e.event_name)) continue;
    if (e.user_id && memberIds.has(e.user_id)) continue;
    joinClickers.add(e.user_id || e.session_id || `${e.created_at}`);
  }
  const community = {
    proverbsTotal: proverbsMembers.length,
    proverbsJoined: proverbsMembers.filter((m) => inCur(m.joined_at)).length,
    incompleteJoins: joinClickers.size,
    groupPosts: groupPosts.filter((g) => inCur(g.created_at)).length,
  };

  // ----- study guides -----
  //
  // Every study on the shelf, not just Proverbs, read the same way the shelf
  // itself reads it: is_published on the row, in sort_order. This used to be a
  // hand-kept list of titles in lib/studyLibrary, with a comment saying the two
  // could not disagree - and on 2026-11-12 they did, the moment The Obedience
  // of Abraham was published to the shelf for 1 December and this tab carried
  // on reporting on five studies. One source now: lib/libraryCatalog.ts runs
  // the same filter for readers.
  //
  // Two different completions are kept apart on purpose:
  //   daysWritten  how much of the study EXISTS (content progress)
  //   completed    how many PEOPLE finished it (user progress)
  // Higher Hope is the case that makes this matter: 60 days promised, 0
  // written, 0 participants. One number alone would read as a healthy study
  // nobody has started, or an empty one.
  const guideRows = await fetchAll<{
    id: string;
    title: string;
    total_days: number | null;
    cover_image: string | null;
    available_from: string | null;
    sort_order: number | null;
  }>(admin, "devotionals", "id, title, total_days, cover_image, available_from, sort_order", (q) =>
    q.eq("is_published", true),
  );
  const guideIds = guideRows.map((g) => g.id);
  // Not filtered to is_completed: starting a day and finishing it are
  // different things and the tab reports both. Proverbs has 170 people with a
  // row and 133 who have finished at least one day; calling either of those
  // "participants" without saying which would be a quiet lie.
  const guideProgress = guideIds.length
    ? await fetchAll<{ devotional_id: string; user_id: string; day_number: number; is_completed: boolean | null; completed_at: string | null }>(
        admin,
        "devotional_progress",
        "devotional_id, user_id, day_number, is_completed, completed_at",
        (q) => q.in("devotional_id", guideIds),
      )
    : [];
  const guideDays = guideIds.length
    ? await fetchAll<{ devotional_id: string; day_number: number }>(admin, "devotional_days", "devotional_id, day_number", (q) =>
        q.in("devotional_id", guideIds),
      )
    : [];

  const studyGuides = guideRows
    .map((guide) => {
      const rows = guideProgress.filter((r) => r.devotional_id === guide.id);
      const totalDays = Number(guide.total_days) || 0;
      const daysWritten = new Set(guideDays.filter((d) => d.devotional_id === guide.id).map((d) => d.day_number)).size;

      // started: has a row at all. daysByUser: days actually finished.
      const started = new Set<string>();
      const daysByUser = new Map<string, Set<number>>();
      let lastActivityAt: string | null = null;
      const activeInWindow = new Set<string>();
      for (const row of rows) {
        started.add(row.user_id);
        if (row.is_completed) {
          const set = daysByUser.get(row.user_id) || new Set<number>();
          set.add(row.day_number);
          daysByUser.set(row.user_id, set);
        }
        if (row.completed_at) {
          if (!lastActivityAt || row.completed_at > lastActivityAt) lastActivityAt = row.completed_at;
          if (inCur(row.completed_at)) activeInWindow.add(row.user_id);
        }
      }

      // How far people got. Day N counts everyone who finished day N, so the
      // curve only falls, which is what makes a drop-off visible.
      const dayReach = Array.from({ length: Math.min(totalDays || daysWritten, 60) }, (_, i) => {
        const day = i + 1;
        return { day, users: [...daysByUser.values()].filter((days) => days.has(day)).length };
      });

      // Finished = did every day that EXISTS, and the study is fully written.
      const finishedTarget = daysWritten > 0 && daysWritten >= totalDays ? totalDays : 0;
      const completed = finishedTarget
        ? [...daysByUser.values()].filter((days) => days.size >= finishedTarget).length
        : 0;

      return {
        id: guide.id,
        title: guide.title,
        coverImage: guide.cover_image,
        sortOrder: guide.sort_order,
        totalDays,
        daysWritten,
        // Both off available_from, so a study that has quietly opened stops
        // being advertised as upcoming without anyone editing anything. The
        // old list still said "Starts 1 November" for The Tempting of Jesus
        // eleven days after it opened.
        isOpen: isOpenNow(guide.available_from),
        startLabel: startLabelFrom(guide.available_from),
        /** Opened at least one day. */
        started: started.size,
        /** Finished at least one day. Always <= started. */
        participants: daysByUser.size,
        activeInWindow: activeInWindow.size,
        completed,
        // null rather than 0 when the study has no finishable content yet:
        // Higher Hope has 60 days promised and 0 written, and "0% finish rate"
        // would read as a study people abandon rather than one not written.
        completionRate: finishedTarget && started.size ? rate(completed, started.size) : null,
        lastActivityAt,
        dayReach,
      };
    })
    // Shelf order: sort_order, then title, exactly as fetchLibraryStudies
    // orders it. A row with no sort_order goes last rather than first, so a
    // study published without one never jumps the queue in the report.
    .sort((a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER) || a.title.localeCompare(b.title));

  // ----- recently launched features (the Features tab) -----
  // Its own module and its own queries, and deliberately unable to take the
  // dashboard down with it: if a table is missing or a query fails, the tab
  // says so and every other number on the page still loads.
  const newFeatures: NewFeaturesReport | null = await computeNewFeatures(admin, current).catch((error) => {
    console.error("[DASHBOARD] new features report failed:", error);
    return null;
  });

  // ----- Bible Buddy Match (its own tab, lib/matchGameReport.ts) -----
  const matchGame: MatchGameReport | null = await computeMatchGameReport(admin, current).catch((error) => {
    console.error("[DASHBOARD] match game report failed:", error);
    return null;
  });

  // ----- Bible Clue Game (its own tab, lib/clueGameReport.ts) -----
  const clueGame: ClueGameReport | null = await computeClueGameReport(admin, current).catch((error) => {
    console.error("[DASHBOARD] clue game report failed:", error);
    return null;
  });

  // ----- printed books (Wisdom of Proverbs) -----
  // From the landing-analytics events the books page, the event-page banner
  // and the book popup send (lib/wisdomOfProverbsProducts.ts). "People" =
  // distinct signed-in user, else session, else one per event.
  const who = (e: EventRow) => e.user_id || e.session_id || `${e.event_name}:${e.created_at}`;
  const bookStats = (r: Range) => {
    const inR = events.filter((e) => within(e.created_at, r));
    const count = (name: string) => inR.filter((e) => e.event_name === name).length;
    const people = (name: string) => new Set(inR.filter((e) => e.event_name === name).map(who)).size;
    const amazonNames = ["wisdom_hardcover_amazon_clicked", "wisdom_paperback_amazon_clicked", "wisdom_journal_amazon_clicked"];
    return {
      pageViews: count("wisdom_book_page_viewed"),
      pageVisitors: people("wisdom_book_page_viewed"),
      hardcoverClicks: count("wisdom_hardcover_amazon_clicked"),
      hardcoverPeople: people("wisdom_hardcover_amazon_clicked"),
      paperbackClicks: count("wisdom_paperback_amazon_clicked"),
      paperbackPeople: people("wisdom_paperback_amazon_clicked"),
      journalClicks: count("wisdom_journal_amazon_clicked"),
      amazonPeople: new Set(inR.filter((e) => amazonNames.includes(e.event_name)).map(who)).size,
      bannerViews: count("wisdom_book_banner_viewed"),
      bannerClicks: count("wisdom_book_banner_clicked"),
      popupViews: count("wisdom_book_popup_impression"),
      popupClicks: count("wisdom_book_popup_clicked"),
      popupDismissed: count("wisdom_book_popup_dismissed"),
    };
  };
  const booksCur = bookStats(current);
  const booksPrev = bookStats(previous);
  const bookSourceCounts = new Map<string, number>();
  for (const e of events) {
    if (e.event_name !== "wisdom_book_page_viewed" || !inCur(e.created_at)) continue;
    const label =
      e.source === "proverbs_event_page" ? "Proverbs event page"
      : e.source === "book_popup" ? "Book popup"
      : e.source && e.source !== "Direct" ? e.source
      : "No referrer (typed in, bookmark or app)";
    bookSourceCounts.set(label, (bookSourceCounts.get(label) || 0) + 1);
  }
  const books = {
    ...booksCur,
    pageViewsChange: change(booksCur.pageViews, booksPrev.pageViews),
    amazonClicks: booksCur.hardcoverClicks + booksCur.paperbackClicks + booksCur.journalClicks,
    amazonClicksChange: change(
      booksCur.hardcoverClicks + booksCur.paperbackClicks + booksCur.journalClicks,
      booksPrev.hardcoverClicks + booksPrev.paperbackClicks + booksPrev.journalClicks,
    ),
    clickRate: rate(booksCur.amazonPeople, booksCur.pageVisitors),
    sources: [...bookSourceCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([source, views]) => ({ source, views })),
  };

  // ----- the iPhone app (2026-11-02) -----
  //
  // Three different things, deliberately kept apart, because collapsing them
  // is how you end up believing a tap is a download:
  //
  //   taps      - somebody pressed a "get the app" button. Ours, exact.
  //   downloads - Apple actually installed it. Only Apple knows, and only
  //               about a day late. See lib/appStoreConnect.ts.
  //   app users - somebody OPENED the app. The only one of the three that
  //               says anything about whether the app is keeping people,
  //               which is the question Louis actually wants answered.
  //
  // Taps arrive on two different rails: the public landing page writes
  // landing_page_events (no account yet), while the in-app banner writes
  // master_actions (signed in). Neither alone is the total.
  type AppActionRow = ActionRow & { event_metadata: { placement?: string } | null };
  const appActionRows = await fetchAll<AppActionRow>(admin, "master_actions", "user_id, action_type, created_at, event_metadata", (q) =>
    q
      .in("action_type", ["native_app_session", "install_banner_app_store_clicked", "appstore_popup_clicked", "android_beta_popup_clicked"])
      .gte("created_at", previous.start.toISOString())
      .lt("created_at", current.end.toISOString())
      .neq("user_id", OWNER_USER_ID),
  );

  // A separate, tiny query rather than adding metadata to the main events
  // fetch: placement only matters for this one event, and the main fetch
  // pulls every landing event in the window.
  type TapRow = { user_id: string | null; session_id: string | null; metadata: Record<string, unknown> | null; created_at: string };
  const appTapRows = await fetchAll<TapRow>(admin, "landing_page_events", "user_id, session_id, metadata, created_at", (q) =>
    q
      .eq("event_name", "clicked_app_store")
      .gte("created_at", previous.start.toISOString())
      .lt("created_at", current.end.toISOString()),
  );

  // The third rail, since 14 Nov 2026. The two store popups are now shown by
  // the popup coordinator (components/popups/PopupCoordinator.tsx), which
  // deliberately does not write master_actions - seeing or tapping a popup is
  // not study activity. Its taps are popup_cta_clicked in landing_page_events,
  // with the popup's id in metadata.promotion_id. Without this the "popup on
  // sign-in" rows would have gone to zero the day the coordinator went on.
  // The old action types above are still read, so earlier weeks keep their
  // numbers and a week that spans the change adds up.
  const popupTapRows = await fetchAll<TapRow>(admin, "landing_page_events", "user_id, session_id, metadata, created_at", (q) =>
    q
      .eq("event_name", "popup_cta_clicked")
      .gte("created_at", previous.start.toISOString())
      .lt("created_at", current.end.toISOString())
      .neq("user_id", OWNER_USER_ID),
  );
  const popupTapsIn = (popupId: string, r: Range) =>
    popupTapRows.filter(
      (t) => within(t.created_at, r) && (t.metadata as { promotion_id?: string } | null)?.promotion_id === popupId,
    ).length;

  // ----- study sign-up popups -----
  //
  // One row per sign-up popup in lib/popups/catalog.ts (an entry with
  // `event`). Counted over the whole campaign, not the selected window: a
  // sign-up drive is a few weeks long and "how is it doing" means all of it.
  //
  // A tap and a registration are different events and are kept apart:
  //   taps         popup_cta_clicked                  pressed Sign Me Up
  //   registered   popup_registration_completed       the row was saved, in the popup
  //              + community_event_joined, via=popup  ...or finished on the study's page
  //                                                   (account needed a name or photo first)
  // Louis's own account is left out, as everywhere on this page.
  type SignupEventRow = { user_id: string | null; session_id: string | null; event_name: string; metadata: Record<string, unknown> | null; created_at: string };
  const signupPopups = POPUP_CATALOG.filter((popup) => popup.event);
  // Read once for the sign-up rows below and for the whole-system table after
  // them. 13 Nov 2026 is the day the coordinator was switched on.
  const POPUP_SYSTEM_SINCE = "2026-11-13";
  const signupEventRows = await fetchAll<SignupEventRow>(admin, "landing_page_events", "user_id, session_id, event_name, metadata, created_at", (q) =>
    q
      .in("event_name", ["popup_shown", "popup_dismissed", "popup_cta_clicked", "popup_registration_completed", "community_event_joined"])
      .gte("created_at", `${POPUP_SYSTEM_SINCE}T00:00:00Z`)
      // neq alone would also drop rows with no user, which is every
      // sign-up finished on the study's page.
      .or(`user_id.is.null,user_id.neq.${OWNER_USER_ID}`),
  );
  const studySignups = await Promise.all(
    signupPopups.map(async (popup) => {
      const slug = popup.event!.slug;
      const event = getCommunityEvent(slug);
      const mine = signupEventRows.filter((row) => (row.metadata as { promotion_id?: string } | null)?.promotion_id === popup.id);
      const people = (name: string) => new Set(mine.filter((row) => row.event_name === name).map((row) => row.user_id || row.session_id || row.created_at)).size;
      const finishedOnPage = signupEventRows.filter((row) => {
        const meta = (row.metadata || {}) as { event?: string; via?: string; promotion_id?: string };
        return row.event_name === "community_event_joined" && meta.event === slug && meta.via === "popup" && !meta.promotion_id;
      }).length;
      const members = await admin.from("community_event_members").select("user_id", { count: "exact", head: true }).eq("event_slug", slug);
      const shown = people("popup_shown");
      const registered = people("popup_registration_completed") + finishedOnPage;
      return {
        popupId: popup.id,
        slug,
        title: event?.title || popup.headline,
        startDate: event?.startDate || null,
        endsAt: popup.expiresAt,
        totalSignedUp: members.count ?? 0,
        shown,
        dismissed: people("popup_dismissed"),
        taps: people("popup_cta_clicked"),
        registered,
        // Of the people who saw it, how many ended up registered through it.
        conversion: rateOrNull(registered, shown),
      };
    }),
  );

  // ----- the completed day popup -----
  //
  // One popup, one section (Louis, 2026-11-15: "it's just one completed day
  // pop-up template for all of them. So I don't need 7 different devotionals
  // ... today, 22 people finished a day and saw the pop-up, and this many
  // people did this, this many people did that").
  //
  // It is components/DevotionalDayCompletionModal.tsx, shown every time
  // somebody finishes a study day, whichever study. Every study is added
  // together here on purpose; the study and the day are on each event if a
  // breakdown is ever wanted.
  //
  // Counted in TIMES, not people, because one person finishes many days and
  // each finish is its own popup with its own answer. "People" is alongside
  // so a quiet day is not mistaken for a busy one. A person can do two
  // things with one popup (open Amazon, which is a new tab, then start the
  // next day), so the answers can add up to more than the times shown.
  // "Did nothing" is what is left: the popup was shown and no answer was
  // recorded - the app was closed, or the page was left another way.
  const DAY_POPUP_SINCE = "2026-11-15";
  type DayPopupRow = {
    user_id: string | null;
    session_id: string | null;
    event_name: string;
    metadata: Record<string, unknown> | null;
    created_at: string;
    page_path: string | null;
  };
  const dayPopupRowsAll = await fetchAll<DayPopupRow>(admin, "landing_page_events", "user_id, session_id, event_name, metadata, created_at, page_path", (q) =>
    q
      .in("event_name", [
        "day_complete_popup_shown",
        "day_complete_next_clicked",
        "day_complete_bookshelf_clicked",
        "day_complete_closed",
        "day_complete_book_shown",
        "study_guide_amazon_clicked",
      ])
      .gte("created_at", `${DAY_POPUP_SINCE}T00:00:00Z`)
      .or(`user_id.is.null,user_id.neq.${OWNER_USER_ID}`),
  );
  // Design previews are not readers. All 15 "shown" events up to 19 Nov came
  // from throwaway preview pages (/day-complete-preview-tmp,
  // /zz-abraham-popup-preview) on launch morning; one of them, under an
  // account that is not the owner's, was the "1" on this card.
  const isPreviewPath = (path: string | null) => /preview/i.test(path || "");
  const dayPopupRows = dayPopupRowsAll.filter((row) => !isPreviewPath(row.page_path));
  // The finishes the popup should answer, from the completion record itself
  // and not from the popup - so a popup that never opened shows up as a gap.
  // Only Bible in One Year writes one: its bible_in_one_year_day_completed is
  // the finished day. A study's devotional_day_completed is NOT - it is
  // written when the Overview is ticked (1 of the day's 4 parts), and it is
  // what the feed calls "Completed Day N". The 4/4 study finish is not stored
  // anywhere, so it cannot be a denominator here; studies show shown only.
  type DayFinishRow = { user_id: string | null; created_at: string };
  const bibleYearFinishRows = await fetchAll<DayFinishRow>(admin, "master_actions", "user_id, created_at", (q) =>
    q
      .eq("action_type", "bible_in_one_year_day_completed")
      .gte("created_at", `${DAY_POPUP_SINCE}T00:00:00Z`)
      .neq("user_id", OWNER_USER_ID),
  );
  const isBibleYearPopup = (row: DayPopupRow) => (row.metadata as { guide?: string } | null)?.guide === "Bible in One Year";
  // Midnight in Berlin, where Louis is, so "today" is his today.
  const dayPopupTodayStart = (() => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
    const num = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
    return now.getTime() - ((num("hour") % 24) * 3600 + num("minute") * 60 + num("second")) * 1000;
  })();
  const dayPopupIn = (label: string, fromMs: number) => {
    const rows = dayPopupRows.filter((row) => Date.parse(row.created_at) >= fromMs);
    const times = (name: string) => rows.filter((row) => row.event_name === name).length;
    const shown = times("day_complete_popup_shown");
    const amazon = rows.filter(
      (row) => row.event_name === "study_guide_amazon_clicked" && (row.metadata as { placement?: string } | null)?.placement === "day_complete",
    ).length;
    const nextDay = times("day_complete_next_clicked");
    const bookshelf = times("day_complete_bookshelf_clicked");
    const closed = times("day_complete_closed");
    const shownRows = rows.filter((row) => row.event_name === "day_complete_popup_shown");
    const bibleYearShown = shownRows.filter(isBibleYearPopup).length;
    const bibleYearFinished = bibleYearFinishRows.filter((row) => Date.parse(row.created_at) >= fromMs);
    return {
      label,
      shown,
      // Bible in One Year: finished days (completion record) against popups.
      // Days and people are separate on purpose - one reader can finish five.
      bibleYearFinishedDays: bibleYearFinished.length,
      bibleYearFinishedPeople: new Set(bibleYearFinished.map((row) => row.user_id)).size,
      bibleYearShown,
      bibleYearCoverage: rateOrNull(bibleYearShown, bibleYearFinished.length),
      studyShown: shownRows.length - bibleYearShown,
      people: new Set(rows.filter((row) => row.event_name === "day_complete_popup_shown").map((row) => row.user_id || row.session_id || row.created_at)).size,
      nextDay,
      bookshelf,
      closed,
      amazon,
      // How many of those popups had the book on them at all.
      bookShown: times("day_complete_book_shown"),
      didNothing: Math.max(0, shown - nextDay - bookshelf - closed),
    };
  };
  const dayCompletePopup = {
    since: DAY_POPUP_SINCE,
    rows: [
      dayPopupIn("Today", dayPopupTodayStart),
      dayPopupIn("Last 7 days", Date.now() - 7 * 86_400_000),
      dayPopupIn("Since it went on", Date.parse(`${DAY_POPUP_SINCE}T00:00:00Z`)),
    ],
  };

  // ----- the popup system as a whole -----
  //
  // One row per popup in lib/popups/catalog.ts, the single list the
  // coordinator shows from. People, not events: somebody shown a popup twice
  // is one person. Whole life of the system, not the selected window - it is
  // days old and a popup is seen at most twice by anybody.
  const popupPerson = (row: SignupEventRow) => row.user_id || row.session_id || row.created_at;
  const popupIdOf = (row: SignupEventRow) => (row.metadata as { promotion_id?: string } | null)?.promotion_id || "";
  const catalogIds = new Set(POPUP_CATALOG.map((popup) => popup.id));
  const systemRows = signupEventRows.filter((row) => catalogIds.has(popupIdOf(row)));
  const peopleWho = (name: string, popupId?: string) =>
    new Set(systemRows.filter((row) => row.event_name === name && (!popupId || popupIdOf(row) === popupId)).map(popupPerson)).size;
  // A close is one of two things. "Don't show again" (method "never") is
  // somebody blocking that popup for good; everything else - Maybe later, the
  // ✕, Escape, a tap outside - is skipping it, and it may come back once.
  const closedHow = (blocked: boolean, popupId?: string) =>
    new Set(
      systemRows
        .filter(
          (row) =>
            row.event_name === "popup_dismissed" &&
            (!popupId || popupIdOf(row) === popupId) &&
            ((row.metadata as { method?: string } | null)?.method === "never") === blocked,
        )
        .map(popupPerson),
    ).size;
  // What each popup did BEFORE it moved into the coordinator on 15 Nov 2026,
  // when it was its own component under its own event names (no
  // promotion_id), plus the ones that were retired. Nothing here is running
  // outside the system any more: every live popup is a catalog row above, and
  // these rows are its earlier history so the numbers are not lost.
  const OLDER_POPUPS: {
    id: string;
    title: string;
    kind: string;
    status: string;
    about: string;
    shown: string;
    clicked: string[];
    skipped: string;
    signedUp?: string;
    /** Count "saw it" from user_popups_seen instead: its events were not kept. */
    seenPopupId?: string;
  }[] = [
    {
      id: "beginning_of_everything_2026",
      title: "The Beginning of Everything invitation",
      kind: "Study sign-up, before the move",
      status: "Moved into the system 15 Nov",
      about:
        "Once per person who is not in the study, on its own trigger. Saw it is counted from accounts and is right; its clicks, closes and sign-ups were never recorded. From 15 Nov it is in the list above and all of it is counted.",
      seenPopupId: "beginning_of_everything_2026",
      shown: "beginning_popup_impression",
      clicked: ["beginning_popup_join_clicked"],
      skipped: "beginning_popup_dismissed",
      signedUp: "beginning_popup_join_success",
    },
    {
      id: "community_event_day",
      title: "Day N is ready (daily study popup)",
      kind: "Daily reminder",
      status: "Retired 15 Nov",
      about: "Members of the live study got it once a day. Retired so they see the other popups.",
      shown: "community_event_day_popup_impression",
      clicked: ["community_event_day_popup_clicked"],
      skipped: "community_event_day_popup_dismissed",
    },
    {
      id: "weekly_feed",
      title: "Weekly prayer request / poll",
      kind: "Feed nudge, before the move",
      status: "Moved into the system 15 Nov",
      about: "Once a week per person: a prayer request on a Sunday week, the poll on a Wednesday week. Now two rows in the list above.",
      shown: "weekly_popup_impression",
      clicked: ["weekly_popup_prayer_clicked", "weekly_popup_poll_voted"],
      skipped: "weekly_popup_dismissed",
    },
    {
      id: "new_games_2026_11",
      title: "2 New Game Modes",
      kind: "Announcement, before the move",
      status: "Moved into the system 15 Nov",
      about: "Once per signed-in person. Bible Memory and Bible Word Search.",
      shown: "new_games_popup_impression",
      clicked: ["new_games_popup_clicked"],
      skipped: "new_games_popup_dismissed",
    },
    {
      id: "bible_lock_2026_11",
      title: "Bible Lock",
      kind: "Announcement, before the move",
      status: "Moved into the system 15 Nov",
      about: "Once, on an iPhone that can run the lock and has not set it up.",
      shown: "bible_lock_popup_impression",
      clicked: ["bible_lock_popup_clicked"],
      skipped: "bible_lock_popup_dismissed",
    },
    {
      id: "wisdom_proverbs_launch_2026",
      title: "The Wisdom of Proverbs has started",
      kind: "Study launch",
      status: "Ended",
      about: "Once, to members who had not started when the study opened on 1 October.",
      shown: "proverbs_launch_popup_impression",
      clicked: ["proverbs_launch_popup_clicked"],
      skipped: "proverbs_launch_popup_dismissed",
    },
    {
      id: "wisdom_proverbs_book_2026",
      title: "Wisdom of Proverbs book",
      kind: "Announcement",
      status: "Removed 15 Nov",
      about: "Was switched off and had never been turned on for anyone since.",
      shown: "wisdom_book_popup_impression",
      clicked: ["wisdom_book_popup_clicked"],
      skipped: "wisdom_book_popup_dismissed",
    },
  ];
  const OLDER_SINCE = "2026-10-01";
  const olderNames = OLDER_POPUPS.flatMap((p) => [p.shown, ...p.clicked, p.skipped, ...(p.signedUp ? [p.signedUp] : [])]);
  const olderRows = await fetchAll<{ user_id: string | null; session_id: string | null; event_name: string; created_at: string }>(
    admin,
    "landing_page_events",
    "user_id, session_id, event_name, created_at",
    (q) => q.in("event_name", olderNames).gte("created_at", `${OLDER_SINCE}T00:00:00Z`).or(`user_id.is.null,user_id.neq.${OWNER_USER_ID}`),
  );
  const olderPeople = (names: string[]) =>
    new Set(olderRows.filter((row) => names.includes(row.event_name)).map((row) => row.user_id || row.session_id || row.created_at)).size;
  const seenOnAccounts: Record<string, number> = {};
  for (const p of OLDER_POPUPS) {
    if (!p.seenPopupId) continue;
    const { count } = await admin
      .from("user_popups_seen")
      .select("user_id", { count: "exact", head: true })
      .eq("popup_id", p.seenPopupId)
      .neq("user_id", OWNER_USER_ID);
    seenOnAccounts[p.id] = count ?? 0;
  }
  const popupSwitchRows = await admin.from("popup_settings").select("popup_id, enabled");
  const switchedOn = new Set((popupSwitchRows.data || []).filter((row) => row.enabled).map((row) => row.popup_id as string));

  const popupSystem = {
    since: POPUP_SYSTEM_SINCE,
    sawAny: peopleWho("popup_shown"),
    skippedAny: closedHow(false),
    blockedAny: closedHow(true),
    tappedAny: peopleWho("popup_cta_clicked"),
    tapRate: rateOrNull(peopleWho("popup_cta_clicked"), peopleWho("popup_shown")),
    rows: POPUP_CATALOG.map((popup) => {
      const shown = peopleWho("popup_shown", popup.id);
      const taps = peopleWho("popup_cta_clicked", popup.id);
      const signup = studySignups.find((s) => s.popupId === popup.id);
      return {
        id: popup.id,
        title: signup?.title || popup.cardTitle || popup.headline,
        kind: popup.event
          ? "Study sign-up"
          : popup.weekly
            ? "Every week"
            : popup.kind === "tutorial"
              ? "How-to"
              : popup.kind === "ask"
                ? "App store ask"
                : "Announcement",
        shown,
        skipped: closedHow(false, popup.id),
        // Only the popups that offer "Don't show again" can be blocked.
        blocked: popup.offerNeverAgain ? closedHow(true, popup.id) : null,
        taps,
        tapRate: rateOrNull(taps, shown),
        // Only a sign-up has something to register for.
        registered: signup ? signup.registered : null,
        status: !switchedOn.has(popup.id)
          ? "Off"
          : popup.expiresAt && Date.parse(popup.expiresAt) <= Date.now()
            ? "Ended"
            : popup.expiresAt
              ? `On until ${new Date(popup.expiresAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/Berlin" })}`
              : "On",
        about: popup.description,
        system: "new" as const,
        since: POPUP_SYSTEM_SINCE,
      };
    }).sort((a, b) => b.shown - a.shown),
    older: OLDER_POPUPS.map((p) => {
      const shown = p.seenPopupId ? seenOnAccounts[p.id] ?? 0 : olderPeople([p.shown]);
      const taps = olderPeople(p.clicked);
      return {
        id: p.id,
        title: p.title,
        kind: p.kind,
        shown,
        skipped: olderPeople([p.skipped]),
        blocked: null as number | null,
        taps,
        // No clicks on record is "not measured", not 0%.
        tapRate: p.seenPopupId && !taps ? null : rateOrNull(taps, shown),
        registered: p.signedUp ? olderPeople([p.signedUp]) : (null as number | null),
        status: p.status,
        about: p.about,
        system: "older" as const,
        since: OLDER_SINCE,
      };
    }),
  };

  const PLACEMENT_LABEL: Record<string, string> = {
    hero: "Landing page - top",
    buddies: "Landing page - meet your buddy",
    bottom_cta: "Landing page - bottom",
    home_banner: "In-app banner",
    login_popup: "iPhone popup in the browser",
    completion_popup: "After finishing a reading",
    android_popup: "Android popup in the browser",
    android_page_view: "Android beta page opened",
    android_page_step1: "Android beta - joined group",
    android_page_step2: "Android beta - went to Play",
    android_page_ios_fallback: "Android beta page - went to iOS instead",
  };

  const tapsIn = (r: Range) => {
    const byPlacement = new Map<string, number>();
    let total = 0;
    for (const t of appTapRows) {
      if (!within(t.created_at, r)) continue;
      const key = String((t.metadata as { clickedFrom?: string } | null)?.clickedFrom || "unknown");
      byPlacement.set(key, (byPlacement.get(key) || 0) + 1);
      total += 1;
    }
    for (const a of appActionRows) {
      if (!within(a.created_at, r)) continue;
      // Both the dashboard banner and the after-a-reading popup write
      // install_banner_app_store_clicked, so the action type alone cannot
      // tell them apart - the placement in the metadata can.
      const key =
        a.action_type === "appstore_popup_clicked" ? "login_popup"
        : a.action_type === "install_banner_app_store_clicked"
          ? a.event_metadata?.placement || "home_banner"
          : null;
      if (!key) continue;
      byPlacement.set(key, (byPlacement.get(key) || 0) + 1);
      total += 1;
    }
    const coordinatorTaps = popupTapsIn("ask_app_store", r);
    if (coordinatorTaps) {
      byPlacement.set("login_popup", (byPlacement.get("login_popup") || 0) + coordinatorTaps);
      total += coordinatorTaps;
    }
    return { total, byPlacement };
  };

  const tapsCur = tapsIn(current);
  const tapsPrev = tapsIn(previous);

  /**
   * The Android beta funnel, counted on its own.
   *
   * Google will not open the public listing until TESTERS_NEEDED people
   * have kept the app installed for a fortnight, so the number that
   * matters is not taps - it is how many reached step 2, the Play opt-in.
   * Mixed into the iPhone total it is invisible, hence its own block.
   *
   * Still only our side of the line: Play does not tell us who installed,
   * so step 2 is the furthest we can see. The real tester count lives in
   * Play Console under Closed testing.
   */
  const androidIn = (r: Range) => {
    const step = (placement: string) =>
      appTapRows.filter(
        (t) =>
          within(t.created_at, r) &&
          String((t.metadata as { clickedFrom?: string } | null)?.clickedFrom || "") === placement,
      ).length;
    const popupTaps =
      appActionRows.filter((a) => a.action_type === "android_beta_popup_clicked" && within(a.created_at, r)).length +
      popupTapsIn("ask_android_beta", r);
    const landingTaps = appTapRows.filter(
      (t) =>
        within(t.created_at, r) &&
        (t.metadata as { store?: string } | null)?.store === "android" &&
        ["hero", "buddies", "bottom_cta"].includes(
          String((t.metadata as { clickedFrom?: string } | null)?.clickedFrom || ""),
        ),
    ).length;
    return {
      landingTaps,
      popupTaps,
      pageViews: step("android_page_view"),
      joinedGroup: step("android_page_step1"),
      wentToPlay: step("android_page_step2"),
    };
  };
  const androidCur = androidIn(current);
  const androidPrev = androidIn(previous);

  const appUsersIn = (r: Range) =>
    new Set(
      appActionRows
        .filter((a) => a.action_type === "native_app_session" && within(a.created_at, r) && a.user_id)
        .map((a) => a.user_id as string),
    );
  const appUsersCur = appUsersIn(current);

  // Apple's numbers, if the key is installed and Apple has published them.
  // Never allowed to break the dashboard: a slow or failing Apple is a
  // missing number, not a 500 on a page Louis opens every day.
  let downloads: {
    total: number;
    days: Array<{ date: string; units: number }>;
    waiting: boolean;
    /** The newest day Apple HAS published, even when it falls outside the window. */
    latest: { date: string; units: number } | null;
  } = { total: 0, days: [], waiting: true, latest: null };
  if (appStoreConnectConfigured()) {
    try {
      const windowDays = Math.max(1, Math.ceil((current.end.getTime() - current.start.getTime()) / 86_400_000));
      // At least three days, whatever the window. On Today or Yesterday the
      // window alone asks only for days Apple has not published yet, and the
      // card then has nothing to fall back on - which is the whole reason it
      // sat on a dash while App Store Connect was showing real numbers.
      const sales = await fetchRecentSales(Math.min(30, Math.max(3, windowDays + 1)));
      const inWindow = sales.filter((s) => within(`${s.date}T12:00:00.000Z`, current));
      const newest = sales.length ? sales[sales.length - 1] : null;
      downloads = {
        total: inWindow.reduce((sum, s) => sum + s.units, 0),
        days: inWindow.map((s) => ({ date: s.date, units: s.units })),
        waiting: inWindow.length === 0,
        latest: newest ? { date: newest.date, units: newest.units } : null,
      };
    } catch {
      downloads = { total: 0, days: [], waiting: true, latest: null };
    }
  }

  const appStore = {
    configured: appStoreConnectConfigured(),
    taps: tapsCur.total,
    tapsChange: change(tapsCur.total, tapsPrev.total),
    tapsByPlacement: [...tapsCur.byPlacement.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([key, count]) => ({ placement: PLACEMENT_LABEL[key] || key, count })),
    downloads: downloads.total,
    downloadsWaiting: downloads.waiting,
    downloadDays: downloads.days,
    downloadsLatest: downloads.latest,
    // Only meaningful once both halves exist. Taps can exceed downloads
    // (people look and leave) and downloads can exceed taps (App Store
    // search, word of mouth), so this is a ratio, never a funnel.
    tapToDownload: downloads.waiting || !tapsCur.total ? null : Math.round((downloads.total / tapsCur.total) * 1000) / 10,
    appUsers: appUsersCur.size,
    appUsersChange: change(appUsersCur.size, appUsersIn(previous).size),
    appSessions: appActionRows.filter((a) => a.action_type === "native_app_session" && inCur(a.created_at)).length,
    android: {
      betaOpen: ANDROID_BETA_OPEN,
      testersNeeded: ANDROID_TESTERS_NEEDED,
      landingTaps: androidCur.landingTaps,
      popupTaps: androidCur.popupTaps,
      pageViews: androidCur.pageViews,
      pageViewsChange: change(androidCur.pageViews, androidPrev.pageViews),
      joinedGroup: androidCur.joinedGroup,
      joinedGroupChange: change(androidCur.joinedGroup, androidPrev.joinedGroup),
      wentToPlay: androidCur.wentToPlay,
      wentToPlayChange: change(androidCur.wentToPlay, androidPrev.wentToPlay),
    },
  };

  // ----- content -----
  const chapters =(chapterProgress as { chapters: Record<string, { status: string }>; nextChapter?: string; paused?: boolean }).chapters;
  const content = {
    published: Object.values(chapters).filter((c) => c.status === "published" || c.status === "committed").length,
    // Was the literal 1189. Same number, now summed from the per-book chapter
    // counts, so a corrected book count moves the total instead of leaving it
    // quietly disagreeing. progress.json cannot supply it: it only lists the
    // 140 chapters worked on so far, not all 1,189.
    total: TOTAL_BIBLE_CHAPTERS,
    next: (chapterProgress as { nextChapter?: string }).nextChapter || null,
  };

  /**
   * EVERY EMAIL IN ONE LIST (rewritten 2026-11-10).
   *
   * Louis: "I want ONE authoritative email management and analytics system,
   * not three different implementations competing with each other."
   *
   * ONE SOURCE OF TRUTH: ses_campaign_stats, a live view over what we
   * actually sent, keyed by campaign_id, holding every campaign.
   *
   * What this replaced, and why it had to: the panel used to build its sent
   * rows from email_campaign_stats - 24 rows, keyed by SUBJECT, refreshed by
   * a six-hourly cron, left over from Systeme - while /admin/campaigns read
   * ses_campaign_stats. Thirteen of those 24 are the SAME emails as
   * campaigns. Their sent and click counts agree exactly; their opens do not.
   * "Moses thought he was the wrong person" read 994 opens here and 2,324 on
   * the campaigns page, and "60 days through Higher Hope" appeared twice.
   * Two pages, two numbers, one email.
   *
   * So the Systeme table now contributes ONLY subjects that have no campaign
   * of their own - the genuine Systeme-only history - and every row carries
   * the source it came from. Nothing is dropped and nothing is counted twice.
   *
   * See docs/EMAIL_AUDIT.md.
   */
  type EmailRow = {
    campaignId: string | null;
    subject: string;
    kind: string | null;
    /** sent | sending | armed | scheduled | paused | missed | draft */
    state: string;
    /**
     * A recurring trigger rather than a one-time send. 22 rows read
     * "sending" at the time of writing and not one of them was a send in
     * flight: that is how an automation is stored - armed, no date, send to
     * whoever is due, forever.
     */
    automated: boolean;
    /** What the date in `when` IS, so the two are never mixed silently. */
    whenKind: "sent" | "scheduled" | "started" | null;
    when: string | null;
    recipients: number | null;
    opens: number | null;
    clicks: number | null;
    /**
     * Readers who landed on the site from this email. Replaced SES clicks on
     * 2026-11-09, when click tracking was turned off so email links could
     * open the app. Null for anything that predates it.
     */
    arrivals: number | null;
    bounces: number | null;
    /** "ses" is our own sending. "systeme" is history from the old tool. */
    source: "ses" | "systeme";
  };

  const [sesStatsRes, campaignMetaRes, legacyStatsRes] = await Promise.all([
    admin
      .from("ses_campaign_stats")
      .select("campaign_id, subject, status, scheduled_for, started_at, completed_at, sent, failed, opens, clicks, bounces"),
    admin.from("email_campaigns").select("campaign_id, kind, created_at"),
    admin
      .from("email_campaign_stats")
      .select("name, sent_at, recipients, opens, clicks")
      .not("sent_at", "is", null)
      .order("sent_at", { ascending: false })
      .limit(40),
  ]);

  type SesStatRow = {
    campaign_id: string; subject: string | null; status: string | null;
    scheduled_for: string | null; started_at: string | null; completed_at: string | null;
    sent: number | null; failed: number | null; opens: number | null; clicks: number | null; bounces: number | null;
  };
  const sesRows = (sesStatsRes.data || []) as SesStatRow[];
  const kindById = new Map(
    ((campaignMetaRes.data || []) as Array<{ campaign_id: string; kind: string | null; created_at: string | null }>)
      .map((c) => [c.campaign_id, c]),
  );

  /**
   * Arrivals per campaign, counted DISTINCT by reader the way the campaigns
   * page counts them, so a reload is not a second person.
   */
  const arrivalRows = await fetchAll<{ campaign_id: string | null; session_id: string | null; user_id: string | null }>(
    admin,
    "email_arrivals",
    "campaign_id, session_id, user_id, occurred_at",
    (q) => q,
    "occurred_at",
  );
  const arrivalsByCampaign = new Map<string, Set<string>>();
  for (const a of arrivalRows) {
    const key = a.campaign_id || "";
    if (!key) continue;
    if (!arrivalsByCampaign.has(key)) arrivalsByCampaign.set(key, new Set());
    arrivalsByCampaign.get(key)!.add(a.user_id || a.session_id || "anon");
  }

  const nowIso = new Date().toISOString();

  /**
   * An automation, not a one-time campaign: armed with no date on it. The
   * cron decides who is due rather than a column, so giving it a single send
   * date would be inventing one.
   */
  const isAutomation = (c: SesStatRow) =>
    c.status === "sending" && !c.scheduled_for && !c.completed_at;

  /**
   * HOW MANY HAVE ACTUALLY GONE OUT, READ LIVE (kept from 2026-10-28).
   *
   * email_campaign_sends is written as each address is claimed, so it is
   * current to the second. Without it a campaign posting to five thousand
   * people right now showed "not sent yet" until the stats cron caught up -
   * exactly what Louis caught on the day the Genesis campaign went out. One
   * head count per unfinished campaign, in parallel, capped so this cannot
   * become sixty round trips.
   */
  const unfinished = sesRows.filter((c) => c.status !== "done");
  const liveCounts = new Map<string, number>();
  await Promise.all(
    unfinished.slice(0, 30).map(async (c) => {
      const { count } = await admin
        .from("email_campaign_sends")
        .select("*", { count: "exact", head: true })
        .eq("campaign_id", c.campaign_id)
        .eq("status", "sent");
      liveCounts.set(c.campaign_id, count ?? 0);
    }),
  );

  /**
   * The status column and the date BOTH matter. This used to read
   * `scheduled_for ? "scheduled" : ...`, so any row with a date said
   * "scheduled" whatever its status was - a paused campaign and a campaign
   * mid-send looked identical, and both looked like they were waiting their
   * turn.
   */
  const stateOf = (c: SesStatRow): string => {
    if (c.status === "done" || c.completed_at) return "sent";
    const delivered = liveCounts.get(c.campaign_id) ?? 0;
    const due = !c.scheduled_for || c.scheduled_for <= nowIso;
    if (c.status === "sending") {
      if (isAutomation(c)) return "sending";
      if (delivered > 0) return "sending";
      return due ? "armed" : "scheduled";
    }
    // A date that has already passed with nothing sent did not happen, and
    // calling that "scheduled" is how the 25 October email sat at the top of
    // the list three days after its date.
    if (c.status === "paused") return due && delivered === 0 ? "missed" : "paused";
    return c.status || "draft";
  };

  /** "(per-person) you finished a devotional" reads as an internal label. */
  const cleanSubject = (s: string | null, id: string) =>
    (s || id).replace(/^\(per-person\)\s*/i, "").trim() || id;

  /**
   * SES stopped counting clicks on 2026-11-09, when click tracking was turned
   * off so that email links could open the app rather than awstrack.me. A
   * one-time send after that date therefore has no click number - and zero is
   * the wrong thing to print, because "nobody clicked" and "clicks are no
   * longer counted" are different facts. Null means the second, and the
   * screen says so. Arrivals are what replaced it.
   *
   * An automation that is still running keeps its number: the clicks it
   * gathered before the cutoff really happened, they just stopped growing.
   */
  const CLICKS_OFF_FROM = "2026-11-09";
  const clicksFor = (c: SesStatRow, automated: boolean) => {
    if (automated) return c.clicks ?? null;
    const sentOn = (c.completed_at || "").slice(0, 10);
    if (sentOn && sentOn >= CLICKS_OFF_FROM) return null;
    return c.clicks ?? null;
  };

  const sesEmailRows: EmailRow[] = sesRows.map((c) => {
    const state = stateOf(c);
    const automated = isAutomation(c);
    const when = c.completed_at || (automated ? c.started_at : c.scheduled_for || c.started_at);
    /**
     * What the date MEANS, never left blank while a date is shown.
     *
     * The last branch is the one the verify script caught: the App Store
     * launch email was started, then paused, so it has a started_at, no
     * completed_at and no scheduled_for. It was showing a date with nothing
     * saying whether that date was a plan or a fact.
     */
    const whenKind: EmailRow["whenKind"] = c.completed_at
      ? "sent"
      : automated
        ? c.started_at
          ? "started"
          : null
        : c.scheduled_for
          ? "scheduled"
          : c.started_at
            ? "started"
            : null;
    const delivered = state === "sent" ? c.sent ?? null : liveCounts.get(c.campaign_id) ?? c.sent ?? null;
    return {
      campaignId: c.campaign_id,
      subject: cleanSubject(c.subject, c.campaign_id),
      kind: kindById.get(c.campaign_id)?.kind ?? null,
      state,
      automated,
      whenKind,
      when,
      recipients: delivered,
      opens: c.opens ?? null,
      clicks: clicksFor(c, automated),
      arrivals: arrivalsByCampaign.get(c.campaign_id)?.size ?? null,
      bounces: c.bounces ?? null,
      source: "ses" as const,
    };
  });

  /**
   * Systeme-only history. A subject that also exists as a campaign is NOT
   * added - that is the thirteen-way double count the audit found.
   */
  const sesSubjects = new Set(sesRows.map((c) => (c.subject || "").trim()).filter(Boolean));
  const legacyEmailRows: EmailRow[] = ((legacyStatsRes.data || []) as Array<{
    name: string | null; sent_at: string; recipients: number | null; opens: number | null; clicks: number | null;
  }>)
    .filter((s) => s.name && !sesSubjects.has(s.name.trim()))
    .map((s) => ({
      campaignId: null,
      subject: s.name || "(no subject)",
      kind: null,
      state: "sent",
      automated: false,
      whenKind: "sent" as const,
      when: s.sent_at,
      recipients: s.recipients ?? null,
      opens: s.opens ?? null,
      clicks: s.clicks ?? null,
      arrivals: null,
      bounces: null,
      source: "systeme" as const,
    }));

  /**
   * One chronological list, most recent relevant activity first: a sent email
   * by when it went, a scheduled one by when it is due, an automation by when
   * it started. A row with no date at all sorts to the bottom rather than
   * pretending to be the newest thing here.
   */
  /** The funnel's five steps, named once: the list below excludes them. */
  const WELCOME_STEP_IDS = ["welcome-1", "welcome-2", "welcome-3", "welcome-4", "welcome-5"];

  const emailList: EmailRow[] = [...sesEmailRows, ...legacyEmailRows]
    /**
     * The five welcome steps are NOT in this list, because the funnel table
     * above owns them. Leaving them in showed each one twice on the same
     * screen, counted two different ways - the funnel reads a step as "how
     * many people are at it", the list reads a campaign as "one send, on a
     * date" - and two numbers for one email on one page is the exact failure
     * mode in CLAUDE.md's "Search before you build". One place to read a
     * thing, and for a welcome step that place is the funnel.
     */
    .filter((row) => !(row.campaignId && WELCOME_STEP_IDS.includes(row.campaignId)))
    .sort((a, b) => (b.when || "").localeCompare(a.when || ""));

  /**
   * The five-day welcome funnel, read as a funnel rather than as five
   * unrelated campaigns (Louis, 2026-11-11: "track the 5 emails at the top").
   *
   * It is a different question from the campaign list below it. A campaign
   * asks "how did that send do"; the funnel asks "where do people fall out",
   * which only makes sense step by step and needs the subscriber table as well
   * as the send stats.
   *
   * ON CLICKS, honestly, because this is where a zero lies.
   *
   * SES click tracking has been off since 2026-11-09: it rewrites links
   * through awstrack.me, and a link on that domain is not mybiblebuddy.net,
   * so iOS stopped opening the app. email_arrivals replaced it, and the
   * sender now stamps utm_source=email on our own links so an arrival
   * attributes to a campaign (lib/email/linkTagging.ts).
   *
   * All five steps are countable since 2026-11-11, when the website line from
   * step 1 went onto the other four. Before that their only CTA was the App
   * Store, and Apple reports nothing back to a sender, so there was no link of
   * ours in those bodies to stamp.
   *
   * `measurable` is kept per step rather than assumed, because the difference
   * it draws is the one that matters here: 0 visits on a step that offers a
   * link of ours means nobody clicked, and 0 on a step that does not means
   * nobody could have known. If anyone ever removes a web CTA again, the
   * column says "n/a" instead of quietly reading as apathy.
   */
  const statsById = new Map(sesRows.map((r) => [r.campaign_id, r]));

  /**
   * COUNTED, NOT FETCHED, and that is not a micro-optimisation.
   *
   * The first version of this read every subscriber row and tallied them in
   * JavaScript. PostgREST caps every response at 1,000 rows whatever the key,
   * so with 5,584 subscribers it reported the broadcast audience as 990 - a
   * number that looks entirely plausible on a dashboard and is simply wrong.
   * Seven head counts cost less than one truncated page and cannot be
   * silently capped.
   */
  const stepBuckets = [null, 1, 2, 3, 4] as const; // who is waiting for step 1..5
  const [bucket2Res, bucket1Res, retiredWelcomeRes, ...waitingRes] = await Promise.all([
    admin
      .from("email_subscribers")
      .select("email", { count: "exact", head: true })
      .not("welcome_completed_at", "is", null),
    admin
      .from("email_subscribers")
      .select("email", { count: "exact", head: true })
      .is("welcome_completed_at", null),
    admin
      .from("email_campaign_sends")
      .select("campaign_id", { count: "exact", head: true })
      .eq("campaign_id", "welcome"),
    ...stepBuckets.map((step) => {
      const q = admin
        .from("email_subscribers")
        .select("email", { count: "exact", head: true })
        .is("welcome_completed_at", null);
      return step === null ? q.is("welcome_step", null) : q.eq("welcome_step", step);
    }),
  ]);

  // A missing column means the migration has not run on this environment.
  const funnelAvailable = !bucket1Res.error && !bucket2Res.error;
  const bucket1 = bucket1Res.count ?? 0;
  const bucket2 = bucket2Res.count ?? 0;
  const sittingAtStep = new Map<number, number>(
    waitingRes.map((res, index) => [index, res.count ?? 0]),
  );

  const welcomeSteps = WELCOME_STEP_IDS.map((id, index) => {
    const stat = statsById.get(id);
    const meta = kindById.get(id);
    const sent = stat?.sent ?? 0;
    const opens = stat?.opens ?? 0;
    return {
      step: index + 1,
      campaignId: id,
      subject: stat?.subject ?? null,
      // 'sending' here means armed, not mid-send: the funnel has no end date.
      armed: (stat?.status ?? null) === "sending",
      installed: Boolean(stat || meta),
      sent,
      opens,
      bounces: stat?.bounces ?? 0,
      // Scanners inflate this. Labelled as such wherever it is shown.
      openRate: sent > 0 ? Math.round((opens / sent) * 1000) / 10 : null,
      // How many people are currently waiting to receive THIS step.
      waiting: sittingAtStep.get(index) ?? 0,
      /**
       * Readers who landed on the site from this step. Only meaningful where
       * `measurable` is true.
       */
      arrivals: arrivalsByCampaign.get(id)?.size ?? 0,
      /**
       * Whether a click on this step can be counted BY ANYONE.
       *
       * Read off the body that will actually be sent, not assumed. A step
       * whose only CTA is the App Store is unmeasurable however good the
       * instrumentation is: Apple reports nothing back to a sender. Four of
       * the five are like that, so a single blanket note under the table
       * would be wrong about step 1 or wrong about the rest.
       */
      measurable: /mybiblebuddy\.net/.test(WELCOME_SEQUENCE[index]?.body ?? ""),
    };
  });

  const welcomeFunnel = {
    available: funnelAvailable,
    steps: welcomeSteps,
    bucket1,
    bucket2,
    /** Reached the end of the funnel since it went live, not the anchored list. */
    completed: welcomeSteps[4]?.sent ?? 0,
    /** Sends by the single welcome email this funnel replaced. */
    retiredWelcomeSends: retiredWelcomeRes.count ?? 0,
    /**
     * True once at least one step carries a link of ours, which the sender
     * now stamps with utm_source=email so an arrival attributes to it.
     * Per-step `measurable` is the honest answer; this only decides whether
     * the table shows an arrivals column at all.
     */
    clicksMeasurable: welcomeSteps.some((s) => s.measurable),
  };

  return {
    window,
    range: { start: current.start.toISOString(), end: current.end.toISOString() },
    generatedAt: now.toISOString(),
    topCards,
    // All-time, minus Louis's own account, with the window's new signups as
    // context so the card says both "how many" and "still growing?".
    // Louis's own account is dropped from the total and from `registered`,
    // which is the one he is in. Null when auth could not be read.
    totalUsers: lifetimeCounts
      ? {
          value: Math.max(0, lifetimeCounts.total - 1),
          registered: Math.max(0, lifetimeCounts.withEmail - 1),
          guests: lifetimeCounts.guests,
          newInWindow: lifetimeCounts.newInWindow,
        }
      : null,
    signupWindows: lifetimeCounts ? lifetimeCounts.signupWindows : null,
    startedStudying: { value: pickedCur.length, change: change(pickedCur.length, pickedPrev.length) },
    newUsersOverTime: { points: overTime, total: last30, change: change(last30, prev30) },
    funnel,
    studyPaths: {
      total: pickedCur.length,
      paths: [
        { label: "Bible in One Year", value: modeCount.bible_year },
        { label: "Just the Bible", value: modeCount.bible },
        { label: "A devotional", value: modeCount.devotional },
      ],
      devotionals: Object.entries(devotionalBreakdown)
        .sort((a, b) => b[1] - a[1])
        .map(([title, value]) => ({ title, value })),
    },
    trafficSources,
    firstLandingPages,
    retentionTracker,
    returning: {
      activeToday: activeToday.size,
      studiedToday: studiedToday.size,
      // null, not 0, when nobody is eligible yet. See rateOrNull.
      nextDayReturn: rateOrNull(nextDayCohortReturned, nextDayCohort.length),
      nextDayEligible: nextDayCohort.length,
      nextDayReturned: nextDayCohortReturned,
      activeAfter7: rateOrNull(stillHereAfter7, cohort.length),
      onDay7: rateOrNull(onDay7, cohort.length),
      retention,
      cohortSize: cohort.length,
    },
    blog: {
      views: blogCur.length,
      change: change(blogCur.length, blogPrevCount),
      newUsers: newUsersFromBlog,
      topPosts,
      bottomPosts,
      sources: blogSources,
      promo: { impressions: promoImpressions, clicks: promoClicks, ctr: rate(promoClicks, promoImpressions) },
      readers: blogReaders,
      readersChange: change(blogReaders, blogReadersPrev),
      spark: blogSpark,
      published: publishedInWindow,
      totalPosts: BLOG_ARTICLES.length,
      postsRead: postsWithViews,
      viewsPerReader: blogReaders ? Math.round((blogCur.length / blogReaders) * 10) / 10 : 0,
    },
    popularActivities,
    email,
    emailList,
    welcomeFunnel,
    emails,
    community,
    studySignups,
    popupSystem,
    dayCompletePopup,
    studyGuides,
    books,
    appStore,
    content,
    newFeatures,
    clueGame,
    matchGame,
  };
}

export type DashboardData = Awaited<ReturnType<typeof computeDashboard>>;
