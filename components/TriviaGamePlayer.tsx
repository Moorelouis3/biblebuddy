"use client";

/**
 * Chapter trivia, wherever the app offers it: after a chapter in the Bible
 * reader, as a study-guide day's task, on the dashboard and in Bible in One
 * Year.
 *
 * Since 2026-12-21 the round is the game's new one (QuickTrivia.tsx).
 * Since 2026-11-23 this plays the new Bible Trivia game (the Bible Clue game,
 * renamed; components/clueGame/ChapterTrivia.tsx) on that chapter's
 * questions, full screen, Easy, Medium or Hard. The old five-question quiz is
 * gone; its questions live on in the new game's bank
 * (scripts/trivia-import-old.ts).
 *
 * What stays exactly as it was, because other screens read it:
 *  - the props, so every caller is unchanged;
 *  - trivia_chapter_completed, label "{Book} {chapter} - {right}/{total}",
 *    deduped per book and chapter: study-guide days count as done on it, and
 *    Bible in One Year, badges and the admin reports read it;
 *  - every answer to /api/trivia-answer (trivia_question_answered /
 *    trivia_question_correct, the XP per first right answer, profile_stats);
 *  - trivia_started through /api/consume-credit when a game starts;
 *  - the XP pop and Louis's Scrambled suggestion afterwards;
 *  - onComplete once the completion is saved, then onClose.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { triggerPoints } from "@/components/PointsPop";
import { TASK_XP } from "@/lib/progressionRewards";
import { supabase } from "@/lib/supabaseClient";
import { ACTION_TYPE } from "@/lib/actionTypes";
import type { TriviaChapterPack } from "@/lib/triviaGameData";
import { CHAPTER_BASED_TRIVIA_BOOK_CONFIG } from "@/lib/triviaCatalog";
import { gameBook, recordChapterTrivia, recordTriviaStarted } from "@/lib/clueGame/recordChapterTrivia";
import { dispatchLouisMoment } from "@/lib/louisMoments";
import { BOOK_INDEX, MIN_ROUND } from "@/lib/clueGame/bank";
import { CLUE_LEVELS, LEVEL_PICKER, type ClueLevel } from "@/lib/clueGame/types";
import { useT } from "@/lib/i18n/useT";
import { levelLabel, shownBook } from "@/components/clueGame/triviaText";
import ChapterTrivia, { type ChapterTriviaResult } from "@/components/clueGame/ChapterTrivia";
import { trackFeatureEvent } from "@/lib/featureEvents";
import { useHearts } from "@/lib/hearts/useHearts";
import { heartSessionRef, clearHeartSessionRef } from "@/lib/hearts/sessionRef";
import OutOfHeartsSheet from "@/components/games/OutOfHeartsSheet";

type TriviaGamePlayerProps = {
  bookName: string;
  bookSlug: string;
  chapter: TriviaChapterPack;
  onClose?: () => void;
  onComplete?: () => void;
  /** Kept for callers; trivia is free for everyone. */
  skipUpgradeGate?: boolean;
  compact?: boolean;
  enableDashboardSkip?: boolean;
  hideSkipButton?: boolean;
};


