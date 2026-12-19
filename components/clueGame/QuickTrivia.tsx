"use client";
/* The round is a game loop: its state lives in a ref (R) that tap handlers and
   the clock change, and a tick redraws it. The React Compiler rules below
   cannot tell those handlers from render and flag them; nothing impure runs
   while drawing (the frozen clock is read in the tick, not in render). */
/* eslint-disable react-hooks/purity, react-hooks/immutability */

/**
 * Bible Trivia, Quick Study style (Louis, 2026-12-19): the solo game, rebuilt
 * after Pflege auf Deutsch's Quick Study (study-buddy repo,
 * src/components/QuickStudy.jsx) - "basic but simple", in the reader's own
 * Bible Cover, and with no hearts: learning is unlimited.
 *
 * Home (your level, your journey, Play) → the board (the books of the Bible
 * as stops, your photo on the current one) → a 60-second round (count-in,
 * combo, power-ups) → the end of the round (stars, XP) → back to the board,
 * where your photo hops on if you levelled up.
 *
 * It replaces the old solo flow (setup page → ten 10-second questions).
 * Multiplayer rooms, challenges, Chapter Trivia and Weekly Bible Trivia keep
 * their own screens. The rules are lib/clueGame/quickStudy.ts.
 *
 * The cover: the app already draws the reader's cover (art and motion) behind
 * every page (components/BibleCoverBackdrop.tsx). Everything here is
 * see-through over it and coloured with the cover's tokens (--bb-cover-*),
 * with Bible Buddy blue when no cover is on.
 */

import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import Link from "next/link";
import type { BankItem, ClueSelection } from "@/lib/clueGame/engine";
import { booksWithQuestions, bookItems, chaptersWithQuestions, loadBook } from "@/lib/clueGame/bank";
import { LEVEL_PICKER, SELECTION_LEVELS, type ClueSelectionLevel } from "@/lib/clueGame/types";
import {
  COMBO_BONUS_MS, COUNT_IN, COUNT_STEP_MS, DOUBLE_XP_ANSWERS, EMPTY_PROGRESS, FREEZE_MS, NEXT_AFTER_RIGHT_MS,
  NEXT_AFTER_WRONG_MS, POWER_UPS, PROGRESS_KEY, RETRY_AFTER, ROUND_MS, SLOTS, TIME_BONUS_MS, boardFor, cleanProgress,
  drawPowerUp, earnsPowerUp, earnsTime, isMilestone, journeyIndex, levelFrom, orderPool, poolFor, shuffledChoices,
  starsFor, usable, wrongToRemove, xpFor, type PowerUpId, type QuickProgress,
} from "@/lib/clueGame/quickStudy";
import { clueSound, primeClueSound, quickSound, setMusicOn, setSoundOn, soundOn, startClueMusic } from "@/lib/clueGame/sound";
import { clueUserId, trackClue } from "@/lib/clueGame/track";
import { askForReviewAfter, countFinishedTriviaGame } from "@/lib/askForReview";
import { supabase } from "@/lib/supabaseClient";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { levelLabel, refLabel, shownBankBook, shownBook } from "./triviaText";
import ChallengeChoices from "./BuddyChallenge";
import { CLUE_CSS } from "./ClueParts";

type Settings = { level: ClueSelectionLevel; book: string; chapters: number[] | "all" };
const SETTINGS_KEY = "bb:quick-trivia:settings";
const JOURNEY = "journey";
const DEFAULT_SETTINGS: Settings = { level: "beginner", book: JOURNEY, chapters: "all" };

type Phase = "home" | "board" | "count" | "play" | "end";
type Leaving = { idx: number[]; kind: PowerUpId };
type Question = {
  item: BankItem;
  order: number[];
  gone: number[];
  leaving: Leaving | null;
  picked: number | null;
  shake: number | null;
  state: "waiting" | "right" | "wrong";
  retry: boolean;
  exit: string;
};
type Round = {
  book: string;
  pool: BankItem[];
  pos: number;
  retry: Array<{ item: BankItem; at: number }>;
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
  firstTry: Array<{ id: string; right: boolean }>;
  shown: string[];
  over: boolean;
  timer: number | null;
};
type Result = {
  right: number;
  answered: number;
  xp: number;
  stars: number;
  newBest: boolean;
  bestCombo: number;
  fromLevel: number;
  toLevel: number;
  book: string;
  firstTry: Array<{ id: string; right: boolean }>;
  roundId: string;
};
type Pop = { id: number; kind: "xp" | "combo" | "time" | "lob" | "milestone" | "earned" | "power" | "level" | "shield"; text: string };

const EXITS = ["fall", "shrink", "left", "spin", "up", "tip"];
const LOB_COUNT = 8;
const STOP_POS: Array<[number, number]> = [[50, 88], [25, 75], [72, 62], [30, 48], [70, 35], [32, 21], [55, 9]];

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

function cleanSettings(raw: unknown): Settings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const level: ClueSelectionLevel = SELECTION_LEVELS.includes(r.level as ClueSelectionLevel) ? (r.level as ClueSelectionLevel) : "beginner";
  const book = typeof r.book === "string" && (r.book === JOURNEY || chaptersWithQuestions(r.book).length) ? r.book : JOURNEY;
  const have = book === JOURNEY ? new Set<number>() : new Set(chaptersWithQuestions(book));
  const chapters = Array.isArray(r.chapters) ? r.chapters.map(Number).filter((n) => have.has(n)) : [];
  return { level, book, chapters: chapters.length && chapters.length < have.size ? chapters : "all" };
}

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

function XpBar({ into, size }: { into: number; size: number }) {
  return (
    <div className="qt-xpbar" role="progressbar" aria-valuemin={0} aria-valuemax={size} aria-valuenow={into}>
      <span style={{ width: `${Math.min(100, (into / size) * 100)}%` }} />
    </div>
  );
}

/* ---------- options: level and what to play ---------- */

