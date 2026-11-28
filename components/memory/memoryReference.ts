/**
 * Bible Memory references as the reader's language writes them.
 *
 * The games work on English reference strings ("Psalms 23:1-3"): they are
 * what the reference question compares and what WELL_KNOWN_REFERENCES lists,
 * so they never change. These turn them into what is shown: the same string
 * in English, "Psalm 23,1-3" in German.
 */

import { formatReference as formatEnglishReference, type MemoryVerse } from "@/lib/bibleMemoryGames";
import { formatReference } from "@/lib/i18n/bookNames";
import type { AppLanguage } from "@/lib/i18n/language";

/** A saved verse's reference. */
export function verseReference(verse: Pick<MemoryVerse, "book" | "chapter" | "verse" | "verse_end">, language: AppLanguage): string {
  if (language !== "de") return formatEnglishReference(verse);
  return formatReference(verse.book, verse.chapter, verse.verse, language, verse.verse_end);
}

/** A reference string the games built ("1 Corinthians 13:4", "Psalms 23:1-3"). */
export function showReference(reference: string, language: AppLanguage): string {
  if (language !== "de") return reference;
  const m = /^(.+) (\d+):(\d+)(?:-(\d+))?$/.exec(reference);
  if (!m) return reference;
  return formatReference(m[1], m[2], m[3], language, m[4] ?? null);
}
