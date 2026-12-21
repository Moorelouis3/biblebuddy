"use client";

/**
 * A live room's round in the game's own look (Louis, 2026-12-21: "any triva
 * game has to use my new triva mode"). It replaces the old table
 * (ClueTable.tsx, in git at cfc199c4a).
 *
 * The room's rules are unchanged and stay on the server
 * (lib/clueGame/engine.ts): everyone answers the same question, you see right
 * or wrong as soon as you answer, and the question closes when everyone has
 * answered or the time is up; the first right answer scores. This draws a
 * PublicMatch, which never holds the answer before you have given yours, or
 * anyone's choice before the question closes. There are no power-ups in a room: everyone plays level,
 * so the dock shows the players instead.
 */

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { PublicCard, PublicMatch } from "@/lib/clueGame/engine";
import { clueSound, quickSound, startClueMusic } from "@/lib/clueGame/sound";
import { MISSED_ART, pickPraise, pickWrong, preloadTriviaArt } from "@/lib/clueGame/triviaArt";
import { calmOn, triviaHaptic } from "@/lib/clueGame/triviaSettings";
import { useT } from "@/lib/i18n/useT";
import { refLabel, shownBook } from "./triviaText";
import { Photo } from "./TriviaScreens";
import { QT_CSS } from "./QuickTrivia";
import { BBT_CSS } from "./triviaCss";

const EXITS = ["fall", "shrink", "left", "spin", "up", "tip"];

