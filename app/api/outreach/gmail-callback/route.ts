import { NextRequest, NextResponse } from "next/server";

/**
 * Google sends Louis back here after he allows Gmail access.
 * It cannot land on /admin/outreach directly: the Supabase client treats any
 * ?code= in the page URL as its own sign-in code and wipes it first.
 * So this hands the code on as ?gmail_code=, which the outreach page finishes
 * with Louis's session (the code alone is useless without the client secret).
 */
export function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const back = new URL("/admin/outreach", request.nextUrl.origin);
  if (code && state === "gmail") back.searchParams.set("gmail_code", code);
  else back.searchParams.set("gmail_error", request.nextUrl.searchParams.get("error") || "no_code");
  return NextResponse.redirect(back);
}
