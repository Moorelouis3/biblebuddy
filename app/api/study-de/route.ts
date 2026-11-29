import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * A study guide's days in German, for a signed-in reader.
 *
 * GET /api/study-de?devotionalId=<uuid>  →  { days: { "1": { title, text }, … } }
 * or { days: null } when the study has no German edition yet.
 *
 * The text is built by scripts/build-german-studies.mjs from Louis's own
 * translation. It is served here, behind sign-in like the English days, and
 * not from public/, so the books are not a free download.
 */

export const dynamic = "force-dynamic";

const GERMAN_STUDIES: Record<string, () => Promise<{ default: Record<string, { title: string; text: string }> }>> = {
  "486cff66-b50e-488d-9330-3951589e6fa8": () => import("@/lib/i18n/content/studies/486cff66-b50e-488d-9330-3951589e6fa8.de.json"),
  "c0ca300a-c0e9-47b8-84c5-99aca743a203": () => import("@/lib/i18n/content/studies/c0ca300a-c0e9-47b8-84c5-99aca743a203.de.json"),
  "86cc0f5e-5414-4691-8348-6a91c9354bde": () => import("@/lib/i18n/content/studies/86cc0f5e-5414-4691-8348-6a91c9354bde.de.json"),
  "0a6d6ab9-03a3-4ac6-8a72-44f24f3be254": () => import("@/lib/i18n/content/studies/0a6d6ab9-03a3-4ac6-8a72-44f24f3be254.de.json"),
  "170cb29a-39fc-47b7-9083-db1664df04f6": () => import("@/lib/i18n/content/studies/170cb29a-39fc-47b7-9083-db1664df04f6.de.json"),
  "2c7641c1-0280-4847-b36e-e89004a58534": () => import("@/lib/i18n/content/studies/2c7641c1-0280-4847-b36e-e89004a58534.de.json"),
  "17f72207-8693-4577-ac3f-80ddd806c0da": () => import("@/lib/i18n/content/studies/17f72207-8693-4577-ac3f-80ddd806c0da.de.json"),
};

export async function GET(request: NextRequest) {
  const devotionalId = request.nextUrl.searchParams.get("devotionalId") || "";
  const load = GERMAN_STUDIES[devotionalId];
  if (!load) return NextResponse.json({ days: null });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!url || !anonKey || !token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const client = createClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const days = (await load()).default;
  return NextResponse.json({ days }, { headers: { "Cache-Control": "private, max-age=3600" } });
}
