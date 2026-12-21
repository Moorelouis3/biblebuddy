"use client";

/**
 * A Feed challenge: the exact solo round someone finished (same 10
 * questions, same order, same timing), its leaderboard, and Play Challenge. The first
 * finished attempt per person is ranked; later ones are practice. An
 * unfinished attempt survives a reload (the round's saveKey).
 *
 * Since 2026-12-21 the round is the game's own (QuickTrivia.tsx with a fixed
 * round), for Weekly Bible Trivia too. The leaderboard's points are worked out
 * exactly as before, so scores from before and after compare.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { bookItems, loadBook } from "@/lib/clueGame/bank";
import { DEFAULT_CLUE_SETTINGS, WEEKLY_SETTINGS, type BankItem, type ClueSelection } from "@/lib/clueGame/engine";
import { ROUND_MS } from "@/lib/clueGame/quickStudy";
import { clueApi, clueUserId, trackClue } from "@/lib/clueGame/track";
import { supabase } from "@/lib/supabaseClient";
import QuickTrivia, { type RoundEnd } from "./QuickTrivia";
import ChallengeChoices from "./BuddyChallenge";
import { Avatar, ClueHeader, ClueRoomFrame } from "./ClueParts";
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

const saveKeyFor = (id: string) => `bb:trivia-round:${id}`;

function ChallengeRound({ c, onEnd, onLeave }: { c: Challenge; onEnd: (r: RoundEnd) => void; onLeave: () => void }) {
  const t = useT();
  useEffect(() => trackClue("clue_game_challenge_started", { challenge: c.id }), [c.id]);
  // The same time in all as when each question had its own clock: 15 seconds a question on the Weekly, 10 on a challenge.
  const each = (c.weekly ? WEEKLY_SETTINGS.answerSeconds! : DEFAULT_CLUE_SETTINGS.answerSeconds) * 1000;
  const items = () => {
    const all = new Map((c.books?.length ? c.books : [c.selection.book]).flatMap((b) => bookItems(b)).map((q) => [q.id, q]));
    return c.cardIds.map((id) => all.get(id)).filter((q): q is BankItem => !!q);
  };
  return (
    <QuickTrivia
      embed={{
        kind: "challenge",
        label: challengeName(t, c),
        src: { book: c.selection.book, chapter: 0, level: c.selection.level === "mixed" ? "medium" : c.selection.level },
        pick: items,
        // Challenges made from a chapter round (no speed points) had that round's 60 seconds.
        roundMs: c.speed ? each * c.cardIds.length : ROUND_MS,
        speedMs: c.speed ? each : undefined,
        saveKey: saveKeyFor(c.id),
        onEnd,
        onExit: onLeave,
        doneLabel: t("games.trivia.buddy.leaderboard"),
        onDone: onLeave,
      }}
    />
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
  const [saving, setSaving] = useState(false);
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
          if (!res.data.outdated && window.localStorage.getItem(saveKeyFor(id))) setPlaying(true);
        } catch {}
      } else setError(res.data.error || "games.trivia.challenge.notFound");
    })();
  }, [id]);

  /** The round is over: send the score at once, while the results are on screen. */
  const submit = async (r: RoundEnd) => {
    setSaving(true);
    const res = await clueApi<{ ranked: boolean; challenge: Challenge; chainPost?: string | null }>(`/api/clue-game/challenges/${id}`, {
      method: "POST",
      body: { score: r.score, won: r.right, from },
    });
    trackClue("clue_game_challenge_finished", { challenge: id, score: r.score, ranked: res.data.ranked });
    if (res.ok) setC(res.data.challenge);
    setFinished({ ranked: !!res.data.ranked, posted: !!res.data.chainPost });
    setSaving(false);
  };

  if (playing && c) return <ChallengeRound c={c} onEnd={(r) => void submit(r)} onLeave={() => setPlaying(false)} />;

  return (
    <ClueRoomFrame>
      <div className="pb-28">
        <ClueHeader backHref="/bible-study-games/clue" subtitle={(c ? challengeName(t, c) : "") || "Genesis"} badge={c?.weekly ? t("games.trivia.challenge.badgeWeekly") : t("games.trivia.challenge.badge")} />
        {error ? (
          <div className="bb-clue-panel bb-clue-parchment text-center">
            <p className="bb-clue-serif text-xl font-bold">{error.startsWith("games.") ? t(error as MessageKey) : error}</p>
            <Link href="/bible-study-games/clue" className="bb-clue-btn bb-clue-btn-green mt-4 w-full">{t("games.trivia.challenge.playTrivia")}</Link>
          </div>
        ) : !c ? (
          <p className="mt-10 text-center font-bold" style={{ color: "#fff1c9" }}>{t("games.trivia.challenge.loading")}</p>
        ) : saving ? (
          <p className="mt-10 text-center font-bold" style={{ color: "#fff1c9" }}>{t("games.trivia.challenge.saving")}</p>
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
    </ClueRoomFrame>
  );
}
