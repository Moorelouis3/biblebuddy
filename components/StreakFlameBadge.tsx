"use client";

import { useEffect, useRef, useState } from "react";
import StreakFlameEmoji from "./StreakFlameEmoji";
import { useT } from "../lib/i18n/useT";

type Props = {
  currentStreak?: number | null;
  flameId?: string | null;
  className?: string;
};

export default function StreakFlameBadge({ currentStreak, flameId, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const t = useT();

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  if ((currentStreak ?? 0) < 30) return null;

  const streakLabel =
    (currentStreak ?? 0) >= 100
      ? t("misc.streak.daysOver100")
      : t("misc.streak.days", { count: String(currentStreak) });

  return (
    <div ref={rootRef} className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((prev) => !prev);
        }}
        className="inline-flex items-center justify-center text-sm leading-none transition hover:scale-110"
        aria-label={t("misc.streak.badgeAria", { label: streakLabel })}
        title={streakLabel}
      >
        <StreakFlameEmoji flameId={flameId} currentStreak={currentStreak} size={18} title={streakLabel} />
      </button>
      {open ? (
        <div className="absolute left-0 top-full z-30 mt-2 w-64 rounded-2xl border border-[#e9dccb] bg-[#fffaf4] p-3 shadow-xl">
          <p className="text-sm font-semibold text-gray-900">{streakLabel}</p>
          <p className="mt-1 text-xs leading-5 text-gray-600">
            {t("misc.streak.badgeBody")}
          </p>
        </div>
      ) : null}
    </div>
  );
}
