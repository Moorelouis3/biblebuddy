import { supabase } from "./supabaseClient";
import { GENESIS_BIBLE_IN_ONE_YEAR_SERIES } from "./bibleInOneYearPlan";
import { ProgressLoadError } from "./progressLoadError";
import { BIBLE_YEAR_SHELF_ID } from "./libraryCatalog";

export const BIBLE_YEAR_TOTAL_DAYS = 365;

/**
 * Where a reader is in Bible in One Year.
 *
 * Where you are is how FAR you have got, not the first day you skipped.
 *
 * Rachel Moore reported that twice: home said Day 29, her earliest gap, while
 * the plan itself opened Day 91, by which point she had read 85 days. Skipped
 * days stay open to catch up on; they just never drag the number backwards.
 *
 * This lived inline in HomeScreen with a comment warning that a third copy
 * should become a shared helper. The Library shelf was that third caller, so
 * here it is - one rule, one place.
 */
export type BibleYearPosition = {
  /** The day to open next. */
  planDay: number | null;
  planFinished: boolean;
  /** The furthest day actually finished, which differs from planDay - 1 for anyone who skipped. */
  highestReadDay: number;
  /**
   * How many days are actually finished. Not highestReadDay: somebody on day
   * 91 who skipped six days has read 85. The progress bar and the "N of 365"
   * figure want this one, because it is the only one that cannot overstate.
   */
  completedDays: number;
  /** Every finished day, for the progress map's per-day state. */
  completedDayNumbers: number[];
  /**
   * How many of a day's four parts are done (BIBLE_YEAR_DAY_PARTS), for every
   * day with at least one. The progress map shows it as "2/4 completed", the
   * way a study guide's day list does. A day absent from here has none.
   */
  partsDoneByDay: Record<number, number>;
};

/**
 * The four parts of a Bible in One Year day, in the order the day shows them.
 * Same shape as a study guide day's four (The Big Picture, Today's Reading,
 * Today's Trivia, Discussion), with this plan's own first two: Louis kept
 * Study Notes on 2026-11-14 rather than swap it for a reading.
 *
 * A day still counts as DONE when its Audio Lesson is finished. That rule is
 * older than this list and is not changed by it: the count is extra detail on
 * the map, not a new bar to clear, so nobody's finished days moved.
 */
export const BIBLE_YEAR_DAY_PARTS = ["Audio Lesson", "Study Notes", "Trivia", "Discussion"] as const;

type BibleYearProgressInput = {
  day_number: number | string;
  reading_completed: boolean | null;
  study_notes_completed?: boolean | null;
  trivia_completed?: boolean | null;
  reflection_completed?: boolean | null;
};

export function calculateBibleYearPosition(
  rows: BibleYearProgressInput[] | null | undefined,
): BibleYearPosition {
  if (!Array.isArray(rows)) return EMPTY_POSITION;

  const readDays = new Set(
    rows.filter((row) => row.reading_completed === true).map((row) => Number(row.day_number)),
  );
  const highestRead = readDays.size ? Math.max(...readDays) : 0;
  const nextDay = GENESIS_BIBLE_IN_ONE_YEAR_SERIES.find(
    (d) => d.dayNumber > highestRead && !readDays.has(d.dayNumber),
  );

  return {
    planDay: nextDay ? nextDay.dayNumber : BIBLE_YEAR_TOTAL_DAYS,
    planFinished: !nextDay,
    highestReadDay: highestRead,
    completedDays: readDays.size,
    completedDayNumbers: [...readDays].sort((a, b) => a - b),
    partsDoneByDay: countBibleYearParts(rows),
  };
}

function countBibleYearParts(rows: BibleYearProgressInput[]): Record<number, number> {
  const byDay: Record<number, number> = {};
  for (const row of rows) {
    const day = Number(row.day_number);
    if (!Number.isInteger(day)) continue;
    const done = [row.reading_completed, row.study_notes_completed, row.trivia_completed, row.reflection_completed].filter(
      (value) => value === true,
    ).length;
    // Two rows for one day should not happen; if they do, the fuller one wins.
    if (done > 0) byDay[day] = Math.max(byDay[day] ?? 0, done);
  }
  return byDay;
}

/** Signed out, or nothing read yet. */
export const EMPTY_POSITION: BibleYearPosition = {
  planDay: null,
  planFinished: false,
  highestReadDay: 0,
  completedDays: 0,
  completedDayNumbers: [],
  partsDoneByDay: {},
};

/**
 * The same position, fetched for a user. Returns the empty position when
 * signed out - that is a real answer about a real situation.
 *
 * It used to return the empty position when the READ FAILED too, which is a
 * different thing entirely and the single most upsetting bug in the app:
 * someone 280 days into Bible in One Year, opening the plan on a bad
 * connection, was shown Day 1 with nothing read. Nothing was lost, but there
 * was no way for them to know that from the screen.
 *
 * So a failed read throws now, and the screens above say they could not load
 * rather than inventing a position.
 */
