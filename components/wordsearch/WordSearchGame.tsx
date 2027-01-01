"use client";

/**
 * One book's word search: the grid, the word list under it, the details for
 * a found word, and the finish (2026-11-13).
 *
 * Game look since 2026-11-24 (Louis: "on the same level as the trivia and the
 * Bible matching game"): the book's own painted scene, the Match gold frame
 * and plaque, a 3-2-1 start, a clock, points for every word with a speed
 * bonus and a streak multiplier, three hints, and the Trivia ending (stars,
 * the score counting up, confetti). The rules are in lib/wordSearchScore.ts.
 *
 * Laid out for a phone held upright: the score bar on top, the grid as wide as
 * the screen allows, the words below where a thumb can reach them.
 *
 * The grid comes from (book, seed) and nothing else, so what is saved is the
 * seed and the words found. Completion is recorded once, on the first finish,
 * and "Play again" never touches it: it only swaps the seed and clears the
 * found words for the new grid. Points, the clock and stars belong to one
 * sitting; the best result is kept on the device as a personal record.
 */

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Countdown, FloatPoints, GameHud, GameResults, GameStage, GameTopBar } from "@/components/games/GameStage";
import { ACTION_TYPE } from "@/lib/actionTypes";
import { logActionToMasterActions } from "@/lib/actionRecorder";
import { fetchStaticJson, kjvStaticUrl } from "@/lib/chapterStaticData";
import { bookScene } from "@/lib/games/bookScene";
import { matchSound } from "@/lib/match/sound";
import { supabase } from "@/lib/supabaseClient";
import { useMemoryVerse } from "@/lib/useMemoryVerse";
import type { WordSearchBook, WordSearchWord } from "@/lib/wordSearchData";
import { generatePuzzle, newSeed, placementCells, type Cell } from "@/lib/wordSearchGame";
import { getWordSearchProgress, saveWordSearchProgress, type WordSearchProgress } from "@/lib/wordSearchProgress";
import { trackFeatureEvent } from "@/lib/featureEvents";
import { useHearts } from "@/lib/hearts/useHearts";
import OutOfHeartsSheet from "@/components/games/OutOfHeartsSheet";
import HeartMeter from "@/components/games/HeartMeter";
import {
  formatClock,
  HINT_COST,
  HINTS_PER_GRID,
  readBest,
  saveBest,
  scoreFind,
  starsFor,
  type WordSearchBest,
} from "@/lib/wordSearchScore";
import WordSearchGrid from "./WordSearchGrid";
import { bookName, formatReference } from "@/lib/i18n/bookNames";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { useT } from "@/lib/i18n/useT";

type LoadState = "loading" | "ready" | "failed";
type Phase = "intro" | "countdown" | "play" | "done";

const BOOKS_HREF = "/bible-study-games/word-search";

function readerHref(book: string, chapter: number) {
  return `/bible/${encodeURIComponent(book.toLowerCase())}/${chapter}`;
}

const CALLOUTS: Record<number, MessageKey> = { 3: "play.callout.amen", 5: "play.callout.hallelujah", 8: "play.callout.glory" };

