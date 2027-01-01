import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { resolveMembership } from "@/lib/give/entitlements";

/**
 * Game hearts — server side (Supporter project Step 2, 2027-01-01).
 *
 * One shared pool across the games: 1 heart = 1 game session, win or lose.
 * Defaults (all runtime-configurable in the game_config table, no deploy):
 * 6 hearts max, one back every 4 hours, timestamp-based so regeneration
 * carries on while the app is closed. No midnight reset. Supporters play
 * unlimited.
 *
 * Deliberately isolated from Bible reading, study guides, devotionals and
 * discussions: nothing outside /api/games/hearts and the game screens imports
 * this module, and it never touches lib/accessPolicy.ts or the old
 * daily-credit columns (consumeCredit.ts), which stay exactly as they are.
 *
 * All balance math is inside the consume_game_heart / game_heart_state /
 * refund_game_heart SQL functions (CREATE_GAME_HEARTS_SYSTEM.sql), under a
 * row lock, so two devices cannot spend the same heart twice and a balance
 * can never go negative or regenerate past the maximum.
 */

export type HeartGame = "trivia" | "match" | "word_search" | "scrambled" | "book_trivia" | "memory";

export interface HeartConfig {
  enforcement: boolean;          // master switch — off means hearts do not exist anywhere
  max: number;
  regenMinutes: number;
  dedupeMinutes: number;
  supporterUnlimited: boolean;
  cost: Record<HeartGame, number>;
  enforce: Record<HeartGame, boolean>;
  /**
   * Test mode (Louis, Jan 1 2027): user ids listed in hearts_test_users see
   * and pay hearts even while the master switch is off, so the whole system
   * can be tested on his account or dedicated test accounts with the public
   * completely untouched.
   */
  testUsers: string[];
}

export interface HeartState {
  enforced: boolean;             // whether THIS user in THIS game is limited at all
  unlimited: boolean;            // supporter
  hearts: number | null;         // null when not enforced / unlimited
  max: number;
  nextRegenAt: string | null;    // ISO, null when full
  regenMinutes: number;
}

const DEFAULTS: HeartConfig = {
  enforcement: false,
  max: 6,
  regenMinutes: 240,
  dedupeMinutes: 240,
  supporterUnlimited: true,
  cost: { trivia: 1, match: 1, word_search: 1, scrambled: 1, book_trivia: 1, memory: 0 },
  enforce: { trivia: true, match: true, word_search: true, scrambled: true, book_trivia: true, memory: false },
  testUsers: [],
};

/** Hearts apply to this user: master switch on, or they are a listed tester. */
function enforcedFor(cfg: HeartConfig, userId: string | null): boolean {
  if (cfg.enforcement) return true;
  return !!userId && cfg.testUsers.includes(userId);
}

function admin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
}

// The config is read on every game start across the whole app, so it is
// cached briefly. 60 seconds keeps "flip the switch in Supabase" feeling
// immediate while costing one query a minute per server instance.
let configCache: { at: number; value: HeartConfig } | null = null;

export async function heartConfig(db?: SupabaseClient | null): Promise<HeartConfig> {
  if (configCache && Date.now() - configCache.at < 60_000) return configCache.value;
  const client = db ?? admin();
  if (!client) return DEFAULTS;
  try {
    const { data, error } = await client.from("game_config").select("key, value");
    if (error || !data) return DEFAULTS;
    const map = new Map<string, string>(data.map((r: { key: string; value: string }) => [r.key, r.value]));
    const on = (k: string, fallback: boolean) => {
      const v = map.get(k);
      return v === undefined ? fallback : v === "on" || v === "true" || v === "1";
    };
    const num = (k: string, fallback: number) => {
      const v = Number(map.get(k));
      return Number.isFinite(v) && v >= 0 ? v : fallback;
    };
    const games: HeartGame[] = ["trivia", "match", "word_search", "scrambled", "book_trivia", "memory"];
    const value: HeartConfig = {
      enforcement: on("hearts_enforcement", DEFAULTS.enforcement),
      max: Math.max(1, num("hearts_max", DEFAULTS.max)),
      regenMinutes: Math.max(1, num("hearts_regen_minutes", DEFAULTS.regenMinutes)),
      dedupeMinutes: Math.max(1, num("hearts_dedupe_minutes", DEFAULTS.dedupeMinutes)),
      supporterUnlimited: on("hearts_supporter_unlimited", DEFAULTS.supporterUnlimited),
      cost: Object.fromEntries(games.map((g) => [g, num(`heart_cost_${g}`, DEFAULTS.cost[g])])) as Record<HeartGame, number>,
      enforce: Object.fromEntries(games.map((g) => [g, on(`hearts_enforce_${g}`, DEFAULTS.enforce[g])])) as Record<HeartGame, boolean>,
      testUsers: (map.get("hearts_test_users") || "")
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean),
    };
    configCache = { at: Date.now(), value };
    return value;
  } catch {
    return DEFAULTS;
  }
}

