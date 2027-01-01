import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { consumeHeart, heartState, type HeartGame } from "@/lib/hearts/heartsServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Game hearts API — the only door to the balances (the tables are RLS-locked
 * to the service role, so a client cannot read or write them directly).
 *
 *   GET  /api/games/hearts?game=match        → current state for the signed-in user
 *   POST /api/games/hearts { game, ref }     → charge one session; ref makes the
 *                                              charge idempotent (refresh-safe)
 *
 * Auth matches the clue game API: a Supabase access token as a Bearer header.
 * Anonymous (guest) accounts have real user ids and are metered like anyone
 * else; a request with no usable token is answered as unenforced rather than
 * rejected, because someone we cannot identify cannot be metered — and games
 * must not break for them.
 */

const GAMES: HeartGame[] = ["trivia", "match", "word_search", "scrambled", "book_trivia", "memory"];

async function requestUserId(request: NextRequest): Promise<string | null> {
  const token = request.headers.get("authorization")?.replace(/^Bearer /i, "") || "";
  if (!token) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const admin = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data, error } = await admin.auth.getUser(token);
    if (error || !data.user) return null;
    return data.user.id;
  } catch {
    return null;
  }
}

function gameParam(value: string | null): HeartGame | null {
  return GAMES.includes(value as HeartGame) ? (value as HeartGame) : null;
}

export async function GET(request: NextRequest) {
  const game = gameParam(request.nextUrl.searchParams.get("game"));
  if (!game) return NextResponse.json({ error: "Unknown game" }, { status: 400 });
  const userId = await requestUserId(request);
  const state = await heartState(userId, game);
  return NextResponse.json(state);
}

export async function POST(request: NextRequest) {
  let body: { game?: string; ref?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const game = gameParam(body.game ?? null);
  const ref = String(body.ref || "").slice(0, 200);
  if (!game || !ref) return NextResponse.json({ error: "game and ref are required" }, { status: 400 });
  const userId = await requestUserId(request);
  const result = await consumeHeart(userId, game, ref);
  return NextResponse.json(result);
}
