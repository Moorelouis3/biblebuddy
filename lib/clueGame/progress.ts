/**
 * How far the Bible Trivia Question Writer has got (Louis, 2026-11-23: "how
 * can i track this... i dont wanna forget about it"). A chapter is done when
 * it has its target of Easy, Medium and Hard questions: 15 each, fewer for
 * short and list chapters (scripts/trivia-target.ts, 2026-11-25).
 *
 * Until 2026-12-07 this checked a flat 15 for every chapter, so the 2026-11-25
 * lower targets for short chapters meant it could never say "complete", and
 * the Easy / Medium / Hard choice (LEVEL_PICKER) stayed hidden after the
 * writer had finished every chapter. bank/targets.json is written by
 * `trivia-import-old.ts --index` next to the index.
 *
 * Read from books/index.json, which the writer regenerates on every chapter,
 * so the numbers are as of the last build. Shown on the admin dashboard's
 * Bible Trivia tab.
 */

import INDEX from "./bank/books/index.json";
import TARGETS from "./bank/targets.json";

type Index = Record<string, { name: string; order: number; chapters: Record<string, number[]> }>;

export const QUESTIONS_PER_LEVEL = 15;

const targets = TARGETS as unknown as Record<string, Record<string, number>>;
const targetOf = (book: string, ch: string) => targets[book]?.[ch] ?? QUESTIONS_PER_LEVEL;
const books = Object.entries(INDEX as unknown as Index)
  .map(([id, b]) => ({ ...b, id }))
  .sort((a, b) => a.order - b.order);
const all = books.flatMap((b) =>
  Object.entries(b.chapters)
    .map(([ch, counts]) => ({ book: b.name, chapter: Number(ch), counts, target: targetOf(b.id, ch) }))
    .sort((x, y) => x.chapter - y.chapter),
);
const isDone = (c: { counts: number[]; target: number }) => [0, 1, 2].every((i) => (c.counts[i] || 0) >= c.target);
const doneCount = all.filter(isDone).length;
const next = all.find((c) => !isDone(c));

export const TRIVIA_PROGRESS = {
  done: doneCount,
  total: all.length,
  /** The chapter the writer works on next, or null when every chapter is done. */
  next: next ? `${next.book} ${next.chapter}` : null,
  complete: !next,
  /** Books with every chapter done. */
  booksDone: books.filter((b) => all.filter((c) => c.book === b.name).every(isDone)).map((b) => b.name),
};
