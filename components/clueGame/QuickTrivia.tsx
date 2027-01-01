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
 * This round is the only one there is (Louis, 2026-12-21: "any triva game has
 * to use my new triva mode"): Weekly Bible Trivia and buddy challenges
 * (ClueChallenge.tsx) and the trivia after a chapter or a study day
 * (ChapterTrivia.tsx) hand it a fixed round with `embed`; live rooms draw the
 * same look from the server's game (LiveRound.tsx). The rules are
 * lib/clueGame/quickStudy.ts.
 *
 * Since 2026-12-20 it is a game of five screens (Louis: "make Bible Buddy
 * Trivia feel like a professionally developed standalone mobile game"):
 * the lobby, the full-screen journey map, the level preview (a sheet), the
 * round and the results. The lobby, map and sheets are drawn by
 * TriviaScreens.tsx; this file keeps the game state and the round. Each
 * screen is a browser history entry, so the phone's back button steps back
 * one screen (and out of a round). The look is triviaCss.ts: midnight and
 * gold, the game's own, no longer the Bible Cover.
 *
 * The cover: the app draws the reader's cover (art and motion) behind every
 * page (components/BibleCoverBackdrop.tsx). The cards sit on top of it; with
 * no cover on, Bible Buddy blue is behind them.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { speedPoints, streakMultiplier, type BankItem, type ClueSelection } from "@/lib/clueGame/engine";
import { LEVEL_PICKER, LEVEL_POINTS, type ClueLevel } from "@/lib/clueGame/types";
import { bookItems, booksWithQuestions, chaptersWithQuestions, loadBook } from "@/lib/clueGame/bank";
import {
  CHAPTER_LEVELS, COMBO_BONUS_MS, COUNT_IN, COUNT_STEP_MS, DOUBLE_XP_ANSWERS, EMPTY_PROGRESS, FREEZE_MS, NEXT_AFTER_RIGHT_MS,
  NEXT_AFTER_WRONG_MS, POWER_UPS, POWER_UP_IDS, PROGRESS_KEY, ROUND_MS, TIME_BONUS_MS, addHeld, inventoryOrder, chapterAfter, chapterDone, doneKey, finishedChapter, hereLevel, bookProgress, chapterKey,
  chapterRound, bookRound, boardOf, journeyLevel, JOURNEY_LEVELS, cleanProgress, drawPowerUp, earnsPowerUp, earnsTime, isMilestone, levelFrom, nextChapter, powerUpArt, powerUpSmall,
  shuffledChoices, spendHeld, starsFor, usable, wrongToRemove, xpFor, type ChapterLevel, type Held, type PowerUpId, type QuickProgress,
} from "@/lib/clueGame/quickStudy";
import { catalogBook, recordChapterTrivia, recordTriviaStarted } from "@/lib/clueGame/recordChapterTrivia";
import { MILESTONE_ART, MOMENT_ART, XP_ART, pickPraise, pickWrong, preloadTriviaArt, type MomentArt } from "@/lib/clueGame/triviaArt";
import { clueSound, primeClueSound, quickSound, startClueMusic } from "@/lib/clueGame/sound";
import { newlyEarned, achievement, type AchievementId } from "@/lib/clueGame/triviaAchievements";
import { calmOn, triviaHaptic } from "@/lib/clueGame/triviaSettings";
import { bookScene } from "@/lib/games/bookScene";
import { clueUserId, trackClue } from "@/lib/clueGame/track";
import { useHearts } from "@/lib/hearts/useHearts";
import { heartSessionRef, clearHeartSessionRef } from "@/lib/hearts/sessionRef";
import HeartMeter from "@/components/games/HeartMeter";
import OutOfHeartsSheet from "@/components/games/OutOfHeartsSheet";
import { askForReviewAfter, countFinishedTriviaGame } from "@/lib/askForReview";
import { availability, fetchLibraryStudies, type LibraryStudy } from "@/lib/libraryCatalog";
import { supabase } from "@/lib/supabaseClient";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { levelLabel, refLabel, shownBankBook } from "./triviaText";
import ChallengeChoices from "./BuddyChallenge";
import { CLUE_CSS } from "./ClueParts";
import {
  AchievementsSheet, HowSheet, JourneyMap, LevelSheet, Lobby, PowerUpsSheet, SettingsSheet, StatsSheet, achievementName, type SheetKind,
  Photo,
} from "./TriviaScreens";
import { BBT_CSS } from "./triviaCss";

type Phase = "home" | "count" | "play" | "end";
/** The screens outside a round. Each one past the lobby is a history entry; a round is one more ("play"). */
type Screen = "lobby" | "map" | "chapters" | "studies";
type Spot = { book: string; chapter: number };
/** What a round is: a chapter at a level, and the study day it came from, if any. */
/** map: started from a book on the journey map, so the results go back there. */
type Source = Spot & { level: ClueLevel; study?: string; journey?: number; map?: boolean };
/** What a fixed round hands back when it ends. */
export type RoundEnd = { right: number; total: number; score: number; answers: Array<{ id: string; correct: boolean }> };
/** A round another screen asks for: it starts at once, and there is no lobby or map around it. */
export type EmbedRound = {
  kind: "chapter" | "challenge";
  /** Its name, on the count-in and the results. */
  label: string;
  src: Source;
  /** The questions (their books are loaded already). */
  pick: (seen: string[]) => BankItem[];
  /** The whole clock. */
  roundMs: number;
  /** Speed points, the leaderboard's score: how long a question pays more than its base. Left out: right answers minus wrong ones. */
  speedMs?: number;
  /** Keep an unfinished round under this key, so a reload or leaving picks it up where it was. */
  saveKey?: string;
  onEnd: (r: RoundEnd) => void;
  /** Left before the end. */
  onExit: () => void;
  doneLabel: string;
  onDone: () => void;
  canReplay?: boolean;
};
type SavedRound = {
  ids: string[]; pos: number; spent: number; msLeft: number; right: number; answered: number; score: number; xp: number; combo: number; bestCombo: number;
  answers: Array<{ id: string; correct: boolean }>; missed: string[]; earned: number;
};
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
  /** The sticker this wrong answer got. */
  wrongArt?: string | null;
  /** Clock time this question has used (speed points). */
  spent: number;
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
  /** The whole clock, the challenge score, and the clock time already used on a question that was picked up again. */
  totalMs: number;
  score: number;
  spent: number;
  /** Power-ups this round earned, and the questions it got wrong (for the results). */
  earned: number;
  missed: BankItem[];
};
type Result = {
  src: Source;
  /** This round finished a chapter that was not done before. */
  newlyDone: boolean;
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
  earned: number;
  missed: BankItem[];
  unlocked: AchievementId[];
  score: number;
};
type Pop = { id: number; kind: "xp" | "combo" | "time" | "lob" | "milestone" | "earned" | "power" | "level" | "shield"; text: string; art?: string | null; pu?: PowerUpId };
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
const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const BOOK_ALIAS: Record<string, string> = { psalm: "psalms", songofsongs: "song-of-solomon", canticles: "song-of-solomon" };

/* ---------- small parts ---------- */

/** Your level and how far into it, in gold. */
function LevelBar({ xp, label }: { xp: number; label?: string }) {
  const t = useT();
  const lv = levelFrom(xp);
  return (
    <div className="qt-levelrow">
      <div className="bbt-docklv">
        <span>{label ?? t("games.quick.levelN", { level: lv.level })}</span>
        <span>
          {lv.into} / {lv.size} XP
        </span>
      </div>
      <div className="bbt-bar" role="progressbar" aria-valuemin={0} aria-valuemax={lv.size} aria-valuenow={lv.into}>
        <span key={lv.level} style={{ width: `${Math.min(100, (lv.into / lv.size) * 100)}%` }} />
      </div>
    </div>
  );
}

/** One power-up card: its picture (or emoji until the art lands), its name, how many you hold. */
function PowerCard({
  id, count, onUse, wobble, size = "big", slotRef, bump, dataId,
}: { id: PowerUpId; count: number; onUse?: () => void; wobble?: boolean; size?: "big" | "small"; slotRef?: (el: HTMLElement | null) => void; bump?: boolean; dataId?: string }) {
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
  const cls = `qt-pc qt-pc-${size} ${art ? "has-art" : ""} ${count ? "is-held" : "is-empty"} ${wobble ? "qt-wobble" : ""} ${bump ? "bbt-got" : ""}`;
  if (!onUse) return <div className={cls} title={`${name}: ${t(`games.quick.puText.${id}` as MessageKey)}`}>{body}</div>;
  return (
    <button type="button" ref={slotRef} data-pu={dataId} className={cls} disabled={!count} aria-label={`${name}, ${count}: ${t(`games.quick.puText.${id}` as MessageKey)}`} onClick={onUse}>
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

export default function QuickTrivia({ preset, onMultiplayer, embed }: { preset?: ClueSelection | null; onMultiplayer?: () => void; embed?: EmbedRound }) {
  const embedRef = useRef(embed);
  embedRef.current = embed;
  const t = useT();
  const books = useMemo(() => booksWithQuestions().map((b) => ({ ...b, chapters: chaptersWithQuestions(b.id) })), []);
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("home");
  const phaseRef = useRef<Phase>("home");
  phaseRef.current = phase;
  const [screen, setScreen] = useState<Screen>("lobby");
  const [sheet, setSheet] = useState<SheetKind | null>(null);
  const [levelSheet, setLevelSheet] = useState<number | null>(null);
  const [calm, setCalm] = useState(false);
  /** A power-up on its way from the middle of the stage to its slot, and the slot that just got one. */
  const [fly, setFly] = useState<{ id: PowerUpId; key: number; x: number; y: number; size: number; dx: number; dy: number } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [got, setGot] = useState<PowerUpId | null>(null);
  /** Earned but its picture has not landed yet: its card keeps the old count until then, so the number only goes up. */
  const [landing, setLanding] = useState<PowerUpId | null>(null);
  const slots = useRef<Partial<Record<PowerUpId, HTMLElement | null>>>({});
  /** Power-ups earned, most recent first, and a tick per earn: the row sorts by it and slides back to show the new one. */
  const [recent, setRecent] = useState<{ ids: PowerUpId[]; tick: number }>({ ids: [], tick: 0 });
  const rowRef = useRef<HTMLDivElement>(null);
  const rowX = useRef(new Map<string, number>());
  const [shownJourney, setShownJourney] = useState<number | null>(null);
  const [progress, setProgress] = useState<QuickProgress>(EMPTY_PROGRESS);
  const progressRef = useRef(progress);
  const [picked, setPicked] = useState<Spot | null>(null);
  const [browse, setBrowse] = useState<string | null>(null);
  const [me, setMe] = useState<{ name: string; avatar: string | null }>({ name: "", avatar: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Game hearts (Supporter project): solo Games-tab rounds cost one heart.
  // Study-guide rounds, weekly trivia and accepted challenges stay free, and
  // everything here is inert while hearts_enforcement is 'off' in game_config.
  const hearts = useHearts("trivia");
  const [noHearts, setNoHearts] = useState(false);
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

  /* ----- screens and the back button ----- */

  // The entries this game pushed, oldest first ("map", "chapters", "studies", "play").
  const stack = useRef<string[]>([]);
  const topEntry = () => stack.current[stack.current.length - 1] ?? null;
  const pushEntry = (name: string) => {
    window.history.pushState({ bbt: name }, "");
    stack.current.push(name);
  };
  const goScreen = (s: Screen) => {
    setSheet(null);
    setLevelSheet(null);
    setScreen(s);
    if (s !== "lobby") pushEntry(s);
  };
  /** Back one screen: the history entry if this game made one, else out to the Games tab. */
  const goBack = () => {
    if (stack.current.length) window.history.back();
    else router.push("/bible-study-games");
  };
  const quitRef = useRef<() => void>(() => {});
  useEffect(() => {
    const onPop = () => {
      if (embedRef.current) return;
      // Where the browser is now: one of our entries, or the lobby under them all.
      const at = (window.history.state as { bbt?: string } | null)?.bbt ?? null;
      const i = at ? stack.current.lastIndexOf(at) : -1;
      stack.current = i >= 0 ? stack.current.slice(0, i + 1) : [];
      const ph = phaseRef.current;
      const r = R.current;
      if ((ph === "play" || ph === "count") && r && !r.over) quitRef.current();
      else if (ph !== "home") setPhase("home");
      setSheet(null);
      setLevelSheet(null);
      const top = stack.current[stack.current.length - 1];
      setScreen(top === "map" || top === "chapters" || top === "studies" ? top : "lobby");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  /** From the results to a screen: back through history when the screen is under us, else straight there. */
  const leaveResults = (target: Screen) => {
    if (target === "lobby" && stack.current.length) {
      window.history.go(-stack.current.length);
      return;
    }
    if (topEntry() === "play") {
      const under = stack.current[stack.current.length - 2];
      if (under === target) {
        window.history.back();
        return;
      }
    }
    setPhase("home");
    goScreen(target);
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
      // A link into a chapter (?book=&chapters=) opens Chapter Trivia on it.
      if (fromPreset) goScreen("chapters");
      setCalm(calmOn());
      setLob(Math.floor(Math.random() * LOB_COUNT));
    }, 0);
    void (async () => {
      const uid = await clueUserId();
      if (!uid) return;
      const { data } = await supabase.from("profile_stats").select("display_name, profile_image_url").eq("user_id", uid).maybeSingle();
      setMe({ name: (data?.display_name as string) || "", avatar: (data?.profile_image_url as string) || null });
    })();
    return () => window.clearTimeout(id);
    // goScreen is a plain function of this render; the preset is what this runs on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  useEffect(() => primeClueSound(), []);

  // The pop-up pictures, loaded before they are needed.
  useEffect(() => {
    preloadTriviaArt(POWER_UP_IDS.map(powerUpArt).filter((x): x is string => !!x));
  }, []);

  // The study guides, the first time their tab opens.
  useEffect(() => {
    if (screen !== "studies" || studies) return;
    let live = true;
    fetchLibraryStudies()
      .then((list) => live && setStudies(list.filter((s) => !availability(s).comingSoon)))
      .catch(() => live && setStudyError(true));
    return () => {
      live = false;
    };
  }, [screen, studies]);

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

  // A game from the lobby on: the app's menu, top bar and report card step aside on every screen.
  const full = phase !== "home";
  useLayoutEffect(() => {
    document.documentElement.classList.add("bb-game-screen");
    return () => document.documentElement.classList.remove("bb-game-screen");
  }, []);
  useLayoutEffect(() => {
    if (!calm) return;
    document.documentElement.classList.add("bbt-calm");
    return () => document.documentElement.classList.remove("bbt-calm");
  }, [calm]);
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

  const pop = useCallback((kind: Pop["kind"], text: string, ms = 900, art?: string | null, pu?: PowerUpId) => {
    const id = (popId.current += 1);
    setPops((list) => [...list.filter((p) => p.kind !== kind), { id, kind, text, art, pu }]);
    window.setTimeout(() => setPops((list) => list.filter((p) => p.id !== id)), ms);
  }, []);

  /* ----- the round ----- */

  /** End of the round: by the clock, by the last question, or (quit) by the X. */
  const finish = useCallback(
    (quit = false) => {
      const r = R.current;
      if (!r || r.over) return;
      r.over = true;
      // The heart session for this round is over: the next solo round mints a
      // new ref and pays again. (A refresh mid-round kept the old ref alive.)
      if (!embedRef.current && !r.src.study) clearHeartSessionRef("trivia-round");
      if (r.timer) window.clearTimeout(r.timer);
      quickSound.timeUp();
      const em = embedRef.current;
      if (em?.saveKey) {
        try {
          window.localStorage.removeItem(em.saveKey);
        } catch {}
      }
      // A challenge's questions come from anywhere, so it has no chapter stars to keep.
      const noStars = em?.kind === "challenge";
      // A book round runs on the clock, so it is scored on what was answered; a chapter round on its 10.
      const book = !!r.src.journey;
      const total = book ? r.answered : r.pool.length;
      const stars = starsFor(r.right, total);
      const key = chapterKey(r.src.book, r.src.chapter, r.src.level);
      const prev = progressRef.current;
      const bestStars = book || noStars ? stars : Math.max(prev.stars[key] || 0, stars);
      const perfect = total > 0 && r.right === total && !quit;
      // Answering all of a chapter's questions marks it done, whatever the score (Louis, 2026-12-22).
      const finished = !book && !noStars && finishedChapter(r.answered, r.pool.length, quit);
      const newlyDone = finished && !chapterDone(prev, r.src.book, r.src.chapter);
      const dk = doneKey(r.src.book, r.src.chapter);
      const nextP: QuickProgress = {
        ...prev,
        xp: prev.xp + r.xp,
        best: Math.max(prev.best, r.right),
        rounds: prev.rounds + 1,
        bestCombo: Math.max(prev.bestCombo, r.bestCombo),
        perfects: prev.perfects + (perfect ? 1 : 0),
        earned: prev.earned + r.earned,
        seen: [...prev.seen.filter((id) => !r.answers.some((a) => a.id === id)), ...r.answers.map((a) => a.id)].slice(-300),
        stars: bestStars && !book && !noStars ? { ...prev.stars, [key]: bestStars } : prev.stars,
        done: finished && !prev.done.includes(dk) ? [...prev.done, dk] : prev.done,
        lastBook: noStars ? prev.lastBook : r.src.book,
      };
      saveProgress(nextP);
      const res: Result = {
        src: r.src,
        newlyDone,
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
        earned: r.earned,
        missed: r.missed,
        unlocked: newlyEarned(prev, nextP),
        score: em && !em.speedMs ? Math.max(0, r.right - (r.answered - r.right)) : r.score,
      };
      setResult(res);
      setChallenge(false);
      setFrozen(false);
      setPhase("end");
      for (let i = 0; i < stars; i += 1) window.setTimeout(() => quickSound.star(i), 700 + i * 380);
      if (res.toLevel > res.fromLevel) window.setTimeout(() => quickSound.levelUp(), 1900);
      trackClue("clue_game_finished", {
        mode: em ? em.kind : book ? "journey" : "quick",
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
      if (em) em.onEnd({ right: r.right, total, score: res.score, answers: r.answers });
      else if (!book && !quit && cat && r.answers.length) {
        void recordChapterTrivia({ bookName: cat.title, bookKey: cat.key, chapter: r.src.chapter, right: r.right, total, answers: r.answers }).catch(() => null);
      }
      askForReviewAfter("trivia_chapter_completed", countFinishedTriviaGame());
    },
    [saveProgress],
  );

  /** Keep an unfinished fixed round (a challenge) so it can be picked up again. */
  const keep = useCallback(() => {
    const key = embedRef.current?.saveKey;
    const r = R.current;
    if (!key || !r || r.over) return;
    const waiting = r.q?.state === "waiting";
    const saved: SavedRound = {
      ids: r.pool.map((q) => q.id), pos: waiting ? r.pos - 1 : r.pos, spent: waiting ? r.q!.spent : 0, msLeft: r.msLeft, right: r.right, answered: r.answered,
      score: r.score, xp: r.xp, combo: r.combo, bestCombo: r.bestCombo, answers: r.answers, missed: r.missed.map((q) => q.id), earned: r.earned,
    };
    writeJson(key, saved);
  }, []);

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
      spent: r.spent,
    };
    r.spent = 0;
    r.last = performance.now();
    force();
  }, [finish]);

  const startRound = async (src: Source) => {
    if (loading) return;
    setError(null);
    setLoading(true);
    await loadBook(src.book).catch(() => null);
    const pool = src.journey
      ? bookRound(bookItems(src.book), progressRef.current.seen, Math.random)
      : chapterRound(bookItems(src.book), src.chapter, src.level, progressRef.current.seen, Math.random);
    if (!pool.length) {
      setLoading(false);
      setError(t("games.quick.noQuestions"));
      return;
    }
    // One heart per solo round. Study-guide rounds are study, not a game, so
    // they are never charged. The sessionStorage ref makes a refresh or
    // reconnect re-send the same ref, which the server answers as already
    // paid — a round is only ever one heart.
    if (!src.study) {
      const gate = await hearts.spend(heartSessionRef("trivia-round"));
      if (!gate.ok) {
        setLoading(false);
        setNoHearts(true);
        return;
      }
    }
    setLoading(false);
    begin(src, pool, ROUND_MS);
  };

  const begin = (src: Source, pool: BankItem[], totalMs: number) => {
    const em = embedRef.current;
    R.current = {
      src, pool, pos: 0, n: 0, q: null, msLeft: totalMs, freezeUntil: 0, last: performance.now(), lastTick: 0,
      combo: 0, bestCombo: 0, right: 0, answered: 0, xp: 0, doubleLeft: 0, shield: false, answers: [], over: false, timer: null,
      earned: 0, missed: [], totalMs, score: 0, spent: 0,
    };
    // A challenge left half way goes on from the question it was on.
    const saved = em?.saveKey ? readJson<SavedRound | null>(em.saveKey, null) : null;
    if (saved && Array.isArray(saved.ids) && saved.ids.join() === pool.map((q) => q.id).join() && saved.msLeft > 0 && saved.pos < pool.length) {
      const { ids: _ids, missed, ...rest } = saved;
      void _ids;
      Object.assign(R.current, rest, { n: saved.pos, missed: pool.filter((q) => (missed || []).includes(q.id)) });
    }
    setSheet(null);
    setLevelSheet(null);
    setFly(null);
    setLanding(null);
    // A round is a history entry of its own, so the back button leaves it (Play again reuses it).
    if (!em && topEntry() !== "play") pushEntry("play");
    setPops([]);
    setFrozen(false);
    setCount(0);
    setPhase("count");
    trackClue("clue_game_started", { mode: em ? em.kind : src.journey ? "journey" : "quick", decks: [src.journey ? src.book : `${src.book}:${src.chapter}`], cards: pool.length, level: src.level });
    // The screen that opened a chapter round has already recorded that.
    if (!em) recordTriviaStarted();
  };
  /** Start (or play again) the round another screen asked for. */
  const startEmbed = () => {
    const em = embedRef.current;
    if (!em) return;
    const pool = em.pick(progressRef.current.seen);
    if (pool.length) begin(em.src, pool, em.roundMs);
    else setError(t("games.quick.noQuestions"));
  };
  useEffect(() => {
    if (!embedRef.current) return;
    // After the saved progress is read (that runs on a 0 ms timer too, queued first).
    const id = window.setTimeout(startEmbed, 10);
    return () => window.clearTimeout(id);
    // Once, when it opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      r.q.spent += dt;
      const sec = Math.ceil(r.msLeft / 1000);
      if (sec <= 5 && sec > 0 && sec !== r.lastTick) {
        r.lastTick = sec;
        quickSound.tick();
      }
      if (Math.floor((r.msLeft + dt) / 1000) !== Math.floor(r.msLeft / 1000)) keep();
      if (r.msLeft <= 0) {
        r.msLeft = 0;
        finish();
      }
      force();
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, finish, keep]);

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
      triviaHaptic("light");
      const speedMs = embed?.speedMs;
      if (speedMs) {
        // The leaderboard's points, as the challenges have always counted them: faster pays more, a streak multiplies.
        const pts = Math.round((speedPoints(speedMs - q.spent, speedMs) * streakMultiplier(r.combo) * (LEVEL_PICKER ? LEVEL_POINTS[q.item.level] ?? 1 : 1)) / 10) * 10;
        r.score += pts;
        pop("xp", `+${pts.toLocaleString(t.locale)}`, 1000);
      } else pop("xp", `+${gain} XP`, 900, XP_ART[gain]);
      if (r.combo >= 3) pop("combo", `🔥 ${r.combo}× ${t("games.quick.combo")}`, 1000);
      if (earnsTime(r.combo)) {
        r.msLeft += COMBO_BONUS_MS;
        pop("time", "+3s");
      }
      let wait = NEXT_AFTER_RIGHT_MS;
      if (earnsPowerUp(r.right)) {
        const { held, got: won } = addHeld(progressRef.current.powerUps, drawPowerUp(Math.random()));
        if (won) {
          // Saved at once (a round that ends now still keeps it); the picture then flies to its slot.
          setHeld(held);
          setRecent((p) => ({ ids: [won, ...p.ids.filter((x) => x !== won)], tick: p.tick + 1 }));
          r.earned += 1;
          window.setTimeout(() => quickSound.earned(), 250);
          triviaHaptic("success");
          // A streak sticker (5, 10 in a row) lands at the same answer: the power-up card waits for it, the clock stays stopped.
          const after = isMilestone(r.combo) ? 1350 : 0;
          window.setTimeout(() => pop("earned", t(`games.quick.pu.${won}` as MessageKey), 1600, powerUpArt(won), won), after);
          wait = Math.max(wait + 500, after + 1500);
          if (!calmOn()) {
            setLanding(won);
            window.setTimeout(() => {
              const slot = slots.current[won]?.getBoundingClientRect();
              const stage = stageRef.current?.getBoundingClientRect();
              if (!slot || !stage) {
                setLanding(null);
                return;
              }
              // It leaves from the middle of the space under the answers, where its card was showing.
              const x = stage.left + stage.width / 2;
              const y = stage.top + stage.height * 0.42;
              setFly({ id: won, key: Date.now(), x, y, size: Math.min(240, Math.max(120, stage.height * 0.65)), dx: slot.left + slot.width / 2 - x, dy: slot.top + slot.height / 2 - y });
              window.setTimeout(() => {
                setFly(null);
                setLanding(null);
                setGot(won);
                window.setTimeout(() => setGot(null), 650);
              }, 760);
            }, after + 1150);
          }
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
      trackClue("clue_game_card", { mode: embed?.kind ?? "quick", card: q.item.id, outcome: "won", points: gain });
      r.timer = window.setTimeout(nextQuestion, wait);
    } else {
      r.combo = 0;
      q.state = "wrong";
      q.wrongArt = pickWrong(Math.random);
      r.missed.push(q.item);
      quickSound.wrong();
      triviaHaptic("medium");
      trackClue("clue_game_card", { mode: embed?.kind ?? "quick", card: q.item.id, outcome: "wrong", points: 0 });
      r.timer = window.setTimeout(nextQuestion, NEXT_AFTER_WRONG_MS);
    }
    keep();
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

  /** The X (or the back button) in a round: with answers it ends and scores, without it just closes. */
  const quit = () => {
    const r = R.current;
    const ph = phaseRef.current;
    if (embed) {
      // Left early: a challenge is kept for later, a chapter round is dropped.
      keep();
      if (r) {
        r.over = true;
        if (r.timer) window.clearTimeout(r.timer);
      }
      embed.onExit();
      return;
    }
    if ((ph === "play" || ph === "count") && r && !r.over) {
      if (r.answered > 0) finish(true);
      else {
        r.over = true;
        if (r.timer) window.clearTimeout(r.timer);
        if (topEntry() === "play") window.history.back();
        else setPhase("home");
      }
      return;
    }
    setPhase("home");
  };
  quitRef.current = quit;

  // Back on the board after a round that moved you on: your photo hops a stone at a time.
  const journeyNow = hereLevel(progress, books);
  useEffect(() => {
    if (phase !== "home" || screen !== "map" || shownJourney === null) return;
    if (shownJourney >= journeyNow) {
      const id = window.setTimeout(() => setShownJourney(null), 0);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      quickSound.hop(shownJourney % 6);
      setShownJourney(shownJourney + 1);
    }, 900);
    return () => window.clearTimeout(id);
  }, [phase, screen, shownJourney, journeyNow]);

  /* ----- drawing ----- */

  const css = <style>{QT_CSS + BBT_CSS}</style>;
  const r = R.current;
  const held = progress.powerUps;
  const dock = inventoryOrder(held, recent.ids);
  const dockKey = dock.join(",");
  // A card that changes place slides there instead of jumping, and taps wait until it has landed,
  // so a moving card is never pressed by accident.
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const before = rowX.current;
    const after = new Map<string, number>();
    let moved = false;
    for (const el of Array.from(row.children) as HTMLElement[]) {
      const id = el.dataset.pu;
      if (!id) continue;
      after.set(id, el.offsetLeft);
      const was = before.get(id);
      if (was === undefined || was === el.offsetLeft || calmOn()) continue;
      moved = true;
      el.animate([{ transform: `translateX(${was - el.offsetLeft}px)` }, { transform: "none" }], { duration: 450, easing: "cubic-bezier(.3,1.2,.5,1)" });
    }
    rowX.current = after;
    if (!moved) return;
    row.classList.add("is-moving");
    const id = window.setTimeout(() => row.classList.remove("is-moving"), 460);
    return () => window.clearTimeout(id);
  }, [dockKey]);
  // A new one is always in sight: the row slides back to the front, where it now sits.
  useEffect(() => {
    if (recent.tick) rowRef.current?.scrollTo({ left: 0, behavior: calmOn() ? "auto" : "smooth" });
  }, [recent.tick]);
  const sheets = (
    <>
      {sheet === "settings" ? <SettingsSheet onClose={() => setSheet(null)} onCalm={setCalm} /> : null}
      {sheet === "powerups" ? <PowerUpsSheet held={held} onClose={() => setSheet(null)} /> : null}
      {sheet === "achievements" ? <AchievementsSheet progress={progress} onClose={() => setSheet(null)} /> : null}
      {sheet === "stats" ? <StatsSheet progress={progress} onClose={() => setSheet(null)} /> : null}
      {sheet === "how" ? <HowSheet onClose={() => setSheet(null)} /> : null}
    </>
  );
  const playLevel = (level: number) => {
    const b = books[level - 1];
    if (b) void startRound({ book: b.id, chapter: 0, level: "beginner", journey: level });
  };

  if (phase === "home" && embed) {
    return (
      <div className="qt-root qt-full">
        {css}
        {error ? (
          <div className="m-auto text-center">
            <p className="bbt-error">{error}</p>
            <button type="button" className="bbt-btn mt-4" onClick={embed.onExit}>
              {t("games.quick.back")}
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  if (phase === "home") {
    const shownBook = bookOf(browse ?? spot.book) ?? books[0];
    const shown = Math.min(shownJourney ?? journeyNow, journeyNow);
    const pageHead = (title: string) => (
      <header className="bbt-pagehead">
        <button type="button" className="bbt-round" aria-label={t("games.quick.back")} onClick={goBack}>
          ←
        </button>
        <h1>{title}</h1>
        <button type="button" className="bbt-round" aria-label={t("games.bbt.settings")} onClick={() => setSheet("settings")}>
          ⚙
        </button>
      </header>
    );
    return (
      <div className="qt-root">
        {css}
        {screen === "map" ? (
          <JourneyMap
            books={books}
            xp={progress.xp}
            progress={progress}
            shown={shown}
            me={me}
            loading={loading}
            error={levelSheet ? null : error}
            onBack={goBack}
            onSettings={() => setSheet("settings")}
            onOpenLevel={(level) => {
              setError(null);
              setLevelSheet(level);
            }}
          />
        ) : screen === "chapters" ? (
          <div className="bbt-screen">
            {pageHead(t("games.bbt.chapterTitle"))}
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
          </div>
        ) : screen === "studies" ? (
          <div className="bbt-screen">
            {pageHead(t("games.quick.tabStudies"))}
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
          </div>
        ) : (
          <Lobby
            me={me}
            progress={progress}
            books={books}
            chapterScene={bookScene(spot.book, spot.chapter).phone}
            onBack={goBack}
            onJourney={() => goScreen("map")}
            onChapters={() => goScreen("chapters")}
            onStudies={() => goScreen("studies")}
            onMulti={() => onMultiplayer?.()}
            onSheet={setSheet}
          />
        )}
        {levelSheet ? (
          <LevelSheet
            key={levelSheet}
            level={levelSheet}
            books={books}
            progress={progress}
            here={journeyNow}
            loading={loading}
            error={error}
            onClose={() => setLevelSheet(null)}
            onPlayChapter={(chapter, level) => {
              const b = books[levelSheet - 1];
              if (b) void startRound({ book: b.id, chapter, level, map: true });
            }}
            onPlayMix={() => playLevel(levelSheet)}
          />
        ) : null}
        {hearts.state?.enforced ? (
          <div className="pointer-events-none fixed bottom-24 left-0 right-0 z-[60] flex justify-center">
            <HeartMeter hearts={hearts} compact />
          </div>
        ) : null}
        <OutOfHeartsSheet hearts={hearts} open={noHearts} onClose={() => setNoHearts(false)} />
        {sheets}
      </div>
    );
  }

  if (phase === "end" && result) {
    const cards = result.answers.slice(0, 10);
    const won = cards.filter((c) => c.correct).length;
    const journey = result.src.journey;
    const after = !embed && (result.stars > 0 || result.newlyDone) && !result.src.study && !journey ? chapterAfter(books, result.src.book, result.src.chapter) : null;
    const replay = (level: ClueLevel) => void startRound({ ...result.src, level });
    const answered = result.answers.length;
    const wrong = answered - result.right;
    const accuracy = answered ? Math.round((result.right / answered) * 100) : 0;
    const title = result.right === result.total && result.total > 0 ? t("games.quick.perfect") : t("games.quick.roundDone");
    const momentKey: MomentArt | null =
      result.right === result.total && result.total > 0 ? "perfect"
      : result.newBest ? "new_best"
      : result.toLevel > result.fromLevel ? "level_up"
      : !journey && (result.stars > 0 || result.newlyDone) && embed?.kind !== "challenge" ? "chapter_done"
      : null;
    const art = momentKey ? MOMENT_ART[momentKey] : null;
    const lvNow = levelFrom(progress.xp);
    const playedBook = bookOf(result.src.book);
    const bookNow = playedBook ? bookProgress(progress, playedBook) : { done: 0, total: 0 };
    const backTo: Screen = journey || result.src.map ? "map" : result.src.study ? "studies" : "chapters";
    const cells: Array<[string, string | number, string]> = [
      [t("games.bbt.correct"), result.right, "is-good"],
      [t("games.bbt.wrong"), wrong, wrong ? "is-bad" : ""],
      [t("games.bbt.accuracy"), `${accuracy}%`, ""],
      [t("games.bbt.xpEarned"), `+${result.xp}`, "is-gold"],
      [t("games.bbt.highCombo"), result.bestCombo, ""],
      [t("games.bbt.puEarned"), result.earned, result.earned ? "is-gold" : ""],
    ];
    return (
      <div className="qt-root qt-full qt-scroll">
        {css}
        <div className="bbt-results">
          {art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={art} alt={title} className="qt-endsticker" />
          ) : null}
          <p className="bbt-restitle">{title}</p>
          <p className="bbt-ressub">
            {result.src.study ? `${result.src.study} · ` : ""}
            {embed ? embed.label : journey ? t("games.quick.journeyLevel", { level: journey, book: shownBankBook(t, result.src.book) }) : `${chapterName(result.src)} · ${levelLabel(t, result.src.level)}`}
          </p>
          <div className="qt-stars" aria-label={t("games.quick.stars", { count: result.stars })}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={`qt-star ${i === 1 ? "is-mid" : ""} ${i < result.stars ? "is-on" : ""}`} style={{ animationDelay: `${0.7 + i * 0.38}s` }}>
                ★
              </span>
            ))}
          </div>
          {embed?.kind === "challenge" ? (
            <p className="bbt-score">
              ⭐ <b>{result.score.toLocaleString(t.locale)}</b>
            </p>
          ) : null}
          <div className="bbt-resgrid">
            {cells.map(([label, value, tone], i) => (
              <div key={label} className={`bbt-rescell ${tone}`} style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
          {result.unlocked.length ? (
            <section className="bbt-rescard">
              <p className="bbt-eyebrow">🏆 {t("games.bbt.unlocked")}</p>
              <div className="bbt-resach">
                {result.unlocked.map((id, i) => {
                  const a = achievement(id);
                  return (
                    <div key={id} style={{ animationDelay: `${0.5 + i * 0.15}s` }}>
                      {a.art ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={a.art} alt="" />
                      ) : null}
                      {achievementName(t, a).name}
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}
          <section className="bbt-rescard">
            <div className="bbt-progline">
              <span>{shownBankBook(t, result.src.book)}</span>
              <span>{t("games.bbt.chaptersOf", { done: bookNow.done, total: bookNow.total })}</span>
            </div>
            <div className="bbt-bar">
              <span style={{ width: `${bookNow.total ? Math.round((bookNow.done / bookNow.total) * 100) : 0}%` }} />
            </div>
            {result.newlyDone ? (
              <p className="qt-newbest">✓ {t("games.bbt.chapterMarked", { chapter: chapterName(result.src) })}</p>
            ) : result.toLevel > result.fromLevel ? (
              <p className="qt-newbest">{t("games.quick.levelUp", { level: result.toLevel })}</p>
            ) : !journey && !embed && !chapterDone(progress, result.src.book, result.src.chapter) ? (
              <p className="bbt-small">{t("games.bbt.notFinished")}</p>
            ) : null}
            {result.bestStars > result.stars ? (
              <p className="bbt-small">
                {t("games.quick.yourBest")} <Stars n={result.bestStars} small />
              </p>
            ) : null}
          </section>
          {result.missed.length ? (
            <section className="bbt-rescard">
              <p className="bbt-eyebrow">📖 {t("games.bbt.readAgain")}</p>
              <div className="bbt-missed">
                {result.missed.slice(0, 3).map((q) => (
                  <p key={q.id}>
                    {q.question} <b>{q.answerText}</b> · {refLabel(t, q.ref)}
                  </p>
                ))}
              </div>
            </section>
          ) : null}
          {embed ? (
            <div className="bbt-btns">
              <button type="button" className="bbt-btn is-gold" onClick={embed.onDone}>
                {embed.doneLabel}
              </button>
              {embed.canReplay ? (
                <button type="button" className="bbt-btn" onClick={startEmbed}>
                  ↻ {t("games.quick.playAgain")}
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="bbt-btns" style={embed ? { display: "none" } : undefined}>
            {after ? (
              <button
                type="button"
                className="bbt-btn is-gold"
                disabled={loading}
                onClick={() => {
                  choose(after);
                  void startRound({ ...after, level: "beginner", map: result.src.map });
                }}
              >
                {t("games.quick.nextChapter", { chapter: chapterName(after) })} ▸
              </button>
            ) : (
              <button type="button" className="bbt-btn is-gold" disabled={loading} onClick={() => replay(result.src.level)}>
                ↻ {t("games.quick.playAgain")}
              </button>
            )}
            <div className="bbt-btnrow">
              {after ? (
                <button type="button" className="bbt-btn" disabled={loading} onClick={() => replay(result.src.level)}>
                  ↻ {t("games.quick.playAgain")}
                </button>
              ) : !journey && result.src.level === "beginner" ? (
                <button type="button" className="bbt-btn" disabled={loading} onClick={() => replay("medium")}>
                  ▶ {levelLabel(t, "medium")}
                </button>
              ) : null}
              <button type="button" className="bbt-btn" onClick={() => leaveResults(backTo)}>
                {journey ? `🗺️ ${t("games.bbt.continueJourney")}` : `← ${t("games.quick.done")}`}
              </button>
              <button type="button" className="bbt-btn" onClick={() => leaveResults("lobby")}>
                🏠 {t("games.bbt.toLobby")}
              </button>
            </div>
          </div>
          {cards.length >= 5 && !journey && embed?.kind !== "challenge" ? (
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
              <button type="button" className="bbt-btn" onClick={() => setChallenge(true)}>
                ⚔️ {t("games.quick.challenge")}
              </button>
            )
          ) : null}
        </div>
      </div>
    );
  }

  // The count-in and the round, on one light card like Pflege's.
  const q = r?.q;
  const ms = r?.msLeft ?? ROUND_MS;
  const secs = Math.max(0, Math.ceil(ms / 1000));
  const correct = q ? q.order.indexOf(q.item.answer) : -1;
  const short = q ? q.order.every((i) => q.item.choices[i].length <= 44) : true;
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
          <span className="qt-xp">{embed?.speedMs ? `⭐ ${(r?.score ?? 0).toLocaleString(t.locale)}` : `${progress.xp + (r?.xp ?? 0)} XP`}</span>
        </div>
        <div className={`qt-clockrow ${secs <= 10 && !frozen ? "is-low" : ""} ${frozen ? "is-frozen" : ""}`}>
          <span className="qt-clockicon" aria-hidden="true">
            {frozen ? "☀️" : "⏱"}
          </span>
          <div className="qt-clock">
            <span className="qt-clockfill" style={{ width: `${Math.min(100, (ms / (r?.totalMs ?? ROUND_MS)) * 100)}%` }} />
          </div>
          <span className="qt-clocknum">{clock(ms)}</span>
        </div>

        <div className={`qt-stage ${phase === "play" && short ? "is-roomy" : ""}`}>
          {phase === "count" || !q ? (
            <div className="qt-countwrap">
              {r ? (
                <p className="qt-ref">
                  {embed ? embed.label : r.src.journey ? shownBankBook(t, r.src.book) : `${chapterName(r.src)} · ${levelLabel(t, r.src.level)}`}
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
                {r!.src.journey || embed ? `${chapterName({ book: q!.item.book, chapter: q!.item.chapter })} · ${levelLabel(t, q!.item.level)}` : `${chapterName(r!.src)} · ${levelLabel(t, r!.src.level)}`}
              </p>
              <p key={`q${r?.n}`} className="qt-qtext qt-rein">
                {q.item.question}
              </p>
              <div className={`qt-answers ${short ? "is-grid" : ""}`}>
                {q.order.map((choice, d) => {
                  if (q.gone.includes(d)) return <span key={d} className="qt-answer is-gap" aria-hidden="true" />;
                  const leaving = q.leaving?.idx.includes(d) ? `qt-pu-${q.leaving.kind}` : "";
                  const isRight = d === correct;
                  // After an answer, like Pflege: the right one turns green, every wrong one red, and the
                  // wrong ones leave one after another, in this question's own way (q.exit). A wrong pick shakes first.
                  const out = q.state !== "waiting" && !isRight;
                  const outIndex = q.order.slice(0, d).filter((_, k) => k !== correct && !q.gone.includes(k)).length;
                  let cls = "";
                  if (q.state === "right") cls = isRight ? "is-right qt-good" : "is-wrong bbt-out";
                  if (q.state === "wrong") cls = isRight ? "is-right" : `is-wrong bbt-out ${d === q.picked ? "is-picked" : ""}`;
                  if (q.shake === d) cls = "is-wrong qt-shake";
                  const outStyle = out
                    ? ({ "--exit": `qt-ab-${q.exit}`, "--d": `${(q.state === "right" ? 0.2 : d === q.picked ? 0.6 : 0.45) + outIndex * 0.08}s` } as React.CSSProperties)
                    : undefined;
                  return (
                    <button
                      key={d}
                      type="button"
                      className={`qt-answer ${cls} ${leaving} ${q.state === "waiting" && !leaving && q.shake !== d ? `qt-idle-${(r?.n ?? 0) % 4}` : ""}`}
                      style={outStyle ?? { animationDelay: q.state === "waiting" && !leaving ? `${d * 0.12}s` : undefined }}
                      disabled={q.state !== "waiting" || !!leaving}
                      onClick={() => pick(d)}
                    >
                      {q.item.choices[choice]}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* The stage: every moment lands here, under the answers, never on the question. The middle is
            for the big ones (praise, streaks, level up, power-ups: a picture once its art is in); the
            corners for +XP, +time and the combo. */}
        <div className="qt-moments" aria-live="polite" ref={stageRef}>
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
          {/* The big moments fill this space under the answers and never cover them
              (Louis, 2026-12-20: "it should be room in the space under the 4 answers for the pop ups"). */}
          <div className="qt-overlay">
            {(() => {
              const c = CENTER_ORDER.map((k) => pops.find((p) => p.kind === k)).find(Boolean);
              if (!c && q?.state === "wrong") {
                const art = q.wrongArt;
                return (
                  <span className="qt-mcenter">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {art ? <img src={art} alt={t("games.quick.notThisTime")} className="bbt-wrongart" /> : <span className="bbt-nottime">{t("games.quick.notThisTime")}</span>}
                  </span>
                );
              }
              if (!c) return null;
              const text = c.kind === "lob" ? t(`games.quick.lob.${lob}` as MessageKey) : c.text;
              return (
                <span key={c.id} className={`qt-mcenter qt-mcenter-${c.kind}`}>
                  {c.kind === "earned" && c.art && c.pu ? (
                    <span className="bbt-earncard">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.art} alt={text} />
                      <span className="bbt-gotnote">{t("games.bbt.gotPowerUp")}</span>
                      <p>
                        {text}: {t(`games.quick.puText.${c.pu}` as MessageKey)}
                      </p>
                    </span>
                  ) : c.art ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.art} alt={text} className={`qt-sticker ${c.kind === "milestone" || c.kind === "level" ? "is-big" : ""}`} />
                  ) : (
                    <span className={`qt-popmsg qt-pop-${c.kind}`}>{text}</span>
                  )}
                </span>
              );
            })()}
          </div>
        </div>
      </div>
      {/* The dock: the live XP bar and the seven power-ups, always at hand above the phone's edge. */}
      <div className="bbt-dock">
        {/* After a wrong answer the power-ups have nothing to do: the why goes here, and the picture gets all the room above. */}
        {phase === "play" && q?.state === "wrong" ? (
          <button type="button" className="bbt-why" onClick={skipWait}>
            {q.item.explanation ? <span>{q.item.explanation}</span> : <span>{t("games.quick.rightWas", { answer: q.item.answerText })}</span>}
            <em>
              {refLabel(t, q.item.ref)} · {t("games.quick.tapNext")}
            </em>
          </button>
        ) : null}
        <LevelBar
          xp={progress.xp + (r?.xp ?? 0)}
          label={t("games.quick.journeyLevel", {
            level: levelFrom(progress.xp + (r?.xp ?? 0)).level,
            book: shownBankBook(t, r?.src.book ?? ""),
          })}
        />
        {/* One row you swipe (Louis, 2026-12-22): what you hold first, the newest at the front, the greyed ones after. */}
        <div className="qt-inventory bbt-row" aria-label={t("games.quick.powerUps")} ref={rowRef}>
          {dock.map((id) => (
            <PowerCard
              key={id}
              dataId={id}
              id={id}
              // While a new one is still flying in, its slot shows the count before it lands.
              count={Math.max(0, (held[id] || 0) - (landing === id ? 1 : 0))}
              wobble={wobble === id}
              bump={got === id}
              slotRef={(el) => {
                slots.current[id] = el;
              }}
              onUse={() => firePowerUp(id)}
            />
          ))}
        </div>
      </div>
      {fly ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={fly.key} src={powerUpArt(fly.id) ?? ""} alt="" className="bbt-fly" style={{ left: fly.x, top: fly.y, width: fly.size, height: fly.size, "--fx": `${fly.dx}px`, "--fy": `${fly.dy}px` } as React.CSSProperties} />
      ) : null}

      {stone ? <span className="qt-stone" aria-hidden="true" /> : null}
      {frozen ? <div className="qt-sunglow" aria-hidden="true" /> : null}
    </div>
  );
}

/* ---------- the look ---------- */

export const QT_CSS = `
.qt-root { --qt-navy: #15215E; --qt-blue: #0056FD; --qt-card: #F6F8FC; --qt-line: #E3E9F3; --qt-muted: #8A94A8;
  color: var(--qt-navy); font-weight: 700; -webkit-tap-highlight-color: transparent; }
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
