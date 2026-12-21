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

/** Where the files go. Cut from Louis's sheets on 2026-12-19; the full set with PNG masters is the "Bible Buddy Trivia Artwork" folder. */
export const TRIVIA_ART_DIR = "/games/trivia/";
const P = TRIVIA_ART_DIR;

/** Praise stickers. tier 1 is calm, 3 is the loudest; louder ones join as the streak grows. */
export type Praise = { id: string; phrase: string; tier: 1 | 2 | 3; src: string };
export const PRAISE: Praise[] = [
  { id: "amazing", phrase: "amazing", tier: 3, src: P + "praise/amazing.webp" },
  { id: "great-job", phrase: "great-job", tier: 1, src: P + "praise/great-job.webp" },
  { id: "perfect", phrase: "perfect", tier: 3, src: P + "praise/perfect.webp" },
  { id: "awesome", phrase: "awesome", tier: 2, src: P + "praise/awesome.webp" },
  { id: "excellent", phrase: "excellent", tier: 2, src: P + "praise/excellent.webp" },
  { id: "bullseye", phrase: "bullseye", tier: 2, src: P + "praise/bullseye.webp" },
  { id: "spot-on", phrase: "spot-on", tier: 1, src: P + "praise/spot-on.webp" },
  { id: "well-done", phrase: "well-done", tier: 1, src: P + "praise/well-done.webp" },
  { id: "on-fire", phrase: "on-fire", tier: 3, src: P + "praise/on-fire.webp" },
  { id: "nice-work", phrase: "nice-work", tier: 1, src: P + "praise/nice-work.webp" },
  { id: "so-good", phrase: "so-good", tier: 1, src: P + "praise/so-good.webp" },
  { id: "you-got-it", phrase: "you-got-it", tier: 1, src: P + "praise/you-got-it.webp" },
  { id: "outstanding", phrase: "outstanding", tier: 2, src: P + "praise/outstanding.webp" },
  { id: "higher", phrase: "higher", tier: 2, src: P + "praise/higher.webp" },
  { id: "brilliant", phrase: "brilliant", tier: 2, src: P + "praise/brilliant.webp" },
  { id: "fantastic", phrase: "fantastic", tier: 3, src: P + "praise/fantastic.webp" },
  { id: "strong", phrase: "strong", tier: 2, src: P + "praise/strong.webp" },
  { id: "super", phrase: "super", tier: 2, src: P + "praise/super.webp" },
  { id: "keep-going", phrase: "keep-going", tier: 1, src: P + "praise/keep-going.webp" },
  { id: "well-studied", phrase: "well-studied", tier: 1, src: P + "praise/well-studied.webp" },
  { id: "solid-answer", phrase: "solid-answer", tier: 1, src: P + "praise/solid-answer.webp" },
  { id: "peace", phrase: "peace", tier: 1, src: P + "praise/peace.webp" },
  { id: "victory", phrase: "victory", tier: 2, src: P + "praise/victory.webp" },
  { id: "powerful", phrase: "powerful", tier: 2, src: P + "praise/powerful.webp" },
  { id: "good-job", phrase: "good-job", tier: 1, src: P + "praise/good-job.webp" },
  { id: "growing", phrase: "growing", tier: 1, src: P + "praise/growing.webp" },
  { id: "faithful", phrase: "faithful", tier: 1, src: P + "praise/faithful.webp" },
  { id: "bold", phrase: "bold", tier: 2, src: P + "praise/bold.webp" },
  { id: "spirit-led", phrase: "spirit-led", tier: 2, src: P + "praise/spirit-led.webp" },
  { id: "persistent", phrase: "persistent", tier: 1, src: P + "praise/persistent.webp" },
  { id: "kingdom-mindset", phrase: "kingdom-mindset", tier: 2, src: P + "praise/kingdom-mindset.webp" },
  { id: "biblical", phrase: "biblical", tier: 1, src: P + "praise/biblical.webp" },
  { id: "incredible", phrase: "incredible", tier: 3, src: P + "praise/incredible.webp" },
  { id: "right-on", phrase: "right-on", tier: 1, src: P + "praise/right-on.webp" },
  { id: "on-point", phrase: "on-point", tier: 1, src: P + "praise/on-point.webp" },
  { id: "keep-it-up", phrase: "keep-it-up", tier: 1, src: P + "praise/keep-it-up.webp" },
  { id: "fruitful", phrase: "fruitful", tier: 1, src: P + "praise/fruitful.webp" },
  { id: "breakthrough", phrase: "breakthrough", tier: 3, src: P + "praise/breakthrough.webp" },
  { id: "blessed", phrase: "blessed", tier: 1, src: P + "praise/blessed.webp" },
  { id: "stay-strong", phrase: "stay-strong", tier: 2, src: P + "praise/stay-strong.webp" },
  { id: "well-learned", phrase: "well-learned", tier: 1, src: P + "praise/well-learned.webp" },
  { id: "reward", phrase: "reward", tier: 2, src: P + "praise/reward.webp" },
  { id: "great-progress", phrase: "great-progress", tier: 2, src: P + "praise/great-progress.webp" },
  { id: "refreshing", phrase: "refreshing", tier: 1, src: P + "praise/refreshing.webp" },
  { id: "well-on-your-way", phrase: "well-on-your-way", tier: 1, src: P + "praise/well-on-your-way.webp" },
  { id: "unstoppable", phrase: "unstoppable", tier: 3, src: P + "praise/unstoppable.webp" },
  { id: "steadfast", phrase: "steadfast", tier: 1, src: P + "praise/steadfast.webp" },
  { id: "keep-the-faith", phrase: "keep-the-faith", tier: 2, src: P + "praise/keep-the-faith.webp" },
  { id: "champion", phrase: "champion", tier: 3, src: P + "praise/champion.webp" },
];

