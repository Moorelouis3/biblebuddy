"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LouisAvatar } from "@/components/LouisAvatar";
import { ACTION_TYPE } from "@/lib/actionTypes";
import { trackNavigationActionOnce } from "@/lib/navigationActionTracker";
import { triggerPoints } from "@/components/PointsPop";
import { getScrambledBook, type ScrambledChapterPack } from "@/lib/scrambledGameData";
import { supabase } from "@/lib/supabaseClient";
import { CHAPTER_BASED_TRIVIA_BOOK_CONFIG } from "@/lib/triviaCatalog";
import { dispatchLouisMoment } from "@/lib/louisMoments";
import { TASK_XP } from "@/lib/progressionRewards";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { bookName as bookNameIn } from "@/lib/i18n/bookNames";
import { trackFeatureEvent } from "@/lib/featureEvents";
import { useHearts } from "@/lib/hearts/useHearts";
import { heartSessionRef, clearHeartSessionRef } from "@/lib/hearts/sessionRef";
import OutOfHeartsSheet from "@/components/games/OutOfHeartsSheet";

/** What Louis says over the game: a line of the interface, or the word's own clue (English content). */
type LouisLine = { key: MessageKey; vars?: Record<string, string | number> } | { text: string };
const TAP_LINE: LouisLine = { key: "games.scrambled.tapLetters" };

type LetterTile = {
  id: string;
  value: string;
  locked?: boolean;
};

type ScrambledBuddyRound = {
  user_id: string;
  display_name: string;
  username: string | null;
  profile_image_url: string | null;
  score: number;
  total: number;
  completed_at: string | null;
};

function createTile(value: string, index: number, locked = false): LetterTile {
  return {
    id: `${value}-${index}-${Math.random().toString(36).slice(2, 8)}`,
    value,
    locked,
  };
}

function shuffleTiles(tiles: LetterTile[]) {
  const next = [...tiles];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}

function buildAnswerSlots(answer: string, revealedLetters: number) {
  const letters = answer.toUpperCase().split("");
  return letters.map((value, index) => (index < revealedLetters ? createTile(value, index, true) : null));
}

function buildBankTiles(answer: string, revealedLetters: number) {
  const letters = answer.toUpperCase().split("");
  return shuffleTiles(
    letters
      .map((value, index) => ({ value, index }))
      .filter(({ index }) => index >= revealedLetters)
      .map(({ value, index }) => createTile(value, index))
  );
}

