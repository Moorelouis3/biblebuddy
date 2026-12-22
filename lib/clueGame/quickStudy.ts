/**
 * Bible Trivia, Quick Study style: the rules (Louis, 2026-12-19: "move that
 * to the way biblebuddy uses trivia ... basic but simple. Maybe we can even
 * incorporate the different covers").
 *
 * Taken from Pflege auf Deutsch's Quick Study (study-buddy repo,
 * src/lib/quickstudy.js and quickstudy-belohnung.js), less the hearts: Bible
 * Buddy has no hearts, learning is unlimited (Louis, same day). What is kept:
 *
 *  - A round is 10 questions from one Bible chapter, Easy or Medium, against
 *    a 60-second clock that only runs while a question waits for an answer,
 *    after a 3-2-1-GO count-in (Louis, 2026-12-19: "under each chapter of the
 *    bible you should have one round of questions ... easy mode / medium mode
 *    maybe 10 each"; he chose to keep the clock).
 *  - A combo: every right answer in a row raises it, a wrong one resets it.
 *    XP for a right answer is 10 x combo (at most 100), times the question's
 *    level, doubled under Double XP. Every third answer of a combo adds 3s.
 *  - Every 5 right answers earn a power-up. You hold a count of each kind
 *    (at most 9), kept between rounds, shown as cards like Pflege's.
 *  - Levels need 200 XP, 50 more each level, at most 800.
 *  - Your journey: Genesis 1 to Revelation 22, chapter by chapter. Next up is
 *    the first chapter whose Easy round has no star yet. Nothing is locked.
 *  - 1 to 3 stars per chapter and level, the best kept.
 *
 * The screens are components/clueGame/QuickTrivia.tsx. Pure functions only,
 * so scripts/verify-quick-trivia.ts can check them offline.
 */

import type { BankItem } from "./engine";
import { LEVEL_POINTS, type ClueLevel } from "./types";

export const ROUND_MS = 60_000;
export const COUNT_IN = ["3", "2", "1", "GO!"] as const;
export const COUNT_STEP_MS = 650;
export const COMBO_BONUS_MS = 3_000;
export const FREEZE_MS = 20_000;
export const TIME_BONUS_MS = 10_000;
export const EARN_EVERY = 5;
/** The most of one power-up you can hold. */
export const MAX_HELD = 9;
export const DOUBLE_XP_ANSWERS = 5;
/** Waits after an answer before the next question. */
/** Long enough for the wrong answers to fall away first (the clock is stopped meanwhile). */
export const NEXT_AFTER_RIGHT_MS = 950;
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

/** Total XP it takes to reach a level (level 1 is 0). */
export function xpToReach(level: number): number {
  let total = 0;
  for (let l = 1; l < level; l += 1) total += levelSize(l);
  return total;
}

/* ---------- the journey through the chapters ---------- */

/** The two levels a chapter has a round for. */
export const CHAPTER_LEVELS = ["beginner", "medium"] as const;
export type ChapterLevel = (typeof CHAPTER_LEVELS)[number];
/** Questions in a chapter round. */
export const CHAPTER_ROUND = 10;

export const chapterKey = (book: string, chapter: number, level: ClueLevel) => `${book}:${chapter}:${level}`;

/** The first chapter, in Bible order, whose Easy round has no star yet (Genesis 1 again when all have). */
export function nextChapter(
  books: Array<{ id: string; chapters: number[] }>,
  stars: Record<string, number>,
): { book: string; chapter: number } {
  for (const b of books) for (const c of b.chapters) if (!stars[chapterKey(b.id, c, "beginner")]) return { book: b.id, chapter: c };
  return { book: books[0]?.id ?? "genesis", chapter: books[0]?.chapters[0] ?? 1 };
}

/** The chapter after this one, into the next book after a book's last chapter. */
export function chapterAfter(books: Array<{ id: string; chapters: number[] }>, book: string, chapter: number): { book: string; chapter: number } | null {
  const i = books.findIndex((b) => b.id === book);
  if (i < 0) return null;
  const later = books[i].chapters.find((c) => c > chapter);
  if (later) return { book, chapter: later };
  const nb = books[i + 1];
  return nb?.chapters.length ? { book: nb.id, chapter: nb.chapters[0] } : null;
}