function Options({ settings, onSave, onClose }: { settings: Settings; onSave: (s: Settings) => void; onClose: () => void }) {
  const t = useT();
  const [s, setS] = useState<Settings>(settings);
  const books = booksWithQuestions();
  const chapters = s.book === JOURNEY ? [] : chaptersWithQuestions(s.book);
  const picked = s.chapters === "all" ? [] : s.chapters;
  const toggle = (n: number) => {
    const list = picked.includes(n) ? picked.filter((x) => x !== n) : [...picked, n].sort((a, b) => a - b);
    setS({ ...s, chapters: list.length && list.length < chapters.length ? list : "all" });
  };
  return (
    <div className="qt-sheetwrap" role="dialog" aria-modal="true" aria-label={t("games.quick.options")} onClick={onClose}>
      <div className="qt-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="qt-sheethead">
          <h2>{t("games.quick.options")}</h2>
          <button type="button" className="qt-icon" aria-label={t("games.quick.close")} onClick={onClose}>✕</button>
        </div>
        {LEVEL_PICKER ? (
          <>
            <p className="qt-label">{t("games.quick.level")}</p>
            <div className="qt-tabs">
              {SELECTION_LEVELS.map((lv) => (
                <button key={lv} type="button" className={s.level === lv ? "is-on" : ""} onClick={() => setS({ ...s, level: lv })}>
                  {levelLabel(t, lv)}
                </button>
              ))}
            </div>
          </>
        ) : null}
        <p className="qt-label">{t("games.quick.whatToPlay")}</p>
        <div className="qt-tabs">
          <button type="button" className={s.book === JOURNEY ? "is-on" : ""} onClick={() => setS({ ...s, book: JOURNEY, chapters: "all" })}>
            {t("games.quick.journey")}
          </button>
          <button
            type="button"
            className={s.book !== JOURNEY ? "is-on" : ""}
            onClick={() => s.book === JOURNEY && setS({ ...s, book: books[0]?.id || "genesis", chapters: "all" })}
          >
            {t("games.quick.pickBook")}
          </button>
        </div>
        {s.book === JOURNEY ? (
          <p className="qt-note">{t("games.quick.journeyNote")}</p>
        ) : (
          <>
            <select className="qt-select" value={s.book} aria-label={t("games.quick.pickBook")} onChange={(e) => setS({ ...s, book: e.target.value, chapters: "all" })}>
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {shownBook(t, b.name)}
                </option>
              ))}
            </select>
            <p className="qt-note">{picked.length ? t("games.quick.someChapters") : t("games.quick.allChapters")}</p>
            <div className="qt-chapters">
              {chapters.map((n) => (
                <button key={n} type="button" className={picked.includes(n) ? "is-on" : ""} aria-pressed={picked.includes(n)} onClick={() => toggle(n)}>
                  {n}
                </button>
              ))}
            </div>
          </>
        )}
        <button
          type="button"
          className="qt-btn qt-btn-warm mt-4"
          onClick={() => {
            onSave(s);
            onClose();
          }}
        >
          {t("games.quick.save")}
        </button>
      </div>
    </div>
  );
}

/* ---------- the game ---------- */

