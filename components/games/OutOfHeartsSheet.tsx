"use client";

import { useT } from "../../lib/i18n/useT";
import type { HeartsHook } from "@/lib/hearts/useHearts";

/**
 * The friendly "no hearts left" sheet (Supporter project Step 2).
 *
 * Shown only when a game START is blocked — never over a game already in
 * progress. Says when the next heart arrives and reminds people that the
 * Bible itself is never behind hearts. Deliberately contains no payment
 * button and no subscription checkout: selling the supporter membership is
 * a later phase (and inside the iOS app it has its own App Store rules).
 */
export default function OutOfHeartsSheet({ hearts, open, onClose }: { hearts: HeartsHook; open: boolean; onClose: () => void }) {
  const t = useT();
  if (!open) return null;
  const time = hearts.countdown;
  return (
    <div className="fixed inset-0 z-[130] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button type="button" aria-label={t("games.hearts.ok")} className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div
        className="relative w-full max-w-md rounded-t-3xl p-6 pb-8 text-center sm:rounded-3xl"
        style={{ background: "var(--bb-surface,#161a22)", border: "1px solid rgba(255,255,255,.1)", boxShadow: "0 -8px 40px rgba(0,0,0,.5)" }}
      >
        <div className="text-[44px] leading-none" aria-hidden="true">
          💔
        </div>
        <h2 className="mt-3 text-[22px] font-black" style={{ color: "var(--bb-text-primary,#fff6e3)" }}>
          {t("games.hearts.emptyTitle")}
        </h2>
        <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-[var(--bb-text-secondary,#e9dcc6)]">
          {time ? t("games.hearts.emptyBody", { time }) : t("games.hearts.emptyBodyNoTime")}
        </p>
        <p className="mt-3 text-[12.5px] font-semibold text-[var(--bb-text-secondary,#e9dcc6)] opacity-80">
          {t("games.hearts.alwaysFree")}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-2xl py-3 text-[15px] font-black"
          style={{ background: "var(--bb-accent,#2f7fe8)", color: "#fff" }}
        >
          {t("games.hearts.ok")}
        </button>
      </div>
    </div>
  );
}
