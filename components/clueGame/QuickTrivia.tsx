"use client";
/* The round is a game loop: its state lives in a ref (R) that tap handlers and
   the clock change, and a tick redraws it. The React Compiler rules below
   cannot tell those handlers from render and flag them; nothing impure runs
   while drawing (the frozen clock is read in the tick, not in render). */
/* eslint-disable react-hooks/purity, react-hooks/immutability */

/**
 * Bible Trivia, Quick Study style (Louis, 2026-12-19): the solo game, rebuilt
 * after Pflege auf Deutsch's Quick Study (study-buddy repo,
 * src/components/QuickStudy.jsx) - "basic but simple", with no hearts:
 * learning is unlimited.
 *
 * Every chapter of the Bible has an Easy and a Medium round of 10 questions
 * (Louis, same day: "under each chapter of the bible you should have one
 * round of questions there on easy mode / medium mode maybe 10 each"), on a
 * 60-second clock, in Pflege's look: a light card, white answers, a level bar
 * and big power-up cards with counts. No board map here; the map is kept for
 * Bible Match (in git at 46a909ce2, components/clueGame/QuickTrivia.tsx).
 *
 * Two tabs:
 *  - Bible: next up (the first chapter without an Easy star), and every book
 *    and chapter with its stars. Nothing is locked.
 *  - Study Guides ("for my study guides have quizzes also"): each published
 *    study from the Library, its days, and each day's chapter round - the
 *    same questions the day's "Today's Trivia" task plays.
 *
 * A finished chapter round counts exactly like chapter trivia elsewhere
 * (lib/clueGame/recordChapterTrivia.ts), so it marks a study day's trivia.
 *
 * Multiplayer rooms, challenges, Chapter Trivia and Weekly Bible Trivia keep
 * their own screens. The rules are lib/clueGame/quickStudy.ts.
 *
 * The cover: the app draws the reader's cover (art and motion) behind every
 * page (components/BibleCoverBackdrop.tsx). The cards sit on top of it; with
 * no cover on, Bible Buddy blue is behind them.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import Link from "next/link";
import type { BankItem, ClueSelection } from "@/lib/clueGame/engine";
import { bookItems, booksWithQuestions, chaptersWithQuestions, loadBook } from "@/lib/clueGame/bank";
import {
  CHAPTER_LEVELS, COMBO_BONUS_MS, COUNT_IN, COUNT_STEP_MS, DOUBLE_XP_ANSWERS, EMPTY_PROGRESS, FREEZE_MS, NEXT_AFTER_RIGHT_MS,
  NEXT_AFTER_WRONG_MS, POWER_UPS, POWER_UP_IDS, PROGRESS_KEY, ROUND_MS, TIME_BONUS_MS, addHeld, chapterAfter, chapterKey,
  chapterRound, bookRound, boardArt, boardOf, journeyLevel, levelsOnBoard, stonesFor, BOARD_COUNT, JOURNEY_LEVELS, cleanProgress, drawPowerUp, earnsPowerUp, earnsTime, isMilestone, levelFrom, nextChapter, powerUpArt, powerUpSmall,
  shuffledChoices, spendHeld, starsFor, usable, wrongToRemove, xpFor, type ChapterLevel, type Held, type PowerUpId, type QuickProgress,
} from "@/lib/clueGame/quickStudy";
import { catalogBook, recordChapterTrivia, recordTriviaStarted } from "@/lib/clueGame/recordChapterTrivia";
import { ALL_TRIVIA_ART, MILESTONE_ART, MOMENT_ART, XP_ART, pickPraise, type MomentArt } from "@/lib/clueGame/triviaArt";
import { clueSound, primeClueSound, quickSound, setMusicOn, setSoundOn, soundOn, startClueMusic } from "@/lib/clueGame/sound";
import { clueUserId, trackClue } from "@/lib/clueGame/track";
import { askForReviewAfter, countFinishedTriviaGame } from "@/lib/askForReview";
import { availability, fetchLibraryStudies, type LibraryStudy } from "@/lib/libraryCatalog";
import { supabase } from "@/lib/supabaseClient";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { levelLabel, refLabel, shownBankBook } from "./triviaText";
import ChallengeChoices from "./BuddyChallenge";
import { CLUE_CSS } from "./ClueParts";

type Phase = "home" | "count" | "play" | "end";
type Tab = "journey" | "bible" | "studies";
type Spot = { book: string; chapter: number };
/** What a round is: a chapter at a level, and the study day it came from, if any. */
type Source = Spot & { level: ChapterLevel; study?: string; journey?: number };
type Leaving = { idx: number[]; kind: PowerUpId };
type Question = {
  item: BankItem;
  order: number[];
  gone: number[];
  leaving: Leaving | null;
  picked: number | null;
  shake: number | null;
  state: "waiting" | "right" | "wrong";
  exit: string;
};
type Round = {
  src: Source;
  pool: BankItem[];
  pos: number;
  n: number;
  q: Question | null;
  msLeft: number;
  freezeUntil: number;
  last: number;
  lastTick: number;
  combo: number;
  bestCombo: number;
  right: number;
  answered: number;
  xp: number;
  doubleLeft: number;
  shield: boolean;
  answers: Array<{ id: string; correct: boolean }>;
  over: boolean;
  timer: number | null;
};
type Result = {
  src: Source;
  right: number;
  total: number;
  xp: number;
  stars: number;
  bestStars: number;
  bestCombo: number;
  fromLevel: number;
  toLevel: number;
  fromJourney: number;
  toJourney: number;
  newBest: boolean;
  answers: Array<{ id: string; correct: boolean }>;
  roundId: string;
};
type Pop = { id: number; kind: "xp" | "combo" | "time" | "lob" | "milestone" | "earned" | "power" | "level" | "shield"; text: string; art?: string | null };
/** Which moment owns the middle of the stage when several land at once. */
const CENTER_ORDER: Pop["kind"][] = ["milestone", "level", "earned", "power", "shield", "lob"];
type StudyDay = { day_number: number; day_title: string | null; bible_reading_book: string | null; bible_reading_chapter: number | null };

const EXITS = ["fall", "shrink", "left", "spin", "up", "tip"];
const LOB_COUNT = 8;
const SPOT_KEY = "bb:quick-trivia:spot";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
const newRoundId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const initials = (name: string) => (name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2) || "?").toUpperCase();
const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const BOOK_ALIAS: Record<string, string> = { psalm: "psalms", songofsongs: "song-of-solomon", canticles: "song-of-solomon" };

/* ---------- small parts ---------- */

function Photo({ src, name, size }: { src: string | null; name: string; size: number }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="qt-photo" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {src && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" onError={() => setBroken(true)} />
      ) : (
        initials(name)
      )}
    </span>
  );
}

function SoundButton() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(soundOn()), 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <button
      type="button"
      className="qt-icon"
      aria-label={on ? "Sound off" : "Sound on"}
      onClick={() => {
        const next = !on;
        setOn(next);
        setSoundOn(next);
        setMusicOn(next);
      }}
    >
      {on ? "🔊" : "🔇"}
    </button>
  );
}

function LevelBar({ xp }: { xp: number }) {
  const t = useT();
  const lv = levelFrom(xp);
  return (
    <div className="qt-levelrow">
      <div className="qt-levelhead">
        <span>{t("games.quick.levelN", { level: lv.level })}</span>
        <span className="qt-levelxp">
          {lv.into} / {lv.size} XP
        </span>
      </div>
      <div className="qt-xpbar" role="progressbar" aria-valuemin={0} aria-valuemax={lv.size} aria-valuenow={lv.into}>
        <span style={{ width: `${Math.min(100, (lv.into / lv.size) * 100)}%` }} />
      </div>
    </div>
  );
}

/** One power-up card: its picture (or emoji until the art lands), its name, how many you hold. */
function PowerCard({ id, count, onUse, wobble, size = "big" }: { id: PowerUpId; count: number; onUse?: () => void; wobble?: boolean; size?: "big" | "small" }) {
  const t = useT();
  // The sticker carries its own title, so with art in the name is only read out, not printed.
  const art = size === "small" ? powerUpSmall(id) : powerUpArt(id);
  const name = t(`games.quick.pu.${id}` as MessageKey);
  const body = (
    <>
      <span className="qt-pcart" aria-hidden="true">
        {art ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={art} alt="" />
        ) : (
          POWER_UPS[id].icon
        )}
      </span>
      {art ? null : <span className="qt-pcname">{name}</span>}
      <span className={`qt-pccount ${count ? "" : "is-zero"}`}>{count}</span>
    </>
  );
  const cls = `qt-pc qt-pc-${size} ${art ? "has-art" : ""} ${count ? "is-held" : "is-empty"} ${wobble ? "qt-wobble" : ""}`;
  if (!onUse) return <div className={cls} title={`${name}: ${t(`games.quick.puText.${id}` as MessageKey)}`}>{body}</div>;
  return (
    <button type="button" className={cls} disabled={!count} aria-label={`${name}, ${count}: ${t(`games.quick.puText.${id}` as MessageKey)}`} onClick={onUse}>
      {body}
    </button>
  );
}

function Stars({ n, small }: { n: number; small?: boolean }) {
  return (
    <span className={`qt-stars-inline ${small ? "is-small" : ""}`} aria-label={`${n}/3`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < n ? "is-on" : ""}>
          ★
        </span>
      ))}
    </span>
  );
}

/** The Easy and Medium buttons for one chapter, with your best stars on each. */
function LevelButtons({ spot, stars, onPlay, loading, small }: { spot: Spot; stars: Record<string, number>; onPlay: (level: ChapterLevel) => void; loading: boolean; small?: boolean }) {
  const t = useT();
  return (
    <div className={`qt-levelbtns ${small ? "is-small" : ""}`}>
      {CHAPTER_LEVELS.map((lv) => (
        <button key={lv} type="button" className={`qt-lvbtn is-${lv}`} disabled={loading} onClick={() => onPlay(lv)}>
          <span className="qt-lvname">{small ? levelLabel(t, lv) : `▶ ${levelLabel(t, lv)}`}</span>
          <Stars n={stars[chapterKey(spot.book, spot.chapter, lv)] || 0} small />
        </button>
      ))}
    </div>
  );
}

/* ---------- the game ---------- */

/**
 * The journey board (Louis, 2026-12-19): 66 levels, one per book, 6 stones a
 * board, 11 boards, Genesis at the bottom of board 1. XP moves you on. Until a
 * board's painting is in (docs/trivia-art/BOARDS.md) it is drawn as a desert.
 */
