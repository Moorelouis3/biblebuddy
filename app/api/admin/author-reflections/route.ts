import { NextRequest, NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  eventForDevotional,
  loadReflectionSet,
  publishDueReflections,
  reflectionStudies,
  saveReflectionSet,
} from "@/lib/authorReflections";
import { resolveLouisUserId } from "@/lib/bugReports";

/**
 * Louis's panel for daily author reflections and the AI-assisted replies in
 * live devotional discussions (2026-12-01). Owner only.
 *
 * GET   the studies that have reflections: every day with its question, text,
 *       approval and publishing state, plus what the AI replies have cost.
 * POST  { action: "approve_all" | "approve" | "unapprove" | "edit" | "publish_now", devotionalId, day?, text? }
 *       "publish_now" runs the publisher once for the days that are open (and
 *       approved); it is the manual twin of the cron and never publishes a day
 *       that has not opened.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ADMIN_EMAIL = "moorelouis3@gmail.com";

async function requireLouis(request: NextRequest): Promise<{ admin: SupabaseClient } | NextResponse> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "") || "";
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const auth = createClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || (data.user?.email || "").toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  return { admin: createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } }) };
}

async function aiUsage(admin: SupabaseClient) {
  const { data } = await admin
    .from("comment_reply_log")
    .select("action, reason, created_at")
    .eq("category_slug", "ai-devotional")
    .order("created_at", { ascending: false })
    .limit(2000);
  let replied = 0;
  let review = 0;
  let usd = 0;
  for (const row of data ?? []) {
    if (row.action === "replied" || row.action === "shadow") replied += 1;
    else review += 1;
    const match = /usd=([0-9.]+)/.exec(String(row.reason ?? ""));
    if (match) usd += Number(match[1]);
  }
  return { replied, leftForLouis: review, estimatedUsd: Math.round(usd * 10000) / 10000 };
}

export async function GET(request: NextRequest) {
  const auth = await requireLouis(request);
  if (auth instanceof NextResponse) return auth;
  const { admin } = auth;
  const studies = [];
  for (const study of reflectionStudies()) {
    const set = await loadReflectionSet(admin, study.devotionalId);
    if (set) studies.push(set);
  }
  return NextResponse.json({
    studies,
    publishingEnabled: process.env.AUTHOR_REFLECTIONS_PUBLISH === "1",
    aiRepliesEnabled: process.env.DEVOTIONAL_AI_REPLIES === "1" && Boolean(process.env.OPENAI_API_KEY),
    aiUsage: await aiUsage(admin),
  });
}

export async function POST(request: NextRequest) {
  const auth = await requireLouis(request);
  if (auth instanceof NextResponse) return auth;
  const { admin } = auth;
  const body = (await request.json().catch(() => null)) as {
    action?: string;
    devotionalId?: string;
    day?: number;
    text?: string;
  } | null;
  if (!body?.devotionalId || !body.action) return NextResponse.json({ error: "Bad request." }, { status: 400 });

  const set = await loadReflectionSet(admin, body.devotionalId);
  if (!set) return NextResponse.json({ error: "No reflections for that study." }, { status: 404 });
  const item = set.items.find((entry) => entry.day === body.day);

  switch (body.action) {
    case "approve_all":
      set.items.forEach((entry) => {
        if (!entry.publishedAt && entry.text.trim()) entry.status = "approved";
      });
      break;
    case "approve":
      if (!item) return NextResponse.json({ error: "Day not found." }, { status: 404 });
      if (!item.text.trim()) return NextResponse.json({ error: "That day is empty." }, { status: 400 });
      item.status = "approved";
      break;
    case "unapprove":
      if (!item) return NextResponse.json({ error: "Day not found." }, { status: 404 });
      if (item.publishedAt) return NextResponse.json({ error: "Already published." }, { status: 400 });
      item.status = "draft";
      break;
    case "edit":
      if (!item) return NextResponse.json({ error: "Day not found." }, { status: 404 });
      if (item.publishedAt) return NextResponse.json({ error: "Already published; edit the comment itself." }, { status: 400 });
      item.text = String(body.text ?? "").slice(0, 3000);
      item.editedAt = new Date().toISOString();
      item.status = "draft"; // an edited reflection needs approving again
      break;
    case "publish_now": {
      const event = eventForDevotional(body.devotionalId);
      const louisId = await resolveLouisUserId(admin);
      if (!event || !louisId) return NextResponse.json({ error: "Study or Louis account not found." }, { status: 404 });
      const report = await publishDueReflections(admin, { id: louisId, name: "Louis Moore" }, event, new Date(), false);
      return NextResponse.json({ report });
    }
    default:
      return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  }
  await saveReflectionSet(admin, set);
  return NextResponse.json({ set });
}
