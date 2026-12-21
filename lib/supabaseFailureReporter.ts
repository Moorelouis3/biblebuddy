"use client";

/**
 * Records Supabase requests that fail, so the quiet bugs stop being quiet.
 *
 * The 8 November 2026 audit's headline recommendation was a global
 * `unhandledrejection` listener. It would have found almost nothing. supabase-js
 * does not throw when a request fails - postgrest-js catches the fetch rejection
 * and RETURNS `{ data: null, error }`, and auth-js does the same - so a failed
 * read reaches no error listener anywhere. Only storage calls and raw `fetch`
 * throw. Shipping those listeners and waiting a day would have produced an empty
 * list, and an empty list reads as "those bugs were theoretical".
 *
 * Every bug in that audit and in the 9 November verification is a failed
 * Supabase request. So this sits where all of them pass: the client's own
 * `fetch`, already wrapped in lib/supabaseAuthLock.ts for the 30s timeout.
 *
 * WHAT IT SENDS: the table, the operation, the HTTP status, a short reason and
 * `location.pathname`. Never a payload, never a filter value, never anything a
 * reader typed, and never the query string - a password-reset token lives in
 * one of those (see lib/crashRecovery.ts, fixed in the same commit).
 *
 * WHAT STOPS IT BECOMING THE OUTAGE: monitoring is the one feature that can
 * cause the failure it was added to observe. October's three database outages
 * came from an 8-second poll, and a reader on a dying connection produces a
 * failed request every few seconds. `recordBugReport` is 2-4 round trips. So
 * there are three bounds, all client-side, all free:
 *
 *   1. one post per fingerprint per page load - a screen retrying ten times
 *      posts once;
 *   2. a hard ceiling of ten posts per page load, whatever happens;
 *   3. offline sends nothing at all. A reader with no connection is not news,
 *      and the post could not arrive anyway.
 *
 * The bounds are the interesting part, so they are pure functions with no
 * browser globals in them, and npm run verify:supabase-failure-reporter runs
 * them for real rather than modelling them.
 */

/** Never more than this many reports from one page load, however bad it gets. */
export const MAX_REPORTS_PER_PAGE_LOAD = 10;

export type ReporterState = {
  /** Fingerprints already posted during this page load. */
  sent: Set<string>;
  /** How many posts have gone out, which is also sent.size, kept separate for clarity. */
  posted: number;
};

export function newReporterState(): ReporterState {
  return { sent: new Set<string>(), posted: 0 };
}

export type RequestDescription = {
  /** The table or view, or "auth" / "storage" for the non-postgrest endpoints. */
  table: string;
  operation: "select" | "insert" | "update" | "upsert" | "delete" | "rpc" | "auth" | "storage";
};

/**
 * What failed, in terms safe to send: a table name and a verb.
 *
 * Returns null for anything that is not a Supabase request, and for our own
 * reporting endpoint - a reporter that reports its own failures is a loop.
 *
 * `preferHeader` disambiguates `insert` from `upsert`: postgrest-js sends both
 * as a plain POST (it never actually sends the PUT this used to check for),
 * and only an upsert adds a `Prefer: resolution=...-duplicates` header. Without
 * it every failed upsert across the app - which is most writes to profile_stats
 * - was being filed as "insert", which is misleading when Louis reads it.
 */
export function describeSupabaseRequest(
  url: string,
  method: string,
  preferHeader?: string | null,
): RequestDescription | null {
  if (!url) return null;
  if (url.includes("/api/bug-reports")) return null;

  let path: string;
  try {
    path = url.startsWith("http") ? new URL(url).pathname : url.split("?")[0];
  } catch {
    return null;
  }

  const verb = (method || "GET").toUpperCase();

  if (path.includes("/auth/v1/")) return { table: "auth", operation: "auth" };
  if (path.includes("/storage/v1/")) return { table: "storage", operation: "storage" };

  const rest = path.match(/\/rest\/v1\/(?:rpc\/)?([A-Za-z0-9_]+)/);
  if (!rest) return null;
  const table = rest[1];
  if (path.includes("/rest/v1/rpc/")) return { table, operation: "rpc" };

  let operation: RequestDescription["operation"] =
    verb === "GET" || verb === "HEAD"
      ? "select"
      : verb === "POST"
        ? "insert"
        : verb === "PATCH"
          ? "update"
          : verb === "PUT"
            ? "upsert"
            : verb === "DELETE"
              ? "delete"
              : "select";

  if (operation === "insert" && preferHeader && /resolution=/i.test(preferHeader)) {
    operation = "upsert";
  }

  return { table, operation };
}

/**
 * One bug, one fingerprint.
 *
 * Ids in the path are replaced so that the same failure on every devotional
 * collapses into one row rather than one row per study, which is the same
 * normalisation the crash endpoint does for chunk hashes.
 */
export function failureFingerprint(input: {
  table: string;
  operation: string;
  status: number;
  reason: string;
  pathname: string;
}): string {
  const page = (input.pathname || "/")
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, "#")
    .replace(/\d+/g, "#")
    .slice(0, 120);
  const reason = (input.reason || "")
    .replace(/\d+/g, "#")
    .slice(0, 80);
  return `supabase:${input.table}:${input.operation}:${input.status}:${page}:${reason}`;
}

