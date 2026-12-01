"use client";

import { claimDevotionalDayCompletion } from "@/lib/devotionalDayClaim";
import { studyDayMayComplete } from "@/lib/studyDayPace";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import BibleReadingModal from "@/components/BibleReadingModal";
import BrowserTtsButton from "@/components/BrowserTtsButton";
import { useGermanStudyDay } from "@/lib/i18n/germanStudies";
import { getGenesisOneTtsSrc } from "@/lib/genesisOneTts";
import { maybeRequestAppReview } from "@/lib/appReviewPrompt";
import CommentSection from "@/components/comments/CommentSection";
import { discussionSlug } from "@/lib/devotionalDiscussion";
import GroupPostThread from "@/components/GroupPostThread";
import { getEventDayPost, type EventDayPost } from "@/lib/communityEventDays";
import { eventSlugForDevotional, getEventDayRepliers, getEventDiscussedDayNumbers } from "@/lib/eventDiscussion";
import DevotionalDayCompletionModal from "@/components/DevotionalDayCompletionModal";
import TriviaGamePlayer from "@/components/TriviaGamePlayer";
import { ACTION_TYPE } from "@/lib/actionTypes";
import { enrichPlainText } from "@/lib/bibleHighlighting";
import { getProverbsChapterNotesFallback, withNotesTimeout } from "@/lib/proverbsChapterNotesFallback";
import { fetchBibleChapterNotes } from "@/lib/chapterNotesOffline";
import { supabase } from "@/lib/supabaseClient";
import LoadFailedNotice from "@/components/LoadFailedNotice";
import { getTriviaBook, getTriviaChapter } from "@/lib/triviaGameData";
import { triggerPoints } from "@/components/PointsPop";
import { TASK_XP } from "@/lib/progressionRewards";
import PaperbackStrip from "@/components/devotionals/PaperbackStrip";
import { useT } from "@/lib/i18n/useT";
import { bookName } from "@/lib/i18n/bookNames";
import type { MessageKey } from "@/lib/i18n/messages/en";

type Devotional = {
  id: string;
  title: string;
  total_days: number | null;
  paperback_url: string | null;
};

type DevotionalDay = {
  day_number: number;
  day_title: string;
  devotional_text: string;
  bible_reading_book: string;
  bible_reading_chapter: number;
  reflection_question: string | null;
};

type Progress = {
  is_completed: boolean | null;
  reading_completed: boolean | null;
  completed_at?: string | null;
};

type Finisher = {
  user_id: string;
  display_name: string;
  profile_image_url: string | null;
  completed_at?: string | null;
};

type Breakdown = {
  intro: Finisher[];
  reading: Finisher[];
  notes: Finisher[];
  trivia: Finisher[];
  reflection: Finisher[];
};

const TASK_BLUE = "#7BAFD4";
/** Faces shown on the "studied this chapter" row before collapsing to a count. */
const STUDIED_AVATAR_LIMIT = 12;

type DevotionalContentBlock =
  | { kind: "heading"; key: string; level: 1 | 2; html: string }
  | { kind: "paragraph"; key: string; html: string }
  | { kind: "quote"; key: string; html: string }
  | { kind: "list"; key: string; items: string[] }
  | { kind: "divider"; key: string };

/** Minutes plus what the time is spent on, as a message key: shown in the reader's language. */
type TaskTimeEstimate = {
  minutes: number;
  detailKey: MessageKey;
  /** Trivia's question count. */
  count?: number;
};

type ChapterTaskTimeEstimates = {
  intro: TaskTimeEstimate;
  reading: TaskTimeEstimate;
  notes: TaskTimeEstimate;
  trivia: TaskTimeEstimate;
  reflection: TaskTimeEstimate;
};

const DEFAULT_TASK_ESTIMATES: ChapterTaskTimeEstimates = {
  intro: { minutes: 3, detailKey: "library.task.detail.shortIntro" },
  reading: { minutes: 4, detailKey: "library.task.detail.chapterReadingDefault" },
  notes: { minutes: 10, detailKey: "library.task.detail.studyNotes" },
  trivia: { minutes: 3, detailKey: "library.task.detail.quickQuiz" },
  reflection: { minutes: 3, detailKey: "library.task.detail.reflectionResponse" },
};

/**
 * Which studies this page is built for. Anything else is bounced to the
 * study page (see the redirect below).
 *
 * THIS LIST HAS DRIFTED FROM ITS TWIN and the two are supposed to mean the
 * same thing. app/devotionals/[id]/page.tsx has its own
 * isChapterJourneyStudyTitle, and that one also counts 21 Women of the
 * Bible and Higher Hope, because it folds in isModernStudyPlanTitle. This
 * one does not. So the study page treats those two as journey studies and
 * this page does not.
 *
 * It causes no visible damage today only because nothing routes those two
 * here - the dashboard journey links to /bible-studies/{id}?day=N, never to
 * /day/{n} - so the bounce almost never fires. It is still a trap: the first
 * time anything links a reader here, they get bounced straight back out.
 *
 * Checked 2026-10-26 while fixing the missing completion celebration. The
 * celebration was NOT blocked by this list - it was missing because the
 * other four published studies finish a day through handleDayComplete on
 * the study page or completeDevotionalDay on the dashboard, and neither
 * showed a popup. Both do now. Unifying these two lists is a separate
 * routing change, and flipping a study between buckets moves the progress
 * maths under readers who are mid-study, so it is Louis's call.
 * See docs/STUDY_LAYOUT_LISTS.md.
 */
const CHAPTER_JOURNEY_STUDY_TITLES = new Set([
  "The Wisdom of Proverbs",
  "The Testing of Joseph",
  "The Obedience of Abraham",
  "The Rise of Esther",
  "The Courage of Daniel",
  "The Creation of the World",
  "The Fall of Man",
  "The Flood of Noah",
  "The Promise Through Isaac",
  "The Wrestling of Jacob",
  "The Deliverance of Moses",
  "The Covenant at Sinai",
  "The Presence of God",
  "Holiness Before God",
  "The Wilderness Journey",
  "The Rebellion in the Wilderness",
  "The Promised Land Ahead",
]);

function isChapterJourneyStudyTitle(title: string | null | undefined) {
  return CHAPTER_JOURNEY_STUDY_TITLES.has(title || "");
}