function buildProgressPercent(currentIndex: number, total: number) {
  return Math.round(((currentIndex + 1) / total) * 100);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function ScrambledGamePlayer({
  bookName,
  bookSlug,
  chapter,
  onClose,
  onComplete,
  compact = false,
}: {
  bookName: string;
  bookSlug: string;
  chapter: ScrambledChapterPack;
  onClose?: () => void;
  onComplete?: () => void;
  compact?: boolean;
}) {
  const t = useT();
  // The book as shown; bookName itself stays English (progress labels and the answer API use it).
  const shownName = bookNameIn(bookName, t.language);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [bankLetters, setBankLetters] = useState<LetterTile[]>([]);
  const [answerSlots, setAnswerSlots] = useState<Array<LetterTile | null>>([]);
  const [revealedLetters, setRevealedLetters] = useState(0);
  const [completedSolveCount, setCompletedSolveCount] = useState(0);
  const [scoredSolveCount, setScoredSolveCount] = useState(0);
  const [earnedSolveCount, setEarnedSolveCount] = useState(0);
  const [status, setStatus] = useState<"idle" | "incorrect" | "correct">("idle");
  const [showResults, setShowResults] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [hintCount, setHintCount] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const hearts = useHearts("scrambled");
  const [noHearts, setNoHearts] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [louieLine, setLouieLine] = useState<LouisLine>(TAP_LINE);
  const [recentReveal, setRecentReveal] = useState<{ index: number; letter: string; key: number } | null>(null);
  const [pointNotice, setPointNotice] = useState<MessageKey | null>(null);
  const [buddyRounds, setBuddyRounds] = useState<ScrambledBuddyRound[]>([]);
  const [loadingBuddyRounds, setLoadingBuddyRounds] = useState(false);
  const [showBuddyRoundsModal, setShowBuddyRoundsModal] = useState(false);
  const trackedQuestionIdsRef = useRef<Set<string>>(new Set());
  const completionNotifiedRef = useRef(false);

  const question = chapter.questions[currentQuestionIndex];
  const isEmbedded = Boolean(onClose);
  const maxAnswerLength = useMemo(
    () => Math.max(...chapter.questions.map((entry) => entry.answer.length)),
    [chapter.questions],
  );
  const nextChapterPack = useMemo(() => {
    const bookPack = getScrambledBook(bookSlug);
    if (!bookPack) return null;
    return bookPack.chapters.find((entry) => entry.chapter === chapter.chapter + 1) ?? null;
  }, [bookSlug, chapter.chapter]);
  const showOwnerDashboardSkip = compact && userEmail?.toLowerCase() === "moorelouis3@gmail.com";

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, index) => ({
        id: index,
        left: `${8 + index * 5}%`,
        delay: `${index * 45}ms`,
        color: ["#7aa8ff", "#8fd9be", "#f4c56c", "#ffb9c8"][index % 4],
      })),
    []
  );

  useEffect(() => {
    setAnswerSlots(buildAnswerSlots(question.answer, 0));
    setBankLetters(buildBankTiles(question.answer, 0));
    setStatus("idle");
    setHintCount(0);
    setRevealedLetters(0);
    setLouieLine(TAP_LINE);
    setRecentReveal(null);
    setPointNotice(null);
  }, [question]);

  useEffect(() => {
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    // Reset the new XP counter each time a chapter run starts.
    setEarnedSolveCount(0);
  }, [bookSlug, chapter.chapter]);

  useEffect(() => {
    let mounted = true;

    void supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setUserId(data.user?.id ?? null);
      setUserEmail(data.user?.email ?? null);
      const meta: any = data.user?.user_metadata || {};
      const nextUsername =
        meta.firstName ||
        meta.first_name ||
        (data.user?.email ? data.user.email.split("@")[0] : null) ||
        null;
      setUsername(nextUsername);
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!userId) return;

    void trackNavigationActionOnce({
      userId,
      username,
      actionType: ACTION_TYPE.scrambled_chapter_opened,
      actionLabel: `${bookName} ${chapter.chapter}`,
      dedupeKey: `scrambled-chapter-view:${bookSlug}:${chapter.chapter}`,
    }).catch((error) => {
      console.error("[NAV] Failed to track Scrambled chapter view:", error);
    });
  }, [bookName, bookSlug, chapter.chapter, userId, username]);

  // Game hearts (Supporter project): opening a chapter's scramble is the
  // session and costs one heart. The sessionStorage ref keeps a refresh or
  // reconnect on the same chapter free; finishing the chapter clears it, so
  // the next chapter (or a fresh run) pays again. Inert while
  // hearts_enforcement is 'off' in game_config. Also the round event this
  // game never logged (hearts audit, Jan 1 2027).
  const heartsCharged = useRef(false);
  useEffect(() => {
    if (!userId || heartsCharged.current) return;
    heartsCharged.current = true;
    trackFeatureEvent("scrambled_started", userId, { book: bookSlug, chapter: chapter.chapter });
    void hearts.spend(heartSessionRef(`scrambled:${bookSlug}:${chapter.chapter}`)).then((gate) => {
      if (!gate.ok) setNoHearts(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, bookSlug, chapter.chapter]);

  useEffect(() => {
    let mounted = true;

    const loadBuddyRounds = async () => {
      if (!showResults) return;

      setLoadingBuddyRounds(true);

      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const accessToken = sessionData.session?.access_token;

        if (!accessToken) {
          if (mounted) {
            setBuddyRounds([]);
            setLoadingBuddyRounds(false);
          }
          return;
        }

        const response = await fetch(
          `/api/scrambled-round-buddies?book=${encodeURIComponent(bookSlug)}&chapter=${chapter.chapter}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        );

        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          if (mounted) {
            setBuddyRounds([]);
            setLoadingBuddyRounds(false);
          }
          return;
        }

        if (mounted) {
          setBuddyRounds((payload?.buddies as ScrambledBuddyRound[]) || []);
          setLoadingBuddyRounds(false);
        }
      } catch (error) {
        console.warn("[SCRAMBLED] Buddy rounds unavailable for this chapter.");
        if (mounted) {
          setBuddyRounds([]);
          setLoadingBuddyRounds(false);
        }
      }
    };

    void loadBuddyRounds();

    return () => {
      mounted = false;
    };
  }, [bookSlug, chapter.chapter, showResults]);

  useEffect(() => {
    if (!showResults || !userId) return;

    void trackNavigationActionOnce({
        userId,
        username,
        actionType: ACTION_TYPE.scrambled_chapter_completed,
        actionLabel: `${bookName} ${chapter.chapter} - ${scoredSolveCount}/${chapter.questions.length}`,
        dedupeKey: `scrambled-chapter-completed:${bookSlug}:${chapter.chapter}`,
      })
      .then((logged) => {
        if (logged) {
          triggerPoints(Math.round(earnedSolveCount * (TASK_XP.scrambledPerfect / Math.max(chapter.questions.length, 1))));
        }
      })
      .catch((error) => {
        console.error("[NAV] Failed to track Scrambled chapter completion:", error);
      });
  }, [showResults, userId, username, bookName, bookSlug, chapter.chapter, chapter.questions.length, scoredSolveCount, earnedSolveCount]);

  useEffect(() => {
    if (!showResults || completionNotifiedRef.current) return;
    completionNotifiedRef.current = true;
    onComplete?.();
  }, [showResults, onComplete]);

  useEffect(() => {
    if (!showResults) return;

    const triviaRouteSlug =
      CHAPTER_BASED_TRIVIA_BOOK_CONFIG.find((entry) => entry.key === bookSlug)?.routeSlug ?? bookSlug;
    const triviaHref = `/bible-trivia/${triviaRouteSlug}/${chapter.chapter}`;
    const nextHref = nextChapterPack
      ? `/bible-study-games/scrambled/${bookSlug}/${nextChapterPack.chapter}`
      : `/bible-study-games/scrambled/${bookSlug}/${chapter.chapter}`;

    dispatchLouisMoment({
        message:
          scoredSolveCount === chapter.questions.length
            ? t("games.scrambled.louisPerfect", { chapter: `${shownName} ${chapter.chapter}` })
            : t("games.scrambled.louisScore", { chapter: `${shownName} ${chapter.chapter}`, solved: scoredSolveCount, total: chapter.questions.length }),
      replies: [
        {
          id: `scrambled-trivia-${bookSlug}-${chapter.chapter}`,
          label: t("games.scrambled.replyTrivia"),
          href: triviaHref,
        },
        {
          id: `scrambled-next-${bookSlug}-${chapter.chapter}`,
          label: nextChapterPack ? t("games.scrambled.replyNext") : t("games.scrambled.replyAgain"),
          href: nextHref,
        },
        {
          id: `scrambled-memory-${bookSlug}-${chapter.chapter}`,
          label: t("games.scrambled.replyWhy"),
          message: t("games.scrambled.whyMessage", { chapter: `${shownName} ${chapter.chapter}` }),
        },
      ],
    });
    // Once, when the results show (in the language of that moment).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResults, scoredSolveCount, chapter.questions.length, chapter.chapter, bookName, bookSlug, nextChapterPack]);

  const visibleBuddyRounds = useMemo(() => buddyRounds.slice(0, 6), [buddyRounds]);

  const getBuddyInitials = (displayName: string) =>
    displayName
      .split(" ")
      .map((word) => word[0] || "")
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const moveToNext = () => {
    if (currentQuestionIndex === chapter.questions.length - 1) {
      // Chapter done: the heart session ends, and the completion is logged.
      clearHeartSessionRef(`scrambled:${bookSlug}:${chapter.chapter}`);
      trackFeatureEvent("scrambled_completed", userId, { book: bookSlug, chapter: chapter.chapter, solved: completedSolveCount });
      setShowResults(true);
      return;
    }

    setCurrentQuestionIndex((value) => value + 1);
  };

  const handleOwnerSkip = () => {
    setCompletedSolveCount(chapter.questions.length);
    setScoredSolveCount(chapter.questions.length);
    setEarnedSolveCount(0);
    setCurrentQuestionIndex(Math.max(0, chapter.questions.length - 1));
    setStatus("correct");
    setShowResults(true);
  };

  const markCorrect = (revealedCount = revealedLetters) => {
    const scoredWord = revealedCount < 2;
    setCompletedSolveCount((value) => value + 1);
    if (scoredWord) {
      setScoredSolveCount((value) => value + 1);
    }
    setStatus("correct");
    setCelebrateKey((value) => value + 1);
    setLouieLine({ key: "games.scrambled.right", vars: { answer: question.answer } });
    void trackSolvedWord(revealedCount);
  };

  const trackSolvedWord = async (revealedCount: number) => {
    if (trackedQuestionIdsRef.current.has(question.id)) {
      return;
    }

    let resolvedUserId = userId;
    let resolvedUsername = username;

    if (!resolvedUserId) {
      const { data } = await supabase.auth.getUser();
      resolvedUserId = data.user?.id ?? null;
      const meta: any = data.user?.user_metadata || {};
      resolvedUsername =
        resolvedUsername ||
        meta.firstName ||
        meta.first_name ||
        (data.user?.email ? data.user.email.split("@")[0] : null) ||
        null;

      if (resolvedUserId) {
        setUserId(resolvedUserId);
      }
      if (resolvedUsername) {
        setUsername(resolvedUsername);
      }
    }

    if (!resolvedUserId) {
      return;
    }

    trackedQuestionIdsRef.current.add(question.id);

    const response = await fetch("/api/scrambled-answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      keepalive: true,
      body: JSON.stringify({
        userId: resolvedUserId,
        username: resolvedUsername,
        bookName,
        bookSlug,
        chapter: chapter.chapter,
        questionId: question.id,
        answer: question.answer,
        reference: question.reference,
        hintCountUsed: hintCount,
        revealCountUsed: revealedCount,
      }),
    });

    if (!response.ok) {
      trackedQuestionIdsRef.current.delete(question.id);
      console.error("Failed to record scrambled answer", await response.text().catch(() => ""));
      return;
    }

    const payload = (await response.json().catch(() => ({}))) as { deduped?: boolean; awardedPoint?: boolean };
    if (payload.awardedPoint) {
      setEarnedSolveCount((current) => current + 1);
    }
  };

  const checkAnswer = (slots: Array<LetterTile | null>) => {
    if (slots.some((slot) => slot === null)) return;

    const guess = slots.map((slot) => slot?.value ?? "").join("").toLowerCase();
    if (guess === question.answer.toLowerCase()) {
      markCorrect(revealedLetters);
      return;
    }

    setStatus("incorrect");
    setLouieLine({ key: "games.scrambled.close" });
    window.setTimeout(() => {
      const restoredSlots = buildAnswerSlots(question.answer, revealedLetters);
      const restoredBank = buildBankTiles(question.answer, revealedLetters);
      setAnswerSlots(restoredSlots);
      setBankLetters(restoredBank);
      setStatus("idle");
      setLouieLine(hintCount > 0 ? { key: "games.scrambled.anotherHint" } : TAP_LINE);
    }, 700);
  };

  const resetAttempt = () => {
    setAnswerSlots(buildAnswerSlots(question.answer, revealedLetters));
    setBankLetters(buildBankTiles(question.answer, revealedLetters));
    setStatus("idle");
    setLouieLine(revealedLetters > 0 ? { key: "games.scrambled.keptLetters" } : { key: "games.scrambled.freshStart" });
  };

  const handleBankLetterClick = (tile: LetterTile) => {
    if (status === "correct") return;

    const nextIndex = answerSlots.findIndex((slot) => slot === null);
    if (nextIndex === -1) return;

    const nextBank = bankLetters.filter((entry) => entry.id !== tile.id);
    const nextSlots = [...answerSlots];
    nextSlots[nextIndex] = tile;
    setBankLetters(nextBank);
    setAnswerSlots(nextSlots);
    checkAnswer(nextSlots);
  };

  const handleAnswerLetterClick = (slotIndex: number) => {
    if (status === "correct") return;

    const slot = answerSlots[slotIndex];
    if (!slot || slot.locked) return;

    const nextSlots = [...answerSlots];
    nextSlots[slotIndex] = null;
    setAnswerSlots(nextSlots);
    setBankLetters((current) => shuffleTiles([...current, { ...slot, locked: false }]));
    setStatus("idle");
  };

  const revealNextLetter = () => {
    if (status === "correct") return;

    if (hintCount === 0) {
      setHintCount(1);
      setLouieLine({ text: question.clue });
      setPointNotice("games.scrambled.hintShown");
      return;
    }

    const answerLetters = question.answer.toUpperCase().split("");
    const nextRevealCount = Math.min(answerLetters.length, revealedLetters + 1);
    const nextSlots = buildAnswerSlots(question.answer, nextRevealCount);
    const nextBank = buildBankTiles(question.answer, nextRevealCount);
    const revealedLetter = answerLetters[nextRevealCount - 1];
    const revealedIndex = nextRevealCount - 1;

    setHintCount((value) => value + 1);
    setRevealedLetters(nextRevealCount);
    setAnswerSlots(nextSlots);
    setBankLetters(nextBank);
    setStatus("idle");
    setLouieLine({ text: question.clue });
    setPointNotice(nextRevealCount >= 2 ? "games.scrambled.twoRevealed" : "games.scrambled.oneRevealed");
    setRecentReveal((current) => ({
      index: revealedIndex,
      letter: revealedLetter,
      key: (current?.key ?? 0) + 1,
    }));

    window.setTimeout(() => {
      setRecentReveal((current) => (current?.index === revealedIndex ? null : current));
    }, 900);

    if (nextRevealCount === answerLetters.length) {
      markCorrect(nextRevealCount);
    }
  };

  const hintLabel =
    hintCount === 0
      ? t("games.scrambled.showHint")
      : revealedLetters < question.answer.length
        ? t("games.scrambled.revealNext")
        : t("games.scrambled.answerRevealed");

  const highlightedSourceLine = useMemo(() => {
    const pattern = new RegExp(`(${escapeRegExp(question.answer)})`, "ig");
    const parts = question.sourceLine.split(pattern);

    return parts.map((part, index) => {
      if (part.toLowerCase() === question.answer.toLowerCase()) {
        return (
          <span key={`${question.id}-line-${index}`} className="font-bold text-[var(--bb-accent,#2f7fe8)]">
            {part}
          </span>
        );
      }

      return <span key={`${question.id}-line-${index}`}>{part}</span>;
    });
  }, [question.answer, question.id, question.sourceLine]);

  const encouragement =
    scoredSolveCount === chapter.questions.length
      ? t("games.scrambled.encPerfect")
      : scoredSolveCount >= Math.max(4, chapter.questions.length - 1)
        ? t("games.scrambled.encStrong")
        : scoredSolveCount >= Math.ceil(chapter.questions.length / 2)
          ? t("games.scrambled.encSolid")
          : t("games.scrambled.encFirst");

  if (!progressLoaded) {
    return <div className={`${compact ? "bg-transparent" : "min-h-screen bg-[#f5f7fb]"} px-4 py-8 text-center text-sm text-gray-500`}>{t("games.scrambled.loading")}</div>;
  }

  if (showResults) {
    const triviaRouteSlug =
      CHAPTER_BASED_TRIVIA_BOOK_CONFIG.find((entry) => entry.key === bookSlug)?.routeSlug ?? bookSlug;

    if (onClose) {
      return (
        <div className={compact ? "bg-white px-0 py-2" : "bg-white px-4 py-6"}>
          <div className="relative mx-auto max-w-xl px-2 py-2 text-center">
            <button
              type="button"
              onClick={onClose}
              className={`${compact ? "hidden" : "absolute grid"} right-1 top-1 z-10 h-9 w-9 place-items-center rounded-full border border-gray-200 bg-white text-2xl font-light leading-none text-gray-700 shadow-sm transition hover:bg-gray-50 hover:text-gray-950 sm:right-3 sm:top-3`}
              aria-label={t("games.scrambled.closeResults")}
            >
              ×
            </button>

            <div className={`mx-auto grid place-items-center rounded-full border border-gray-200 bg-white shadow-lg shadow-gray-200/80 ${compact ? "h-20 w-20" : "h-24 w-24"}`}>
              <LouisAvatar mood="stareyes" size={compact ? 92 : 112} />
            </div>
            <p className={`${compact ? "mt-3" : "mt-4"} text-xs font-black uppercase tracking-[0.22em] text-gray-950`}>Bible Buddy</p>
            <p className={`${compact ? "mt-1" : "mt-1"} text-base font-black text-gray-950`}>{t("games.scrambled.finished")}</p>
            <h1 className={`mx-auto max-w-md font-black leading-tight text-[var(--bb-text-primary,#111827)] ${compact ? "mt-1 text-2xl" : "mt-8 text-3xl"}`}>
              {compact ? t("games.scrambled.resultsCompact", { chapter: `${shownName} ${chapter.chapter}` }) : t("games.scrambled.results", { chapter: `${shownName} ${chapter.chapter}` })}
            </h1>
            <p className={`${compact ? "mt-6" : "mt-8"} text-sm font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]`}>{t("games.scrambled.wordsCorrectTitle")}</p>
            <p className={`${compact ? "mt-2 text-5xl" : "mt-2 text-6xl"} font-black leading-none text-[var(--bb-text-primary,#111827)]`}>{scoredSolveCount}/{chapter.questions.length}</p>
            <p className="mx-auto mt-4 max-w-md text-base font-bold leading-7 text-[var(--bb-text-primary,#111827)]">{encouragement}</p>
            {earnedSolveCount > 0 ? (
              <p className="mt-5 text-base font-black leading-7 text-gray-950">
                {t("games.scrambled.earnedXp", { xp: Math.round(earnedSolveCount * (TASK_XP.scrambledPerfect / Math.max(chapter.questions.length, 1))) })}
              </p>
            ) : completedSolveCount > scoredSolveCount ? (
              <p className="mt-5 text-base font-bold leading-7 text-gray-950">
                {t("games.scrambled.hintsHelped")}
              </p>
            ) : (
              <p className="mt-5 text-base font-bold leading-7 text-gray-950">
                {t("games.scrambled.noNewXp")}
              </p>
            )}
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-[var(--bb-button)] px-6 py-3 text-sm font-black text-[var(--bb-button-text)] shadow-sm transition hover:brightness-95"
            >
              {t("games.scrambled.markCompleted")}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#f5f7fb] px-4 py-10">
        <div className="mx-auto max-w-xl overflow-hidden rounded-[32px] border border-[#d8e8dc] bg-gradient-to-br from-white via-[#f8fcf9] to-[#eef9f2] p-8 text-center shadow-xl shadow-[#d8e8dc]/40">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-[#d8e8dc] bg-white shadow-lg shadow-[#d8e8dc]/80">
            <LouisAvatar mood="stareyes" size={112} />
          </div>
          <p className="mt-4 text-xs font-black uppercase tracking-[0.22em] text-[#2f7a52]">Bible Buddy</p>
          <p className="mt-1 text-sm font-semibold text-[#2f7a52]">{t("games.scrambled.finishedChapter")}</p>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#4a9b6f]">{t("games.scrambled.chapterComplete")}</p>
          <h1 className="mt-3 text-3xl font-bold text-gray-950">{shownName} {chapter.chapter}</h1>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            {t("games.scrambled.allPrompts", { count: chapter.questions.length })}
          </p>

          <div className="mt-8 rounded-[24px] border border-[#d8e8dc] bg-white px-6 py-5 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#4a9b6f]">{t("games.scrambled.wordsCorrect")}</p>
            <p className="mt-2 text-5xl font-bold text-[#2f7a52]">{scoredSolveCount} / {chapter.questions.length}</p>
            <p className="mt-3 text-sm font-semibold leading-6 text-gray-700">{encouragement}</p>
            {earnedSolveCount > 0 ? (
              <p className="mt-3 rounded-2xl bg-[#eaf7ee] px-4 py-3 text-sm font-black text-[#2f7a52]">
                {t("games.scrambled.earnedXp", { xp: Math.round(earnedSolveCount * (TASK_XP.scrambledPerfect / Math.max(chapter.questions.length, 1))) })}
              </p>
            ) : completedSolveCount > scoredSolveCount ? (
              <p className="mt-3 rounded-2xl bg-[#f6fbf8] px-4 py-3 text-sm font-semibold leading-6 text-gray-600">
                {t("games.scrambled.hintsHelped")}
              </p>
            ) : (
              <p className="mt-3 rounded-2xl bg-[#f6fbf8] px-4 py-3 text-sm font-semibold leading-6 text-gray-600">
                {t("games.scrambled.noNewXp")}
              </p>
            )}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link
              href={`/bible-trivia/${triviaRouteSlug}/${chapter.chapter}`}
              className="rounded-2xl border border-[#d7e2f8] bg-white px-4 py-3 text-sm font-semibold text-[#35508a] transition hover:bg-[#fbfdff]"
            >
              {t("games.scrambled.takeTrivia")}
            </Link>
            <Link
              href={nextChapterPack ? `/bible-study-games/scrambled/${bookSlug}/${nextChapterPack.chapter}` : `/bible-study-games/scrambled/${bookSlug}/${chapter.chapter}`}
              className="rounded-2xl bg-[#4768af] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#35508a]"
            >
              {nextChapterPack ? t("games.scrambled.playNext") : t("games.scrambled.playChapterAgain")}
            </Link>
            <Link
              href={`/bible-study-games/scrambled/${bookSlug}`}
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50" style={{ color: "var(--bb-cv-ink, #374151)" }}
            >
              {t("games.scrambled.backToChapters")}
            </Link>
          </div>

          <div className="mt-8 rounded-[24px] border border-[#d8e4fb] bg-[#f6f9ff] px-5 py-5 text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5d7fc0]">{t("games.scrambled.chapterBuddies")}</p>
                <p className="mt-1 text-sm font-bold text-gray-900">
                  {buddyRounds.length === 0
                    ? t("games.scrambled.noBuddiesYet", { chapter: `${shownName} ${chapter.chapter}` })
                    : t.plural(buddyRounds.length, "games.scrambled.alsoFinished.one", "games.scrambled.alsoFinished.other", { chapter: `${shownName} ${chapter.chapter}` })}
                </p>
                <p className="mt-1 text-xs text-[#6580aa]">
                  {t("games.scrambled.seeWho")}
                </p>
              </div>
              {buddyRounds.length > visibleBuddyRounds.length ? (
                <button
                  type="button"
                  onClick={() => setShowBuddyRoundsModal(true)}
                  className="text-xs font-semibold text-[#4768af] hover:text-[#35508a] whitespace-nowrap"
                >
                  {t("games.scrambled.seeMore")}
                </button>
              ) : null}
            </div>

            <div className="mt-4">
              {loadingBuddyRounds ? (
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="h-9 w-9 rounded-full bg-[#dfe8f8] animate-pulse" />
                  <div className="h-9 w-9 rounded-full bg-[#dfe8f8] animate-pulse" />
                  <div className="h-9 w-9 rounded-full bg-[#dfe8f8] animate-pulse" />
                  <span className="ml-2">{t("games.scrambled.loadingBuddies")}</span>
                </div>
              ) : visibleBuddyRounds.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {visibleBuddyRounds.map((buddy) => (
                    <Link
                      key={buddy.user_id}
                      href={`/profile/${buddy.user_id}`}
                      className="group flex items-center gap-2 rounded-full border border-[#d8e4fb] bg-white pr-3 shadow-sm transition hover:bg-[#fbfdff]"
                    >
                      {buddy.profile_image_url ? (
                        <img
                          src={buddy.profile_image_url}
                          alt={buddy.display_name}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5c7fc1] text-xs font-bold text-white">
                          {getBuddyInitials(buddy.display_name)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="max-w-[100px] truncate text-xs font-semibold text-gray-800 group-hover:text-gray-900">
                          {buddy.display_name}
                        </p>
                        <p className="text-[11px] text-[#6b82ab]">
                          {buddy.score}/{buddy.total}
                        </p>
                      </div>
                    </Link>
                  ))}
                  {buddyRounds.length > visibleBuddyRounds.length ? (
                    <button
                      type="button"
                      onClick={() => setShowBuddyRoundsModal(true)}
                      className="h-9 rounded-full border border-[#d8e4fb] bg-white px-3 text-xs font-semibold text-gray-600 transition hover:bg-[#fbfdff]"
                    >
                      {t("games.scrambled.moreCount", { count: buddyRounds.length - visibleBuddyRounds.length })}
                    </button>
                  ) : null}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  {t("games.scrambled.onceBuddies")}
                </p>
              )}
            </div>
          </div>

        </div>
      </div>
    );
  }

  const pageClassName = compact
    ? "bg-transparent pb-0"
    : isEmbedded
      ? "h-[82vh] min-h-[620px] overflow-y-auto bg-[#f5f7fb] pb-14"
      : "min-h-screen bg-[#f5f7fb] pb-14";
  const contentClassName = compact
    ? "mx-auto flex max-w-3xl flex-col gap-4 px-0 py-0"
    : "mx-auto flex max-w-3xl flex-col gap-5 px-4 pt-6 sm:px-6";
  const introCardClassName = compact
    ? "px-0 py-0"
    : "rounded-[30px] border border-[#d8e4fb] bg-white px-5 py-5 shadow-sm";
  const avatarFrameClassName = compact
    ? ""
    : "rounded-full border border-[#d7e2f8] bg-[#f4f8ff] p-1 shadow-sm";
  const louieLineClassName = compact
    ? "mt-3"
    : "mt-3 rounded-[24px] border border-[#d8e4fb] bg-[#f6f9ff] px-4 py-3";
  const gameCardClassName = compact
    ? "px-0 py-0"
    : "rounded-[30px] border border-[#d8e4fb] bg-white px-5 py-5 shadow-sm";

  return (
    <>
      <div className={pageClassName}>
        <div className={contentClassName}>
          {showOwnerDashboardSkip ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleOwnerSkip}
                className="text-xs font-black uppercase tracking-[0.14em] text-[var(--bb-accent,#2f7fe8)] transition hover:brightness-75"
              >
                {t("games.scrambled.skip")}
              </button>
            </div>
          ) : null}
          {!compact ? (
          <div className="flex items-center justify-between gap-4">
            {onClose ? (
              <button type="button" onClick={onClose} className="text-sm font-semibold text-[#4768af] hover:text-[#35508a]">
                {t("games.scrambled.closeBack")}
              </button>
            ) : (
              <Link href={`/bible-study-games/scrambled/${bookSlug}`} className="text-sm font-semibold text-[#4768af] hover:text-[#35508a]">
                {t("games.scrambled.backToChapters")}
              </Link>
            )}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowHelp(true)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#cfdcf6] bg-white text-sm font-semibold text-[#4768af] shadow-sm transition hover:bg-[#f6f9ff]"
                aria-label={t("games.scrambled.howToAria")}
              >
                ?
              </button>
              {!onClose && (
                <Link href={`/bible/${bookSlug}/${chapter.chapter}`} className="text-sm font-semibold text-[#4768af] hover:text-[#35508a]">
                  {t("games.scrambled.readChapter")}
                </Link>
              )}
            </div>
          </div>
          ) : null}

          <div className={introCardClassName}>
            {compact ? (
              <p className="mx-auto max-w-lg text-center text-sm font-bold leading-6 text-[var(--bb-text-secondary,#5f6368)]">
                {t("games.scrambled.tapLetters")}
              </p>
            ) : (
              <div className="flex items-start gap-4">
                <div className={avatarFrameClassName}>
                  <LouisAvatar mood={status === "correct" ? "stareyes" : hintCount > 0 ? "think" : "bible"} size={58} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5d7fc0]">{t("games.scrambled.title")}</p>
                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">{shownName} {chapter.chapter}</h1>
                  <p className="mt-1 text-sm font-medium text-[#5d7fc0]">{question.reference}</p>
                  <div className={louieLineClassName}>
                    <p className="text-sm leading-7 text-[#35508a]">{"text" in louieLine ? louieLine.text : t(louieLine.key, louieLine.vars)}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className={gameCardClassName}>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--bb-text-secondary,#5f6368)]">
              <p className="font-semibold">{t("games.scrambled.wordOf", { number: currentQuestionIndex + 1, total: chapter.questions.length })}</p>
              <p>{t("games.scrambled.correctCount", { count: scoredSolveCount })}</p>
            </div>

            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--bb-accent-soft,#eaf5ff)]">
              <div
                className="h-full rounded-full bg-[var(--bb-accent,#2f7fe8)] transition-all duration-300"
                style={{ width: `${buildProgressPercent(currentQuestionIndex, chapter.questions.length)}%` }}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[var(--bb-text-primary,#111827)]">{t("games.scrambled.unscramble")}</h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {compact ? (
                  <>
                    <button
                      type="button"
                      onClick={resetAttempt}
                      disabled={status === "correct"}
                      className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-3 py-2 text-xs font-black text-[var(--bb-text-primary,#111827)] shadow-sm transition hover:bg-[var(--bb-surface-soft,#f8fbff)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {t("games.scrambled.reset")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBankLetters((current) => shuffleTiles(current))}
                      disabled={status === "correct" || bankLetters.length <= 1}
                      className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-3 py-2 text-xs font-black text-[var(--bb-text-primary,#111827)] shadow-sm transition hover:bg-[var(--bb-surface-soft,#f8fbff)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {t("games.scrambled.shuffle")}
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={revealNextLetter}
                  disabled={status === "correct"}
                  className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] px-4 py-2 text-sm font-black text-[var(--bb-accent,#2f7fe8)] shadow-sm transition hover:bg-[var(--bb-card,#ffffff)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {hintLabel}
                </button>
              </div>
            </div>

            {pointNotice ? (
              <p className="mt-3 text-sm font-medium text-[#c85252]">{t(pointNotice)}</p>
            ) : null}

            <div className="relative mt-4">
              {status === "correct" ? (
                <div key={celebrateKey} className="pointer-events-none absolute inset-x-0 -top-5 z-10 h-24 overflow-hidden">
                  {confettiPieces.map((piece) => (
                    <span
                      key={`${celebrateKey}-${piece.id}`}
                      className="absolute top-0 h-3 w-3 rounded-full animate-[confetti-fall_900ms_ease-out_forwards]"
                      style={{ left: piece.left, animationDelay: piece.delay, backgroundColor: piece.color }}
                    />
                  ))}
                </div>
              ) : null}

              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {Array.from({ length: maxAnswerLength }).map((_, index) => {
                  const tile = answerSlots[index] ?? null;
                  const isUnusedSlot = index >= answerSlots.length;

                  if (isUnusedSlot) {
                    return <div key={`${question.id}-slot-spacer-${index}`} aria-hidden="true" className="h-12 opacity-0" />;
                  }

                  return (
                    <div key={`${question.id}-slot-${index}`} className="relative">
                      {recentReveal?.index === index ? (
                        <span
                          key={`reveal-${recentReveal.key}`}
                          className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-full bg-[var(--bb-accent-soft,#eaf5ff)] px-2 py-0.5 text-xs font-bold text-[var(--bb-accent,#2f7fe8)] shadow-sm animate-[reveal-pop_850ms_ease-out_forwards]"
                        >
                          +{recentReveal.letter}
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => handleAnswerLetterClick(index)}
                        className={`flex h-12 w-full items-center justify-center rounded-2xl border text-lg font-bold uppercase transition ${
                          tile
                            ? tile.locked
                              ? recentReveal?.index === index
                                ? "border-[var(--bb-accent,#2f7fe8)] bg-[var(--bb-accent-soft,#eaf5ff)] text-[var(--bb-accent,#2f7fe8)] animate-[slot-pop_360ms_ease-out]"
                                : "border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-accent-soft,#eaf5ff)] text-[var(--bb-accent,#2f7fe8)]"
                              : "border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] text-[var(--bb-text-primary,#111827)] shadow-sm"
                            : "border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] text-[var(--bb-text-muted,#6b7280)]"
                        }`}
                      >
                        {tile?.value ?? ""}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {Array.from({ length: maxAnswerLength }).map((_, index) => {
                const tile = bankLetters[index] ?? null;

                if (!tile) {
                  return <div key={`${question.id}-bank-spacer-${index}`} aria-hidden="true" className="h-12 opacity-0" />;
                }

                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => handleBankLetterClick(tile)}
                    className="flex h-12 w-full items-center justify-center rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] text-lg font-bold uppercase text-[var(--bb-text-primary,#111827)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--bb-card,#ffffff)]"
                  >
                    {tile.value}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 text-sm leading-7">
              {status === "correct" ? (
                <div className="rounded-[24px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] px-4 py-4">
                  <p className="text-sm font-semibold text-[var(--bb-text-primary,#111827)]">{question.reference}</p>
                  <p className="mt-1 text-sm leading-7 text-[var(--bb-text-secondary,#5f6368)]">"{highlightedSourceLine}"</p>
                </div>
              ) : status === "incorrect" ? (
                <p className="font-semibold text-[#9a4d4d]">{t("games.scrambled.notQuite")}</p>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {!compact ? (
                <>
                  <button
                    type="button"
                    onClick={resetAttempt}
                    disabled={status === "correct"}
                    className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {t("games.scrambled.resetWord")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBankLetters((current) => shuffleTiles(current))}
                    disabled={status === "correct" || bankLetters.length <= 1}
                    className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {t("games.scrambled.shuffleLetters")}
                  </button>
                </>
              ) : null}
              {status === "correct" ? (
                <button
                  type="button"
                  onClick={moveToNext}
                  className="rounded-2xl bg-[var(--bb-button,#2f7fe8)] px-5 py-3 text-sm font-semibold text-[var(--bb-button-text,#ffffff)] transition hover:brightness-95"
                >
                  {currentQuestionIndex === chapter.questions.length - 1 ? t("games.scrambled.seeResults") : t("games.scrambled.nextWord")}
                </button>
              ) : null}
            </div>

          </div>
        </div>
      </div>

      {showHelp ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4" onClick={() => setShowHelp(false)}>
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <LouisAvatar mood="wave" size={44} />
              <div>
                <h2 className="text-xl font-bold text-gray-900">{t("games.scrambled.howTo")}</h2>
                <p className="text-sm text-gray-500">{t("games.scrambled.howToSub")}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-gray-700">{t("games.scrambled.how1")}</p>
            <p className="mt-2 text-sm leading-7 text-gray-700">{t("games.scrambled.how2")}</p>
            <p className="mt-2 text-sm leading-7 text-gray-700">{t("games.scrambled.how3")}</p>
            <p className="mt-2 text-sm leading-7 text-gray-700">{t("games.scrambled.how4")}</p>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="mt-5 rounded-xl bg-[#4768af] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#35508a]"
            >
              {t("games.scrambled.closeButton")}
            </button>
          </div>
        </div>
      ) : null}

      {showBuddyRoundsModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4" onClick={() => setShowBuddyRoundsModal(false)}>
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5d7fc0]">{t("games.scrambled.chapterBuddies")}</p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">{shownName} {chapter.chapter}</h2>
                <p className="mt-1 text-sm text-gray-500">
                  {t.plural(buddyRounds.length, "games.scrambled.roundFinished.one", "games.scrambled.roundFinished.other")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBuddyRoundsModal(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100"
              >
                ×
              </button>
            </div>

            <div className="mt-5 max-h-[55vh] overflow-y-auto">
              {buddyRounds.length === 0 ? (
                <p className="py-6 text-center text-sm text-gray-500">{t("games.scrambled.noRounds")}</p>
              ) : (
                <div className="divide-y divide-gray-100">
                  {buddyRounds.map((buddy) => (
                    <div key={buddy.user_id} className="flex items-center gap-3 py-3">
                      {buddy.profile_image_url ? (
                        <img src={buddy.profile_image_url} alt={buddy.display_name} className="h-10 w-10 rounded-full object-cover flex-shrink-0" />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5c7fc1] text-sm font-bold text-white flex-shrink-0">
                          {getBuddyInitials(buddy.display_name)}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-gray-900">{buddy.display_name}</p>
                        <p className="text-xs text-gray-500">
                          {t("games.scrambled.score", { score: buddy.score, total: buddy.total })}
                        </p>
                      </div>
                      <Link
                        href={`/profile/${buddy.user_id}`}
                        onClick={() => setShowBuddyRoundsModal(false)}
                        className="flex-shrink-0 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                      >
                        {t("games.scrambled.viewProfile")}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <style jsx global>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translateY(90px) scale(1.15);
            opacity: 0;
          }
        }

        @keyframes slot-pop {
          0% {
            transform: scale(0.82);
          }
          55% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes reveal-pop {
          0% {
            transform: translateX(-50%) translateY(10px) scale(0.8);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            transform: translateX(-50%) translateY(-26px) scale(1);
            opacity: 0;
          }
        }

        @keyframes share-progress {
          0% {
            transform: translateX(-65%);
          }
          50% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(65%);
          }
        }
      `}</style>
      <OutOfHeartsSheet
        hearts={hearts}
        open={noHearts}
        onClose={() => {
          setNoHearts(false);
          onClose?.();
        }}
      />
    </>
  );
}