/**
 * The three bounds. Pure, so the test can run them rather than describe them.
 *
 * Being offline deliberately costs nothing: it returns false before the budget
 * is touched, so a reader whose connection drops and comes back still has all
 * ten reports available for the failures that can actually be posted.
 */
export function shouldReport(state: ReporterState, fingerprint: string, online: boolean): boolean {
  if (!online) return false;
  if (state.posted >= MAX_REPORTS_PER_PAGE_LOAD) return false;
  if (state.sent.has(fingerprint)) return false;
  state.sent.add(fingerprint);
  state.posted += 1;
  return true;
}

// ── The stateful part ───────────────────────────────────────────────────────

const pageState = newReporterState();

/** A local dev server has no real visitors, so its failures are noise. */
function isLocalDevHost(): boolean {
  try {
    const host = window.location.hostname;
    return host === "localhost" || host === "127.0.0.1" || host.endsWith(".local");
  } catch {
    return true;
  }
}

function isOnline(): boolean {
  try {
    // Only `false` is trustworthy: `true` means "has an interface", not "can
    // reach the internet". That is fine - the point is to suppress the
    // certainly-pointless case, not to predict success.
    return navigator.onLine !== false;
  } catch {
    return true;
  }
}

let pageUnloading = false;

try {
  if (typeof window !== "undefined") {
    // lib/supabaseClient.ts already drops a plain AbortError, because a
    // request cancelled by navigation is not a bug. WebKit does not always
    // name it that way: a fetch cut short by `window.location.href` on iOS
    // Safari can reject with a generic `TypeError: Load failed` instead,
    // which the AbortError check misses. `pagehide` fires reliably right as
    // the page is torn down, before those rejections land, so anything
    // landing after it is the same case the AbortError check already covers.
    window.addEventListener("pagehide", () => {
      pageUnloading = true;
    });
  }
} catch {
  // Monitoring must never make the thing it monitors worse.
}

/** Has this page started unloading (navigating away, closing)? */
export function isPageUnloading(): boolean {
  return pageUnloading;
}

/**
 * How long after the app returns to the foreground a failed request is still
 * blamed on that, rather than on the app itself.
 *
 * iOS suspends a WKWebView's network as soon as the app is backgrounded -
 * no navigation, no `pagehide`, just every in-flight request rejecting with
 * the same generic `TypeError: Load failed`. The rejection does not land
 * while the app is still backgrounded (nothing runs then); it lands a moment
 * after the reader switches back and `visibilitychange` fires again. So the
 * grace window has to start counting from the return to foreground, not from
 * whenever the app happened to go hidden - a reader backgrounded for a minute
 * was still outside a window measured from that first instant, which is
 * exactly backwards: the longer they were away, the less this caught.
 */
const BACKGROUND_GRACE_MS = 5000;

let lastHiddenAt: number | null = null;
let lastForegroundedAt: number | null = null;

try {
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        lastHiddenAt = Date.now();
      } else if (lastHiddenAt !== null) {
        lastForegroundedAt = Date.now();
      }
    });
  }
} catch {
  // Monitoring must never make the thing it monitors worse.
}

/** Is the app backgrounded right now, or did it just come back from being so? */
export function wasRecentlyBackgrounded(): boolean {
  try {
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return true;
  } catch {
    // fall through to the timestamp check below
  }
  return lastForegroundedAt !== null && Date.now() - lastForegroundedAt < BACKGROUND_GRACE_MS;
}

/**
 * Fire and forget. Never awaited, never throws, never the reason a page breaks.
 *
 * Deliberately uses plain `fetch` and sends no auth token: reaching for
 * `supabase.auth.getSession()` from inside the client's own fetch wrapper is a
 * recursion waiting to happen. Reports arrive unattributed, which is the right
 * trade - the table and the page are what identify the bug.
 *
 * `pathname` is the page the request was *made* from, passed in by the caller
 * (lib/supabaseClient.ts) rather than read here. This function only runs once
 * the request has already failed, which on a client-side navigation can be
 * well after the reader clicked through to a different screen - reading
 * `window.location.pathname` at that point names the page they landed on, not
 * the one that made the request. A request that started on the dashboard and
 * failed after the reader had already tapped through to Admin showed up as a
 * bug on the admin page. Falls back to the current location only if a caller
 * omits it.
 */
export function reportSupabaseFailure(input: {
  url: string;
  method: string;
  status: number;
  reason: string;
  preferHeader?: string | null;
  pathname?: string;
}): void {
  try {
    if (typeof window === "undefined") return;
    if (isLocalDevHost()) return;

    const described = describeSupabaseRequest(input.url, input.method, input.preferHeader);
    if (!described) return;

    const pathname = input.pathname || window.location.pathname;
    const fingerprint = failureFingerprint({
      table: described.table,
      operation: described.operation,
      status: input.status,
      reason: input.reason,
      pathname,
    });

    if (!shouldReport(pageState, fingerprint, isOnline())) return;

    void fetch("/api/bug-reports/supabase-failure", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: described.table,
        operation: described.operation,
        status: input.status,
        reason: input.reason.slice(0, 200),
        page: pathname,
        fingerprint,
      }),
      keepalive: true,
    }).catch(() => {
      // The connection that failed the first request is the one being asked to
      // carry the report about it. Losing it is expected and fine.
    });
  } catch {
    // Monitoring must never make the thing it monitors worse.
  }
}
