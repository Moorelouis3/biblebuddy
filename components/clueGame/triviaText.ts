/**
 * Bible Trivia words that are built from game data: levels, book names,
 * selections ("Genesis 25–36 · Medium") and verse references, in the reader's
 * language. The game logic keeps its English names and ids (lib/clueGame);
 * only what is drawn goes through here.
 */

import type { Translate } from "@/lib/i18n/useT";
import { en, type MessageKey } from "@/lib/i18n/messages/en";
import { bookName as bookNameIn, formatReference } from "@/lib/i18n/bookNames";
import { bookName as bankBookName } from "@/lib/clueGame/bank";
import type { ClueSelection } from "@/lib/clueGame/engine";
import { LEVEL_PICKER, type ClueRef, type ClueSelectionLevel } from "@/lib/clueGame/types";

const LEVEL_KEY: Record<ClueSelectionLevel, MessageKey> = {
  beginner: "games.trivia.level.beginner",
  medium: "games.trivia.level.medium",
  hard: "games.trivia.level.hard",
  mixed: "games.trivia.level.mixed",
};

export const levelLabel = (t: Translate, level: ClueSelectionLevel) => t(LEVEL_KEY[level]);

/** A book as shown, from its English name ("1 Samuel") or its id ("1-samuel"). */
export const shownBook = (t: Translate, englishName: string) => bookNameIn(englishName, t.language);

/** A book as shown, from the question bank's id ("genesis"). */
export const shownBankBook = (t: Translate, bookId: string) => bookNameIn(bankBookName(bookId), t.language);

/** Chapters in short form: "25–36" for a run, "3, 7, 9" otherwise (as lib/clueGame/bank does). */
function chapterList(chs: number[]) {
  const runs: string[] = [];
  for (let i = 0; i < chs.length; ) {
    let j = i;
    while (j + 1 < chs.length && chs[j + 1] === chs[j] + 1) j += 1;
    runs.push(j - i >= 2 ? `${chs[i]}–${chs[j]}` : chs.slice(i, j + 1).join(", "));
    i = j + 1;
  }
  return runs.join(", ");
}

/** The words for a selection, the same as selectionLabel() in English. */
export function selectionText(t: Translate, sel: ClueSelection) {
  const book = shownBankBook(t, sel.book);
  const where = sel.chapters === "all" ? t("games.trivia.allChaptersOf", { book }) : `${book} ${chapterList(sel.chapters)}`;
  return LEVEL_PICKER ? `${where} · ${levelLabel(t, sel.level)}` : where;
}

/** "Genesis 6:13–18" in English (the label as written), "1. Mose 6,13–18" in German. */
export function refLabel(t: Translate, r: Pick<ClueRef, "label" | "book" | "chapter" | "verseStart" | "verseEnd">) {
  if (t.language !== "de") return r.label;
  return formatReference(r.book, r.chapter, r.verseStart, t.language, r.verseEnd !== r.verseStart ? r.verseEnd : null).replace("-", "–");
}

/** A Weekly Bible Trivia theme's title or intro, by its theme key; the stored English when there is no key for it. */
export function weeklyText(t: Translate, themeKey: string | undefined, part: "title" | "intro", stored: string) {
  const key = `games.trivia.weekly.${themeKey}.${part}`;
  return themeKey && key in en ? t(key as MessageKey) : stored;
}
