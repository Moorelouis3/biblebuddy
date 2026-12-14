"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { VerseHighlighter } from "./VerseHighlighter";
import BrowserTtsButton from "./BrowserTtsButton";
import { getBundledChapter } from "../lib/bundledChapterText";
import { deriveInsightCards, hasInsightCards, loadInsightCards, type InsightCardPhrase } from "../lib/insightCards";
import { fetchStaticJson, kjvStaticUrl, staticBibleUrl, loadChapterStudySections, prefetchChapterData } from "../lib/chapterStaticData";
import type { BibleReaderStudySection } from "../lib/bibleReaderStudyNotes";
import { getBibleChapterTtsSrc } from "../lib/bibleChapterTts";
import { BIBLE_READING_BACKGROUND_VOLUME, getBibleReadingBackgroundTracks } from "../lib/bibleReadingBackgroundMusic";
import { getBookTotalChapters, isChapterCompleted, markChapterDone } from "../lib/readingProgress";
import { supabase } from "../lib/supabaseClient";
import { useBibleVersion } from "../lib/useBibleVersion";
import type { TriviaChapterPack } from "../lib/triviaGameData";
import type { ScrambledChapterPack } from "../lib/scrambledGameData";
import { useT } from "../lib/i18n/useT";
import { bookName } from "../lib/i18n/bookNames";

/**
 * The Genesis 1 reader, on its own.
 *
 * The shared chapter page carries everything every chapter in the Bible might
 * need: study note popups, featured characters, level ups, the daily
 * checklist, Bible Year deep study. Genesis 1 needs none of it, and one of
 * those paths drags in the whole-Bible notes as a 33 MB JavaScript chunk.
 *
 * So Genesis 1 gets its own page with only what it uses. Its verses are
 * bundled, its notes come from the server as data, and the games load when
 * their tab is opened. Nothing here reaches the aggregator.
 */

const TriviaGamePlayer = dynamic(() => import("./TriviaGamePlayer"), { ssr: false });
const ScrambledGamePlayer = dynamic(() => import("./ScrambledGamePlayer"), { ssr: false });
const CommentSection = dynamic(() => import("./comments/CommentSection"), { ssr: false });


type Verse = { number: number; text: string };
type Translation = "kjv" | "asv" | "web" | "lut";
type Tab = "scripture" | "trivia" | "scrambled";

const ALL_BIBLE_BOOKS = [
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth",
  "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra",
  "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon",
  "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah",
  "Malachi", "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians",
  "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians",
  "2 Thessalonians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James",
  "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude", "Revelation",
];