function countWords(value: string | null | undefined) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~\-[\]()!]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function estimateMinutesFromWords(words: number, wordsPerMinute: number, min = 1, max = 30) {
  if (!words) return min;
  return Math.min(max, Math.max(min, Math.ceil(words / wordsPerMinute)));
}

function getBibleChapterWordCount(content: unknown) {
  const verses = (content as { verses?: Array<{ text?: string }> } | null)?.verses;
  if (!Array.isArray(verses)) return 0;
  return verses.reduce((total, verse) => total + countWords(verse?.text), 0);
}

function getQuestionCount(chapter: unknown) {
  const questions = (chapter as { questions?: unknown[] } | null)?.questions;
  return Array.isArray(questions) ? questions.length : 5;
}

function stripHeadingMarkdown(text: string) {
  return text.replace(/^#+\s*/, "").trim();
}

function renderInlineMarkdown(text: string) {
  return enrichPlainText(text)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>");
}

function parseDevotionalContent(text: string, dayNumber: number): DevotionalContentBlock[] {
  if (!text) return [];

  return text
    .split(/\n\s*\n/)
    .map((rawBlock, index): DevotionalContentBlock | null => {
      const block = rawBlock.trim();
      if (!block) return null;
      const key = `${dayNumber}-${index}`;

      if (/^-{3,}$/.test(block)) return { kind: "divider", key };

      const headingMatch = block.match(/^(#{1,2})\s+(.+)$/);
      if (headingMatch) {
        return {
          kind: "heading",
          key,
          level: headingMatch[1].length === 1 ? 1 : 2,
          html: renderInlineMarkdown(stripHeadingMarkdown(headingMatch[2])),
        };
      }

      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      const isList = lines.length > 0 && lines.every((line) => /^[-*]\s+/.test(line));
      if (isList) {
        return {
          kind: "list",
          key,
          items: lines.map((line) => renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))),
        };
      }

      const isQuote = lines.length > 0 && lines.every((line) => line.startsWith(">"));
      if (isQuote) {
        return {
          kind: "quote",
          key,
          html: renderInlineMarkdown(lines.map((line) => line.replace(/^>\s?/, "")).join(" ")),
        };
      }

      return {
        kind: "paragraph",
        key,
        html: renderInlineMarkdown(block.replace(/\n/g, " ")),
      };
    })
    .filter((block): block is DevotionalContentBlock => Boolean(block));
}

function normalizeBookKey(book: string) {
  const rawBookKey = book.toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
  return rawBookKey === "songofsolomon" ? "songofsongs" : rawBookKey;
}

function chapterSlug(book: string, chapter: number) {
  return `bible-chapter-${book.toLowerCase().replace(/\s+/g, "-")}-${chapter}`;
}

function notesActionLabel(book: string, chapter: number) {
  return `${book} ${chapter} Review Opened`;
}

function formatCompletedDate(iso: string | null | undefined, locale: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(locale, { month: "short", day: "numeric" });
}

function CollapsibleTask({
  taskNumber,
  title,
  estimate,
  done,
  open,
  onToggle,
  children,
}: {
  taskNumber: number;
  title: string;
  /** "Takes about 3 min - Intro read", already in the reader's language. */
  estimate?: string;
  done: boolean;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <section id={`task-${taskNumber}`} className={`overflow-hidden rounded-xl border bg-white shadow-sm ${done ? "border-emerald-300 shadow-[0_0_0_3px_rgba(16,185,129,0.14),0_10px_24px_rgba(16,185,129,0.12)]" : "border-gray-200"}`}>
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${done && !open ? "bg-emerald-50" : "bg-gray-50 hover:bg-gray-100"}`}
      >
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-gray-700">{t("library.task.number", { number: taskNumber })}</p>
          <h2 className="mt-1 text-xl font-black text-gray-950">{title}</h2>
          {estimate ? (
            <p className="mt-2 text-xs font-black text-gray-950">
              {estimate}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          {done ? (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">{t("library.status.done")}</span>
          ) : null}
          <span className={`text-2xl font-bold text-gray-500 transition ${open ? "rotate-45" : ""}`}>+</span>
        </div>
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="bg-white px-5 py-5">{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function ProverbsStudyDayPage() {
  const params = useParams<{ id: string; dayNumber: string }>();
  const router = useRouter();
  const t = useT();
  const devotionalId = decodeURIComponent(params.id);
  const dayNumber = Number(params.dayNumber);

  const [userId, setUserId] = useState<string | null>(null);
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [loadedDay, setDay] = useState<DevotionalDay | null>(null);
  // Louis's German edition of this day for German readers; the same day otherwise.
  const day = useGermanStudyDay(devotionalId, loadedDay);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [notesDone, setNotesDone] = useState(false);
  const [triviaDone, setTriviaDone] = useState(false);
  const [reflectionDone, setReflectionDone] = useState(false);
  // Community event day (Wisdom of Proverbs): this day's Bible Buddy group post, if published.
  const [eventDayPost, setEventDayPost] = useState<EventDayPost | null>(null);
  const [loading, setLoading] = useState(true);
  // "This day is not there" and "we could not ask" produced the same screen.
  // Only one of them is worth a Try Again button, and it is the common one.
  const [failed, setFailed] = useState(false);
  const [openTask, setOpenTask] = useState<number | null>(null);
  /**
   * ?task=discussion opens that task and scrolls to it (2026-10-25).
   *
   * The Today card on the dashboard says "6 people answered today" and links
   * here. Landing on a page with all four tasks shut, and having to work out
   * which one holds the discussion, is the extra step that card exists to
   * remove. Names rather than numbers so the link survives a reordering.
   */
  const taskAnchorApplied = useRef(false);
  useEffect(() => {
    if (loading || taskAnchorApplied.current) return;
    const raw = (new URLSearchParams(window.location.search).get("task") || "").toLowerCase();
    const byName: Record<string, number> = { intro: 1, reading: 2, trivia: 3, discussion: 4 };
    const target = byName[raw] ?? (/^[1-4]$/.test(raw) ? Number(raw) : null);
    if (!target) return;
    taskAnchorApplied.current = true;
    setOpenTask(target);
    // After the open animation has somewhere to scroll to.
    window.setTimeout(() => {
      document.getElementById(`task-${target}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  }, [loading]);
  const completionWatcherReadyRef = useRef(false);
  const previousDayCompleteRef = useRef(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [finishers, setFinishers] = useState<Finisher[]>([]);
  const [breakdown, setBreakdown] = useState<Breakdown>({ intro: [], reading: [], notes: [], trivia: [], reflection: [] });
  const [showBreakdown, setShowBreakdown] = useState(false);
  /**
   * The "who has studied this" list is still on its way (audit 2026-11-15).
   *
   * The whole day used to wait for it - eight reads of up to 1,000 rows and a
   * profiles read - before the reader saw the title of the day they had
   * opened. It is social information, so the day now shows first and the list
   * fills in. While this is true the card keeps its place but prints no
   * numbers: "0 buddies" would be a wrong answer, not a pending one.
   */
  const [finishersPending, setFinishersPending] = useState(false);
  // Only the newest finishers request may write. The first load now runs
  // alongside the page, so a task finished early can start a second one
  // before the first answers, and the older answer must not land on top.
  const finishersRequestRef = useRef(0);
  const [taskEstimates, setTaskEstimates] = useState<ChapterTaskTimeEstimates>(DEFAULT_TASK_ESTIMATES);
  const [showNotes, setShowNotes] = useState(false);
  const [notesText, setNotesText] = useState("");
  const [notesLoading, setNotesLoading] = useState(false);
  const notesScrollRef = useRef<HTMLDivElement>(null);
  const notesContentRef = useRef<HTMLDivElement>(null);

  const chapterLabel = day ? `${day.bible_reading_book} ${day.bible_reading_chapter}` : "";
  // What the reader sees; chapterLabel stays English for keys and logs.
  const chapterDisplay = day ? `${bookName(day.bible_reading_book, t.language)} ${day.bible_reading_chapter}` : "";
  const estimateText = (estimate: TaskTimeEstimate) =>
    t("library.task.takesAbout", {
      time: t("library.task.minutes", { count: estimate.minutes }),
      detail: t(estimate.detailKey, { chapter: chapterDisplay, count: estimate.count ?? 0 }),
    });
  const devotionalBlocks = useMemo(
    () => parseDevotionalContent(day?.devotional_text || "", dayNumber),
    [day?.devotional_text, dayNumber],
  );
  const bookKey = day ? normalizeBookKey(day.bible_reading_book) : "";
  const triviaBook = useMemo(() => (bookKey ? getTriviaBook(bookKey) : null), [bookKey]);
  const triviaChapter = useMemo(() => (day && bookKey ? getTriviaChapter(bookKey, day.bible_reading_chapter) : null), [bookKey, day]);
  const introDone = progress?.is_completed === true;
  const readingDone = progress?.reading_completed === true;
  const allDayTasksComplete = introDone && readingDone && triviaDone && reflectionDone;

  useEffect(() => {
    let cancelled = false;

    async function loadTaskEstimates() {
      if (!day) {
        setTaskEstimates(DEFAULT_TASK_ESTIMATES);
        return;
      }

      const introMinutes = estimateMinutesFromWords(countWords(day.devotional_text), 180, 2, 8);
      const triviaQuestionCount = getQuestionCount(triviaChapter);

      let bibleWords = 0;
      let notesWords = 0;

      try {
        const [{ data: chapterData }, { data: notesData }] = await Promise.all([
          supabase
            .from("bible_chapters")
            .select("content_json")
            .eq("book", day.bible_reading_book.toLowerCase().trim())
            .eq("chapter", day.bible_reading_chapter)
            .maybeSingle(),
          fetchBibleChapterNotes(supabase, day.bible_reading_book, day.bible_reading_chapter),
        ]);

        bibleWords = getBibleChapterWordCount((chapterData as any)?.content_json);
        notesWords = countWords((notesData as any)?.notes_text);
      } catch (error) {
        console.error("[DEVOTIONAL_DAY] Could not load task time estimates:", error);
      }

      if (!notesWords) {
        notesWords = countWords(getProverbsChapterNotesFallback(day.bible_reading_book, day.bible_reading_chapter));
      }

      const readingMinutes = estimateMinutesFromWords(
        bibleWords || 650,
        160,
        2,
        12,
      );
      const notesMinutesBase = estimateMinutesFromWords(notesWords, 220, 5, 30);
      const notesMinutes = devotional?.title === "The Testing of Joseph"
        ? Math.max(20, notesMinutesBase)
        : notesMinutesBase;
      const triviaMinutes = 3;

      if (!cancelled) {
        setTaskEstimates({
          intro: { minutes: introMinutes, detailKey: "library.task.detail.introRead" },
          reading: { minutes: readingMinutes, detailKey: "library.task.detail.chapterReading" },
          notes: { minutes: notesMinutes, detailKey: "library.task.detail.studyNotes" },
          trivia: { minutes: triviaMinutes, detailKey: "library.task.detail.questions", count: triviaQuestionCount },
          reflection: { minutes: 3, detailKey: "library.task.detail.writeResponse" },
        });
      }
    }

    void loadTaskEstimates();

    return () => {
      cancelled = true;
    };
  }, [chapterLabel, day, devotional?.title, triviaChapter]);

  async function loadAll() {
    setLoading(true);
    setFailed(false);
    // A finishers read still in flight belongs to the day being left; now
    // that it no longer holds the page it could answer after this one opens.
    finishersRequestRef.current += 1;
    setFinishersPending(false);
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id ?? null;
    setUserId(uid);

    const [devotionalRes, dayRes] = await Promise.all([
      supabase.from("devotionals").select("id, title, total_days, paperback_url").eq("id", devotionalId).maybeSingle(),
      supabase
        .from("devotional_days")
        .select("day_number, day_title, devotional_text, bible_reading_book, bible_reading_chapter, reflection_question")
        .eq("devotional_id", devotionalId)
        .eq("day_number", dayNumber)
        .maybeSingle(),
    ]);

    if (devotionalRes.error || dayRes.error) {
      console.error(
        "[DEVOTIONAL_DAY] Could not load the study:",
        (devotionalRes.error || dayRes.error)?.message,
      );
      setFailed(true);
      setLoading(false);
      return;
    }

    const devotionalRow = devotionalRes.data as Devotional | null;
    const dayRow = dayRes.data as DevotionalDay | null;
    setDevotional(devotionalRow);
    setDay(dayRow);

    const eventSlug = eventSlugForDevotional(devotionalId);
    const dayPost = eventSlug
      ? await getEventDayPost(supabase, eventSlug, dayNumber).catch(() => null)
      : null;
    setEventDayPost(dayPost);

    if (!uid || !dayRow || !devotionalRow) {
      setLoading(false);
      return;
    }

    const label = `${dayRow.bible_reading_book} ${dayRow.bible_reading_chapter}`;
    const noteLabel = notesActionLabel(dayRow.bible_reading_book, dayRow.bible_reading_chapter);
    const reflectionSlug = discussionSlug(devotionalId, dayRow.day_number ?? dayNumber, dayRow.bible_reading_book, dayRow.bible_reading_chapter);

    const [progressRes, actionsRes, commentsRes, eventDiscussedDays] = await Promise.all([
      supabase
        .from("devotional_progress")
        .select("is_completed, reading_completed, completed_at")
        .eq("user_id", uid)
        .eq("devotional_id", devotionalId)
        .eq("day_number", dayNumber)
        .maybeSingle(),
      supabase
        .from("master_actions")
        .select("action_type, action_label, created_at")
        .eq("user_id", uid)
        .in("action_type", [
          ACTION_TYPE.chapter_notes_reviewed,
          ACTION_TYPE.chapter_notes_viewed,
          ACTION_TYPE.trivia_chapter_completed,
        ]),
      supabase
        .from("article_comments")
        .select("id")
        .eq("user_id", uid)
        .eq("article_slug", reflectionSlug)
        .eq("is_deleted", false)
        .limit(1),
      // Replying in the day's group thread also counts as the discussion.
      dayPost
        ? getEventDiscussedDayNumbers(supabase, new Map([[dayNumber, dayPost]]), uid).catch(() => new Set<number>())
        : Promise.resolve(new Set<number>()),
    ]);

    const actions = actionsRes.data || [];
    setProgress((progressRes.data as Progress | null) ?? { is_completed: false, reading_completed: false, completed_at: null });
    setNotesDone(actions.some((row) => (row.action_type === ACTION_TYPE.chapter_notes_reviewed || row.action_type === ACTION_TYPE.chapter_notes_viewed) && row.action_label === noteLabel));
    setTriviaDone(actions.some((row) => row.action_type === ACTION_TYPE.trivia_chapter_completed && String(row.action_label || "").toLowerCase().startsWith(label.toLowerCase())));
    setReflectionDone(Boolean(commentsRes.data?.length) || eventDiscussedDays.has(dayNumber));

    // The day is ready here. The reader was waiting on a list they had not
    // asked for (audit 2026-11-15), so the finishers load carries on behind
    // the page and the card fills in when it answers.
    setFinishersPending(true);
    setLoading(false);
    void loadFinishers(dayRow, devotionalRow, dayPost).catch((error: unknown) => {
      // Left pending on purpose: a read that never answered is not "nobody
      // has studied this", so the card stays without numbers.
      console.error("[PROVERBS_FINISHERS] Could not load the finishers list:", error);
    });
  }

  async function loadFinishers(
    dayRow: DevotionalDay,
    devotionalRow: Devotional | null = devotional,
    dayPost: EventDayPost | null = eventDayPost,
  ) {
    const label = `${dayRow.bible_reading_book} ${dayRow.bible_reading_chapter}`;
    const noteLabel = notesActionLabel(dayRow.bible_reading_book, dayRow.bible_reading_chapter);
    const reflectionSlug = discussionSlug(devotionalId, dayRow.day_number ?? dayNumber, dayRow.bible_reading_book, dayRow.bible_reading_chapter);
    const devotionalActionPrefix = devotionalRow?.title ? `${devotionalRow.title} - Day ${dayNumber}` : null;
    const normalizedBook = dayRow.bible_reading_book.toLowerCase().trim();
    const requestId = ++finishersRequestRef.current;

    const [
      introRes,
      introActionsRes,
      readingChaptersRes,
      readingActionsRes,
      notesActionsRes,
      triviaActionsRes,
      commentsRes,
      groupRepliers,
    ] = await Promise.all([
      supabase
        .from("devotional_progress")
        .select("user_id, is_completed, reading_completed, completed_at")
        .eq("devotional_id", devotionalId)
        .eq("day_number", dayNumber),
      devotionalActionPrefix
        ? supabase
            .from("master_actions")
            .select("user_id, created_at, action_label")
            .eq("action_type", ACTION_TYPE.devotional_day_completed)
            .ilike("action_label", `${devotionalActionPrefix}%`)
            .order("created_at", { ascending: false })
            .limit(1000)
        : Promise.resolve({ data: [], error: null }),
      supabase
        .from("completed_chapters")
        .select("user_id, completed_at")
        .eq("book", normalizedBook)
        .eq("chapter", dayRow.bible_reading_chapter)
        .order("completed_at", { ascending: false })
        .limit(1000),
      supabase
        .from("master_actions")
        .select("user_id, action_type, action_label, created_at")
        .eq("action_type", ACTION_TYPE.chapter_completed)
        .ilike("action_label", `${label}%`)
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase
        .from("master_actions")
        .select("user_id, action_type, action_label, created_at")
        .in("action_type", [
          ACTION_TYPE.chapter_notes_reviewed,
          ACTION_TYPE.chapter_notes_viewed,
        ])
        .eq("action_label", noteLabel)
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase
        .from("master_actions")
        .select("user_id, action_type, action_label, created_at")
        .eq("action_type", ACTION_TYPE.trivia_chapter_completed)
        .ilike("action_label", `${label}%`)
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase
        .from("article_comments")
        .select("user_id, created_at")
        .eq("article_slug", reflectionSlug)
        .eq("is_deleted", false)
        .order("created_at", { ascending: false })
        .limit(1000),
      dayPost
        ? getEventDayRepliers(supabase, dayPost.group_post_id).catch(() => [])
        : Promise.resolve([] as Array<{ user_id: string; created_at: string | null }>),
    ]);

    if (introRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load intro/reading progress:", introRes.error);
    }
    if (introActionsRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load intro actions:", introActionsRes.error);
    }
    if (readingChaptersRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load completed chapter readers:", readingChaptersRes.error);
    }
    if (readingActionsRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load reading actions:", readingActionsRes.error);
    }
    if (notesActionsRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load notes finishers:", notesActionsRes.error);
    }
    if (triviaActionsRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load trivia finishers:", triviaActionsRes.error);
    }
    if (commentsRes.error) {
      console.error("[PROVERBS_FINISHERS] Could not load reflection finishers:", commentsRes.error);
    }

    const introDates = new Map<string, string | null>();
    const readingDates = new Map<string, string | null>();
    const notesDates = new Map<string, string | null>();
    const triviaDates = new Map<string, string | null>();
    const reflectionDates = new Map<string, string | null>();

    const introIds = new Set(
      (introRes.data || [])
        .filter((row: any) => row.is_completed)
        .map((row: any) => {
          introDates.set(row.user_id, row.completed_at || null);
          return row.user_id;
        }),
    );
    (introActionsRes.data || []).forEach((row: any) => {
      if (!row.user_id) return;
      introIds.add(row.user_id);
      if (!introDates.has(row.user_id)) introDates.set(row.user_id, row.created_at || null);
    });

    const readingIds = new Set(
      (introRes.data || [])
        .filter((row: any) => row.reading_completed)
        .map((row: any) => {
          readingDates.set(row.user_id, row.completed_at || null);
          return row.user_id;
        }),
    );
    (readingChaptersRes.data || []).forEach((row: any) => {
      if (!row.user_id) return;
      readingIds.add(row.user_id);
      if (!readingDates.has(row.user_id)) readingDates.set(row.user_id, row.completed_at || null);
    });
    (readingActionsRes.data || []).forEach((row: any) => {
      if (!row.user_id) return;
      readingIds.add(row.user_id);
      if (!readingDates.has(row.user_id)) readingDates.set(row.user_id, row.created_at || null);
    });

    const noteIds = new Set<string>();
    const triviaIds = new Set<string>();

    (notesActionsRes.data || []).forEach((row: any) => {
      if (!row.user_id) return;
      noteIds.add(row.user_id);
      if (!notesDates.has(row.user_id)) notesDates.set(row.user_id, row.created_at || null);
    });

    (triviaActionsRes.data || []).forEach((row: any) => {
      if (!row.user_id) return;
      triviaIds.add(row.user_id);
      if (!triviaDates.has(row.user_id)) triviaDates.set(row.user_id, row.created_at || null);
    });

    const reflectionIds = new Set(
      (commentsRes.data || []).filter((row: any) => Boolean(row.user_id)).map((row: any) => {
        if (!reflectionDates.has(row.user_id)) reflectionDates.set(row.user_id, row.created_at || null);
        return row.user_id;
      }),
    );
    groupRepliers.forEach((row) => {
      if (!row.user_id) return;
      reflectionIds.add(row.user_id);
      if (!reflectionDates.has(row.user_id)) reflectionDates.set(row.user_id, row.created_at || null);
    });

    const inferDate = (id: string) =>
      notesDates.get(id) ||
      triviaDates.get(id) ||
      reflectionDates.get(id) ||
      readingDates.get(id) ||
      null;

    // The chapter tasks are ordered. If a buddy has completed a later section,
    // they necessarily passed through the intro and reading even if older/private
    // progress rows are not visible to this viewer.
    const downstreamIds = new Set<string>([...readingIds, ...noteIds, ...triviaIds, ...reflectionIds]);
    downstreamIds.forEach((id) => {
      if (!introIds.has(id)) {
        introIds.add(id);
        introDates.set(id, inferDate(id));
      }
    });
    const afterReadingIds = new Set<string>([...noteIds, ...triviaIds, ...reflectionIds]);
    afterReadingIds.forEach((id) => {
      if (!readingIds.has(id)) {
        readingIds.add(id);
        readingDates.set(id, inferDate(id));
      }
    });

    const allUserIds = Array.from(new Set([...introIds, ...readingIds, ...noteIds, ...triviaIds, ...reflectionIds].filter(Boolean)));
    if (allUserIds.length === 0) {
      if (requestId !== finishersRequestRef.current) return;
      setFinishers([]);
      setBreakdown({ intro: [], reading: [], notes: [], trivia: [], reflection: [] });
      setFinishersPending(false);
      return;
    }

    const { data: profiles } = await supabase
      .from("profile_stats")
      .select("user_id, display_name, username, profile_image_url")
      .in("user_id", allUserIds);

    const profileMap = new Map(
      (profiles || []).map((profile: any) => [
        profile.user_id,
        {
          user_id: profile.user_id,
          display_name: profile.display_name || profile.username || "Buddy",
          profile_image_url: profile.profile_image_url || null,
        } as Finisher,
      ]),
    );
    const resolve = (id: string, completedAt?: string | null): Finisher => ({
      ...(profileMap.get(id) ?? { user_id: id, display_name: id === userId ? "You" : "Buddy", profile_image_url: null }),
      completed_at: completedAt ?? null,
    });
    const make = (ids: Set<string>, dates: Map<string, string | null>) =>
      Array.from(ids).map((id) => resolve(id, dates.get(id)));

    const fullFinishers = allUserIds
      .filter((id) => introIds.has(id) && readingIds.has(id) && noteIds.has(id) && triviaIds.has(id) && reflectionIds.has(id))
      .map((id) => resolve(id));

    if (requestId !== finishersRequestRef.current) return;
    setFinishersPending(false);
    setFinishers(fullFinishers);
    setBreakdown({
      intro: make(introIds, introDates),
      reading: make(readingIds, readingDates),
      notes: make(noteIds, notesDates),
      trivia: make(triviaIds, triviaDates),
      reflection: make(reflectionIds, reflectionDates),
    });
  }

  useEffect(() => {
    void loadAll();
    completionWatcherReadyRef.current = false;
    previousDayCompleteRef.current = false;
    setShowCompletionModal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devotionalId, dayNumber]);

  useEffect(() => {
    if (!devotional || isChapterJourneyStudyTitle(devotional.title)) return;
    router.replace(`/bible-studies/${encodeURIComponent(devotionalId)}?day=${dayNumber}&from=louis-daily-task`);
  }, [dayNumber, devotional, devotionalId, router]);

  useEffect(() => {
    if (loading) return;
    if (!completionWatcherReadyRef.current) {
      previousDayCompleteRef.current = allDayTasksComplete;
      completionWatcherReadyRef.current = true;
      return;
    }

    if (allDayTasksComplete && !previousDayCompleteRef.current) {
      setShowCompletionModal(true);
    }
    previousDayCompleteRef.current = allDayTasksComplete;
  }, [allDayTasksComplete, loading]);

  function continueAfterDayComplete() {
    setShowCompletionModal(false);

    if (!devotional) {
      router.push("/bible-studies");
      return;
    }

    const totalDays = Math.max(1, Number(devotional.total_days || 1));

    if (dayNumber < totalDays) {
      router.push(`/bible-studies/${encodeURIComponent(devotionalId)}/day/${dayNumber + 1}`);
      return;
    }

    router.push(`/bible-studies/${encodeURIComponent(devotionalId)}`);
  }

  async function markIntroComplete() {
    if (!devotional || !day) return;

    if (!userId) {
      const now = new Date().toISOString();
      setProgress((prev) => ({
        is_completed: true,
        reading_completed: prev?.reading_completed ?? false,
        completed_at: prev?.completed_at || now,
      }));
      setOpenTask(null);
      return;
    }

    const now = new Date().toISOString();
    const { data: existingProgress } = await supabase
      .from("devotional_progress")
      .select("is_completed, completed_at")
      .eq("user_id", userId)
      .eq("devotional_id", devotionalId)
      .eq("day_number", dayNumber)
      .maybeSingle();
    // Two days back to back, then a 7-minute wait (lib/studyDayPace.ts).
    if (existingProgress?.is_completed !== true && !(await studyDayMayComplete(supabase, userId))) return;
    // Only one tap, tab or phone can be the first completion (lib/devotionalDayClaim.ts).
    const { firstTime } = await claimDevotionalDayCompletion(supabase, { userId, devotionalId, dayNumber }, existingProgress?.completed_at || now);
    const wasAlreadyCompleted = !firstTime;

    await supabase.from("devotional_progress").upsert(
      {
        user_id: userId,
        devotional_id: devotionalId,
        day_number: dayNumber,
        is_completed: true,
        completed_at: existingProgress?.completed_at || now,
      },
      { onConflict: "user_id,devotional_id,day_number" },
    );

    if (!wasAlreadyCompleted) {
      const { error } = await supabase.from("master_actions").insert({
        user_id: userId,
        action_type: ACTION_TYPE.devotional_day_completed,
        action_label: `${devotional.title} - Day ${dayNumber} Intro Reading Completed`,
      });
      if (!error) triggerPoints(TASK_XP.intro);

      // Finishing a day is one of the few genuinely good moments we have, so it
      // is a fair place to ask for a store review. Inert on the web and says no
      // far more often than yes - see lib/appReviewPrompt.ts for the rules.
      void maybeRequestAppReview({
        supabase,
        userId,
        trigger: "devotional_day_completed",
        value: dayNumber,
      });
    }

    setProgress((prev) => ({
      is_completed: true,
      reading_completed: prev?.reading_completed ?? false,
      completed_at: existingProgress?.completed_at || now,
    }));
    setOpenTask(null);
    await loadFinishers(day);
  }

  async function openNotes() {
    if (!day) return;
    setShowNotes(true);
    setNotesLoading(true);
    const fallbackNotes = getProverbsChapterNotesFallback(day.bible_reading_book, day.bible_reading_chapter);
    if (fallbackNotes) setNotesText(fallbackNotes);

    try {
      const { data, error } = await withNotesTimeout(
        fetchBibleChapterNotes(supabase, day.bible_reading_book, day.bible_reading_chapter),
      );

      if (error) throw error;
      setNotesText(data?.notes_text || fallbackNotes || t("library.day.noNotes"));
    } catch (error) {
      console.error("[DEVOTIONAL_DAY] Could not load chapter notes:", error);
      setNotesText(fallbackNotes || t("library.day.noNotes"));
    } finally {
      setNotesLoading(false);
    }

    if (!userId) {
      setNotesDone(true);
      return;
    }
    const label = notesActionLabel(day.bible_reading_book, day.bible_reading_chapter);

    try {
      await supabase.from("master_actions").insert({
        user_id: userId,
        action_type: ACTION_TYPE.chapter_notes_viewed,
        action_label: label,
      });

      const { data: existingReviewed } = await supabase
        .from("master_actions")
        .select("id")
        .eq("user_id", userId)
        .eq("action_type", ACTION_TYPE.chapter_notes_reviewed)
        .eq("action_label", label)
        .limit(1)
        .maybeSingle();

      if (!existingReviewed) {
        const { error } = await supabase.from("master_actions").insert({
          user_id: userId,
          action_type: ACTION_TYPE.chapter_notes_reviewed,
          action_label: label,
        });
        if (!error) triggerPoints(TASK_XP.notes);
      }

      setNotesDone(true);
      await loadFinishers(day);
    } catch (error) {
      console.error("[DEVOTIONAL_DAY] Could not record notes progress:", error);
    }
  }

  async function markReflectionComplete() {
    if (!userId || !devotional) return;

    const actionLabel = `${devotional.title} - Day ${dayNumber}`;
    const { data: existing } = await supabase
      .from("master_actions")
      .select("id")
      .eq("user_id", userId)
      .eq("action_type", ACTION_TYPE.devotional_reflection_saved)
      .eq("action_label", actionLabel)
      .limit(1)
      .maybeSingle();

    if (existing) return;

    const { error } = await supabase.from("master_actions").insert({
      user_id: userId,
      action_type: ACTION_TYPE.devotional_reflection_saved,
      action_label: actionLabel,
    });

    if (!error) triggerPoints(TASK_XP.reflection);
  }

  async function markReadingComplete() {
    if (!day) return;

    if (!userId) {
      setProgress((prev) => ({
        is_completed: prev?.is_completed ?? false,
        reading_completed: true,
        completed_at: prev?.completed_at ?? null,
      }));
      return;
    }

    await supabase.from("devotional_progress").upsert(
      {
        user_id: userId,
        devotional_id: devotionalId,
        day_number: dayNumber,
        reading_completed: true,
      },
      { onConflict: "user_id,devotional_id,day_number" },
    );
    setProgress((prev) => ({
      is_completed: prev?.is_completed ?? false,
      reading_completed: true,
      completed_at: prev?.completed_at ?? null,
    }));
    await loadFinishers(day);
  }

  if (loading) {
    return <div className="min-h-screen bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">{t("library.day.loadingStudy")}</div>;
  }

  if (failed) {
    return (
      <div className="mx-auto min-h-screen w-full max-w-2xl bg-gray-50 px-4 py-10">
        <LoadFailedNotice message={t("library.loadFailed.day")} onRetry={() => void loadAll()} />
      </div>
    );
  }

  if (!devotional || !day) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-10 text-center">
        <p className="font-semibold text-gray-900">{t("library.day.couldNotLoadStudy")}</p>
        <Link href="/bible-studies" className="mt-4 inline-block text-blue-600 hover:underline">{t("library.day.backToStudies")}</Link>
      </div>
    );
  }

  const introCompletedDate = formatCompletedDate(progress?.completed_at, t.locale);
  // Everyone who has touched this chapter at all. breakdown.intro already
  // includes people inferred from a later task, so it is the widest honest
  // "studied this" set. Full finishers lead the row.
  const finisherIds = new Set(finishers.map((f) => f.user_id));
  const studiedBuddies = [
    ...finishers,
    ...breakdown.intro.filter((buddy) => !finisherIds.has(buddy.user_id)),
  ];

  const breakdownSections: Array<[string, Finisher[], string]> = [
    [t("library.breakdown.task1"), breakdown.intro, t("library.breakdown.overviewDone")],
    [t("library.breakdown.task2"), breakdown.reading, t("library.breakdown.readingDone")],
    [t("library.breakdown.task3"), breakdown.trivia, t("library.breakdown.triviaDone")],
    [t("library.breakdown.task4"), breakdown.reflection, t("library.breakdown.discussionDone")],
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <button type="button" onClick={() => router.back()} className="mb-6 text-sm font-semibold text-[#5f86bd] hover:underline">
          {t("library.back")}
        </button>

        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#4f8fb7]">{chapterDisplay}</p>
          <h1 className="mt-1 text-2xl font-black text-gray-950">{day.day_title}</h1>
          <p className="mt-1 text-sm text-gray-500">{devotional.title}</p>
        </div>

        <PaperbackStrip href={devotional.paperback_url} title={devotional.title} placement="study_day" />

        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          {/* Headline is everyone studying this chapter, not only the people
              who completed every single task (2026-10-01, Louis). On Proverbs 1
              that is 70 rather than 3 - the strict count read as dead when the
              day was actually busy. Full finishers still get their credit on
              the line below and in the breakdown. */}
          <p className="text-sm font-bold text-gray-950">{t("library.studied.title", { chapter: chapterDisplay })}</p>
          {/* While the list is on its way the three lines below keep their
              height and say nothing, so the tasks under the card do not jump
              a full card's worth when the numbers arrive. */}
          <p className="mt-2 text-lg font-black text-gray-950">
            {finishersPending
              ? " "
              : t.plural(studiedBuddies.length, "library.studied.count.one", "library.studied.count.other", {
                  chapter: chapterDisplay,
                })}
          </p>
          <p className="mt-1 text-sm text-gray-600">
            {finishersPending
              ? " "
              : finishers.length > 0
                ? t("library.studied.finishers", { count: finishers.length })
                : t("library.studied.beFirstToFinish")}
          </p>
          {finishersPending ? (
            <div className="mt-4 h-10" aria-hidden="true" />
          ) : studiedBuddies.length === 0 ? (
            <p className="mt-5 text-sm leading-6 text-gray-600">
              {t("library.studied.nobody")}
            </p>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {studiedBuddies.slice(0, STUDIED_AVATAR_LIMIT).map((buddy) => (
                <div key={buddy.user_id} className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5">
                  {buddy.profile_image_url ? (
                    <img src={buddy.profile_image_url} alt={buddy.display_name} className="h-7 w-7 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7BAFD4] text-xs font-black text-slate-950">
                      {buddy.display_name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-bold text-gray-800">{buddy.display_name}</span>
                </div>
              ))}
              {studiedBuddies.length > STUDIED_AVATAR_LIMIT ? (
                <span className="text-xs font-bold text-gray-500">
                  {t("library.studied.more", { count: studiedBuddies.length - STUDIED_AVATAR_LIMIT })}
                </span>
              ) : null}
            </div>
          )}
          <div className="mt-5 border-t border-gray-100 pt-4">
            <button type="button" onClick={() => setShowBreakdown((value) => !value)} className="text-sm font-black text-gray-950">
              {showBreakdown ? t("library.breakdown.hide") : t("library.breakdown.show")} +
            </button>
            {showBreakdown && !finishersPending ? (
              <div className="mt-4 grid gap-3">
                {breakdownSections.map(([label, users, completionLabel]) => (
                  <div key={label} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-3">
                    <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label} ({users.length})</p>
                    {users.length ? (
                      <div className="mt-3 flex flex-col gap-2">
                        {users.map((user) => (
                          <div key={`${label}-${user.user_id}`} className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 shadow-sm">
                            <div className="flex min-w-0 items-center gap-2">
                              {user.profile_image_url ? (
                                <img src={user.profile_image_url} alt={user.display_name} className="h-7 w-7 rounded-full object-cover" />
                              ) : (
                                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7BAFD4] text-xs font-black text-slate-950">
                                  {user.display_name.slice(0, 1).toUpperCase()}
                                </div>
                              )}
                              <span className="truncate text-sm font-bold text-gray-800">{user.display_name}</span>
                            </div>
                            <span className="shrink-0 text-xs font-semibold text-gray-500">
                              {completionLabel}{user.completed_at ? ` ${formatCompletedDate(user.completed_at, t.locale)}` : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-gray-700">{t("library.breakdown.noBuddies")}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <CollapsibleTask taskNumber={1} title={t("library.day.bigPicture")} estimate={estimateText(taskEstimates.intro)} done={introDone} open={openTask === 1} onToggle={() => setOpenTask(openTask === 1 ? null : 1)}>
            <h2 className="mb-5 text-2xl font-black leading-tight text-gray-950">{day.day_title}</h2>
            {/* The narration is English; it is not offered over the German text. */}
            {day.isGerman ? null : (
              <BrowserTtsButton
                text={day.devotional_text}
                label={t("library.day.listenIntro")}
                audioSrc={
                  getGenesisOneTtsSrc("intro", day.bible_reading_book, day.bible_reading_chapter) ??
                  `/api/tts/devotional-overview?devotionalId=${encodeURIComponent(devotionalId)}&day=${dayNumber}`
                }
              />
            )}
            <div className="text-gray-700" style={{ fontSize: "1rem" }}>
              {devotionalBlocks.map((block) => {
                if (block.kind === "divider") {
                  return <hr key={block.key} className="my-6 border-gray-200" />;
                }

                if (block.kind === "heading") {
                  const className =
                    block.level === 1
                      ? "mb-3 mt-6 text-2xl font-black leading-tight tracking-normal text-gray-950 first:mt-0"
                      : "mb-3 mt-7 border-b border-gray-200 pb-2 text-xl font-black leading-tight tracking-normal text-gray-950";
                  const HeadingTag = block.level === 1 ? "h2" : "h3";
                  return (
                    <HeadingTag
                      key={block.key}
                      className={className}
                      dangerouslySetInnerHTML={{ __html: block.html }}
                    />
                  );
                }

                if (block.kind === "quote") {
                  return (
                    <blockquote
                      key={block.key}
                      className="my-5 rounded-xl border-l-4 border-[#7BAFD4] bg-[#eef6fd] px-4 py-3 text-base font-semibold leading-relaxed text-gray-900"
                      dangerouslySetInnerHTML={{ __html: block.html }}
                    />
                  );
                }

                if (block.kind === "list") {
                  return (
                    <ul key={block.key} className="mb-5 ml-5 list-disc space-y-2 leading-relaxed text-gray-800">
                      {block.items.map((item, index) => (
                        <li key={`${block.key}-${index}`} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                    </ul>
                  );
                }

                return (
                  <p
                    key={block.key}
                    className="mb-4 leading-relaxed text-gray-800"
                    dangerouslySetInnerHTML={{ __html: block.html }}
                  />
                );
              })}
            </div>
            <div className="mt-6 flex justify-center border-t border-gray-100 pt-5">
              <button
                type="button"
                onClick={() => void markIntroComplete()}
                disabled={introDone}
                className={`w-full max-w-sm rounded-xl px-6 py-3 text-sm font-black shadow-sm ${introDone ? "bg-emerald-100 text-emerald-700" : "text-slate-950"}`}
                style={introDone ? undefined : { backgroundColor: TASK_BLUE }}
              >
                {introDone
                  ? introCompletedDate
                    ? t("library.day.introDoneOn", { date: introCompletedDate })
                    : t("library.day.introDone")
                  : t("library.day.markCompleted")}
              </button>
            </div>
          </CollapsibleTask>

          <CollapsibleTask taskNumber={2} title={t("library.day.todaysReading")} estimate={estimateText(taskEstimates.reading)} done={readingDone} open={openTask === 2} onToggle={() => setOpenTask(openTask === 2 ? null : 2)}>
            <div className="space-y-4">
              <p className="mx-auto max-w-2xl text-sm leading-6 text-gray-600">
                {t("library.day.readingHint")}
              </p>
              <BibleReadingModal
                book={day.bible_reading_book}
                chapter={day.bible_reading_chapter}
                presentation="inline"
                onClose={() => void markReadingComplete()}
                onMarkComplete={() => void markReadingComplete()}
              />
            </div>
          </CollapsibleTask>

          <CollapsibleTask taskNumber={3} title={t("library.day.todaysTrivia")} estimate={estimateText(taskEstimates.trivia)} done={triviaDone} open={openTask === 3} onToggle={() => setOpenTask(openTask === 3 ? null : 3)}>
            <div className="space-y-4">
              <p className="mx-auto max-w-2xl text-sm leading-6 text-gray-600">
                {t("library.day.triviaHint")}
              </p>
              {triviaBook && triviaChapter ? (
                <TriviaGamePlayer
                  bookName={triviaBook.name}
                  bookSlug={triviaBook.routeSlug}
                  chapter={triviaChapter}
                  compact
                  onComplete={() => {
                    setTriviaDone(true);
                    void loadFinishers(day);
                  }}
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-10 text-center text-sm text-gray-500">
                  {t("library.day.triviaSoonChapter")}
                </div>
              )}
            </div>
          </CollapsibleTask>

          <CollapsibleTask taskNumber={4} title={t("library.day.discussion")} estimate={estimateText(taskEstimates.reflection)} done={reflectionDone} open={openTask === 4} onToggle={() => setOpenTask(openTask === 4 ? null : 4)}>
            <p className="mb-4 text-xl font-black leading-snug text-gray-950">{day.reflection_question}</p>
            {eventDayPost ? (
              <>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">
                  {t("library.day.groupDiscussion")}
                </p>
                <GroupPostThread
                  postId={eventDayPost.group_post_id}
                  groupId={eventDayPost.group_id}
                  placeholderText={t("library.day.startTyping")}
                  submitButtonText={t("library.day.postDiscussion")}
                  onPosted={() => {
                    setReflectionDone(true);
                    void markReflectionComplete();
                    void loadFinishers(day);
                  }}
                  onUserHasPosted={() => setReflectionDone(true)}
                />
              </>
            ) : (
            <CommentSection
              articleSlug={discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter)}
              headingText=""
              placeholderText={t("library.day.startTyping")}
              submitButtonText={t("library.day.postDiscussion")}
              variant="plain"
              onPosted={() => {
                setReflectionDone(true);
                void markReflectionComplete();
                void loadFinishers(day);
              }}
            />
            )}
          </CollapsibleTask>
        </div>
      </div>

      {showCompletionModal ? (
        <DevotionalDayCompletionModal
          dayNumber={dayNumber}
          devotionalTitle={devotional.title}
          devotionalId={devotionalId}
          totalDays={devotional.total_days}
          onClose={() => setShowCompletionModal(false)}
          /**
           * The labels now name where the button actually goes
           * (Louis, 2026-10-26). continueAfterDayComplete pushes
           * /day/{n+1} mid-study and the study page on the last day - so
           * "Continue" was vague and "Finish Study" was wrong: nothing is
           * finished by pressing it, the study is already complete and it
           * just takes you back to the day list.
           */
          primaryButtonText={
            dayNumber < Math.max(1, Number(devotional.total_days || 1))
              ? t("library.day.start", { day: dayNumber + 1 })
              : t("library.complete.backToStudy")
          }
          onPrimary={continueAfterDayComplete}
          secondaryButtonText={t("library.complete.backToBookshelf")}
          onSecondary={() => router.push("/dashboard")}
        />
      ) : null}

    </div>
  );
}
