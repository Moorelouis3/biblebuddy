"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { asksNotToBeTracked } from "@/lib/churchGuest";
import { ensureGuestSession } from "@/lib/guestSession";

/**
 * The personal link in a church outreach email: www.mybiblebuddy.net/c/<token>.
 *
 * Louis, 2026-12-20: the link should "allow them to come into the app without
 * having to sign up", and every link is tracked to the church it was sent to.
 *
 * - Letter V2 links are /c/<token>/<cta|address|footer>, this same page; the
 *   last part only says which link was used, never where it goes.
 * - Tracking is not done here. The email adds utm_source=email and
 *   utm_campaign=church-<token> to this link, and EmailArrivalRecorder (in the
 *   root layout, keepalive) counts the click against that one email and
 *   remembers it for the sign-up check. The dashboard matches it by token.
 * - Getting in: a guest session, the same one the landing page used to make.
 *   Guests are off for everyone else since 2026-10-06 (GUESTS_ENABLED in
 *   lib/guestSession.ts); churchLink: true is the one way past that switch.
 * - Public in lib/publicRoutes.ts ("/c"). Nothing is read from the database
 *   here, so a made-up token gets a guest and an uncounted click, nothing more.
 * - The guest is made on a tap, not when the page loads (2026-12-23). Church
 *   mail servers open every link to check it, and each of those visits made a
 *   guest account: 99 in three days, none of them a person (0 did anything,
 *   0 came back), and they showed up as 85 "sign-ups" in a day. A scanner
 *   loads the page; only a person taps the button.
 */
export default function ChurchLinkPage() {
  const params = useParams<{ token: string }>();
  const [failed, setFailed] = useState(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const token = String(params?.token || "");
    if (!/^[a-f0-9]{24}$/.test(token)) {
      window.location.replace("/");
      return;
    }
    try {
      if (!asksNotToBeTracked()) window.localStorage.setItem("bb:church-arrival", `church-${token}`);
    } catch {
      // Private mode: the click is still counted, only the sign-up link is lost.
    }
  }, [params?.token]);

  const open = () => {
    if (opening) return;
    setOpening(true);
    ensureGuestSession({ source: "church_outreach", churchLink: true })
      .then((r) => {
        if (r.ok) window.location.replace("/dashboard");
        else setFailed(true);
      })
      .catch(() => setFailed(true));
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-6 text-center">
      {!failed ? (
        <div className="w-full max-w-sm space-y-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" width={72} height={72} className="mx-auto rounded-2xl" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">Welcome to Bible Buddy</h1>
            <p className="text-base text-gray-600">Free Bible studies, notes and reading plans. No sign-up needed to look around.</p>
          </div>
          <button
            type="button"
            onClick={open}
            disabled={opening}
            className="w-full rounded-xl px-5 py-4 text-lg font-semibold disabled:opacity-70"
            style={{ background: "#0056FD", color: "#ffffff" }}
          >
            {opening ? "Opening Bible Buddy…" : "Open Bible Buddy"}
          </button>
        </div>
      ) : (
        <div className="max-w-sm space-y-4">
          <p className="text-lg font-semibold text-gray-900">We could not open Bible Buddy for you just now.</p>
          <a href="/signup?next=/dashboard" className="inline-block rounded-xl px-5 py-3 font-semibold" style={{ background: "#0056FD", color: "#ffffff" }}>
            Continue to Bible Buddy
          </a>
        </div>
      )}
    </main>
  );
}
