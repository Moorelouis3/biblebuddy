"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";
import { GENESIS_BIBLE_IN_ONE_YEAR_SERIES, getBibleYearDayCoverImage } from "../../lib/bibleInOneYearPlan";
import {
  BIBLE_YEAR_TOTAL_DAYS,
  bibleYearDayHref,
  fetchBibleYearPosition,
} from "../../lib/bibleYearProgress";
import { bibleYearShelfStudy } from "../../lib/libraryCatalog";
import { getBibleYearAudioApiSrc, getBibleYearAudioStoragePath } from "../../lib/bibleYearAudio";
import { completeBibleYearDayCard, type BibleYearCard } from "../../lib/bibleYearDayCompletion";
import { trackStudyNotesViewed } from "../../lib/deepStudyInterestTracking";
import { useT } from "../../lib/i18n/useT";
import { bookName } from "../../lib/i18n/bookNames";
import { fetchStaticJson, staticBibleUrl } from "../../lib/chapterStaticData";
import BibleYearLessonAudioPlayer from "../BibleYearLessonAudioPlayer";
import EmbeddedStudyNotesReader from "../EmbeddedStudyNotesReader";

/**
 * One Bible in One Year day, in the study-guide day style: a header, then
 * collapsible task cards (Read, Listen, Notes) that look like the cards on a
 * Wisdom of Proverbs / Der Anfang von allem day.
 *
 * AUTHORITATIVE for opening a Bible in One Year day since 2026-11-29. Louis:
 * "one system" - this plan used to open the dashboard's own day view
 * (/plan?solo=1&view=bible-year&day=N), a second implementation. Every link
 * now goes through bibleYearDayHref() to /library/bible-in-one-year/day/N, and
 * /plan?...view=bible-year addresses redirect here (see app/plan/page.tsx).
 * The old view in DashboardJourneyExperience stays in the file but nothing
 * active links to it.
 *
 * Reflect, Act and Pray are not here because the plan has no content for them
 * yet; they join as cards when it does. Finishing is unchanged: a day is done
 * when its "reading" card is, written by lib/bibleYearDayCompletion.ts in the
 * same rows the older view writes.
 */

type Lesson = {
  title: string;
  reference: string;
  opening: string[];
  sections: Array<{ heading: string; teaching: string[] }>;
  closing: string[];
};

type TaskKey = "read" | "listen" | "notes";

const ICON_PROPS = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type ScriptureVerse = { number: number; text: string };

/**
 * The day's Scripture as plain, calm text (Louis, 2026-11-29: the old Bible reader
 * embedded here showed words after the verses and, in German, English). Straight
 * from the Bible files the app already holds: Luther 1912 for German readers,
 * the King James otherwise. No reader chrome, no notes.
 */