function JourneyBoard({
  books, xp, shown, board, setBoard, me, loading, error, onPlay,
}: {
  books: Array<{ id: string }>;
  xp: number;
  shown: number;
  board: number | null;
  setBoard: (b: number | null) => void;
  me: { name: string; avatar: string | null };
  loading: boolean;
  error: string | null;
  onPlay: (level: number) => void;
}) {
  const t = useT();
  const here = shown;
  const b = board ?? boardOf(here);
  const stones = stonesFor(b);
  const art = boardArt(b);
  const levels = levelsOnBoard(b);
  const pts = stones.map(([x, y]) => `${x},${y}`).join(" ");
  const book = (l: number) => shownBankBook(t, books[l - 1]?.id ?? "");
  const lv = levelFrom(xp);
  const atEnd = journeyLevel(xp) >= JOURNEY_LEVELS;
  return (
    <section className="qt-journey">
      <div className="qt-boardhead">
        <button type="button" className="qt-boardnav" aria-label={t("games.quick.boardPrev")} disabled={b <= 1} onClick={() => setBoard(b - 1)}>
          ‹
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="qt-label">{t("games.quick.boardN", { board: b, total: BOARD_COUNT })}</p>
          <p className="qt-boardbooks">
            {book(levels[0])} – {book(levels[levels.length - 1])}
          </p>
        </div>
        <button type="button" className="qt-boardnav" aria-label={t("games.quick.boardNext")} disabled={b >= BOARD_COUNT} onClick={() => setBoard(b + 1)}>
          ›
        </button>
      </div>
      <div className="qt-boardwrap">
        <div key={b} className={`qt-board qt-board-in ${art ? "has-art" : ""}`} style={art ? { backgroundImage: `url(${art})` } : undefined}>
          {art ? null : (
            <>
              <div className="qt-desert" aria-hidden="true">
                <span className="qt-sun" />
                <span className="qt-dune d1" />
                <span className="qt-dune d2" />
                <span className="qt-dune d3" />
                <span className="qt-prop" style={{ left: "10%", top: "66%" }}>🌴</span>
                <span className="qt-prop" style={{ left: "84%", top: "52%" }}>⛺</span>
                <span className="qt-prop" style={{ left: "8%", top: "36%" }}>🐪</span>
                <span className="qt-prop" style={{ left: "86%", top: "22%" }}>🌴</span>
                <span className="qt-prop small" style={{ left: "14%", top: "12%" }}>🐑</span>
                <span className="qt-prop small" style={{ left: "88%", top: "84%" }}>🏺</span>
              </div>
              <svg className="qt-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline points={`50,100 ${pts} 55,0`} />
              </svg>
            </>
          )}
          {levels.map((L, k) => {
            const [x, y] = stones[k];
            const done = L < here;
            const isHere = L === here;
            const open = done || isHere;
            return (
              <div key={L} className="qt-stop" style={{ left: `${x}%`, top: `${y}%` }}>
                {isHere ? (
                  <button type="button" className="qt-token" disabled={loading} aria-label={t("games.quick.playLevel", { level: L, book: book(L) })} onClick={() => onPlay(L)}>
                    <span className="qt-ring" />
                    <span className="qt-ring qt-ring2" />
                    <span className="qt-arrow" aria-hidden="true">
                      ▼
                    </span>
                    <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={56} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className={`qt-dot ${done ? "is-done" : "is-locked"} ${L === here - 1 ? "qt-check-pop" : ""}`}
                    disabled={!open || loading}
                    aria-label={open ? t("games.quick.playLevel", { level: L, book: book(L) }) : t("games.quick.locked", { level: L, book: book(L) })}
                    onClick={() => onPlay(L)}
                  >
                    {done ? "✓" : L}
                  </button>
                )}
                <span className={`qt-stopname ${isHere ? "is-here" : ""}`}>{book(L)}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="qt-boardfoot">
        <button type="button" className="qt-play" disabled={loading} onClick={() => onPlay(here)}>
          {loading ? t("games.quick.loading") : `▶ ${t("games.quick.playBook", { book: book(here) })}`}
        </button>
        {error ? <p className="qt-error">{error}</p> : null}
        <div className="qt-journeybar">
          <div className="qt-levelhead">
            <span>{t("games.quick.journeyLevel", { level: here, book: book(here) })}</span>
            <span className="qt-levelxp">{atEnd ? "🏆" : `${lv.into} / ${lv.size} XP`}</span>
          </div>
          <div className="qt-xpbar">
            <div className="qt-xpfill" style={{ width: atEnd ? "100%" : `${Math.round((lv.into / lv.size) * 100)}%` }} />
          </div>
          <p className="qt-small mt-2">{atEnd ? t("games.quick.journeyDone") : t("games.quick.journeyNext", { book: book(here + 1) })}</p>
        </div>
      </div>
    </section>
  );
}

export default function QuickTrivia({ preset, onMultiplayer }: { preset?: ClueSelection | null; onMultiplayer: () => void }) {
  const t = useT();
  const books = useMemo(() => booksWithQuestions().map((b) => ({ ...b, chapters: chaptersWithQuestions(b.id) })), []);
  const [phase, setPhase] = useState<Phase>("home");
  const [tab, setTab] = useState<Tab>("journey");
  const [boardView, setBoardView] = useState<number | null>(null);
  const [shownJourney, setShownJourney] = useState<number | null>(null);
  const [progress, setProgress] = useState<QuickProgress>(EMPTY_PROGRESS);
  const progressRef = useRef(progress);
  const [picked, setPicked] = useState<Spot | null>(null);
  const [browse, setBrowse] = useState<string | null>(null);
  const [me, setMe] = useState<{ name: string; avatar: string | null }>({ name: "", avatar: null });
  const [how, setHow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [challenge, setChallenge] = useState(false);
  const [pops, setPops] = useState<Pop[]>([]);
  const [wobble, setWobble] = useState<PowerUpId | null>(null);
  const [stone, setStone] = useState(false);
  const [lob, setLob] = useState(0);
  const [frozen, setFrozen] = useState(false);
  const [studies, setStudies] = useState<LibraryStudy[] | null>(null);
  const [studyError, setStudyError] = useState(false);
  const [study, setStudy] = useState<LibraryStudy | null>(null);
  const [days, setDays] = useState<StudyDay[] | null>(null);
  const R = useRef<Round | null>(null);
  const [, force] = useReducer((x: number) => x + 1, 0);
  const popId = useRef(0);
  const lastPraise = useRef<string | null>(null);

  const next = nextChapter(books, progress.stars);
  const spot = picked ?? next;
  const bookOf = (id: string) => books.find((b) => b.id === id);
  const chapterName = (s: Spot) => `${shownBankBook(t, s.book)} ${s.chapter}`;
  const bankBookFor = (name: string | null) => {
    if (!name) return null;
    const n = norm(name);
    return BOOK_ALIAS[n] ?? books.find((b) => norm(b.name) === n || norm(b.id) === n)?.id ?? null;
  };

  // Saved progress, the chapter you picked, and your photo.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const p = cleanProgress(readJson(PROGRESS_KEY, EMPTY_PROGRESS));
      progressRef.current = p;
      setProgress(p);
      const ch = preset && Array.isArray(preset.chapters) ? preset.chapters[0] : null;
      const fromPreset = preset && ch && chaptersWithQuestions(preset.book).includes(ch) ? { book: preset.book, chapter: ch } : null;
      const saved = readJson<Spot | null>(SPOT_KEY, null);
      const spotOk = (s: Spot | null) => !!s && typeof s.book === "string" && chaptersWithQuestions(s.book).includes(Number(s.chapter));
      const start = fromPreset ?? (spotOk(saved) ? saved : null);
      if (start) {
        setPicked(start);
        setBrowse(start.book);
      }
      setLob(Math.floor(Math.random() * LOB_COUNT));
    }, 0);
    void (async () => {
      const uid = await clueUserId();
      if (!uid) return;
      const { data } = await supabase.from("profile_stats").select("display_name, profile_image_url").eq("user_id", uid).maybeSingle();
      setMe({ name: (data?.display_name as string) || "", avatar: (data?.profile_image_url as string) || null });
    })();
    return () => window.clearTimeout(id);
  }, [preset]);

  useEffect(() => primeClueSound(), []);

  // The pop-up pictures, loaded before they are needed.
  useEffect(() => {
    for (const src of [...ALL_TRIVIA_ART, ...POWER_UP_IDS.map(powerUpArt).filter((x): x is string => !!x)]) {
      const img = new Image();
      img.src = src;
    }
  }, []);

  // The study guides, the first time their tab opens.
  useEffect(() => {
    if (tab !== "studies" || studies) return;
    let live = true;
    fetchLibraryStudies()
      .then((list) => live && setStudies(list.filter((s) => !availability(s).comingSoon)))
      .catch(() => live && setStudyError(true));
    return () => {
      live = false;
    };
  }, [tab, studies]);

  const openStudy = async (s: LibraryStudy) => {
    setStudy(s);
    setDays(null);
    const { data } = await supabase
      .from("devotional_days")
      .select("day_number, day_title, bible_reading_book, bible_reading_chapter")
      .eq("devotional_id", s.id)
      .order("day_number", { ascending: true });
    setDays((data as StudyDay[] | null) ?? []);
  };

  // Full screen while playing: the app's menu and top bar step aside.
  const full = phase !== "home";
  useLayoutEffect(() => {
    if (!full) return;
    document.documentElement.classList.add("bb-game-screen");
    return () => document.documentElement.classList.remove("bb-game-screen");
  }, [full]);
  useEffect(() => (full ? startClueMusic() : undefined), [full]);

  const saveProgress = useCallback((p: QuickProgress) => {
    progressRef.current = p;
    setProgress(p);
    writeJson(PROGRESS_KEY, p);
  }, []);
  const setHeld = useCallback((held: Held) => saveProgress({ ...progressRef.current, powerUps: held }), [saveProgress]);

  const choose = (s: Spot | null) => {
    setPicked(s);
    writeJson(SPOT_KEY, s);
    if (s) setBrowse(s.book);
  };

  const pop = useCallback((kind: Pop["kind"], text: string, ms = 900, art?: string | null) => {
    const id = (popId.current += 1);
    setPops((list) => [...list.filter((p) => p.kind !== kind), { id, kind, text, art }]);
    window.setTimeout(() => setPops((list) => list.filter((p) => p.id !== id)), ms);
  }, []);

  /* ----- the round ----- */

  /** End of the round: by the clock, by the last question, or (quit) by the X. */
  const finish = useCallback(
    (quit = false) => {
      const r = R.current;
      if (!r || r.over) return;
      r.over = true;
      if (r.timer) window.clearTimeout(r.timer);
      quickSound.timeUp();
      // A book round runs on the clock, so it is scored on what was answered; a chapter round on its 10.
      const book = !!r.src.journey;
      const total = book ? r.answered : r.pool.length;
      const stars = starsFor(r.right, total);
      const key = chapterKey(r.src.book, r.src.chapter, r.src.level);
      const prev = progressRef.current;
      const bestStars = book ? stars : Math.max(prev.stars[key] || 0, stars);
      const nextP: QuickProgress = {
        ...prev,
        xp: prev.xp + r.xp,
        best: Math.max(prev.best, r.right),
        rounds: prev.rounds + 1,
        seen: [...prev.seen.filter((id) => !r.answers.some((a) => a.id === id)), ...r.answers.map((a) => a.id)].slice(-300),
        stars: bestStars && !book ? { ...prev.stars, [key]: bestStars } : prev.stars,
      };
      saveProgress(nextP);
      const res: Result = {
        src: r.src,
        right: r.right,
        total,
        xp: r.xp,
        stars,
        bestStars,
        bestCombo: r.bestCombo,
        fromLevel: levelFrom(prev.xp).level,
        toLevel: levelFrom(nextP.xp).level,
        fromJourney: journeyLevel(prev.xp),
        toJourney: journeyLevel(nextP.xp),
        newBest: prev.rounds > 0 && r.right > prev.best,
        answers: r.answers,
        roundId: newRoundId(),
      };
      setResult(res);
      setChallenge(false);
      setFrozen(false);
      setPhase("end");
      for (let i = 0; i < stars; i += 1) window.setTimeout(() => quickSound.star(i), 700 + i * 380);
      if (res.toLevel > res.fromLevel) window.setTimeout(() => quickSound.levelUp(), 1900);
      if (book) setShownJourney(res.fromJourney);
      trackClue("clue_game_finished", {
        mode: book ? "journey" : "quick",
        decks: [book ? r.src.book : `${r.src.book}:${r.src.chapter}`],
        score: r.xp,
        won: r.right,
        cards: r.answered,
        stars,
        combo: r.bestCombo,
        level: r.src.level,
      });
      // Counted like chapter trivia anywhere else, unless they walked away from it.
      const cat = catalogBook(r.src.book);
      if (!book && !quit && cat && r.answers.length) {
        void recordChapterTrivia({ bookName: cat.title, bookKey: cat.key, chapter: r.src.chapter, right: r.right, total, answers: r.answers }).catch(() => null);
      }
      askForReviewAfter("trivia_chapter_completed", countFinishedTriviaGame());
    },
    [saveProgress],
  );

  const nextQuestion = useCallback(() => {
    const r = R.current;
    if (!r || r.over) return;
    r.timer = null;
    if (r.msLeft <= 0 || r.pos >= r.pool.length) return finish();
    r.n += 1;
    const item = r.pool[r.pos];
    r.pos += 1;
    r.q = {
      item,
      order: shuffledChoices(Math.random),
      gone: [],
      leaving: null,
      picked: null,
      shake: null,
      state: "waiting",
      exit: EXITS[Math.floor(Math.random() * EXITS.length)],
    };
    r.last = performance.now();
    force();
  }, [finish]);

  const startRound = async (src: Source) => {
    if (loading) return;
    setError(null);
    setLoading(true);
    await loadBook(src.book).catch(() => null);
    setLoading(false);
    const pool = src.journey
      ? bookRound(bookItems(src.book), progressRef.current.seen, Math.random)
      : chapterRound(bookItems(src.book), src.chapter, src.level, progressRef.current.seen, Math.random);
    if (!pool.length) {
      setError(t("games.quick.noQuestions"));
      return;
    }
    R.current = {
      src, pool, pos: 0, n: 0, q: null, msLeft: ROUND_MS, freezeUntil: 0, last: performance.now(), lastTick: 0,
      combo: 0, bestCombo: 0, right: 0, answered: 0, xp: 0, doubleLeft: 0, shield: false, answers: [], over: false, timer: null,
    };
    setPops([]);
    setFrozen(false);
    setCount(0);
    setPhase("count");
    trackClue("clue_game_started", { mode: src.journey ? "journey" : "quick", decks: [src.journey ? src.book : `${src.book}:${src.chapter}`], cards: pool.length, level: src.level });
    recordTriviaStarted();
  };

  // The count-in: 3, 2, 1, GO!
  useEffect(() => {
    if (phase !== "count") return;
    if (count >= COUNT_IN.length) {
      const id = window.setTimeout(() => {
        setPhase("play");
        nextQuestion();
      }, 0);
      return () => window.clearTimeout(id);
    }
    if (count === COUNT_IN.length - 1) quickSound.go();
    else quickSound.count();
    const id = window.setTimeout(() => setCount((c) => c + 1), count === COUNT_IN.length - 1 ? 450 : COUNT_STEP_MS);
    return () => window.clearTimeout(id);
  }, [phase, count, nextQuestion]);

  // The clock: runs only while a question waits for an answer.
  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      const r = R.current;
      if (!r || r.over) return;
      const now = performance.now();
      const dt = Math.min(250, now - r.last);
      r.last = now;
      const isFrozen = now < r.freezeUntil;
      setFrozen(isFrozen);
      if (r.q?.state !== "waiting") return;
      if (isFrozen) {
        force();
        return;
      }
      r.msLeft -= dt;
      const sec = Math.ceil(r.msLeft / 1000);
      if (sec <= 5 && sec > 0 && sec !== r.lastTick) {
        r.lastTick = sec;
        quickSound.tick();
      }
      if (r.msLeft <= 0) {
        r.msLeft = 0;
        finish();
      }
      force();
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, finish]);

  useEffect(
    () => () => {
      const r = R.current;
      if (r?.timer) window.clearTimeout(r.timer);
    },
    [],
  );

  const pick = (d: number) => {
    const r = R.current;
    const q = r?.q;
    if (!r || !q || r.over || q.state !== "waiting" || q.gone.includes(d) || q.leaving?.idx.includes(d)) return;
    const right = q.order[d] === q.item.answer;

    if (!right && r.shield) {
      // Grace: the mistake is forgiven, that answer goes, try again.
      r.shield = false;
      q.shake = d;
      clueSound.wrong();
      pop("shield", t("games.quick.forgiven"), 1100);
      force();
      window.setTimeout(() => {
        q.gone = [...q.gone, d];
        q.shake = null;
        force();
      }, 450);
      return;
    }

    q.picked = d;
    r.answered += 1;
    r.answers.push({ id: q.item.id, correct: right });
    if (right) {
      const before = levelFrom(progressRef.current.xp + r.xp).level;
      r.combo += 1;
      r.bestCombo = Math.max(r.bestCombo, r.combo);
      r.right += 1;
      const doubled = r.doubleLeft > 0;
      if (doubled) r.doubleLeft -= 1;
      const gain = xpFor(r.combo, q.item.level, doubled);
      r.xp += gain;
      q.state = "right";
      quickSound.combo(r.combo);
      pop("xp", `+${gain} XP`, 900, XP_ART[gain]);
      if (r.combo >= 3) pop("combo", `🔥 ${r.combo}× ${t("games.quick.combo")}`, 1000);
      if (earnsTime(r.combo)) {
        r.msLeft += COMBO_BONUS_MS;
        pop("time", "+3s");
      }
      let wait = NEXT_AFTER_RIGHT_MS;
      if (earnsPowerUp(r.right)) {
        const { held, got } = addHeld(progressRef.current.powerUps, drawPowerUp(Math.random()));
        if (got) {
          setHeld(held);
          window.setTimeout(() => quickSound.earned(), 250);
          pop("earned", `${POWER_UPS[got].icon} ${t(`games.quick.pu.${got}` as MessageKey)}`, 1500, powerUpArt(got));
          wait += 500;
        }
      }
      if (isMilestone(r.combo)) {
        window.setTimeout(() => quickSound.milestone(), 200);
        pop("milestone", t("games.quick.inARow", { count: r.combo }), 1600, MILESTONE_ART[r.combo]);
        wait = Math.max(wait, 1500);
      } else if (r.combo % 2 === 0) {
        // Praise: a sticker once the art is in (louder as the streak grows, never the same twice running), else a word.
        const praise = pickPraise(r.combo, lastPraise.current, Math.random);
        lastPraise.current = praise?.phrase ?? null;
        setLob((n) => (n + 1) % LOB_COUNT);
        pop("lob", "", praise ? 1300 : 900, praise?.src);
        // A sticker gets its moment before the next question slides in under it (the clock is stopped meanwhile).
        if (praise) wait = Math.max(wait, 1150);
      }
      const after = levelFrom(progressRef.current.xp + r.xp).level;
      if (after > before) {
        window.setTimeout(() => quickSound.levelUp(), 300);
        pop("level", t("games.quick.levelUp", { level: after }), 1600, MOMENT_ART.level_up);
        wait = Math.max(wait, 1500);
      }
      trackClue("clue_game_card", { mode: "quick", card: q.item.id, outcome: "won", points: gain });
      r.timer = window.setTimeout(nextQuestion, wait);
    } else {
      r.combo = 0;
      q.state = "wrong";
      quickSound.wrong();
      trackClue("clue_game_card", { mode: "quick", card: q.item.id, outcome: "wrong", points: 0 });
      r.timer = window.setTimeout(nextQuestion, NEXT_AFTER_WRONG_MS);
    }
    force();
  };

  const skipWait = () => {
    const r = R.current;
    if (!r || r.over || !r.timer || r.q?.state !== "wrong") return;
    window.clearTimeout(r.timer);
    nextQuestion();
  };

  const firePowerUp = (id: PowerUpId) => {
    const r = R.current;
    const q = r?.q;
    if (!(progress.powerUps[id] || 0)) return;
    const correct = q ? q.order.indexOf(q.item.answer) : -1;
    const out = q ? [...q.gone, ...(q.leaving?.idx || [])] : [];
    const wrongLeft = q ? [0, 1, 2, 3].filter((d) => d !== correct && !out.includes(d)).length : 0;
    const ok =
      phase === "play" &&
      !!r &&
      !!q &&
      !r.over &&
      usable(id, { waiting: q.state === "waiting", wrongLeft, frozen: performance.now() < r.freezeUntil, doubled: r.doubleLeft > 0, shielded: r.shield });
    if (!ok || !r || !q) {
      setWobble(id);
      window.setTimeout(() => setWobble(null), 450);
      return;
    }
    setHeld(spendHeld(progressRef.current.powerUps, id));
    quickSound.power(id);
    pop("power", `${POWER_UPS[id].icon} ${t(`games.quick.pu.${id}` as MessageKey)}`, 1100, powerUpArt(id));
    const p = POWER_UPS[id];
    if (p.removes) {
      const idx = wrongToRemove([0, 1, 2, 3], correct, out, p.removes, Math.random);
      q.leaving = { idx, kind: id };
      if (id === "sling") {
        setStone(true);
        window.setTimeout(() => setStone(false), 700);
      }
      window.setTimeout(() => {
        q.gone = [...q.gone, ...idx];
        if (q.leaving?.kind === id) q.leaving = null;
        force();
      }, 1000);
    } else if (id === "sun_still") {
      r.freezeUntil = performance.now() + FREEZE_MS;
      setFrozen(true);
    } else if (id === "sundial") {
      r.msLeft += TIME_BONUS_MS;
      pop("time", "+10s");
    } else if (id === "double_portion") r.doubleLeft = DOUBLE_XP_ANSWERS;
    else if (id === "grace") r.shield = true;
    force();
  };

  const quit = () => {
    const r = R.current;
    if ((phase === "play" || phase === "count") && r && !r.over) {
      if (r.answered > 0) finish(true);
      else {
        r.over = true;
        if (r.timer) window.clearTimeout(r.timer);
        setPhase("home");
      }
      return;
    }
    setPhase("home");
  };

  // Back on the board after a round that moved you on: your photo hops a stone at a time.
  const journeyNow = journeyLevel(progress.xp);
  useEffect(() => {
    if (phase !== "home" || tab !== "journey" || shownJourney === null) return;
    if (shownJourney >= journeyNow) {
      const id = window.setTimeout(() => setShownJourney(null), 0);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      quickSound.hop(shownJourney % 6);
      setBoardView(null);
      setShownJourney(shownJourney + 1);
    }, 900);
    return () => window.clearTimeout(id);
  }, [phase, tab, shownJourney, journeyNow]);

  /* ----- drawing ----- */

  const css = <style>{QT_CSS}</style>;
  const r = R.current;
  const held = progress.powerUps;

  if (phase === "home") {
    const shownBook = bookOf(browse ?? spot.book) ?? books[0];
    return (
      <div className="qt-root qt-home">
        {css}
        <div className="qt-sky" aria-hidden="true" />
        <div className="qt-top">
          <Link href="/bible-study-games" className="qt-icon" aria-label={t("games.quick.back")}>
            ←
          </Link>
          <SoundButton />
        </div>
        <h1 className="qt-title">{t("games.trivia.title")}</h1>
        <div className="qt-tabs qt-maintabs" role="tablist">
          {(["journey", "bible", "studies"] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "is-on" : ""} onClick={() => setTab(k)}>
              {k === "journey" ? `🗺️ ${t("games.quick.tabJourney")}` : k === "bible" ? `📖 ${t("games.quick.tabBible")}` : `📚 ${t("games.quick.tabStudies")}`}
            </button>
          ))}
        </div>

        {tab === "journey" ? (
          <JourneyBoard
            books={books}
            xp={progress.xp}
            shown={Math.min(shownJourney ?? journeyLevel(progress.xp), journeyLevel(progress.xp))}
            board={boardView}
            setBoard={setBoardView}
            me={me}
            loading={loading}
            error={error}
            onPlay={(level) => {
              const b = books[level - 1];
              if (b) void startRound({ book: b.id, chapter: 0, level: "beginner", journey: level });
            }}
          />
        ) : tab === "bible" ? (
          <>
            <section className="qt-card qt-hero">
              <div className="qt-herohead">
                <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={56} />
                <div className="min-w-0 flex-1">
                  <p className="qt-label">{picked ? t("games.quick.chapter") : t("games.quick.nextUp")}</p>
                  <p className="qt-book">{chapterName(spot)}</p>
                  <p className="qt-small">{t("games.quick.roundNote")}</p>
                </div>
              </div>
              <LevelButtons spot={spot} stars={progress.stars} loading={loading} onPlay={(level) => void startRound({ ...spot, level })} />
              {picked ? (
                <button type="button" className="qt-link" onClick={() => choose(null)}>
                  {t("games.quick.backToNext", { chapter: chapterName(next) })}
                </button>
              ) : null}
              {error ? <p className="qt-error">{error}</p> : null}
              <LevelBar xp={progress.xp} />
            </section>

            <section className="qt-card">
              <p className="qt-label">{t("games.quick.chapters")}</p>
              <select className="qt-select" value={shownBook.id} aria-label={t("games.quick.chapters")} onChange={(e) => setBrowse(e.target.value)}>
                {books.map((b) => (
                  <option key={b.id} value={b.id}>
                    {shownBankBook(t, b.id)}
                  </option>
                ))}
              </select>
              <div className="qt-chapters">
                {shownBook.chapters.map((c) => {
                  const e = progress.stars[chapterKey(shownBook.id, c, "beginner")] || 0;
                  const m = progress.stars[chapterKey(shownBook.id, c, "medium")] || 0;
                  const on = spot.book === shownBook.id && spot.chapter === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      className={`${on ? "is-on" : ""} ${e ? "is-done" : ""}`}
                      aria-pressed={on}
                      aria-label={`${shownBankBook(t, shownBook.id)} ${c}: ${levelLabel(t, "beginner")} ${e}/3, ${levelLabel(t, "medium")} ${m}/3`}
                      onClick={() => choose({ book: shownBook.id, chapter: c })}
                    >
                      <span className="qt-chnum">{c}</span>
                      <span className="qt-chdots" aria-hidden="true">
                        <i className={e ? "is-e" : ""} />
                        <i className={m ? "is-m" : ""} />
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="qt-small mt-3">
                <span className="qt-key is-e" /> {levelLabel(t, "beginner")} &nbsp; <span className="qt-key is-m" /> {levelLabel(t, "medium")}
              </p>
            </section>
          </>
        ) : (
          <section className="qt-card">
            {!study ? (
              <>
                <p className="qt-label">{t("games.quick.tabStudies")}</p>
                <p className="qt-small mt-1">{t("games.quick.studiesNote")}</p>
                {studyError ? (
                  <p className="qt-error mt-4">{t("games.quick.studiesError")}</p>
                ) : !studies ? (
                  <p className="qt-small mt-4">{t("games.quick.loading")}</p>
                ) : !studies.length ? (
                  <p className="qt-small mt-4">{t("games.quick.studiesEmpty")}</p>
                ) : (
                  <div className="qt-studylist">
                    {studies.map((s) => (
                      <button key={s.id} type="button" className="qt-study" onClick={() => void openStudy(s)}>
                        {s.cover_image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={s.cover_image} alt="" />
                        ) : (
                          <span className="qt-studyicon">📖</span>
                        )}
                        <span className="min-w-0 flex-1 text-left">
                          <span className="qt-studytitle">{s.title}</span>
                          <span className="qt-small block">{t("games.quick.daysN", { count: s.total_days })}</span>
                        </span>
                        <span aria-hidden="true">›</span>
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <button type="button" className="qt-link qt-backlink" onClick={() => setStudy(null)}>
                  ← {t("games.quick.allStudies")}
                </button>
                <p className="qt-book mt-2">{study.title}</p>
                {!days ? (
                  <p className="qt-small mt-4">{t("games.quick.loading")}</p>
                ) : (
                  <div className="qt-daylist">
                    {days.map((d) => {
                      const book = bankBookFor(d.bible_reading_book);
                      const ch = Number(d.bible_reading_chapter);
                      const ok = !!book && chaptersWithQuestions(book).includes(ch);
                      return (
                        <div key={d.day_number} className="qt-day">
                          <div className="min-w-0">
                            <p className="qt-label">{t("games.quick.dayN", { n: d.day_number })}</p>
                            <p className="qt-daytitle">{d.day_title || ""}</p>
                            <p className="qt-small">{ok ? chapterName({ book: book!, chapter: ch }) : t("games.quick.noDayQuiz")}</p>
                          </div>
                          {ok ? (
                            <LevelButtons
                              small
                              spot={{ book: book!, chapter: ch }}
                              stars={progress.stars}
                              loading={loading}
                              onPlay={(level) => void startRound({ book: book!, chapter: ch, level, study: `${study.title} · ${t("games.quick.dayN", { n: d.day_number })}` })}
                            />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                )}
                {error ? <p className="qt-error mt-3">{error}</p> : null}
              </>
            )}
          </section>
        )}

        <section className="qt-card">
          <p className="qt-label">{t("games.quick.powerUps")}</p>
          <div className="qt-pcgrid">
            {POWER_UP_IDS.map((id) => (
              <PowerCard key={id} id={id} count={held[id] || 0} size="small" />
            ))}
          </div>
          <p className="qt-small mt-3">{t("games.quick.earnNote")}</p>
        </section>

        <div className="qt-row">
          <button type="button" className="qt-btn" onClick={onMultiplayer}>
            👥 {t("games.trivia.multiplayer")}
          </button>
          <button type="button" className="qt-btn" aria-expanded={how} onClick={() => setHow((h) => !h)}>
            ❓ {t("games.quick.howItWorks")}
          </button>
        </div>
        {how ? (
          <section className="qt-card qt-how">
            {(["how1", "how2", "how3", "how4", "how5"] as const).map((k, i) => (
              <p key={k}>
                <span aria-hidden="true">{["⏱️", "🔥", "🎁", "📖", "♾️"][i]}</span> {t(`games.quick.${k}` as MessageKey)}
              </p>
            ))}
          </section>
        ) : null}
      </div>
    );
  }

  if (phase === "end" && result) {
    const cards = result.answers.slice(0, 10);
    const won = cards.filter((c) => c.correct).length;
    const journey = result.src.journey;
    const after = result.stars > 0 && !result.src.study && !journey ? chapterAfter(books, result.src.book, result.src.chapter) : null;
    const reached = journey && result.toJourney > result.fromJourney ? books[result.toJourney - 1] : null;
    const replay = (level: ChapterLevel) => void startRound({ ...result.src, level });
    return (
      <div className="qt-root qt-full qt-scroll">
        {css}
        <div className="qt-endwrap">
          {(() => {
            // The round's big moment: a sticker once its art is in, the words otherwise.
            const title = result.right === result.total && result.total > 0 ? t("games.quick.perfect") : t("games.quick.roundDone");
            const moved = !!journey && result.toJourney > result.fromJourney;
            const key: MomentArt | null =
              moved && result.toJourney >= JOURNEY_LEVELS ? "journey_done"
              : moved && boardOf(result.toJourney) > boardOf(result.fromJourney) ? "board_done"
              : moved ? "new_book"
              : result.right === result.total && result.total > 0 ? "perfect"
              : result.newBest ? "new_best"
              : result.toLevel > result.fromLevel ? "level_up"
              : !journey && result.stars > 0 ? "chapter_done"
              : null;
            const art = key ? MOMENT_ART[key] : null;
            return art ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={art} alt={title} className="qt-endsticker" />
            ) : (
              <p className="qt-timeup">{title}</p>
            );
          })()}
          <div className="qt-stars" aria-label={t("games.quick.stars", { count: result.stars })}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={`qt-star ${i === 1 ? "is-mid" : ""} ${i < result.stars ? "is-on" : ""}`} style={{ animationDelay: `${0.7 + i * 0.38}s` }}>
                ★
              </span>
            ))}
          </div>
          <section className="qt-card qt-endcard">
            <p className="qt-label">
              {result.src.study ? `${result.src.study} · ` : ""}
              {journey ? t("games.quick.journeyLevel", { level: journey, book: shownBankBook(t, result.src.book) }) : `${chapterName(result.src)} · ${levelLabel(t, result.src.level)}`}
            </p>
            <p className="qt-bigright mt-2">
              {result.right}
              <span className="qt-bigof">/{result.total}</span>
            </p>
            <p className="qt-small">{t("games.quick.rightOf", { right: result.right, total: result.total })}</p>
            {result.bestStars > result.stars ? (
              <p className="qt-small mt-1">
                {t("games.quick.yourBest")} <Stars n={result.bestStars} small />
              </p>
            ) : null}
            <div className="qt-endstats">
              <span>⭐ +{result.xp} XP</span>
              <span>🔥 {t("games.quick.bestCombo", { count: result.bestCombo })}</span>
            </div>
            {reached ? (
              <p className="qt-newbest">{t("games.quick.reached", { book: shownBankBook(t, reached.id) })}</p>
            ) : result.toLevel > result.fromLevel ? (
              <p className="qt-newbest">{t("games.quick.levelUp", { level: result.toLevel })}</p>
            ) : null}
            <div className="mt-5">
              <LevelBar xp={progress.xp} />
            </div>
          </section>
          {journey ? (
            <button
              type="button"
              className="qt-cta qt-gold"
              onClick={() => {
                setTab("journey");
                setBoardView(null);
                setPhase("home");
              }}
            >
              🗺️ {t("games.quick.toBoard")} ▸
            </button>
          ) : after ? (
            <button
              type="button"
              className="qt-cta qt-gold"
              disabled={loading}
              onClick={() => {
                choose(after);
                void startRound({ ...after, level: "beginner" });
              }}
            >
              {t("games.quick.nextChapter", { chapter: chapterName(after) })} ▸
            </button>
          ) : (
            <button type="button" className="qt-cta qt-gold" disabled={loading} onClick={() => replay(result.src.level)}>
              {t("games.quick.playAgain")} ▸
            </button>
          )}
          <div className="qt-row">
            {after ? (
              <button type="button" className="qt-btn" disabled={loading} onClick={() => replay(result.src.level)}>
                ↻ {t("games.quick.playAgain")}
              </button>
            ) : null}
            {journey ? (
              <button type="button" className="qt-btn" disabled={loading} onClick={() => replay("beginner")}>
                ↻ {t("games.quick.playAgain")}
              </button>
            ) : result.src.level === "beginner" ? (
              <button type="button" className="qt-btn" disabled={loading} onClick={() => replay("medium")}>
                ▶ {levelLabel(t, "medium")}
              </button>
            ) : null}
          </div>
          {cards.length >= 5 && !journey ? (
            challenge ? (
              <div className="bb-clue-panel bb-clue-parchment qt-challenge">
                <style>{CLUE_CSS}</style>
                <ChallengeChoices
                  key={result.roundId}
                  body={{
                    roundId: result.roundId,
                    selection: { book: result.src.book, level: result.src.level, chapters: [result.src.chapter] },
                    cardIds: cards.map((c) => c.id),
                    score: Math.max(0, won - (cards.length - won)),
                    won,
                  }}
                />
              </div>
            ) : (
              <button type="button" className="qt-btn" onClick={() => setChallenge(true)}>
                ⚔️ {t("games.quick.challenge")}
              </button>
            )
          ) : null}
          <button type="button" className="qt-link qt-link-light" onClick={() => setPhase("home")}>
            {t("games.quick.done")}
          </button>
        </div>
      </div>
    );
  }

  // The count-in and the round, on one light card like Pflege's.
  const q = r?.q;
  const ms = r?.msLeft ?? ROUND_MS;
  const secs = Math.max(0, Math.ceil(ms / 1000));
  const correct = q ? q.order.indexOf(q.item.answer) : -1;
  const short = q ? q.order.every((i) => q.item.choices[i].length <= 18) : true;
  return (
    <div className={`qt-root qt-full ${q?.state === "right" ? "qt-flash-good" : q?.state === "wrong" ? "qt-flash-bad" : ""}`}>
      {css}
      <div className="qt-arcade">
        <div className="qt-hud">
          <button type="button" className="qt-x" aria-label={t("games.quick.endRound")} onClick={quit}>
            ✕
          </button>
          <span className="qt-qcount">
            {r?.src.journey ? `${shownBankBook(t, r.src.book)} · ${r.n}` : `${Math.min(r?.pos ?? 0, r?.pool.length ?? 0)}/${r?.pool.length ?? 10}`}
          </span>
          <span className="flex-1" />
          {r?.shield ? <span className="qt-badge is-grace">🕊️</span> : null}
          {r && r.doubleLeft > 0 ? <span className="qt-badge is-gold">✨ 2× {r.doubleLeft}</span> : null}
          <span className={`qt-badge qt-combo ${r && r.combo >= 5 ? "is-hot" : ""}`} key={`c${r?.combo ?? 0}`}>
            ⚡ {r?.combo ?? 0}
          </span>
          <span className="qt-xp">{progress.xp + (r?.xp ?? 0)} XP</span>
        </div>
        <div className={`qt-clockrow ${secs <= 10 && !frozen ? "is-low" : ""} ${frozen ? "is-frozen" : ""}`}>
          <span className="qt-clockicon" aria-hidden="true">
            {frozen ? "☀️" : "⏱"}
          </span>
          <div className="qt-clock">
            <span className="qt-clockfill" style={{ width: `${Math.min(100, (ms / ROUND_MS) * 100)}%` }} />
          </div>
          <span className="qt-clocknum">{clock(ms)}</span>
        </div>

        <div className="qt-stage">
          {phase === "count" || !q ? (
            <div className="qt-countwrap">
              {r ? (
                <p className="qt-ref">
                  {r.src.journey ? shownBankBook(t, r.src.book) : `${chapterName(r.src)} · ${levelLabel(t, r.src.level)}`}
                </p>
              ) : null}
              {count < COUNT_IN.length ? (
                <span key={count} className={`qt-count ${count === COUNT_IN.length - 1 ? "is-go" : ""}`}>
                  {count === COUNT_IN.length - 1 ? t("games.quick.go") : COUNT_IN[count]}
                </span>
              ) : null}
            </div>
          ) : (
            <>
              <p className="qt-ref">
                {/* a book round names each question's own chapter */}
                {r!.src.journey ? `${chapterName({ book: r!.src.book, chapter: q!.item.chapter })} · ${levelLabel(t, q!.item.level)}` : `${chapterName(r!.src)} · ${levelLabel(t, r!.src.level)}`}
              </p>
              <p key={`q${r?.n}`} className="qt-qtext qt-rein">
                {q.item.question}
              </p>
              <div className={`qt-answers ${short ? "is-grid" : ""}`}>
                {q.order.map((choice, d) => {
                  if (q.gone.includes(d)) return <span key={d} className="qt-answer is-gap" aria-hidden="true" />;
                  const leaving = q.leaving?.idx.includes(d) ? `qt-pu-${q.leaving.kind}` : "";
                  const isRight = d === correct;
                  let cls = "";
                  if (q.state === "right") cls = isRight ? "is-right qt-good" : "is-dim";
                  if (q.state === "wrong") cls = isRight ? "is-right" : d === q.picked ? "is-wrong qt-shake" : "is-dim";
                  if (q.shake === d) cls = "is-wrong qt-shake";
                  return (
                    <button
                      key={d}
                      type="button"
                      className={`qt-answer ${cls} ${leaving} ${q.state === "waiting" && !leaving && q.shake !== d ? `qt-idle-${(r?.n ?? 0) % 4}` : ""}`}
                      style={{ animationDelay: q.state === "waiting" && !leaving ? `${d * 0.12}s` : undefined }}
                      disabled={q.state !== "waiting" || !!leaving}
                      onClick={() => pick(d)}
                    >
                      {q.item.choices[choice]}
                    </button>
                  );
                })}
              </div>
              {q.state === "wrong" ? (
                <button type="button" className="qt-wrongbox" onClick={skipWait}>
                  <span className="font-black">{t("games.quick.rightWas", { answer: q.item.answerText })}</span>
                  {q.item.explanation ? <span className="mt-1 block">{q.item.explanation}</span> : null}
                  <span className="qt-wrongref block">
                    {refLabel(t, q.item.ref)} · {t("games.quick.tapNext")}
                  </span>
                </button>
              ) : null}
            </>
          )}
        </div>

        {/* The stage: every moment lands here, under the answers, never on the question. The middle is
            for the big ones (praise, streaks, level up, power-ups: a picture once its art is in); the
            corners for +XP, +time and the combo. */}
        <div className="qt-moments" aria-live="polite">
          {pops
            .filter((p) => p.kind === "xp" || p.kind === "time" || p.kind === "combo")
            .map((p) => (
              <span key={p.id} className={`qt-mslot qt-mslot-${p.kind}`}>
                {p.art ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.art} alt={p.text} className="qt-xpart" />
                ) : (
                  <span className={`qt-popmsg qt-pop-${p.kind}`}>{p.text}</span>
                )}
              </span>
            ))}
        </div>
        {/* The big moments get their own layer over the card, so a sticker can be big without taking room from the answers. */}
        <div className="qt-overlay" aria-live="polite">
            {(() => {
              const c = CENTER_ORDER.map((k) => pops.find((p) => p.kind === k)).find(Boolean);
              if (!c) return null;
              const text = c.kind === "lob" ? t(`games.quick.lob.${lob}` as MessageKey) : c.text;
              return (
                <span key={c.id} className={`qt-mcenter qt-mcenter-${c.kind}`}>
                  {c.art ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.art} alt={text} className={`qt-sticker ${c.kind === "milestone" || c.kind === "level" ? "is-big" : ""}`} />
                  ) : (
                    <span className={`qt-popmsg qt-pop-${c.kind}`}>{text}</span>
                  )}
                </span>
              );
            })()}
          </div>
        <LevelBar xp={progress.xp + (r?.xp ?? 0)} />
        <div className="qt-inventory" aria-label={t("games.quick.powerUps")}>
          {POWER_UP_IDS.map((id) => (
            <PowerCard key={id} id={id} count={held[id] || 0} wobble={wobble === id} onUse={() => firePowerUp(id)} />
          ))}
        </div>
      </div>

      {stone ? <span className="qt-stone" aria-hidden="true" /> : null}
      {frozen ? <div className="qt-sunglow" aria-hidden="true" /> : null}
    </div>
  );
}

/* ---------- the look ---------- */

const QT_CSS = `
.qt-root { --qt-navy: #15215E; --qt-blue: #0056FD; --qt-card: #F6F8FC; --qt-line: #E3E9F3; --qt-muted: #8A94A8;
  color: var(--qt-navy); font-weight: 700; -webkit-tap-highlight-color: transparent; }
/* No cover on: Bible Buddy blue behind everything. With a cover, its art shows through. */
html:not([data-bb-cover]) .qt-full, html:not([data-bb-cover]) .qt-sky { background: radial-gradient(120% 80% at 50% 0%, #1d4fd8 0%, #0a1f5c 45%, #050b1f 100%); }
.qt-sky { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
.qt-home > :not(.qt-sky):not(style):not(.qt-sheetwrap) { position: relative; z-index: 1; }
/* The site's buttons fade their colours in; here a right or wrong answer must show at once. */
.qt-root button, .qt-root a { transition: none; }
.qt-root h1, .qt-root h2, .qt-root p { color: inherit; }

.qt-home { min-height: 100dvh; padding: calc(env(safe-area-inset-top) + 14px) 18px 130px; max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.qt-full { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; padding: calc(env(safe-area-inset-top) + 10px) 10px calc(env(safe-area-inset-bottom) + 10px); background-color: rgba(4, 8, 20, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
.qt-scroll { overflow-y: auto; }
.qt-top { display: flex; align-items: center; justify-content: space-between; }
.qt-icon { width: 44px; height: 44px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 900; color: var(--qt-navy); background: rgba(255,255,255,.92); text-decoration: none; box-shadow: 0 4px 14px rgba(0,0,0,.25); }
.qt-x { width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center; font-size: 24px; color: #6B7280; font-weight: 400; }
.qt-title { text-align: center; color: #fff !important; font-size: 36px; font-weight: 900; letter-spacing: -0.02em; text-shadow: 0 2px 14px rgba(0,0,0,.5); margin-top: 2px; }
.qt-sub { text-align: center; color: rgba(255,255,255,.92) !important; margin-top: -10px; text-shadow: 0 1px 8px rgba(0,0,0,.6); }
.qt-card { background: var(--qt-card); border-radius: 26px; padding: 22px 20px; box-shadow: 0 14px 40px rgba(0,0,0,.28); border: 3px solid rgba(255,255,255,.85); }
.qt-hero { display: flex; flex-direction: column; gap: 18px; }
.qt-herohead { display: flex; align-items: center; gap: 16px; }
.qt-label { font-size: 13px; font-weight: 900; text-transform: uppercase; letter-spacing: .08em; color: var(--qt-muted); }
.qt-book { font-size: 28px; font-weight: 900; line-height: 1.1; margin-top: 2px; }
.qt-small { font-size: 14px; color: #5B6680; font-weight: 700; }
.qt-note { font-size: 14px; color: #5B6680; margin-top: 10px; }
.qt-photo { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; overflow: hidden; flex-shrink: 0; background: var(--qt-blue); color: #fff; font-weight: 900; border: 3px solid #fff; box-shadow: 0 0 0 3px #F59E0B; }
.qt-photo img { width: 100%; height: 100%; object-fit: cover; }
.qt-levelrow { width: 100%; }
.qt-levelhead { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; color: var(--qt-muted); margin-bottom: 8px; }
.qt-levelxp { color: var(--qt-navy); letter-spacing: 0; text-transform: none; font-size: 15px; }
.qt-xpbar { height: 14px; border-radius: 99px; background: #E5E9F0; overflow: hidden; }
.qt-xpbar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #FBBF24, #F59E0B, #FBBF24); background-size: 200% 100%; animation: qt-schimmer 2.4s linear infinite; transition: width .6s ease; }
.qt-play { display: block; width: 100%; padding: 18px; border-radius: 999px; font-size: 22px; font-weight: 900; color: #fff; background: var(--qt-blue); box-shadow: 0 5px 0 #0040BE, 0 10px 28px rgba(0,86,253,.35); animation: qt-sway 3s ease-in-out infinite; }
.qt-play:active { transform: translateY(4px); box-shadow: 0 1px 0 #0040BE; animation: none; }
.qt-play:disabled { opacity: .75; animation: none; }
.qt-cta { display: block; width: 100%; padding: 16px; border-radius: 18px; font-size: 19px; font-weight: 900; color: #fff; background: var(--qt-blue); box-shadow: 0 5px 0 #0040BE; }
.qt-cta:active { transform: translateY(4px); box-shadow: 0 1px 0 #0040BE; }
.qt-gold { background: linear-gradient(180deg, #FBBF24, #F59E0B); color: #3b2300; box-shadow: 0 5px 0 #B45309; font-size: 21px; padding: 18px; }
.qt-gold:active { box-shadow: 0 1px 0 #B45309; }
.qt-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 16px; border-radius: 18px; font-weight: 900; font-size: 16px; color: var(--qt-navy); background: var(--qt-card); border: 3px solid rgba(255,255,255,.85); box-shadow: 0 5px 0 #CDD6E6; }
.qt-btn:active { transform: translateY(4px); box-shadow: 0 1px 0 #CDD6E6; }
.qt-row { display: flex; gap: 14px; }
.qt-link { display: block; margin: 0 auto; font-weight: 800; text-decoration: underline; color: #5B6680; }
.qt-link-light { color: #fff; text-shadow: 0 1px 6px rgba(0,0,0,.6); }
.qt-how p { margin: 8px 0; line-height: 1.45; }
.qt-error { text-align: center; font-weight: 900; color: #DC2626; }

/* power-up cards */
.qt-pcgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 10px; margin-top: 14px; }
.qt-pc { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; min-height: 104px; border-radius: 18px; background: #fff; border: 2px solid var(--qt-line); box-shadow: 0 4px 0 #D9E0EC; padding: 8px 4px 10px; color: var(--qt-navy); }
.qt-pc.is-empty .qt-pcart, .qt-pc.is-empty .qt-pcname { filter: grayscale(1); opacity: .45; }
.qt-pc.is-held { border-color: #BFD3FF; }
.qt-pcart { font-size: 36px; line-height: 1; display: flex; align-items: center; justify-content: center; width: 56px; height: 52px; max-width: 100%; }
.qt-pcart img { width: 100%; height: 100%; object-fit: contain; }
.qt-pcname { font-size: 11px; font-weight: 900; line-height: 1.15; text-align: center; max-width: 100%; padding: 0 3px; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.qt-pccount { position: absolute; right: 6px; bottom: 6px; min-width: 24px; height: 24px; padding: 0 6px; border-radius: 99px; background: var(--qt-blue); color: #fff; font-size: 13px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; border: 2px solid #fff; }
.qt-pccount.is-zero { background: #CBD5E1; }
.qt-pc-small { min-height: 92px; padding: 8px 2px 10px; } .qt-pc-small .qt-pcart { font-size: 28px; width: 44px; height: 40px; }
.qt-pc-small .qt-pcname { font-size: 10px; }
.qt-pc-small .qt-pccount { min-width: 22px; height: 22px; font-size: 12px; right: 4px; bottom: 4px; }
button.qt-pc.is-held:active { transform: translateY(3px); box-shadow: 0 1px 0 #D9E0EC; }

/* options sheet */
.qt-sheetwrap { position: fixed; inset: 0; z-index: 80; background: rgba(0,0,0,.55); display: flex; align-items: flex-end; justify-content: center; }
.qt-sheet { width: 100%; max-width: 600px; max-height: 88dvh; overflow-y: auto; background: var(--qt-card); color: var(--qt-navy); border-radius: 28px 28px 0 0; padding: 22px 20px calc(env(safe-area-inset-bottom) + 22px); }
.qt-sheethead { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
.qt-sheethead h2 { font-size: 24px; font-weight: 900; }
.qt-sheet .qt-label { margin-top: 20px; margin-bottom: 10px; }
.qt-tabs { display: flex; gap: 6px; padding: 5px; border-radius: 16px; background: #E8EDF5; }
.qt-tabs button { flex: 1; padding: 11px 6px; border-radius: 12px; font-weight: 900; font-size: 15px; color: #5B6680; }
.qt-tabs button.is-on { background: #fff; color: var(--qt-blue); box-shadow: 0 2px 6px rgba(0,0,0,.08); }
.qt-select { width: 100%; margin-top: 12px; height: 50px; border-radius: 14px; padding: 0 12px; font-weight: 900; font-size: 17px; color: var(--qt-navy); background: #fff; border: 2px solid var(--qt-line); }
.qt-chapters { display: grid; grid-template-columns: repeat(auto-fill, minmax(48px, 1fr)); gap: 8px; margin-top: 14px; max-height: 340px; overflow-y: auto; padding: 2px; }
.qt-chapters button { aspect-ratio: 1; border-radius: 12px; font-weight: 900; font-size: 15px; color: var(--qt-navy); background: #fff; border: 2px solid var(--qt-line); }
.qt-chapters button.is-on { background: var(--qt-blue); border-color: var(--qt-blue); color: #fff; }

/* the round: one light card, like Pflege's */
.qt-arcade { width: 100%; max-width: 600px; margin: 0 auto; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 12px; background: var(--qt-card); border: 3px solid rgba(255,255,255,.85); border-radius: 28px; padding: 14px 18px 16px; box-shadow: 0 20px 60px rgba(0,0,0,.4); overflow-y: auto; }
.qt-hud { display: flex; align-items: center; gap: 10px; }
.qt-badge { padding: 6px 12px; border-radius: 999px; font-weight: 900; font-size: 16px; border: 2px solid #FCD34D; background: #FFF7E0; color: #EA580C; }
.qt-combo { box-shadow: 0 0 14px rgba(251,191,36,.55); animation: qt-bump .3s ease-out; }
.qt-combo.is-hot { background: linear-gradient(180deg, #FB923C, #EA580C); color: #fff; border-color: #FDBA74; animation: qt-heiss 1.2s ease-in-out infinite; }
.qt-badge.is-gold { background: linear-gradient(180deg, #FDE68A, #FBBF24); color: #78350F; }
.qt-badge.is-grace { background: #EEF4FF; border-color: #BFD3FF; }
.qt-xp { font-weight: 900; font-size: 20px; color: var(--qt-blue); }
.qt-clockrow { display: flex; align-items: center; gap: 12px; }
.qt-clockicon { font-size: 22px; color: var(--qt-blue); width: 24px; text-align: center; }
.qt-clock { flex: 1; height: 14px; border-radius: 99px; background: #E5E9F0; overflow: hidden; }
.qt-clockfill { display: block; height: 100%; border-radius: 99px; background: var(--qt-blue); transition: width .12s linear; }
.qt-clocknum { font-weight: 900; font-size: 20px; color: var(--qt-blue); min-width: 48px; text-align: right; font-variant-numeric: tabular-nums; }
.qt-clockrow.is-low .qt-clockfill { background: #EF4444; }
.qt-clockrow.is-low .qt-clocknum { color: #DC2626; animation: qt-bump 1s ease-in-out infinite; }
.qt-clockrow.is-frozen .qt-clockfill { background: linear-gradient(90deg, #FBBF24, #F59E0B); animation: qt-glanz 1.4s ease-in-out infinite; }
.qt-clockrow.is-frozen .qt-clocknum { color: #D97706; }
.qt-stage { flex: 1 0 auto; display: flex; flex-direction: column; justify-content: center; }
.qt-arcade > * { flex-shrink: 0; }
.qt-countwrap { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 260px; }
.qt-count { font-size: 130px; font-weight: 900; color: var(--qt-navy); animation: qt-zahl .6s ease-out; }
.qt-count.is-go { font-size: 88px; color: var(--qt-blue); }
.qt-ref { text-align: center; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: .1em; color: var(--qt-muted); }
.qt-qtext { text-align: center; font-size: clamp(20px, 3.2vh + 8px, 26px); font-weight: 900; line-height: 1.3; margin: 8px 4px 18px; }
.qt-answers { display: grid; grid-template-columns: 1fr; gap: 12px; }
.qt-answers.is-grid { grid-template-columns: 1fr 1fr; }
.qt-answer { min-height: 64px; border-radius: 18px; padding: 12px 14px; font-size: clamp(17px, 2vh + 6px, 21px); font-weight: 900; color: var(--qt-navy); background: #fff; border: 2px solid var(--qt-line); box-shadow: 0 5px 0 #D5DEEE; text-align: center; line-height: 1.25; }
.qt-answer:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 1px 0 #D5DEEE; }
.qt-answer:disabled { cursor: default; }
.qt-answer.is-gap { visibility: hidden; }
.qt-answer.is-right { background: #DCFCE7; color: #14532D; border-color: #22C55E; box-shadow: 0 5px 0 #16A34A; }
.qt-answer.is-wrong { background: #FEE2E2; color: #7F1D1D; border-color: #EF4444; box-shadow: 0 5px 0 #DC2626; }
.qt-answer.is-dim { opacity: .35; }
.qt-wrongbox { margin-top: 12px; text-align: left; background: #FEE2E2; color: #7F1D1D; border-radius: 18px; padding: 14px 16px; font-size: 16px; line-height: 1.45; animation: qt-rein .3s ease-out; }
.qt-wrongref { color: #B91C1C; font-size: 13px; margin-top: 6px; }
.qt-inventory { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; padding: 2px 0 4px; }
.qt-inventory .qt-pc { min-height: 0; padding: 8px 2px 8px; gap: 4px; border-radius: 14px; }
.qt-inventory .qt-pcart { font-size: 28px; width: 40px; height: 34px; }
.qt-inventory .qt-pcname { font-size: 10px; }
.qt-inventory .qt-pccount { min-width: 20px; height: 20px; font-size: 11px; right: 3px; top: 3px; bottom: auto; }
@media (max-width: 520px) { .qt-inventory { gap: 5px; } .qt-inventory .qt-pc { padding: 10px 0 9px; } .qt-inventory .qt-pcname { display: none; } .qt-inventory .qt-pcart { font-size: 28px; width: 36px; height: 34px; } .qt-inventory .qt-pccount { min-width: 18px; height: 18px; font-size: 10px; right: 1px; top: 1px; } .qt-answer { min-height: 54px; padding: 10px 12px; } .qt-arcade { padding: 12px 12px 14px; gap: 10px; } .qt-moments { height: 56px; } }
.qt-moments { position: relative; height: 64px; flex-shrink: 0; pointer-events: none; }
.qt-mslot { position: absolute; left: 0; right: 0; display: flex; justify-content: center; }
.qt-mslot .qt-popmsg { position: static; }
.qt-mslot-combo { top: 0; }
.qt-mslot-lob, .qt-mslot-earned, .qt-mslot-power, .qt-mslot-shield { bottom: 0; }
.qt-mslot-xp { top: 0; justify-content: flex-end; }
.qt-mslot-time { top: 0; justify-content: flex-start; }
.qt-mslot .qt-pop-xp, .qt-mslot .qt-pop-time { font-size: 22px; }
.qt-mslot .qt-pop-combo { font-size: 24px; }
.qt-mslot .qt-pop-lob { font-size: 26px; }
.qt-mslot .qt-pop-earned, .qt-mslot .qt-pop-power, .qt-mslot .qt-pop-shield { font-size: 16px; padding: 8px 16px; }

/* moments */
.qt-pops { position: fixed; inset: 0; z-index: 70; pointer-events: none; display: flex; align-items: center; justify-content: center; }
.qt-popmsg { position: absolute; font-weight: 900; text-shadow: 0 3px 10px rgba(0,0,0,.35); white-space: nowrap; }
.qt-pop-xp { top: 14%; right: 8%; font-size: 24px; color: var(--qt-blue); text-shadow: 0 2px 0 #fff; animation: qt-up .9s ease-out forwards; }
.qt-pop-time { top: 20%; left: 50%; transform: translateX(-50%); font-size: 30px; color: #16A34A; text-shadow: 0 2px 0 #fff; animation: qt-up .9s ease-out forwards; }
.qt-pop-combo { top: 30%; font-size: 32px; color: #EA580C; text-shadow: 0 2px 0 #fff, 0 0 18px rgba(255,255,255,.9); animation: qt-combo-pop 1s ease-out forwards; }
.qt-pop-lob { top: 40%; font-size: 40px; color: var(--qt-blue); text-shadow: 0 3px 0 #fff, 0 0 20px rgba(255,255,255,.9); animation: qt-combo-pop .9s ease-out forwards; }
.qt-pop-milestone, .qt-pop-level { top: 36%; font-size: 40px; color: #fff; padding: 18px 30px; border-radius: 26px; background: linear-gradient(180deg, #FBBF24, #F59E0B); box-shadow: 0 8px 0 #B45309, 0 20px 50px rgba(0,0,0,.35); text-shadow: 0 2px 0 rgba(0,0,0,.2); animation: qt-rein-gross 1.6s ease-out forwards; }
.qt-pop-earned { bottom: 24%; font-size: 20px; padding: 12px 20px; border-radius: 999px; background: #fff; color: var(--qt-navy); box-shadow: 0 6px 0 #D5DEEE, 0 14px 40px rgba(0,0,0,.3); text-shadow: none; animation: qt-rein 1.5s ease-out forwards; }
.qt-pop-power, .qt-pop-shield { top: 10%; font-size: 24px; padding: 12px 22px; border-radius: 999px; background: var(--qt-navy); color: #fff; animation: qt-rein 1.1s ease-out forwards; }
.qt-stone { position: fixed; z-index: 71; left: 10%; bottom: 20%; width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #d6d3d1, #57534e); box-shadow: 0 4px 10px rgba(0,0,0,.4); animation: qt-stone .6s ease-in forwards; pointer-events: none; }
.qt-sunglow { position: fixed; inset: 0; z-index: 59; pointer-events: none; box-shadow: inset 0 0 120px rgba(251,191,36,.55); animation: qt-glanz 2s ease-in-out infinite; }

/* end of round */
.qt-endwrap { width: 100%; max-width: 520px; margin: auto; display: flex; flex-direction: column; gap: 18px; padding: 16px 0 28px; }
.qt-timeup { text-align: center; font-size: 50px; font-weight: 900; color: #fff !important; text-shadow: 0 4px 16px rgba(0,0,0,.5); animation: qt-zahl .5s ease-out; }
.qt-stars { display: flex; justify-content: center; align-items: flex-end; gap: 10px; }
.qt-star { font-size: 48px; color: rgba(255,255,255,.35); animation: qt-stern .5s ease-out both; }
.qt-star.is-mid { font-size: 64px; }
.qt-star.is-on { color: #FBBF24; text-shadow: 0 0 18px rgba(251,191,36,.8); }
.qt-endcard { text-align: center; }
.qt-bigright { font-size: 72px; font-weight: 900; color: #16A34A; line-height: 1; }
.qt-newbest { margin-top: 10px; font-size: 20px; font-weight: 900; color: #EA580C; animation: qt-pop .5s ease-out; }
.qt-endstats { display: flex; justify-content: center; gap: 20px; margin-top: 14px; font-weight: 900; font-size: 17px; }
.qt-challenge { color: #3b2412; }

/* animations */
.qt-flash-good .qt-arcade { animation: qt-flash-gut .5s ease-out; }
.qt-flash-bad .qt-arcade { animation: qt-flash-falsch .5s ease-out; }
.qt-pop { animation: qt-pop .35s ease-out; }
.qt-shake { animation: qt-shake .4s ease-in-out; }
.qt-rein { animation: qt-rein .35s ease-out; }
.qt-wobble { animation: qt-shake .4s ease-in-out; }
.qt-idle-0 { animation: qt-l-schweben 2.6s ease-in-out infinite; }
.qt-idle-1 { animation: qt-l-puls 2.2s ease-in-out infinite; }
.qt-idle-2 { animation: qt-l-wackel 2.8s ease-in-out infinite; }
.qt-idle-3 { animation: qt-l-glanz 2.4s ease-in-out infinite; }
.qt-ab-fall { animation: qt-ab-fall .5s ease-in forwards; }
.qt-ab-shrink { animation: qt-ab-shrink .5s ease-in forwards; }
.qt-ab-left { animation: qt-ab-left .5s ease-in forwards; }
.qt-ab-spin { animation: qt-ab-spin .5s ease-in forwards; }
.qt-ab-up { animation: qt-ab-up .5s ease-in forwards; }
.qt-ab-tip { animation: qt-ab-tip .5s ease-in forwards; }
/* Red Sea: the waters take the cards to either side. Jericho: they shake and fall. The sling: struck. */
.qt-pu-red_sea:nth-child(odd) { animation: qt-sea-left 1s ease-in forwards; }
.qt-pu-red_sea:nth-child(even) { animation: qt-sea-right 1s ease-in forwards; }
.qt-pu-jericho { animation: qt-beben .4s linear 2, qt-ab-fall .45s ease-in .8s forwards; }
.qt-pu-sling { animation: qt-struck .9s ease-in forwards; }
@keyframes qt-schimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
@keyframes qt-sway { 0%,100% { transform: scale(1); } 50% { transform: scale(1.025); } }
@keyframes qt-bump { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
@keyframes qt-heiss { 0%,100% { box-shadow: 0 0 8px rgba(249,115,22,.5); } 50% { box-shadow: 0 0 22px rgba(249,115,22,.95); } }
@keyframes qt-glanz { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.2); } }
@keyframes qt-zahl { 0% { transform: scale(2.2); opacity: 0; } 60% { transform: scale(.92); opacity: 1; } 100% { transform: scale(1); } }
@keyframes qt-flash-gut { 0% { box-shadow: inset 0 0 0 5px #22C55E, 0 0 60px rgba(34,197,94,.7); } 100% { box-shadow: 0 20px 60px rgba(0,0,0,.4); } }
@keyframes qt-flash-falsch { 0% { box-shadow: inset 0 0 0 5px #EF4444, 0 0 60px rgba(239,68,68,.7); } 100% { box-shadow: 0 20px 60px rgba(0,0,0,.4); } }
@keyframes qt-pop { 0% { transform: scale(1); } 45% { transform: scale(1.1); } 75% { transform: scale(.97); } 100% { transform: scale(1); } }
@keyframes qt-shake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-8px); } 40%,80% { transform: translateX(8px); } }
@keyframes qt-rein { 0% { transform: scale(.5); opacity: 0; } 60% { transform: scale(1.06); opacity: 1; } 100% { transform: scale(1); } }
@keyframes qt-rein-gross { 0% { transform: scale(.3) rotate(-8deg); opacity: 0; } 25% { transform: scale(1.12) rotate(2deg); opacity: 1; } 80% { transform: scale(1); opacity: 1; } 100% { transform: scale(1); opacity: 0; } }
@keyframes qt-up { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-60px); opacity: 0; } }
@keyframes qt-combo-pop { 0% { transform: translateY(20px) scale(.6); opacity: 0; } 30% { transform: translateY(0) scale(1.1); opacity: 1; } 100% { transform: translateY(-40px) scale(1); opacity: 0; } }
@keyframes qt-stern { 0% { transform: translateY(-60px) scale(2) rotate(-30deg); opacity: 0; } 70% { transform: translateY(4px) scale(.9); opacity: 1; } 100% { transform: none; opacity: 1; } }
@keyframes qt-l-schweben { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes qt-l-puls { 0%,100% { transform: scale(1); } 50% { transform: scale(1.02); } }
@keyframes qt-l-wackel { 0%,90%,100% { transform: rotate(0); } 93% { transform: rotate(-1.2deg); } 97% { transform: rotate(1.2deg); } }
@keyframes qt-l-glanz { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.04); } }
@keyframes qt-ab-fall { to { transform: translateY(120px) rotate(14deg); opacity: 0; } }
@keyframes qt-ab-shrink { to { transform: scale(0); opacity: 0; } }
@keyframes qt-ab-left { to { transform: translateX(-140%); opacity: 0; } }
@keyframes qt-ab-spin { to { transform: rotate(360deg) scale(0); opacity: 0; } }
@keyframes qt-ab-up { to { transform: translateY(-80px); opacity: 0; filter: blur(4px); } }
@keyframes qt-ab-tip { to { transform: perspective(400px) rotateX(90deg); opacity: 0; } }
@keyframes qt-beben { 0%,100% { transform: translate(0,0) rotate(0); } 25% { transform: translate(-6px,2px) rotate(-3deg); } 50% { transform: translate(6px,-2px) rotate(3deg); } 75% { transform: translate(-4px,1px) rotate(-2deg); } }
@keyframes qt-sea-left { 0% { background: #DBEAFE; } 30% { background: #93C5FD; color: #1E3A8A; } 100% { transform: translateX(-160%) rotate(-8deg); opacity: 0; background: #60A5FA; } }
@keyframes qt-sea-right { 0% { background: #DBEAFE; } 30% { background: #93C5FD; color: #1E3A8A; } 100% { transform: translateX(160%) rotate(8deg); opacity: 0; background: #60A5FA; } }
@keyframes qt-struck { 0%,40% { transform: none; } 50% { transform: scale(1.06); background: #E7E5E4; } 60% { transform: rotate(-4deg); } 100% { transform: translateY(40px) rotate(-20deg) scale(.4); opacity: 0; } }
@keyframes qt-stone { 0% { transform: translate(0,0) scale(.6); opacity: 1; } 100% { transform: translate(38vw,-38vh) scale(1.2); opacity: 0; } }
/* tabs, chapters, study guides */
.qt-maintabs { background: rgba(255,255,255,.92); box-shadow: 0 6px 20px rgba(0,0,0,.25); }
.qt-maintabs button { font-size: 16px; padding: 12px 6px; }
.qt-levelbtns { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.qt-lvbtn { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 8px 12px; border-radius: 20px; color: #fff; font-weight: 900; font-size: 20px; }
.qt-lvbtn.is-beginner { background: var(--qt-blue); box-shadow: 0 5px 0 #0040BE; }
.qt-lvbtn.is-medium { background: #7C3AED; box-shadow: 0 5px 0 #5B21B6; }
.qt-lvbtn:active { transform: translateY(4px); box-shadow: none; }
.qt-lvbtn:disabled { opacity: .7; }
.qt-levelbtns.is-small { gap: 8px; flex-shrink: 0; }
.qt-levelbtns.is-small .qt-lvbtn { font-size: 14px; padding: 8px 10px 6px; border-radius: 14px; min-width: 78px; }
.qt-stars-inline { letter-spacing: 2px; font-size: 16px; color: rgba(255,255,255,.4); }
.qt-stars-inline .is-on { color: #FBBF24; text-shadow: 0 0 6px rgba(251,191,36,.6); }
.qt-endcard .qt-stars-inline { color: #CBD5E1; }
.qt-stars-inline.is-small { font-size: 13px; letter-spacing: 1px; }
.qt-chapters button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; aspect-ratio: auto; min-height: 50px; }
.qt-chapters button.is-done { border-color: #93C5FD; background: #EFF6FF; }
.qt-chapters button.is-on { background: var(--qt-blue); border-color: var(--qt-blue); color: #fff; }
.qt-chnum { line-height: 1; }
.qt-chdots { display: flex; gap: 3px; }
.qt-chdots i, .qt-key { display: inline-block; width: 7px; height: 7px; border-radius: 99px; background: #E2E8F0; }
.qt-chdots i.is-e, .qt-key.is-e { background: var(--qt-blue); }
.qt-chdots i.is-m, .qt-key.is-m { background: #7C3AED; }
.qt-chapters button.is-on .qt-chdots i { background: rgba(255,255,255,.4); }
.qt-chapters button.is-on .qt-chdots i.is-e, .qt-chapters button.is-on .qt-chdots i.is-m { background: #FDE68A; }
.qt-studylist { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
.qt-study { display: flex; align-items: center; gap: 14px; padding: 12px; border-radius: 18px; background: #fff; border: 2px solid var(--qt-line); box-shadow: 0 4px 0 #D9E0EC; font-size: 22px; color: var(--qt-muted); }
.qt-study img { width: 52px; height: 70px; object-fit: cover; border-radius: 8px; flex-shrink: 0; box-shadow: 0 2px 6px rgba(0,0,0,.2); }
.qt-studyicon { width: 52px; height: 70px; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: #EEF4FF; flex-shrink: 0; }
.qt-studytitle { display: block; font-size: 17px; font-weight: 900; color: var(--qt-navy); line-height: 1.2; }
.qt-backlink { margin: 0; text-decoration: none; }
.qt-daylist { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
.qt-day { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; border-radius: 18px; background: #fff; border: 2px solid var(--qt-line); }
.qt-daytitle { font-size: 16px; font-weight: 900; line-height: 1.2; margin: 2px 0; }
@media (max-width: 420px) { .qt-day { flex-direction: column; align-items: stretch; } .qt-levelbtns.is-small .qt-lvbtn { flex: 1; } }
.qt-qcount { font-weight: 900; font-size: 16px; color: var(--qt-muted); }
.qt-bigof { font-size: 32px; color: #94A3B8; }
.qt-countwrap { flex-direction: column; gap: 10px; }
/* lighter text (Louis, 2026-12-19: "the text still looks bulky and it takes up space") */
.qt-qtext { font-size: clamp(18px, 2.2vh + 6px, 22px); font-weight: 800; line-height: 1.3; margin: 6px 4px 14px; }
.qt-answer { font-size: clamp(15px, 1.5vh + 6px, 18px); font-weight: 800; min-height: 56px; }
.qt-ref { font-size: 12px; }
.qt-xp { font-size: 17px; }
.qt-clocknum { font-size: 17px; }
.qt-badge { font-size: 14px; padding: 4px 10px; }
.qt-levelhead { font-size: 12px; margin-bottom: 6px; }
.qt-levelxp { font-size: 13px; }
.qt-xpbar, .qt-clock { height: 10px; }
.qt-title { font-size: 32px; }
.qt-book { font-size: 24px; }
.qt-lvbtn { font-size: 18px; }
.qt-wrongbox { font-size: 14px; padding: 10px 14px; }

/* the stage under the answers: room for the pop-up pictures */
.qt-moments { position: relative; flex: 1 1 130px; height: auto; min-height: 110px; max-height: 230px; pointer-events: none; }
.qt-mcenter { position: absolute; inset: 20px 0 0; display: flex; align-items: center; justify-content: center; }
.qt-mcenter .qt-popmsg { position: static; }
.qt-sticker { max-height: 100%; max-width: 72%; object-fit: contain; animation: qt-rein .5s cubic-bezier(.3,1.5,.5,1); filter: drop-shadow(0 6px 14px rgba(0,0,0,.25)); }
.qt-sticker.is-big { max-width: 85%; animation: qt-rein-gross 1.6s ease-out forwards; filter: drop-shadow(0 0 18px rgba(251,191,36,.8)); }
.qt-xpart { height: 44px; animation: qt-up .9s ease-out forwards; }
.qt-mslot-combo { top: 0; }
.qt-mcenter .qt-pop-lob { font-size: 26px; }
.qt-mcenter .qt-pop-milestone, .qt-mcenter .qt-pop-level { font-size: 26px; padding: 12px 22px; border-radius: 20px; }
.qt-mcenter .qt-pop-earned, .qt-mcenter .qt-pop-power, .qt-mcenter .qt-pop-shield { font-size: 16px; padding: 8px 16px; }

/* With a Bible Cover on, the round wears the cover, not white
   (Louis, 2026-12-19: "it needs to fit more of the theme, all the white didn't really fit"). */
html[data-bb-cover] .qt-root { --qt-card: var(--bb-cover-panel-strong); --qt-navy: var(--bb-cover-reader-text); --qt-line: var(--bb-cover-frame); --qt-muted: color-mix(in srgb, var(--bb-cover-reader-text) 62%, transparent); --qt-blue: var(--bb-cover-warm); }
html[data-bb-cover] .qt-card, html[data-bb-cover] .qt-arcade, html[data-bb-cover] .qt-sheet { background: var(--bb-cover-panel-strong); border-color: var(--bb-cover-frame-strong); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); color: var(--bb-cover-reader-text); }
html[data-bb-cover] .qt-small, html[data-bb-cover] .qt-note, html[data-bb-cover] .qt-link { color: var(--qt-muted); }
html[data-bb-cover] .qt-x { color: var(--qt-muted); }
html[data-bb-cover] .qt-answer, html[data-bb-cover] .qt-pc, html[data-bb-cover] .qt-chapters button, html[data-bb-cover] .qt-study, html[data-bb-cover] .qt-day, html[data-bb-cover] .qt-select, html[data-bb-cover] .qt-btn { background: var(--bb-cover-tile); color: var(--bb-cover-reader-text); border-color: var(--bb-cover-frame); box-shadow: 0 4px 0 rgba(0,0,0,.35); }
html[data-bb-cover] .qt-answer:active:not(:disabled) { box-shadow: 0 1px 0 rgba(0,0,0,.35); }
html[data-bb-cover] .qt-pc.is-held { border-color: var(--bb-cover-frame-strong); }
html[data-bb-cover] .qt-chapters button.is-done { background: var(--bb-cover-tile-strong); border-color: var(--bb-cover-frame-strong); }
html[data-bb-cover] .qt-chapters button.is-on { background: var(--bb-cover-warm); border-color: var(--bb-cover-warm); color: var(--bb-cover-warm-text); }
html[data-bb-cover] .qt-tabs { background: var(--bb-cover-tile); }
html[data-bb-cover] .qt-tabs button { color: var(--qt-muted); }
html[data-bb-cover] .qt-tabs button.is-on { background: var(--bb-cover-warm); color: var(--bb-cover-warm-text); }
html[data-bb-cover] .qt-maintabs { background: var(--bb-cover-panel-strong); }
html[data-bb-cover] .qt-xpbar, html[data-bb-cover] .qt-clock { background: rgba(255,255,255,.14); }
html[data-bb-cover] .qt-clockfill { background: var(--bb-cover-warm); }
html[data-bb-cover] .qt-lvbtn.is-beginner, html[data-bb-cover] .qt-play, html[data-bb-cover] .qt-cta:not(.qt-gold) { background: var(--bb-cover-warm); color: var(--bb-cover-warm-text); box-shadow: 0 5px 0 rgba(0,0,0,.4); }
html[data-bb-cover] .qt-lvbtn.is-medium { background: var(--bb-cover-cool); color: var(--bb-cover-warm-text); box-shadow: 0 5px 0 rgba(0,0,0,.4); }
html[data-bb-cover] .qt-lvbtn .qt-stars-inline { color: rgba(0,0,0,.25); }
html[data-bb-cover] .qt-pccount { background: var(--bb-cover-warm); color: var(--bb-cover-warm-text); border-color: var(--bb-cover-panel-strong); }
html[data-bb-cover] .qt-pccount.is-zero { background: rgba(255,255,255,.2); color: var(--bb-cover-reader-text); }
html[data-bb-cover] .qt-answer.is-right { background: #166534; color: #F0FDF4; border-color: #22C55E; }
html[data-bb-cover] .qt-answer.is-wrong { background: #7F1D1D; color: #FEF2F2; border-color: #EF4444; }
html[data-bb-cover] .qt-wrongbox { background: rgba(127,29,29,.55); color: #FEE2E2; }
html[data-bb-cover] .qt-wrongref { color: #FCA5A5; }
html[data-bb-cover] .qt-pop-xp, html[data-bb-cover] .qt-pop-lob { color: var(--bb-cover-warm); text-shadow: 0 2px 8px rgba(0,0,0,.6); }
html[data-bb-cover] .qt-pop-time { text-shadow: 0 2px 8px rgba(0,0,0,.6); }
html[data-bb-cover] .qt-pop-combo { text-shadow: 0 2px 8px rgba(0,0,0,.6); }
html[data-bb-cover] .qt-pop-earned { background: var(--bb-cover-tile-strong); color: var(--bb-cover-reader-text); box-shadow: 0 6px 18px rgba(0,0,0,.4); }
html[data-bb-cover] .qt-endcard .qt-bigright { color: #4ADE80; }
html[data-bb-cover] .qt-chapters button.is-on .qt-chdots i { background: rgba(0,0,0,.25); }
/* the journey board */
.qt-journey { display: flex; flex-direction: column; gap: 12px; }
.qt-boardhead { display: flex; align-items: center; gap: 10px; }
.qt-boardnav { width: 42px; height: 42px; border-radius: 999px; font-size: 26px; font-weight: 900; line-height: 1; background: var(--qt-card); color: var(--qt-navy); box-shadow: 0 3px 0 rgba(0,0,0,.18); }
.qt-boardnav:disabled { opacity: .35; }
.qt-boardbooks { font-size: 17px; font-weight: 900; color: #fff; text-shadow: 0 2px 6px rgba(0,0,0,.45); }
.qt-journey .qt-label { color: rgba(255,255,255,.85); text-shadow: 0 1px 4px rgba(0,0,0,.4); }
.qt-journey .qt-boardwrap { display: flex; justify-content: center; }
.qt-journey .qt-board { position: relative; width: 100%; max-width: 440px; aspect-ratio: 9 / 16; max-height: 72vh; border-radius: 26px; overflow: hidden; background: linear-gradient(180deg, #F9D9A0 0%, #F2C27A 30%, #E3A55A 70%, #C9853F 100%); border: 3px solid rgba(255,255,255,.75); box-shadow: 0 14px 40px rgba(0,0,0,.35); background-size: cover; background-position: center; }
.qt-journey .qt-board.has-art { background-color: #E3A55A; }
.qt-desert { position: absolute; inset: 0; pointer-events: none; }
.qt-sun { position: absolute; top: 4%; right: 10%; width: 64px; height: 64px; border-radius: 999px; background: radial-gradient(circle, #FFF7D6 0%, #FDE68A 55%, rgba(253,230,138,0) 72%); }
.qt-dune { position: absolute; left: -20%; width: 140%; border-radius: 50%; }
.qt-dune.d1 { top: 22%; height: 30%; background: rgba(214,150,80,.45); }
.qt-dune.d2 { top: 48%; height: 34%; background: rgba(196,126,58,.35); left: -40%; }
.qt-dune.d3 { top: 74%; height: 40%; background: rgba(170,104,44,.32); }
.qt-prop { position: absolute; font-size: 34px; transform: translate(-50%, -50%); filter: drop-shadow(0 4px 3px rgba(0,0,0,.25)); }
.qt-prop.small { font-size: 24px; }
.qt-journey .qt-path { position: absolute; inset: 0; width: 100%; height: 100%; }
.qt-journey .qt-path polyline { fill: none; stroke: #FBEBC8; stroke-width: 22; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; opacity: .85; }
.qt-journey .qt-stop { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 4px; }
.qt-journey .qt-dot { width: 52px; height: 52px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 19px; background: linear-gradient(180deg, #FFF6E2, #F1D9A8); border: 4px solid #D4A24C; color: #8A5A1C; box-shadow: 0 4px 0 #A8742C; }
.qt-journey .qt-dot.is-done { background: linear-gradient(180deg, #34D399, #16A34A); border-color: #fff; box-shadow: 0 4px 0 #15803D; color: #fff; font-size: 22px; }
.qt-journey .qt-dot.is-locked { opacity: .8; }
.qt-journey .qt-stopname { font-size: 12px; font-weight: 900; padding: 2px 9px; border-radius: 999px; background: rgba(60,34,10,.62); color: #fff; white-space: nowrap; }
.qt-journey .qt-stopname.is-here { background: #0056FD; font-size: 13px; }
.qt-journey .qt-token { position: relative; display: inline-flex; border-radius: 999px; border: 4px solid #fff; box-shadow: 0 6px 16px rgba(0,0,0,.35); animation: qt-hop .5s ease-out, qt-breathe 2.4s ease-in-out .5s infinite; }
.qt-journey .qt-ring { position: absolute; inset: -8px; border-radius: 999px; border: 3px solid rgba(251,191,36,.9); animation: qt-here 1.8s ease-out infinite; }
.qt-journey .qt-ring2 { animation-delay: .9s; }
.qt-journey .qt-arrow { position: absolute; top: -32px; left: 50%; transform: translateX(-50%); color: #FDE047; font-size: 20px; text-shadow: 0 2px 4px rgba(0,0,0,.5); animation: qt-point 1s ease-in-out infinite; }
.qt-board-in { animation: qt-board-in .5s ease-out; }
.qt-check-pop { animation: qt-checkpop .6s cubic-bezier(.3,1.6,.5,1); }
.qt-boardfoot { display: flex; flex-direction: column; gap: 12px; }
.qt-journeybar { background: var(--qt-card); border-radius: 20px; padding: 12px 14px; }
@keyframes qt-hop { 0% { transform: translateY(30px) scale(.6); } 60% { transform: translateY(-18px) scale(1.08); } 100% { transform: none; } }
@keyframes qt-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes qt-here { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.6); opacity: 0; } }
@keyframes qt-point { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, 6px); } }
@keyframes qt-board-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes qt-checkpop { 0% { transform: scale(.4); } 100% { transform: scale(1); } }
html[data-bb-cover] .qt-boardnav, html[data-bb-cover] .qt-journeybar { background: var(--bb-cover-panel-strong); color: var(--bb-cover-reader-text); border: 1px solid var(--bb-cover-frame); }
html[data-bb-cover] .qt-journey .qt-stopname.is-here { background: var(--bb-cover-warm); color: var(--bb-cover-warm-text); }
/* power-up stickers: the picture is the card */
.qt-pc.has-art { gap: 0; padding: 6px 4px; }
.qt-pc.has-art .qt-pcart { width: 92%; height: 84px; }
.qt-pc-small.has-art .qt-pcart { height: 70px; }
.qt-inventory .qt-pc.has-art { padding: 4px 2px; }
.qt-inventory .qt-pc.has-art .qt-pcart { width: 100%; height: 56px; }
@media (max-width: 520px) { .qt-inventory .qt-pc.has-art { padding: 3px 0; } .qt-inventory .qt-pc.has-art .qt-pcart { height: 42px; } }
.qt-endsticker { display: block; width: min(62vw, 230px); height: auto; margin: 4px auto -6px; filter: drop-shadow(0 10px 24px rgba(0,0,0,.35)); animation: qt-rein .6s cubic-bezier(.3,1.5,.5,1); }
/* short windows: the stage and the power-ups give up room before anything scrolls */
@media (max-height: 760px) { .qt-moments { min-height: 64px; flex-basis: 80px; } .qt-inventory .qt-pc.has-art .qt-pcart { height: 44px; } .qt-answer { min-height: 48px; padding-top: 8px; padding-bottom: 8px; } .qt-arcade { gap: 8px; } .qt-qtext { margin: 4px 4px 10px; } }
/* big pop-ups (Louis, 2026-12-19: "the pop-ups don't look big enough", especially on the phone) */
.qt-arcade { position: relative; }
.qt-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 6; overflow: hidden; border-radius: inherit; }
.qt-overlay .qt-mcenter { position: absolute; inset: auto 0 22% 0; height: clamp(190px, 36vh, 320px); display: flex; align-items: center; justify-content: center; }
.qt-overlay .qt-sticker { height: 100%; width: auto; max-width: 92%; max-height: 100%; object-fit: contain; filter: drop-shadow(0 10px 22px rgba(0,0,0,.45)); animation: qt-sticker-in 1.3s cubic-bezier(.3,1.4,.5,1) forwards; }
.qt-overlay .qt-sticker.is-big { animation: qt-sticker-big 1.6s cubic-bezier(.3,1.4,.5,1) forwards; filter: drop-shadow(0 0 26px rgba(251,191,36,.85)); }
.qt-overlay .qt-pop-lob { font-size: 44px; }
.qt-overlay .qt-pop-milestone, .qt-overlay .qt-pop-level { font-size: 36px; padding: 16px 28px; }
.qt-overlay .qt-pop-earned, .qt-overlay .qt-pop-power, .qt-overlay .qt-pop-shield { font-size: 22px; padding: 12px 22px; }
.qt-overlay .qt-popmsg { position: static; }
.qt-xpart { height: clamp(64px, 9vh, 90px); }
.qt-mslot .qt-pop-xp, .qt-mslot .qt-pop-time { font-size: 28px; }
.qt-mslot .qt-pop-combo { font-size: 30px; }
.qt-moments { min-height: 70px; flex: 1 1 90px; max-height: 160px; }
@keyframes qt-sticker-in { 0% { transform: scale(.3) rotate(-6deg); opacity: 0; } 18% { transform: scale(1.08) rotate(2deg); opacity: 1; } 30% { transform: scale(1) rotate(0); } 82% { transform: scale(1); opacity: 1; } 100% { transform: scale(.92) translateY(-12px); opacity: 0; } }
@keyframes qt-sticker-big { 0% { transform: scale(.2) rotate(-10deg); opacity: 0; } 15% { transform: scale(1.12) rotate(3deg); opacity: 1; } 28% { transform: scale(1) rotate(0); } 85% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.05); opacity: 0; } }
/* the right answer: stays where it is, turns green with a tick */
.qt-good { animation: qt-good .5s ease-out; }
.qt-answer.qt-good::after { content: "✓"; margin-left: 10px; font-weight: 900; }
.qt-answer.is-dim { opacity: .35; transition: opacity .25s; }
@keyframes qt-good { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.7); } 100% { box-shadow: 0 0 0 14px rgba(34,197,94,0); } }
@media (max-height: 760px) { .qt-moments { min-height: 56px; flex-basis: 60px; } .qt-overlay .qt-mcenter { bottom: 18%; height: clamp(170px, 34vh, 260px); } }
@media (prefers-reduced-motion: reduce) { .qt-root *, .qt-root { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; } }
`;
