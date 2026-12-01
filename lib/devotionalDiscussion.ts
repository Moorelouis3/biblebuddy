import { COMMUNITY_EVENTS } from "./communityEvents";

/**
 * Which discussion thread a devotional day belongs to (Louis, 2026-12-01).
 *
 * THE BUG THIS ENDS. A day's discussion used to hang off the Bible CHAPTER it
 * reads ("bible-chapter-genesis-9"), so every day that reads the same chapter
 * shared one thread, and so did the Bible chapter page itself. In The
 * Obedience of Abraham, Day 1 and Day 2 both read Genesis 9, so both showed
 * the same comments (an August comment written on the Genesis 9 chapter page,
 * under two different discussion questions). It also counted: commenting on
 * Day 1 ticked Day 2's discussion as done. Seven chapters are shared by
 * several days in that study (Genesis 9, 11, 12, 18, 19, 21 and 24).
 *
 * NOW. A live study's discussion is per devotional AND per day:
 * "devotional-<devotional id>-day-<n>". Nothing is moved or deleted: comments
 * already written on a chapter stay on that chapter's own page, where they were
 * written.
 *
 * Wisdom of Proverbs and Der Anfang von allem ran on the old keys while they
 * were live (and use per-day group posts for their days), so they keep them;
 * every other community event, now and in future, gets per-day threads.
 */
const LEGACY_CHAPTER_THREADS = new Set<string>([
  "c0ca300a-c0e9-47b8-84c5-99aca743a203", // Wisdom of Proverbs
  "486cff66-b50e-488d-9330-3951589e6fa8", // The Beginning of Everything
]);

const PER_DAY_DEVOTIONALS = new Set<string>(
  COMMUNITY_EVENTS.map((event) => event.devotionalId).filter((id) => !LEGACY_CHAPTER_THREADS.has(id)),
);

export function usesPerDayDiscussion(devotionalId: string | null | undefined): boolean {
  return Boolean(devotionalId && PER_DAY_DEVOTIONALS.has(devotionalId));
}

export function discussionSlug(
  devotionalId: string | null | undefined,
  dayNumber: number,
  book: string,
  chapter: number,
): string {
  if (devotionalId && usesPerDayDiscussion(devotionalId)) return `devotional-${devotionalId}-day-${dayNumber}`;
  return `bible-chapter-${book.toLowerCase().replace(/\s+/g, "-")}-${chapter}`;
}