function DayScripture({ chapters, german }: { chapters: Array<{ book: string; chapter: number }>; german: boolean }) {
  const [data, setData] = useState<Record<string, ScriptureVerse[]>>({});
  const key = chapters.map((c) => c.book + ":" + c.chapter).join("|") + (german ? "|de" : "|en");
  useEffect(() => {
    let off = false;
    setData({});
    chapters.forEach((c) => {
      void fetchStaticJson<ScriptureVerse[]>(staticBibleUrl(german ? "lut" : "kjv", c.book, c.chapter)).then((verses) => {
        if (!off) setData((prev) => ({ ...prev, [c.book + ":" + c.chapter]: verses ?? [] }));
      });
    });
    return () => {
      off = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <div className="space-y-6 px-4 py-4">
      {chapters.map((c) => {
        const verses = data[c.book + ":" + c.chapter];
        const name = german ? bookName(c.book, "de") : c.book.replace(/\b\w/g, (m) => m.toUpperCase());
        return (
          <div key={c.book + c.chapter}>
            <h3 className="text-base font-black text-[var(--bb-text-primary,#111827)]">
              {name} {c.chapter}
            </h3>
            <div className="mt-2 space-y-2 font-serif text-[17px] leading-8 text-[var(--bb-text-primary,#111827)]">
              {verses === undefined ? (
                <p className="text-sm text-[var(--bb-text-muted,#6b7280)]">…</p>
              ) : (
                verses.map((v) => (
                  <p key={v.number}>
                    <sup className="mr-1 text-[11px] font-black text-[var(--bb-accent,#0b63f6)]">{v.number}</sup>
                    {String(v.text).replace(/\s+/g, " ").trim()}
                  </p>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TaskCard({
  id,
  open,
  done,
  icon,
  title,
  hint,
  doneLabel,
  notDoneLabel,
  onToggle,
  children,
  hidden = false,
}: {
  id: string;
  open: boolean;
  done: boolean;
  icon: ReactNode;
  title: string;
  hint: string;
  doneLabel: string;
  notDoneLabel: string;
  onToggle: () => void;
  children: ReactNode;
  hidden?: boolean;
}) {
  if (hidden) return null;
  return (
    <section
      id={id}
      className={`overflow-hidden rounded-[24px] border shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition ${
        done
          ? open
            ? "border-emerald-300 bg-white"
            : "border-emerald-300 bg-emerald-50"
          : "border-[var(--bb-card-border,#dbe7f4)] bg-white"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex w-full items-center gap-3 px-4 py-4 text-left transition ${
          done ? "bg-emerald-50 hover:bg-emerald-100" : "hover:bg-[var(--bb-surface-soft,#f8fbff)]"
        }`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-primary,#111827)]">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-black leading-tight text-[var(--bb-text-primary,#111827)]">{title}</span>
          <span className="mt-1 block text-sm leading-5 text-[var(--bb-text-secondary,#5f6368)]">{hint}</span>
        </span>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${
            done ? "bg-emerald-500 text-white" : "bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-muted,#637083)]"
          }`}
        >
          {done ? doneLabel : notDoneLabel}
        </span>
      </button>
      {open ? <div className="border-t border-[var(--bb-card-border,#dbe7f4)]">{children}</div> : null}
    </section>
  );
}

export default function BibleYearDayPage({ dayNumber: rawDay }: { dayNumber: number }) {
  const t = useT();
  const study = bibleYearShelfStudy();
  const day = GENESIS_BIBLE_IN_ONE_YEAR_SERIES.find((d) => d.dayNumber === rawDay) ?? null;
  const german = t.language === "de";

  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [cards, setCards] = useState<Partial<Record<BibleYearCard, boolean>>>({});
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [open, setOpen] = useState<TaskKey | null>("read");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  // Who is reading, and what they have already done on this day.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (cancelled || !user) return;
      setUserId(user.id);
      const meta = user.user_metadata || {};
      setUserName(meta.firstName || meta.first_name || (user.email ? user.email.split("@")[0] : null));
      const { data: row } = await supabase
        .from("bible_year_day_progress")
        .select("reading_completed, study_notes_completed, trivia_completed, reflection_completed")
        .eq("user_id", user.id)
        .eq("day_number", rawDay)
        .maybeSingle();
      if (cancelled || !row) return;
      setCards({
        reading: row.reading_completed === true,
        study_notes: row.study_notes_completed === true,
        trivia: row.trivia_completed === true,
        reflection: row.reflection_completed === true,
      });
    })().catch((error) => console.warn("[BIBLE YEAR] Could not load this day's progress:", error));
    return () => {
      cancelled = true;
    };
  }, [rawDay]);

  // The day's lesson, in the reader's language (German comes from
  // data/de/bible-year, translated from the same script).
  useEffect(() => {
    let cancelled = false;
    setLesson(null);
    void fetch(`/api/bible-year/day/${rawDay}/lesson?lang=${german ? "de" : "en"}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!cancelled && payload?.lesson) setLesson(payload.lesson as Lesson);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [rawDay, german]);

  if (!day) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 text-center text-sm font-bold text-[var(--bb-text-secondary,#5f6368)]">
        {t("library.bibleYearDay.invalid")}
      </div>
    );
  }

  const title = german && lesson?.title ? lesson.title : day.title;
  const reference = german && lesson?.reference ? lesson.reference : day.reference;
  const dayDone = cards.reading === true;
  const hasAudio = !german; // there is no German audio yet
  const toggle = (key: TaskKey) => setOpen((current) => (current === key ? null : key));
  const chapters = day.readings.map((r) => ({ book: r.book, chapter: r.chapter }));

  async function finish(card: BibleYearCard) {
    if (!userId || cards[card] === true || saving) return;
    setSaving(true);
    setSaveError(false);
    try {
      await completeBibleYearDayCard(userId, rawDay, card, cards);
      setCards((current) => ({ ...current, [card]: true }));
    } catch (error) {
      console.error("[BIBLE YEAR] Could not complete the day:", error);
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  const doneLabel = t("library.status.done");
  const notDoneLabel = t("library.status.notDone");

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-5 md:py-8">
      <Link
        href={`/library/${study.id}/progress`}
        className="inline-flex items-center gap-1.5 text-sm font-black text-[var(--bb-text-secondary,#5f6368)] hover:text-[var(--bb-accent,#2f7fe8)]"
      >
        {t("library.bibleYear.back")}
      </Link>

      <div className="mt-6 flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={getBibleYearDayCoverImage(day)}
          alt={t("library.coverAlt", { title })}
          className="aspect-[3/4] w-32 shrink-0 rounded-2xl object-cover drop-shadow-xl sm:w-36"
        />
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">
            {t("library.day.number", { day: rawDay })}
          </p>
          <h1 className="mt-1 text-3xl font-black leading-tight text-[var(--bb-text-primary,#111827)]">{title}</h1>
          <p className="mt-2 text-sm font-bold text-[var(--bb-text-secondary,#5f6368)]">{reference}</p>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        <TaskCard
          id="bible-year-day-read"
          open={open === "read"}
          done={dayDone}
          icon={
            <svg {...ICON_PROPS}>
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          }
          title={t("library.day.todaysReading")}
          hint={t("library.bibleYearDay.readHint", { reference })}
          doneLabel={doneLabel}
          notDoneLabel={notDoneLabel}
          onToggle={() => toggle("read")}
        >
          <DayScripture chapters={chapters} german={german} />
          {german && lesson ? (
            <div className="space-y-4 border-t border-[var(--bb-card-border,#dbe7f4)] px-4 py-5 text-[15px] leading-7 text-[var(--bb-text-secondary,#2c3e55)]">
              {lesson.opening.map((paragraph, i) => (
                <p key={"go" + i}>{paragraph}</p>
              ))}
              {lesson.sections.map((section, i) => (
                <div key={"gs" + i} className="space-y-3">
                  <h3 className="text-base font-black text-[var(--bb-text-primary,#111827)]">{section.heading}</h3>
                  {section.teaching.map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
                </div>
              ))}
              {lesson.closing.map((paragraph, i) => (
                <p key={"gc" + i}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          <div className="px-4 py-4">
            <button
              type="button"
              disabled={dayDone || saving || !userId}
              onClick={() => void finish("reading")}
              className={`w-full rounded-2xl px-4 py-4 text-sm font-black transition ${
                dayDone
                  ? "cursor-not-allowed border border-emerald-300 bg-emerald-50 text-emerald-700"
                  : saving
                    ? "cursor-wait bg-[color-mix(in_srgb,var(--bb-accent,#0b63f6)_55%,white)] text-white"
                    : "bg-[var(--bb-accent,#0b63f6)] text-white shadow-[0_12px_26px_rgba(11,99,246,0.20)] hover:brightness-95"
              }`}
            >
              {dayDone
                ? t("library.bibleYearDay.completed", { day: rawDay })
                : saving
                  ? t("library.bibleYearDay.saving")
                  : t("library.bibleYearDay.markDone", { day: rawDay })}
            </button>
            {saveError ? (
              <p className="mt-2 text-center text-sm font-bold text-red-600">{t("library.bibleYearDay.saveFailed")}</p>
            ) : null}
          </div>
        </TaskCard>

        <TaskCard
          hidden={german}
          id="bible-year-day-listen"
          open={open === "listen"}
          done={dayDone}
          icon={
            <svg {...ICON_PROPS}>
              <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
          }
          title={hasAudio ? t("library.bibleYearDay.listen") : t("library.bibleYearDay.lesson")}
          hint={hasAudio ? t("library.bibleYearDay.listenHint") : t("library.bibleYearDay.lessonHint")}
          doneLabel={doneLabel}
          notDoneLabel={notDoneLabel}
          onToggle={() => toggle("listen")}
        >
          <div className="space-y-4 px-4 py-4">
            {hasAudio ? (
              <BibleYearLessonAudioPlayer
                audioSrc={getBibleYearAudioApiSrc(rawDay)}
                title={day.title}
                durationLabel="about 15 min"
                storagePath={getBibleYearAudioStoragePath(rawDay)}
                userId={userId}
                videoId={`bible-year-day-${rawDay}`}
                onEnded={() => void finish("reading")}
              />
            ) : null}
            {lesson ? (
              <details open={!hasAudio} className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)]">
                <summary className="cursor-pointer px-4 py-3 text-sm font-black text-[var(--bb-text-primary,#111827)]">
                  {t("library.bibleYearDay.readLesson")}
                </summary>
                <div className="space-y-4 px-4 pb-5 text-[15px] leading-7 text-[var(--bb-text-secondary,#2c3e55)]">
                  {lesson.opening.map((paragraph, i) => (
                    <p key={`o${i}`}>{paragraph}</p>
                  ))}
                  {lesson.sections.map((section, i) => (
                    <div key={`s${i}`} className="space-y-3">
                      <h3 className="text-base font-black text-[var(--bb-text-primary,#111827)]">{section.heading}</h3>
                      {section.teaching.map((paragraph, j) => (
                        <p key={j}>{paragraph}</p>
                      ))}
                    </div>
                  ))}
                  {lesson.closing.map((paragraph, i) => (
                    <p key={`c${i}`}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ) : null}
          </div>
        </TaskCard>

        <TaskCard
          hidden={german}
          id="bible-year-day-notes"
          open={open === "notes"}
          done={cards.study_notes === true}
          icon={
            <svg {...ICON_PROPS}>
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
            </svg>
          }
          title={t("library.bibleYearDay.notes")}
          hint={t("library.bibleYearDay.notesHint")}
          doneLabel={doneLabel}
          notDoneLabel={notDoneLabel}
          onToggle={() => toggle("notes")}
        >
          <div className="p-2 sm:p-3">
            <EmbeddedStudyNotesReader
              chapters={chapters}
              onFirstInteraction={() => {
                void trackStudyNotesViewed({
                  userId,
                  username: userName,
                  source: "bible_in_one_year",
                  sourceLabel: "Bible in One Year",
                  itemKey: `day-${rawDay}`,
                  itemTitle: day.title,
                  contentLabel: `Day ${rawDay} - ${day.title}`,
                });
                void finish("study_notes");
              }}
            />
          </div>
        </TaskCard>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm font-black">
        {rawDay > 1 ? (
          <Link href={bibleYearDayHref(rawDay - 1)} className="text-[var(--bb-text-secondary,#5f6368)] hover:text-[var(--bb-accent,#2f7fe8)]">
            {t("library.bibleYearDay.prevDay", { day: rawDay - 1 })}
          </Link>
        ) : (
          <span />
        )}
        {rawDay < BIBLE_YEAR_TOTAL_DAYS ? (
          <Link href={bibleYearDayHref(rawDay + 1)} className="text-[var(--bb-accent,#2f7fe8)]">
            {t("library.bibleYearDay.nextDay", { day: rawDay + 1 })}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
