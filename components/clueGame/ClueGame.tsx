"use client";

/**
 * Bible Trivia, presented by Bible Buddy (called Bible Clue until 2026-11-23,
 * when it replaced the old Bible Trivia everywhere).
 *
 * Since 2026-12-19 solo play is the Quick Study style game
 * (components/clueGame/QuickTrivia.tsx, Louis: "basic but simple"): a
 * 60-second round with combos and power-ups, in the reader's Bible Cover,
 * with no limit. It replaced the old solo flow here (menu with Joseph's card,
 * setup page, ten 10-second questions, results), which is gone.
 *
 * Multiplayer is unchanged: Host Room (the host picks the setup, then a room
 * code and link) or Join Room (enter the code). Challenges, Chapter Trivia
 * and Weekly Bible Trivia have their own pages.
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_SELECTION,
  booksWithQuestions,
  chaptersWithQuestions,
  cleanSelection,
  loadBook,
  selectionStatus,
  selectionToKeys,
} from "@/lib/clueGame/bank";
import { LEVEL_PICKER, SELECTION_LEVELS, type ClueSelectionLevel } from "@/lib/clueGame/types";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { levelLabel, selectionText, shownBook } from "./triviaText";

/** What each level asks (Louis, 2026-11-23: Hard, "but not super hard"). */
const LEVEL_HINT: Record<ClueSelectionLevel, MessageKey> = {
  beginner: "games.trivia.levelHint.beginner",
  medium: "games.trivia.levelHint.medium",
  hard: "games.trivia.levelHint.hard",
  mixed: "games.trivia.levelHint.mixed",
};

import type { ClueSelection } from "@/lib/clueGame/engine";
import { clueApi, trackClue } from "@/lib/clueGame/track";
import { supabase } from "@/lib/supabaseClient";
import { ClueHeader, ClueRoomFrame } from "./ClueParts";
import QuickTrivia from "./QuickTrivia";

const SETUP_KEY = "bb:clue-setup";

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
/* ---------- Game setup: book, chapters, level ---------- */

