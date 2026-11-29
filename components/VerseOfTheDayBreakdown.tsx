"use client";

/**
 * The Verse of the Day breakdown - the saved study content for one entry.
 *
 * Shared by the homepage popup and the /verse-of-the-day/[date] page so a
 * shared link shows exactly what the popup shows. All content comes from the
 * database row; nothing is generated at read time.
 */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAccountGate } from "./AccountRequiredModal";
import { useDailyVerseBookmark, type DailyVerseSource } from "../lib/useDailyVerseBookmark";
import { useMemoryVerse } from "../lib/useMemoryVerse";
import ShareToFeed from "./feed/ShareToFeed";
import { shareVerseImage, warmVerseShareImage } from "../lib/verseShareImage";
import {
  getVotdBackground,
  getVotdShareUrl,
  formatVotdDateLabel,
  getVotdLocalDayKey,
  trackVotdEvent,
  upsertVotdEngagement,
  type VerseOfTheDayEntry,
} from "../lib/verseOfTheDayContent";
import { useT, type Translate } from "../lib/i18n/useT";
import { formatReference } from "../lib/i18n/bookNames";
import { useGermanVerse } from "../lib/i18n/germanVerse";

/**
 * The card's date chip in the reader's language. English is exactly
 * formatVotdDateLabel ("TODAY · SEP 11"); lib/verseOfTheDayContent keeps that
 * function for its other readers.
 */
export function votdDateLabel(dateKey: string, t: Translate) {
  if (t.language === "en") return formatVotdDateLabel(dateKey);
  const [y, m, d] = dateKey.split("-").map(Number);
  const label = new Intl.DateTimeFormat(t.locale, { month: "short", day: "numeric" })
    .format(new Date(Date.UTC(y, (m || 1) - 1, d || 1)))
    .toUpperCase();
  return dateKey === getVotdLocalDayKey() ? t("library.votd.todayDate", { date: label }) : label;
}

/** The stored reference in English; built from the book fields in German. */
export function votdReference(entry: VerseOfTheDayEntry, t: Translate) {
  if (t.language === "en" || !entry.book) return entry.reference;
  return formatReference(entry.book, entry.chapter, entry.verse_start, t.language, entry.verse_end);
}

type VotdComment = {
  id: string;
  user_id: string;
  display_name: string | null;
  content: string;
  created_at: string;
  profile_image_url?: string | null;
};

/**
 * The day's reflection discussion - the SAME rows as the real group post for
 * this verse (2026-09-06). Answers written here appear in the group thread
 * and answers written in the group appear here.
 */
