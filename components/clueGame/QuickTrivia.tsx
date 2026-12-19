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
 * Home (your level, the book you are on, Play) → a 60-second round on a light
 * card like Pflege's (count-in, combo, Bible power-ups held as counts) → the
 * end of the round (stars, XP) → play again.
 *
 * Louis the same day, after seeing the first version: it must look like
 * Pflege's round (light card, white answers, level bar, big power-up cards
 * with counts), nothing squeezed, and no board map here - the map is kept for
 * Bible Match (it is in git at 46a909ce2, components/clueGame/QuickTrivia.tsx).
 *
 * It replaces the old solo flow (setup page → ten 10-second questions).
 * Multiplayer rooms, challenges, Chapter Trivia and Weekly Bible Trivia keep
 * their own screens. The rules are lib/clueGame/quickStudy.ts.
 *
 * The cover: the app draws the reader's cover (art and motion) behind every
 * page (components/BibleCoverBackdrop.tsx). The cards sit on top of it; with
 * no cover on, Bible Buddy blue is behind them.
 */

import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import Link from "next/link";
import type { BankItem, ClueSelection } from "@/lib/clueGame/engine";
import { booksWithQuestions, bookItems, chaptersWithQuestions, loadBook } from "@/lib/clueGame/bank";
import { LEVEL_PICKER, SELECTION_LEVELS, type ClueSelectionLevel } from "@/lib/clueGame/types";
import {
  COMBO_BONUS_MS, COUNT_IN, COUNT_STEP_MS, DOUBLE_XP_ANSWERS, EMPTY_PROGRESS, FREEZE_MS, NEXT_AFTER_RIGHT_MS,
  NEXT_AFTER_WRONG_MS, POWER_UPS, POWER_UP_IDS, PROGRESS_KEY, RETRY_AFTER, ROUND_MS, TIME_BONUS_MS, addHeld, cleanProgress,
  drawPowerUp, earnsPowerUp, earnsTime, isMilestone, journeyIndex, levelFrom, orderPool, poolFor, powerUpArt, shuffledChoices,
  spendHeld, starsFor, usable, wrongToRemove, xpFor, type Held, type PowerUpId, type QuickProgress,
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

type Phase = "home" | "count" | "play" | "end";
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
  const art = powerUpArt(id);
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
      <span className="qt-pcname">{name}</span>
      <span className={`qt-pccount ${count ? "" : "is-zero"}`}>{count}</span>
    </>
  );
  const cls = `qt-pc qt-pc-${size} ${count ? "is-held" : "is-empty"} ${wobble ? "qt-wobble" : ""}`;
  if (!onUse) return <div className={cls} title={`${name}: ${t(`games.quick.puText.${id}` as MessageKey)}`}>{body}</div>;
  return (
    <button type="button" className={cls} disabled={!count} aria-label={`${name}, ${count}: ${t(`games.quick.puText.${id}` as MessageKey)}`} onClick={onUse}>
      {body}
    </button>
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
          <button type="button" className="qt-x" aria-label={t("games.quick.close")} onClick={onClose}>
            ✕
          </button>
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
          className="qt-cta mt-6"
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
  const [pops, setPops] = useState<Pop[]>([]);
  const [wobble, setWobble] = useState<PowerUpId | null>(null);
  const [stone, setStone] = useState(false);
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
  const setHeld = useCallback((held: Held) => saveProgress({ ...progressRef.current, powerUps: held }), [saveProgress]);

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
    setFrozen(false);
    setPhase("end");
    for (let i = 0; i < res.stars; i += 1) window.setTimeout(() => quickSound.star(i), 700 + i * 380);
    if (res.toLevel > res.fromLevel) window.setTimeout(() => quickSound.levelUp(), 1900);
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
    setFrozen(false);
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
        const { held, got } = addHeld(progressRef.current.powerUps, drawPowerUp(Math.random()));
        if (got) {
          setHeld(held);
          window.setTimeout(() => quickSound.earned(), 250);
          pop("earned", `${POWER_UPS[got].icon} ${t(`games.quick.pu.${got}` as MessageKey)}`, 1500);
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
    pop("power", `${POWER_UPS[id].icon} ${t(`games.quick.pu.${id}` as MessageKey)}`, 1100);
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
      if (r.answered > 0) finish();
      else {
        r.over = true;
        if (r.timer) window.clearTimeout(r.timer);
        setPhase("home");
      }
      return;
    }
    setPhase("home");
  };

  /* ----- drawing ----- */

  const css = <style>{QT_CSS}</style>;
  const r = R.current;
  const held = progress.powerUps;

  if (phase === "home") {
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

        <section className="qt-card qt-hero">
          <div className="qt-herohead">
            <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={60} />
            <div className="min-w-0 flex-1">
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
            </div>
          </div>
          <LevelBar xp={progress.xp} />
          <button type="button" className="qt-play" disabled={loading} onClick={() => void startRound()}>
            {loading ? t("games.quick.loading") : `▶ ${t("games.quick.play")}`}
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
          {error ? <p className="qt-error">{error}</p> : null}
        </section>

        <section className="qt-card">
          <p className="qt-label">{t("games.quick.powerUps")}</p>
          <div className="qt-pcgrid">
            {POWER_UP_IDS.map((id) => (
              <PowerCard key={id} id={id} count={held[id] || 0} size="small" />
            ))}
          </div>
          <p className="qt-small mt-3">{t("games.quick.earnNote")}</p>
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
        <button type="button" className="qt-btn" aria-expanded={how} onClick={() => setHow((h) => !h)}>
          ❓ {t("games.quick.howItWorks")} {how ? "▴" : "▾"}
        </button>
        {how ? (
          <section className="qt-card qt-how">
            {(["how1", "how2", "how3", "how4", "how5"] as const).map((k, i) => (
              <p key={k}>
                <span aria-hidden="true">{["⏱️", "🔥", "🎁", "📖", "♾️"][i]}</span> {t(`games.quick.${k}` as MessageKey)}
              </p>
            ))}
          </section>
        ) : null}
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

  if (phase === "end" && result) {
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
            {result.newBest ? <p className="qt-newbest">{t("games.quick.newBest")}</p> : <p className="qt-small mt-1">{t("games.quick.best", { count: Math.max(progress.best, result.right) })}</p>}
            <div className="qt-endstats">
              <span>⭐ +{result.xp} XP</span>
              <span>🔥 {t("games.quick.bestCombo", { count: result.bestCombo })}</span>
            </div>
            {result.toLevel > result.fromLevel ? (
              <p className="qt-newbest">
                {t("games.quick.levelUp", { level: result.toLevel })} {t("games.quick.nextBook", { book: shownBook(t, books[journeyIndex(result.toLevel, books.length)]?.name || "") })}
              </p>
            ) : null}
            <div className="mt-5">
              <LevelBar xp={progress.xp} />
            </div>
          </section>
          <button type="button" className="qt-cta qt-gold" disabled={loading} onClick={() => void startRound()}>
            {loading ? t("games.quick.loading") : `${t("games.quick.playAgain")} ▸`}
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
              {count < COUNT_IN.length ? (
                <span key={count} className={`qt-count ${count === COUNT_IN.length - 1 ? "is-go" : ""}`}>
                  {count === COUNT_IN.length - 1 ? t("games.quick.go") : COUNT_IN[count]}
                </span>
              ) : null}
            </div>
          ) : (
            <>
              <p className="qt-ref">
                {shownBankBook(t, q.item.book)} {q.item.chapter}
                {q.retry ? ` · ${t("games.quick.again")}` : ""}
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
                  {q.item.explanation ? <span className="mt-1 block">{q.item.explanation}</span> : null}
                  <span className="qt-wrongref block">
                    {refLabel(t, q.item.ref)} · {t("games.quick.tapNext")}
                  </span>
                </button>
              ) : null}
            </>
          )}
        </div>

        <LevelBar xp={progress.xp + (r?.xp ?? 0)} />
        <div className="qt-inventory" aria-label={t("games.quick.powerUps")}>
          {POWER_UP_IDS.map((id) => (
            <PowerCard key={id} id={id} count={held[id] || 0} wobble={wobble === id} onUse={() => firePowerUp(id)} />
          ))}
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
.qt-full { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; padding: calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 14px); background-color: rgba(4, 8, 20, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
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
.qt-chapters { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; margin-top: 10px; }
.qt-chapters button { aspect-ratio: 1; border-radius: 12px; font-weight: 900; font-size: 15px; color: var(--qt-navy); background: #fff; border: 2px solid var(--qt-line); }
.qt-chapters button.is-on { background: var(--qt-blue); border-color: var(--qt-blue); color: #fff; }

/* the round: one light card, like Pflege's */
.qt-arcade { width: 100%; max-width: 600px; margin: 0 auto; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 18px; background: var(--qt-card); border: 3px solid rgba(255,255,255,.85); border-radius: 32px; padding: 18px 20px 20px; box-shadow: 0 20px 60px rgba(0,0,0,.4); overflow-y: auto; }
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
.qt-stage { flex: 1 0 auto; display: flex; flex-direction: column; padding-top: 8px; }
.qt-arcade > * { flex-shrink: 0; }
.qt-countwrap { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 260px; }
.qt-count { font-size: 130px; font-weight: 900; color: var(--qt-navy); animation: qt-zahl .6s ease-out; }
.qt-count.is-go { font-size: 88px; color: var(--qt-blue); }
.qt-ref { text-align: center; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: .1em; color: var(--qt-muted); }
.qt-qtext { text-align: center; font-size: 26px; font-weight: 900; line-height: 1.3; margin: 14px 4px 28px; }
.qt-answers { display: grid; grid-template-columns: 1fr; gap: 16px; }
.qt-answers.is-grid { grid-template-columns: 1fr 1fr; }
.qt-answer { min-height: 78px; border-radius: 20px; padding: 14px 16px; font-size: 21px; font-weight: 900; color: var(--qt-navy); background: #fff; border: 2px solid var(--qt-line); box-shadow: 0 5px 0 #D5DEEE; text-align: center; line-height: 1.25; }
.qt-answer:active:not(:disabled) { transform: translateY(4px); box-shadow: 0 1px 0 #D5DEEE; }
.qt-answer:disabled { cursor: default; }
.qt-answer.is-gap { visibility: hidden; }
.qt-answer.is-right { background: #DCFCE7; color: #14532D; border-color: #22C55E; box-shadow: 0 5px 0 #16A34A; }
.qt-answer.is-wrong { background: #FEE2E2; color: #7F1D1D; border-color: #EF4444; box-shadow: 0 5px 0 #DC2626; }
.qt-answer.is-dim { opacity: .35; }
.qt-wrongbox { margin-top: 18px; text-align: left; background: #FEE2E2; color: #7F1D1D; border-radius: 18px; padding: 14px 16px; font-size: 16px; line-height: 1.45; animation: qt-rein .3s ease-out; }
.qt-wrongref { color: #B91C1C; font-size: 13px; margin-top: 6px; }
.qt-inventory { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(92px, calc((100% - 48px) / 5)); gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 2px 2px 8px; margin: 0 -2px; }
.qt-inventory .qt-pc { scroll-snap-align: start; }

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
@media (prefers-reduced-motion: reduce) { .qt-root *, .qt-root { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; } }
`;