export default function WordSearchGame({ book }: { book: WordSearchBook }) {
  const t = useT();
  // The book as shown; `book.book` stays the English name for links, logs and the scene.
  const shownBook = bookName(book.book, t.language);
  const [userId, setUserId] = useState<string | null>(null);
  const [state, setState] = useState<LoadState>("loading");
  const hearts = useHearts("word_search");
  const [noHearts, setNoHearts] = useState(false);
  const [progress, setProgress] = useState<WordSearchProgress | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const [openWord, setOpenWord] = useState<WordSearchWord | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [phase, setPhase] = useState<Phase>("intro");

  // This sitting: the clock, the points, the streak, the hints.
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(0);
  const [scoreBump, setScoreBump] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hint, setHint] = useState<{ cell: Cell; letters: string } | null>(null);
  const [newest, setNewest] = useState<string | null>(null);
  const [float, setFloat] = useState<{ id: number; text: string } | null>(null);
  const [callout, setCallout] = useState<{ id: number; text: string } | null>(null);
  const [foundThisSitting, setFoundThisSitting] = useState(0);
  const [result, setResult] = useState<{ stars: number; score: number; seconds: number; record: boolean; best: WordSearchBest | null } | null>(null);
  const lastFindAt = useRef(0);
  const streak = useRef(0);
  const secondsRef = useRef(0);

  const scene = useMemo(() => bookScene(book.book, 1), [book.book]);
  const letters = useMemo(() => book.words.map((word) => word.letters), [book]);
  const [best, setBest] = useState<WordSearchBest | null>(null);
  useEffect(() => {
    const id = window.setTimeout(() => setBest(readBest(book.slug)), 0);
    return () => window.clearTimeout(id);
  }, [book.slug]);

  // Open the book: resume the saved grid, or start one and save its seed at
  // once so that leaving after a minute still comes back to the same letters.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { data } = await supabase.auth.getUser();
      if (cancelled) return;
      const id = data.user?.id ?? null;
      setUserId(id);
      if (!id) {
        // Signed out: playable, just not saved.
        setProgress({ book: book.slug, seed: newSeed(), found: [], completed_at: null, completions: 0 });
        setState("ready");
        return;
      }
      try {
        const saved = await getWordSearchProgress(id, book.slug);
        if (cancelled) return;
        if (saved) {
          setProgress({ ...saved, found: saved.found.filter((word) => letters.includes(word)) });
        } else {
          const fresh: WordSearchProgress = { book: book.slug, seed: newSeed(), found: [], completed_at: null, completions: 0 };
          setProgress(fresh);
          void saveWordSearchProgress(id, fresh).then((ok) => {
            if (!ok && !cancelled) setSaveFailed(true);
          });
        }
        setState("ready");
      } catch {
        // A failed read is not "never played". Starting a new grid here would
        // overwrite the real one, so stop and offer another try.
        if (!cancelled) setState("failed");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [book, letters, attempt]);

  // The grid depends on the seed alone, so finding a word (which replaces
  // `progress`) must not rebuild it. Pulling the seed out first makes that
  // the only thing the memo watches.
  const seed = progress?.seed ?? null;
  const puzzle = useMemo(() => (seed === null ? null : generatePuzzle(book.slug, letters, seed)), [book.slug, letters, seed]);

  const found = useMemo(() => progress?.found ?? [], [progress]);
  const foundSet = useMemo(() => new Set(found), [found]);
  const allFound = Boolean(progress) && found.length >= letters.length;

  // The clock runs only while playing and while the page is on screen.
  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      secondsRef.current += 1;
      setSeconds(secondsRef.current);
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const persist = useCallback(
    (next: WordSearchProgress) => {
      setProgress(next);
      if (!userId) return;
      void saveWordSearchProgress(userId, next).then((ok) => setSaveFailed(!ok));
    },
    [userId],
  );

  function startSitting() {
    secondsRef.current = 0;
    setSeconds(0);
    setScore(0);
    setHintsUsed(0);
    setHint(null);
    setNewest(null);
    setFoundThisSitting(0);
    setResult(null);
    streak.current = 0;
    lastFindAt.current = 0;
    matchSound.unlock();
    // The round event this game never had (hearts audit, Jan 1 2027).
    trackFeatureEvent("word_search_started", userId, { book: book.slug, fresh: (progress?.found.length ?? 0) === 0 });
    setPhase("countdown");
  }

  /**
   * Game hearts: a FRESH grid is a session and costs one heart; continuing a
   * grid with words already found is the same session and stays free. The
   * seed is the charge ref, so a refresh or double tap never pays twice.
   * Inert while hearts_enforcement is 'off' in game_config.
   */
  async function startSittingGated() {
    if ((progress?.found.length ?? 0) === 0 && progress?.seed != null) {
      const gate = await hearts.spend(`ws:${book.slug}:${progress.seed}`);
      if (!gate.ok) {
        setNoHearts(true);
        return;
      }
    }
    startSitting();
  }

  const finishSitting = useCallback(
    (finalScore: number, wordsFound: number, hints: number) => {
      const secs = secondsRef.current;
      const stars = starsFor(secs, wordsFound, hints);
      const record = saveBest(book.slug, { score: finalScore, stars, seconds: secs });
      const nextBest = readBest(book.slug);
      setBest(nextBest);
      setResult({ stars, score: finalScore, seconds: secs, record, best: nextBest });
      window.setTimeout(() => setPhase("done"), 700);
    },
    [book.slug],
  );

  const handleFound = useCallback(
    (word: string) => {
      if (!progress || progress.found.includes(word)) return;
      const nextFound = [...progress.found, word];
      const finished = nextFound.length >= letters.length;
      const firstFinish = finished && !progress.completed_at;
      if (finished) {
        // Off the render path, so the compiler's memoization of this
        // callback is undisturbed (and the event is fire-and-forget anyway).
        window.setTimeout(() => trackFeatureEvent("word_search_completed", userId, { book: book.slug, firstFinish }), 0);
      }
      persist({
        ...progress,
        found: nextFound,
        completed_at: finished ? progress.completed_at ?? new Date().toISOString() : progress.completed_at,
        completions: finished ? progress.completions + 1 : progress.completions,
      });

      // Points: a speed bonus for a quick find, multiplied by the streak.
      const since = secondsRef.current - lastFindAt.current;
      lastFindAt.current = secondsRef.current;
      const scored = scoreFind(since, streak.current);
      streak.current = scored.streak;
      const nextScore = score + scored.points;
      setScore(nextScore);
      setScoreBump((n) => n + 1);
      setFloat({ id: Date.now(), text: `+${scored.points}${scored.multiplier > 1 ? ` ×${scored.multiplier}` : ""}` });
      const shout = CALLOUTS[scored.streak];
      if (shout) setCallout({ id: Date.now(), text: t(shout) });
      setNewest(word);
      if (hint?.letters === word) setHint(null);
      matchSound.crack();
      matchSound.match(Math.min(scored.streak, 6));
      if (scored.multiplier > 1) window.setTimeout(() => matchSound.power(), 120);
      const sitting = foundThisSitting + 1;
      setFoundThisSitting(sitting);

      if (finished) finishSitting(nextScore, sitting, hintsUsed);
      // Logged once per book, the first time it is finished. The points
      // engine scores this action once per book name, so a replay could not
      // score again even if it were logged - but there is no reason to log it.
      if (firstFinish && userId) {
        void logActionToMasterActions(userId, ACTION_TYPE.word_search_book_completed, book.book).catch(() => {});
      }
    },
    [progress, letters.length, persist, userId, book.book, book.slug, score, hint, foundThisSitting, hintsUsed, finishSitting, t],
  );

  const onMiss = useCallback(() => {
    streak.current = 0;
  }, []);

  function takeHint() {
    if (!puzzle || hintsUsed >= HINTS_PER_GRID || hint) return;
    const left = puzzle.placements.filter((placement) => !foundSet.has(placement.letters));
    if (!left.length) return;
    const pick = left[Math.floor(Math.random() * left.length)];
    setHint({ cell: placementCells(pick)[0], letters: pick.letters });
    setHintsUsed((n) => n + 1);
    setScore((value) => Math.max(0, value - HINT_COST));
    matchSound.power();
  }

  async function playAgain() {
    if (!progress) return;
    // A new grid is a new session: the fresh seed is charged before anything
    // is overwritten, so a blocked start leaves the finished grid in place.
    const seed = newSeed();
    const gate = await hearts.spend(`ws:${book.slug}:${seed}`);
    if (!gate.ok) {
      setNoHearts(true);
      return;
    }
    setOpenWord(null);
    persist({ ...progress, seed, found: [] });
    startSitting();
  }

  if (state === "loading" || (state === "ready" && (!progress || !puzzle))) {
    return (
      <GameStage scene={scene}>
        <style>{WS_CSS}</style>
        <GameTopBar title={shownBook} sub={t("play.wordSearch.title")} back={BOOKS_HREF} />
        <p className="bbws-note py-16 text-center">{t("play.wordSearch.loading", { book: shownBook })}</p>
      </GameStage>
    );
  }

  if (state === "failed" || !progress || !puzzle) {
    return (
      <GameStage scene={scene}>
        <GameTopBar title={shownBook} sub={t("play.wordSearch.title")} back={BOOKS_HREF} />
        <div className="bbg-col">
          <div className="bbg-parch text-center">
            <p className="bbg-serif text-lg font-bold">{t("play.wordSearch.loadFailed", { book: shownBook })}</p>
            <p className="mt-1 text-sm font-semibold">{t("play.wordSearch.stillSaved")}</p>
            <div className="mt-4 flex flex-col gap-2">
              <button type="button" onClick={() => { setState("loading"); setAttempt((value) => value + 1); }} className="bbg-btn bbg-btn-green">
                {t("common.tryAgain")}
              </button>
              <Link href={BOOKS_HREF} className="bbg-btn bbg-btn-cream">
                {t("play.wordSearch.chooseAnother")}
              </Link>
            </div>
          </div>
        </div>
      </GameStage>
    );
  }

  const hintsLeft = HINTS_PER_GRID - hintsUsed;
  const playing = phase === "play" || phase === "countdown";

  return (
    <GameStage scene={scene}>
      <style>{WS_CSS}</style>
      <GameTopBar title={shownBook} sub={t("play.wordSearch.title")} back={BOOKS_HREF} />

      <div className="bbg-col">
        {saveFailed ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700">
            {t("play.wordSearch.saveFailed")}
          </p>
        ) : null}

        {phase === "intro" ? (
          <div className="bbg-parch text-center">
            <p className="bbg-serif text-[13px] font-bold uppercase tracking-[0.16em]">{t("play.wordSearch.gameName")}</p>
            <h2 className="bbg-serif mt-1 text-[28px] font-black leading-tight">{shownBook}</h2>
            <p className="mt-2 text-[15px] font-semibold leading-6">
              {t("play.wordSearch.intro", { count: letters.length, book: shownBook })}
            </p>
            {/* The word lists (lib/wordSearchData.ts) are King James English until German lists exist. */}
            {t.language === "de" ? <p className="mt-2 text-[13px] font-semibold opacity-80">{t("play.wordSearch.wordsEnglishNote")}</p> : null}
            {best ? (
              <p className="bbws-best mt-3">
                {t("play.wordSearch.yourBest", { score: best.score.toLocaleString(t.locale), stars: "★".repeat(best.stars) })}
              </p>
            ) : null}
            <div className="mt-4 flex flex-col gap-2">
              {allFound ? (
                <>
                  <button type="button" onClick={() => void playAgain()} className="bbg-btn bbg-btn-green">
                    ▶ {t("play.wordSearch.playNewGrid")}
                  </button>
                  <p className="text-[13px] font-semibold">{t("play.wordSearch.allFoundNote")}</p>
                </>
              ) : (
                <button type="button" onClick={() => void startSittingGated()} className="bbg-btn bbg-btn-green">
                  ▶ {found.length ? t("play.wordSearch.continue", { found: found.length, total: letters.length }) : t("play.wordSearch.play")}
                </button>
              )}
              <Link href={BOOKS_HREF} className="bbg-btn bbg-btn-cream">
                {t("play.wordSearch.chooseAnother")}
              </Link>
            </div>
          </div>
        ) : null}

        {playing || phase === "done" ? (
          <div className="relative">
            <GameHud
              items={[
                { label: t("play.wordSearch.hud.found"), value: `${found.length}/${letters.length}` },
                { label: t("play.wordSearch.hud.time"), value: formatClock(seconds) },
                { label: t("play.wordSearch.hud.score"), value: score.toLocaleString(t.locale), bump: scoreBump },
              ]}
            />
            {float ? <FloatPoints key={float.id} id={float.id} text={float.text} /> : null}
          </div>
        ) : null}

        {phase !== "intro" ? (
          <WordSearchGrid
            key={`${book.slug}-${progress.seed}`}
            puzzle={puzzle}
            found={found}
            onFound={handleFound}
            onMiss={onMiss}
            disabled={allFound || phase !== "play"}
            hint={hint?.cell ?? null}
            newest={newest}
          />
        ) : null}

        {phase === "play" && !allFound ? (
          <div className="flex justify-center gap-2">
            <button type="button" onClick={takeHint} disabled={hintsLeft <= 0 || Boolean(hint)} className="bbg-btn bbg-btn-cream bbg-btn-small">
              {t("play.wordSearch.hint", { count: hintsLeft })}
            </button>
          </div>
        ) : null}

        {phase !== "intro" ? (
          <section aria-label={t("play.wordSearch.wordsAria")} className="bbws-words">
            <ul className="flex flex-wrap justify-center gap-2">
              {book.words.map((word) => {
                const isFound = foundSet.has(word.letters);
                return (
                  <li key={word.letters}>
                    {isFound ? (
                      <button type="button" onClick={() => setOpenWord(word)} className={`bbws-pill is-found${newest === word.letters ? " is-new" : ""}`}>
                        <span aria-hidden="true">✓</span>
                        <span className="line-through decoration-2">{word.label}</span>
                        <span aria-hidden="true">›</span>
                        <span className="sr-only">{t("play.wordSearch.foundSr")}</span>
                      </button>
                    ) : (
                      <div className="bbws-pill">{word.label}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="bbws-note mt-2 text-center">
              {phase === "play" && !allFound
                ? t("play.wordSearch.howTo")
                : t("play.wordSearch.tapFound")}
            </p>
            {allFound && phase === "play" ? (
              <div className="mt-3 flex flex-col gap-2">
                <button type="button" onClick={() => void playAgain()} className="bbg-btn bbg-btn-green">
                  {t("play.wordSearch.playNewGrid")}
                </button>
                <Link href={BOOKS_HREF} className="bbg-btn bbg-btn-cream">
                  {t("play.wordSearch.chooseAnother")}
                </Link>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>

      {phase === "countdown" ? <Countdown onDone={() => setPhase("play")} /> : null}
      {callout ? (
        <span key={callout.id} className="bbg-callout" aria-hidden="true">
          {callout.text}
        </span>
      ) : null}

      {phase === "done" && result ? (
        <div className="bbws-overlay" role="dialog" aria-modal="true" aria-label={t("play.wordSearch.completeAria", { book: shownBook })}>
          <div className="bbg-col">
            <GameResults
              heading={t("play.wordSearch.complete", { book: shownBook })}
              name={t("play.wordSearch.gameName")}
              stars={result.stars}
              score={result.score}
              lines={
                <>
                  <p>
                    {t("play.wordSearch.allWords", { count: letters.length, time: formatClock(result.seconds) })}
                    {hintsUsed ? ` · ${t.plural(hintsUsed, "play.wordSearch.hintsUsed.one", "play.wordSearch.hintsUsed.other")}` : ""}
                  </p>
                  {result.record ? (
                    <p className="bbws-record">{t("play.wordSearch.newBest")}</p>
                  ) : result.best ? (
                    <p className="text-[15px]">{t("play.wordSearch.bestPoints", { score: result.best.score.toLocaleString(t.locale) })}</p>
                  ) : null}
                </>
              }
            >
              <Link href={readerHref(book.book, 1)} className="bbg-btn bbg-btn-green">
                {t("play.wordSearch.readBook", { book: shownBook })}
              </Link>
              <button type="button" onClick={() => setPhase("play")} className="bbg-btn bbg-btn-cream">
                {t("play.wordSearch.seeWords")}
              </button>
              <button type="button" onClick={() => void playAgain()} className="bbg-btn bbg-btn-cream">
                {t("play.wordSearch.playNewGrid")}
              </button>
              <Link href={BOOKS_HREF} className="bbg-btn bbg-btn-cream">
                {t("play.wordSearch.chooseAnother")}
              </Link>
            </GameResults>
          </div>
        </div>
      ) : null}

      {openWord ? <WordDetails book={book} word={openWord} userId={userId} onClose={() => setOpenWord(null)} /> : null}
      {hearts.state?.enforced && !playing ? (
        <div className="pointer-events-none fixed bottom-20 left-0 right-0 z-[60] flex justify-center">
          <HeartMeter hearts={hearts} compact />
        </div>
      ) : null}
      <OutOfHeartsSheet hearts={hearts} open={noHearts} onClose={() => setNoHearts(false)} />
    </GameStage>
  );
}

const WS_CSS = `
.bbws-note { font-size:12px; font-weight:700; color:#fff3dc; text-shadow: 0 1px 2px rgba(0,0,0,.75); }
.bbws-best { display:inline-block; padding:4px 14px; border-radius:999px; background: rgba(138,90,18,.12); font-weight:800; font-size:14px; }
.bbws-record { font-weight:900; color:#1f6b3a !important; animation: bbg-pop-in .4s .9s both; }
.bbws-words { margin-top:2px; }
.bbws-pill { display:flex; align-items:center; gap:6px; min-height:40px; padding: 0 14px; border-radius:999px; font-family: Georgia, serif; font-weight:800; font-size:14px;
  color:#3b2412; background: linear-gradient(180deg,#fff6dd,#efd9a6); border:2px solid #b8893c; box-shadow: 0 2px 0 #7a5320; }
.bbws-pill.is-found { color:#fff8dc; background: linear-gradient(180deg,#3d9a5c,#1f6b3a); border-color:#14502a; box-shadow: 0 2px 0 #0e3a1e; cursor:pointer; }
.bbws-pill.is-new { animation: bbg-pop-in .4s cubic-bezier(.2,.9,.3,1.5); }
.bbws-overlay { position:fixed; inset:0; z-index:75; overflow-y:auto; padding: calc(24px + env(safe-area-inset-top)) 14px calc(24px + env(safe-area-inset-bottom));
  background: rgba(20,12,4,.55); backdrop-filter: blur(2px); }
`;

// ───────────────────────── word details ─────────────────────────

/**
 * The sheet a found word opens: what it has to do with this book, the verse
 * itself, a way into the reader, and "Add to Bible Memory".
 *
 * Portalled to <body> so no transformed ancestor can move a fixed panel off
 * screen.
 */
function WordDetails({
  book,
  word,
  userId,
  onClose,
}: {
  book: WordSearchBook;
  word: WordSearchWord;
  userId: string | null;
  onClose: () => void;
}) {
  const t = useT();
  const shownBook = bookName(book.book, t.language);
  // English keeps the list's own reference; German writes "1. Mose 1,1".
  const shownReference = t.language === "de" ? formatReference(book.book, word.chapter, word.verse, t.language) : word.reference;
  const requestKey = `${book.slug}|${word.chapter}|${word.verse}`;
  const [loaded, setLoaded] = useState<{ key: string; text: string | null } | null>(null);
  const verseText = loaded?.key === requestKey ? loaded.text : null;
  const verseState: "loading" | "ready" | "failed" = loaded?.key !== requestKey ? "loading" : loaded.text ? "ready" : "failed";

  useEffect(() => {
    let cancelled = false;
    void fetchStaticJson<Array<{ number: number; text: string }>>(kjvStaticUrl(book.book, word.chapter)).then((chapter) => {
      if (cancelled) return;
      const text = chapter?.find((row) => row.number === word.verse)?.text ?? null;
      setLoaded({ key: requestKey, text: text ? text.replace(/\s+/g, " ").trim() : null });
    });
    return () => {
      cancelled = true;
    };
  }, [book.book, word.chapter, word.verse, requestKey]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const memory = useMemoryVerse(
    userId,
    verseText ? { book: book.book, chapter: word.chapter, verse: word.verse, translation: "KJV", text: verseText, source: "word_search" } : null,
  );

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[9998] flex items-end justify-center bg-black/50 p-3 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("play.wordSearch.details.aria", { word: word.label, book: shownBook })}
        onClick={(event) => event.stopPropagation()}
        className="bbg-parch max-h-[85vh] w-full max-w-md overflow-y-auto"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="bbg-serif text-2xl font-black tracking-wide">{word.label}</h2>
          <button type="button" onClick={onClose} aria-label={t("play.wordSearch.details.close")} className="bbg-round" style={{ width: 40, height: 40, fontWeight: 900, color: "#3b2412" }}>
            ✕
          </button>
        </div>
        <p className="mt-2 text-base font-bold leading-6">{word.explanation}</p>

        <div className="mt-4 rounded-xl p-4" style={{ background: "rgba(138,90,18,.1)" }}>
          <p className="text-sm font-black">{shownReference} · KJV</p>
          {verseState === "loading" ? <p className="mt-2 text-sm font-semibold">{t("play.wordSearch.details.loading")}</p> : null}
          {verseState === "ready" ? <p className="bbg-serif mt-2 text-[16px] font-semibold leading-7">{verseText}</p> : null}
          {verseState === "failed" ? <p className="mt-2 text-sm font-semibold">{t("play.wordSearch.details.failed")}</p> : null}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <Link href={readerHref(book.book, word.chapter)} className="bbg-btn bbg-btn-green">
            {t("play.wordSearch.details.open", {
              reference: t.language === "de" ? formatReference(book.book, word.chapter, null, t.language) : `${book.book} ${word.chapter}`,
            })}
          </Link>
          {userId && verseText ? (
            <button type="button" onClick={() => void memory.toggle()} disabled={memory.busy} aria-pressed={memory.saved} className="bbg-btn bbg-btn-cream">
              {memory.failed ? t("play.wordSearch.details.retry") : memory.saved ? t("play.wordSearch.details.inMemory") : t("play.wordSearch.details.addMemory")}
            </button>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
