import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { resolveLouisUserId } from "@/lib/bugReports";
import { eventForDevotional, publishDueReflections, reflectionStudies } from "@/lib/authorReflections";

/**
 * Publishes the approved daily author reflections for days that have opened
 * (Louis, 2026-12-01). Run it every 30 minutes or so; it is safe to run as
 * often as you like: each reflection has a fixed comment id, so a second run
 * finds it already there.
 *
 * OFF until AUTHOR_REFLECTIONS_PUBLISH=1. Until then it only REPORTS what it
 * would publish. ?dry=1 forces a report even when publishing is on.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true;
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const admin = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });

  const enabled = process.env.AUTHOR_REFLECTIONS_PUBLISH === "1";
  const dryRun = !enabled || request.nextUrl.searchParams.get("dry") === "1";
  const louisId = await resolveLouisUserId(admin);
  if (!louisId) return NextResponse.json({ error: "No Louis account." }, { status: 500 });

  const now = new Date();
  const reports = [];
  for (const study of reflectionStudies()) {
    const event = eventForDevotional(study.devotionalId);
    if (!event) continue;
    reports.push(await publishDueReflections(admin, { id: louisId, name: "Louis Moore" }, event, now, dryRun));
  }
  return NextResponse.json({ ok: true, publishingEnabled: enabled, dryRun, reports });
}
