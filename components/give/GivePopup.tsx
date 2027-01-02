"use client";

/**
 * The Bible Buddy Give pop-up (Notion page 02; visual direction approved
 * Jan 1 2027: mockup #1, plum and gold, the golden heart over the open
 * Bible, headline "Bible Buddy is Free Because People Care").
 *
 * Everything on it is live responsive UI over the approved background
 * artwork, never a baked-in image: headline, copy, gold border, X,
 * "Support Bible Buddy" and "Maybe later". X and Maybe later both start
 * the 30-day server-side cooldown (app/api/give/popup). Who sees it is
 * decided entirely server-side; this component only asks, draws and
 * reports. No guilt, no invented impact claims.
 *
 * While GIVE_LIVE is false the component renders nothing and never even
 * asks the server.
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";
import { useT } from "../../lib/i18n/useT";
import { GIVE_PATH, giveSurfacesVisible } from "../../lib/giveConfig";
import { trackFeatureEvent } from "../../lib/featureEvents";

const GOLD = "#e8c46a";

async function session(): Promise<{ headers: Record<string, string>; userId: string } | null> {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    const userId = data.session?.user?.id;
    return token && userId
      ? { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, userId }
      : null;
  } catch {
    return null;
  }
}

export default function GivePopup() {
  const t = useT();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [uid, setUid] = useState<string | null>(null);

  useEffect(() => {
    if (!giveSurfacesVisible()) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const s = await session();
      if (!s || cancelled) return;
      try {
        const res = await fetch("/api/give/popup", { headers: s.headers, cache: "no-store" });
        const body = (await res.json()) as { show?: boolean };
        if (!cancelled && body.show) {
          setUid(s.userId);
          setOpen(true);
          trackFeatureEvent("give_popup_shown", s.userId);
        }
      } catch {
        /* no popup on any failure */
      }
    }, 2500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!giveSurfacesVisible() || !open) return null;

  const dismiss = (how: "close" | "later") => {
    setOpen(false);
    trackFeatureEvent("give_popup_dismissed", uid, { how });
    void (async () => {
      const s = await session();
      if (s) void fetch("/api/give/popup", { method: "POST", headers: s.headers }).catch(() => null);
    })();
  };

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t("give.popup.headline")}
      onClick={() => dismiss("close")}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl text-center shadow-2xl sm:max-w-lg"
        style={{ boxShadow: `0 0 0 2px ${GOLD}, 0 24px 60px rgba(0,0,0,.5)` }}
        onClick={(e) => e.stopPropagation()}
      >
        <picture>
          <source media="(min-width: 640px)" srcSet="/give/popup-bg-desktop.webp" />
          { }
          <img src="/give/popup-bg-mobile.webp" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
        <button
          type="button"
          onClick={() => dismiss("close")}
          aria-label={t("misc.common.close")}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full text-lg font-black"
          style={{ background: "rgba(0,0,0,.4)", color: "#fff" }}
        >
          ×
        </button>
        <div className="relative px-6 pb-7 pt-8 sm:px-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/give/bible-buddy-give-card.png" alt="" aria-hidden="true" className="mx-auto h-28 w-auto sm:h-32" style={{ filter: "drop-shadow(0 6px 14px rgba(0,0,0,.5))" }} />
          <h2 className="mt-3 text-[26px] font-black leading-tight text-white sm:text-[30px]" style={{ textShadow: "0 2px 12px rgba(0,0,0,.6)" }}>
            {t("give.popup.headline")}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-[#f4e8d2] sm:text-[15px]" style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
            {t("give.popup.body")}
          </p>
          <div className="mt-6 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                trackFeatureEvent("give_popup_cta", uid);
                setOpen(false);
                router.push(GIVE_PATH);
              }}
              className="w-full max-w-xs rounded-full px-6 py-3 text-[15px] font-black"
              style={{ background: GOLD, color: "#3a1f33", boxShadow: "0 6px 18px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.5)" }}
            >
              {t("give.popup.cta")}
            </button>
            <button type="button" onClick={() => dismiss("later")} className="px-4 py-1.5 text-[13px] font-bold text-[#e8d9c0]/90 underline-offset-2 hover:underline">
              {t("give.popup.later")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