export default function LiveRound({
  view, players, youId, now, onAnswer, onStudy, isHost, onPause, onResume, onLeave, overlay, roundLabel,
}: {
  view: PublicMatch;
  players: Array<{ id: string; name: string; avatar?: string | null }>;
  youId: string;
  /** Server-adjusted clock. */
  now: number;
  /** Lock in a choice (display index 0-3). */
  onAnswer: (choice: number) => void;
  onStudy: (card: PublicCard) => void;
  isHost?: boolean;
  onPause: () => void;
  onResume: () => void;
  onLeave: () => void;
  /** Shown in place of the round (the final results). */
  overlay?: ReactNode;
  roundLabel: string;
}) {
  const t = useT();
  const round = view.round;
  const quiz = round?.quiz ?? null;
  const revealed = !!round && round.revealedAt !== null;
  const paused = view.pausedAt !== null;
  const over = view.phase === "over";
  const tiebreak = !!round?.tiebreak;
  const inTiebreak = tiebreak && view.tiebreakers.includes(youId);
  const at = paused && view.pausedAt ? view.pausedAt : now;
  const introLeft = view.dealt === 1 && round && view.phase === "question" && !paused ? round.openAt - at : 0;
  const inIntro = introLeft > 0;
  const openMs = round ? Math.max(1, round.closesAt - round.openAt) : 1;
  const msLeft = round && view.phase === "question" ? Math.max(0, round.closesAt - Math.max(at, round.openAt)) : 0;
  const seconds = Math.min(Math.ceil(openMs / 1000), Math.ceil(msLeft / 1000));
  const nextIn = round?.revealedAt != null && view.phase === "reveal" ? Math.max(1, Math.ceil((round.revealedAt + view.settings.revealSeconds * 1000 - at) / 1000)) : 0;
  const roundKey = round ? `${view.dealt}:${view.history.length}` : "";
  const lastRegular = view.dealt >= view.deckSize;

  // My choice, shown at once (the server confirms it on the next view).
  const [picked, setPicked] = useState<{ key: string; choice: number } | null>(null);
  // Once the question has closed only the server's word counts: a tap that came in too late is no answer.
  const mine = round?.mine ?? (!revealed && picked && picked.key === roundKey ? picked.choice : null);
  const canAnswer = view.phase === "question" && !!round && !paused && !inIntro && msLeft > 0 && mine === null && (!tiebreak || inTiebreak);
  // Known once the question closes, or as soon as I have answered it.
  const correct = quiz?.correct ?? null;
  const known = correct !== null;
  const gotIt = correct !== null && mine === correct;
  const myPoints = revealed ? round?.points?.[youId] ?? 0 : 0;
  const nameOf = (id: string) => (id === youId ? t("games.trivia.table.you") : players.find((p) => p.id === id)?.name || t("games.trivia.table.aPlayer"));

  useLayoutEffect(() => {
    if (!calmOn()) return;
    document.documentElement.classList.add("bbt-calm");
    return () => document.documentElement.classList.remove("bbt-calm");
  }, []);
  useEffect(() => startClueMusic(), []);
  useEffect(() => preloadTriviaArt(), []);

  // The moment under the answers, from what just changed on the server's board.
  const [praise, setPraise] = useState<{ key: string; src: string } | null>(null);
  const streak = useRef(0);
  const lastPhrase = useRef<string | null>(null);
  const heard = useRef({ known: "", tick: "" });
  useEffect(() => {
    if (!known || !round || heard.current.known === roundKey) return;
    heard.current.known = roundKey;
    if (gotIt) {
      streak.current += 1;
      quickSound.combo(streak.current);
      triviaHaptic("light");
      const p = pickPraise(streak.current, lastPhrase.current, Math.random);
      lastPhrase.current = p?.phrase ?? null;
      setPraise(p ? { key: roundKey, src: p.src } : null);
    } else {
      streak.current = 0;
      if (mine !== null) {
        quickSound.wrong();
        triviaHaptic("medium");
        const src = pickWrong(Math.random);
        setPraise(src ? { key: roundKey, src } : null);
      } else {
        clueSound.missed();
        const src = !round.tiebreak || inTiebreak ? pickWrong(Math.random, MISSED_ART) : null;
        setPraise(src ? { key: roundKey, src } : null);
      }
    }
    // Once, when I see the answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [known, roundKey]);
  useEffect(() => {
    if (view.phase !== "question" || known || paused || inIntro || seconds > 3 || seconds < 1) return;
    const k = `${roundKey}:${seconds}`;
    if (heard.current.tick === k) return;
    heard.current.tick = k;
    quickSound.tick();
  }, [seconds, view.phase, known, paused, inIntro, roundKey]);

  const choose = (i: number) => {
    if (!canAnswer) return;
    setPicked({ key: roundKey, choice: i });
    clueSound.tap();
    onAnswer(i);
  };

  let outcome = "";
  if (revealed && round) {
    const scorer = Object.entries(round.points || {}).find(([, p]) => p > 0)?.[0];
    if (tiebreak) outcome = round.winnerId ? (round.winnerId === youId ? t("games.trivia.table.tbYouWin") : t("games.trivia.table.tbWins", { name: nameOf(round.winnerId) })) : t("games.trivia.table.tbNobody");
    else if (myPoints > 0) outcome = view.settings.speed ? t("games.trivia.table.rightPoints", { points: myPoints.toLocaleString(t.locale) }) : t("games.trivia.table.rightOne");
    else if (gotIt) outcome = scorer ? t("games.trivia.table.fasterName", { name: nameOf(scorer) }) : t("games.trivia.table.fasterSomeone");
    else if (mine === null) outcome = t("games.trivia.table.noAnswerZero");
    else outcome = view.settings.speed ? t("games.trivia.table.wrongZero") : t("games.trivia.table.wrongMinus");
  } else if (known) {
    // The points come when everyone is done: only the first right answer scores.
    outcome = gotIt ? t("games.trivia.table.rightNow") : tiebreak || view.settings.speed ? t("games.trivia.table.wrongZero") : t("games.trivia.table.wrongMinus");
  }
  const hint = paused
    ? ""
    : view.phase === "question" && !inIntro
      ? tiebreak && !inTiebreak
        ? t("games.trivia.table.hintWatchingTb")
        : known
          ? t("games.trivia.table.waitOthers")
          : mine !== null
          ? t("games.trivia.table.hintLockedWaiting")
          : tiebreak
            ? t("games.trivia.table.hintOneTry")
            : t("games.trivia.table.hintPickOne")
      : view.phase === "reveal"
        ? lastRegular
          ? tiebreak
            ? t("games.trivia.table.hintNextComing")
            : t("games.trivia.table.hintLastQuestion")
          : t("games.trivia.table.nextRoundIn", { round: view.dealt + 1, seconds: nextIn })
        : "";

  const status = (id: string): [string, string] => {
    if (!round || over || inIntro) return ["", ""];
    if (tiebreak && !view.tiebreakers.includes(id)) return [t("games.trivia.table.watching"), ""];
    if (revealed) {
      const a = round.answers?.[id];
      if (!a) return [t("games.trivia.table.noAnswer"), ""];
      return a.choice === correct ? ["✓", "is-right"] : ["✗", "is-wrong"];
    }
    if (known && id === youId) return gotIt ? ["✓", "is-right"] : ["✗", "is-wrong"];
    return round.locked.includes(id) || (id === youId && mine !== null) ? [t("games.trivia.table.lockedIn"), "is-locked"] : [t("games.trivia.table.thinking"), ""];
  };

  const css = <style>{QT_CSS + BBT_CSS}</style>;
  if (over && overlay) {
    return (
      <div className="qt-root qt-full qt-scroll">
        {css}
        <div className="bbt-results">{overlay}</div>
      </div>
    );
  }
  const short = quiz ? quiz.choices.every((c) => c.length <= 44) : true;
  const exit = EXITS[(view.dealt + view.history.length) % EXITS.length];
  const showPraise = known && praise?.key === roundKey ? praise : null;
  return (
    <div className={`qt-root qt-full ${known ? (gotIt ? "qt-flash-good" : mine !== null ? "qt-flash-bad" : "") : ""}`}>
      {css}
      <div className="qt-arcade">
        <div className="qt-hud">
          <button type="button" className="qt-x" aria-label={t("games.trivia.room.leave")} onClick={onLeave}>
            ✕
          </button>
          <span className="qt-qcount">{tiebreak ? t("games.trivia.table.tiebreaker") : `${Math.max(1, view.dealt)}/${view.deckSize}`}</span>
          <span className="flex-1" />
          {isHost ? (
            <button type="button" className="qt-badge" onClick={paused ? onResume : onPause}>
              {paused ? t("games.trivia.table.resume") : t("games.trivia.table.pause")}
            </button>
          ) : null}
          <span className="qt-xp">⭐ {(view.scores[youId] ?? 0).toLocaleString(t.locale)}</span>
        </div>
        <div className={`qt-clockrow ${view.phase === "question" && !inIntro && seconds <= 3 ? "is-low" : ""}`}>
          <span className="qt-clockicon" aria-hidden="true">⏱</span>
          <div className="qt-clock">
            <span className="qt-clockfill" style={{ width: `${inIntro ? 100 : (msLeft / openMs) * 100}%` }} />
          </div>
          <span className="qt-clocknum">{inIntro ? Math.ceil(openMs / 1000) : seconds}</span>
        </div>

        {inIntro || paused || !quiz ? (
          <div className="qt-stage">
            <div className="qt-countwrap">
              <p className="qt-ref">{roundLabel}</p>
              {paused ? (
                <p className="qt-qtext">{t("games.trivia.table.pausedHost")}</p>
              ) : introLeft > 3000 ? (
                <p className="qt-qtext">{t("games.trivia.table.howToBasic")}</p>
              ) : inIntro ? (
                <span key={Math.ceil(introLeft / 1000)} className="qt-count">{Math.max(1, Math.ceil(introLeft / 1000))}</span>
              ) : null}
            </div>
          </div>
        ) : (
          <>
            <div className={`qt-stage ${short ? "is-roomy" : ""}`}>
              <p className="qt-ref">{tiebreak ? t("games.trivia.table.tbHead") : `${shownBook(t, quiz.book ?? "Genesis")} ${quiz.chapter}`}</p>
              <p key={roundKey} className="qt-qtext qt-rein">{quiz.question}</p>
              <div className={`qt-answers ${short ? "is-grid" : ""}`} role="group" aria-label={t("games.trivia.table.chooseAnswer")}>
                {quiz.choices.map((text, i) => {
                  const right = correct === i;
                  const out = correct !== null && !right;
                  const cls = right ? `is-right ${gotIt ? "qt-good" : ""}` : out ? `is-wrong bbt-out ${mine === i ? "is-picked" : ""}` : mine === i ? "is-mine" : mine !== null ? "is-dim" : "";
                  return (
                    <button
                      key={`${roundKey}-${i}`}
                      type="button"
                      className={`qt-answer ${cls}`}
                      style={out ? ({ "--exit": `qt-ab-${exit}`, "--d": `${(mine === i ? 0.6 : 0.45) + i * 0.08}s` } as React.CSSProperties) : undefined}
                      disabled={!canAnswer}
                      aria-pressed={mine === i}
                      onClick={() => choose(i)}
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="qt-moments" aria-live="polite">
              <div className="qt-overlay bbt-livestage">
                {showPraise ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={showPraise.src} alt="" className="bbt-livepraise" />
                ) : null}
                {!showPraise && known && !gotIt && mine !== null ? <p className="bbt-nottime">{t("games.quick.notThisTime")}</p> : null}
                {outcome ? <p className="bbt-liveoutcome">{outcome}</p> : null}
                {known && !gotIt && quiz.explanation ? (
                  <p className="bbt-livewhy">
                    {quiz.explanation} {quiz.ref ? <b>{refLabel(t, quiz.ref)}</b> : null}
                  </p>
                ) : null}
                <div className="bbt-liverow">
                  {hint ? <p className="bbt-small">{hint}</p> : null}
                  {revealed && round?.card ? (
                    <button type="button" className="bbt-livelink" onClick={() => onStudy({ ...round.card, quiz })}>
                      {t("games.trivia.table.readIt")}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div className={`bbt-dock bbt-livedock ${players.length <= 2 ? "is-few" : ""}`}>
        {players.map((p) => {
          const [text, kind] = status(p.id);
          return (
            <div key={p.id} className={`bbt-liveplayer ${kind}`}>
              <Photo src={p.avatar ?? null} name={p.name} size={42} />
              <div>
              <b>{p.id === youId ? t("games.trivia.table.you") : p.name.split(/\s+/)[0]}</b>
              <span>⭐ {(view.scores[p.id] ?? 0).toLocaleString(t.locale)}</span>
              <em>{text || "\u00a0"}</em>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