export default function ChapterInsightReader({
  book,
  chapter,
  initialSections,
}: {
  book: string;
  chapter: number;
  /** The chapter's study sections, when the route already fetched them. */
  initialSections?: BibleReaderStudySection[];
}) {
  const router = useRouter();
  const t = useT();

  // Display casing, so "genesis" out of a URL still reads as "Genesis".
  const BOOK = useMemo(
    () => book.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" "),
    [book],
  );
  const CHAPTER = chapter;
  // Only what is shown. BOOK stays the key for addresses, progress and lookups.
  const shownBook = bookName(BOOK, t.language);
  /** Slug the games and trivia catalogue use, e.g. "1 Samuel" -> "1samuel". */
  const bookSlug = useMemo(() => book.toLowerCase().replace(/\s+/g, ""), [book]);

  const [tab, setTab] = useState<Tab>("scripture");
  // The site-wide Bible version (lib/bibleVersionPreference.ts): picked here
  // or anywhere else, it is remembered and every reader opens in it.
  const [translation, setTranslation] = useBibleVersion();
  const [verses, setVerses] = useState<Verse[]>(() => getBundledChapter(book, chapter));
  const [insightPhrases, setInsightPhrases] = useState<InsightCardPhrase[]>([]);

  const [chapterMenuOpen, setChapterMenuOpen] = useState(false);
  const [translationMenuOpen, setTranslationMenuOpen] = useState(false);
  const [menuBook, setMenuBook] = useState<string | null>(null);
  const [menuShowBooks, setMenuShowBooks] = useState(false);
  const chapterMenuRef = useRef<HTMLDivElement | null>(null);
  const translationMenuRef = useRef<HTMLDivElement | null>(null);

  const [userId, setUserId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);

  const [triviaPack, setTriviaPack] = useState<TriviaChapterPack | null>(null);
  const [scrambledPack, setScrambledPack] = useState<ScrambledChapterPack | null>(null);

  // KJV comes from the bundle (Genesis 1) or a static JSON file on the CDN,
  // written from the same bible-api.com text the reader used to fetch live so
  // saved highlight offsets are unchanged. Other translations, and any KJV
  // chapter whose file is missing, are fetched live as before.
  useEffect(() => {
    const bundled = translation === "kjv" ? getBundledChapter(book, chapter) : [];
    if (bundled.length) {
      setVerses(bundled);
      return;
    }

    let cancelled = false;
    void (async () => {
      if (translation === "kjv" || translation === "lut") {
        const cached = await fetchStaticJson<Verse[]>(staticBibleUrl(translation, book, chapter));
        if (cancelled) return;
        if (cached?.length) {
          setVerses(cached);
          return;
        }
        // Luther 1912 exists only as these files; there is nowhere else to ask.
        if (translation === "lut") return;
      }
      try {
        const reference = `${book.toLowerCase().replace(/\s+/g, "+")}+${chapter}`;
        const response = await fetch(`https://bible-api.com/${reference}?translation=${translation}`);
        if (!response.ok) throw new Error(`bible-api responded ${response.status}`);
        const data = (await response.json()) as { verses?: Array<{ verse: number; text: string }> };
        if (!cancelled && data.verses?.length) {
          setVerses(data.verses.map((v) => ({ number: v.verse, text: v.text.trim() })));
        }
      } catch (error) {
        console.warn("[GENESIS_ONE] Could not load translation:", error);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [translation, book, chapter]);

  // This chapter's Insight Cards. A hand-built phrase map wins when one exists.
  // Otherwise the map is derived from the chapter's own notes and its KJV text,
  // so every chapter that has notes gets the Genesis 1 treatment. Derivation
  // waits for the KJV verses because the underlines are cut from them.
  //
  // The notes are fetched on arrival for EVERY chapter, in parallel with the
  // phrase map, never one after the other and never on the first tap.
  //
  // Until 2026-11-12 a chapter with a hand-built map (Genesis 1, Proverbs
  // 7-18) returned here before asking for its notes, on the reasoning that a
  // card only needs them once opened. So the first tap went to
  // /api/study-notes, a server function that loads every note in the Bible to
  // answer for one chapter: 7.2s cold, measured, against 0.5s for the static
  // file. The card sat there showing its title and preview, which reads as a
  // complete, very short note. The static file is a few tens of kB off the
  // CDN; fetching it up front costs nothing a reader can feel.
  const [studySections, setStudySections] = useState<BibleReaderStudySection[] | null>(initialSections ?? null);
  const [studySectionsLoading, setStudySectionsLoading] = useState(!initialSections);
  useEffect(() => {
    let cancelled = false;

    // The hand-built maps are cut from the King James; German readers get
    // underlines derived from the German notes instead (below).
    setInsightPhrases([]);
    if (t.language !== "de") {
      void loadInsightCards(book, chapter).then((phrases) => {
        if (!cancelled && phrases.length) setInsightPhrases(phrases);
      });
    }

    // Notes handed in by the server are English; a German reader asks for theirs.
    if (!initialSections || t.language === "de") {
      setStudySectionsLoading(true);
      void loadChapterStudySections(book, chapter).then((sections) => {
        if (cancelled) return;
        // null means it did not arrive, which is not the same as "no notes".
        // Leave the sections unset so the highlighter can show that on the
        // card and try again when it is tapped.
        if (sections) setStudySections(sections);
        else console.warn("[INSIGHT_CARDS] Could not load study sections for", book, chapter);
        setStudySectionsLoading(false);
      });
    }

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book, chapter, t.language]);

  // Have the chapters either side in hand before Next or Previous is tapped.
  // Waits a moment so it never competes with this chapter's own first paint.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const total = getBookTotalChapters(BOOK);
    const timeoutId = window.setTimeout(() => {
      if (chapter < total) prefetchChapterData(book, chapter + 1);
      if (chapter > 1) prefetchChapterData(book, chapter - 1);
    }, 1200);
    return () => window.clearTimeout(timeoutId);
  }, [BOOK, book, chapter]);

  const derivedPhrases = useMemo(() => {
    // A chapter with a hand-built map uses it. Deriving one as well would put
    // one set of underlines on screen and then swap it for the other.
    // English notes are cut from the King James, German notes from Luther 1912.
    const notesAreGerman = studySections?.[0]?.language === "de";
    if (hasInsightCards(book, chapter) && !notesAreGerman) return null;
    if (!studySections?.length || !verses.length) return null;
    if (notesAreGerman ? translation !== "lut" : translation !== "kjv") return null;
    return deriveInsightCards(studySections, verses);
  }, [book, chapter, studySections, translation, verses]);
  useEffect(() => {
    if (derivedPhrases) setInsightPhrases((current) => (current.length ? current : derivedPhrases));
  }, [derivedPhrases]);

  useEffect(() => {
    void (async () => {
      const { data } = await supabase.auth.getUser();
      const id = data?.user?.id || null;
      setUserId(id);
      if (id) setCompleted(await isChapterCompleted(id, BOOK, CHAPTER));
    })().catch((err: unknown) => {
      // isChapterCompleted throws on a failed read now. This only drives the
      // tick on the Mark Complete button, and marking a chapter done twice is
      // an upsert, so leaving it unticked costs nothing. Caught on purpose.
      console.warn("[CHAPTER_INSIGHT] Could not check whether this chapter is done:", err);
    });
  }, [BOOK, CHAPTER]);

  // The games are only needed once their tab is opened.
  useEffect(() => {
    if (tab === "scripture") return;

    let cancelled = false;
    void (async () => {
      try {
        if (tab === "trivia" && !triviaPack) {
          const { getTriviaChapter } = await import("../lib/triviaGameData");
          if (!cancelled) setTriviaPack(getTriviaChapter(book.toLowerCase().replace(/\s+/g, ""), CHAPTER));
        }
        if (tab === "scrambled" && !scrambledPack) {
          const { getScrambledChapter } = await import("../lib/scrambledGameData");
          if (!cancelled) setScrambledPack(getScrambledChapter(book.toLowerCase().replace(/\s+/g, ""), CHAPTER));
        }
      } catch (error) {
        console.warn("[GENESIS_ONE] Could not load game pack:", error);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [tab, triviaPack, scrambledPack]);

  useEffect(() => {
    if (!chapterMenuOpen && !translationMenuOpen) return;

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target as Node;
      if (!chapterMenuRef.current?.contains(target)) setChapterMenuOpen(false);
      if (!translationMenuRef.current?.contains(target)) setTranslationMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [chapterMenuOpen, translationMenuOpen]);

  const speechText = useMemo(
    () => verses.map((v) => `${v.number}. ${v.text}`).join(" "),
    [verses],
  );
  const audioSrc = useMemo(() => getBibleChapterTtsSrc(BOOK, CHAPTER, translation), [translation]);

  async function handleMarkComplete() {
    if (saving || completed || !userId) return;
    setSaving(true);
    try {
      await markChapterDone(userId, BOOK, CHAPTER);
      setCompleted(true);
    } catch (error) {
      console.warn("[GENESIS_ONE] Could not mark complete:", error);
      // This used to fail silently: the button just stopped saving and
      // nothing told the reader it had not actually gone through, so a
      // dropped connection looked exactly like a successful save (Elaine,
      // 2026-11-25, Genesis 2-3). The other reader (FullChapterReader) already
      // alerts on this failure - this matches it.
      alert("Couldn't mark this chapter complete. Please check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  const menuBookName = menuBook || BOOK;

  // Study Mode lives in the player card, so the reader owns the switch.
  const [studyModeOn, setStudyModeOn] = useState(false);
  const totalChapters = getBookTotalChapters(BOOK);
  const goToChapter = (target: number) => {
    router.push(`/bible/${encodeURIComponent(book.toLowerCase())}/${target}`);
  };

  return (
    <div className="bb-cv-scope bb-cv-page min-h-screen bg-gray-50 px-4 pb-8 pt-2">
      <div className="mx-auto max-w-4xl">
        {/* Chapter and translation, then the reader tabs */}
        <div className="relative z-30 mb-4 overflow-visible rounded-[20px] border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-3 py-2.5">
            <div className="relative" ref={chapterMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setChapterMenuOpen((open) => {
                    if (open) return false;
                    setMenuShowBooks(false);
                    setMenuBook(null);
                    return true;
                  });
                  setTranslationMenuOpen(false);
                }}
                aria-expanded={chapterMenuOpen}
                className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-lg font-black text-slate-900 transition hover:bg-slate-100"
              >
                {shownBook} {CHAPTER}
                <span aria-hidden="true" className="text-xs text-slate-400">▼</span>
              </button>

              {chapterMenuOpen ? (
                <div className="absolute left-0 top-full z-50 mt-2 w-[17rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]">
                  {menuShowBooks ? (
                    <>
                      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
                        <span className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">{t("reader.menu.books")}</span>
                        <button
                          type="button"
                          onClick={() => setMenuShowBooks(false)}
                          className="rounded-lg px-2 py-1 text-xs font-black text-sky-600 transition hover:bg-slate-50"
                        >
                          {t("reader.menu.back")}
                        </button>
                      </div>
                      <div className="max-h-[16rem] overflow-y-auto p-2">
                        {ALL_BIBLE_BOOKS.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => {
                              setMenuBook(b);
                              setMenuShowBooks(false);
                            }}
                            className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-bold transition hover:bg-sky-50 ${
                              b === menuBookName ? "text-sky-600" : "text-slate-700"
                            }`}
                          >
                            {bookName(b, t.language)}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2">
                        <span className="min-w-0 truncate text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                          {bookName(menuBookName, t.language)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setMenuShowBooks(true)}
                          className="shrink-0 rounded-lg px-2 py-1 text-xs font-black text-sky-600 transition hover:bg-slate-50"
                        >
                          {t("reader.menu.allBooks")}
                        </button>
                      </div>
                      <div className="max-h-[16rem] overflow-y-auto p-2">
                        <div className="grid grid-cols-6 gap-1.5">
                          {Array.from({ length: getBookTotalChapters(menuBookName) }, (_, i) => i + 1).map((ch) => {
                            const isCurrent = menuBookName === BOOK && ch === CHAPTER;
                            return (
                              <button
                                key={ch}
                                type="button"
                                onClick={() => {
                                  setChapterMenuOpen(false);
                                  setMenuShowBooks(false);
                                  setMenuBook(null);
                                  if (!isCurrent) {
                                    router.push(
                                      `/bible/${encodeURIComponent(menuBookName.toLowerCase())}/${ch}`,
                                    );
                                  }
                                }}
                                className={`rounded-lg px-1 py-1.5 text-xs font-black transition ${
                                  isCurrent ? "bg-sky-500 text-white" : "bg-slate-50 text-slate-700 hover:bg-sky-50"
                                }`}
                              >
                                {ch}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : null}
            </div>

            <div className="relative" ref={translationMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setTranslationMenuOpen((open) => !open);
                  setChapterMenuOpen(false);
                }}
                aria-expanded={translationMenuOpen}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-black text-slate-800 transition hover:bg-slate-50"
              >
                {translation.toUpperCase()}
                <span aria-hidden="true" className="text-xs text-slate-400">▼</span>
              </button>

              {translationMenuOpen ? (
                <div className="absolute right-0 top-full z-50 mt-2 w-32 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.18)]">
                  {(["kjv", "asv", "web", "lut"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setTranslation(option);
                        setTranslationMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-sm font-black transition ${
                        translation === option ? "bg-sky-500 text-white" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {option.toUpperCase()}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex">
            {([
              { id: "scripture", icon: "📖", labelKey: "reader.tab.scripture" },
              { id: "trivia", icon: "❓", labelKey: "reader.tab.trivia" },
              { id: "scrambled", icon: "🧩", labelKey: "reader.tab.scrambled" },
            ] as const).map((entry) => {
              const active = tab === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setTab(entry.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-w-0 flex-1 items-center justify-center gap-1 border-b-2 px-1 py-3 text-xs font-black transition sm:gap-1.5 sm:px-2 sm:text-sm ${
                    active ? "border-sky-500 text-sky-600" : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span aria-hidden="true">{entry.icon}</span>
                  {t(entry.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {tab === "scripture" ? (
          <>
            <div className="bb-cv-reading mb-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
              {/* Player card: transport row, then the Study Mode switch under a divider. */}
              <div className="mb-5 rounded-[26px] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                <div className="px-3 pb-3 pt-4 sm:px-5">
                  <BrowserTtsButton
                    text={speechText}
                    label={t("reader.listen", { book: shownBook, chapter: CHAPTER })}
                    audioSrc={audioSrc}
                    backgroundMusicSrcs={getBibleReadingBackgroundTracks(BOOK, CHAPTER)}
                    backgroundMusicVolume={BIBLE_READING_BACKGROUND_VOLUME}
                    variant="transport"
                    onPrevious={CHAPTER > 1 ? () => goToChapter(CHAPTER - 1) : undefined}
                    onNext={CHAPTER < totalChapters ? () => goToChapter(CHAPTER + 1) : undefined}
                  />
                </div>
                {insightPhrases.length ? (
                  <>
                    <div className="mx-4 h-px bg-slate-200 sm:mx-5" />
                    <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="text-lg leading-none" aria-hidden="true">📖</span>
                        <span className="min-w-0">
                          <span className="block text-[0.95rem] font-black leading-5 text-slate-900">{t("reader.studyMode.title")}</span>
                          <span className="block truncate text-xs font-semibold leading-4 text-slate-500">
                            {studyModeOn ? t("reader.studyMode.on") : t("reader.studyMode.offPlayer")}
                          </span>
                        </span>
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={studyModeOn}
                        aria-label={t("reader.studyMode.title")}
                        onClick={() => setStudyModeOn((on) => !on)}
                        className={`relative h-[30px] w-[52px] shrink-0 rounded-full transition-colors ${
                          studyModeOn ? "bg-[#0056fd]" : "bg-slate-300"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-[3px] top-[3px] h-6 w-6 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform ${
                            studyModeOn ? "translate-x-[22px]" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </>
                ) : null}
              </div>
              <VerseHighlighter
                book={BOOK}
                chapter={CHAPTER}
                verses={verses}
                translation={translation.toUpperCase()}
                insightPhrases={insightPhrases}
                studySections={studySections ?? undefined}
                studySectionsLoading={studySectionsLoading}
                studyModeOn={studyModeOn}
                onStudyModeChange={setStudyModeOn}
                hideStudyModeHeader
              />
            </div>

            <button
              type="button"
              onClick={() => void handleMarkComplete()}
              disabled={saving || completed}
              className={`mb-6 w-full rounded-2xl border px-4 py-3 text-sm font-black transition ${
                completed
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : saving
                    ? "cursor-not-allowed border-sky-200 bg-sky-200 text-white"
                    : "border-sky-500 bg-sky-500 text-white hover:bg-sky-400"
              }`}
            >
              {completed ? t("reader.complete.done") : saving ? t("reader.complete.saving") : t("reader.complete.mark")}
            </button>

            <div className="mb-10">
              <div className="mx-auto mb-4 max-w-2xl rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-50 p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">{t("reader.discussion.label")}</p>
                <p className="mt-3 text-xl font-black leading-snug text-gray-950">
                  {t("reader.discussion.question", { book: shownBook, chapter: CHAPTER })}
                </p>
              </div>

              <CommentSection
                articleSlug={`bible-chapter-${book.toLowerCase().replace(/\s+/g, "-")}-${CHAPTER}`}
                headingText={t("reader.discussion.heading", { book: shownBook, chapter: CHAPTER })}
                placeholderText={t("reader.discussion.placeholder")}
                submitButtonText={t("reader.discussion.post")}
              />
            </div>
          </>
        ) : null}

        {tab === "trivia" ? (
          <div className="mb-6 overflow-hidden rounded-[20px] border border-slate-200 bg-gray-50">
            {triviaPack ? (
              <TriviaGamePlayer
                bookName={BOOK}
                bookSlug={bookSlug}
                chapter={triviaPack}
                compact
                hideSkipButton
                onClose={() => setTab("scripture")}
              />
            ) : (
              <p className="px-4 py-8 text-center text-sm font-semibold text-slate-500">{t("reader.trivia.loading")}</p>
            )}
          </div>
        ) : null}

        {tab === "scrambled" ? (
          <div className="mb-6 overflow-hidden rounded-[20px] border border-slate-200 bg-[#f5f7fb]">
            {scrambledPack ? (
              <ScrambledGamePlayer
                bookName={BOOK}
                bookSlug={bookSlug}
                chapter={scrambledPack}
                compact
                onClose={() => setTab("scripture")}
              />
            ) : (
              <p className="px-4 py-8 text-center text-sm font-semibold text-slate-500">{t("reader.scrambled.loading")}</p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
