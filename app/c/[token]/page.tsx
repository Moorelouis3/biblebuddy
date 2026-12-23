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
  const [ticked, setTicked] = useState(false);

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

  // Louis, 2026-12-23: "make this ... like click the box to prove you are not a
  // bot". The tick is the tap: a short check, the green tick, then the app.
  const open = () => {
    if (opening) return;
    setOpening(true);
    const started = Date.now();
    ensureGuestSession({ source: "church_outreach", churchLink: true })
      .then((r) => {
        if (!r.ok) return setFailed(true);
        window.setTimeout(() => {
          setTicked(true);
          window.setTimeout(() => window.location.replace("/dashboard"), 650);
        }, Math.max(0, 900 - (Date.now() - started)));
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
          <div className="mx-auto flex w-full max-w-[320px] items-center justify-between rounded-[4px] border border-[#d3d3d3] bg-[#f9f9f9] py-3 pl-3 pr-2 text-left shadow-[0_0_4px_1px_rgba(0,0,0,0.08)]">
            <button
              type="button"
              role="checkbox"
              aria-checked={ticked}
              aria-label="I'm not a robot"
              onClick={open}
              disabled={opening}
              className="flex items-center gap-3"
            >
              <span className="flex h-[28px] w-[28px] items-center justify-center">
                {ticked ? (
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#009E55" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : opening ? (
                  <span className="h-[24px] w-[24px] animate-spin rounded-full border-[3px] border-[#0056FD] border-t-transparent" />
                ) : (
                  <span className="h-[26px] w-[26px] rounded-[2px] border-2 border-[#c1c1c1] bg-white" />
                )}
              </span>
              <span className="text-[15px] text-[#222]">I&apos;m not a robot</span>
            </button>
            <span className="flex w-[64px] flex-col items-center gap-0.5 text-center" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" fill="#0056FD" />
                <path d="M8 12l3 3 5-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[9px] leading-tight text-[#555]">Bible Buddy</span>
              <span className="text-[8px] leading-tight text-[#777]">Protected</span>
            </span>
          </div>
          <p className="text-sm text-gray-500">Tick the box to open Bible Buddy.</p>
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
