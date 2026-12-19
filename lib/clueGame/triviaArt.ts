/**
 * Every picture Bible Trivia can pop up, in one place (after Pflege auf
 * Deutsch's src/data/quick-study-kunst.js). The game asks for an id; this file
 * says which file that is. Until a picture exists the game shows the same
 * moment as text, so adding art is a change here and nowhere else.
 *
 * The pictures are being drawn from docs/trivia-art/PROMPT.md (Louis,
 * 2026-12-19: "we have like 50 different icons that pop up when someone does
 * good ... and the power up and milestone icons ... we need those for this
 * version"). Files go in public/games/trivia/ as named there.
 *
 * Power-up pictures are switched on in POWER_UP_ART in quickStudy.ts.
 */

/** Where the files go (used once the first picture is in). */
export const TRIVIA_ART_DIR = "/games/trivia/";
const P = TRIVIA_ART_DIR;
void P;

/** Praise stickers. tier 1 is calm, 3 is the loudest; louder ones join as the streak grows. */
export type Praise = { id: string; phrase: string; tier: 1 | 2 | 3; src: string };
export const PRAISE: Praise[] = [
  // { id: "amazing-v1", phrase: "amazing", tier: 3, src: P + "praise/amazing-v1.webp" },
];

/** Streak milestones (5, 10, 25, 50, 75, 100 in a row). */
export const MILESTONE_ART: Partial<Record<number, string>> = {
  // 5: P + "milestone-005.webp",
};

/** XP badges, shown when an answer pays exactly that much. */
export const XP_ART: Partial<Record<number, string>> = {
  // 10: P + "xp-10.webp",
};

/** One-off moments. */
export type MomentArt = "level_up" | "perfect" | "chapter_done" | "time_up" | "new_best" | "go";
export const MOMENT_ART: Partial<Record<MomentArt, string>> = {
  // level_up: P + "moment-level-up.webp",
};

/** Loudest praise allowed at this streak. */
export const praiseTier = (combo: number): 1 | 2 | 3 => (combo >= 15 ? 3 : combo >= 6 ? 2 : 1);

/** A praise sticker for this streak, never the same phrase twice running; null when there is no art yet. */
export function pickPraise(combo: number, lastPhrase: string | null, rand: () => number): Praise | null {
  const tier = praiseTier(combo);
  const fits = PRAISE.filter((p) => p.tier <= tier);
  const list = fits.filter((p) => p.phrase !== lastPhrase);
  const from = list.length ? list : fits;
  return from.length ? from[Math.floor(rand() * from.length)] : null;
}

/** Everything worth loading before a round, so a celebration never waits for a download. */
export const ALL_TRIVIA_ART = [
  ...PRAISE.map((p) => p.src),
  ...Object.values(MILESTONE_ART),
  ...Object.values(XP_ART),
  ...Object.values(MOMENT_ART),
].filter((s): s is string => !!s);
