import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { accessToken, exchangeCode, gmailProfile } from "@/lib/outreach/gmail";

/**
 * Google sends Louis back here after he allows Gmail access, and the
 * connection is finished right here on the server.
 *
 * Two earlier tries finished it in the browser instead and both silently did
 * nothing: on /admin/outreach the Supabase client treats ?code= as its own
 * sign-in code and wipes it, and with the code renamed the page's request
 * still never left while the session was loading (2026-12-20).
 *
 * Who may connect: only the Google account named in OUTREACH_GMAIL_ACCOUNT
 * (the outreach inbox). Finishing the Google consent as that account is the
 * proof, the same rule the Pflege auf Deutsch version uses. Any other account
 * is refused and nothing is stored.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const back = (key: string, value: string) => {
    const u = new URL("/admin/outreach", request.nextUrl.origin);
    u.searchParams.set(key, value);
    return NextResponse.redirect(u);
  };

  const code = q.get("code");
  if (!code || q.get("state") !== "gmail") return back("gmail_error", q.get("error") || "no_code");

  const allowed = (process.env.OUTREACH_GMAIL_ACCOUNT || "").trim().toLowerCase();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!allowed || !url || !service) return back("gmail_error", "not_configured");

  try {
    const tokens = await exchangeCode(code, request.nextUrl.origin);
    if (!tokens.refresh_token) return back("gmail_error", "no_refresh_token");
    const at = tokens.access_token || (await accessToken(tokens.refresh_token));
    const profile = await gmailProfile(at);
    const email = (profile.emailAddress || "").toLowerCase();
    if (email !== allowed) return back("gmail_error", "wrong_account");

    const db = createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } });
    const { error } = await db
      .from("outreach_gmail")
      .upsert({ id: 1, email, refresh_token: tokens.refresh_token, connected_at: new Date().toISOString() });
    if (error) return back("gmail_error", "save_failed");
    return back("gmail", "connected");
  } catch (x) {
    console.error("[OUTREACH GMAIL] connect failed:", x instanceof Error ? x.message : x);
    return back("gmail_error", "google_refused");
  }
}
