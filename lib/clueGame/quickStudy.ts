/**
 * Bible Trivia, Quick Study style: the rules (Louis, 2026-12-19: "move that
 * to the way biblebuddy uses trivia ... basic but simple. Maybe we can even
 * incorporate the different covers").
 *
 * Taken from Pflege auf Deutsch's Quick Study (study-buddy repo,
 * src/lib/quickstudy.js and quickstudy-belohnung.js), less the hearts: Bible
 * Buddy has no hearts, learning is unlimited (Louis, same day). What is kept:
 *
 *  - A round is a 60-second clock that only runs while a question waits for
 *    an answer, after a 3-2-1-GO count-in.
 *  - A combo: every right answer in a row raises it, a wrong one resets it.
 *    XP for a right answer is 10 x combo (at most 100), times the question's
 *    level, doubled under Double XP. Every third answer of a combo adds 3s.
 *  - Every 5 right answers earn a power-up (5 slots, kept between rounds).
 *  - Levels need 200 XP, 50 more each level, at most 800.
 *  - Your journey: level 1 is Genesis, level 2 Exodus, and on through the 66
 *    books; after Revelation it starts again at Genesis. The board shows the
 *    books seven at a time.
 *  - 1 to 3 stars at the end of a round.
 *
 * The screens are components/clueGame/QuickTrivia.tsx. Pure functions only,
 * so scripts/verify-quick-trivia.ts can check them offline.
 */

import type { BankItem } from "./engine";
import { LEVEL_POINTS, type ClueLevel, type ClueSelectionLevel } from "./types";

export const ROUND_MS = 60_000;
export const COUNT_IN = ["3", "2", "1", "GO!"] as const;
export const COUNT_STEP_MS = 650;
export const COMBO_BONUS_MS = 3_000;
export const FREEZE_MS = 20_000;
export const TIME_BONUS_MS = 10_000;
export const EARN_EVERY = 5;
export const SLOTS = 5;
export const DOUBLE_XP_ANSWERS = 5;
/** Waits after an answer before the next question. */
export const NEXT_AFTER_RIGHT_MS = 700;
export const NEXT_AFTER_WRONG_MS = 2600;
/** A question you missed comes back this many questions later. */
export const RETRY_AFTER = 4;

/* ---------- XP and levels ---------- */

export function xpFor(combo: number, level: ClueLevel, doubled = false): number {
  const base = Math.min(10 * Math.max(1, combo), 100);
  return Math.round(base * (LEVEL_POINTS[level] ?? 1) * (doubled ? 2 : 1));
}

export const levelSize = (level: number) => Math.min(200 + 50 * (Math.max(1, level) - 1), 800);

/** Total XP to a level, how far into it, and its size. */
export function levelFrom(totalXp: number): { level: number; into: number; size: number } {
  let level = 1;
  let left = Math.max(0, Math.floor(totalXp));
  while (left >= levelSize(level)) {
    left -= levelSize(level);
    level += 1;
  }
  return { level, into: left, size: levelSize(level) };
}

/* ---------- the journey through the books ---------- */

export const STOPS_PER_BOARD = 7;

/** The book a level studies: level 1 = the first book, round again after the last. */
export function journeyIndex(level: number, bookCount: number): number {
  if (bookCount <= 0) return 0;
  return (Math.max(1, level) - 1) % bookCount;
}

/** The board a level is on and its seven levels. */
export function boardFor(level: number): { board: number; first: number; stops: number[] } {
  const board = Math.floor((Math.max(1, level) - 1) / STOPS_PER_BOARD);
  const first = board * STOPS_PER_BOARD + 1;
  return { board, first, stops: Array.from({ length: STOPS_PER_BOARD }, (_, i) => first + i) };
}

/* ---------- combo ---------- */

/** Combo counts that get their own moment. */
export function isMilestone(combo: number): boolean {
  return [5, 10, 25, 50, 75, 100].includes(combo) || (combo > 100 && combo % 50 === 0);
}
export const earnsTime = (combo: number) => combo > 0 && combo % 3 === 0;
export const earnsPowerUp = (rightInRound: number) => rightInRound > 0 && rightInRound % EARN_EVERY === 0;

/* ---------- stars ---------- */

export function starsFor(right: number, answered: number): 0 | 1 | 2 | 3 {
  if (right <= 0) return 0;
  const pct = answered ? right / answered : 0;
  if (right >= 12 && pct >= 0.85) return 3;
  if (right >= 6 && pct >= 0.7) return 2;
  return 1;
}

/* ---------- power-ups ---------- */

export type PowerUpId = "earthquake" | "fire" | "frost" | "snowstorm" | "lightning" | "time_freeze" | "time_bonus" | "double_xp" | "second_chance";

export type PowerUp = {
  id: PowerUpId;
  name: string;
  icon: string;
  /** What it does, one line. */
  text: string;
  /** Wrong answers it takes away (0: none). */
  removes: number;
  weight: number;
};

