"use client";

/**
 * A Feed challenge: the exact solo round someone finished (same 10
 * questions, same order, same timing), its leaderboard, and Play Challenge. The first
 * finished attempt per person is ranked; later ones are practice. An
 * unfinished attempt survives a reload (useLocalMatch persistKey).
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { bookItems, loadBook } from "@/lib/clueGame/bank";
import { createMatch, SOLO_SETTINGS, WEEKLY_SETTINGS, soloSetup, type ClueSelection, type PublicCard } from "@/lib/clueGame/engine";
import type { ClueRef } from "@/lib/clueGame/types";
import { clueApi, clueUserId, trackClue } from "@/lib/clueGame/track";
import { supabase } from "@/lib/supabaseClient";
import ClueTable from "./ClueTable";
import ChallengeChoices from "./BuddyChallenge";
import { Avatar, ClueHeader, ClueRoomFrame, ScriptureSheet, StudyCard } from "./ClueParts";
import { introMs, useLocalMatch } from "./useLocalMatch";
import { useT, type Translate } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { selectionText, weeklyText } from "./triviaText";

/** The challenge's name as shown: the weekly theme, or its book and chapters (the server sends English). */
function challengeName(t: Translate, c: Challenge) {
  if (c.weekly) return weeklyText(t, c.weekly.key, "title", c.weekly.title);
  return c.selection ? selectionText(t, c.selection) : c.deckName;
}

type Challenge = {
  id: string;
  creatorName: string;
  creatorScore: number;
  creatorAvatar?: string | null;
  deckIds: string[];
  deckName: string;
  selection: ClueSelection;
  cardIds: string[];
  /** Speed points (made since 2026-11-23); older ones keep +1/−1. */
  speed?: boolean;
  /** Made before the question bank: it cannot be replayed. */
  outdated?: boolean;
  creatorId?: string;
  attempts: number;
  /** Everyone who has finished it, in order: the chain letter. */
  chain?: Array<{ userId: string; name: string }>;
  leaderboard: Array<{ rank: number; userId: string; name: string; score: number; won: number }>;
  yourRanked: { score: number; won: number } | null;
  /** Weekly Bible Trivia (lib/clueGame/weekly.ts). */
  weekly?: { key?: string; title: string; intro: string; week: string; closed?: boolean; winner?: { name: string; score: number } | null } | null;
  /** Every book the questions come from (a weekly theme spans several). */
  books?: string[];
  error?: string;
};

function Board({ c }: { c: Challenge }) {
  const t = useT();
  return (
    <ol className="space-y-1.5 text-left">
      {c.leaderboard.map((row) => (
        <li key={row.userId} className="flex items-center gap-3 rounded-xl px-3 py-1.5" style={{ background: row.rank === 1 ? "#f6e7c1" : "rgba(255,255,255,.4)" }}>
          <span className="w-6 text-center font-black">{row.rank === 1 ? "👑" : row.rank}</span>
          <span className="min-w-0 flex-1 truncate font-bold">{row.name}</span>
          <span className="font-black">⭐ {row.score.toLocaleString(t.locale)}</span>
        </li>
      ))}
    </ol>
  );
}

