"use client";

/**
 * Bible Trivia for one chapter, full screen (Louis, 2026-11-23: "after every
 * chapter, in the study guides after every day"). components/TriviaGamePlayer.tsx
 * opens this over the page it sits in.
 *
 * Since 2026-12-21 it is the same round as the game itself (QuickTrivia.tsx
 * with a fixed round): its clock, power-ups, praise and results, on that
 * chapter's 10 questions. XP and power-ups earned here count in the game.
 * TriviaGamePlayer records the finished chapter, as before.
 *
 * It is portalled to <body>: some of the places it opens from sit inside a
 * transformed pager, where position:fixed would land off screen.
 */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { bookItems, loadBook } from "@/lib/clueGame/bank";
import { chapterRound, ROUND_MS } from "@/lib/clueGame/quickStudy";
import type { ClueLevel } from "@/lib/clueGame/types";
import { useT } from "@/lib/i18n/useT";
import { levelLabel, shownBook } from "./triviaText";
import QuickTrivia, { type RoundEnd } from "./QuickTrivia";

export type ChapterTriviaResult = RoundEnd;

export default function ChapterTrivia({
  book,
  bookName,
  chapter,
  level,
  onFinish,
  onExit,
}: {
  /** The game's book id, e.g. "1-samuel". */
  book: string;
  bookName: string;
  chapter: number;
  level: ClueLevel;
  onFinish: (r: ChapterTriviaResult) => void;
  onExit: () => void;
}) {
  const t = useT();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    // A book that will not load leaves an empty round, which says so and offers the way back.
    loadBook(book)
      .catch(() => null)
      .then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, [book]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <div style={{ position: "fixed", inset: 0, zIndex: 2147483000, background: "#0A0E22" }}>
      {ready ? (
        <QuickTrivia
          embed={{
            kind: "chapter",
            label: `${shownBook(t, bookName)} ${chapter} · ${levelLabel(t, level)}`,
            src: { book, chapter, level },
            pick: (seen) => chapterRound(bookItems(book), chapter, level, seen, Math.random),
            roundMs: ROUND_MS,
            onEnd: onFinish,
            onExit,
            doneLabel: t("games.trivia.chapter.done"),
            onDone: onExit,
            canReplay: true,
          }}
        />
      ) : null}
    </div>,
    document.body,
  );
}
