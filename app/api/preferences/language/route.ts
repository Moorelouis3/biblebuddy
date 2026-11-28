import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Remember a reader's app language where the senders can read it.
 *
 * The app keeps the choice on the phone and on the account (auth metadata,
 * lib/i18n/language.ts). Emails are chosen from `email_subscribers`, which a
 * signed-in reader cannot write to, so this route copies the choice into its
 * existing `locale` column for the reader's own address, and nothing else.
 *
 * POST { language: "en" | "de" } with the reader's bearer token.
 */

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) return NextResponse.json({ error: "Server not configured." }, { status: 500 });

  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { language?: unknown } | null;
  const language = body?.language;
  if (language !== "en" && language !== "de") return NextResponse.json({ error: "Unknown language." }, { status: 400 });

  const authClient = createClient(url, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await authClient.auth.getUser(token);
  const email = data.user?.email?.trim().toLowerCase();
  if (error || !email) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const admin = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { error: updateError } = await admin.from("email_subscribers").update({ locale: language }).ilike("email", email);
  if (updateError) return NextResponse.json({ error: updateError.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