/** Supporters (and legacy pro/paid accounts) play without limits. */
export async function isSupporter(client: SupabaseClient, userId: string): Promise<boolean> {
  try {
    const { data } = await client
      .from("profile_stats")
      .select("is_paid, membership_status, give_tier, give_status, give_membership_kind, give_expires_at")
      .eq("user_id", userId)
      .maybeSingle();
    if (!data) return false;
    const status = String(data.membership_status || "").toLowerCase();
    // Every Bible Buddy Give member has unlimited hearts (single-membership
    // model, Jan 1 2027). resolveMembership honors prepaid expiry, so a
    // lapsed prepaid member falls back to the free heart pool; legacy
    // pro/paid accounts keep unlimited hearts.
    const membership = resolveMembership(data);
    return membership.active || data.is_paid === true || status === "supporter" || status === "pro";
  } catch {
    return false;
  }
}

/** Current balance, read-only — a page load never mutates anything. */
export async function heartState(userId: string | null, game: HeartGame): Promise<HeartState> {
  const client = admin();
  const cfg = await heartConfig(client);
  const off: HeartState = {
    enforced: false, unlimited: false, hearts: null,
    max: cfg.max, nextRegenAt: null, regenMinutes: cfg.regenMinutes,
  };
  // Not enforced for this user, game exempt/free, or nobody to meter: hearts do not apply.
  if (!enforcedFor(cfg, userId) || !cfg.enforce[game] || cfg.cost[game] <= 0 || !client || !userId) return off;
  if (cfg.supporterUnlimited && (await isSupporter(client, userId))) {
    return { ...off, enforced: true, unlimited: true };
  }
  try {
    const { data, error } = await client.rpc("game_heart_state", {
      p_user: userId, p_max: cfg.max, p_regen_minutes: cfg.regenMinutes,
    });
    if (error || !data) return off;
    return {
      enforced: true, unlimited: false,
      hearts: Number(data.hearts ?? cfg.max),
      max: Number(data.max ?? cfg.max),
      nextRegenAt: data.next_regen_at ?? null,
      regenMinutes: cfg.regenMinutes,
    };
  } catch {
    // A read problem must never lock people out of playing.
    return off;
  }
}

export interface ConsumeResult {
  ok: boolean;
  reason?: "no_hearts";
  charged: number;
  state: HeartState;
}

/**
 * Charge for one game session. `ref` identifies the session (board id, round
 * key): the same ref charged again inside the dedupe window is free, so a
 * refresh, reconnect or resume never costs a second heart.
 *
 * Fail-open on infrastructure errors: a database problem lets the game start
 * uncharged rather than eating a heart or blocking play — the spec's promise
 * that an error never silently consumes a heart without a game.
 */
export async function consumeHeart(userId: string | null, game: HeartGame, ref: string): Promise<ConsumeResult> {
  const client = admin();
  const cfg = await heartConfig(client);
  const passState: HeartState = {
    enforced: false, unlimited: false, hearts: null,
    max: cfg.max, nextRegenAt: null, regenMinutes: cfg.regenMinutes,
  };
  if (!enforcedFor(cfg, userId) || !cfg.enforce[game] || cfg.cost[game] <= 0 || !client || !userId) {
    return { ok: true, charged: 0, state: passState };
  }
  if (cfg.supporterUnlimited && (await isSupporter(client, userId))) {
    // Logged so free-versus-supporter usage is comparable in the analytics.
    try {
      await client.from("game_heart_events").insert({
        user_id: userId, game, ref, kind: "supporter_play", amount: 0, supporter: true,
      });
    } catch { /* the log is a nicety */ }
    return { ok: true, charged: 0, state: { ...passState, enforced: true, unlimited: true } };
  }
  try {
    const { data, error } = await client.rpc("consume_game_heart", {
      p_user: userId, p_game: game, p_ref: ref,
      p_cost: cfg.cost[game], p_max: cfg.max,
      p_regen_minutes: cfg.regenMinutes, p_dedupe_minutes: cfg.dedupeMinutes,
    });
    if (error || !data) {
      console.error(`[HEARTS] consume failed for ${game}:`, error?.message);
      return { ok: true, charged: 0, state: passState }; // fail open, never fail charged
    }
    const state: HeartState = {
      enforced: true, unlimited: false,
      hearts: Number(data.hearts ?? cfg.max),
      max: cfg.max,
      nextRegenAt: data.next_regen_at ?? null,
      regenMinutes: cfg.regenMinutes,
    };
    if (data.ok === true) return { ok: true, charged: Number(data.charged || 0), state };
    return { ok: false, reason: "no_hearts", charged: 0, state };
  } catch (e) {
    console.error(`[HEARTS] consume threw for ${game}:`, (e as Error).message);
    return { ok: true, charged: 0, state: passState };
  }
}

/** Give a heart back when a session that was charged could not actually start. */
export async function refundHeart(userId: string, game: HeartGame, ref: string, amount = 1): Promise<void> {
  const client = admin();
  if (!client) return;
  const cfg = await heartConfig(client);
  try {
    await client.rpc("refund_game_heart", {
      p_user: userId, p_game: game, p_ref: ref, p_amount: amount, p_max: cfg.max,
    });
  } catch (e) {
    console.error(`[HEARTS] refund failed for ${game}:`, (e as Error).message);
  }
}
