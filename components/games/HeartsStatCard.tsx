"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useT } from "../../lib/i18n/useT";
import { useHearts } from "@/lib/hearts/useHearts";

/**
 * Dashboard hearts stat (Louis, Jan 1 2027: "we can remove the 13% of the
 * Bible and put there how many hearts a person has. And then if they click
 * on the hearts, it can show exactly what they get and then lead to the
 * give page").
 *
 * Takes the bible_progress slot on the dashboard. While hearts are NOT
 * enforced for this user it renders the `fallback` (the old % of the Bible
 * ring), so nothing changes for anyone until the hearts switch is flipped —
 * same shipping pattern as HeartMeter. Supporters see the infinity badge.
 *
 * Tapping opens a small sheet that explains the hearts and, once the Bible
 * Buddy Give page exists, leads there.
 */

import { GIVE_LIVE as GIVE_PAGE_LIVE, GIVE_PATH as GIVE_PAGE_PATH } from "@/lib/giveConfig";

export default function HeartsStatCard({ fallback }: { fallback: ReactNode }) {
  const t = useT();
  const router = useRouter();
  const hearts = useHearts("trivia");
  const [open, setOpen] = useState(false);
  const s = hearts.state;

  if (!s || !s.enforced) return <>{fallback}</>;

  const max = Math.max(1, s.max);
  const have = Math.max(0, Math.min(max, s.hearts ?? max));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        // w-full matters: without it the button shrinks to its content and
        // sits visibly smaller than the streak and level cards beside it
        // (Louis, Jan 1: "why is it not equal size?").
        className="bb-cv-stat flex w-full min-w-0 items-center gap-1.5 rounded-2xl border border-[#f3cdd4] px-2.5 py-2.5 text-left shadow-sm transition active:scale-[0.98] sm:gap-2.5 sm:px-4 sm:py-3"
        style={{ backgroundColor: "var(--bb-cv-light-bg, #fdf0f2)" }}
        aria-label={t("games.hearts.label")}
      >
        <span aria-hidden="true" className="text-xl leading-none sm:text-2xl">
          ❤️
        </span>
        <div>
          <p className="text-base font-black leading-tight text-[#7c2d3a] sm:text-xl">
            {s.unlimited ? "∞" : `${have}/${max}`}
          </p>
          <p className="text-[10px] font-bold text-[#b05563] sm:text-[11px]">{t("games.hearts.label")}</p>
        </div>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[130] flex items-end justify-center bg-black/55 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={t("games.hearts.infoTitle")}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div aria-hidden="true" className="mb-2 text-3xl">
              {s.unlimited ? "❤️∞" : "❤️"}
            </div>
            <h2 className="text-lg font-black text-gray-900">{t("games.hearts.infoTitle")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {s.unlimited ? t("games.hearts.infoBodySupporter") : t("games.hearts.infoBody")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{t("games.hearts.alwaysFree")}</p>
            {!s.unlimited ? (
              <p className="mt-2 text-sm font-semibold leading-relaxed text-gray-700">
                {t("games.hearts.infoSupporters")}
              </p>
            ) : null}
            <div className="mt-4 flex flex-col gap-2">
              {GIVE_PAGE_LIVE ? (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push(GIVE_PAGE_PATH);
                  }}
                  className="w-full rounded-full bg-[#7c2d3a] px-4 py-2.5 text-sm font-bold text-white"
                >
                  {t("games.hearts.infoCta")}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-full border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-700"
              >
                {t("games.hearts.ok")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