function ChallengeRound({ c, from, onDone }: { c: Challenge; from: string | null; onDone: (c: Challenge, ranked: boolean, post: string | null) => void }) {
  const t = useT();
  const { match, view, now, act } = useLocalMatch(
    () => createMatch({ items: bookItems(c.selection.book), selection: c.selection, ...soloSetup("me", "You"), ...(c.speed ? { settings: c.weekly ? WEEKLY_SETTINGS : SOLO_SETTINGS } : {}), seed: 1, cardIds: c.cardIds }),
    { persistKey: `bb:clue-challenge:${c.id}`, mode: "challenge", deckIds: c.deckIds },
  );
  const [study, setStudy] = useState<PublicCard | null>(null);
  const [scripture, setScripture] = useState<ClueRef | null>(null);
  useEffect(() => {
    if (match.phase === "ready") {
      act({ type: "deal", now: Date.now() + introMs() });
      trackClue("clue_game_challenge_started", { challenge: c.id });
    }
  }, [match.phase, act, c.id]);
  useEffect(() => {
    if (match.phase !== "over") return;
    void (async () => {
      const res = await clueApi<{ ranked: boolean; challenge: Challenge; chainPost?: string | null }>(`/api/clue-game/challenges/${c.id}`, {
        method: "POST",
        body: { score: match.scores.me ?? 0, won: match.done.filter((d) => !d.tiebreak && (d.points.me ?? 0) > 0).length, from },
      });
      trackClue("clue_game_challenge_finished", { challenge: c.id, score: match.scores.me ?? 0, ranked: res.data.ranked });
      onDone(res.ok ? res.data.challenge : c, !!res.data.ranked, res.data.chainPost ?? null);
    })();
    // Submit once, when the round ends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [match.phase]);
  return (
    <>
      <ClueTable
        view={view}
        players={[{ id: "me", name: t("games.trivia.table.you") }]}
        youId="me"
        now={now}
        cardBack="/games/clue/genesis/art/card-back.webp"
        deckIds={c.deckIds}
        roundLabel={challengeName(t, c)}
        onAnswer={(choice) => act({ type: "answer", playerId: "me", choice })}
        onNext={c.speed ? () => act({ type: "next" }) : undefined}
        onLifeline={c.speed ? (kind) => act({ type: kind, playerId: "me" }) : undefined}
        onStudy={(card) => {
          setStudy(card);
          trackClue("clue_game_study_opened", { mode: "challenge", card: card.id });
        }}
      />
      {study ? <StudyCard card={study} onClose={() => setStudy(null)} onOpenRef={setScripture} /> : null}
      {scripture ? <ScriptureSheet target={scripture} onClose={() => setScripture(null)} /> : null}
      {match.phase === "over" ? <p className="mt-6 text-center font-bold" style={{ color: "#fff1c9" }}>{t("games.trivia.challenge.saving")}</p> : null}
    </>
  );
}

export default function ClueChallenge({ id }: { id: string }) {
  const t = useT();
  const [c, setC] = useState<Challenge | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState<null | { ranked: boolean; posted: boolean }>(null);
  // Whose link you came in on (?from=), so your Feed post says whose challenge you took.
  const [from, setFrom] = useState<string | null>(null);
  const [myId, setMyId] = useState<string | null>(null);
  useEffect(() => {
    try {
      setFrom(new URLSearchParams(window.location.search).get("from"));
    } catch {}
  }, []);
  const [review, setReview] = useState<PublicCard | null>(null);
  const [scripture, setScripture] = useState<ClueRef | null>(null);
  const [me, setMe] = useState<string | null>(null);

  // Your photo for the "vs" intro.
  useEffect(() => {
    void (async () => {
      const id = await clueUserId();
      if (!id) return;
      setMyId(id);
      const { data } = await supabase.from("profile_stats").select("profile_image_url").eq("user_id", id).maybeSingle();
      if (data?.profile_image_url) setMe(data.profile_image_url as string);
    })();
  }, []);

  useEffect(() => {
    void (async () => {
      const res = await clueApi<Challenge>(`/api/clue-game/challenges/${id}`);
      if (res.ok) {
        // The challenge's book has to be loaded before its questions can play.
        const books = res.data.books?.length ? res.data.books : [res.data.selection?.book || "genesis"];
        await Promise.all(books.map((b) => loadBook(b).catch(() => null)));
        setC(res.data);
        trackClue("clue_game_challenge_opened", { challenge: id });
        // An unfinished attempt goes straight back to the table.
        try {
          if (!res.data.outdated && window.localStorage.getItem(`bb:clue-challenge:${id}`)) setPlaying(true);
        } catch {}
      } else setError(res.data.error || "games.trivia.challenge.notFound");
    })();
  }, [id]);

  return (
    <ClueRoomFrame>
      <div className="pb-28">
        <ClueHeader backHref="/bible-study-games/clue" subtitle={playing ? undefined : (c ? challengeName(t, c) : "") || "Genesis"} badge={playing ? undefined : c?.weekly ? t("games.trivia.challenge.badgeWeekly") : t("games.trivia.challenge.badge")} hideLogo={playing} />
        {error ? (
          <div className="bb-clue-panel bb-clue-parchment text-center">
            <p className="bb-clue-serif text-xl font-bold">{error.startsWith("games.") ? t(error as MessageKey) : error}</p>
            <Link href="/bible-study-games/clue" className="bb-clue-btn bb-clue-btn-green mt-4 w-full">{t("games.trivia.challenge.playTrivia")}</Link>
          </div>
        ) : !c ? (
          <p className="mt-10 text-center font-bold" style={{ color: "#fff1c9" }}>{t("games.trivia.challenge.loading")}</p>
        ) : playing ? (
          <ChallengeRound
            c={c}
            from={from}
            onDone={(next, ranked, post) => {
              setC(next);
              setFinished({ ranked, posted: !!post });
              setPlaying(false);
            }}
          />
        ) : (
          <div className="bb-clue-panel bb-clue-parchment text-center">
            {/* You vs the challenger (Louis, 2026-11-22: "a challenge vs little intro"). */}
            {c.weekly && !finished ? (
              <div className="mb-2">
                <p className="text-[12px] font-black uppercase tracking-wide" style={{ color: "#8a5a12" }}>{t("games.trivia.challenge.weeklyLabel")}</p>
                <p className="mt-1 text-[14px] font-bold">{weeklyText(t, c.weekly.key, "intro", c.weekly.intro)}</p>
              </div>
            ) : null}
            {!finished && !c.weekly ? (
              <div className="bb-clue-vs" aria-label={t("games.trivia.challenge.versus", { name: c.creatorName })}>
                <span className="bb-clue-vs-side is-left">
                  <Avatar name={t("games.trivia.table.you")} src={me} size={78} />
                  <b>{t("games.trivia.table.you")}</b>
                </span>
                <span className="bb-clue-vs-mid">VS</span>
                <span className="bb-clue-vs-side is-right">
                  <Avatar name={c.creatorName} src={c.creatorAvatar ?? null} size={78} />
                  <b>{c.creatorName.split(/\s+/)[0]}</b>
                  <em>⭐ {c.creatorScore}</em>
                </span>
              </div>
            ) : null}
            <h2 className="bb-clue-serif bb-clue-title" style={{ color: "#2a1a0c", fontSize: 30 }}>
              {finished ? (finished.ranked ? t("games.trivia.challenge.scoreIn") : t("games.trivia.challenge.practiceDone")) : c.weekly ? challengeName(t, c) : t("games.trivia.challenge.scored", { name: c.creatorName, score: c.creatorScore })}
            </h2>
            <p className="mt-1 text-[15px] font-bold">
              {c.weekly
                ? finished?.ranked
                  ? t("games.trivia.challenge.weeklyRanked")
                  : c.weekly.closed
                    ? c.weekly.winner
                      ? t("games.trivia.challenge.weeklyOverWinner", { name: c.weekly.winner.name, score: c.weekly.winner.score.toLocaleString(t.locale) })
                      : t("games.trivia.challenge.weeklyOver")
                    : finished || c.yourRanked
                      ? t("games.trivia.challenge.firstTryOnly")
                      : t("games.trivia.challenge.weeklyEveryone", { count: c.cardIds.length })
                : finished
                ? finished.ranked
                  ? finished.posted
                    ? t("games.trivia.challenge.posted")
                    : t("games.trivia.challenge.firstTryBoard")
                  : t("games.trivia.challenge.firstTryOnly")
                : t("games.trivia.challenge.beatIt", { deck: challengeName(t, c), count: c.cardIds.length })}
            </p>
            {c.yourRanked && !finished ? <p className="mt-2 text-[14px] font-bold">{t("games.trivia.challenge.yourScore", { score: c.yourRanked.score })}</p> : null}
            {!c.weekly && c.chain && c.chain.length > 1 ? (
              <p className="mt-3 rounded-xl px-3 py-2 text-[14px] font-bold" style={{ background: "rgba(255,255,255,.45)" }}>
                {t("games.trivia.challenge.chain", { names: c.chain.map((r) => r.name.split(/\s+/)[0]).join(" → ") })}
              </p>
            ) : null}
            <div className="mt-4"><Board c={c} /></div>
            {/* Pass it on: anyone in the chain sends it to their own Buddies (2026-11-23). */}
            {/* Never on the Weekly Bible Trivia: the whole community already plays it (Louis, 2026-11-25). */}
            {!c.outdated && !c.weekly && myId && (c.creatorId === myId || c.chain?.some((r) => r.userId === myId)) ? (
              <div className="mt-4 grid gap-2">
                <ChallengeChoices passId={c.id} exclude={(c.chain || []).map((r) => r.userId).concat(c.creatorId ? [c.creatorId] : [])} />
              </div>
            ) : null}
            <p className="mt-2 text-[12px] font-bold opacity-70">{t.plural(c.attempts, "games.trivia.challenge.played.one", "games.trivia.challenge.played.other")}</p>
            {c.outdated ? (
              <p className="mt-4 text-[14px] font-bold">{t("games.trivia.challenge.outdated")}</p>
            ) : (
              <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big mt-4" onClick={() => setPlaying(true)}>
                ▶ {c.yourRanked || finished || c.weekly?.closed ? t("games.trivia.challenge.playPractice") : c.weekly ? t("games.trivia.challenge.playWeekly") : t("games.trivia.challenge.play")}
              </button>
            )}
            <Link href="/bible-study-games/clue" className="bb-clue-link mt-3 inline-flex">{t("games.trivia.challenge.ownRound")}</Link>
          </div>
        )}
      </div>
      {review ? <StudyCard card={review} onClose={() => setReview(null)} onOpenRef={setScripture} /> : null}
      {scripture ? <ScriptureSheet target={scripture} onClose={() => setScripture(null)} /> : null}
    </ClueRoomFrame>
  );
}
