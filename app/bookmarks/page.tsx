"use client";

/**
 * Bookmarks - everything the user has saved (2026-09-13). Reads the generic
 * user_bookmarks table; Daily Verses are the only saved type today, and each
 * new type gets its own section here. Saved verses open in the same Daily
 * Verse popup as everywhere else.
 */

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import VerseOfTheDayModal from "../../components/VerseOfTheDayModal";
import { listBookmarks, onBookmarkChange, setBookmark } from "../../lib/bookmarks";
import { useSupabaseUser } from "../../lib/useSupabaseUser";
import { useT } from "../../lib/i18n/useT";
import type { MessageKey } from "../../lib/i18n/messages/en";
import {
  fetchVotdEntriesByIds,
  fetchVotdEntryByDate,
  getVotdLocalDayKey,
  trackVotdEvent,
  type VerseOfTheDayEntry,
} from "../../lib/verseOfTheDayContent";

const PAGE_SIZE = 30;

function fullDate(dateKey: string, locale: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, (m || 1) - 1, d || 1)))
    .toUpperCase();
}

export default function BookmarksPage() {
  const t = useT();
  const { userId, loading: userLoading } = useSupabaseUser();
  const [verses, setVerses] = useState<VerseOfTheDayEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [offset, setOffset] = useState(0);
  // A message key, so it shows in the reader's language even when set by a stale callback.
  const [error, setError] = useState<MessageKey | null>(null);
  const [open, setOpen] = useState<{ entry: VerseOfTheDayEntry; source: "bookmarks" | "today" } | null>(null);
  const tracked = useRef(false);

  const loadPage = useCallback(
    async (from: number) => {
      if (!userId) return;
      try {
        const rows = await listBookmarks(userId, "daily_verse", PAGE_SIZE, from);
        const entries = await fetchVotdEntriesByIds(rows.map((row) => row.content_id));
        const byId = new Map(entries.map((entry) => [entry.id, entry]));
        // Keep bookmark order (most recently saved first).
        const ordered = rows.map((row) => byId.get(row.content_id)).filter(Boolean) as VerseOfTheDayEntry[];
        setVerses((prev) => (from === 0 ? ordered : [...prev, ...ordered]));
        setHasMore(rows.length === PAGE_SIZE);
        setOffset(from + rows.length);
        setError(null);
      } catch {
        setError("personal.bookmarks.loadFailed");
      }
    },
    [userId],
  );

  useEffect(() => {
    if (userLoading) return;
    if (!userId) {
      setLoaded(true);
      return;
    }
    void loadPage(0).then(() => setLoaded(true));
    if (!tracked.current) {
      tracked.current = true;
      trackVotdEvent("bookmarks_page_opened", { source: "bookmarks" }, userId);
    }
  }, [userId, userLoading, loadPage]);

  // Saved or removed somewhere else on the page (e.g. inside the popup).
  useEffect(
    () =>
      onBookmarkChange((detail) => {
        if (detail.contentType !== "daily_verse") return;
        if (!detail.bookmarked) {
          setVerses((prev) => prev.filter((entry) => entry.id !== detail.contentId));
          setOffset((prev) => Math.max(0, prev - 1));
        } else {
          void fetchVotdEntriesByIds([detail.contentId]).then(([entry]) => {
            if (entry) setVerses((prev) => (prev.some((item) => item.id === entry.id) ? prev : [entry, ...prev]));
          });
        }
      }),
    [],
  );

  async function remove(entry: VerseOfTheDayEntry) {
    if (!userId) return;
    const ok = await setBookmark(userId, "daily_verse", entry.id, false);
    if (!ok) {
      setError("personal.bookmarks.removeFailed");
      return;
    }
    trackVotdEvent(
      "daily_verse_unbookmarked",
      { daily_verse_id: entry.id, date: entry.scheduled_date, reference: entry.reference, source: "bookmarks" },
      userId,
    );
  }

  async function openToday() {
    const today = await fetchVotdEntryByDate(getVotdLocalDayKey());
    if (today) setOpen({ entry: today, source: "today" });
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-28 pt-6">
      <h1 className="text-2xl font-black text-[var(--bb-text-primary,#111827)]">{t("personal.bookmarks.title")}</h1>
      <p className="mt-1 text-sm font-semibold text-[var(--bb-text-secondary,#4b5563)]">
        {t("personal.bookmarks.subtitle")}
      </p>

      {error ? <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-bold text-red-700">{t(error)}</p> : null}

      {!loaded ? (
        <p className="mt-8 text-sm font-semibold text-[var(--bb-text-muted,#6b7280)]">{t("personal.bookmarks.loading")}</p>
      ) : !userId ? (
        <div className="mt-8 rounded-[28px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-8 text-center">
          <p className="text-3xl">🔖</p>
          <p className="mt-2 text-lg font-black text-[var(--bb-text-primary,#111827)]">{t("personal.bookmarks.signInTitle")}</p>
          <Link
            href="/login?next=/bookmarks"
            className="mt-5 inline-block rounded-full bg-[var(--bb-button,#2563eb)] px-6 py-3 text-sm font-black text-[var(--bb-button-text,#ffffff)]"
          >
            {t("personal.bookmarks.signIn")}
          </Link>
        </div>
      ) : verses.length === 0 ? (
        <div className="mt-8 rounded-[28px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-8 text-center">
          <p className="text-4xl">🔖</p>
          <p className="mt-2 text-lg font-black text-[var(--bb-text-primary,#111827)]">{t("personal.bookmarks.emptyTitle")}</p>
          <p className="mt-2 text-sm font-semibold text-[var(--bb-text-secondary,#4b5563)]">
            {t("personal.bookmarks.emptyBody")}
          </p>
          <button
            type="button"
            onClick={() => void openToday()}
            className="mt-5 rounded-full bg-[var(--bb-button,#2563eb)] px-6 py-3 text-sm font-black text-[var(--bb-button-text,#ffffff)]"
          >
            {t("personal.bookmarks.viewToday")}
          </button>
        </div>
      ) : (
        <section className="mt-6">
          <h2 className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-text-muted,#6b7280)]">
            {t("personal.bookmarks.savedVerses")}
          </h2>
          <ul className="mt-3 space-y-3">
            {verses.map((entry) => (
              <li
                key={entry.id}
                className="rounded-[22px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen({ entry, source: "bookmarks" })}
                  className="block w-full p-4 pb-2 text-left"
                >
                  <p className="text-[11px] font-black tracking-[0.14em] text-[var(--bb-accent,#2563eb)]">
                    {fullDate(entry.scheduled_date, t.locale)}
                  </p>
                  <p className="mt-1.5 text-[14px] font-black text-[var(--bb-text-primary,#111827)]">{entry.reference}</p>
                  <p className="mt-1 line-clamp-2 font-serif text-[15px] font-bold leading-snug text-[var(--bb-text-secondary,#374151)]">
                    &ldquo;{entry.verse_text}&rdquo;
                  </p>
                </button>
                <div className="flex items-center justify-between px-4 pb-3">
                  <span className="text-xs font-black text-[var(--bb-accent,#2563eb)]">{t("personal.bookmarks.saved")}</span>
                  <button
                    type="button"
                    onClick={() => void remove(entry)}
                    aria-label={t("personal.bookmarks.removeLabel", { reference: entry.reference })}
                    className="rounded-full px-3 py-1 text-xs font-black text-[var(--bb-text-muted,#6b7280)] hover:bg-[var(--bb-surface-soft,#f3f4f6)]"
                  >
                    {t("personal.bookmarks.remove")}
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {hasMore ? (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => void loadPage(offset)}
                className="rounded-full border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-6 py-2.5 text-sm font-black"
              >
                {t("personal.bookmarks.showMore")}
              </button>
            </div>
          ) : null}
        </section>
      )}

      <div className="mt-6 text-center">
        <Link href="/daily-verses" className="text-sm font-bold text-[var(--bb-accent,#2563eb)] hover:underline">
          {t("personal.bookmarks.previous")}
        </Link>
      </div>

      <VerseOfTheDayModal
        entry={open?.entry ?? null}
        userId={userId}
        source={open?.source ?? "bookmarks"}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
