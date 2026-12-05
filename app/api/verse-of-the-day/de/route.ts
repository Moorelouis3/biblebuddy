import { NextRequest, NextResponse } from "next/server";

/**
 * The German commentary of one Verse of the Day (Louis, 2026-12-05).
 *
 * The daily verse table is English. German readers got a German verse and
 * headings over English commentary (30 Nov: Proverbs 16:3). The German text of
 * each day lives in data/de/votd/<date>.json, translated once and reviewed,
 * never machine-translated on the fly. A day with no German file answers
 * { text: null } and the reader keeps the English, which the app then says.
 *
 * GET /api/verse-of-the-day/de?date=2026-11-30
 */

export const runtime = "nodejs";

const FIELDS = ["title", "author_section", "context_section", "meaning_section", "application_section", "takeaway", "reflection_question", "prayer"] as const;

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NextResponse.json({ error: "Bad date." }, { status: 400 });
  try {
    const mod = await import(`../../../../data/de/votd/${date}.json`);
    const file = (mod.default ?? mod) as Record<string, unknown>;
    const text: Record<string, string> = {};
    for (const field of FIELDS) if (typeof file[field] === "string" && file[field]) text[field] = file[field] as string;
    return NextResponse.json({ text }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
  } catch {
    return NextResponse.json({ text: null }, { headers: { "Cache-Control": "public, s-maxage=600" } });
  }
}