export default function TriviaGamePlayer({ bookName, bookSlug, chapter, onClose, onComplete, compact = false }: TriviaGamePlayerProps) {
  const t = useT();
  // The book as shown; bookName itself stays English (the completion label and its lookup use it).
  const shownName = shownBook(t, bookName);
  const chapterNumber = chapter?.chapter ?? 1;
  const book = gameBook(bookSlug);
  const bookKey = CHAPTER_BASED_TRIVIA_BOOK_CONFIG.find((entry) => entry.routeSlug === bookSlug)?.key ?? bookSlug;
  const counts = BOOK_INDEX[book]?.chapters?.[chapterNumber] ?? [0, 0, 0];
  const [playing, setPlaying] = useState<ClueLevel | null>(null);
  const [last, setLast] = useState<ChapterTriviaResult | null>(null);
  const completed = useRef(false);
  // While the game is open, things that would close it wait until you leave it.
  const inGame = useRef(false);
  const held = useRef<Array<() => void>>([]);
  const afterExit = (f: () => void) => (inGame.current ? held.current.push(f) : f());
  // Done this chapter before (any time): say so, and offer it again.
  const [doneBefore, setDoneBefore] = useState(false);
  useEffect(() => {
    let live = true;
    void (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("master_actions")
        .select("id")
        .eq("user_id", user.id)
        .eq("action_type", ACTION_TYPE.trivia_chapter_completed)
        .ilike("action_label", `${bookName} ${chapterNumber} -%`)
        .limit(1)
        .maybeSingle();
      if (live && data) setDoneBefore(true);
    })();
    return () => {
      live = false;
    };
  }, [bookName, chapterNumber]);

  // Game hearts (Supporter project): a legacy per-book trivia round costs one
  // heart, like the Games-tab rounds. The sessionStorage ref keeps a refresh
  // on the same round free. Inert while hearts_enforcement is 'off'.
  const hearts = useHearts("book_trivia");
  const [noHearts, setNoHearts] = useState(false);
  const heartKey = `book-trivia:${bookSlug}:${chapterNumber}`;

  const start = (level: ClueLevel) => {
    void (async () => {
      const gate = await hearts.spend(heartSessionRef(heartKey));
      if (!gate.ok) {
        setNoHearts(true);
        return;
      }
      void supabase.auth.getUser().then(({ data }) => trackFeatureEvent("book_trivia_started", data.user?.id, { book: bookSlug, chapter: chapterNumber, level }));
      inGame.current = true;
      setPlaying(level);
      // The same "trivia started" record the old quiz made.
      recordTriviaStarted();
    })();
  };

  const finish = useCallback(
    async (r: ChapterTriviaResult) => {
      // The round is over: the next one pays again.
      clearHeartSessionRef(heartKey);
      setLast(r);
      try {
        const saved = await recordChapterTrivia({
          bookName,
          bookKey,
          chapter: chapterNumber,
          progressKey: chapter?.progressKey,
          right: r.right,
          total: r.total,
          answers: r.answers,
          logCompletion: !completed.current,
        });
        if (!saved.signedIn) return;
        if (!completed.current) {
          completed.current = true;
          setDoneBefore(true);
          if (saved.logged) triggerPoints(Math.round(saved.earned * (TASK_XP.triviaPerfect / Math.max(r.total, 1))));
          // Held until the player leaves the game (2026-11-23, Louis: "people should be able to
          // do the quiz over"): callers close the quiz on onComplete, which took the results
          // screen and its Play again button away the moment the last answer was in.
          afterExit(() => onComplete?.());
        }
      } catch (error) {
        console.error("[NAV] Failed to track Trivia chapter completion:", error);
      }

      afterExit(() => dispatchLouisMoment({
        message:
          r.right === r.total
            ? t("games.trivia.player.louisPerfect", { chapter: `${shownName} ${chapterNumber}` })
            : t("games.trivia.player.louisScore", { chapter: `${shownName} ${chapterNumber}`, right: r.right, total: r.total }),
        replies: [
          { id: `trivia-scrambled-${bookKey}-${chapterNumber}`, label: t("games.trivia.player.yes"), href: `/bible-study-games/scrambled/${bookKey}/${chapterNumber}` },
          { id: `trivia-scrambled-no-${bookKey}-${chapterNumber}`, label: t("games.trivia.player.no"), message: t("games.trivia.player.louisNo") },
        ],
      }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookKey, bookName, chapter?.progressKey, chapterNumber, onComplete, t],
  );

  /** Leaving the game: run what finishing held back (onComplete, Louis's suggestion). */
  const exitGame = () => {
    setPlaying(null);
    inGame.current = false;
    const run = held.current;
    held.current = [];
    for (const f of run) f();
  };

  // While the levels are being filled (LEVEL_PICKER off) one Play button mixes all of them.
  const total = counts.reduce((a: number, b: number) => a + (b || 0), 0);
  const levels = LEVEL_PICKER ? CLUE_LEVELS : (["beginner"] as const);
  const okAt = (i: number) => (LEVEL_PICKER ? counts[i] || 0 : total) >= MIN_ROUND;
  const playable = levels.filter((_, i) => okAt(i));

  return (
    <div className={compact ? "px-1 py-2" : "flex min-h-[62dvh] flex-col justify-center px-4 py-6"}>
      <div
        className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#d9a843] text-center shadow-[0_10px_24px_-12px_rgba(60,30,5,0.55)]"
        style={{ background: "linear-gradient(180deg, #1D1F3E, #121330)" }}
      >
        <div className="px-5 pb-5 pt-4">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#2c2b4e] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-[#fff3cf]">
            <span aria-hidden>❓</span> {t("games.trivia.title")}
          </p>
          <h2 className="mt-2 font-serif text-[24px] font-black leading-tight" style={{ color: "#fff1c9" }}>
            {shownName} {chapterNumber}
          </h2>
          <p className="mt-1 text-[14px] font-semibold" style={{ color: "#f3e6cc" }}>
            {t("games.trivia.player.intro")}
          </p>
          {last ? (
            <p className="mt-3 rounded-xl px-3 py-2 text-[15px] font-black" style={{ background: "rgba(29,90,55,.85)", color: "#fff3cf" }}>
              {last.right === last.total
                ? LEVEL_PICKER
                  ? t("games.trivia.player.perfectLevel", { right: last.right, total: last.total })
                  : t("games.trivia.player.perfectAgain", { right: last.right, total: last.total })
                : LEVEL_PICKER
                  ? t("games.trivia.player.gotLevel", { right: last.right, total: last.total })
                  : t("games.trivia.player.gotAgain", { right: last.right, total: last.total })}
            </p>
          ) : doneBefore ? (
            <p className="mt-3 rounded-xl px-3 py-2 text-[14px] font-bold" style={{ background: "rgba(29,90,55,.6)", color: "#fff3cf" }}>
              {t("games.trivia.player.doneBefore")}
            </p>
          ) : null}
          {playable.length ? (
            <div className="mt-4 grid gap-2">
              {levels.map((lv, i) => {
                const ok = okAt(i);
                return (
                  <button
                    key={lv}
                    type="button"
                    disabled={!ok}
                    onClick={() => start(lv)}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full text-[17px] font-black transition active:scale-[0.98] disabled:opacity-45"
                    style={{ color: ok ? "#2B1B05" : "#B9AE95", background: ok ? "linear-gradient(180deg, #FBE09A, #E3A93B)" : "#2c2b4e", boxShadow: ok ? "0 4px 0 #8F6420" : "none" }}
                  >
                    {!LEVEL_PICKER ? (last || doneBefore ? t("games.trivia.player.playAgain") : t("games.trivia.player.play")) : ok ? `▶ ${levelLabel(t, lv)}` : t("games.trivia.player.comingSoon", { level: levelLabel(t, lv) })}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-4 text-[15px] font-bold" style={{ color: "#f3e6cc" }}>
              {t("games.trivia.player.beingWritten")}
            </p>
          )}
          {onClose ? (
            <button type="button" onClick={onClose} className="mt-3 text-[14px] font-bold underline" style={{ color: "#f3e6cc" }}>
              {last ? t("games.trivia.player.done") : t("games.trivia.player.notNow")}
            </button>
          ) : null}
        </div>
      </div>
      {playing ? (
        <ChapterTrivia
          book={book}
          bookName={bookName}
          chapter={chapterNumber}
          level={playing}
          onFinish={(r) => void finish(r)}
          onExit={exitGame}
        />
      ) : null}
      <OutOfHeartsSheet hearts={hearts} open={noHearts} onClose={() => setNoHearts(false)} />
    </div>
  );
}