export const POWER_UPS: Record<PowerUpId, PowerUp> = {
  earthquake: { id: "earthquake", name: "Earthquake", icon: "🌋", text: "Shakes 2 wrong answers off the board.", removes: 2, weight: 2 },
  fire: { id: "fire", name: "Fire", icon: "🔥", text: "Burns 2 wrong answers to ash.", removes: 2, weight: 2 },
  frost: { id: "frost", name: "Frost", icon: "🧊", text: "Freezes 2 wrong answers and melts them.", removes: 2, weight: 2 },
  snowstorm: { id: "snowstorm", name: "Snowstorm", icon: "❄️", text: "Buries 2 wrong answers in snow.", removes: 2, weight: 2 },
  lightning: { id: "lightning", name: "Lightning", icon: "⚡", text: "Strikes 1 wrong answer.", removes: 1, weight: 3 },
  time_freeze: { id: "time_freeze", name: "Time Freeze", icon: "⏸️", text: "Stops the clock for 20 seconds.", removes: 0, weight: 2 },
  time_bonus: { id: "time_bonus", name: "+10 Seconds", icon: "⏱️", text: "Adds 10 seconds to the clock.", removes: 0, weight: 3 },
  double_xp: { id: "double_xp", name: "Double XP", icon: "✨", text: "Your next 5 right answers pay double.", removes: 0, weight: 2 },
  second_chance: { id: "second_chance", name: "Second Chance", icon: "🛡️", text: "Your next mistake is forgiven: try again.", removes: 0, weight: 2 },
};
export const POWER_UP_IDS = Object.keys(POWER_UPS) as PowerUpId[];

/** A random power-up, by weight. rand is 0..1. */
export function drawPowerUp(rand: number): PowerUpId {
  const total = POWER_UP_IDS.reduce((s, id) => s + POWER_UPS[id].weight, 0);
  let x = Math.min(0.999999, Math.max(0, rand)) * total;
  for (const id of POWER_UP_IDS) {
    x -= POWER_UPS[id].weight;
    if (x < 0) return id;
  }
  return POWER_UP_IDS[0];
}

/** Can it be used right now? */
export function usable(
  id: PowerUpId,
  q: { waiting: boolean; wrongLeft: number; frozen: boolean; doubled: boolean; shielded: boolean },
): boolean {
  if (!q.waiting) return false;
  const p = POWER_UPS[id];
  if (p.removes) return q.wrongLeft > 1; // always leave one wrong answer
  if (id === "time_freeze") return !q.frozen;
  if (id === "double_xp") return !q.doubled;
  if (id === "second_chance") return !q.shielded;
  return true;
}

/** Which wrong display choices a power-up takes away (never the right one, at most leaving one wrong). */
export function wrongToRemove(display: number[], correct: number, gone: number[], count: number, rand: () => number): number[] {
  const left = display.filter((i) => i !== correct && !gone.includes(i));
  const take = Math.min(count, left.length - 1);
  const out: number[] = [];
  const pool = [...left];
  for (let k = 0; k < take; k += 1) out.push(...pool.splice(Math.floor(rand() * pool.length), 1));
  return out;
}

/* ---------- questions ---------- */

/** Questions for a round: the book (and chapters) at the level, falling back to every level when too few. */
export function poolFor(items: BankItem[], level: ClueSelectionLevel, chapters: number[] | "all"): BankItem[] {
  const inChapters = items.filter((q) => chapters === "all" || chapters.includes(q.chapter));
  const atLevel = level === "mixed" ? inChapters : inChapters.filter((q) => q.level === level);
  return atLevel.length >= 8 ? atLevel : inChapters;
}

/** Shuffled order, questions seen lately last. */
export function orderPool(pool: BankItem[], seen: string[], rand: () => number): BankItem[] {
  const recent = new Set(seen);
  const shuffle = (list: BankItem[]) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return [...shuffle(pool.filter((q) => !recent.has(q.id))), ...shuffle(pool.filter((q) => recent.has(q.id)))];
}

/** Display order for a question's four choices. */
export function shuffledChoices(rand: () => number): number[] {
  const a = [0, 1, 2, 3];
  for (let i = 3; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- saved progress (this device) ---------- */

export type QuickProgress = {
  xp: number;
  best: number;
  rounds: number;
  powerUps: PowerUpId[];
  seen: string[];
};

export const PROGRESS_KEY = "bb:quick-trivia:v1";
export const EMPTY_PROGRESS: QuickProgress = { xp: 0, best: 0, rounds: 0, powerUps: [], seen: [] };

export function cleanProgress(raw: unknown): QuickProgress {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  return {
    xp: num(r.xp),
    best: num(r.best),
    rounds: num(r.rounds),
    powerUps: (Array.isArray(r.powerUps) ? r.powerUps : []).filter((p): p is PowerUpId => POWER_UP_IDS.includes(p as PowerUpId)).slice(0, SLOTS),
    seen: (Array.isArray(r.seen) ? r.seen : []).filter((s): s is string => typeof s === "string").slice(-300),
  };
}