export default function QuickTrivia({ preset, onMultiplayer }: { preset?: ClueSelection | null; onMultiplayer: () => void }) {
  const t = useT();
  const books = booksWithQuestions();
  const [phase, setPhase] = useState<Phase>("home");
  const [progress, setProgress] = useState<QuickProgress>(EMPTY_PROGRESS);
  const progressRef = useRef(progress);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [me, setMe] = useState<{ name: string; avatar: string | null }>({ name: "", avatar: null });
  const [options, setOptions] = useState(false);
  const [how, setHow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [challenge, setChallenge] = useState(false);
  const [shownLevel, setShownLevel] = useState(1);
  const [pops, setPops] = useState<Pop[]>([]);
  const [wobble, setWobble] = useState<number | null>(null);
  const [bolt, setBolt] = useState(false);
  const [snow, setSnow] = useState(false);
  const [lob, setLob] = useState(0);
  const [frozen, setFrozen] = useState(false);
  const R = useRef<Round | null>(null);
  const [, force] = useReducer((x: number) => x + 1, 0);
  const popId = useRef(0);

  const level = levelFrom(progress.xp);
  const journeyBook = books[journeyIndex(level.level, books.length)];
  const playBook = settings.book === JOURNEY ? journeyBook?.id || "genesis" : settings.book;
  const playName = shownBook(t, books.find((b) => b.id === playBook)?.name || playBook);

  // Saved progress, options and your photo.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const p = cleanProgress(readJson(PROGRESS_KEY, EMPTY_PROGRESS));
      progressRef.current = p;
      setProgress(p);
      setShownLevel(levelFrom(p.xp).level);
      const saved = preset
        ? cleanSettings({ level: preset.level, book: preset.book, chapters: preset.chapters })
        : cleanSettings(readJson(SETTINGS_KEY, DEFAULT_SETTINGS));
      setSettings(saved);
      if (preset) writeJson(SETTINGS_KEY, saved);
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

  const pop = useCallback((kind: Pop["kind"], text: string, ms = 900) => {
    const id = (popId.current += 1);
    setPops((list) => [...list.filter((p) => p.kind !== kind), { id, kind, text }]);
    window.setTimeout(() => setPops((list) => list.filter((p) => p.id !== id)), ms);
  }, []);

  /* ----- the round ----- */

  const finish = useCallback(() => {
    const r = R.current;
    if (!r || r.over) return;
    r.over = true;
    if (r.timer) window.clearTimeout(r.timer);
    quickSound.timeUp();
    const prev = progressRef.current;
    const next: QuickProgress = {
      ...prev,
      xp: prev.xp + r.xp,
      best: Math.max(prev.best, r.right),
      rounds: prev.rounds + 1,
      seen: [...prev.seen.filter((id) => !r.shown.includes(id)), ...r.shown].slice(-300),
    };
    saveProgress(next);
    const res: Result = {
      right: r.right,
      answered: r.answered,
      xp: r.xp,
      stars: starsFor(r.right, r.answered),
      newBest: r.right > prev.best && prev.rounds > 0,
      bestCombo: r.bestCombo,
      fromLevel: levelFrom(prev.xp).level,
      toLevel: levelFrom(next.xp).level,
      book: r.book,
      firstTry: r.firstTry,
      roundId: newRoundId(),
    };
    setResult(res);
    setChallenge(false);
    setPhase("end");
    for (let i = 0; i < res.stars; i += 1) window.setTimeout(() => quickSound.star(i), 700 + i * 380);
    trackClue("clue_game_finished", { mode: "quick", decks: [r.book], score: r.xp, won: r.right, cards: r.answered, stars: res.stars, combo: r.bestCombo });
    askForReviewAfter("trivia_chapter_completed", countFinishedTriviaGame());
  }, [saveProgress]);

  const nextQuestion = useCallback(() => {
    const r = R.current;
    if (!r || r.over) return;
    r.timer = null;
    if (r.msLeft <= 0) return finish();
    r.n += 1;
    let item: BankItem;
    let retry = false;
    const due = r.retry.findIndex((x) => x.at <= r.n);
    if (due >= 0) {
      item = r.retry.splice(due, 1)[0].item;
      retry = true;
    } else {
      if (r.pos >= r.pool.length) {
        r.pool = orderPool(r.pool, [], Math.random);
        r.pos = 0;
      }
      item = r.pool[r.pos];
      r.pos += 1;
    }
    if (!r.shown.includes(item.id)) r.shown.push(item.id);
    r.q = {
      item,
      order: shuffledChoices(Math.random),
      gone: [],
      leaving: null,
      picked: null,
      shake: null,
      state: "waiting",
      retry,
      exit: EXITS[Math.floor(Math.random() * EXITS.length)],
    };
    r.last = performance.now();
    force();
  }, [finish]);

  const startRound = async () => {
    if (loading) return;
    setError(null);
    setLoading(true);
    await loadBook(playBook).catch(() => null);
    setLoading(false);
    const pool = orderPool(poolFor(bookItems(playBook), settings.level, settings.book === JOURNEY ? "all" : settings.chapters), progressRef.current.seen, Math.random);
    if (!pool.length) {
      setError(t("games.quick.noQuestions"));
      return;
    }
    R.current = {
      book: playBook, pool, pos: 0, retry: [], n: 0, q: null, msLeft: ROUND_MS, freezeUntil: 0, last: performance.now(), lastTick: 0,
      combo: 0, bestCombo: 0, right: 0, answered: 0, xp: 0, doubleLeft: 0, shield: false, firstTry: [], shown: [], over: false, timer: null,
    };
    setPops([]);
    setCount(0);
    setPhase("count");
    trackClue("clue_game_started", { mode: "quick", decks: [playBook], cards: 0 });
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
    if (!q.retry && !r.firstTry.some((f) => f.id === q.item.id)) r.firstTry.push({ id: q.item.id, right });

    if (!right && r.shield) {
      // Second Chance: the mistake is forgiven, that answer goes, try again.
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
      pop("xp", `+${gain} XP`);
      if (r.combo >= 3) pop("combo", `🔥 ${r.combo}× ${t("games.quick.combo")}`, 1000);
      if (earnsTime(r.combo)) {
        r.msLeft += COMBO_BONUS_MS;
        pop("time", "+3s");
      }
      let wait = NEXT_AFTER_RIGHT_MS;
      if (earnsPowerUp(r.right)) {
        const inv = progressRef.current.powerUps;
        if (inv.length < SLOTS) {
          const id = drawPowerUp(Math.random());
          saveProgress({ ...progressRef.current, powerUps: [...inv, id] });
          window.setTimeout(() => quickSound.earned(), 250);
          pop("earned", `${POWER_UPS[id].icon} ${t(`games.quick.pu.${id}` as MessageKey)}`, 1500);
          wait += 500;
        }
      }
      if (isMilestone(r.combo)) {
        window.setTimeout(() => quickSound.milestone(), 200);
        pop("milestone", t("games.quick.inARow", { count: r.combo }), 1600);
        wait = Math.max(wait, 1500);
      } else if (r.combo % 2 === 0) {
        setLob((n) => (n + 1) % LOB_COUNT);
        pop("lob", "", 900);
      }
      const after = levelFrom(progressRef.current.xp + r.xp).level;
      if (after > before) {
        window.setTimeout(() => quickSound.levelUp(), 300);
        pop("level", t("games.quick.levelUp", { level: after }), 1600);
        wait = Math.max(wait, 1500);
      }
      trackClue("clue_game_card", { mode: "quick", card: q.item.id, outcome: "won", points: gain });
      r.timer = window.setTimeout(nextQuestion, wait);
    } else {
      r.combo = 0;
      q.state = "wrong";
      quickSound.wrong();
      if (!q.retry) r.retry.push({ item: q.item, at: r.n + RETRY_AFTER });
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

  const firePowerUp = (slot: number) => {
    const id = progress.powerUps[slot];
    const r = R.current;
    const q = r?.q;
    if (!id) return;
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
      setWobble(slot);
      window.setTimeout(() => setWobble(null), 450);
      return;
    }
    const inv = [...progress.powerUps];
    inv.splice(slot, 1);
    saveProgress({ ...progressRef.current, powerUps: inv });
    quickSound.power(id);
    pop("power", `${POWER_UPS[id].icon} ${t(`games.quick.pu.${id}` as MessageKey)}`, 1100);
    const p = POWER_UPS[id];
    if (p.removes) {
      const idx = wrongToRemove([0, 1, 2, 3], correct, out, p.removes, Math.random);
      q.leaving = { idx, kind: id };
      if (id === "lightning") {
        setBolt(true);
        window.setTimeout(() => setBolt(false), 700);
      }
      if (id === "snowstorm") {
        setSnow(true);
        window.setTimeout(() => setSnow(false), 1600);
      }
      window.setTimeout(() => {
        q.gone = [...q.gone, ...idx];
        if (q.leaving?.kind === id) q.leaving = null;
        force();
      }, 1000);
    } else if (id === "time_freeze") {
      r.freezeUntil = performance.now() + FREEZE_MS;
      setFrozen(true);
    }
    else if (id === "time_bonus") {
      r.msLeft += TIME_BONUS_MS;
      pop("time", "+10s");
    } else if (id === "double_xp") r.doubleLeft = DOUBLE_XP_ANSWERS;
    else if (id === "second_chance") r.shield = true;
    force();
  };

  // Back on the board: your photo hops one stop at a time to your new level.
  const target = levelFrom(progress.xp).level;
  useEffect(() => {
    if (phase !== "board" || shownLevel >= target) return;
    const id = window.setTimeout(() => {
      quickSound.hop(shownLevel % 7);
      setShownLevel((l) => l + 1);
      if (shownLevel + 1 === target) window.setTimeout(() => quickSound.levelUp(), 250);
    }, 750);
    return () => window.clearTimeout(id);
  }, [phase, shownLevel, target]);

  const quit = () => {
    const r = R.current;
    if (phase === "play" && r && !r.over) {
      if (r.answered > 0) finish();
      else {
        r.over = true;
        if (r.timer) window.clearTimeout(r.timer);
        setPhase("board");
      }
      return;
    }
    setPhase("home");
  };

  /* ----- drawing ----- */

  const css = <style>{QT_CSS}</style>;
  const r = R.current;

  if (phase === "home") {
    const pu = progress.powerUps;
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
        <p className="qt-sub">{t("games.quick.tagline")}</p>

        <section className="qt-card qt-levelcard">
          <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={56} />
          <div className="min-w-0 flex-1">
            <p className="qt-levelname">{t("games.quick.levelN", { level: level.level })}</p>
            <XpBar into={level.into} size={level.size} />
            <p className="qt-small">
              {level.into} / {level.size} XP · {t("games.quick.totalXp", { xp: progress.xp })}
            </p>
          </div>
        </section>

        <section className="qt-card qt-playcard">
          <p className="qt-label">{settings.book === JOURNEY ? t("games.quick.yourJourney") : t("games.quick.practice")}</p>
          <p className="qt-book">{playName}</p>
          <p className="qt-small">
            {settings.book === JOURNEY
              ? t("games.quick.bookOf", { n: journeyIndex(level.level, books.length) + 1, total: books.length })
              : settings.chapters === "all"
                ? t("games.quick.allChapters")
                : t("games.quick.chaptersList", { list: settings.chapters.join(", ") })}
            {LEVEL_PICKER ? ` · ${levelLabel(t, settings.level)}` : ""}
          </p>
          <button
            type="button"
            className="qt-play"
            onClick={() => {
              setShownLevel(level.level);
              setPhase("board");
            }}
          >
            ▶ {t("games.quick.play")}
          </button>
          {settings.book !== JOURNEY ? (
            <button
              type="button"
              className="qt-link"
              onClick={() => {
                const s = { ...settings, book: JOURNEY, chapters: "all" as const };
                setSettings(s);
                writeJson(SETTINGS_KEY, s);
              }}
            >
              {t("games.quick.backToJourney")}
            </button>
          ) : null}
        </section>

        <section className="qt-card">
          <p className="qt-label">{t("games.quick.powerUps")}</p>
          <div className="qt-slots">
            {Array.from({ length: SLOTS }, (_, i) => (
              <span key={i} className={`qt-slot ${pu[i] ? "is-full" : ""}`} title={pu[i] ? t(`games.quick.pu.${pu[i]}` as MessageKey) : undefined}>
                {pu[i] ? POWER_UPS[pu[i]].icon : ""}
              </span>
            ))}
          </div>
          <p className="qt-small">{t("games.quick.earnNote")}</p>
          {progress.rounds ? <p className="qt-small mt-1">{t("games.quick.best", { count: progress.best })}</p> : null}
        </section>

        <div className="qt-row">
          <button type="button" className="qt-btn" onClick={() => setOptions(true)}>
            ⚙️ {t("games.quick.options")}
          </button>
          <button type="button" className="qt-btn" onClick={onMultiplayer}>
            👥 {t("games.trivia.multiplayer")}
          </button>
        </div>
        <button type="button" className="qt-btn qt-howbtn" aria-expanded={how} onClick={() => setHow((h) => !h)}>
          ❓ {t("games.quick.howItWorks")} {how ? "▴" : "▾"}
        </button>
        {how ? (
          <section className="qt-card qt-how">
            {(["how1", "how2", "how3", "how4", "how5"] as const).map((k, i) => (
              <p key={k}>
                <span aria-hidden="true">{["⏱️", "🔥", "🎁", "🗺️", "♾️"][i]}</span> {t(`games.quick.${k}` as MessageKey)}
              </p>
            ))}
          </section>
        ) : null}
        {error ? <p className="qt-error">{error}</p> : null}
        {options ? (
          <Options
            settings={settings}
            onClose={() => setOptions(false)}
            onSave={(s) => {
              setSettings(s);
              writeJson(SETTINGS_KEY, s);
            }}
          />
        ) : null}
      </div>
    );
  }

  if (phase === "board") {
    const { board, stops } = boardFor(shownLevel);
    const pts = STOP_POS.map(([x, y]) => `${x},${y}`).join(" ");
    return (
      <div className="qt-root qt-full">
        {css}
        <div className="qt-top">
          <button type="button" className="qt-icon" aria-label={t("games.quick.close")} onClick={() => setPhase("home")}>
            ✕
          </button>
          <span className="qt-pill">{t("games.quick.levelN", { level: shownLevel })}</span>
          <SoundButton />
        </div>
        <div className="qt-boardwrap">
          <div key={board} className="qt-board qt-board-in">
            <svg className="qt-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={pts} />
            </svg>
            {stops.map((L, k) => {
              const [x, y] = STOP_POS[k];
              const b = books[journeyIndex(L, books.length)];
              const name = shownBook(t, b?.name || "");
              const done = L < shownLevel;
              const here = L === shownLevel;
              return (
                <div key={L} className="qt-stop" style={{ left: `${x}%`, top: `${y}%` }}>
                  {here ? (
                    <button type="button" className="qt-token" aria-label={t("games.quick.playLevel", { level: L, book: name })} onClick={() => void startRound()}>
                      <span className="qt-ring" />
                      <span className="qt-ring qt-ring2" />
                      <span className="qt-arrow" aria-hidden="true">
                        ▼
                      </span>
                      <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={58} />
                    </button>
                  ) : (
                    <span className={`qt-dot ${done ? "is-done" : ""} ${L === shownLevel - 1 ? "qt-check-pop" : ""}`}>{done ? "✓" : L}</span>
                  )}
                  <span className={`qt-stopname ${here ? "is-here" : ""}`}>{name}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="qt-bottom">
          <button type="button" className="qt-play" disabled={loading} onClick={() => void startRound()}>
            {loading ? t("games.quick.loading") : `▶ ${t("games.quick.play")} · ${playName}`}
          </button>
          {error ? <p className="qt-error">{error}</p> : null}
        </div>
      </div>
    );
  }

  if (phase === "end" && result) {
    const lv = levelFrom(progress.xp);
    const cards = result.firstTry.slice(0, 10);
    const won = cards.filter((c) => c.right).length;
    return (
      <div className="qt-root qt-full qt-scroll">
        {css}
        <div className="qt-endwrap">
          <p className="qt-timeup">{t("games.quick.timeUp")}</p>
          <div className="qt-stars" aria-label={t("games.quick.stars", { count: result.stars })}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={`qt-star ${i === 1 ? "is-mid" : ""} ${i < result.stars ? "is-on" : ""}`} style={{ animationDelay: `${0.7 + i * 0.38}s` }}>
                ★
              </span>
            ))}
          </div>
          <section className="qt-card qt-endcard">
            <p className="qt-bigright">{result.right}</p>
            <p className="qt-small">{t("games.quick.rightOf", { right: result.right, total: result.answered })}</p>
            {result.newBest ? <p className="qt-newbest">{t("games.quick.newBest")}</p> : <p className="qt-small">{t("games.quick.best", { count: Math.max(progress.best, result.right) })}</p>}
            <div className="qt-endstats">
              <span>⭐ +{result.xp} XP</span>
              <span>🔥 {t("games.quick.bestCombo", { count: result.bestCombo })}</span>
            </div>
            <p className="qt-levelname mt-3">{t("games.quick.levelN", { level: lv.level })}</p>
            <XpBar into={lv.into} size={lv.size} />
            {result.toLevel > result.fromLevel ? <p className="qt-newbest">{t("games.quick.levelUp", { level: result.toLevel })}</p> : null}
          </section>
          <button
            type="button"
            className="qt-btn qt-btn-gold"
            onClick={() => {
              setShownLevel(result.fromLevel);
              setPhase("board");
            }}
          >
            {t("games.quick.continue")} ▸
          </button>
          {cards.length >= 5 ? (
            challenge ? (
              <div className="bb-clue-panel bb-clue-parchment qt-challenge">
                <style>{CLUE_CSS}</style>
                <ChallengeChoices
                  key={result.roundId}
                  body={{
                    roundId: result.roundId,
                    selection: { book: result.book, level: settings.level, chapters: "all" },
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
          <button type="button" className="qt-link" onClick={() => setPhase("home")}>
            {t("games.quick.done")}
          </button>
        </div>
      </div>
    );
  }

  // The count-in and the round.
  const q = r?.q;
  const ms = r?.msLeft ?? ROUND_MS;
  const secs = Math.max(0, Math.ceil(ms / 1000));
  const correct = q ? q.order.indexOf(q.item.answer) : -1;
  const short = q ? q.order.every((i) => q.item.choices[i].length <= 16) : true;
  return (
    <div className={`qt-root qt-full ${q?.state === "right" ? "qt-flash-good" : q?.state === "wrong" ? "qt-flash-bad" : ""}`}>
      {css}
      <div className="qt-arcade">
        <div className="qt-hud">
          <button type="button" className="qt-icon" aria-label={t("games.quick.endRound")} onClick={quit}>
            ✕
          </button>
          {r && r.combo >= 2 ? <span className={`qt-badge ${r.combo >= 5 ? "is-hot" : ""}`}>🔥 {r.combo}×</span> : null}
          {r && r.doubleLeft > 0 ? <span className="qt-badge is-gold">✨ 2× ({r.doubleLeft})</span> : null}
          {r?.shield ? <span className="qt-badge is-cool">🛡️</span> : null}
          <span className="flex-1" />
          <span className="qt-xp">⭐ {r?.xp ?? 0}</span>
        </div>
        <div className={`qt-clock ${secs <= 10 && !frozen ? "is-low" : ""} ${frozen ? "is-frozen" : ""}`}>
          <span className="qt-clockfill" style={{ width: `${Math.min(100, (ms / ROUND_MS) * 100)}%` }} />
          <span className="qt-clocknum">
            {frozen ? "❄️ " : ""}
            {secs}s
          </span>
        </div>

        {phase === "count" || !q ? (
          <div className="qt-countwrap">
            {count < COUNT_IN.length ? (
              <span key={count} className={`qt-count ${count === COUNT_IN.length - 1 ? "is-go" : ""}`}>
                {count === COUNT_IN.length - 1 ? t("games.quick.go") : COUNT_IN[count]}
              </span>
            ) : null}
          </div>
        ) : (
          <>
            <div key={`q${r?.n}`} className="qt-question qt-rein">
              <p className="qt-ref">
                {shownBankBook(t, q.item.book)} {q.item.chapter}
                {q.retry ? ` · ${t("games.quick.again")}` : ""}
              </p>
              <p className="qt-qtext">{q.item.question}</p>
            </div>
            <div className={`qt-answers ${short ? "is-grid" : ""}`}>
              {q.order.map((choice, d) => {
                if (q.gone.includes(d)) return <span key={d} className="qt-answer is-gap" aria-hidden="true" />;
                const leaving = q.leaving?.idx.includes(d) ? `qt-pu-${q.leaving.kind}` : "";
                const isRight = d === correct;
                let cls = "";
                if (q.state === "right") cls = isRight ? "is-right qt-pop" : `qt-ab-${q.exit}`;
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
                {q.item.explanation ? <span className="block">{q.item.explanation}</span> : null}
                <span className="qt-small block">
                  {refLabel(t, q.item.ref)} · {t("games.quick.tapNext")}
                </span>
              </button>
            ) : null}
          </>
        )}

        <div className="qt-inventory" aria-label={t("games.quick.powerUps")}>
          {Array.from({ length: SLOTS }, (_, i) => {
            const id = progress.powerUps[i];
            return (
              <button
                key={i}
                type="button"
                className={`qt-slot ${id ? "is-full qt-puls" : ""} ${wobble === i ? "qt-wobble" : ""}`}
                disabled={!id}
                aria-label={id ? `${t(`games.quick.pu.${id}` as MessageKey)}: ${t(`games.quick.puText.${id}` as MessageKey)}` : t("games.quick.emptySlot")}
                onClick={() => firePowerUp(i)}
              >
                {id ? POWER_UPS[id].icon : ""}
                {id ? <span className="qt-slotname">{t(`games.quick.pu.${id}` as MessageKey)}</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Moments over the round */}
      <div className="qt-pops" aria-live="polite">
        {pops.map((p) => (
          <span key={p.id} className={`qt-popmsg qt-pop-${p.kind}`}>
            {p.kind === "lob" ? t(`games.quick.lob.${lob}` as MessageKey) : p.text}
          </span>
        ))}
      </div>
      {bolt ? (
        <svg className="qt-bolt" viewBox="0 0 60 200" aria-hidden="true">
          <path d="M34 0 L12 92 L30 92 L18 200 L50 70 L32 70 L46 0 Z" fill="#fff6b0" stroke="#ffd23f" strokeWidth="3" />
        </svg>
      ) : null}
      {snow ? (
        <div className="qt-snow" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.12}s` }}>
              ❄
            </span>
          ))}
        </div>
      ) : null}
      {frozen ? <div className="qt-ice" aria-hidden="true" /> : null}
    </div>
  );
}

/* ---------- the look ---------- */

const QT_CSS = `
.qt-root { --qt-panel: var(--bb-cover-panel-strong, rgba(9, 22, 58, 0.92)); --qt-tile: var(--bb-cover-tile, rgba(255,255,255,0.09));
  --qt-tile-strong: var(--bb-cover-tile-strong, rgba(255,255,255,0.16)); --qt-frame: var(--bb-cover-frame-strong, rgba(255,255,255,0.24));
  --qt-warm: var(--bb-cover-warm, #0056FD); --qt-warm-text: var(--bb-cover-warm-text, #ffffff); --qt-cool: var(--bb-cover-cool, #9CC6F0);
  --qt-glow: var(--bb-cover-glow, rgba(0, 86, 253, 0.28)); --qt-text: #F3F7FC;
  color: var(--qt-text); font-weight: 700; -webkit-tap-highlight-color: transparent; }
/* No cover on: Bible Buddy blue behind everything. With a cover, its art shows through. */
html:not([data-bb-cover]) .qt-full, html:not([data-bb-cover]) .qt-sky { background: radial-gradient(120% 80% at 50% 0%, #1d4fd8 0%, #0a1f5c 45%, #050b1f 100%); }
.qt-sky { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
.qt-home > :not(.qt-sky):not(style):not(.qt-sheetwrap) { position: relative; z-index: 1; }
/* The site's buttons fade their colours in; here a right or wrong answer must show at once. */
.qt-root button, .qt-root a { transition: none; }
.qt-root h1, .qt-root h2, .qt-root p { color: inherit; }
.qt-home { min-height: 100dvh; padding: calc(env(safe-area-inset-top) + 10px) 16px 120px; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
.qt-full { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; padding: calc(env(safe-area-inset-top) + 8px) 12px calc(env(safe-area-inset-bottom) + 10px); background-color: rgba(0,0,0,0.28); }
.qt-scroll { overflow-y: auto; }
.qt-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.qt-icon { width: 42px; height: 42px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 900; color: var(--qt-text); background: var(--qt-panel); border: 1px solid var(--qt-frame); text-decoration: none; }
.qt-pill { padding: 8px 14px; border-radius: 999px; background: var(--qt-panel); border: 1px solid var(--qt-frame); font-weight: 900; }
.qt-title { text-align: center; font-size: 34px; font-weight: 900; letter-spacing: -0.02em; text-shadow: 0 2px 12px rgba(0,0,0,.45); margin-top: 4px; }
.qt-sub { text-align: center; margin-top: -8px; opacity: .85; text-shadow: 0 1px 6px rgba(0,0,0,.5); }
.qt-card { background: var(--qt-panel); border: 1px solid var(--qt-frame); border-radius: 22px; padding: 16px; box-shadow: 0 10px 30px rgba(0,0,0,.3); }
.qt-levelcard { display: flex; align-items: center; gap: 14px; }
.qt-levelname { font-size: 20px; font-weight: 900; }
.qt-small { font-size: 13px; opacity: .8; font-weight: 700; }
.qt-label { font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: .08em; opacity: .75; }
.qt-book { font-size: 28px; font-weight: 900; margin-top: 2px; }
.qt-note { font-size: 13px; opacity: .8; margin-top: 6px; }
.qt-xpbar { height: 12px; border-radius: 99px; background: rgba(255,255,255,.14); overflow: hidden; margin: 6px 0 4px; }
.qt-xpbar span { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #FBBF24, #F59E0B); background-size: 200% 100%; animation: qt-schimmer 2.4s linear infinite; transition: width .6s ease; }
.qt-photo { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; overflow: hidden; flex-shrink: 0; background: var(--qt-warm); color: var(--qt-warm-text); font-weight: 900; border: 3px solid #fff; box-shadow: 0 0 0 3px #F59E0B; }
.qt-photo img { width: 100%; height: 100%; object-fit: cover; }
.qt-playcard { text-align: center; }
.qt-play { display: block; width: 100%; margin-top: 14px; padding: 16px; border-radius: 999px; font-size: 22px; font-weight: 900; color: var(--qt-warm-text); background: var(--qt-warm); box-shadow: 0 5px 0 rgba(0,0,0,.35), 0 0 30px var(--qt-glow); animation: qt-sway 3s ease-in-out infinite; }
.qt-play:active { transform: translateY(4px); box-shadow: 0 1px 0 rgba(0,0,0,.35); animation: none; }
.qt-play:disabled { opacity: .7; animation: none; }
.qt-btn { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; padding: 13px 14px; border-radius: 16px; font-weight: 900; font-size: 16px; color: var(--qt-text); background: var(--qt-panel); border: 1px solid var(--qt-frame); box-shadow: 0 4px 0 rgba(0,0,0,.3); }
.qt-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,.3); }
.qt-btn-warm { background: var(--qt-warm); color: var(--qt-warm-text); border: 0; }
.qt-btn-gold { background: linear-gradient(180deg, #FBBF24, #F59E0B); color: #3b2300; border: 0; box-shadow: 0 4px 0 #B45309; font-size: 20px; padding: 15px; }
.qt-row { display: flex; gap: 10px; }
.qt-link { display: block; margin: 10px auto 0; font-weight: 800; text-decoration: underline; opacity: .85; color: var(--qt-text); }
.qt-how p { margin: 6px 0; line-height: 1.4; }
.qt-error { text-align: center; font-weight: 900; color: #FCA5A5; }
.qt-slots, .qt-inventory { display: flex; gap: 8px; margin-top: 8px; }
.qt-slot { position: relative; flex: 1; aspect-ratio: 1; max-width: 72px; border-radius: 16px; border: 2px dashed rgba(255,255,255,.22); display: inline-flex; align-items: center; justify-content: center; font-size: 28px; color: var(--qt-text); background: rgba(0,0,0,.15); }
.qt-slot.is-full { border: 2px solid rgba(251,191,36,.8); background: var(--qt-tile-strong); box-shadow: 0 0 14px rgba(251,191,36,.35); }
.qt-slotname { position: absolute; bottom: -2px; left: 0; right: 0; font-size: 9px; font-weight: 900; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 2px 3px; }
.qt-sheetwrap { position: fixed; inset: 0; z-index: 80; background: rgba(0,0,0,.55); display: flex; align-items: flex-end; justify-content: center; }
.qt-sheet { width: 100%; max-width: 560px; max-height: 86dvh; overflow-y: auto; background: var(--bb-cover-panel-strong, #0b1736); color: var(--qt-text); border-radius: 24px 24px 0 0; padding: 18px 16px calc(env(safe-area-inset-bottom) + 18px); border-top: 1px solid var(--qt-frame); }
.qt-sheethead { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.qt-sheethead h2 { font-size: 22px; font-weight: 900; }
.qt-sheet .qt-label { margin-top: 14px; margin-bottom: 6px; }
.qt-tabs { display: flex; gap: 6px; padding: 4px; border-radius: 14px; background: rgba(0,0,0,.25); }
.qt-tabs button { flex: 1; padding: 9px 6px; border-radius: 10px; font-weight: 900; font-size: 14px; color: var(--qt-text); opacity: .8; }
.qt-tabs button.is-on { background: var(--qt-warm); color: var(--qt-warm-text); opacity: 1; }
.qt-select { width: 100%; margin-top: 10px; height: 46px; border-radius: 12px; padding: 0 10px; font-weight: 900; font-size: 16px; color: #111; background: #fff; }
.qt-chapters { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; margin-top: 8px; }
.qt-chapters button { aspect-ratio: 1; border-radius: 10px; font-weight: 900; font-size: 14px; color: var(--qt-text); background: var(--qt-tile); border: 1px solid var(--qt-frame); }
.qt-chapters button.is-on { background: var(--qt-warm); color: var(--qt-warm-text); }

/* the board */
.qt-boardwrap { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; padding: 8px 0; }
.qt-board { position: relative; height: 100%; max-height: 640px; aspect-ratio: 0.62; max-width: 100%; border-radius: 28px; background: linear-gradient(180deg, rgba(0,0,0,.12), rgba(0,0,0,.38)); border: 1px solid var(--qt-frame); box-shadow: inset 0 0 60px rgba(0,0,0,.35); }
.qt-path { position: absolute; inset: 0; width: 100%; height: 100%; }
.qt-path polyline { fill: none; stroke: rgba(255,255,255,.55); stroke-width: 1.6; stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
.qt-stop { position: absolute; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 4px; }
.qt-dot { width: 46px; height: 46px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 18px; background: var(--qt-panel); border: 2px solid var(--qt-frame); color: var(--qt-text); }
.qt-dot.is-done { background: linear-gradient(180deg, #34D399, #16A34A); border: 3px solid #fff; box-shadow: 0 3px 0 #15803D; color: #fff; }
.qt-stopname { font-size: 12px; font-weight: 900; padding: 2px 8px; border-radius: 999px; background: rgba(0,0,0,.45); white-space: nowrap; }
.qt-stopname.is-here { background: var(--qt-warm); color: var(--qt-warm-text); font-size: 13px; }
.qt-token { position: relative; display: inline-flex; animation: qt-hop .5s ease-out, qt-atmen 2.4s ease-in-out .5s infinite; }
.qt-ring { position: absolute; inset: -6px; border-radius: 999px; border: 3px solid rgba(251,191,36,.9); animation: qt-hier 1.8s ease-out infinite; }
.qt-ring2 { animation-delay: .9s; }
.qt-arrow { position: absolute; top: -30px; left: 50%; transform: translateX(-50%); color: #FDE047; font-size: 20px; text-shadow: 0 2px 4px rgba(0,0,0,.5); animation: qt-zeiger 1s ease-in-out infinite; }
.qt-bottom { max-width: 520px; width: 100%; margin: 0 auto; }

/* the round */
.qt-arcade { width: 100%; max-width: 520px; margin: 0 auto; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; background: var(--qt-panel); border: 1px solid var(--qt-frame); border-radius: 26px; padding: 12px; box-shadow: 0 0 40px var(--qt-glow), 0 12px 40px rgba(0,0,0,.4); overflow-y: auto; }
.qt-hud { display: flex; align-items: center; gap: 6px; }
.qt-badge { padding: 5px 10px; border-radius: 999px; font-weight: 900; font-size: 14px; background: var(--qt-tile-strong); animation: qt-bump .3s ease-out; }
.qt-badge.is-hot { background: linear-gradient(180deg, #F97316, #DC2626); animation: qt-heiss 1.2s ease-in-out infinite; }
.qt-badge.is-gold { background: linear-gradient(180deg, #FBBF24, #D97706); color: #3b2300; }
.qt-badge.is-cool { background: #2563EB; }
.qt-xp { font-weight: 900; font-size: 18px; }
.qt-clock { position: relative; height: 26px; border-radius: 999px; background: rgba(0,0,0,.3); overflow: hidden; }
.qt-clockfill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: linear-gradient(90deg, #22C55E, #84CC16); transition: width .12s linear; }
.qt-clocknum { position: relative; display: block; text-align: center; line-height: 26px; font-weight: 900; font-size: 15px; text-shadow: 0 1px 2px rgba(0,0,0,.6); }
.qt-clock.is-low .qt-clockfill { background: linear-gradient(90deg, #EF4444, #F97316); }
.qt-clock.is-low .qt-clocknum { animation: qt-bump 1s ease-in-out infinite; }
.qt-clock.is-frozen .qt-clockfill { background: linear-gradient(90deg, #BAE6FD, #60A5FA); animation: qt-eisglanz 1.4s ease-in-out infinite; }
.qt-countwrap { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 240px; }
.qt-count { font-size: 120px; font-weight: 900; text-shadow: 0 6px 20px rgba(0,0,0,.5); animation: qt-zahl .6s ease-out; }
.qt-count.is-go { font-size: 84px; color: #FDE047; }
.qt-question { background: var(--qt-tile); border: 1px solid var(--qt-frame); border-radius: 20px; padding: 16px 14px; text-align: center; }
.qt-ref { font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: .08em; color: var(--qt-cool); }
.qt-qtext { font-size: 21px; font-weight: 900; line-height: 1.3; margin-top: 6px; }
.qt-answers { display: grid; grid-template-columns: 1fr; gap: 9px; }
.qt-answers.is-grid { grid-template-columns: 1fr 1fr; }
.qt-answer { min-height: 58px; border-radius: 16px; padding: 10px 12px; font-size: 18px; font-weight: 900; color: var(--qt-text); background: var(--qt-tile-strong); border: 2px solid var(--qt-frame); box-shadow: 0 4px 0 rgba(0,0,0,.35); text-align: center; line-height: 1.2; }
.qt-answer:active:not(:disabled) { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0,0,0,.35); }
.qt-answer:disabled { cursor: default; }
.qt-answer.is-gap { visibility: hidden; }
.qt-answer.is-right { background: #DCFCE7; color: #14532D; border-color: #16A34A; box-shadow: 0 4px 0 #15803D; }
.qt-answer.is-wrong { background: #FEE2E2; color: #7F1D1D; border-color: #DC2626; box-shadow: 0 4px 0 #B91C1C; }
.qt-answer.is-dim { opacity: .35; }
.qt-wrongbox { text-align: left; background: #FEE2E2; color: #7F1D1D; border-radius: 16px; padding: 12px 14px; font-size: 15px; line-height: 1.4; animation: qt-rein .3s ease-out; }
.qt-wrongbox .qt-small { color: #991B1B; margin-top: 4px; }
.qt-inventory { margin-top: auto; padding-top: 4px; }
.qt-inventory .qt-slot { font-size: 26px; }
.qt-inventory .qt-slot:disabled { opacity: .55; }

/* moments */
.qt-pops { position: fixed; inset: 0; z-index: 70; pointer-events: none; display: flex; align-items: center; justify-content: center; }
.qt-popmsg { position: absolute; font-weight: 900; text-shadow: 0 3px 10px rgba(0,0,0,.55); white-space: nowrap; }
.qt-pop-xp { top: 16%; right: 10%; font-size: 22px; color: #FDE047; animation: qt-up .9s ease-out forwards; }
.qt-pop-time { top: 22%; left: 50%; transform: translateX(-50%); font-size: 28px; color: #86EFAC; animation: qt-up .9s ease-out forwards; }
.qt-pop-combo { top: 30%; font-size: 30px; color: #FDBA74; animation: qt-combo-pop 1s ease-out forwards; }
.qt-pop-lob { top: 40%; font-size: 34px; color: #fff; animation: qt-combo-pop .9s ease-out forwards; }
.qt-pop-milestone, .qt-pop-level { top: 38%; font-size: 40px; color: #FDE047; padding: 16px 26px; border-radius: 24px; background: rgba(0,0,0,.55); animation: qt-rein-gross 1.6s ease-out forwards; }
.qt-pop-earned { bottom: 22%; font-size: 20px; padding: 10px 18px; border-radius: 999px; background: linear-gradient(180deg, #FBBF24, #D97706); color: #3b2300; text-shadow: none; animation: qt-rein 1.5s ease-out forwards; }
.qt-pop-power, .qt-pop-shield { top: 12%; font-size: 26px; padding: 10px 20px; border-radius: 999px; background: rgba(0,0,0,.6); animation: qt-rein 1.1s ease-out forwards; }
.qt-bolt { position: fixed; z-index: 71; left: 50%; top: 18%; width: 70px; height: 260px; transform: translateX(-50%); filter: drop-shadow(0 0 18px #fff6b0); animation: qt-strike .7s ease-out forwards; pointer-events: none; }
.qt-snow { position: fixed; inset: 0; z-index: 71; pointer-events: none; overflow: hidden; }
.qt-snow span { position: absolute; top: -30px; font-size: 22px; color: #fff; animation: qt-flocke 1.5s linear forwards; }
.qt-ice { position: fixed; inset: 0; z-index: 59; pointer-events: none; box-shadow: inset 0 0 80px rgba(186,230,253,.55); animation: qt-eisglanz 2s ease-in-out infinite; }

/* end of round */
.qt-endwrap { width: 100%; max-width: 480px; margin: auto; display: flex; flex-direction: column; gap: 12px; padding: 12px 0 24px; }
.qt-timeup { text-align: center; font-size: 46px; font-weight: 900; text-shadow: 0 4px 14px rgba(0,0,0,.5); animation: qt-zahl .5s ease-out; }
.qt-stars { display: flex; justify-content: center; align-items: flex-end; gap: 6px; }
.qt-star { font-size: 44px; color: rgba(255,255,255,.18); opacity: 0; animation: qt-stern .5s ease-out forwards; }
.qt-star.is-mid { font-size: 58px; }
.qt-star.is-on { color: #FBBF24; text-shadow: 0 0 16px rgba(251,191,36,.7); }
.qt-endcard { text-align: center; }
.qt-bigright { font-size: 64px; font-weight: 900; color: #4ADE80; line-height: 1; }
.qt-newbest { margin-top: 6px; font-size: 20px; font-weight: 900; background: linear-gradient(90deg, #FBBF24, #EF4444); -webkit-background-clip: text; background-clip: text; color: transparent; animation: qt-pop .5s ease-out; }
.qt-endstats { display: flex; justify-content: center; gap: 16px; margin-top: 10px; font-weight: 900; }
.qt-challenge { color: #3b2412; }

/* animations */
.qt-flash-good .qt-arcade { animation: qt-flash-gut .5s ease-out; }
.qt-flash-bad .qt-arcade { animation: qt-flash-falsch .5s ease-out; }
.qt-pop { animation: qt-pop .35s ease-out; }
.qt-shake { animation: qt-shake .4s ease-in-out; }
.qt-rein { animation: qt-rein .35s ease-out; }
.qt-board-in { animation: qt-brett-rein .6s ease-out; }
.qt-check-pop { animation: qt-pop .5s ease-out; }
.qt-puls { animation: qt-puls 2s ease-in-out infinite; }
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
.qt-pu-earthquake { animation: qt-beben .5s linear 2, qt-ab-fall .5s ease-in 1s forwards; }
.qt-pu-fire { animation: qt-brennen 1s ease-in forwards; }
.qt-pu-frost { animation: qt-frieren 1s ease-in forwards; }
.qt-pu-snowstorm { animation: qt-schnee 1s ease-in forwards; }
.qt-pu-lightning { animation: qt-strike-card .9s ease-in forwards; }
@keyframes qt-schimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
@keyframes qt-sway { 0%,100% { transform: scale(1); } 50% { transform: scale(1.025); } }
@keyframes qt-hop { 0% { transform: translateY(30px) scale(.6); } 60% { transform: translateY(-18px) scale(1.08); } 100% { transform: none; } }
@keyframes qt-atmen { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes qt-hier { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.7); opacity: 0; } }
@keyframes qt-zeiger { 0%,100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, 6px); } }
@keyframes qt-brett-rein { from { transform: translateY(-40px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes qt-bump { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
@keyframes qt-heiss { 0%,100% { box-shadow: 0 0 6px rgba(249,115,22,.5); } 50% { box-shadow: 0 0 18px rgba(249,115,22,.95); } }
@keyframes qt-eisglanz { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.25); } }
@keyframes qt-zahl { 0% { transform: scale(2.2); opacity: 0; } 60% { transform: scale(.92); opacity: 1; } 100% { transform: scale(1); } }
@keyframes qt-flash-gut { 0% { box-shadow: inset 0 0 0 4px #22C55E, 0 0 50px rgba(34,197,94,.7); } 100% { box-shadow: 0 0 40px var(--qt-glow); } }
@keyframes qt-flash-falsch { 0% { box-shadow: inset 0 0 0 4px #EF4444, 0 0 50px rgba(239,68,68,.7); } 100% { box-shadow: 0 0 40px var(--qt-glow); } }
@keyframes qt-pop { 0% { transform: scale(1); } 45% { transform: scale(1.12); } 75% { transform: scale(.96); } 100% { transform: scale(1); } }
@keyframes qt-shake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-7px); } 40%,80% { transform: translateX(7px); } }
@keyframes qt-rein { 0% { transform: scale(.4); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: scale(1); } }
@keyframes qt-rein-gross { 0% { transform: scale(.3) rotate(-8deg); opacity: 0; } 25% { transform: scale(1.12) rotate(2deg); opacity: 1; } 80% { transform: scale(1); opacity: 1; } 100% { transform: scale(1); opacity: 0; } }
@keyframes qt-up { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-60px); opacity: 0; } }
@keyframes qt-combo-pop { 0% { transform: translateY(20px) scale(.6); opacity: 0; } 30% { transform: translateY(0) scale(1.1); opacity: 1; } 100% { transform: translateY(-40px) scale(1); opacity: 0; } }
@keyframes qt-puls { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes qt-stern { 0% { transform: translateY(-60px) scale(2) rotate(-30deg); opacity: 0; } 70% { transform: translateY(4px) scale(.9); opacity: 1; } 100% { transform: none; opacity: 1; } }
@keyframes qt-l-schweben { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes qt-l-puls { 0%,100% { transform: scale(1); } 50% { transform: scale(1.025); } }
@keyframes qt-l-wackel { 0%,90%,100% { transform: rotate(0); } 93% { transform: rotate(-1.5deg); } 97% { transform: rotate(1.5deg); } }
@keyframes qt-l-glanz { 0%,100% { filter: brightness(1); } 50% { filter: brightness(1.15); } }
@keyframes qt-ab-fall { to { transform: translateY(120px) rotate(14deg); opacity: 0; } }
@keyframes qt-ab-shrink { to { transform: scale(0); opacity: 0; } }
@keyframes qt-ab-left { to { transform: translateX(-140%); opacity: 0; } }
@keyframes qt-ab-spin { to { transform: rotate(360deg) scale(0); opacity: 0; } }
@keyframes qt-ab-up { to { transform: translateY(-80px); opacity: 0; filter: blur(4px); } }
@keyframes qt-ab-tip { to { transform: perspective(400px) rotateX(90deg); opacity: 0; } }
@keyframes qt-beben { 0%,100% { transform: translate(0,0) rotate(0); } 25% { transform: translate(-6px,2px) rotate(-3deg); } 50% { transform: translate(6px,-2px) rotate(3deg); } 75% { transform: translate(-4px,1px) rotate(-2deg); } }
@keyframes qt-brennen { 0% { background: #FB923C; color: #fff; } 40% { background: #DC2626; color: #fff; transform: scale(1.04); } 75% { background: #1c1917; color: #57534e; } 100% { background: #1c1917; opacity: 0; filter: blur(6px); transform: translateY(-20px) scale(.9); } }
@keyframes qt-frieren { 0% { background: #BAE6FD; color: #0c4a6e; } 50% { background: #E0F2FE; color: #0c4a6e; transform: scaleY(1.05); box-shadow: 0 0 20px #7DD3FC; } 100% { background: #E0F2FE; transform: scaleY(.2) translateY(30px); opacity: 0; } }
@keyframes qt-schnee { 0% { filter: none; } 60% { background: #F8FAFC; color: #F8FAFC; box-shadow: 0 -10px 20px #fff; } 100% { background: #fff; opacity: 0; transform: scale(.95); } }
@keyframes qt-strike { 0% { opacity: 0; transform: translateX(-50%) scaleY(.2); } 15% { opacity: 1; transform: translateX(-50%) scaleY(1); } 70% { opacity: 1; } 100% { opacity: 0; } }
@keyframes qt-strike-card { 0% { background: #FEF08A; color: #713f12; } 30% { background: #fff; box-shadow: 0 0 30px #FDE047; } 100% { opacity: 0; transform: scale(.2); } }
@keyframes qt-flocke { to { transform: translateY(110vh) rotate(180deg); } }
@media (prefers-reduced-motion: reduce) { .qt-root *, .qt-root { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; } }
`;