function VotdDiscussion({ entry, userId }: { entry: VerseOfTheDayEntry; userId: string | null | undefined }) {
  const t = useT();
  const [postId, setPostId] = useState<string | null>(null);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [comments, setComments] = useState<VotdComment[]>([]);
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { ensureFullAccount, accountGateModal } = useAccountGate("share your reflection");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch(`/api/verse-of-the-day/discussion?date=${entry.scheduled_date}`);
        if (!response.ok) return;
        const payload = (await response.json()) as { postId?: string; groupId?: string };
        if (cancelled || !payload.postId) return;
        setPostId(payload.postId);
        setGroupId(payload.groupId ?? null);

        const { data: rows, error } = await supabase
          .from("group_posts")
          .select("id, user_id, display_name, content, created_at")
          .eq("parent_post_id", payload.postId)
          .order("created_at", { ascending: true })
          .limit(200);
        if (error || cancelled) return;
        const list = (rows as VotdComment[]) || [];

        const userIds = Array.from(new Set(list.map((row) => row.user_id).filter(Boolean)));
        if (userIds.length > 0) {
          const { data: profiles } = await supabase
            .from("profile_stats")
            .select("user_id, profile_image_url")
            .in("user_id", userIds);
          const imageByUser = new Map((profiles || []).map((row: any) => [row.user_id, row.profile_image_url]));
          list.forEach((row) => {
            row.profile_image_url = imageByUser.get(row.user_id) ?? null;
          });
        }
        if (!cancelled) setComments(list);
      } catch (error) {
        console.error("[VOTD] Could not load the discussion:", error);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [entry.scheduled_date]);

  async function submitReflection() {
    const text = draft.trim();
    if (!text || submitting || !postId || !groupId) return;
    if (!userId) {
      setSubmitError(t("library.votd.signInToShare"));
      return;
    }
    // Answering requires a real account - same rule as posting in the group.
    if (!(await ensureFullAccount())) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const { data: profile } = await supabase
        .from("profile_stats")
        .select("display_name, username, profile_image_url")
        .eq("user_id", userId)
        .maybeSingle();
      const displayName = profile?.display_name || profile?.username || "Bible Buddy Member";

      const { data: inserted, error } = await supabase
        .from("group_posts")
        .insert({
          group_id: groupId,
          user_id: userId,
          display_name: displayName,
          category: "general",
          content: text,
          parent_post_id: postId,
        })
        .select("id")
        .single();
      if (error) throw new Error(error.message);

      trackVotdEvent("votd_reflection_posted", { date: entry.scheduled_date, reference: entry.reference });
      setComments((prev) => [
        ...prev,
        {
          id: inserted?.id ?? crypto.randomUUID(),
          user_id: userId,
          display_name: displayName,
          content: text,
          created_at: new Date().toISOString(),
          profile_image_url: profile?.profile_image_url ?? null,
        },
      ]);
      setDraft("");
    } catch (error: any) {
      setSubmitError(error?.message || t("library.votd.postFailed"));
    } finally {
      setSubmitting(false);
    }
  }

  if (!postId) return null;

  return (
    <section>
      <SectionHeading>💬 {t("library.votd.shareReflection")}</SectionHeading>
      {comments.length > 0 ? (
        <div className="mb-4 space-y-3">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-2.5">
              {comment.profile_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={comment.profile_image_url} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bb-accent-soft,#eaf2ff)] text-xs font-black text-[var(--bb-accent,#2563eb)]">
                  {(comment.display_name || "B").slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="min-w-0 rounded-2xl bg-[var(--bb-surface-soft,#f4f8ff)] px-3.5 py-2.5">
                <p className="text-xs font-black text-[var(--bb-text-primary,#111827)]">{comment.display_name || t("library.votd.member")}</p>
                <p className="mt-0.5 whitespace-pre-wrap text-sm font-semibold leading-relaxed text-[var(--bb-text-secondary,#374151)]">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mb-3 text-sm font-semibold text-[var(--bb-text-muted,#6b7280)]">{t("library.votd.beFirst")}</p>
      )}
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        rows={2}
        placeholder={t("library.votd.answerPlaceholder")}
        className="w-full rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-4 py-3 text-sm font-semibold text-[var(--bb-text-primary,#111827)] outline-none transition focus:border-[var(--bb-accent,#2563eb)]"
      />
      {submitError ? <p className="mt-1 text-xs font-bold text-red-500">{submitError}</p> : null}
      <div className="mt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => void submitReflection()}
          disabled={submitting || !draft.trim()}
          className="rounded-full bg-[var(--bb-button,#2563eb)] px-5 py-2.5 text-sm font-black text-[var(--bb-button-text,#ffffff)] transition hover:brightness-95 disabled:opacity-50"
        >
          {submitting ? t("library.votd.posting") : t("library.votd.postReflection")}
        </button>
        {groupId ? (
          <Link
            href="/bb-feed"
            className="text-xs font-black text-[var(--bb-accent,#2563eb)] hover:underline"
          >
            {t("library.votd.viewInGroup")}
          </Link>
        ) : null}
      </div>
      {accountGateModal}
    </section>
  );
}

function SectionBody({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {text
        .split(/\n\s*\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, index) => (
          <p key={index} className="text-[15px] font-semibold leading-relaxed text-[var(--bb-text-secondary,#374151)]">
            {line}
          </p>
        ))}
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-[var(--bb-accent,#2563eb)]">{children}</h3>
  );
}

export default function VerseOfTheDayBreakdown({
  entry: englishEntry,
  userId,
  onClose,
  surface,
  source = "today",
  onPrevious,
  onNext,
  onViewArchive,
}: {
  entry: VerseOfTheDayEntry;
  userId: string | null | undefined;
  /** Present in the popup; absent on the standalone page. */
  onClose?: () => void;
  surface: "popup" | "page";
  /** Where the reader opened this verse from - for analytics. */
  source?: DailyVerseSource;
  /** Step to the neighbouring day's verse, when opened from a list. */
  onPrevious?: { label: string; onClick: () => void } | null;
  onNext?: { label: string; onClick: () => void } | null;
  /** Overrides the "View Previous Daily Verses" link (e.g. already on the archive). */
  onViewArchive?: () => void;
}) {
  const t = useT();
  // The same verse out of Luther 1912 for a German reader.
  const entry = useGermanVerse(englishEntry) ?? englishEntry;
  const background = getVotdBackground(entry);
  const displayReference = votdReference(entry, t);
  const { bookmarked, toggle: toggleBookmark } = useDailyVerseBookmark(userId, entry, source);
  // Bible Memory (2026-11-12). The Daily Verse already carries its own text
  // and translation, so it is saved exactly as it is shown here.
  const memory = useMemoryVerse(userId, {
    book: entry.book,
    chapter: entry.chapter,
    verse: entry.verse_start,
    verseEnd: entry.verse_end,
    translation: entry.translation,
    text: entry.verse_text,
    source: "daily_verse_popup",
  });
  const [shareState, setShareState] = useState<"idle" | "copied" | "error">("idle");
  const completedRef = useRef(false);
  const endMarkerRef = useRef<HTMLDivElement | null>(null);

  const meta = {
    date: entry.scheduled_date,
    reference: entry.reference,
    background: background.theme,
    daily_verse_id: entry.id,
    source,
  };

  // The share picture draws on the cover art; load it before the tap.
  useEffect(() => {
    warmVerseShareImage();
  }, []);

  // Opening the breakdown counts as reading it starting - saved per user so
  // the card can show "read", plus the analytics event per surface.
  useEffect(() => {
    trackVotdEvent(surface === "popup" ? "votd_breakdown_open" : "votd_page_view", meta, userId);
    if (source === "archive") trackVotdEvent("daily_verse_previous_opened", meta, userId);
    if (source === "bookmarks") trackVotdEvent("bookmark_opened", { ...meta, content_type: "daily_verse" }, userId);
    if (userId) {
      void upsertVotdEngagement(userId, entry.id, { opened_at: new Date().toISOString() });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.id, userId, surface]);

  // Completion = the reader actually reached the end of the breakdown.
  useEffect(() => {
    const marker = endMarkerRef.current;
    if (!marker || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((item) => item.isIntersecting) || completedRef.current) return;
      completedRef.current = true;
      trackVotdEvent("votd_breakdown_complete", meta);
      if (userId) void upsertVotdEngagement(userId, entry.id, { completed_at: new Date().toISOString() });
      observer.disconnect();
    });
    observer.observe(marker);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.id, userId]);

  async function handleBookmark() {
    if (!userId) {
      setShareState("idle");
      window.location.href = "/";
      return;
    }
    await toggleBookmark();
  }

  async function handleShare() {
    const url = getVotdShareUrl(entry.scheduled_date);
    trackVotdEvent("votd_share", meta);
    if (userId) void upsertVotdEngagement(userId, entry.id, { shared_at: new Date().toISOString() });
    try {
      // The verse as a picture (lib/verseShareImage.ts), as text where a
      // file cannot be shared, clipboard last.
      const outcome = await shareVerseImage({
        text: entry.verse_text,
        reference: entry.reference,
        translation: entry.translation,
        url,
        title: t("library.votd.shareTitle"),
      });
      if (outcome === "copied") {
        setShareState("copied");
        setTimeout(() => setShareState("idle"), 2000);
      }
    } catch {
      // Share sheet dismissed or clipboard blocked - not an error worth showing.
    }
  }

  const bibleHref = `/bible/${encodeURIComponent(entry.book)}/${entry.chapter}`;

  return (
    <div className="overflow-hidden rounded-[28px] bg-[var(--bb-card,#ffffff)] shadow-xl">
      {/* Hero - same pastel art as the homepage card so the popup feels
          connected; light wash and dark text, never a dark overlay. */}
      <div className="relative">
        <div
          className="bb-cv-verse-art absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${background.src})` }}
          aria-hidden="true"
        />
        <div
          className="bb-cv-verse-art absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.22) 55%, rgba(255,255,255,0) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#1f2937]">{t("library.votd.title")}</p>
              <p className="mt-1 text-[11px] font-bold tracking-wide text-[#334155]">
                {votdDateLabel(entry.scheduled_date, t)}
              </p>
            </div>
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label={t("library.votd.close")}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[rgba(15,23,42,0.12)] bg-white/65 text-lg font-black text-[#1f2937] backdrop-blur-sm transition hover:bg-white"
              >
                ✕
              </button>
            ) : null}
          </div>
          <p className="mt-4 font-serif text-xl font-bold leading-snug text-[#111827] sm:text-2xl">
            {entry.verse_text}
          </p>
          <p className="mt-3 text-sm font-black text-[#334155]">
            {displayReference} · {entry.translation}
          </p>
        </div>
      </div>

      <div className="px-5 py-6 sm:px-7">
        <div className="space-y-7">
          <section>
            <SectionHeading>📜 {t("library.votd.whoWrote")}</SectionHeading>
            <SectionBody text={entry.author_section} />
          </section>
          <section>
            <SectionHeading>🗺️ {t("library.votd.whereInStory")}</SectionHeading>
            <SectionBody text={entry.context_section} />
          </section>
          <section>
            <SectionHeading>💡 {t("library.votd.meaning")}</SectionHeading>
            <SectionBody text={entry.meaning_section} />
          </section>
          <section>
            <SectionHeading>❤️ {t("library.votd.whyMatters")}</SectionHeading>
            <SectionBody text={entry.application_section} />
          </section>

          <section className="rounded-2xl bg-[var(--bb-accent-soft,#eaf2ff)] p-4">
            <SectionHeading>{t("library.votd.takeaway")}</SectionHeading>
            <p className="text-[15px] font-black leading-relaxed text-[var(--bb-text-primary,#111827)]">
              ✨ {entry.takeaway}
            </p>
          </section>

          <section>
            <SectionHeading>{t("library.votd.thinkAboutIt")}</SectionHeading>
            <p className="text-[15px] font-bold leading-relaxed text-[var(--bb-text-primary,#111827)]">
              💭 {entry.reflection_question}
            </p>
          </section>

          {/* The reflection discussion - the same thread as the group post. */}
          <VotdDiscussion entry={entry} userId={userId} />

          {entry.prayer ? (
            <section>
              <SectionHeading>🙏 {t("library.votd.prayer")}</SectionHeading>
              <SectionBody text={entry.prayer} />
            </section>
          ) : null}
        </div>

        <div ref={endMarkerRef} aria-hidden="true" />

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <Link
            href={bibleHref}
            onClick={() => trackVotdEvent("votd_open_in_bible", meta)}
            className="rounded-full bg-[var(--bb-button,#2563eb)] px-5 py-2.5 text-sm font-black text-[var(--bb-button-text,#ffffff)] transition hover:brightness-95"
          >
            {t("library.votd.openInBible")}
          </Link>
          <button
            type="button"
            onClick={() => void handleBookmark()}
            aria-pressed={bookmarked}
            className={`rounded-full border px-4 py-2.5 text-sm font-black transition ${
              bookmarked
                ? "border-[var(--bb-accent,#2563eb)] bg-[var(--bb-accent-soft,#eaf2ff)] text-[var(--bb-accent,#2563eb)]"
                : "border-[var(--bb-card-border,#dbe7f4)] text-[var(--bb-text-secondary,#374151)] hover:brightness-95"
            }`}
          >
            {bookmarked ? `🔖 ${t("library.votd.bookmarked")}` : `🔖 ${t("library.votd.bookmark")}`}
          </button>
          {userId ? (
            <button
              type="button"
              onClick={() => void memory.toggle()}
              disabled={memory.busy}
              aria-pressed={memory.saved}
              className={`rounded-full border px-4 py-2.5 text-sm font-black transition ${
                memory.saved
                  ? "border-[var(--bb-accent,#2563eb)] bg-[var(--bb-accent-soft,#eaf2ff)] text-[var(--bb-accent,#2563eb)]"
                  : "border-[var(--bb-card-border,#dbe7f4)] text-[var(--bb-text-secondary,#374151)] hover:brightness-95"
              }`}
            >
              {memory.failed
                ? t("library.votd.memoryFailed")
                : memory.saved
                  ? `✓ ${t("library.votd.inMemory")}`
                  : `🧠 ${t("library.votd.addToMemory")}`}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => void handleShare()}
            className="rounded-full border border-[var(--bb-card-border,#dbe7f4)] px-4 py-2.5 text-sm font-black text-[var(--bb-text-secondary,#374151)] transition hover:brightness-95"
          >
            {shareState === "copied" ? `✓ ${t("library.votd.linkCopied")}` : `↗ ${t("library.votd.share")}`}
          </button>
        </div>

        {/* Sharing the link sends somebody out of the app; this keeps them in
            it. The verse travels in the post's own verse fields, so the card
            on the wall shows the quotation above whatever they write about it.
            On its own line because opening it turns the button into a box. */}
        <div className="mt-3">
          <ShareToFeed
            defaultText={t("library.votd.myVerseToday", { reference: displayReference })}
            verseRef={entry.reference}
            verseText={entry.verse_text}
            label={`📣 ${t("library.votd.postToFeed")}`}
          />
        </div>

        {/* Quiet secondary links - the verse stays the focus. */}
        <div className="mt-6 border-t border-[var(--bb-card-border,#dbe7f4)] pt-4">
          {onPrevious || onNext ? (
            <div className="mb-3 flex items-center justify-between gap-3 text-sm font-black">
              {onPrevious ? (
                <button
                  type="button"
                  onClick={onPrevious.onClick}
                  className="text-[var(--bb-text-secondary,#374151)] transition hover:text-[var(--bb-accent,#2563eb)]"
                >
                  ← {onPrevious.label}
                </button>
              ) : (
                <span />
              )}
              {onNext ? (
                <button
                  type="button"
                  onClick={onNext.onClick}
                  className="text-[var(--bb-text-secondary,#374151)] transition hover:text-[var(--bb-accent,#2563eb)]"
                >
                  {onNext.label} →
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="text-center">
            {onViewArchive ? (
              <button
                type="button"
                onClick={onViewArchive}
                className="text-sm font-bold text-[var(--bb-accent,#2563eb)] hover:underline"
              >
                {t("library.votd.viewPrevious")}
              </button>
            ) : (
              <Link href="/daily-verses" className="text-sm font-bold text-[var(--bb-accent,#2563eb)] hover:underline">
                {t("library.votd.viewPrevious")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
