/**
 * How an automatic feed item reads as a sentence.
 *
 * Lifted out of app/bb-feed/page.tsx on 2026-10-17, when the profile became
 * somebody's wall and needed to render the same items. Two copies of these
 * sentences would drift, and the drift would be invisible - the same event
 * described one way on the feed and another on the profile.
 *
 * Every string completes "<name> ...", so they all start with a verb.
 */

import type { Translate } from "./i18n/useT";
import { bookName, formatReference } from "./i18n/bookNames";

export type ActivityData = Record<string, string | number | null>;

export const ACTIVITY_LABELS: Record<string, (data: ActivityData) => string> = {
  devotional_day_completed: (d) => `completed Bible Study task ${d.day_number} of "${d.title}"`,
  study_group_joined: (d) => `joined the group "${d.group_name}"`,
  buddy_added: (d) => `became Buddies with ${d.buddy_name || "someone"}`,
  verse_shared: (d) => `shared ${d.verse_ref || "a verse"}`,
  post_created: () => `posted something new`,
  prayer_shared: () => `shared a prayer`,
  // The automatic ones (2026-10-17). Without a line here the feed falls back to
  // the raw type with the underscores swapped out - "bible in one year day
  // completed" - which reads like a database column, because it is one.
  bible_in_one_year_day_completed: (d) =>
    d.day_number ? `finished Day ${d.day_number} of Bible in One Year` : `read today's Bible in One Year`,
  book_completed: (d) => (d.book ? `finished the book of ${d.book}` : `finished a book of the Bible`),
};

export function activityLabel(type: string, data: ActivityData): string {
  // A milestone writes its own phrase when it is recorded, because the wording
  // lives beside the rule that decides what counts (lib/communityMilestones.ts)
  // and should not be reassembled from fields here.
  if (typeof data?.sentence === "string" && data.sentence.trim()) return data.sentence.trim();

  const fn = ACTIVITY_LABELS[type];
  return fn ? fn(data) : type.replace(/_/g, " ");
}

/**
 * The same sentences in the reader's language. Pass the `t` from useT() at
 * render time. activityLabel() above stays the English one for its callers.
 *
 * Book names are shown in the reader's language; the stored data keeps the
 * English ones. A milestone's stored sentence is content written when it was
 * recorded, so it is shown as it was written.
 */
const ACTIVITY_LABELS_T: Record<string, (data: ActivityData, t: Translate) => string> = {
  devotional_day_completed: (d, t) => t("misc.activity.devotionalDay", { day: String(d.day_number ?? ""), title: String(d.title ?? "") }),
  study_group_joined: (d, t) => t("misc.activity.groupJoined", { group: String(d.group_name ?? "") }),
  buddy_added: (d, t) => t("misc.activity.buddyAdded", { name: d.buddy_name ? String(d.buddy_name) : t("misc.activity.someone") }),
  verse_shared: (d, t) =>
    t("misc.activity.verseShared", { verse: d.verse_ref ? localReference(String(d.verse_ref), t) : t("misc.activity.aVerse") }),
  post_created: (_d, t) => t("misc.activity.postCreated"),
  prayer_shared: (_d, t) => t("misc.activity.prayerShared"),
  bible_in_one_year_day_completed: (d, t) =>
    d.day_number ? t("misc.activity.bibleYearDay", { day: String(d.day_number) }) : t("misc.activity.bibleYearToday"),
  book_completed: (d, t) =>
    d.book ? t("misc.activity.bookCompleted", { book: bookName(String(d.book), t.language) }) : t("misc.activity.aBook"),
};

/** "John 3:16" in the reader's language ("Johannes 3,16"); anything else as it is. */
function localReference(reference: string, t: Translate): string {
  if (t.language === "en") return reference;
  const match = reference.match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);
  if (!match) return reference;
  const [, book, chapter, verse, verseEnd] = match;
  return formatReference(book, chapter, verse ?? null, t.language, verseEnd ?? null);
}

export function activityLabelT(type: string, data: ActivityData, t: Translate): string {
  if (typeof data?.sentence === "string" && data.sentence.trim()) return data.sentence.trim();
  const fn = ACTIVITY_LABELS_T[type];
  return fn ? fn(data || {}, t) : type.replace(/_/g, " ");
}