/* ---------- combo ---------- */

/** Combo counts that get their own moment. */
export function isMilestone(combo: number): boolean {
  return [5, 10, 25, 50, 75, 100].includes(combo) || (combo > 100 && combo % 50 === 0);
}
export const earnsTime = (combo: number) => combo > 0 && combo % 3 === 0;
export const earnsPowerUp = (rightInRound: number) => rightInRound > 0 && rightInRound % EARN_EVERY === 0;

/* ---------- stars ---------- */

/** Stars for a chapter round: right out of the round's questions (unanswered count as missed). */
export function starsFor(right: number, total: number): 0 | 1 | 2 | 3 {
  if (right <= 0 || total <= 0) return 0;
  const pct = right / total;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

/* ---------- power-ups ---------- */

/**
 * Bible power-ups (Louis, 2026-12-19: "come up with a list of power ups that
 * fit bible buddy cause fire storm seems bad"). Each is a moment from
 * Scripture that does what it did there. The icons are being drawn
 * (docs/trivia-art/PROMPT.md); until a file is in
 * public/games/trivia/powerups/, the card shows the emoji.
 */
export type PowerUpId = "red_sea" | "jericho" | "sling" | "sun_still" | "sundial" | "double_portion" | "grace";

export type PowerUp = {
  id: PowerUpId;
  icon: string;
  /** Wrong answers it takes away (0: none). */
  removes: number;
  weight: number;
  /** Where it happens. */
  ref: string;
};

export const POWER_UPS: Record<PowerUpId, PowerUp> = {
  red_sea: { id: "red_sea", icon: "🌊", removes: 2, weight: 2, ref: "Exodus 14:21" },
  jericho: { id: "jericho", icon: "🧱", removes: 2, weight: 2, ref: "Joshua 6:20" },
  sling: { id: "sling", icon: "🪨", removes: 1, weight: 3, ref: "1 Samuel 17:49" },
  sun_still: { id: "sun_still", icon: "☀️", removes: 0, weight: 2, ref: "Joshua 10:13" },
  sundial: { id: "sundial", icon: "⏳", removes: 0, weight: 3, ref: "2 Kings 20:11" },
  double_portion: { id: "double_portion", icon: "✨", removes: 0, weight: 2, ref: "2 Kings 2:9" },
  grace: { id: "grace", icon: "🕊️", removes: 0, weight: 2, ref: "Ephesians 2:8" },
};
export const POWER_UP_IDS = Object.keys(POWER_UPS) as PowerUpId[];

/** Icon files that exist (public/games/trivia/powerups/<id>.webp). Add an id when its art lands. */
export const POWER_UP_ART = new Set<PowerUpId>(["red_sea", "jericho", "sling", "sun_still", "sundial", "double_portion", "grace"]);
/** The 160px version, for the buttons in the round. */
export const powerUpSmall = (id: PowerUpId) => (POWER_UP_ART.has(id) ? `/games/trivia/powerups/${id}-small.webp` : null);
export const powerUpArt = (id: PowerUpId) => (POWER_UP_ART.has(id) ? `/games/trivia/powerups/${id}.webp` : null);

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

export type Held = Partial<Record<PowerUpId, number>>;
export const heldCount = (held: Held) => POWER_UP_IDS.reduce((n, id) => n + (held[id] || 0), 0);
/** One more of a kind, at most MAX_HELD; a full kind draws another that has room. */
/** The power-ups that drop most often first, so an empty bar starts with the usual ones. */
export const DOCK_ORDER: PowerUpId[] = [...POWER_UP_IDS].sort((a, b) => POWER_UPS[b].weight - POWER_UPS[a].weight);

/**
 * The order of the power-up row (Louis, 2026-12-22: "a living inventory"):
 * the ones you hold, the most recently earned first, then the rest you hold,
 * then the ones you have none of, greyed, in DOCK_ORDER. `recent` is most
 * recent first. Using your last one sends it back among the greyed ones.
 */
export function inventoryOrder(held: Held, recent: PowerUpId[]): PowerUpId[] {
  const has = (id: PowerUpId) => (held[id] || 0) > 0;
  const first = recent.filter((id, i) => has(id) && recent.indexOf(id) === i);
  return [...first, ...DOCK_ORDER.filter((id) => has(id) && !first.includes(id)), ...DOCK_ORDER.filter((id) => !has(id))];
}

export function addHeld(held: Held, id: PowerUpId): { held: Held; got: PowerUpId | null } {
  const pick = (held[id] || 0) < MAX_HELD ? id : POWER_UP_IDS.find((p) => (held[p] || 0) < MAX_HELD);
  if (!pick) return { held, got: null };
  return { held: { ...held, [pick]: (held[pick] || 0) + 1 }, got: pick };
}
export function spendHeld(held: Held, id: PowerUpId): Held {
  return { ...held, [id]: Math.max(0, (held[id] || 0) - 1) };
}

/** Can it be used right now? */
export function usable(
  id: PowerUpId,
  q: { waiting: boolean; wrongLeft: number; frozen: boolean; doubled: boolean; shielded: boolean },
): boolean {
  if (!q.waiting) return false;
  const p = POWER_UPS[id];
  if (p.removes) return q.wrongLeft > 1; // always leave one wrong answer
  if (id === "sun_still") return !q.frozen;
  if (id === "double_portion") return !q.doubled;
  if (id === "grace") return !q.shielded;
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

/**
 * A chapter round: up to CHAPTER_ROUND questions of the chapter at the level,
 * ones seen lately last. A short chapter with fewer is topped up from its
 * other levels (Easy from Medium first, Medium from Easy).
 */
export function chapterRound(items: BankItem[], chapter: number, level: ClueLevel, seen: string[], rand: () => number): BankItem[] {
  const inChapter = items.filter((q) => q.chapter === chapter);
  const atLevel = orderPool(inChapter.filter((q) => q.level === level), seen, rand);
  if (atLevel.length >= CHAPTER_ROUND) return atLevel.slice(0, CHAPTER_ROUND);
  const order: ClueLevel[] = level === "beginner" ? ["medium", "hard"] : level === "hard" ? ["medium", "beginner"] : ["beginner", "hard"];
  const extra = order.flatMap((l) => orderPool(inChapter.filter((q) => q.level === l), seen, rand));
  return [...atLevel, ...extra].slice(0, CHAPTER_ROUND);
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
  powerUps: Held;
  seen: string[];
  /** Best stars per chapter round, keyed by chapterKey. */
  stars: Record<string, number>;
  /** Longest combo ever, rounds with every answer right, power-ups ever earned (since 2026-12-20; older saves start at 0). */
  bestCombo: number;
  perfects: number;
  earned: number;
  /** Chapters whose 10 questions were finished, as "book:chapter" (since 2026-12-22). */
  done: string[];
  /** The book of the last round, where your photo stands on the map. */
  lastBook: string;
};

export const PROGRESS_KEY = "bb:quick-trivia:v1";
export const EMPTY_PROGRESS: QuickProgress = { xp: 0, best: 0, rounds: 0, powerUps: {}, seen: [], stars: {}, bestCombo: 0, perfects: 0, earned: 0, done: [], lastBook: "" };

export function cleanProgress(raw: unknown): QuickProgress {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  return {
    xp: num(r.xp),
    best: num(r.best),
    rounds: num(r.rounds),
    powerUps: Object.fromEntries(
      POWER_UP_IDS.map((id) => [id, Math.min(MAX_HELD, num((r.powerUps as Record<string, unknown> | undefined)?.[id]))]).filter(([, n]) => (n as number) > 0),
    ) as Held,
    seen: (Array.isArray(r.seen) ? r.seen : []).filter((s): s is string => typeof s === "string").slice(-300),
    stars: Object.fromEntries(
      Object.entries(r.stars && typeof r.stars === "object" ? (r.stars as Record<string, unknown>) : {})
        .map(([k, v]) => [k, Math.min(3, num(v))] as const)
        .filter(([k, n]) => /^[a-z0-9-]+:\d+:(beginner|medium)$/.test(k) && n > 0),
    ),
    bestCombo: num(r.bestCombo),
    perfects: num(r.perfects),
    earned: num(r.earned),
    done: [...new Set((Array.isArray(r.done) ? r.done : []).filter((s): s is string => typeof s === "string" && /^[a-z0-9-]+:\d+$/.test(s)))],
    lastBook: typeof r.lastBook === "string" && /^[a-z0-9-]+$/.test(r.lastBook) ? r.lastBook : "",
  };
}

/* ---------- chapters done (Louis, 2026-12-22) ----------
   "every book should be unlocked already on the map ... for every chapter, you
   have to finish ... the questions ... and that marks it as being done." Every
   book is open; a chapter is done once its 10 questions are finished, whatever
   the score. A chapter with a star from before this counts too. XP and levels
   stay as the score and no longer open books. */

export const doneKey = (book: string, chapter: number) => `${book}:${chapter}`;

/** A chapter round counts as finished when every one of its questions was answered (not quit, not out of time). */
export const finishedChapter = (answered: number, questions: number, quit: boolean) => !quit && questions > 0 && answered >= questions;

export function chapterDone(p: Pick<QuickProgress, "done" | "stars">, book: string, chapter: number): boolean {
  return (p.done ?? []).includes(doneKey(book, chapter)) || !!p.stars[chapterKey(book, chapter, "beginner")] || !!p.stars[chapterKey(book, chapter, "medium")];
}

export function bookProgress(p: Pick<QuickProgress, "done" | "stars">, book: { id: string; chapters: number[] }): { done: number; total: number } {
  return { done: book.chapters.filter((c) => chapterDone(p, book.id, c)).length, total: book.chapters.length };
}

export const bookComplete = (p: Pick<QuickProgress, "done" | "stars">, book: { id: string; chapters: number[] }) => {
  const b = bookProgress(p, book);
  return b.total > 0 && b.done >= b.total;
};

/** Chapters done across the whole Bible, and the share of it, 0..100. */
export function bibleProgress(p: Pick<QuickProgress, "done" | "stars">, books: Array<{ id: string; chapters: number[] }>): { done: number; total: number; pct: number } {
  let done = 0;
  let total = 0;
  for (const b of books) {
    const x = bookProgress(p, b);
    done += x.done;
    total += x.total;
  }
  return { done, total, pct: total ? Math.min(100, Math.floor((done / total) * 100)) : 0 };
}

/** Where your photo stands (1..66): the last book you played, until it is finished; then the next unfinished one. */
export function hereLevel(p: Pick<QuickProgress, "done" | "stars" | "lastBook">, books: Array<{ id: string; chapters: number[] }>): number {
  if (!books.length) return 1;
  const last = books.findIndex((b) => b.id === p.lastBook);
  if (last >= 0 && !bookComplete(p, books[last])) return last + 1;
  const from = Math.max(0, last);
  for (let k = 0; k < books.length; k += 1) {
    const i = (from + k) % books.length;
    if (!bookComplete(p, books[i])) return i + 1;
  }
  return Math.max(1, last + 1);
}

/** The first chapter of a book not done yet (its first when all are). */
export function firstOpenChapter(p: Pick<QuickProgress, "done" | "stars">, book: { id: string; chapters: number[] }): number {
  return book.chapters.find((c) => !chapterDone(p, book.id, c)) ?? book.chapters[0] ?? 1;
}

/* ---------- the journey: 66 levels, one per book ---------- */

/**
 * The main game (Louis, 2026-12-19): "66 levels for each book ... you move
 * forward by XP ... you start at Genesis". Level n is the n-th book of the
 * Bible; a round on it pulls from every chapter of that book. XP is the only
 * way forward. The board shows 11 boards of 6 stones (he chose 11 x 6).
 */
export const JOURNEY_LEVELS = 66;
export const BOARD_STONES_PER = 6;
export const BOARD_COUNT = Math.ceil(JOURNEY_LEVELS / BOARD_STONES_PER);

/** Your journey level from total XP, 1..66 (it stops at Revelation). */
export const journeyLevel = (totalXp: number) => Math.min(JOURNEY_LEVELS, levelFrom(totalXp).level);

/** Which board (1..11) a level sits on, and the levels on a board. */
export const boardOf = (level: number) => Math.ceil(Math.min(JOURNEY_LEVELS, Math.max(1, level)) / BOARD_STONES_PER);
export const levelsOnBoard = (board: number) =>
  Array.from({ length: BOARD_STONES_PER }, (_, k) => (board - 1) * BOARD_STONES_PER + k + 1).filter((l) => l <= JOURNEY_LEVELS);

/**
 * Where the 6 stones sit on a board, as % x / % y, bottom stone first. Every
 * board uses this until its painted picture is in and measured
 * (docs/trivia-art/BOARDS.md).
 */
export const DEFAULT_STONES: Array<[number, number]> = [[50, 88], [72, 73], [30, 58], [68, 43], [32, 28], [55, 13]];
/** Measured off each painting (Louis's 11 boards, 2026-12-20): the middle of every painted stone. */
export const BOARD_STONES: Partial<Record<number, Array<[number, number]>>> = {
  1: [[49.9, 85.7], [69, 66.4], [29, 53.5], [67.1, 42.9], [34.1, 28.1], [55.3, 12.7]],
  2: [[49.8, 85.7], [69, 66.4], [28.9, 53.5], [67, 42.9], [34.1, 28.1], [55.3, 12.7]],
  3: [[49.8, 85.7], [68.9, 66.4], [28.9, 53.5], [67, 42.9], [34.1, 28.1], [55.3, 12.7]],
  4: [[49.7, 85.7], [68.9, 66.4], [28.8, 53.3], [67, 42.9], [34.1, 28], [55.2, 12.7]],
  5: [[49.6, 85.6], [68.8, 66.3], [28.6, 53.3], [66.8, 42.9], [33.9, 28], [54.9, 12.7]],
  6: [[49.7, 85.7], [68.9, 66.4], [28.8, 53.4], [67, 42.9], [34, 28], [55.1, 12.7]],
  7: [[49.8, 85.7], [69, 66.4], [28.9, 53.5], [67, 42.9], [34.1, 28], [55.2, 12.6]],
  8: [[49.8, 85.7], [68.9, 66.4], [28.9, 53.5], [67.1, 42.9], [34, 28], [55.2, 12.6]],
  9: [[49.5, 85.6], [68.7, 66.3], [28.7, 53.3], [66.6, 42.8], [33.8, 28], [54.8, 12.7]],
  10: [[49.6, 85.7], [68.8, 66.4], [28.8, 53.5], [67.1, 42.9], [34, 28], [54.9, 12.7]],
  11: [[49.7, 85.6], [68.9, 66.4], [28.9, 53.4], [67.1, 42.9], [34.1, 28], [55.2, 12.7]],
};
/** How wide the painted stones are, as % of the board, bottom stone first (they shrink into the distance). */
export const PAINTED_STONE_W = [21.7, 20.6, 19.3, 18.6, 17.2, 16.1];
export const stonesFor = (board: number) => BOARD_STONES[board] ?? DEFAULT_STONES;

/** Boards whose picture is in public/games/trivia/boards/board-NN.webp. */
export const BOARD_ART = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
export const boardArt = (board: number) => (BOARD_ART.has(board) ? `/games/trivia/boards/board-${String(board).padStart(2, "0")}.webp` : null);

/** A book round's questions: Easy and Medium from every chapter, unseen first, run until the clock stops. */
export const BOOK_ROUND_MAX = 60;
export function bookRound(items: BankItem[], seen: string[], rand: () => number): BankItem[] {
  return orderPool(items.filter((q) => q.level === "beginner" || q.level === "medium"), seen, rand).slice(0, BOOK_ROUND_MAX);
}
