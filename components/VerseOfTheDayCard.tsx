"use client";

/**
 * The Verse of the Day homepage card, from Louis's approved mockup
 * (2026-09-02): rotating background art, gold serif verse, TODAY pill,
 * READ THE BREAKDOWN, bookmark and share. The whole card opens the
 * breakdown popup except the two small controls.
 *
 * Data comes from verse_of_the_day_entries by the user's LOCAL date. If no
 * approved entry exists for today the card falls back to the legacy
 * deterministic verse pool and simply hides the breakdown affordances -
 * the homepage never breaks because the queue ran dry.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import VerseOfTheDayModal from "./VerseOfTheDayModal";
import { votdDateLabel, votdReference } from "./VerseOfTheDayBreakdown";
import { useGermanVerse } from "@/lib/i18n/germanVerse";
import { useT } from "../lib/i18n/useT";
import { useDailyVerseBookmark } from "../lib/useDailyVerseBookmark";
import { useMemoryVerse } from "../lib/useMemoryVerse";
import { getVerseOfTheDay } from "../lib/verseOfTheDay";
import { updateWidgets } from "../lib/nativeWidgets";
import { shareVerseImage, warmVerseShareImage } from "../lib/verseShareImage";
import {
  fetchVotdEngagement,
  fetchVotdEntryByDate,
  getVotdBackground,
  getVotdLocalDayKey,
  getVotdShareUrl,
  trackVotdEvent,
  upsertVotdEngagement,
  type VerseOfTheDayEntry,
} from "../lib/verseOfTheDayContent";

export default function VerseOfTheDayCard({ userId }: { userId: string | null | undefined }) {
  const t = useT();
  const todayKey = useMemo(() => getVotdLocalDayKey(), []);
  const [englishEntry, setEntry] = useState<VerseOfTheDayEntry | null>(null);
  // The same verse out of Luther 1912 for a German reader.
  const entry = useGermanVerse(englishEntry);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [alreadyRead, setAlreadyRead] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const impressionSent = useRef(false);
  const { bookmarked, toggle: toggleBookmark } = useDailyVerseBookmark(userId, entry, "today");
  const memory = useMemoryVerse(
    userId,
    entry
      ? {
          book: entry.book,
          chapter: entry.chapter,
          verse: entry.verse_start,
          verseEnd: entry.verse_end,
          translation: entry.translation,
          text: entry.verse_text,
          source: "daily_verse_card",
        }
      : null,
  );

  const legacyVerse = useMemo(() => getVerseOfTheDay(), []);

  // The share picture draws on the cover art; load it before the tap.
  useEffect(() => {
    warmVerseShareImage();
  }, []);

  useEffect(() => {
    void (async () => {
      const row = await fetchVotdEntryByDate(todayKey);
      setEntry(row);
      setLoaded(true);
      // The Verse of the Day widget's fallback, for when it cannot fetch.
      if (row) {
        updateWidgets({
          verse: { reference: row.reference, text: row.verse_text, translation: row.translation, date: row.scheduled_date },
        });
      }
      if (row && !impressionSent.current) {
        impressionSent.current = true;
        trackVotdEvent("votd_card_impression", {
          date: row.scheduled_date,
          reference: row.reference,
          background: getVotdBackground(row).theme,
        });
      }
      if (row && userId) {
        const engagement = await fetchVotdEngagement(userId, row.id);
        if (engagement?.opened_at) setAlreadyRead(true);
      }
    })();
  }, [todayKey, userId]);

  // Fallback: today's simple card, no breakdown - never a blank hole.
  if (!entry) {
    if (!loaded) return null;
    return (
      <section className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f3f0ff)] p-4">
        <p className="text-xs font-black uppercase tracking-wide text-[#7c3aed]">{t("library.votd.title")}</p>
        <p className="mt-1 text-base font-black leading-snug text-[var(--bb-text-primary,#111827)]">
          {legacyVerse.text}
        </p>
        <p className="mt-1 text-xs font-bold text-[var(--bb-text-muted,#6b7280)]">{legacyVerse.reference} · KJV</p>
      </section>
    );
  }

  const background = getVotdBackground(entry);
  const displayReference = votdReference(entry, t);
  const meta = { date: entry.scheduled_date, reference: entry.reference, background: background.theme };

  function openBreakdown(sourceEvent: "votd_card_click" | "votd_read_breakdown_click") {
    trackVotdEvent(sourceEvent, meta);
    setIsOpen(true);
    setAlreadyRead(true);
  }

  async function handleBookmark(event: React.MouseEvent) {
    event.stopPropagation();
    if (!entry || !userId) return;
    await toggleBookmark();
  }

  async function handleShare(event: React.MouseEvent) {
    event.stopPropagation();
    if (!entry) return;
    const url = getVotdShareUrl(entry.scheduled_date);
    trackVotdEvent("votd_share", meta);
    if (userId) void upsertVotdEngagement(userId, entry.id, { shared_at: new Date().toISOString() });
    try {
      // The verse as a picture on the sharer's Bible Cover
      // (lib/verseShareImage.ts), as text where the device cannot share a
      // file. "Copied" is only shown when something really was copied.
      const outcome = await shareVerseImage({
        text: entry.verse_text,
        reference: entry.reference,
        translation: entry.translation,
        url,
        title: t("library.votd.shareTitle"),
      });
      if (outcome === "copied") {
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2000);
      }
    } catch {
      // Dismissed share sheet - nothing to report.
    }
  }

  return (
    <>
      <section
        role="button"
        tabIndex={0}
        onClick={() => openBreakdown("votd_card_click")}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openBreakdown("votd_card_click");
          }
        }}
        aria-label={t("library.votd.cardAria", { reference: displayReference })}
        className="bb-cv-verse relative cursor-pointer overflow-hidden rounded-[24px] border border-[rgba(15,23,42,0.12)] shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-[var(--bb-accent,#2f7fe8)] active:scale-[0.995]"
      >
        <div
          className="bb-cv-verse-art absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${background.src})` }}
          aria-hidden="true"
        />
        {/* Light left-to-right wash so dark text stays readable over the sky
            art - never a dark overlay on the pastel set. */}
        <div
          className="bb-cv-verse-art absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 55%, rgba(255,255,255,0) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-2.5 px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex items-center justify-between gap-3">
            <p className="bb-cv-verse-label flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-[#1f2937]">
              📖 {t("library.votd.title")}
              {alreadyRead ? (
                <span className="bb-cv-chip rounded-full border border-[rgba(15,23,42,0.12)] bg-white/65 px-2 py-0.5 text-[10px] font-black tracking-normal text-[#1f2937] backdrop-blur-sm">
                  ✓ {t("library.votd.read")}
                </span>
              ) : null}
            </p>
            <span className="bb-cv-chip shrink-0 whitespace-nowrap rounded-full border border-[rgba(15,23,42,0.12)] bg-white/65 px-3 py-1 text-[10px] font-black tracking-[0.12em] text-[#1f2937] backdrop-blur-sm">
              {votdDateLabel(entry.scheduled_date, t)}
            </span>
          </div>

          <p lang={t.language} className="bb-cv-verse-text max-w-[46rem] hyphens-auto font-serif text-lg font-bold leading-[1.45] text-[#111827] sm:text-2xl">
            {entry.verse_text}
          </p>

          <p className="bb-cv-verse-ref text-[13px] font-black text-[#334155]">
            {displayReference} · {entry.translation}
          </p>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                openBreakdown("votd_read_breakdown_click");
              }}
              className="bb-cv-verse-link whitespace-nowrap text-[12px] font-black uppercase tracking-[0.14em] text-[#1f2937] transition hover:opacity-70"
            >
              {t("library.votd.readBreakdown")} <span className="text-[var(--bb-accent,#2f7fe8)]">→</span>
            </button>
            <div className="flex items-center gap-1.5">
              {userId ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    void memory.toggle();
                  }}
                  disabled={memory.busy}
                  aria-pressed={memory.saved}
                  aria-label={memory.saved ? t("library.votd.removeFromMemory") : t("library.votd.addToMemory")}
                  title={memory.saved ? t("library.votd.inMemory") : t("library.votd.addToMemory")}
                  className={`bb-cv-chip flex h-9 items-center gap-1 whitespace-nowrap rounded-full border border-[rgba(15,23,42,0.12)] px-3 text-[11px] font-black text-[#1f2937] backdrop-blur-sm transition hover:bg-white active:scale-95 ${
                    memory.saved ? "bg-white/90" : "bg-white/65"
                  }`}
                >
                  {memory.saved ? `✓ ${t("library.votd.memory")}` : `🧠 ${t("library.votd.memorize")}`}
                </button>
              ) : null}
              {userId ? (
                <button
                  type="button"
                  onClick={(event) => void handleBookmark(event)}
                  aria-pressed={bookmarked}
                  aria-label={bookmarked ? t("library.votd.removeBookmark") : t("library.votd.bookmarkVerse")}
                  className={`bb-cv-chip grid h-9 w-9 place-items-center rounded-full border border-[rgba(15,23,42,0.12)] text-base text-[#1f2937] backdrop-blur-sm transition hover:bg-white active:scale-95 ${
                    bookmarked ? "bg-white/90" : "bg-white/65"
                  }`}
                >
                  {bookmarked ? "🔖" : "🏷️"}
                </button>
              ) : null}
              <button
                type="button"
                onClick={(event) => void handleShare(event)}
                aria-label={t("library.votd.shareVerse")}
                className="bb-cv-chip grid h-9 w-9 place-items-center rounded-full border border-[rgba(15,23,42,0.12)] bg-white/65 text-base text-[#1f2937] backdrop-blur-sm transition hover:bg-white active:scale-95"
              >
                {shareCopied ? "✓" : "↗"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <VerseOfTheDayModal entry={isOpen ? entry : null} userId={userId} source="today" onClose={() => setIsOpen(false)} />
    </>
  );
}
