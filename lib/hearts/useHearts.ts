"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { trackFeatureEvent } from "@/lib/featureEvents";
import type { HeartGame, HeartState } from "@/lib/hearts/heartsServer";

export type { HeartGame };

/**
 * Game hearts — client side. One hook per game screen:
 *
 *   const hearts = useHearts("match");
 *   ...
 *   const gate = await hearts.spend(`board:${level.id}`);
 *   if (!gate.ok) { show the out-of-hearts sheet; return; }
 *   startTheGame();
 *
 * While enforcement is off in game_config (the launch state), state.enforced
 * is false everywhere: the meter renders nothing and spend() resolves ok
 * without charging, so the games behave exactly as they do today.
 *
 * spend() is refresh-safe: the server treats a repeated ref inside the dedupe
 * window as already paid. And it fails open — if the request cannot be made
 * at all, the game starts uncharged rather than blocking anyone.
 */

export interface HeartsHook {
  state: HeartState | null;            // null while loading
  refresh: () => Promise<void>;
  spend: (ref: string) => Promise<{ ok: boolean; state: HeartState | null }>;
  /** "2:59:10" until the next heart, or null when full/unlimited/unenforced. */
  countdown: string | null;
}

/**
 * Never let a slow promise hold a game hostage: after ms, hand back the
 * fallback. Seen once in testing (Jan 1): a getSession call that never
 * settled left a round stuck on its loading state forever.
 */
function withTimeout<T>(p: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const id = window.setTimeout(() => resolve(fallback), ms);
    p.then((v) => {
      window.clearTimeout(id);
      resolve(v);
    }).catch(() => {
      window.clearTimeout(id);
      resolve(fallback);
    });
  });
}

async function authHeaders(): Promise<Record<string, string>> {
  const bare = { "Content-Type": "application/json" };
  try {
    const { data } = await withTimeout(supabase.auth.getSession(), 3000, { data: { session: null } } as Awaited<ReturnType<typeof supabase.auth.getSession>>);
    const token = data.session?.access_token;
    return token ? { Authorization: `Bearer ${token}`, ...bare } : bare;
  } catch {
    return bare;
  }
}

export function formatCountdown(nextRegenAt: string | null, now = Date.now()): string | null {
  if (!nextRegenAt) return null;
  const ms = new Date(nextRegenAt).getTime() - now;
  if (!Number.isFinite(ms) || ms <= 0) return "0:00";
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}

export function useHearts(game: HeartGame): HeartsHook {
  const [state, setState] = useState<HeartState | null>(null);
  const [tick, setTick] = useState(0);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch(`${window.location.origin}/api/games/hearts?game=${game}`, {
        headers: await authHeaders(),
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = (await res.json()) as HeartState;
      if (alive.current) setState(data);
    } catch {
      /* the meter is a nicety; the game never depends on it */
    }
  }, [game]);

  useEffect(() => {
    // On a timer so the fetch's setState never lands inside the effect body
    // (react-hooks/set-state-in-effect), matching the repo's own pattern.
    const id = window.setTimeout(() => void refresh(), 0);
    return () => window.clearTimeout(id);
  }, [refresh]);

  // Ticks once a second only while a countdown is actually showing, and
  // re-reads the balance when a heart should have arrived.
  useEffect(() => {
    if (!state?.enforced || state.unlimited || !state.nextRegenAt) return;
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      if (new Date(state.nextRegenAt as string).getTime() <= Date.now()) void refresh();
    }, 1000);
    return () => window.clearInterval(id);
  }, [state, refresh]);
  void tick;

  const spend = useCallback(
    async (ref: string) => {
      try {
        // The whole charge is capped at 8 seconds. Past that we fail OPEN:
        // the game starts uncharged rather than hanging or blocking anyone.
        const res = await withTimeout(
          (async () =>
            fetch(`${window.location.origin}/api/games/hearts`, {
              method: "POST",
              headers: await authHeaders(),
              body: JSON.stringify({ game, ref }),
              cache: "no-store",
            }))(),
          8000,
          null as unknown as Response,
        );
        if (!res) return { ok: true as const, state };
        if (!res.ok) return { ok: true as const, state };
        const data = (await res.json()) as { ok: boolean; charged: number; state: HeartState };
        if (alive.current && data.state) setState(data.state);
        const { data: u } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }) as never);
        if (data.state?.enforced) {
          if (!data.ok) trackFeatureEvent("heart_blocked", u?.user?.id, { game });
          else if (data.charged > 0) {
            trackFeatureEvent("heart_consumed", u?.user?.id, { game, left: data.state.hearts });
            if ((data.state.hearts ?? 1) <= 0) trackFeatureEvent("hearts_empty", u?.user?.id, { game });
          }
        }
        return { ok: data.ok, state: data.state ?? state };
      } catch {
        // Fail open: a network error must never eat a heart or block the game.
        return { ok: true as const, state };
      }
    },
    [game, state],
  );

  return {
    state,
    refresh,
    spend,
    countdown:
      state?.enforced && !state.unlimited && (state.hearts ?? 0) < state.max
        ? formatCountdown(state.nextRegenAt)
        : null,
  };
}