export async function fetchBibleYearPosition(userId: string | null): Promise<BibleYearPosition> {
  if (!userId) return EMPTY_POSITION;
  const { data, error } = await supabase
    .from("bible_year_day_progress")
    .select("day_number, reading_completed, study_notes_completed, trivia_completed, reflection_completed")
    .eq("user_id", userId);

  if (error) {
    console.error("[BIBLE YEAR] Could not load progress:", error.message);
    throw new ProgressLoadError("your Bible in One Year progress", error.message);
  }
  return calculateBibleYearPosition(data as any);
}

/**
 * Where the Bible in One Year cover takes someone: the plan's own page, the
 * one the Plans tab always opened for it.
 *
 * Deliberately the series view and not `?view=bible-year&day=N`. That day URL
 * is what the old day rail linked to, and it does not survive a page load -
 * typed straight into the address bar it rewrites itself to /plan?solo=1 and
 * lands on whatever study was last open. Worth fixing on its own; until then
 * the cover uses the address that actually holds.
 */
/**
 * Since 2026-11-14 this is the plan's overview - the Wisdom of Proverbs
 * template, with the progress map of all 365 days (components/library/
 * BibleYearOverview.tsx). It used to be the older list inside the dashboard,
 * `/plan?view=bible-year-series&solo=1`, which meant the home shelf and the
 * Library opened two different day lists for the same plan. The older list is
 * still reachable by its own address; nothing links to it from here any more.
 */
export const BIBLE_YEAR_PLAN_HREF = "/library/bible-in-one-year/progress";

export function bibleYearHref() {
  return BIBLE_YEAR_PLAN_HREF;
}

/**
 * A link that opens one Bible in One Year day.
 *
 * The note above says a day URL "does not survive a page load" and rewrites
 * itself to /plan?solo=1. That is true of the address the old day rail used,
 * and the reason is narrow: DashboardJourneyExperience only honours a linked
 * day when **all three** of solo=1, view=bible-year and day=N are present
 * (see linkedBibleYearDayNumber, which returns null the moment one is
 * missing). The old link said view=bible-year&day=N with no solo=1, so it was
 * rejected and the page fell back to whatever study was last open.
 *
 * Note the view: `bible-year`, one day, not `bible-year-series`, the list of
 * all 365. BIBLE_YEAR_PLAN_HREF above is the list on purpose and stays as it
 * is - this is for "open Day 143", not "show me the plan".
 *
 * Order does not matter to URLSearchParams, but solo=1 comes first here as a
 * reminder of what makes it work.
 */
/**
 * The Progress Map's groups: Days 1-30, 31-60, ... 361-365.
 *
 * 365 day cards in one list is not a map, it is a scroll. Thirteen groups with
 * one open at a time means at most 30 rows are ever in the DOM, and a reader
 * going to Day 300 opens one group instead of passing 299 cards.
 *
 * Here rather than in the component so the arithmetic can be checked without
 * rendering anything - see scripts/verify-bible-year-overview.ts.
 */
export const BIBLE_YEAR_RANGE_SIZE = 30;

export type BibleYearRange = { start: number; end: number; label: string };

export const BIBLE_YEAR_RANGES: BibleYearRange[] = (() => {
  const out: BibleYearRange[] = [];
  for (let start = 1; start <= BIBLE_YEAR_TOTAL_DAYS; start += BIBLE_YEAR_RANGE_SIZE) {
    const end = Math.min(start + BIBLE_YEAR_RANGE_SIZE - 1, BIBLE_YEAR_TOTAL_DAYS);
    out.push({ start, end, label: `Days ${start}–${end}` });
  }
  return out;
})();

/** Which group holds a day. Out-of-range days fall back to the first group. */
export function bibleYearRangeIndexFor(day: number): number {
  const index = BIBLE_YEAR_RANGES.findIndex((r) => day >= r.start && day <= r.end);
  return index === -1 ? 0 : index;
}

/** How far through the plan, as a whole percent. Never over 100. */
export function bibleYearPercent(completedDays: number): number {
  return Math.min(100, Math.round((completedDays / BIBLE_YEAR_TOTAL_DAYS) * 100));
}

/**
 * Since 2026-11-29 a day opens on the study-guide day page, not the
 * dashboard view the long note above describes. The old /plan?...view=bible-year
 * addresses redirect here (next.config.ts), which is why that note is history.
 */
export function bibleYearDayHref(dayNumber: number): string {
  const day = Math.min(Math.max(Math.round(dayNumber), 1), BIBLE_YEAR_TOTAL_DAYS);
  return `/library/${BIBLE_YEAR_SHELF_ID}/day/${day}`;
}