/** Wrong-answer stickers (Louis, 2026-12-21: "so much room to add a wrong praise image there"). Kind, never mocking.
 *  His six, cut from one sheet the same day. An empty list shows "Not this time" as text. */
export const WRONG_ART: string[] = ["not-quite", "missed-the-mark", "not-this-time", "try-again", "incorrect", "back-to-the-word"].map((n) => `${P}wrong/${n}.webp`);
/** When the time ran out without an answer. */
export const MISSED_ART = `${P}wrong/not-this-time.webp`;

/** Streak milestones (5, 10, 25, 50, 75, 100 in a row). */
export const MILESTONE_ART: Partial<Record<number, string>> = {
  5: P + "milestone-005.webp",
  10: P + "milestone-010.webp",
  25: P + "milestone-025.webp",
  50: P + "milestone-050.webp",
  75: P + "milestone-075.webp",
  100: P + "milestone-100.webp",
};

/** XP badges, shown when an answer pays exactly that much. */
export const XP_ART: Partial<Record<number, string>> = {
  10: P + "xp-10.webp",
  20: P + "xp-20.webp",
  50: P + "xp-50.webp",
  100: P + "xp-100.webp",
};

/** One-off moments. */
/**
 * One-off moments. The sheet Louis made has NEW BOOK, BIBLE MASTER and TRIVIA
 * CHAMPION in place of TIME'S UP, NEW BEST and GO, so those three stay text.
 * MAJOR BREAKTHROUGH stands in for a new best; LEVEL UP came off the praise
 * sheet (a "level up" must never pop up as random praise).
 */
export type MomentArt = "level_up" | "perfect" | "chapter_done" | "new_best" | "new_book" | "board_done" | "journey_done" | "time_up" | "go";
export const MOMENT_ART: Partial<Record<MomentArt, string>> = {
  level_up: P + "moment-level-up.webp",
  perfect: P + "moment-perfect-run.webp",
  chapter_done: P + "moment-chapter-done.webp",
  new_best: P + "moment-major-breakthrough.webp",
  new_book: P + "moment-new-book.webp",
  board_done: P + "moment-bible-master.webp",
  journey_done: P + "moment-trivia-champion.webp",
};

/** Loudest praise allowed at this streak. */
export const praiseTier = (combo: number): 1 | 2 | 3 => (combo >= 15 ? 3 : combo >= 6 ? 2 : 1);

/** A praise sticker for this streak, never the same phrase twice running; null when there is no art yet. */
const loaded = new Set<string>();
const asked = new Set<string>();
/** Load the pop-up pictures before they are needed: `first` (the power-ups on screen), then everything else. */
export function preloadTriviaArt(first: string[] = []) {
  for (const src of [...first, ...ALL_TRIVIA_ART]) {
    if (asked.has(src)) continue;
    asked.add(src);
    const img = new Image();
    img.onload = () => loaded.add(src);
    img.onerror = () => asked.delete(src);
    img.src = src;
  }
}

/** A wrong-answer sticker that is already here, not the last one again; null (then the words show) while none is. */
let lastWrong = "";
export function pickWrong(rand: () => number, only?: string): string | null {
  const here = (only ? [only] : WRONG_ART).filter((s) => loaded.has(s));
  const fresh = here.filter((s) => s !== lastWrong);
  const list = fresh.length ? fresh : here;
  if (!list.length) return null;
  lastWrong = list[Math.floor(rand() * list.length)];
  return lastWrong;
}

export function pickPraise(combo: number, lastPhrase: string | null, rand: () => number): Praise | null {
  const tier = praiseTier(combo);
  const all = PRAISE.filter((p) => p.tier <= tier);
  // One whose picture is already here, so a slow phone never shows an empty space.
  const here = all.filter((p) => loaded.has(p.src));
  const fits = here.length ? here : all;
  const list = fits.filter((p) => p.phrase !== lastPhrase);
  const from = list.length ? list : fits;
  return from.length ? from[Math.floor(rand() * from.length)] : null;
}

/** Everything worth loading before a round, so a celebration never waits for a download. */
export const ALL_TRIVIA_ART = [
  // The first answer can be wrong, so these six come first.
  ...WRONG_ART,
  ...PRAISE.map((p) => p.src),
  ...Object.values(MILESTONE_ART),
  ...Object.values(XP_ART),
  ...Object.values(MOMENT_ART),
].filter((s): s is string => !!s);