function SetupPicker({
  onStart,
  startLabel,
  busy,
  error,
  initial,
}: {
  onStart: (sel: ClueSelection) => void;
  startLabel: string;
  busy?: boolean;
  error?: string | null;
  /** A preset (a link like ?book=exodus&chapters=3): it wins over the saved setup. */
  initial?: ClueSelection | null;
}) {
  const t = useT();
  const [sel, setSel] = useState<ClueSelection>(DEFAULT_SELECTION);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  const [loadingBook, setLoadingBook] = useState(false);
  const books = booksWithQuestions();
  // The last setup comes back (it lives on this device only).
  useEffect(() => {
    const saved = initial ?? cleanSelection(readJson(SETUP_KEY, DEFAULT_SELECTION));
    const id = window.setTimeout(() => {
      setSel(saved);
      if (saved.chapters !== "all") {
        setPicking(true);
        setPicked(saved.chapters);
      }
    }, 0);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const chapters = chaptersWithQuestions(sel.book);
  const current: ClueSelection = { ...sel, chapters: picking ? picked : "all" };
  const status = picking && !picked.length ? null : selectionStatus(current);
  const toggle = (n: number) => setPicked((list) => (list.includes(n) ? list.filter((x) => x !== n) : [...list, n].sort((a, b) => a - b)));
  const start = async () => {
    if (!status?.enough || loadingBook) return;
    writeJson(SETUP_KEY, current);
    // The book's questions load when a game starts (they are not all in the page).
    setLoadingBook(true);
    await loadBook(current.book).catch(() => null);
    setLoadingBook(false);
    onStart(current);
  };
  return (
    <div className="bb-clue-panel bb-clue-parchment bb-clue-setup">
      {/* Level first (Louis, 2026-12-07). Hidden while the levels were being filled (LEVEL_PICKER). */}
      {LEVEL_PICKER ? (
        <>
          <p className="bb-clue-setup-step">{t("games.trivia.setup.stepLevel")}</p>
          <div className="bb-clue-tabs">
            {SELECTION_LEVELS.map((lv) => (
              <button key={lv} type="button" className={sel.level === lv ? "is-on" : ""} onClick={() => setSel((s) => ({ ...s, level: lv }))}>
                {levelLabel(t, lv)}
              </button>
            ))}
          </div>
          <p className="mt-1 text-center text-[12.5px] font-bold opacity-75">{t(LEVEL_HINT[sel.level])}</p>
        </>
      ) : null}

      <p className="bb-clue-setup-step">{t("games.trivia.setup.stepBook")}</p>
      <select
        className="bb-clue-input w-full text-center font-bold"
        style={{ height: 48, fontSize: 18 }}
        value={sel.book}
        aria-label={t("games.trivia.setup.book")}
        onChange={(e) => {
          setSel((s) => ({ ...s, book: e.target.value }));
          setPicked([]);
        }}
      >
        {books.map((b) => (
          <option key={b.id} value={b.id}>
            {shownBook(t, b.name)}
          </option>
        ))}
      </select>

      <p className="bb-clue-setup-step">{t("games.trivia.setup.stepChapters")}</p>
      <div className="bb-clue-tabs">
        <button type="button" className={!picking ? "is-on" : ""} onClick={() => setPicking(false)}>{t("games.trivia.setup.allChapters")}</button>
        <button type="button" className={picking ? "is-on" : ""} onClick={() => setPicking(true)}>{t("games.trivia.setup.selectChapters")}</button>
      </div>
      {picking ? (
        <div className="bb-clue-chapters" role="group" aria-label={t("games.trivia.setup.chapters")}>
          {chapters.map((n) => (
            <button key={n} type="button" className={picked.includes(n) ? "is-on" : ""} aria-pressed={picked.includes(n)} onClick={() => toggle(n)}>
              {n}
            </button>
          ))}
        </div>
      ) : null}


      <div className="bb-clue-setup-summary" aria-live="polite">
        {!status ? (
          <p>{t("games.trivia.setup.tapChapters")}</p>
        ) : status.enough ? (
          <>
            <p className="font-black">{selectionText(t, current)}</p>
            <p className="text-[13px]">
              {t("games.trivia.setup.summary", { round: status.round, count: status.count })}
            </p>
          </>
        ) : (
          <p className="font-bold" style={{ color: "#8a1f12" }}>
            {status.count === 0
              ? t("games.trivia.setup.noQuestions", { selection: selectionText(t, current) })
              : t("games.trivia.setup.onlyCount", { selection: selectionText(t, current), count: status.count, needed: status.needed })}
          </p>
        )}
      </div>
      <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big mt-3" disabled={!status?.enough || busy || loadingBook} onClick={() => void start()}>
        {loadingBook ? t("games.trivia.setup.loading") : startLabel}
      </button>
      {error ? (
        <p className="mt-3 rounded-xl px-3 py-2 text-center text-[14px] font-bold" style={{ background: "#fde2dc", color: "#8a1f12" }} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- Multiplayer: Host Room or Join Room ---------- */

function Multiplayer({ onBack }: { onBack: () => void }) {
  const t = useT();
  const router = useRouter();
  const [step, setStep] = useState<"choose" | "host" | "join">("choose");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Create the room. A failure used to leave the button looking dead (the
   * error was never shown on this screen; Louis, 2026-11-22). Now: an expired
   * sign-in is refreshed and tried once more, the reason is shown under the
   * button, and every failure is logged so it can be seen from the admin side.
   */
  const host = async (selection: ClueSelection) => {
    if (busy) return;
    setBusy(true);
    setError(null);
    const create = () => clueApi<{ code?: string; error?: string }>("/api/clue-game/rooms", { method: "POST", body: { selection } });
    let res = await create();
    if (res.status === 401) {
      await supabase.auth.refreshSession().catch(() => null);
      res = await create();
    }
    if (res.ok && res.data.code) {
      trackClue("clue_game_room_created", { decks: selectionToKeys(selection) });
      router.push(`/bible-study-games/clue/room/${res.data.code}`);
      return;
    }
    const message =
      res.status === 401
        ? t("games.trivia.multi.signedOut")
        : res.status === 0
          ? t("games.trivia.multi.noConnection")
          : res.data.error || t("games.trivia.multi.createFailed");
    trackClue("clue_game_room_failed", { status: res.status, error: String(res.data.error || "").slice(0, 160) });
    setError(message);
    setBusy(false);
  };

  if (step === "host") return <SetupPicker startLabel={busy ? t("games.trivia.multi.creating") : t("games.trivia.multi.create")} onStart={host} busy={busy} error={error} />;
  return (
    <div className="bb-clue-panel bb-clue-parchment">
      {step === "choose" ? (
        <div className="flex flex-col gap-3">
          <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big" onClick={() => setStep("host")}>{t("games.trivia.multi.host")}</button>
          <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big" onClick={() => setStep("join")}>{t("games.trivia.multi.join")}</button>
          <p className="mt-1 text-center text-[14px]">{t("games.trivia.multi.withFriends")}</p>
          <button type="button" className="bb-clue-link mx-auto" onClick={onBack}>{t("games.trivia.back")}</button>
        </div>
      ) : (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const c = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
            if (c.length >= 4) router.push(`/bible-study-games/clue/room/${c}`);
          }}
        >
          <h2 className="bb-clue-serif text-center text-2xl font-bold">{t("games.trivia.multi.enterCode")}</h2>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="bb-clue-input bb-clue-code text-center"
            style={{ height: 72, fontSize: 34 }}
            maxLength={8}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            placeholder="ABCDE"
            aria-label={t("games.trivia.multi.roomCode")}
          />
          <button type="submit" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big" disabled={code.replace(/[^A-Z0-9]/gi, "").length < 4}>{t("games.trivia.multi.joinButton")}</button>
          <button type="button" className="bb-clue-link mx-auto" onClick={() => setStep("choose")}>{t("games.trivia.back")}</button>
        </form>
      )}
      {error ? <p className="mt-3 text-center text-[14px] font-bold text-[#8a2418]">{error}</p> : null}
    </div>
  );
}

/* ---------- the app ---------- */

export default function ClueGame() {
  const t = useT();
  const [screen, setScreen] = useState<"quick" | "multi">("quick");
  // A link straight into a book (?book=exodus&chapters=3&level=medium), e.g.
  // from the old Bible Trivia pages: Quick Study opens on it as practice.
  const [preset, setPreset] = useState<ClueSelection | null>(null);

  useEffect(() => {
    // Where they came from, for the Bible Trivia analytics tab: the Games page
    // link says so in the URL; anything else is "direct".
    const params = new URLSearchParams(window.location.search);
    const from = params.get("from") || "direct";
    const book = params.get("book");
    trackClue("clue_game_opened", { deck: book || "genesis", from });
    if (book) {
      const chapters = params.get("chapters");
      const sel = cleanSelection({ book, level: params.get("level") || "beginner", chapters: chapters ? chapters.split(",") : "all" });
      const id = window.setTimeout(() => setPreset(sel), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  if (screen === "quick") {
    return <QuickTrivia key={preset ? selectionToKeys(preset).join("|") : "saved"} preset={preset} onMultiplayer={() => setScreen("multi")} />;
  }
  return (
    <ClueRoomFrame>
      <div className="pb-28">
        <ClueHeader onBack={() => setScreen("quick")} />
        <div className="bb-clue-banner"><h1 className="bb-clue-serif">{t("games.trivia.multiplayer")}</h1></div>
        <Multiplayer onBack={() => setScreen("quick")} />
      </div>
    </ClueRoomFrame>
  );
}
