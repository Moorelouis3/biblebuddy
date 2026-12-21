"use client";

/**
 * A private Bible Clue Game room: lobby, the shared table, final standings.
 *
 * The server owns the game (lib/clueGame/server.ts). This screen only shows
 * what the server sends (never an answer before its reveal) and sends what
 * the player does. It refreshes when the server pings the room's Realtime
 * channel, when a local timer reaches a clue or deal boundary, and every few
 * seconds as a fallback, so a dropped ping or a reconnect recovers the table.
 * Invites go out as /play/<CODE> (components/clueGame/InviteSheet.tsx), which
 * sends signed-out people through sign-up and back here. The room path itself
 * still works as a link: proxy.ts keeps ?next= through sign-up.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PublicCard, PublicMatch } from "@/lib/clueGame/engine";
import type { ClueRef } from "@/lib/clueGame/types";
import { clueApi, trackClue } from "@/lib/clueGame/track";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import { selectionFromKeys } from "@/lib/clueGame/bank";
import { selectionText, shownBook } from "./triviaText";
import InviteSheet from "./InviteSheet";
import { supabase } from "@/lib/supabaseClient";
import LiveRound from "./LiveRound";
import ClueResults, { ReviewList } from "./ClueResults";
import { Avatar, ClueHeader, ClueRoomFrame, ScriptureSheet, StudyCard } from "./ClueParts";

type RoomView = {
  code: string;
  hostId: string;
  status: "lobby" | "playing" | "over" | "closed";
  deckIds: string[];
  deckName: string;
  you: string;
  players: Array<{ id: string; name: string; avatar: string | null }>;
  match: PublicMatch | null;
  version?: number;
  error?: string;
};

export default function ClueRoom({ code }: { code: string }) {
  const t = useT();
  const router = useRouter();
  const [room, setRoom] = useState<RoomView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [study, setStudy] = useState<PublicCard | null>(null);
  const [scripture, setScripture] = useState<ClueRef | null>(null);
  const [review, setReview] = useState(false);
  const [flash, setFlash] = useState<{ text: string; key: number } | null>(null);
  const [inviting, setInviting] = useState(false);
  const autoInvited = useRef(false);
  const inflight = useRef(false);

  const apply = useCallback((data: RoomView, sentAt: number) => {
    if (data.match?.serverNow) setOffset(data.match.serverNow - (sentAt + Date.now()) / 2);
    setRoom((was) => (was && (was.version ?? 0) > (data.version ?? 0) ? was : data));
  }, []);

  const refresh = useCallback(async () => {
    if (inflight.current) return;
    inflight.current = true;
    const sentAt = Date.now();
    const res = await clueApi<RoomView>(`/api/clue-game/rooms/${code}`);
    inflight.current = false;
    if (res.ok) apply(res.data, sentAt);
    else if (res.status === 403) {
      const joined = await clueApi<RoomView>(`/api/clue-game/rooms/${code}`, { method: "POST", body: { op: "join" } });
      if (joined.ok) apply(joined.data, sentAt);
      else setError(joined.data.error || "games.trivia.room.couldNotJoin");
    } else setError(res.data.error || "games.trivia.room.closed");
  }, [code, apply]);

  const send = useCallback(
    async (op: string, choice?: number) => {
      const sentAt = Date.now();
      const res = await clueApi<RoomView>(`/api/clue-game/rooms/${code}`, { method: "POST", body: { op, choice } });
      if (res.ok) apply(res.data, sentAt);
      else setFlash({ text: res.data.error || "games.trivia.room.didNotGo", key: Date.now() });
    },
    [code, apply],
  );

  // Join on arrival (a link or a typed code both land here), then load.
  useEffect(() => {
    void (async () => {
      const sentAt = Date.now();
      const res = await clueApi<RoomView>(`/api/clue-game/rooms/${code}`, { method: "POST", body: { op: "join" } });
      if (res.ok) {
        apply(res.data, sentAt);
        trackClue("clue_game_room_joined", { room: code });
      } else setError(res.data.error || "games.trivia.room.couldNotJoin");
    })();
  }, [code, apply]);

  // Realtime pings, plus a slow fallback poll while the room is open.
  useEffect(() => {
    const channel = supabase
      .channel(`clue-room-${code}`)
      .on("broadcast", { event: "changed" }, () => void refresh())
      .subscribe();
    const poll = window.setInterval(() => void refresh(), 4000);
    return () => {
      window.clearInterval(poll);
      void supabase.removeChannel(channel);
    };
  }, [code, refresh]);

  // The local clock, corrected to the server's. When a question closes or the next one is due,
  // ask the server (it moves the game on; nobody's device decides).
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now() + offset), 150);
    return () => window.clearInterval(id);
  }, [offset]);
  const m = room?.match;
  const boundary =
    m && m.round && m.pausedAt === null
      ? m.phase === "question"
        ? m.round.closesAt
        : m.phase === "reveal" && m.round.revealedAt
          ? m.round.revealedAt + m.settings.revealSeconds * 1000
          : null
      : null;
  const due = boundary !== null && now >= boundary + 150;
  useEffect(() => {
    if (!due) return;
    const id = window.setTimeout(() => void refresh(), 0);
    return () => window.clearTimeout(id);
  }, [due, refresh]);

  useEffect(() => {
    if (!flash) return;
    const id = window.setTimeout(() => setFlash(null), 2200);
    return () => window.clearTimeout(id);
  }, [flash]);

  // The invite pops up by itself for a host alone in a new room.
  useEffect(() => {
    if (!room || autoInvited.current) return;
    if (room.status !== "lobby" || room.hostId !== room.you || room.players.length !== 1) return;
    const id = window.setTimeout(() => {
      autoInvited.current = true;
      setInviting(true);
    }, 300);
    return () => window.clearTimeout(id);
  }, [room]);
  const openStudy = (card: PublicCard) => {
    setStudy(card);
    trackClue("clue_game_study_opened", { mode: "room", card: card.id });
  };

  const isHost = room ? room.hostId === room.you : false;
  // The room's selection in the reader's language (the server sends it in English as deckName).
  const deckName = room ? (room.deckIds?.length ? selectionText(t, selectionFromKeys(room.deckIds)) : room.deckName) : "";
  // Our own fallbacks are stored as message keys; the server's errors come as text.
  const shownError = (text: string) => (text.startsWith("games.") ? t(text as MessageKey) : text);
  const nameOf = (id: string) => (room && id === room.you ? t("games.trivia.table.you") : room?.players.find((p) => p.id === id)?.name || t("games.trivia.table.aPlayer"));
  return (
    <ClueRoomFrame>
      <div className="pb-28">
        <ClueHeader backHref="/bible-study-games/clue" subtitle={room && room.status !== "lobby" ? undefined : deckName || shownBook(t, "Genesis")} badge={room?.status === "lobby" ? t("games.trivia.room.badge") : undefined} hideLogo={!!room && room.status !== "lobby"} />
        {error ? (
          <div className="bb-clue-panel bb-clue-parchment text-center">
            <p className="bb-clue-serif text-xl font-bold">{shownError(error)}</p>
            <Link href="/bible-study-games/clue" className="bb-clue-btn bb-clue-btn-green mt-4 w-full">{t("games.trivia.room.backToGame")}</Link>
          </div>
        ) : !room ? (
          <p className="mt-10 text-center font-bold" style={{ color: "#fff1c9" }}>{t("games.trivia.room.opening")}</p>
        ) : room.status === "lobby" || !m ? (
          <div className="bb-clue-panel bb-clue-parchment text-center">
            <p className="text-[13px] font-black uppercase tracking-[0.14em] opacity-70">{t("games.trivia.multi.roomCode")}</p>
            <p className="bb-clue-code">{code}</p>
            <button type="button" className="bb-clue-btn bb-clue-btn-green mt-3 w-full" onClick={() => setInviting(true)}>
              {t("games.trivia.room.invite")}
            </button>
            <p className="mt-2 text-[13px] font-bold">{t("games.trivia.room.readCode")}</p>
            <p className="mt-4 rounded-xl px-3 py-2 text-[14px] font-bold" style={{ background: "rgba(255,255,255,.5)" }}>
              {t("games.trivia.room.upTo", { deck: deckName })}
            </p>
            <p className="mt-2 text-[13px] leading-snug">{t("games.trivia.table.howToBasic")}</p>
            <h3 className="bb-clue-serif mt-4 text-lg font-bold">{t("games.trivia.room.players", { count: room.players.length })}</h3>
            <ul className="mt-2 flex flex-wrap justify-center gap-4">
              {room.players.map((p) => (
                <li key={p.id} className="flex w-20 flex-col items-center gap-1">
                  <Avatar name={p.name} src={p.avatar} size={52} />
                  <span className="w-full truncate text-[13px] font-bold">{p.id === room.you ? t("games.trivia.table.you") : p.name}</span>
                  {p.id === room.hostId ? <span className="text-[10px] font-black uppercase opacity-60">{t("games.trivia.room.host")}</span> : null}
                </li>
              ))}
            </ul>
            {isHost ? (
              <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big mt-5" onClick={() => void send("start")}>
                {room.players.length < 2 ? t("games.trivia.room.startOrWait") : t("games.trivia.room.start")}
              </button>
            ) : (
              <p className="bb-clue-serif mt-5 text-lg italic">{t("games.trivia.room.waitingHost")}</p>
            )}
          </div>
        ) : (
          <LiveRound
            view={m}
            players={room.players}
            youId={room.you}
            now={now}
            roundLabel={deckName.split(" · ")[0]}
            onLeave={() => router.push("/bible-study-games/clue")}
            onAnswer={(choice) => void send("answer", choice)}
            onStudy={openStudy}
            isHost={isHost}
            onPause={() => void send("pause")}
            onResume={() => void send("resume")}
            overlay={
              m.phase !== "over" ? undefined : review ? (
                <div className="bb-clue-panel bb-clue-parchment">
                  <h2 className="bb-clue-serif bb-clue-title" style={{ color: "#2a1a0c" }}>{t("games.trivia.room.theQuestions")}</h2>
                  <div className="mt-4"><ReviewList cards={m.history} youId={room.you} onStudy={openStudy} onOpenRef={setScripture} nameOf={nameOf} /></div>
                  <button type="button" className="bb-clue-btn mt-5 w-full" onClick={() => setReview(false)}>{t("games.trivia.backToResults")}</button>
                </div>
              ) : (
                <ClueResults
                  mode="room"
                  heading={m.winnerSideIds.includes(room.you) ? (m.winnerSideIds.length > 1 ? t("games.trivia.room.tie") : t("games.trivia.room.youWin")) : t("games.trivia.room.gameOver")}
                  lost={!m.winnerSideIds.includes(room.you)}
                  deckName={deckName}
                  score={m.scores[room.you] ?? 0}
                  won={m.history.filter((c) => !c.tiebreak && (c.points[room.you] ?? 0) > 0).length}
                  total={m.deckSize}
                  wonCards={m.history.filter((c) => (c.tiebreak ? c.winnerId === room.you : (c.points[room.you] ?? 0) > 0))}
                  onReview={() => setReview(true)}
                  standings={
                    <ol className="space-y-1.5 text-left">
                      {[...room.players]
                        .sort((x, y) => (m.scores[y.id] ?? 0) - (m.scores[x.id] ?? 0))
                        .map((p, i) => (
                          <li key={p.id} className="flex items-center gap-3 rounded-2xl px-3 py-1.5" style={{ background: m.winnerSideIds.includes(p.id) ? "#f6e7c1" : "rgba(255,255,255,.4)" }}>
                            <span className="w-5 text-center font-black">{i + 1}</span>
                            <span className="min-w-0 flex-1 truncate font-bold">{p.id === room.you ? t("games.trivia.table.you") : p.name}</span>
                            <span className="font-black">⭐ {m.scores[p.id] ?? 0}</span>
                          </li>
                        ))}
                    </ol>
                  }
                  secondary={
                    <>
                      {isHost ? (
                        <button type="button" className="bb-clue-btn bb-clue-btn-green bb-clue-btn-big" onClick={() => { setReview(false); void send("rematch"); }}>
                          {t("games.trivia.room.rematch")}
                        </button>
                      ) : (
                        <p className="text-[14px] font-bold">{t("games.trivia.room.hostRematch")}</p>
                      )}
                      <Link href="/bible-study-games/clue" className="bb-clue-btn w-full">{t("games.trivia.room.leave")}</Link>
                    </>
                  }
                />
              )
            }
          />
        )}
      </div>
      {flash ? <div key={flash.key} className="bb-clue-flash is-wrong" role="status">{shownError(flash.text)}</div> : null}
      {inviting ? <InviteSheet code={code} onClose={() => setInviting(false)} /> : null}
      {study ? <StudyCard card={study} onClose={() => setStudy(null)} onOpenRef={setScripture} /> : null}
      {scripture ? <ScriptureSheet target={scripture} onClose={() => setScripture(null)} /> : null}
    </ClueRoomFrame>
  );
}
