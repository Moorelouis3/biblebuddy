import "server-only";

import { createClient } from "@supabase/supabase-js";
import { resolveMembership } from "@/lib/give/entitlements";

/**
 * Safety net for the Louis / BB Chat endpoint.
 *
 * This is NOT a product limit. Over 30 days, 19 people out of 4,171 accounts
 * sent 272 messages in total.
 *
 * The ceilings are set from the real data rather than guessed. Across 90 days
 * the busiest single day by any human was 35 messages (Jose, twice). The
 * second-heaviest user peaked at 17. So 75 leaves double the headroom over the
 * heaviest day ever recorded, and 30 covers a guest studying hard before they
 * make an account.
 *
 * They exist because /api/chat had no authentication whatsoever: no token, no
 * user id, nothing. Anyone who found the URL could hammer it and spend the
 * project's OpenAI credit. Guests being able to reach it made that worse. A bot
 * does thousands, so these still stop abuse dead.
 *
 * If a real user ever hits one of these, the limit is wrong, not the user.
 * Raise it.
 */

export const LOUIS_DAILY_LIMIT_REGISTERED = 75;
export const LOUIS_DAILY_LIMIT_GUEST = 10;

/**
 * Single-membership caps (Louis, Jan 1 2027, final): guest 10, free 10,
 * every paying supporter 75. The numbers live in game_config
 * (louis_daily_*) so they can change without a deploy; these are the
 * fallbacks when config can't be read.
 *
 * ROLLOUT: game_config louis_limits_mode decides what registered users
 * get. 'legacy' (today) keeps the old 75/day safety net for everyone
 * registered, so nothing user-facing changes before launch. 'tiered'
 * switches registered users to the approved per-tier caps. The guest cap
 * of 10 is live in both modes (approved to take effect now). Flipping to
 * 'tiered' is part of the launch approval, like hearts_enforcement.
 */
const FALLBACK_CAPS = { guest: 10, free: 10, supporter: 75 };

export type LouisRateResult =
  | { allowed: true; used: number; limit: number }
  | { allowed: false; reason: "no_session" | "over_limit"; used?: number; limit?: number };

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/**
 * How many messages this user has sent to Louis since midnight UTC.
 *
 * Counts `louis_user_message_sent` in master_actions, which the client already
 * writes for every message — so no new table and no new write path.
 */
export async function checkLouisRateLimit(
  userId: string | null,
  isGuest: boolean,
): Promise<LouisRateResult> {
  if (!userId) return { allowed: false, reason: "no_session" };

  const db = admin();
  // Without the service role key we cannot count. Fail open rather than take
  // the feature away from everyone over a misconfiguration.
  if (!db) {
    console.warn("[LOUIS_LIMIT] No service role key — skipping rate limit");
    return { allowed: true, used: 0, limit: -1 };
  }

  const limit = await dailyLimitFor(db, userId, isGuest);
  const startOfDay = new Date();
  startOfDay.setUTCHours(0, 0, 0, 0);

  // Counts louis_chat_request, which /api/chat writes SERVER-side for every
  // request it lets through (Jan 1 2027). The old basis was
  // louis_user_message_sent, which the CLIENT writes — a scripted caller
  // that never logged it was invisible to this counter. The client event
  // still exists for analytics; it just no longer guards anything.
  const { count, error } = await db
    .from("master_actions")
    .select("user_id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("action_type", "louis_chat_request")
    .gte("created_at", startOfDay.toISOString());

  if (error) {
    console.error("[LOUIS_LIMIT] Count failed, allowing through:", error.message);
    return { allowed: true, used: 0, limit };
  }

  const used = count ?? 0;
  if (used >= limit) {
    console.warn(`[LOUIS_LIMIT] ${userId} hit the ${limit}/day ceiling (${used} used)`);
    return { allowed: false, reason: "over_limit", used, limit };
  }

  return { allowed: true, used, limit };
}

/** This user's cap today, per the rollout note above. Fail generous. */
async function dailyLimitFor(db: NonNullable<ReturnType<typeof admin>>, userId: string, isGuest: boolean): Promise<number> {
  try {
    const { data: rows } = await db
      .from("game_config")
      .select("key, value")
      .in("key", ["louis_limits_mode", "louis_daily_guest", "louis_daily_free", "louis_daily_supporter"]);
    const cfg = new Map((rows ?? []).map((r) => [String(r.key), String(r.value)]));
    const num = (key: string, fallback: number) => {
      const n = Number(cfg.get(key));
      return Number.isFinite(n) && n > 0 ? n : fallback;
    };
    if (isGuest) return num("louis_daily_guest", FALLBACK_CAPS.guest);
    if (cfg.get("louis_limits_mode") !== "tiered") return LOUIS_DAILY_LIMIT_REGISTERED;

    // Single-membership model (Jan 1 2027): every active member — recurring,
    // unexpired prepaid or lifetime — gets the one supporter cap (75/day).
    const { data: profile } = await db
      .from("profile_stats")
      .select("give_tier, give_status, give_membership_kind, give_expires_at, is_paid, membership_status")
      .eq("user_id", userId)
      .maybeSingle();
    const membership = resolveMembership(profile ?? null);
    if (membership.active) return num("louis_daily_supporter", FALLBACK_CAPS.supporter);
    // Legacy pro accounts (no Give membership) get the same cap, not a cut.
    if (membership.legacyPaid) return num("louis_daily_supporter", FALLBACK_CAPS.supporter);
    return num("louis_daily_free", FALLBACK_CAPS.free);
  } catch {
    return isGuest ? LOUIS_DAILY_LIMIT_GUEST : LOUIS_DAILY_LIMIT_REGISTERED;
  }
}

/**
 * Written by /api/chat for every request that passes the check above, so the
 * daily count cannot be dodged by a client that skips its own logging.
 * Fire-and-forget: a failed write never blocks the chat (fail open, like
 * everything else around the hearts and limits).
 */
export async function recordLouisChatRequest(userId: string): Promise<void> {
  const db = admin();
  if (!db) return;
  await db
    .from("master_actions")
    .insert({ user_id: userId, action_type: "louis_chat_request", username: "server" })
    .then(() => undefined, () => undefined);
}

/** Shown when someone somehow reaches the ceiling. */
export function louisLimitMessage(isGuest: boolean) {
  return isGuest
    ? "You have done a lot of chatting today. Create a free Bible Buddy account and you get a much higher daily limit — and your progress is saved across devices."
    : "You have reached today's chat limit. It resets at midnight. Everything else in Bible Buddy is still open — go read a chapter and I will be here tomorrow.";
}
