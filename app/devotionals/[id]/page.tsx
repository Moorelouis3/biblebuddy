"use client";

function getCoverImage(title: string): string | null {
  // The published second-edition cover, lifted from the print wrap on 2026-10-16
  // when the 21 days were rebased on the book. The old /newtempting.png still
  // said "A 21 Day Devotional" and used the previous artwork.
  // Renamed from "The Tempting of Jesus" on 2026-12-08 to match the new book cover.
  if (title === "The Temptation of Jesus" || title === "The Tempting of Jesus") return "/tempting-of-jesus-cover.png";
  if (title === "The Testing of Joseph") return "/TheTestingofJospehnewcover.png";
  if (title === "The Disciples of Jesus") return "/disciplesofjesusdevotional.png";
  // The front of the printed book, cropped off the paperback wrap (2026-10-18),
  // so the study and the book on Amazon look like the same thing.
  if (title === "21 Women of the Bible") return "/21-women-of-the-bible-cover.png";
  if (title === "The Wisdom of Proverbs") return "/Wisdomofproverbsnewcover.png";
  if (title === "The Faith of Job") return "/faithofjob.png";
  if (title === "The Calling of Moses") return "/callingofmosesdevotional.png";
  if (title === "The Heart of David") return "/heartofdaviddevotional.png";
  if (title === "The Obedience of Abraham") return "/obedienceofabraham28day.png";
  if (title === "The Transforming of Paul") return "/transformingofpauldevotional.png";
  if (title === "The Courage of Daniel") return "/thecourageofdaniel.png";
  if (title === "The Rise of Esther") return "/theriseofester.png";
  if (title === "The Creation of the World") return "/Day1cover.png";
  if (title === "The Fall of Man") return "/thefallofman.png";
  if (title === "The Flood of Noah") return "/Floodofnoah.png";
  if (title === "The Promise Through Isaac") return "/ThePromiseThroughIsaac.png";
  if (title === "The Wrestling of Jacob") return "/TheWrestlingofJacob.png";
  if (title === "The Deliverance of Moses") return "/TheDeliveranceofMoses.png";
  if (title === "The Covenant at Sinai") return "/TheCovenantatSinai.png";
  if (title === "The Presence of God") return "/ThePresenceofGod.png";
  if (title === "Holiness Before God") return "/ThegolinessbeforeGod.png";
  if (title === "The Wilderness Journey") return "/Wildernessjourneycover.png";
  if (title === "The Rebellion in the Wilderness") return "/RebellionintheWilderness.png";
  if (title === "The Promised Land Ahead") return "/promieslandcover.png";
  return null;
}

function getPreviewDescription(title: string, fallback: string): string {
  const descriptions: Record<string, string> = {
    "The Temptation of Jesus":
      "Jesus walks into the wilderness alone, hungry, and led by the Spirit. What follows is not a small private struggle, but a direct showdown between the Son of God and the voice of temptation. This Bible study follows that tension closely, showing how Jesus answered pressure with truth instead of impulse. You will see the enemy's strategy, the power of Scripture, and the strength of obedience when no one else is watching. If you have ever felt tired, tempted, or spiritually stretched, this story will hit close to home.",
    "The Testing of Joseph":
      "Joseph's life turns fast.\n\nHe moves from favored son to betrayed brother, from slave to prisoner, and from forgotten man to ruler in Egypt.\n\nThis 14-chapter journey walks through:\n\n🧥 the coat and family tension\n🌙 the dreams that made everything louder\n🕳️ the pit, betrayal, and Egypt\n🔒 prison, waiting, and hidden faithfulness\n🌾 famine, wisdom, and promotion\n🤝 forgiveness, reunion, and God's providence\n\nEvery chapter keeps the same Bible Buddy flow: intro, Bible reading, notes, trivia, and reflection.\n\nIf you have ever wondered what God is doing in a long painful season, Joseph's story speaks right into that question.",
    "The Disciples of Jesus":
      "These men were not polished heroes when Jesus called them. They were ordinary, rough, unsure, and often slower to understand than they should have been. This Bible study follows their lives as Jesus teaches, corrects, stretches, and changes them from the inside out. You will watch fear turn into faith, confusion turn into conviction, and ordinary people become the foundation of a movement that changed the world. It is a story about calling, failure, growth, and what happens when people stay close to Jesus long enough to be transformed.",
    "21 Women of the Bible":
      "Twenty one women, twenty one days. From Eve in the garden to Martha and Mary in the house at Bethany, these are the women God used to carry His story, and they were not on the margins of it.\n\nEach day gives you:\n\n📖 The passage, with what to watch for before you start\n📝 Her story told straight, with the Scripture on the page\n💬 Questions that are hard to dodge\n🎯 One concrete action\n🙏 A prayer to close the day\n\nSome are brave. Some are broken. Some did terrible things. Jezebel is here and so is Delilah, and none of them have been cleaned up. It does not pretend every story ends happily either. If you have ever felt overlooked, this is a study about the God who looks.",
    "The Wisdom of Proverbs":
      "The book of Proverbs is a practical guide to living with wisdom. Over the next 31 days, you'll read one chapter each day while learning how God's wisdom applies to everyday life.\n\nEach day includes:\n\n📖 The full Bible chapter for that day\n📝 Easy to understand study notes that explain the passage\n🎯 Five trivia questions to test what you learned\n💬 A discussion question to help you reflect and apply the chapter to your own life\n\nWhether you're reading Proverbs for the first time or studying it again, this plan will help you understand its wisdom one chapter at a time and grow in your walk with God.",
    "The Faith of Job":
      "Job's story begins with blessing and stability, then everything breaks almost at once. Family, health, security, and peace are ripped away, and what remains is a man trying to understand God in the middle of pain that feels far beyond explanation. This Bible study walks you through the grief, questions, arguments, silence, and eventual awe that shape Job's life. It is not a shallow lesson about staying positive. It is a serious story about suffering, faith, and what it means to keep bringing your pain back to God when answers feel far away. If you have ever wrestled with why hard things happen, Job's story goes straight there.",
    "The Calling of Moses":
      "Moses' life begins under a death order and unfolds through exile, failure, fire, confrontation, wilderness, and the presence of God. He is raised in Pharaoh's world, broken in the desert, and then called back to the very place he once ran from. This Bible study follows the full arc of his life so you can feel the fear, the pressure, the miracles, and the long cost of carrying a calling. It is a story about hearing God when you feel unqualified, obeying while things still look impossible, and staying faithful through years that feel heavy. By the end, Moses does not look like a perfect hero. He looks like a man who kept walking with God anyway.",
    "The Heart of David":
      "David's story moves from hidden fields to public battles, from worship to warfare, from caves to kingship, and from failure to repentance. He is brave, gifted, loved, hunted, crowned, broken, and restored across a life that never feels flat or simple. This Bible study follows the rise and fall of David with all the emotion that makes his life unforgettable. It shows why his heart mattered, where it drifted, and how it kept getting pulled back toward God. If you want a story full of courage, weakness, worship, and return, David's life carries all of it.",
    "The Obedience of Abraham":
      // From the book's own welcome page (30 days, Genesis 9-25). The text
      // here until 2026-11-13 described the old 15-day, chapter-a-day study.
      "This is not a character study about Abraham. This is a study about obedience.\n\nOver 30 days we walk through Genesis 9-25, from the world starting over after the flood, to the moment God called Abram to leave everything he knew, to some of the most difficult decisions he would ever have to make.\n\nYou will see incredible moments of faith, and obedience that does not always make sense from a human perspective. You will also see mistakes, doubts, impatience, and decisions that have consequences. Because Abraham was not perfect.\n\nObedience is not always easy. Faith does not mean you have all the answers. What matters is how we respond to God, and what happens when we choose His direction instead of our own.",
    "The Transforming of Paul":
      "Paul's story begins with violence, certainty, and religious zeal aimed in the wrong direction. Then Jesus meets him, blinds him, remakes him, and sends him into a life of preaching, suffering, prison, endurance, and deep spiritual fire. This Bible study follows the whole arc, from Saul the persecutor to Paul the apostle who finished his race still holding to Christ. You will walk through the road to Damascus, the missionary journeys, the beatings, the prison songs, the shipwrecks, and the final steady faith that marked his end. It is a story about how radically Jesus can change a life and keep changing it through every next season.",
    "The Courage of Daniel":
      "Most people know Daniel for the lions' den, but that was only one scene in a lifetime of faith under pressure. This 6-chapter Bible study walks through Daniel 1-6 as one focused narrative journey: exile, identity testing, palace pressure, impossible dreams, the fiery furnace, proud kings, the writing on the wall, and prayer that stays steady when it becomes dangerous. Daniel 7-12 will be handled later as a separate vision study, so this journey stays centered on courage, obedience, wisdom, public faith, and consistency in Babylon.",
    "The Rise of Esther":
      "Esther's story begins in exile, in loss, and in a world where powerful men make decisions that can crush whole peoples at once. She rises from hiddenness into the palace, but her real story begins when favor turns into responsibility and silence becomes dangerous. This Bible study follows the tension, timing, fear, strategy, and courage that shaped her rise from orphan girl to the woman who stood for her people. It is full of reversals, sleepless nights, political danger, and providence moving in ways no one in the room can fully see. Esther's life proves that sometimes the place God gives you becomes holy the moment you finally use it with courage.",
    "The Creation of the World":
      "Genesis begins before nations, kings, cities, temples, or human history as we know it. This 2-chapter Bible study walks slowly through Genesis 1-2 as the foundation of the Bible: God creating, ordering, blessing, resting, forming Adam from dust, planting Eden, giving a command, and creating the first human relationship. You will see why creation is good, what it means to be made in God's image, why work and rest matter, and how Eden shows humanity's original life with God before sin enters the story.",
    "The Fall of Man":
      "Genesis 3-4 shows the collapse after Eden. This 2-chapter Bible study walks slowly through temptation, shame, hiding, blame, judgment, exile, Cain and Abel, anger, murder, violence spreading through generations, and the first signs of hope after humanity breaks trust with God.",
    "The Flood of Noah":
      "Genesis 5-10 shows humanity moving from death spreading through the generations to corruption filling the earth, Noah obeying God, the flood covering the world, covenant mercy appearing through the rainbow, and the nations spreading after judgment.",
    "The Promise Through Isaac":
      "Genesis 26-27 shows Abraham's covenant promise moving through Isaac while famine, fear, wells, favoritism, Jacob, Esau, deception, blessing, grief, and family consequences make the next generation feel deeply human.",
    "The Wrestling of Jacob":
      "Genesis 28-36 follows Jacob from fleeing Esau to Bethel, Rachel and Leah, Laban's deception, family rivalry, wrestling with God, reconciliation, Dinah's tragedy, return to Bethel, and Esau's line becoming Edom.",
    "The Deliverance of Moses":
      "Exodus 1-18 follows Israel from slavery in Egypt through Moses' birth, calling, confrontation with Pharaoh, the plagues, Passover, the Red Sea, and the first wilderness lessons. This Bible Study keeps every chapter tied to the same five-task rhythm: intro, Bible reading, notes, trivia, and reflection.",
    "The Covenant at Sinai":
      "Exodus 19-24 brings the rescued people to Mount Sinai. God descends in holiness, gives His commandments, forms the covenant, and teaches Israel how to live as His people. This Bible Study walks through Sinai chapter by chapter with the full five-task Bible Buddy flow.",
    "The Presence of God":
      "Exodus 25-40 moves from tabernacle instructions to the golden calf, Moses' intercession, covenant mercy, obedient construction, and the glory of the Lord filling the tabernacle. This Bible Study keeps every chapter tied to the full Bible Buddy rhythm: intro, reading, notes, trivia, and reflection.",
    "Holiness Before God":
      "Leviticus 1-27 teaches how a holy God dwells with His people. This Bible Study walks chapter by chapter through sacrifice, priesthood, atonement, clean and unclean, holy living, feasts, Jubilee, covenant blessing, and devotion to the Lord with the full Bible Buddy rhythm: intro, reading, notes, trivia, and reflection.",
    "The Wilderness Journey":
      "Numbers 1-14 takes Israel from ordered camp life at Sinai into the pressure of the wilderness. This Bible Study walks chapter by chapter through census, camp order, Levites, purity, offerings, priestly blessing, cloud and fire, complaint, leadership pressure, Miriam and Aaron, the spies, fear, faith, and the hard lesson of trusting God between deliverance and promise.",
    "The Rebellion in the Wilderness":
      "Numbers 15-25 follows the wilderness story as rebellion, complaint, and compromise keep testing Israel's faith. This Bible Study walks chapter by chapter through holiness after failure, Korah's rebellion, Aaron's rod, priestly service, purification, Meribah, the bronze serpent, Balaam's blessings, and the danger of worshiping God with divided loyalty.",
    "The Promised Land Ahead":
      "Numbers 26-36 turns toward the promised land as a new generation is counted and prepared. This Bible Study walks chapter by chapter through inheritance, Joshua's commissioning, offerings, vows, justice, refuge cities, boundaries, and the final lessons Israel needs before crossing into the land God promised.",
  };

  return descriptions[title === "The Tempting of Jesus" ? "The Temptation of Jesus" : title] ?? fallback;
}
import { claimDevotionalDayCompletion } from "@/lib/devotionalDayClaim";
import { studyDayMayComplete } from "@/lib/studyDayPace";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import ChapterNotesMarkdown from "../../../components/ChapterNotesMarkdown";
import { discussionSlug } from "../../../lib/devotionalDiscussion";
import CommentSection from "../../../components/comments/CommentSection";
import GroupPostThread from "../../../components/GroupPostThread";
import {
  getDevotionalEventDayPostMap,
  getEventDiscussedDayNumbers,
} from "../../../lib/eventDiscussion";
import type { EventDayPost } from "../../../lib/communityEventDays";
import { supabase } from "../../../lib/supabaseClient";
import DevotionalDayModal from "../../../components/DevotionalDayModal";
import DevotionalDayCompletionModal from "../../../components/DevotionalDayCompletionModal";
import BibleReadingModal from "../../../components/BibleReadingModal";
import TriviaGamePlayer from "../../../components/TriviaGamePlayer";
import BrowserTtsButton from "../../../components/BrowserTtsButton";
import { ACTION_TYPE } from "../../../lib/actionTypes";
import { consumeCreditAction } from "../../../lib/creditClient";
import { CORE_STUDY_IS_FREE } from "../../../lib/accessPolicy";
import { ensureGuestSession, recordNewUser } from "../../../lib/guestSession";
import { trackNavigationActionOnce } from "../../../lib/navigationActionTracker";
import { CHAPTER_BASED_TRIVIA_BOOK_CONFIG } from "../../../lib/triviaCatalog";
import { getTriviaChapter } from "../../../lib/triviaGameData";
import { getScrambledChapter } from "../../../lib/scrambledGameData";
import { getCompletedChaptersByBooks, markChapterDone } from "../../../lib/readingProgress";

/**
 * How many rows the "who else is studying this" queries may read.
 *
 * These three asked for every matching row with no limit, against tables with
 * 202,834 and 63,081 rows in them. PostgREST caps every response at 1,000 and
 * returns HTTP 206 with a content-range header, which supabase-js reports as
 * no error at all - so the cut was already happening, invisibly, and the
 * avatar row was already a subset. This makes it a decision instead: the most
 * recent rows, deliberately bounded, for a social-proof row that was never
 * meant to be a census.
 */
const STARTER_ROW_LIMIT = 1000;
import {
  BIBLE_READING_BACKGROUND_TRACKS,
  BIBLE_READING_BACKGROUND_VOLUME,
} from "../../../lib/bibleReadingBackgroundMusic";
import { triggerPoints } from "../../../components/PointsPop";
import { TASK_XP } from "../../../lib/progressionRewards";
import PaperbackStrip from "@/components/devotionals/PaperbackStrip";
import { useT, type Translate } from "@/lib/i18n/useT";
import { germanStudyMeta } from "@/lib/i18n/germanStudies";
import { bookName } from "@/lib/i18n/bookNames";
import { useGermanStudy, withGermanDay } from "@/lib/i18n/germanStudies";
import {
  buildPersistedFeatureTours,
  DEFAULT_FEATURE_TOURS,
  normalizeFeatureTours,
  type FeatureToursState,
} from "../../../lib/featureTours";

interface Devotional {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  total_days: number;
  /** Set on the studies that have a printed edition; null on the rest. */
  paperback_url?: string | null;
  /**
   * The study's artwork, as stored on the row. getCoverImage above is a
   * hand-kept override list that predates this column; anything not named
   * there falls back to this. See app/devotionals/page.tsx for why.
   */
  cover_image?: string | null;
}

interface DevotionalDay {
  id: string;
  day_number: number;
  day_title: string;
  devotional_text: string;
  bible_reading_book: string;
  bible_reading_chapter: number;
  reflection_question: string | null;
}

interface DayProgress {
  day_number: number;
  is_completed: boolean;
  reading_completed: boolean;
  reflection_text: string | null;
}

interface DevotionalStarterBuddy {
  user_id: string;
  display_name: string;
  profile_image_url: string | null;
  completed_day_number: number;
}

type ChapterTaskProgress = {
  completed: number;
  total: number;
};

const WISDOM_TASK_TOTAL = 4;
const CHAPTER_JOURNEY_TASK_TOTAL = 6;
const FREE_DEVOTIONAL_DAY_WINDOW_MS = 24 * 60 * 60 * 1000;
type WisdomTaskKey = "overview" | "reading" | "trivia" | "discussion";

function formatFreeDevotionalCountdown(ms: number, t: Translate) {
  const safeMs = Math.max(0, ms);
  const totalMinutes = Math.ceil(safeMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const minutesText = t.plural(minutes, "library.duration.minutes.one", "library.duration.minutes.other");
  const hoursText = t.plural(hours, "library.duration.hours.one", "library.duration.hours.other");
  if (hours <= 0) return minutesText;
  if (minutes <= 0) return hoursText;
  return `${hoursText} ${minutesText}`;
}

function normalizeStudyTitle(title: string | null | undefined) {
  return String(title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function isWisdomOfProverbsTitle(title: string | null | undefined) {
  const normalized = normalizeStudyTitle(title);
  return normalized === "wisdom of proverbs" || normalized === "the wisdom of proverbs";
}

/**
 * The study is called "21 Women of the Bible" and this only matched "Women of
 * the Bible" - so a rename quietly dropped it out of the modern study plan and
 * nobody noticed for weeks. The intent was never in doubt: getStudyScriptureRange
 * below has had a "21 Days" line waiting for this matcher the whole time.
 *
 * What it cost, reported by Vickie James on 2026-10-25: "I read & answered the
 * question but it did not give me credit & it won't let me open the next one."
 * Exactly right, and not her fault. Outside the modern plan the four-task
 * progress for a day is never loaded, so answering the reflection shows no
 * credit anywhere, and the only thing that can open day 2 is a
 * devotional_progress row on day 1 that answering a question does not write.
 * She had no rows at all on this study - the reflection she filled in left
 * nothing behind that the day list could see.
 *
 * The old spellings stay so that renaming it back, or to "The Women of the
 * Bible", cannot break it a third time.
 */
function isWomenOfTheBibleTitle(title: string | null | undefined) {
  const normalized = normalizeStudyTitle(title);
  return (
    normalized === "21 women of the bible" ||
    normalized === "women of the bible" ||
    normalized === "the women of the bible"
  );
}

function isHigherHopeTitle(title: string | null | undefined) {
  return normalizeStudyTitle(title) === "higher hope";
}

/**
 * The modern study layout - the one Proverbs uses: a day count under the
 * title, progress measured across the four tasks of each day, and no
 * Complete/Current/Left tiles.
 *
 * Higher Hope launched on 2026-10-25 wearing the OLD layout instead, because
 * this is a hand-kept list of titles and nobody added it (Louis: "make sure
 * it follows the proverbs study guide i shouldnt have to check everything").
 * That is the second time in one day a new study came up wrong for exactly
 * this reason - the cover had the same cause a few hours earlier.
 *
 * Checked before adding it rather than assumed: the four tasks are the day's
 * overview, its Bible reading, that chapter's trivia and that chapter's
 * reflection. All four are keyed off the day's own book and chapter, so they
 * work for Romans 7 exactly as they do for Proverbs 1 - none of it is
 * Proverbs-specific, and the free-plan gate that used to hang off this flag
 * is dead code now that CORE_STUDY_IS_FREE is on.
 *
 * EVERY STUDY GETS IT NOW (Louis, 2026-11-12). This was a hand-kept list of
 * titles, and on 12 November it had three names on it while 23 studies went
 * without: 16 on the six-task chapter-journey layout and 7 on the fallback
 * nobody ever chose - Complete/Current/Left tiles, units called "sections",
 * and no Reading, Trivia or Discussion slot at all. Louis found it himself,
 * again: "the wisdom of Proverbs is the template for any study guide... look
 * at how testing of Jesus or the beginning of everything is set up. It's not
 * set up correctly... We need to make sure that everyone, the template is set
 * up the way wisdom of Proverbs is set up."
 *
 * So the list is gone and the answer is yes. A study is no longer sorted by
 * its name, which means a new one cannot come out wrong by being forgotten -
 * which is the whole fault docs/STUDY_LAYOUT_LISTS.md was written about, and
 * it had already cost two launches and one reader (Vickie James, 2026-10-25:
 * "I read & answered the question but it did not give me credit & it won't
 * let me open the next one"). Outside this flag a day's four-task progress is
 * never loaded, so answering the reflection left nothing the day list could
 * see and the next day never unlocked. That was true of all 23.
 *
 * Nothing new runs here. Every study now takes the exact path Proverbs has
 * taken since September; the four tasks are the day's overview, its Bible
 * reading, that chapter's trivia and that chapter's reflection, all keyed off
 * the day's own book and chapter, so they work for Matthew 4 as they do for
 * Proverbs 1.
 *
 * What it changes for people already reading: progress is counted over four
 * tasks a day instead of six, or instead of whole "sections", so a percentage
 * part-way through one of the other 23 studies moves once. 1,352 progress
 * rows are on those studies. Nobody loses a day - the rows are untouched, it
 * is the denominator that changes.
 */
function isModernStudyPlanTitle(_title?: string | null | undefined) {
  return true;
}

function getStudyPlanTaskTotal(title: string | null | undefined) {
  return isModernStudyPlanTitle(title) ? WISDOM_TASK_TOTAL : CHAPTER_JOURNEY_TASK_TOTAL;
}

function isChapterJourneyStudyTitle(title: string | null | undefined) {
  if (isModernStudyPlanTitle(title)) return true;

  return (
    title === "The Testing of Joseph" ||
    title === "The Obedience of Abraham" ||
    title === "The Rise of Esther" ||
    title === "The Courage of Daniel" ||
    title === "The Creation of the World" ||
    title === "The Fall of Man" ||
    title === "The Flood of Noah" ||
    title === "The Promise Through Isaac" ||
    title === "The Wrestling of Jacob" ||
    title === "The Deliverance of Moses" ||
    title === "The Covenant at Sinai" ||
    title === "The Presence of God" ||
    title === "Holiness Before God" ||
    title === "The Wilderness Journey" ||
    title === "The Rebellion in the Wilderness" ||
    title === "The Promised Land Ahead"
  );
}

function getStudyScriptureRange(title: string | null | undefined, t: Translate) {
  if (isWisdomOfProverbsTitle(title)) return t.plural(31, "library.days.count.one", "library.days.count.other");
  if (isWomenOfTheBibleTitle(title)) return t.plural(21, "library.days.count.one", "library.days.count.other");
  if (isHigherHopeTitle(title)) return t.plural(60, "library.days.count.one", "library.days.count.other");

  const ranges: Record<string, string> = {
    "The Creation of the World": "Genesis 1 & 2",
    "The Fall of Man": "Genesis 3 & 4",
    "The Flood of Noah": "Genesis 5-10",
    "The Obedience of Abraham": "Genesis 9-25",
    "The Promise Through Isaac": "Genesis 26 & 27",
    "The Wrestling of Jacob": "Genesis 28-36",
    "The Testing of Joseph": "Genesis 37-50",
    "The Deliverance of Moses": "Exodus 1-18",
    "The Covenant at Sinai": "Exodus 19-24",
    "The Presence of God": "Exodus 25-40",
    "Holiness Before God": "Leviticus 1-27",
    "The Wilderness Journey": "Numbers 1-14",
    "The Rebellion in the Wilderness": "Numbers 15-25",
    "The Promised Land Ahead": "Numbers 26-36",
    "The Rise of Esther": "Esther 1-10",
    "The Courage of Daniel": "Daniel 1-6",
  };

  const range = ranges[title || ""];
  if (!range) return null;
  // "Genesis 1 & 2": the book name in the reader's language, the numbers as they are.
  const split = range.match(/^(.*?)\s+(\d.*)$/);
  return split ? `${bookName(split[1], t.language)} ${split[2]}` : range;
}

function getDevotionalOverviewTtsSrc(devotionalId: string | null | undefined, dayNumber: number) {
  if (!devotionalId || !Number.isFinite(dayNumber) || dayNumber <= 0) return null;
  const params = new URLSearchParams({
    devotionalId,
    day: String(dayNumber),
  });
  return `/api/tts/devotional-overview?${params.toString()}`;
}

function getChapterJourneyProgressLabel(title: string | null | undefined, currentDay: number, totalDays: number) {
  if (isModernStudyPlanTitle(title)) return `Day ${currentDay} of ${totalDays}`;
  if (title === "The Testing of Joseph") return `Genesis ${currentDay + 36} of 50`;
  if (title === "The Obedience of Abraham") return `Genesis ${currentDay + 10} of 25`;
  if (title === "The Rise of Esther") return `Esther ${currentDay} of ${totalDays}`;
  if (title === "The Courage of Daniel") return `Daniel ${currentDay} of ${totalDays}`;
  if (title === "The Creation of the World") return `Genesis ${currentDay} of 2`;
  if (title === "The Fall of Man") return `Genesis ${currentDay + 2} of 4`;
  if (title === "The Flood of Noah") return `Genesis ${currentDay + 4} of 10`;
  if (title === "The Promise Through Isaac") return `Genesis ${currentDay + 25} of 27`;
  if (title === "The Wrestling of Jacob") return `Genesis ${currentDay + 27} of 36`;
  if (title === "The Deliverance of Moses") return `Exodus ${currentDay} of 18`;
  if (title === "The Covenant at Sinai") return `Exodus ${currentDay + 18} of 24`;
  if (title === "The Presence of God") return `Exodus ${currentDay + 24} of 40`;
  if (title === "Holiness Before God") return `Leviticus ${currentDay} of 27`;
  if (title === "The Wilderness Journey") return `Numbers ${currentDay} of 14`;
  if (title === "The Rebellion in the Wilderness") return `Numbers ${currentDay + 14} of 25`;
  if (title === "The Promised Land Ahead") return `Numbers ${currentDay + 25} of 36`;
  return `Day ${currentDay} of ${totalDays}`;
}

function chapterSlug(book: string, chapter: number) {
  return `bible-chapter-${book.toLowerCase().replace(/\s+/g, "-")}-${chapter}`;
}

function stripWisdomOverviewHeading(text: string) {
  const cleaned = String(text || "")
    .replace(/^Proverbs\s+1:\s*Wisdom Starts With Reverence\s*/i, "")
    .replace(/^📖\s*Day\s+1\s+of\s+The\s+Wisdom\s+of\s+Proverbs\s*/i, "")
    .replace(/^💎\s*What Kind of Book Is Proverbs\?\s*/i, "")
    .replace(/^#{1,6}\s*What Kind of Book Is Proverbs\?\s*/im, "")
    .trim()
    .replace(/^Proverbs\s+\d+:\s*[^\n]+\n*/i, "")
    .replace(/^#{1,6}\s*Day\s+\d+\s+of\s+The\s+Wisdom\s+of\s+Proverbs\s*/i, "")
    .replace(/^#{1,6}\s*[^\n]+\n+/, "")
    .trim();

  return cleaned
    .replace(/^(#{1,6})\s*Meet the Author$/gim, "$1 👑 Meet the Author")
    .replace(/^(#{1,6})\s*Why Proverbs Was Written$/gim, "$1 🎯 Why Proverbs Was Written")
    .replace(/^(#{1,6})\s*Two Voices Compete for Your Heart$/gim, "$1 🚶 Two Voices Compete for Your Heart")
    .replace(/^(#{1,6})\s*What To Watch For In Proverbs 1$/gim, "$1 👀 What To Watch For In Proverbs 1")
    .replace(/^(#{1,6})\s*The Bigger Takeaway$/gim, "$1 🌟 The Bigger Takeaway")
    .replace(/^(#{1,6})\s*What Proverbs Really Is$/gim, "$1 💎 What Proverbs Really Is")
    .replace(/^(#{1,6})\s*The Point of Proverbs 1 Is This$/gim, "$1 🎯 The Point of Proverbs 1 Is This")
    .trim();
}

function completedReaderChapterKey(book: string, chapter: number) {
  return `${book.trim().toLowerCase()}:${chapter}`;
}

function notesActionLabel(book: string, chapter: number) {
  return `${book} ${chapter} Review Opened`;
}

function getLouisDayTopic(day: DevotionalDay) {
  const title = day.day_title?.trim();
  if (title) return title;
  return `day ${day.day_number}`;
}

function getLouisDaySnippet(day: DevotionalDay) {
  const raw = (day.devotional_text || "")
    .replace(/\s+/g, " ")
    .trim();

  if (!raw) return "Stay present with what God is teaching you in this section.";

  const sentenceMatch = raw.match(/(.+?[.!?])\s+/);
  const firstSentence = sentenceMatch?.[1] || raw;
  return firstSentence.length > 180 ? `${firstSentence.slice(0, 177).trim()}...` : firstSentence;
}

function buildLouisDayStartMessage(devotional: Devotional, day: DevotionalDay) {
  const topic = getLouisDayTopic(day);
  const snippet = getLouisDaySnippet(day);
  const isChapterJourney = isChapterJourneyStudyTitle(devotional.title);
  const chapterLabel = `${day.bible_reading_book} ${day.bible_reading_chapter}`;

  return [
    isChapterJourney ? "this is your next Bible study chapter" : "this is your next Bible study section",
    isChapterJourney ? `${chapterLabel} in ${devotional.title} is about ${topic}.` : `Part ${day.day_number} of ${devotional.title} is about ${topic}.`,
    snippet,
    "take your time reading through it and really think about what it means",
    "this isn’t about rushing, it’s about building consistency and understanding",
  ].join("\n\n");
}

function getDevotionalReadingGameConfig(day: DevotionalDay) {
  const rawBookKey = day.bible_reading_book.toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
  const resolvedBookKey = rawBookKey === "songofsolomon" ? "songofsongs" : rawBookKey;
  const triviaRouteSlug =
    CHAPTER_BASED_TRIVIA_BOOK_CONFIG.find((entry) => entry.key === resolvedBookKey)?.routeSlug ?? resolvedBookKey;

  return {
    chapterLabelBase: `${day.bible_reading_book} ${day.bible_reading_chapter}`,
    resolvedBookKey,
    triviaRouteSlug,
    triviaPack: getTriviaChapter(resolvedBookKey, day.bible_reading_chapter),
    scrambledPack: getScrambledChapter(resolvedBookKey, day.bible_reading_chapter),
  };
}

type DevotionalDetailPageProps = {
  devotionalIdOverride?: string;
  embedded?: boolean;
  /**
   * Open this day of the study on arrival, instead of the day list.
   *
   * A prop rather than ?day=N, because embedded there is no URL left to read:
   * the dashboard's clearBibleYearViews() deletes `day` from the address bar
   * before this component has mounted, and so does openPlansPage() right
   * after it. Three separate places strip that param on the way in, which is
   * why every deep link to a day - Today's Group Study, the dashboard journey
   * tasks, Louis's daily tasks - landed on the study overview instead.
   *
   * The caller captures the number before the stripping happens and hands it
   * over, so the param only has to survive long enough to be read once.
   */
  initialDayNumber?: number | null;
  /**
   * Called once initialDayNumber has been acted on, so the caller can forget
   * it. Without this the deep link would still be sitting there if the reader
   * left the study and came back, and would re-open the day under them.
   */
  onInitialDayHandled?: () => void;
  onBack?: () => void;
  onChapterSelect?: (payload: {
    devotionalId: string;
    devotionalTitle: string;
    dayNumber: number;
    book: string;
    chapter: number;
  }) => void;
};

/**
 * The address /devotionals/<id> (and /bible-studies/<id>) is only a door.
 *
 * A study is read inside the app, on the Plans screen, so reached as a route
 * this hands off to /plan. It used to do that from inside the study itself:
 * the whole component mounted, started every one of its database requests,
 * drew nothing, went to /dashboard, which drew nothing and went to /plan,
 * which then loaded the study a second time. Three blank screens and the
 * work done twice (docs/SPEED_REPORT_2026-11-25.md, causes 3 and 5).
 *
 * Now the door is this small component: no requests, one hop, straight to
 * /plan. next.config.ts does the same hop on the server for the usual
 * uuid address, so most people never even download this.
 *
 * ?day=N is carried across, as before.
 */
function DevotionalRouteDoor() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const devotionalId = params.id as string;

  useEffect(() => {
    if (!devotionalId) return;
    const requestedDay = Number.parseInt(searchParams.get("day") || "", 10);
    const daySuffix = requestedDay > 0 ? `&day=${requestedDay}` : "";
    router.replace(`/plan?view=bible_studies&study=${encodeURIComponent(devotionalId)}${daySuffix}`);
  }, [devotionalId, router, searchParams]);

  return null;
}

export default function DevotionalDetailPage(props: DevotionalDetailPageProps = {}) {
  if (!props.embedded) return <DevotionalRouteDoor />;
  return <DevotionalDetailView {...props} />;
}

/**
 * What the reader's phone remembers about a study between visits.
 *
 * The study's text (the devotional row and its days) is the same for
 * everybody and changes only when a study is edited; the progress is this
 * reader's own. Both are shown from here the instant the study opens, and
 * the fresh copy from the database replaces them a moment later. Before
 * this, every open was "Loading plan..." until a dozen requests had come
 * back one after another.
 *
 * Kept small on purpose: the two most recent studies, and nothing at all if
 * a study is too big to fit or the phone refuses the write.
 */
const STUDY_CACHE_PREFIX = "bb:study-cache:v1:";
const STUDY_CACHE_MAX_CHARS = 1_500_000;
const STUDY_CACHE_KEEP = 2;

type StudyCache = {
  savedAt: number;
  devotional: Devotional;
  days: DevotionalDay[];
  progress: DayProgress[];
  taskProgress: Array<[number, ChapterTaskProgress]>;
  triviaDays: number[];
  discussionDays: number[];
};

function studyCacheKey(userId: string | null, devotionalId: string) {
  return `${STUDY_CACHE_PREFIX}${userId || "anon"}:${devotionalId}`;
}

function readStudyCache(userId: string | null, devotionalId: string): StudyCache | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(studyCacheKey(userId, devotionalId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudyCache;
    if (!parsed?.devotional || !Array.isArray(parsed.days) || parsed.days.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStudyCache(userId: string | null, devotionalId: string, value: Omit<StudyCache, "savedAt">) {
  if (typeof window === "undefined") return;
  try {
    const key = studyCacheKey(userId, devotionalId);
    const raw = JSON.stringify({ ...value, savedAt: Date.now() });
    if (raw.length > STUDY_CACHE_MAX_CHARS) return;

    // Make room first: keep only the most recent other studies.
    const others: Array<{ key: string; savedAt: number }> = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const existingKey = window.localStorage.key(i);
      if (!existingKey || !existingKey.startsWith(STUDY_CACHE_PREFIX) || existingKey === key) continue;
      let savedAt = 0;
      try {
        savedAt = Number(JSON.parse(window.localStorage.getItem(existingKey) || "{}").savedAt) || 0;
      } catch {
        savedAt = 0;
      }
      others.push({ key: existingKey, savedAt });
    }
    others
      .sort((a, b) => b.savedAt - a.savedAt)
      .slice(STUDY_CACHE_KEEP - 1)
      .forEach((entry) => window.localStorage.removeItem(entry.key));

    window.localStorage.setItem(key, raw);
  } catch {
    // Full or blocked storage: the study still loads from the database.
  }
}

function DevotionalDetailView({ devotionalIdOverride, embedded = false, initialDayNumber = null, onInitialDayHandled, onBack, onChapterSelect }: DevotionalDetailPageProps) {
  const params = useParams();
  const router = useRouter();
  const t = useT();
  const searchParams = useSearchParams();
  const devotionalId = devotionalIdOverride ?? (params.id as string);

  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [loadedDays, setDays] = useState<DevotionalDay[]>([]);
  // Day titles and text in German for German readers, from Louis's German edition.
  const germanDays = useGermanStudy(devotionalId);
  const days = useMemo(() => loadedDays.map((day) => withGermanDay(day, germanDays)), [loadedDays, germanDays]);
  /** Live comments + replies on each day's chapter thread, by slug. */
  const [commentCounts, setCommentCounts] = useState<Map<string, number>>(new Map());
  const [progress, setProgress] = useState<Map<number, DayProgress>>(new Map());
  const [chapterTaskProgress, setChapterTaskProgress] = useState<Map<number, ChapterTaskProgress>>(new Map());
  const [completedReaderChapterKeys, setCompletedReaderChapterKeys] = useState<Set<string>>(new Set());
  const [readerFrameHeight, setReaderFrameHeight] = useState(920);
  const [markingReaderChapter, setMarkingReaderChapter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  /** True once we know who is signed in (or that nobody is). The study waits for this, so it loads once, not twice. */
  const [authResolved, setAuthResolved] = useState(false);
  const signedInUserRef = useRef<{ id: string; email?: string | null; user_metadata?: any } | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [profileStats, setProfileStats] = useState<any>(null);
  const [currentPlan, setCurrentPlan] = useState<{ mode: string | null; devotionalId: string | null } | null>(null);
  const [settingReadingPlan, setSettingReadingPlan] = useState(false);
  const [selectedDay, setSelectedDay] = useState<DevotionalDay | null>(null);
  const [selectedBibleReading, setSelectedBibleReading] = useState<{ book: string; chapter: number } | null>(null);
  const [expandedDayNumber, setExpandedDayNumber] = useState<number | null>(null);
  const [expandedWisdomTask, setExpandedWisdomTask] = useState<string | null>(null);
  const [completedTriviaDayNumbers, setCompletedTriviaDayNumbers] = useState<Set<number>>(new Set());
  const [completedDiscussionDayNumbers, setCompletedDiscussionDayNumbers] = useState<Set<number>>(new Set());
  // Community event days (Wisdom of Proverbs): day number -> that day's Bible Buddy group post.
  const [eventDayPosts, setEventDayPosts] = useState<Map<number, EventDayPost>>(new Map());
  const [starterBuddies, setStarterBuddies] = useState<DevotionalStarterBuddy[]>([]);
  const [showStarterBuddiesModal, setShowStarterBuddiesModal] = useState(false);
  const [starterBuddyPage, setStarterBuddyPage] = useState(0);
  const [showCreditBlocked, setShowCreditBlocked] = useState(false);
  const [showReadingRequiredModal, setShowReadingRequiredModal] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  /**
   * The day that was just finished, or null.
   *
   * This page is where four of the five published studies actually finish a
   * day - only Proverbs reaches the dedicated day page, which has had the
   * celebration since it was written. Set when a four-task day goes to 4/4
   * after the reader did one of its tasks (see isFourTaskDayFinished), and
   * from the legacy handleDayComplete inside its !wasAlreadyCompleted guard.
   * Re-opening a finished day stays silent.
   */
  const [celebrationDay, setCelebrationDay] = useState<number | null>(null);
  const [freeDevotionalId, setFreeDevotionalId] = useState<string | null | undefined>(undefined);
  const [showChooseFreeModal, setShowChooseFreeModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [pendingDayClick, setPendingDayClick] = useState<DevotionalDay | null>(null);
  const [freeDevotionalGate, setFreeDevotionalGate] = useState<{
    countdown: string;
    planTitle: string;
  } | null>(null);
  const handledLouisDayRef = useRef<string | null>(null);
  /** Day a deep link opened that still needs scrolling to. See below. */
  const pendingScrollDayRef = useRef<number | null>(null);
  const freeWisdomGateMarkedRef = useRef<Set<number>>(new Set());
  const hydratedExpandedDayKeyRef = useRef<string | null>(null);
  const [featureTours, setFeatureTours] = useState<FeatureToursState>({ ...DEFAULT_FEATURE_TOURS });
  const [featureToursLoaded, setFeatureToursLoaded] = useState(false);
  const expandedDayStorageKey = userId ? `bb:devotional-expanded-day:${userId}:${devotionalId}` : null;

  useEffect(() => {
    async function loadUserAndProfile() {
      // Read from the phone: no request, so the study can start loading at
      // once instead of waiting a round trip to learn who is asking.
      let user: { id: string; email?: string | null; user_metadata?: any } | null = null;
      try {
        const { data } = await supabase.auth.getSession();
        user = data.session?.user ?? null;
      } catch {
        user = null;
      }
      signedInUserRef.current = user;
      setUserId(user?.id || null);
      setUserEmail(user?.email || null);
      setAuthResolved(true);
      if (user?.id) {
        const { data: stats } = await supabase
          .from("profile_stats")
          .select("is_paid, free_devotional_id, feature_tours, preferred_study_mode, louis_primary_devotional_id")
          .eq("user_id", user.id)
          .maybeSingle();
        setProfileStats(stats);
        setCurrentPlan({
          mode: (stats as any)?.preferred_study_mode ?? null,
          devotionalId: (stats as any)?.louis_primary_devotional_id ?? null,
        });
        setFreeDevotionalId((stats as any)?.free_devotional_id ?? null);
        setFeatureTours(normalizeFeatureTours((stats as any)?.feature_tours));
        setFeatureToursLoaded(true);
      } else {
        setFreeDevotionalId(null);
        setFeatureToursLoaded(true);
      }
    }
    loadUserAndProfile();
  }, []);

  async function markFeatureTourSeen(featureKey: keyof FeatureToursState) {
    if (!userId || featureTours[featureKey] === true) return;

    const nextTours = {
      ...featureTours,
      [featureKey]: true,
    };

    const { error: updateError } = await supabase
      .from("profile_stats")
      .update({
        feature_tours: buildPersistedFeatureTours(nextTours),
      })
      .eq("user_id", userId);

    if (updateError) {
      const { error: upsertError } = await supabase
        .from("profile_stats")
        .upsert(
          {
            user_id: userId,
            feature_tours: buildPersistedFeatureTours(nextTours),
          },
          { onConflict: "user_id" },
        );

      if (upsertError) {
        console.error("[FEATURE_TOURS] Could not save devotional day tour:", upsertError);
        return;
      }
    }

    setFeatureTours(nextTours);
  }

  /**
   * Loads the study.
   *
   * What this used to be: twelve requests in a row, with the study hidden
   * behind "Loading plan..." until the last one answered. The devotional,
   * then a network sign-in check, then its days, then four requests for the
   * people who have started it, then this reader's progress, then their
   * actions. And all of it twice, once before the sign-in was known and
   * again after (docs/SPEED_REPORT_2026-11-25.md, cause 5).
   *
   * Now:
   *   1. Whatever the phone remembers of this study is shown at once.
   *   2. The devotional, its days and this reader's progress are asked for
   *      together, then the task ticks together: two round trips.
   *   3. Who else has started the study loads behind, and holds nothing up.
   *
   * It waits for authResolved so it runs once.
   */
  useEffect(() => {
    if (!devotionalId || !authResolved) return;
    let cancelled = false;

    const cached = readStudyCache(userId, devotionalId);
    // What the screen shows before the database answers. Kept by reference so
    // the fresh answer can tell "still showing what I put there" apart from
    // "the reader has ticked something since".
    const baseline = {
      progress: new Map<number, DayProgress>((cached?.progress || []).map((p) => [p.day_number, p])),
      taskProgress: new Map<number, ChapterTaskProgress>(cached?.taskProgress || []),
      triviaDays: new Set<number>(cached?.triviaDays || []),
      discussionDays: new Set<number>(cached?.discussionDays || []),
    };
    let shownDaysJson: string | null = null;

    setProgress(baseline.progress);
    setChapterTaskProgress(baseline.taskProgress);
    setCompletedTriviaDayNumbers(baseline.triviaDays);
    setCompletedDiscussionDayNumbers(baseline.discussionDays);
    if (cached) {
      setDevotional(cached.devotional);
      setDays(cached.days);
      shownDaysJson = JSON.stringify(cached.days);
      setLoading(false);
    } else {
      setLoading(true);
    }

    /** Who else has started this study. Never holds the study up. */
    async function loadStarterBuddies(devotionalTitle: string) {
      try {
        const [starterProgressRes, starterActionRes, starterProfileChoiceRes] = await Promise.all([
          supabase
            .from("devotional_progress")
            .select("user_id, day_number, is_completed")
            .eq("devotional_id", devotionalId)
            .limit(STARTER_ROW_LIMIT),
          supabase
            .from("master_actions")
            .select("user_id, action_label")
            .in("action_type", [
              ACTION_TYPE.devotional_opened,
              ACTION_TYPE.devotional_day_opened,
              ACTION_TYPE.devotional_day_viewed,
              ACTION_TYPE.devotional_day_completed,
              ACTION_TYPE.devotional_bible_reading_opened,
            ])
            .ilike("action_label", `${devotionalTitle}%`)
            .order("created_at", { ascending: false })
            .limit(STARTER_ROW_LIMIT),
          supabase
            .from("profile_stats")
            .select("user_id")
            .or(`free_devotional_id.eq.${devotionalId},louis_primary_devotional_id.eq.${devotionalId}`)
            .limit(STARTER_ROW_LIMIT),
        ]);

        if (starterProgressRes.error) {
          console.warn("[DEVOTIONAL] Starter progress query failed:", starterProgressRes.error.message);
        }
        if (starterActionRes.error) {
          console.warn("[DEVOTIONAL] Starter actions query failed:", starterActionRes.error.message);
        }
        if (starterProfileChoiceRes.error) {
          console.warn("[DEVOTIONAL] Starter profile choice query failed:", starterProfileChoiceRes.error.message);
        }

        const starterRows = starterProgressRes.data || [];
        const starterActionRows = starterActionRes.data || [];
        const starterProfileChoiceRows = starterProfileChoiceRes.data || [];
        const completedDayMap = new Map<string, number>();
        starterRows.forEach((row: { user_id: string | null; day_number?: number | null; is_completed?: boolean | null }) => {
          if (!row.user_id || row.is_completed !== true) return;
          const currentMax = completedDayMap.get(row.user_id) || 0;
          const candidate = typeof row.day_number === "number" ? row.day_number : 0;
          if (candidate > currentMax) {
            completedDayMap.set(row.user_id, candidate);
          }
        });
        const starterIds = [...new Set(
          [
            ...starterRows.map((row: { user_id: string | null }) => row.user_id),
            ...starterActionRows.map((row: { user_id: string | null }) => row.user_id),
            ...starterProfileChoiceRows.map((row: { user_id: string | null }) => row.user_id),
          ].filter((value): value is string => Boolean(value)),
        )];

        if (starterIds.length === 0) {
          if (!cancelled) setStarterBuddies([]);
          return;
        }

        const { data: starterProfiles, error: starterProfilesError } = await supabase
          .from("profile_stats")
          .select("user_id, display_name, username, profile_image_url")
          .in("user_id", starterIds);
        if (cancelled) return;

        if (starterProfilesError) {
          console.warn("[DEVOTIONAL] Starter profiles query failed:", starterProfilesError.message);
          setStarterBuddies(
            starterIds.map((starterId) => ({
              user_id: starterId,
              display_name: "Buddy",
              profile_image_url: null,
              completed_day_number: completedDayMap.get(starterId) || 0,
            })),
          );
          return;
        }

        const starterProfileMap = new Map(
          (starterProfiles || []).map((profile: any) => [profile.user_id, profile]),
        );
        setStarterBuddies(
          starterIds.map((starterId) => {
            const profile = starterProfileMap.get(starterId);
            return {
              user_id: starterId,
              display_name: profile?.display_name || profile?.username || "Buddy",
              profile_image_url: profile?.profile_image_url || null,
              completed_day_number: completedDayMap.get(starterId) || 0,
            };
          }),
        );
      } catch (error) {
        console.warn("[DEVOTIONAL] Could not load who has started this study:", error);
      }
    }

    async function loadDevotional() {
      try {
        const [devotionalRes, daysRes, progressRes] = await Promise.all([
          supabase.from("devotionals").select("*").eq("id", devotionalId).single(),
          supabase
            .from("devotional_days")
            .select("*")
            .eq("devotional_id", devotionalId)
            .order("day_number", { ascending: true }),
          userId
            ? supabase.from("devotional_progress").select("*").eq("user_id", userId).eq("devotional_id", devotionalId)
            : Promise.resolve({ data: [], error: null } as any),
        ]);
        if (cancelled) return;

        const devotionalData = devotionalRes.data;
        if (devotionalRes.error || !devotionalData) {
          console.error("Error loading devotional:", devotionalRes.error);
          // A failed read is not a missing study. With a copy on the phone,
          // keep showing it rather than throwing the reader out.
          if (cached) return;
          if (embedded) {
            onBack?.();
          } else {
            router.push("/plans");
          }
          return;
        }

        setDevotional(devotionalData);

        if (userId) {
          const signedIn = signedInUserRef.current;
          const meta: any = signedIn?.user_metadata || {};
          const username =
            meta.firstName ||
            meta.first_name ||
            (signedIn?.email ? signedIn.email.split("@")[0] : null) ||
            null;

          void trackNavigationActionOnce({
            userId,
            username,
            actionType: ACTION_TYPE.devotional_opened,
            actionLabel: devotionalData.title,
            dedupeKey: `devotional-viewed:${devotionalId}`,
          }).catch((error) => console.error("[NAV] Failed to track devotional detail view:", error));
        }

        void loadStarterBuddies(devotionalData.title);

        if (daysRes.error) {
          console.error("Error loading days:", daysRes.error);
          return;
        }

        const daysData: DevotionalDay[] = daysRes.data || [];
        // Same days as the phone already showed: leave them alone, so nothing
        // that hangs off `days` asks the database for the same thing twice.
        if (JSON.stringify(daysData) !== shownDaysJson) setDays(daysData);

        if (!userId) {
          writeStudyCache(userId, devotionalId, {
            devotional: devotionalData,
            days: daysData,
            progress: [],
            taskProgress: [],
            triviaDays: [],
            discussionDays: [],
          });
          return;
        }

        // Did any read of this reader's progress fail? Then the fresh answer
        // is only allowed to add ticks, never take one away.
        let partial = Boolean(progressRes.error);

        const progressMap = new Map<number, DayProgress>();
        (progressRes.data || []).forEach((p: any) => {
          progressMap.set(p.day_number, {
            day_number: p.day_number,
            is_completed: p.is_completed,
            reading_completed: p.reading_completed,
            reflection_text: p.reflection_text,
          });
        });

        const taskProgressMap = new Map<number, ChapterTaskProgress>();
        const triviaDaySet = new Set<number>();
        const discussionDaySet = new Set<number>();

        if (isChapterJourneyStudyTitle(devotionalData.title)) {
          const reflectionSlugs = daysData.map((day) => discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter));
          let eventReadFailed = false;
          const [actionsRes, reflectionsRes, eventDiscussedDays] = await Promise.all([
            supabase
              .from("master_actions")
              .select("action_type, action_label")
              .eq("user_id", userId)
              .in("action_type", [
                ACTION_TYPE.chapter_notes_reviewed,
                ACTION_TYPE.chapter_notes_viewed,
                ACTION_TYPE.trivia_chapter_completed,
                ACTION_TYPE.scrambled_chapter_completed,
              ]),
            reflectionSlugs.length > 0
              ? supabase
                  .from("article_comments")
                  .select("article_slug")
                  .eq("user_id", userId)
                  .eq("is_deleted", false)
                  .in("article_slug", reflectionSlugs)
              : Promise.resolve({ data: [], error: null } as any),
            // Community event days: replying in the day's group thread also counts.
            getDevotionalEventDayPostMap(supabase, devotionalId)
              .then((dayPosts) => getEventDiscussedDayNumbers(supabase, dayPosts, userId))
              .catch(() => {
                eventReadFailed = true;
                return new Set<number>();
              }),
          ]);
          if (cancelled) return;
          if (actionsRes.error || reflectionsRes.error || eventReadFailed) partial = true;

          const actions = actionsRes.data || [];
          const reflectionSet = new Set((reflectionsRes.data || []).map((row: any) => row.article_slug));

          daysData.forEach((day) => {
            const dayProgress = progressMap.get(day.day_number);
            const chapterLabel = `${day.bible_reading_book} ${day.bible_reading_chapter}`;
            const chapterLabelLower = chapterLabel.toLowerCase();
            const noteLabel = notesActionLabel(day.bible_reading_book, day.bible_reading_chapter);
            const hasNotes = actions.some((row: any) =>
              (row.action_type === ACTION_TYPE.chapter_notes_reviewed || row.action_type === ACTION_TYPE.chapter_notes_viewed) &&
              row.action_label === noteLabel
            );
            const hasTrivia = actions.some((row: any) =>
              row.action_type === ACTION_TYPE.trivia_chapter_completed &&
              String(row.action_label || "").toLowerCase().startsWith(chapterLabelLower)
            );
            const hasScrambled = actions.some((row: any) =>
              row.action_type === ACTION_TYPE.scrambled_chapter_completed &&
              String(row.action_label || "").toLowerCase().startsWith(chapterLabelLower)
            );
            const hasReflection =
              reflectionSet.has(discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter)) ||
              eventDiscussedDays.has(day.day_number);
            if (hasTrivia) triviaDaySet.add(day.day_number);
            if (hasReflection) discussionDaySet.add(day.day_number);
            const completed = isModernStudyPlanTitle(devotionalData.title)
              ? [
                  dayProgress?.is_completed === true,
                  dayProgress?.reading_completed === true,
                  hasTrivia,
                  hasReflection,
                ].filter(Boolean).length
              : [
                  dayProgress?.is_completed === true,
                  dayProgress?.reading_completed === true,
                  hasNotes,
                  hasTrivia,
                  hasScrambled,
                  hasReflection,
                ].filter(Boolean).length;

            taskProgressMap.set(day.day_number, {
              completed,
              total: getStudyPlanTaskTotal(devotionalData.title),
            });
          });
        }
        if (cancelled) return;

        // Put the fresh answer on screen. If the reader has already ticked
        // something since the study appeared (the state is no longer the
        // object this effect put there), or a read failed, only move forward.
        setProgress((prev) => {
          if (prev === baseline.progress && !partial) return progressMap;
          const merged = new Map(prev);
          progressMap.forEach((fresh, dayNumber) => {
            const current = merged.get(dayNumber);
            merged.set(dayNumber, {
              day_number: dayNumber,
              is_completed: current?.is_completed === true || fresh.is_completed === true,
              reading_completed: current?.reading_completed === true || fresh.reading_completed === true,
              reflection_text: current?.reflection_text ?? fresh.reflection_text,
            });
          });
          return merged;
        });
        setChapterTaskProgress((prev) => {
          if (prev === baseline.taskProgress && !partial) return taskProgressMap;
          const merged = new Map(prev);
          taskProgressMap.forEach((fresh, dayNumber) => {
            const current = merged.get(dayNumber);
            merged.set(dayNumber, {
              completed: Math.max(current?.completed ?? 0, fresh.completed),
              total: fresh.total,
            });
          });
          return merged;
        });
        setCompletedTriviaDayNumbers((prev) =>
          prev === baseline.triviaDays && !partial ? triviaDaySet : new Set([...prev, ...triviaDaySet]),
        );
        setCompletedDiscussionDayNumbers((prev) =>
          prev === baseline.discussionDays && !partial ? discussionDaySet : new Set([...prev, ...discussionDaySet]),
        );

        // Only a complete answer is worth remembering.
        if (!partial) {
          writeStudyCache(userId, devotionalId, {
            devotional: devotionalData,
            days: daysData,
            progress: Array.from(progressMap.values()),
            taskProgress: Array.from(taskProgressMap.entries()),
            triviaDays: Array.from(triviaDaySet),
            discussionDays: Array.from(discussionDaySet),
          });
        }
      } catch (err) {
        console.error("Error loading devotional:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadDevotional();

    return () => {
      cancelled = true;
    };
    // onBack is a fresh closure each render; the study and the reader are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devotionalId, userId, authResolved, router]);

  // How busy each day's thread is (Louis, 2026-10-17). Comments hang off the
  // day's chapter, and the count is everything live on it - top-level and
  // replies together, which is what the number means to a reader. Counted in
  // the database (article_comment_counts, live since 2026-10-17): the
  // alternative is downloading every row on 31 chapters to call length on it.
  useEffect(() => {
    if (days.length === 0) return;
    let cancelled = false;
    const slugs = Array.from(
      new Set(days.map((day) => discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter))),
    );
    void (async () => {
      try {
        const { data } = await supabase.rpc("article_comment_counts", { p_slugs: slugs });
        if (cancelled || !data || typeof data !== "object") return;
        const counts = new Map<string, number>();
        for (const [slug, total] of Object.entries(data as Record<string, number>)) {
          counts.set(slug, Number(total) || 0);
        }
        setCommentCounts(counts);
      } catch {
        // A failed count just leaves the badges off.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [days]);

  useEffect(() => {
    let cancelled = false;
    void getDevotionalEventDayPostMap(supabase, devotionalId)
      .then((dayPosts) => {
        if (!cancelled) setEventDayPosts(dayPosts);
      })
      .catch(() => {
        if (!cancelled) setEventDayPosts(new Map());
      });
    return () => {
      cancelled = true;
    };
  }, [devotionalId]);

  useEffect(() => {
    function handleBibleReaderHeight(event: MessageEvent) {
      const payload = event.data;
      if (!payload || payload.type !== "bb-dashboard-bible-reader-height") return;

      const activeDay = days.find((day) => day.day_number === expandedDayNumber);
      if (!activeDay) return;

      const payloadBook = String(payload.book || "").trim().toLowerCase();
      const activeBook = String(activeDay.bible_reading_book || "").trim().toLowerCase();
      const payloadChapter = Number(payload.chapter);
      if (payloadBook !== activeBook || payloadChapter !== Number(activeDay.bible_reading_chapter)) return;

      const nextHeight = Number(payload.height);
      if (Number.isFinite(nextHeight) && nextHeight > 0) {
        setReaderFrameHeight(Math.min(1100, Math.max(720, Math.ceil(nextHeight))));
      }
    }

    window.addEventListener("message", handleBibleReaderHeight);
    return () => window.removeEventListener("message", handleBibleReaderHeight);
  }, [days, expandedDayNumber]);

  useEffect(() => {
    if (!userId || days.length === 0) {
      setCompletedReaderChapterKeys(new Set());
      return;
    }

    let active = true;

    async function loadCompletedReaderChapters() {
      const uniqueBooks = Array.from(new Set(days.map((day) => day.bible_reading_book).filter(Boolean)));
      const completedByBook = await getCompletedChaptersByBooks(userId!, uniqueBooks);
      if (!active) return;

      const nextKeys = new Set<string>();
      Object.entries(completedByBook).forEach(([bookName, chapters]) => {
        chapters.forEach((chapterNumber) => {
          nextKeys.add(completedReaderChapterKey(bookName, chapterNumber));
        });
      });
      setCompletedReaderChapterKeys(nextKeys);
    }

    // getCompletedChaptersByBooks throws on a failed read now. These keys only
    // tick the chapters already read beside each day; every day still opens.
    // Caught on purpose rather than failing a whole study.
    void loadCompletedReaderChapters().catch((err: unknown) => {
      console.warn("[DEVOTIONAL] Could not load which chapters are already read:", err);
    });

    return () => {
      active = false;
    };
  }, [days, userId]);

  // Calculate current day and progress
  const getCurrentDay = () => {
    if (isChapterJourneyStudyTitle(devotional?.title)) {
      for (let i = 1; i <= (devotional?.total_days || 31); i++) {
        const chapterProgress = chapterTaskProgress.get(i);
        if (!chapterProgress || chapterProgress.completed < chapterProgress.total) {
          return i;
        }
      }

      return devotional?.total_days || 31;
    }

    if (!userId || progress.size === 0) {
      return 1; // Start with day 1
    }

    // Find the first incomplete day
    for (let i = 1; i <= (devotional?.total_days || 21); i++) {
      const dayProgress = progress.get(i);
      if (!dayProgress || !dayProgress.is_completed) {
        return i;
      }
    }

    // All days completed
    return devotional?.total_days || 21;
  };

  const currentDay = getCurrentDay();
  const isChapterJourneyStudy = isChapterJourneyStudyTitle(devotional?.title);
  const completedDays = isChapterJourneyStudy
    ? Array.from(chapterTaskProgress.values()).filter((p) => p.completed >= p.total).length
    : Array.from(progress.values()).filter((p) => p.is_completed).length;

  /**
   * HOW MUCH OF THE STUDY IS DONE, COUNTED IN TASKS (Louis, 2026-10-25).
   *
   * "I don't like that she can skip the trivia and the discussion. She
   * should be able to, but not get forced. But if they only do half of the
   * events then they should only get 50% of the devotional done. You can
   * finish it but you didn't do everything and it should show that."
   *
   * So nothing is compulsory - isDayUnlocked no longer gates on the extras -
   * and the bar tells the truth instead. The percentage is now every task
   * ticked over every task there is, so reading all 31 days and playing no
   * trivia reads as half a study rather than a whole one, and the two
   * numbers answer different questions: how far through you are, and how
   * much of it you actually did.
   *
   * Only the modern study plans, which are the ones with optional extras.
   * The day counter beside it becomes days you have BEEN INTO, because
   * "8/31" for somebody who has read 24 days is the misleading half of the
   * old pair.
   */
  const modernTaskTotal = getStudyPlanTaskTotal(devotional?.title);
  const tasksDone = isModernStudyPlanTitle(devotional?.title)
    ? Array.from(chapterTaskProgress.values()).reduce((sum, p) => sum + p.completed, 0)
    : 0;
  const daysTouched = isModernStudyPlanTitle(devotional?.title)
    ? Array.from(chapterTaskProgress.values()).filter((p) => p.completed > 0).length
    : 0;

  const progressPercent = devotional
    ? isModernStudyPlanTitle(devotional.title)
      ? (tasksDone / Math.max(devotional.total_days * modernTaskTotal, 1)) * 100
      : isChapterJourneyStudy
        ? (completedDays / Math.max(devotional.total_days, 1)) * 100
        : (completedDays / devotional.total_days) * 100
    : 0;
  const previewDescription = devotional
    ? getPreviewDescription(devotional.title, devotional.description)
    : "";
  const scriptureRange = getStudyScriptureRange(devotional?.title, t);
  const orderedDays = [...days].sort((a, b) => a.day_number - b.day_number);
  const currentDayData = orderedDays.find((day) => day.day_number === currentDay) || orderedDays[0] || null;
  const totalUnits = Math.max(devotional?.total_days || orderedDays.length || 1, 1);
  const remainingUnits = Math.max(totalUnits - completedDays, 0);
  const isWisdomOfProverbs = isWisdomOfProverbsTitle(devotional?.title);
  const isModernStudyPlan = isModernStudyPlanTitle(devotional?.title);
  // Core Bible study is free — nobody is a restricted "free plan user" any more.
  const isFreePlanUser = !CORE_STUDY_IS_FREE && profileStats?.is_paid !== true && userEmail !== "moorelouis3@gmail.com";
  const freeDevotionalCompletionStorageKey =
    userId && devotionalId ? `bb:free-devotional-day-completed:${userId}:${devotionalId}` : null;

  const getLastFreeDevotionalCompletion = () => {
    if (!freeDevotionalCompletionStorageKey || typeof window === "undefined") return null;
    const rawValue = window.localStorage.getItem(freeDevotionalCompletionStorageKey);
    const timestamp = Number(rawValue);
    return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
  };

  const markFreeWisdomDayCompletedForGate = (dayNumber: number) => {
    if (!isModernStudyPlan || !isFreePlanUser || !freeDevotionalCompletionStorageKey || typeof window === "undefined") {
      return;
    }

    const markedKey = `${freeDevotionalCompletionStorageKey}:day:${dayNumber}`;
    if (freeWisdomGateMarkedRef.current.has(dayNumber) || window.localStorage.getItem(markedKey) === "true") {
      return;
    }

    freeWisdomGateMarkedRef.current.add(dayNumber);
    window.localStorage.setItem(freeDevotionalCompletionStorageKey, String(Date.now()));
    window.localStorage.setItem(markedKey, "true");
  };

  const shouldBlockFreeWisdomDay = (dayNumber: number) => {
    // Study as much as you want, whenever you want. No 24-hour drip.
    if (CORE_STUDY_IS_FREE) return false;
    if (!isModernStudyPlan || !isFreePlanUser || dayNumber <= 1) return false;

    const currentProgress = chapterTaskProgress.get(dayNumber);
    if (currentProgress && currentProgress.completed > 0) return false;

    const previousProgress = chapterTaskProgress.get(dayNumber - 1);
    if (!previousProgress || previousProgress.completed < previousProgress.total) return false;

    const lastCompletion = getLastFreeDevotionalCompletion();
    return lastCompletion !== null && Date.now() - lastCompletion < FREE_DEVOTIONAL_DAY_WINDOW_MS;
  };

  const openFreeWisdomDayGate = () => {
    const lastCompletion = getLastFreeDevotionalCompletion();
    const remainingMs =
      lastCompletion === null ? FREE_DEVOTIONAL_DAY_WINDOW_MS : FREE_DEVOTIONAL_DAY_WINDOW_MS - (Date.now() - lastCompletion);

    setFreeDevotionalGate({
      countdown: formatFreeDevotionalCountdown(remainingMs, t),
      planTitle: devotional?.title || t("library.study.thisPlan"),
    });
  };

  const scrollDevotionalElementIntoView = (elementId: string) => {
    if (typeof window === "undefined") return;

    window.requestAnimationFrame(() => {
      document.getElementById(elementId)?.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
    });
  };

  useEffect(() => {
    if (!expandedDayStorageKey || loading || days.length === 0 || typeof window === "undefined") return;
    if (hydratedExpandedDayKeyRef.current === expandedDayStorageKey) return;
    hydratedExpandedDayKeyRef.current = expandedDayStorageKey;

    const storedValue = window.localStorage.getItem(expandedDayStorageKey);
    if (!storedValue) return;

    const parsedValue = Number.parseInt(storedValue, 10);
    if (Number.isNaN(parsedValue)) return;

    const matchingDay = days.find((day) => day.day_number === parsedValue);
    if (matchingDay && isDayUnlocked(matchingDay.day_number)) {
      setExpandedDayNumber(parsedValue);
      setExpandedWisdomTask(null);
    }
  }, [expandedDayStorageKey, loading, days.length, userId]);

  useEffect(() => {
    if (!expandedDayStorageKey || typeof window === "undefined") return;

    if (expandedDayNumber === null) {
      window.localStorage.removeItem(expandedDayStorageKey);
      return;
    }

    window.localStorage.setItem(expandedDayStorageKey, String(expandedDayNumber));
  }, [expandedDayNumber, expandedDayStorageKey]);

  /**
   * Which days a reader may open.
   *
   * REWRITTEN 2026-10-25, from Rachel's message: "on the Proverbs study day 9
   * is locked and day 11 and 15 are greyed out. I can back into some of the
   * days that are done but not all of them."
   *
   * She was right, and her own data says why. She has all 24 days she has
   * reached marked completed in devotional_progress - and on a study like
   * Proverbs this used to ask something else entirely: whether the day BEFORE
   * had all FOUR of its tasks ticked (day completed, reading completed,
   * trivia played, a reflection posted). Trivia and a comment are extras.
   * Finishing the devotional and not playing the trivia left her locked out
   * of a day she had already finished, with no way back into it.
   *
   * Two rules now, and the first is the one that was missing:
   *
   *   1. A day you have already been into never closes again. Anything at all
   *      recorded against it - completed, read, one task - keeps it open, for
   *      ever. There is no version of this app where re-reading day 11 should
   *      be forbidden.
   *   2. Going FORWARD only asks that the day before was read, not that its
   *      extras were ticked. Reading the thing is the study; the rest is on
   *      top of it.
   *
   * Nothing that is open today closes under this - both rules only ever add.
   */
  const isDayUnlocked = (dayNumber: number) => {
    if (userEmail === "moorelouis3@gmail.com") return true;
    if (dayNumber === 1) return true;

    // 1. Already been in it.
    const own = progress.get(dayNumber);
    if (own?.is_completed === true || own?.reading_completed === true) return true;
    if ((chapterTaskProgress.get(dayNumber)?.completed ?? 0) > 0) return true;

    // 2. The day before was read.
    const prevDayProgress = progress.get(dayNumber - 1);
    if (prevDayProgress?.is_completed === true || prevDayProgress?.reading_completed === true) {
      return true;
    }

    if (isChapterJourneyStudy) {
      // Kept as a fallback for the journeys whose tasks can be finished
      // without a devotional_progress row. `Boolean(prev) &&` is deliberate:
      // this used to read `prev?.completed === prev?.total`, which compared
      // undefined with undefined and returned TRUE for a day with no
      // progress at all.
      const prevChapterProgress = chapterTaskProgress.get(dayNumber - 1);
      return Boolean(prevChapterProgress) && prevChapterProgress!.completed >= prevChapterProgress!.total;
    }

    return false;
  };

  const updateWisdomTaskProgress = (
    dayNumber: number,
    overrides: Partial<Record<WisdomTaskKey, boolean>> = {},
  ) => {
    if (!isModernStudyPlanTitle(devotional?.title)) return;

    setChapterTaskProgress((prevTaskProgress) => {
      const dayProgress = progress.get(dayNumber);
      const overviewDone = overrides.overview ?? dayProgress?.is_completed === true;
      const readingDone = overrides.reading ?? dayProgress?.reading_completed === true;
      const triviaDone = overrides.trivia ?? completedTriviaDayNumbers.has(dayNumber);
      const discussionDone = overrides.discussion ?? completedDiscussionDayNumbers.has(dayNumber);
      const completed = [overviewDone, readingDone, triviaDone, discussionDone].filter(Boolean).length;
      const previous = prevTaskProgress.get(dayNumber);
      if (completed >= WISDOM_TASK_TOTAL && (previous?.completed ?? 0) < WISDOM_TASK_TOTAL) {
        markFreeWisdomDayCompletedForGate(dayNumber);
      }
      const next = new Map(prevTaskProgress);
      next.set(dayNumber, { completed, total: WISDOM_TASK_TOTAL });
      return next;
    });
  };

  // Make this devotional the reader's plan: the dashboard opens on it from
  // the first unfinished day. Same fields the dashboard's own picker writes.
  const isCurrentReadingPlan = Boolean(currentPlan && currentPlan.mode === "devotional" && currentPlan.devotionalId === devotionalId);
  const makeThisMyReadingPlan = async () => {
    if (!userId || !devotional || settingReadingPlan) return;
    setSettingReadingPlan(true);
    try {
      let nextDay = 1;
      for (let dayNumber = 1; dayNumber <= Math.max(1, devotional.total_days); dayNumber += 1) {
        if (!progress.get(dayNumber)?.is_completed) { nextDay = dayNumber; break; }
        nextDay = Math.min(dayNumber + 1, Math.max(1, devotional.total_days));
      }
      const { error } = await supabase
        .from("profile_stats")
        .upsert(
          {
            user_id: userId,
            free_devotional_id: devotionalId,
            louis_primary_devotional_id: devotionalId,
            louis_primary_devotional_day: nextDay,
            preferred_study_mode: "devotional",
          },
          { onConflict: "user_id" },
        );
      if (error) throw error;
      setCurrentPlan({ mode: "devotional", devotionalId });
      router.push("/dashboard");
    } catch (error) {
      console.error("[BIBLE_STUDY] Could not set reading plan:", error);
      setSettingReadingPlan(false);
    }
  };

  const setChapterOnStudyDashboard = async (day: DevotionalDay) => {
    if (!userId || !devotional || !day.bible_reading_book || !day.bible_reading_chapter) return;

    const chapterLabel = `${day.bible_reading_book} ${day.bible_reading_chapter}`;
    const journeyKey = `${devotionalId}:${day.day_number}`;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        `bb:study-dashboard-handoff:${userId}`,
        JSON.stringify({ journeyKey, chapterLabel, createdAt: Date.now() }),
      );
    }

    // Only points the dashboard at this day; it must never touch
    // devotional_progress. Clicking into a day you already finished used to
    // upsert is_completed/reading_completed back to false here, wiping out
    // real progress and re-locking later days (Rachel Moore, day 9/11/15)
    // and making the dashboard checklist show Task 1 again forever
    // (sabmarnew03 Newkirk, day 15). The day page itself writes
    // devotional_progress correctly when a task is actually completed.
    const { error: profileError } = await supabase
      .from("profile_stats")
      .upsert(
        {
          user_id: userId,
          free_devotional_id: devotionalId,
          louis_primary_devotional_id: devotionalId,
          louis_primary_devotional_day: day.day_number,
        },
        { onConflict: "user_id" },
      );

    if (profileError) {
      console.error("[BIBLE_STUDY] Could not set dashboard chapter:", profileError);
      return;
    }

    router.push("/dashboard");
  };

  const isFreeStudyFinished = async (studyId: string) => {
    if (!userId) return false;

    const { data: studyRow, error: studyError } = await supabase
      .from("devotionals")
      .select("total_days")
      .eq("id", studyId)
      .maybeSingle();

    if (studyError) {
      console.error("[FREE_STUDY] Could not load selected free study:", studyError);
      return false;
    }

    const totalDays = Math.max(1, Number(studyRow?.total_days || 1));
    const { data: progressRows, error: progressError } = await supabase
      .from("devotional_progress")
      .select("day_number, is_completed")
      .eq("user_id", userId)
      .eq("devotional_id", studyId);

    if (progressError) {
      console.error("[FREE_STUDY] Could not load selected free study progress:", progressError);
      return false;
    }

    const completedDays = new Set(
      (progressRows || [])
        .filter((row: { is_completed: boolean | null }) => row.is_completed === true)
        .map((row: { day_number: number }) => row.day_number),
    );

    for (let dayNumber = 1; dayNumber <= totalDays; dayNumber += 1) {
      if (!completedDays.has(dayNumber)) return false;
    }

    return true;
  };

  const handleDayClick = async (day: DevotionalDay) => {
    if (!isDayUnlocked(day.day_number)) {
      return;
    }

    // Bookkeeping, not a gate. This used to be awaited, which put a round
    // trip to Supabase in front of the day opening - on a slow connection the
    // tap did nothing at all for several seconds, and a failed getUser() threw
    // before the day was ever reached.
    if (userId && devotional) {
      void (async () => {
        const { data: authData } = await supabase.auth.getUser();
        const meta: any = authData.user?.user_metadata || {};
        const username =
          meta.firstName ||
          meta.first_name ||
          (authData.user?.email ? authData.user.email.split("@")[0] : null) ||
          null;

        await trackNavigationActionOnce({
          userId,
          username,
          actionType: ACTION_TYPE.devotional_day_opened,
          actionLabel: `${devotional.title} - Day ${day.day_number}`,
          dedupeKey: `devotional-day-opened:${devotionalId}:${day.day_number}`,
        });
      })().catch((error) => console.error("[NAV] Failed to track devotional day click:", error));
    }

    // Every plan is open to everyone. Skips the claim-one-plan / upgrade-wall
    // branch entirely and falls through to opening the day.
    const isFreeUser = !CORE_STUDY_IS_FREE && profileStats?.is_paid !== true && userEmail !== "moorelouis3@gmail.com";
    const shouldSetStudyDashboard = isChapterJourneyStudyTitle(devotional?.title);
    const openDay = async () => {
      if (
        embedded &&
        devotional &&
        shouldSetStudyDashboard &&
        day.bible_reading_book &&
        day.bible_reading_chapter &&
        onChapterSelect
      ) {
        onChapterSelect({
          devotionalId,
          devotionalTitle: devotional.title,
          dayNumber: day.day_number,
          book: day.bible_reading_book,
          chapter: day.bible_reading_chapter,
        });
        return;
      }

      if (
        !embedded &&
        userId &&
        devotional &&
        shouldSetStudyDashboard &&
        day.bible_reading_book &&
        day.bible_reading_chapter
      ) {
        await setChapterOnStudyDashboard(day);
        return;
      }

      setSelectedDay(day);
    };

    // Free user logic — wait until freeDevotionalId is loaded
    if (isFreeUser && freeDevotionalId !== undefined) {
      if (freeDevotionalId === devotionalId) {
        // This IS their free devotional — open freely
        setShowCreditBlocked(false);
        await openDay();
      } else if (freeDevotionalId === null) {
        // No free devotional chosen yet — ask them
        setPendingDayClick(day);
        setShowChooseFreeModal(true);
      } else {
        // They already chose a different devotional — upgrade wall
        const finishedFreeStudy = await isFreeStudyFinished(freeDevotionalId);
        if (finishedFreeStudy) {
          setPendingDayClick(day);
          setShowChooseFreeModal(true);
        } else {
          setShowUpgradeModal(true);
        }
      }
      return;
    }

    const dayProgress = progress.get(day.day_number);
    const dayTaskProgress = chapterTaskProgress.get(day.day_number);
    const isCompleted = shouldSetStudyDashboard
      ? dayTaskProgress?.completed === dayTaskProgress?.total
      : dayProgress?.is_completed === true;

    if (isCompleted) {
      setShowCreditBlocked(false);
      await openDay();
      return;
    }

    // Someone arriving from a blog post or shared link has no session yet.
    // Create a guest account at the moment they actually start studying, so
    // their progress is saved and they can claim it later by signing up.
    let activeUserId = userId;
    if (!activeUserId) {
      const guest = await ensureGuestSession({ source: "devotional_deep_link" });
      // Opening a devotional day is a decision to study, so it counts.
      if (guest.ok && guest.userId) recordNewUser(guest.userId, "devotional_deep_link");
      if (guest.ok) {
        activeUserId = guest.userId;
        setUserId(guest.userId);
      }
    }

    // Without a session there is nothing to record, but reading must still work.
    if (!activeUserId) {
      setShowCreditBlocked(false);
      await openDay();
      return;
    }

    // Same again: nothing reads what this returns, and setShowCreditBlocked
    // below runs either way - so awaiting it only ever delayed the day behind
    // a POST, and threw the day away entirely if the POST failed.
    void consumeCreditAction(ACTION_TYPE.devotional_day_viewed, { userId: activeUserId }).catch((error) =>
      console.error("[CREDIT] Could not record devotional day view:", error),
    );
    setShowCreditBlocked(false);
    await openDay();
  };

  useEffect(() => {
    if (!devotional || days.length === 0) return;

    const urlDay = Number.parseInt(searchParams.get("day") || "", 10);
    const fromLouis = searchParams.get("from");
    const shouldHandleLouisDay =
      fromLouis === "louis-daily" ||
      fromLouis === "louis-recommendation" ||
      fromLouis === "louis-daily-task" ||
      fromLouis === "louis-daily-task-reflection";

    // The prop wins over the URL: embedded, the URL has already been stripped
    // by the time this runs. `from=louis-*` stays required for the URL route,
    // so an existing link keeps behaving exactly as it did; the prop does not
    // need it, because isDayUnlocked below is the real gate either way. A
    // hand-typed &day=20 opens nothing the reader has not earned.
    const requestedDay = initialDayNumber || (shouldHandleLouisDay ? urlDay : 0);

    if (!requestedDay || Number.isNaN(requestedDay)) {
      return;
    }

    const requestKey = `${devotionalId}:${requestedDay}`;
    if (handledLouisDayRef.current === requestKey) {
      return;
    }

    const day = days.find((entry) => entry.day_number === requestedDay);
    if (!day) {
      handledLouisDayRef.current = requestKey;
      onInitialDayHandled?.();
      // Embedded there is nowhere to send them: this IS the Devotionals tab,
      // and /plans/<id> redirects straight back here. Showing the day list is
      // the right answer for a day that does not exist.
      if (!embedded) router.replace(`/plans/${devotionalId}`);
      return;
    }

    handledLouisDayRef.current = requestKey;

    void (async () => {
      if (initialDayNumber) {
        // Do exactly what tapping that day in the list does - open it in
        // place and scroll to it - rather than handleDayClick's legacy modal.
        // A reader who arrives on a link and a reader who taps the row should
        // be looking at the same thing; the modal is a second, older way of
        // reading a day that nothing else in the app can reach any more.
        if (!isDayUnlocked(day.day_number)) return;
        if (shouldBlockFreeWisdomDay(day.day_number)) {
          openFreeWisdomDayGate();
          return;
        }
        setExpandedWisdomTask(null);
        setExpandedDayNumber(day.day_number);
        // Scrolled by the effect below, once the row actually exists.
        pendingScrollDayRef.current = day.day_number;
        onInitialDayHandled?.();
        return;
      }
      await handleDayClick(day);
      onInitialDayHandled?.();
      // NEVER navigate while embedded. This replace was tidying the deep-link
      // params out of the URL, but inside the dashboard /plans/<id> is a real
      // navigation out of the tab - it opened the day and then immediately
      // threw it away, which is exactly what made deep-linking a day look
      // impossible. The dashboard has already cleaned its own URL by now.
      if (embedded) return;
      if (!isChapterJourneyStudyTitle(devotional.title)) {
        router.replace(`/plans/${devotionalId}`);
      }
    })();
  }, [days, devotional, devotionalId, embedded, initialDayNumber, router, searchParams]);

  /**
   * Scroll to the day a link opened, once there is something to scroll to.
   *
   * Arriving is not the same as tapping. A tap happens on a settled page, so
   * the one-frame scroll the row uses is enough. On arrival the study is
   * still loading inside a dashboard that is itself still mounting, and every
   * fixed delay I tried fired into an empty page - the reader landed at the
   * top of the study wondering what the link had done. So: wait for the row
   * to exist, then scroll, and scroll once more a beat later for whatever
   * finished loading above it in the meantime.
   */
  useEffect(() => {
    const target = pendingScrollDayRef.current;
    if (target === null || expandedDayNumber !== target || typeof window === "undefined") return;

    let attempts = 0;
    let cancelled = false;
    const scrollToRow = () => {
      if (cancelled) return;
      const row = document.getElementById(`devotional-day-${target}`);
      if (!row) {
        // ~6s of patience, which a cold load needs and a warm one never uses.
        if (attempts++ < 40) window.setTimeout(scrollToRow, 150);
        else pendingScrollDayRef.current = null;
        return;
      }
      pendingScrollDayRef.current = null;
      row.scrollIntoView({ block: "start", behavior: "auto" });
      window.setTimeout(() => {
        if (!cancelled) {
          document.getElementById(`devotional-day-${target}`)?.scrollIntoView({ block: "start", behavior: "auto" });
        }
      }, 500);
    };
    scrollToRow();

    return () => {
      cancelled = true;
    };
  }, [expandedDayNumber]);

  useEffect(() => {
    if (!selectedDay || !featureToursLoaded) return;
    if (featureTours.devotional_day === true) return;
    void markFeatureTourSeen("devotional_day");
  }, [selectedDay, devotional, featureTours.devotional_day, featureToursLoaded]);

  const handleConfirmFreeChoice = async () => {
    if (!userId) return;
    // Save the free devotional choice to profile_stats
    await supabase
      .from("profile_stats")
      .upsert(
        { user_id: userId, free_devotional_id: devotionalId },
        { onConflict: "user_id" }
      );
    setFreeDevotionalId(devotionalId);
    setShowChooseFreeModal(false);
    if (pendingDayClick) {
      setShowCreditBlocked(false);
      if (isChapterJourneyStudyTitle(devotional?.title) && !embedded) {
        await setChapterOnStudyDashboard(pendingDayClick);
      } else {
        setSelectedDay(pendingDayClick);
      }
      setPendingDayClick(null);
    }
  };

  const handleBibleReadingClick = (book: string, chapter: number) => {
    if (userId && devotional && selectedDay) {
      void supabase.auth.getUser().then(({ data }) => {
        const meta: any = data.user?.user_metadata || {};
        const username =
          meta.firstName ||
          meta.first_name ||
          (data.user?.email ? data.user.email.split("@")[0] : null) ||
          null;

        void trackNavigationActionOnce({
          userId,
          username,
          actionType: ACTION_TYPE.devotional_bible_reading_opened,
          actionLabel: `${devotional.title} - Day ${selectedDay.day_number} - ${book} ${chapter}`,
          dedupeKey: `devotional-reading:${devotionalId}:${selectedDay.day_number}:${book.toLowerCase()}:${chapter}`,
        }).catch((error) => console.error("[NAV] Failed to track devotional Bible reading click:", error));
      });
    }

    setSelectedBibleReading({ book, chapter });
  };

  const handleDayComplete = async (dayNumber: number, reflectionText: string, readingCompleted: boolean) => {
    if (!userId) return;

    // ENFORCE: Bible reading must be completed before day can be marked complete
    if (!readingCompleted) {
      setShowReadingRequiredModal(true);
      return; // Do not proceed with completion
    }

    try {

      // Check if day was already completed in database to prevent duplicate logging
      const { data: existingProgressData } = await supabase
        .from("devotional_progress")
        .select("is_completed")
        .eq("user_id", userId)
        .eq("devotional_id", devotionalId)
        .eq("day_number", dayNumber)
        .maybeSingle();

      // Two days back to back, then a 7-minute wait (lib/studyDayPace.ts).
      if (existingProgressData?.is_completed !== true && !(await studyDayMayComplete(supabase, userId))) return;

      // Only one tap, tab or phone can be the first completion (lib/devotionalDayClaim.ts).
      const { firstTime } = existingProgressData?.is_completed === true
        ? { firstTime: false }
        : await claimDevotionalDayCompletion(supabase, { userId, devotionalId, dayNumber });
      const wasAlreadyCompleted = !firstTime;

      // Save everything in one transaction: reflection, reading status, and completion
      const { error } = await supabase
        .from("devotional_progress")
        .upsert(
          {
            user_id: userId,
            devotional_id: devotionalId,
            day_number: dayNumber,
            is_completed: true,
            reading_completed: readingCompleted,
            reflection_text: reflectionText || null,
            completed_at: new Date().toISOString(),
          },
          {
            onConflict: "user_id,devotional_id,day_number",
          }
        );

      if (error) {
        console.error("Error completing day:", error);
        alert(t("library.alert.dayFailed"));
        return;
      }

      // Update local state with all values
      setProgress((prev) => {
        const next = new Map(prev);
        next.set(dayNumber, { 
          day_number: dayNumber, 
          is_completed: true, 
          reading_completed: readingCompleted,
          reflection_text: reflectionText || null,
        });
        return next;
      });

      if (isChapterJourneyStudyTitle(devotional?.title)) {
        setChapterTaskProgress((prev) => {
          const next = new Map(prev);
          const taskTotal = getStudyPlanTaskTotal(devotional?.title);
          next.set(dayNumber, {
            completed: taskTotal,
            total: taskTotal,
          });
          return next;
        });
      }

      // Close day modal
      setSelectedDay(null);

      // New completions only: celebrate it, and log it to the feed. Re-opening
      // a day that was already finished does neither.
      if (!wasAlreadyCompleted && devotional) {
        setCelebrationDay(dayNumber);

        void supabase.rpc("log_feed_activity", {
          p_activity_type: "devotional_day_completed",
          p_activity_data: {
            devotional_id: devotionalId,
            title: devotional.title,
            day_number: dayNumber,
            total_days: devotional.total_days,
          },
          p_is_public: true,
        });
      }

      // ACTION TRACKING: Only log if this is a NEW completion (not already completed)
      // Do this asynchronously after UI updates (fire-and-forget)
      // This matches the pattern used in chapter completion
      if (!wasAlreadyCompleted) {
        (async () => {
          try {
            console.log(`[DEVOTIONAL_DAY_COMPLETE] Starting tracking for day ${dayNumber}, devotional ${devotionalId}, user ${userId}`);
            
            // Get username for master_actions
            const { data: { user: authUser } } = await supabase.auth.getUser();
            let actionUsername = "User";
            
            if (authUser) {
              const meta: any = authUser.user_metadata || {};
              actionUsername =
                meta.firstName ||
                meta.first_name ||
                (authUser.email ? authUser.email.split("@")[0] : null) ||
                "User";
            }

            // Format action_label: "Devotional Title - Day X"
            const actionLabel = devotional ? `${devotional.title} - Day ${dayNumber}` : `Day ${dayNumber}`;

            // STEP 1: Insert into master_actions
            console.log("[MASTER_ACTIONS] inserting:", { 
              action_type: ACTION_TYPE.devotional_day_completed, 
              action_label: actionLabel,
              user_id: userId,
              username: actionUsername 
            });
            
            const { error: actionError, data: actionData } = await supabase
              .from("master_actions")
              .insert({
                user_id: userId,
                username: actionUsername ?? null,
                action_type: ACTION_TYPE.devotional_day_completed,
                action_label: actionLabel,
              })
              .select();

            if (actionError) {
              console.error("[MASTER_ACTIONS] Error logging devotional_day_completed action:", actionError);
              console.error("[MASTER_ACTIONS] Full error details:", JSON.stringify(actionError, null, 2));
            } else {
              console.log("[MASTER_ACTIONS] Successfully inserted devotional_day_completed action:", actionData);
              triggerPoints(TASK_XP.intro);
            }

            // STEP 2: UPDATE profile_stats: Count from devotional_progress table
            let statsUsername = actionUsername;
            if (!statsUsername && userId) {
              const { data: { user } } = await supabase.auth.getUser();
              if (user) {
                const meta: any = user.user_metadata || {};
                statsUsername =
                  meta.firstName ||
                  meta.first_name ||
                  (user.email ? user.email.split("@")[0] : null) ||
                  "User";
              }
            }

            // Count all completed devotional days for this user
            console.log("[PROFILE_STATS] Counting completed devotional days for user:", userId);
            const { count, error: countError } = await supabase
              .from("devotional_progress")
              .select("*", { count: "exact", head: true })
              .eq("user_id", userId)
              .eq("is_completed", true);

            if (countError) {
              console.error("[PROFILE_STATS] Error counting devotional days:", countError);
              console.error("[PROFILE_STATS] Full error details:", JSON.stringify(countError, null, 2));
            } else {
              console.log("[PROFILE_STATS] Found", count, "completed devotional days");

              // Fetch other counts from profile_stats
              // Note: If column doesn't exist, this select will still work (returns null for missing column)
              const { data: currentStats, error: fetchStatsError } = await supabase
                .from("profile_stats")
                .select("username, chapters_completed_count, notes_created_count, people_learned_count, places_discovered_count, keywords_mastered_count, devotional_days_completed_count")
                .eq("user_id", userId)
                .maybeSingle();

              if (fetchStatsError) {
                console.error("[PROFILE_STATS] Error fetching current stats:", fetchStatsError);
                console.error("[PROFILE_STATS] Full error details:", JSON.stringify(fetchStatsError, null, 2));
                
                // If column doesn't exist, the select might fail - but we'll try the upsert anyway
                if (fetchStatsError.message?.includes("devotional_days_completed_count") || 
                    fetchStatsError.code === "42703") {
                  console.error("[PROFILE_STATS] ⚠️ CRITICAL: Column 'devotional_days_completed_count' does not exist!");
                  console.error("[PROFILE_STATS] ⚠️ Please run ADD_DEVOTIONAL_DAYS_COMPLETED_COLUMN.sql in Supabase SQL Editor");
                }
                return; // Don't proceed with update if fetch failed
              }

              console.log("[PROFILE_STATS] Current stats:", currentStats);

              const finalUsername = currentStats?.username || statsUsername || "User";
              
              // Calculate total_actions as sum of all counts including devotional_days_completed_count
              const totalActions = 
                (currentStats?.chapters_completed_count || 0) +
                (currentStats?.notes_created_count || 0) +
                (currentStats?.people_learned_count || 0) +
                (currentStats?.places_discovered_count || 0) +
                (currentStats?.keywords_mastered_count || 0) +
                (count || 0); // devotional_days_completed_count

              console.log("[PROFILE_STATS] Updating profile_stats with:", {
                user_id: userId,
                devotional_days_completed_count: count || 0,
                total_actions: totalActions,
                username: finalUsername
              });

              const { error: updateError, data: updateData } = await supabase
                .from("profile_stats")
                .upsert(
                  {
                    user_id: userId,
                    devotional_days_completed_count: count || 0,
                    total_actions: totalActions,
                    username: finalUsername,
                    updated_at: new Date().toISOString(),
                  },
                  {
                    onConflict: "user_id",
                  }
                )
                .select();

              if (updateError) {
                console.error("[PROFILE_STATS] Error updating profile_stats:", updateError);
                console.error("[PROFILE_STATS] Error code:", updateError.code);
                console.error("[PROFILE_STATS] Error message:", updateError.message);
                console.error("[PROFILE_STATS] Full error details:", JSON.stringify(updateError, null, 2));
                
                // Check if error is due to missing column
                if (updateError.message?.includes("devotional_days_completed_count") || 
                    updateError.code === "42703" ||
                    updateError.hint?.includes("devotional_days_completed_count")) {
                  console.error("[PROFILE_STATS] ⚠️ CRITICAL: Column 'devotional_days_completed_count' does not exist in database!");
                  console.error("[PROFILE_STATS] ⚠️ ACTION REQUIRED: Run ADD_DEVOTIONAL_DAYS_COMPLETED_COLUMN.sql in Supabase SQL Editor");
                  console.error("[PROFILE_STATS] ⚠️ This is preventing profile stats from updating!");
                }
              } else {
                console.log("[PROFILE_STATS] ✅ Successfully updated profile_stats:", updateData);
              }
            }
          } catch (err) {
            console.error("[DEVOTIONAL_DAY_TRACKING] Unexpected error in devotional day tracking:", err);
            console.error("[DEVOTIONAL_DAY_TRACKING] Full error details:", JSON.stringify(err, null, 2));
          }
        })();
      } else {
        console.log(`[DEVOTIONAL_DAY_COMPLETE] Day ${dayNumber} was already completed, skipping duplicate tracking`);
      }
    } catch (err) {
      console.error("Error completing day:", err);
      alert(t("library.alert.dayFailed"));
    }
  };

  const handleIntroComplete = async (dayNumber: number) => {
    if (!userId || !devotional) return;
    armDayCelebration(dayNumber);

    try {
      const { data: existingProgressData } = await supabase
        .from("devotional_progress")
        .select("is_completed")
        .eq("user_id", userId)
        .eq("devotional_id", devotionalId)
        .eq("day_number", dayNumber)
        .maybeSingle();

      const wasAlreadyCompleted = existingProgressData?.is_completed === true;
      // Two days back to back, then a 7-minute wait (lib/studyDayPace.ts).
      if (!wasAlreadyCompleted && !(await studyDayMayComplete(supabase, userId))) return;

      const { error } = await supabase
        .from("devotional_progress")
        .upsert(
          {
            user_id: userId,
            devotional_id: devotionalId,
            day_number: dayNumber,
            is_completed: true,
            completed_at: new Date().toISOString(),
          },
          { onConflict: "user_id,devotional_id,day_number" }
        );

      if (error) {
        console.error("Error completing intro:", error);
        return;
      }

      setProgress((prev) => {
        const next = new Map(prev);
        const existing = next.get(dayNumber) || {
          day_number: dayNumber,
          is_completed: false,
          reading_completed: false,
          reflection_text: null,
        };
        next.set(dayNumber, { ...existing, is_completed: true });
        return next;
      });
      updateWisdomTaskProgress(dayNumber, { overview: true });

      if (!wasAlreadyCompleted) {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        const meta: any = authUser?.user_metadata || {};
        const actionUsername =
          meta.firstName ||
          meta.first_name ||
          (authUser?.email ? authUser.email.split("@")[0] : null) ||
          "User";

        await supabase.from("master_actions").insert({
          user_id: userId,
          username: actionUsername ?? null,
          action_type: ACTION_TYPE.devotional_day_completed,
          action_label: `${devotional.title} - Day ${dayNumber}`,
        });
      }
    } catch (error) {
      console.error("Error marking intro complete:", error);
    }
  };

  const handleReadingComplete = async (dayNumber: number) => {
    if (!userId) return;

    try {
      const { error } = await supabase
        .from("devotional_progress")
        .upsert(
          {
            user_id: userId,
            devotional_id: devotionalId,
            day_number: dayNumber,
            reading_completed: true,
          },
          {
            onConflict: "user_id,devotional_id,day_number",
          }
        );

      if (!error) {
        setProgress((prev) => {
          const next = new Map(prev);
          const existing = next.get(dayNumber) || { day_number: dayNumber, is_completed: false, reading_completed: false, reflection_text: null };
          next.set(dayNumber, { ...existing, reading_completed: true });
          return next;
        });
        updateWisdomTaskProgress(dayNumber, { reading: true });
      }
    } catch (err) {
      console.error("Error updating reading status:", err);
    }
  };

  const handlePlanReaderChapterComplete = async (day: DevotionalDay) => {
    if (!userId || !day?.bible_reading_book || !day?.bible_reading_chapter) return;

    const key = completedReaderChapterKey(day.bible_reading_book, day.bible_reading_chapter);
    if (completedReaderChapterKeys.has(key) || markingReaderChapter === key) return;

    try {
      setMarkingReaderChapter(key);
      armDayCelebration(day.day_number);
      await markChapterDone(userId, day.bible_reading_book, day.bible_reading_chapter);
      await handleReadingComplete(day.day_number);
      setCompletedReaderChapterKeys((previous) => {
        const next = new Set(previous);
        next.add(key);
        return next;
      });
    } catch (error) {
      console.error("[DEVOTIONAL_READER] Could not mark chapter complete:", error);
      alert(t("library.alert.chapterFailed"));
    } finally {
      setMarkingReaderChapter(null);
    }
  };

  const handleReflectionSave = async (dayNumber: number, reflectionText: string) => {
    if (!userId || !reflectionText.trim()) return;

    if (devotional) {
      const { data: authData } = await supabase.auth.getUser();
      const meta: any = authData.user?.user_metadata || {};
      const username =
        meta.firstName ||
        meta.first_name ||
        (authData.user?.email ? authData.user.email.split("@")[0] : null) ||
        null;

      void trackNavigationActionOnce({
        userId,
        username,
        actionType: ACTION_TYPE.devotional_reflection_saved,
        actionLabel: `${devotional.title} - Day ${dayNumber}`,
        dedupeKey: `devotional-reflection:${devotionalId}:${dayNumber}`,
      })
        .then((logged) => {
          if (logged) triggerPoints(TASK_XP.reflection);
        })
        .catch((error) => console.error("[NAV] Failed to track devotional reflection save:", error));
    }

    try {
      const { error } = await supabase
        .from("devotional_progress")
        .upsert(
          {
            user_id: userId,
            devotional_id: devotionalId,
            day_number: dayNumber,
            reflection_text: reflectionText.trim(),
          },
          {
            onConflict: "user_id,devotional_id,day_number",
          }
        );

      if (!error) {
        setProgress((prev) => {
          const next = new Map(prev);
          const existing = next.get(dayNumber) || { day_number: dayNumber, is_completed: false, reading_completed: false, reflection_text: null };
          next.set(dayNumber, { ...existing, reflection_text: reflectionText.trim() });
          return next;
        });
      }
    } catch (err) {
      console.error("Error saving reflection:", err);
    }
  };


  // Pro lock for specific devotional
  const PRO_DEVOTIONAL_UUID = "20b36b11-73df-4863-a4c3-8371a5ff511a";
  const isProLocked =
    !CORE_STUDY_IS_FREE && devotional?.id === PRO_DEVOTIONAL_UUID && profileStats?.is_paid === false;

  useEffect(() => {
    if (isProLocked) setShowProModal(true);
    else setShowProModal(false);
  }, [isProLocked]);

  /**
   * The day-complete popup for the four-task day (Overview, Reading, Trivia,
   * Discussion) - which is every study since isModernStudyPlanTitle went true.
   *
   * Until 2026-11-19 the popup on this page hung only off handleDayComplete,
   * the "LEGACY SECTION MODAL" path, and no four-task day ever reaches it. So a
   * reader who ticked all four parts got nothing: 0 real popups from 15 Nov.
   *
   * A day counts as finished by the same four ticks the day row shows (the
   * reading tick includes a chapter already read in the Bible reader). The
   * popup opens when a day goes from not-finished to finished right after the
   * reader did one of its tasks here ("armed" below). Background loads that
   * merely discover an old finish - the reader's chapters, a reply found in a
   * thread - never arm it, so opening a study never throws up an old day.
   */
  const isFourTaskDayFinished = (day: DevotionalDay) => {
    const own = progress.get(day.day_number);
    const readingDone =
      own?.reading_completed === true ||
      completedReaderChapterKeys.has(completedReaderChapterKey(day.bible_reading_book, day.bible_reading_chapter));
    return (
      [own?.is_completed === true, readingDone, completedTriviaDayNumbers.has(day.day_number), completedDiscussionDayNumbers.has(day.day_number)].filter(
        Boolean,
      ).length >= WISDOM_TASK_TOTAL
    );
  };
  const finishedDaysRef = useRef<Set<number> | null>(null);
  const celebrationArmRef = useRef<{ day: number; at: number } | null>(null);
  const armDayCelebration = (dayNumber: number) => {
    celebrationArmRef.current = { day: dayNumber, at: Date.now() };
  };

  useEffect(() => {
    finishedDaysRef.current = null;
    celebrationArmRef.current = null;
  }, [devotionalId]);

  useEffect(() => {
    if (!isModernStudyPlan || loading || !userId || days.length === 0) return;
    const finished = new Set(days.filter(isFourTaskDayFinished).map((day) => day.day_number));
    const before = finishedDaysRef.current;
    finishedDaysRef.current = finished;
    const arm = celebrationArmRef.current;
    if (!before || !arm) return;
    if (!finished.has(arm.day) || before.has(arm.day)) return;
    celebrationArmRef.current = null;
    // A task done here ten minutes ago is still this finish; anything older is not.
    if (Date.now() - arm.at > 10 * 60 * 1000) return;
    setCelebrationDay(arm.day);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days, progress, completedReaderChapterKeys, completedTriviaDayNumbers, completedDiscussionDayNumbers, loading, userId, isModernStudyPlan]);

  // A devotional opens inside the app, on the Devotionals tab, with the top bar
  // and the bottom menu around it - never as a freestanding page. Reached as a
  // route, hand off to the tab and let it open this study.
  // Carries ?day=N across the hand-off. Dropping it here was the first of the
  // three places a deep-linked day died: every /devotionals/<id>?day=N link -
  // Louis's daily tasks, the dashboard journey tasks, a shared day link -
  // arrived at the tab with nothing but the study id, so the tab could only
  // ever show the day list. The tab honours `day` now.
  useEffect(() => {
    if (embedded || !devotionalId) return;
    const requestedDay = Number.parseInt(searchParams.get("day") || "", 10);
    const daySuffix = requestedDay > 0 ? `&day=${requestedDay}` : "";
    router.replace(`/dashboard?view=bible_studies&study=${encodeURIComponent(devotionalId)}${daySuffix}`);
  }, [embedded, devotionalId, router, searchParams]);

  // On its way to the tab - render nothing rather than flash a standalone page.
  if (!embedded) return null;

  if (loading) {
    return (
      <div className={embedded ? "bg-transparent" : "min-h-screen bg-gray-50"}>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="text-gray-500">{t("library.study.loading")}</div>
        </div>
      </div>
    );
  }

  if (isProLocked && showProModal) {
    return (
      <DevotionalDayCompletionModal
        dayNumber={null}
        devotionalTitle={null}
        customTitle={t("library.pro.title")}
        customBody={t("library.pro.body")}
        primaryButtonText={t("library.pro.upgrade")}
        secondaryButtonText={t("library.pro.later")}
        onPrimary={() => router.push('/upgrade')}
        onClose={() => {
          setShowProModal(false);
          if (embedded) {
            onBack?.();
          } else {
            router.push('/plans');
          }
        }}
      />
    );
  }

  if (!devotional) {
    return (
      <div className={embedded ? "bg-transparent" : "min-h-screen bg-gray-50"}>
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="text-gray-500">{t("library.study.notFound")}</div>
          {embedded ? (
            <button type="button" onClick={onBack} className="text-blue-600 hover:underline mt-4 inline-block">
              {t("library.study.backToLibrary")}
            </button>
          ) : (
          <Link href="/library" className="text-blue-600 hover:underline mt-4 inline-block">
            ← {t("library.study.backToLibrary")}
          </Link>
          )}
        </div>
      </div>
    );
  }

  const STARTER_BUDDIES_PER_PAGE = 10;
  const starterBuddyPages = Math.max(1, Math.ceil(starterBuddies.length / STARTER_BUDDIES_PER_PAGE));
  const visibleStarterBuddies = starterBuddies.slice(
    starterBuddyPage * STARTER_BUDDIES_PER_PAGE,
    starterBuddyPage * STARTER_BUDDIES_PER_PAGE + STARTER_BUDDIES_PER_PAGE,
  );

  return (
    <div className={embedded ? "bg-transparent pb-8" : "min-h-screen bg-gray-50 pb-12"}>
      <div className={`${embedded ? "px-0 py-0" : "px-4 py-8"} max-w-5xl mx-auto`}>
        {/* HEADER */}
        {embedded ? (
          <button type="button" onClick={onBack} className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700 transition hover:bg-blue-100">
            {t("library.study.backToLibrary")}
          </button>
        ) : (
        <Link href="/library" className="text-blue-600 hover:underline mb-4 inline-block">
          ← {t("library.study.backToLibrary")}
        </Link>
        )}

        {userId && !isCurrentReadingPlan ? (
          <div className="mb-4 flex flex-col gap-3 rounded-[22px] border border-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_30%,var(--bb-card-border,#dbe7f4))] bg-[var(--bb-accent-soft,#eaf5ff)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[var(--bb-accent,#2f7fe8)]">{t("library.plan.label")}</p>
              <p className="mt-0.5 text-sm font-black text-[var(--bb-text-primary,#111827)]">{t("library.plan.notCurrent")}</p>
              <p className="text-xs font-semibold text-[var(--bb-text-secondary,#4b5563)]">{t("library.plan.setHint", { title: devotional.title })}</p>
            </div>
            <button
              type="button"
              onClick={() => void makeThisMyReadingPlan()}
              disabled={settingReadingPlan}
              className="shrink-0 rounded-full bg-[var(--bb-button,var(--bb-accent,#2f7fe8))] px-5 py-2.5 text-sm font-black text-[var(--bb-button-text,#ffffff)] shadow-sm transition hover:brightness-105 disabled:opacity-60"
            >
              {settingReadingPlan ? t("library.plan.setting") : t("library.plan.set")}
            </button>
          </div>
        ) : null}

        <section className="overflow-hidden rounded-[30px] border border-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_24%,var(--bb-card-border,#dbe7f4))] bg-[linear-gradient(180deg,var(--bb-card,#ffffff),color-mix(in_srgb,var(--bb-accent-soft,#eaf5ff)_58%,var(--bb-card,#ffffff)))] p-4 shadow-[0_18px_48px_rgba(38,63,99,0.14)] sm:p-5">
          <div className="grid gap-5 md:grid-cols-[190px_1fr] md:items-center">
            <div className="mx-auto w-full max-w-[190px]">
              {(germanStudyMeta(t.language, devotional.id, devotional.title, getCoverImage(devotional.title) ?? devotional.cover_image).cover) ? (
                <img
                  src={(germanStudyMeta(t.language, devotional.id, devotional.title, getCoverImage(devotional.title) ?? devotional.cover_image).cover)!}
                  alt={t("library.coverAlt", { title: devotional.title })}
                  className="aspect-[3/4] w-full object-contain drop-shadow-xl"
                />
              ) : (
                <div className="grid aspect-[3/4] w-full place-items-center rounded-3xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] text-5xl">
                  📖
                </div>
              )}
            </div>

            <div className="min-w-0 text-center md:text-left">
              <h1 className="mt-1 text-3xl font-black leading-tight text-[var(--bb-text-primary,#111827)] sm:text-4xl">{germanStudyMeta(t.language, devotional.id, devotional.title, null).title}</h1>
              <p className="mt-2 text-sm font-bold text-[var(--bb-text-secondary,#5f6368)]">{scriptureRange ?? devotional.subtitle}</p>

              <div className="mx-auto mt-6 w-full max-w-3xl md:mx-0">
                <p className="mb-2 flex items-baseline justify-between gap-3 text-sm font-black text-[var(--bb-text-primary,#111827)]">
                  <span>{t("library.progress.studyProgress")}</span>
                  <span className="text-xs text-[var(--bb-text-secondary,#5f6368)]">{Math.round(progressPercent)}%</span>
                </p>
                <div className="h-3 overflow-hidden rounded-full bg-[var(--bb-surface-soft,#f8fbff)] shadow-inner">
                  <div
                    className="h-full rounded-full bg-[var(--bb-accent,#2f7fe8)] transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
                  />
                </div>
                {/* WHY THE PERCENTAGE AND THE DAY COUNT DISAGREE.
                    On a modern study plan the bar is every task ticked over
                    every task there is (Louis, 2026-10-25 - see the note on
                    progressPercent above), so somebody who has read 24 of 31
                    days and skipped the trivia is genuinely 39% through the
                    work, not 77%. The maths is right and deliberate; what was
                    wrong was the word "complete" beside it, which made the two
                    numbers look like one of them was broken. So the label now
                    says what it counts. Nothing stored changed. */}
                <div className="mt-2 flex items-center justify-between text-xs font-black text-[var(--bb-text-secondary,#5f6368)]">
                  <span>
                    {isModernStudyPlan
                      ? t("library.progress.percentTasks", { percent: Math.round(progressPercent) })
                      : t("library.progress.percentComplete", { percent: Math.round(progressPercent) })}
                  </span>
                  <span>
                    {t(
                      isChapterJourneyStudy
                        ? isModernStudyPlan
                          ? "library.progress.daysCount"
                          : "library.progress.chaptersCount"
                        : "library.progress.sectionsCount",
                      { done: isModernStudyPlan ? daysTouched : completedDays, total: totalUnits },
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {!isModernStudyPlan ? (
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-3 py-4 text-center shadow-sm">
                <p className="text-2xl font-black text-[var(--bb-text-primary,#111827)]">{completedDays}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-[var(--bb-text-muted,#6b7280)]">{t("library.tiles.complete")}</p>
              </div>
              <div className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-3 py-4 text-center shadow-sm">
                <p className="text-2xl font-black text-[var(--bb-text-primary,#111827)]">{currentDay}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-[var(--bb-text-muted,#6b7280)]">{t("library.tiles.current")}</p>
              </div>
              <div className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-3 py-4 text-center shadow-sm">
                <p className="text-2xl font-black text-[var(--bb-text-primary,#111827)]">{remainingUnits}</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-wide text-[var(--bb-text-muted,#6b7280)]">{t("library.tiles.left")}</p>
              </div>
            </div>
          ) : null}
        </section>

        {starterBuddies.length > 0 ? (
          <div className="mt-5 rounded-[22px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] shadow-sm">
            <button
              type="button"
              onClick={() => {
                if (!showStarterBuddiesModal) {
                  setStarterBuddyPage(0);
                }
                setShowStarterBuddiesModal((current) => !current);
              }}
              className="block w-full px-5 py-4 text-left transition hover:bg-[var(--bb-surface-soft,#f8fbff)]"
              aria-expanded={showStarterBuddiesModal}
              aria-label={t("library.starters.toggle")}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">{t("library.starters.community")}</p>
                  <p className="mt-1 text-sm font-bold text-[var(--bb-text-primary,#111827)]">
                    {t("library.starters.title")}
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="flex -space-x-3">
                    {starterBuddies.slice(0, 6).map((buddy) => (
                      <div
                        key={buddy.user_id}
                        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[var(--bb-surface-soft,#eef4f8)] text-xs font-black text-[var(--bb-text-primary,#111827)] shadow-sm"
                        title={buddy.display_name}
                      >
                        {buddy.profile_image_url ? (
                          <img src={buddy.profile_image_url} alt={buddy.display_name} className="h-full w-full object-cover" />
                        ) : (
                          buddy.display_name.slice(0, 1).toUpperCase()
                        )}
                      </div>
                    ))}
                  </div>
                  {starterBuddies.length > 6 ? (
                    <span className="ml-3 text-xs font-black text-[var(--bb-text-secondary,#5f6368)]">
                      {t("library.studied.more", { count: starterBuddies.length - 6 })}
                    </span>
                  ) : null}
                  <span className="ml-3 text-lg font-black text-[var(--bb-text-muted,#6b7280)]">
                    {showStarterBuddiesModal ? "-" : "+"}
                  </span>
                </div>
              </div>
            </button>

            {showStarterBuddiesModal ? (
              <div className="border-t border-[var(--bb-card-border,#dbe7f4)] px-5 py-4">
                <p className="text-sm font-semibold text-[var(--bb-text-secondary,#5f6368)]">
                  {t("library.starters.showing", {
                    from: starterBuddies.length === 0 ? 0 : starterBuddyPage * STARTER_BUDDIES_PER_PAGE + 1,
                    to: Math.min((starterBuddyPage + 1) * STARTER_BUDDIES_PER_PAGE, starterBuddies.length),
                    total: starterBuddies.length,
                  })}
                </p>

                <div className="mt-4 space-y-3">
                  {visibleStarterBuddies.map((buddy) => (
                    <div
                      key={buddy.user_id}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] px-3 py-3"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-sm font-black text-[var(--bb-text-primary,#111827)]">
                        {buddy.profile_image_url ? (
                          <img src={buddy.profile_image_url} alt={buddy.display_name} className="h-full w-full object-cover" />
                        ) : (
                          buddy.display_name.slice(0, 1).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-black text-[var(--bb-text-primary,#111827)]">
                          {buddy.display_name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[var(--bb-text-secondary,#5f6368)]">
                          {buddy.completed_day_number > 0
                            ? t("library.starters.finishedThrough", { day: buddy.completed_day_number })
                            : t("library.starters.started")}
                        </p>
                      </div>
                      <Link
                        href={`/profile/${buddy.user_id}`}
                        className="shrink-0 rounded-full border border-[var(--bb-card-border,#dbe7f4)] bg-white px-3 py-2 text-xs font-black text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-surface-soft,#f8fbff)]"
                      >
                        {t("library.starters.viewProfile")}
                      </Link>
                    </div>
                  ))}
                </div>

                {starterBuddyPages > 1 ? (
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStarterBuddyPage((current) => Math.max(0, current - 1))}
                      disabled={starterBuddyPage === 0}
                      className="rounded-full border border-[var(--bb-card-border,#dbe7f4)] bg-white px-4 py-2 text-sm font-black text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-surface-soft,#f8fbff)] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {t("library.pager.previous")}
                    </button>
                    <span className="text-xs font-black uppercase tracking-[0.14em] text-[var(--bb-text-secondary,#5f6368)]">
                      {t("library.pager.page", { page: starterBuddyPage + 1, total: starterBuddyPages })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStarterBuddyPage((current) => Math.min(starterBuddyPages - 1, current + 1))}
                      disabled={starterBuddyPage >= starterBuddyPages - 1}
                      className="rounded-full border border-[var(--bb-card-border,#dbe7f4)] bg-white px-4 py-2 text-sm font-black text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-surface-soft,#f8fbff)] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {t("library.pager.next")}
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        <details className="mt-5 overflow-hidden rounded-[26px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)] transition hover:bg-[var(--bb-surface-soft,#f8fbff)]">
            {t("library.bibleYear.overview")}
            <span className="text-lg leading-none text-[var(--bb-text-muted,#6b7280)]">+</span>
          </summary>
          <div className="border-t border-[var(--bb-card-border,#dbe7f4)] px-5 py-4">
            <p className="text-sm font-semibold leading-6 text-[var(--bb-text-secondary,#5f6368)] whitespace-pre-line">
              {previewDescription}
            </p>
          </div>
        </details>

        <section className="mt-5 rounded-[26px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">{t("library.bibleYear.progressMap")}</p>
              <h2 className="mt-1 text-xl font-black text-[var(--bb-text-primary,#111827)]">
                {isModernStudyPlan
                  ? t("library.bibleYear.days")
                  : isChapterJourneyStudy
                    ? t("library.progress.chapters")
                    : t("library.progress.sections")}
              </h2>
            </div>
            <p className="text-xs font-black text-[var(--bb-text-muted,#6b7280)]">
              {t("library.bibleYear.doneCount", { done: isModernStudyPlan ? daysTouched : completedDays, total: totalUnits })}
            </p>
          </div>
          <div className="grid gap-3">
            {orderedDays.map((day) => {
              const dayProgress = progress.get(day.day_number);
              const taskProgress = chapterTaskProgress.get(day.day_number) || {
                completed: 0,
                total: getStudyPlanTaskTotal(devotional?.title),
              };
              const isUnlocked = isDayUnlocked(day.day_number);
              const chapterLabel = `${bookName(day.bible_reading_book, t.language)} ${day.bible_reading_chapter}`;
              const isExpanded = expandedDayNumber === day.day_number;
              const dayCommentCount =
                commentCounts.get(discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter)) || 0;
              const wisdomTriviaConfig = getDevotionalReadingGameConfig(day);
              const readerChapterKey = completedReaderChapterKey(day.bible_reading_book, day.bible_reading_chapter);
              const readerChapterDone = completedReaderChapterKeys.has(readerChapterKey);
              const readerChapterMarking = markingReaderChapter === readerChapterKey;
              const planReaderSrc = `/bible/${encodeURIComponent(day.bible_reading_book.toLowerCase().trim())}/${day.bible_reading_chapter}?dashboardEmbed=1&hideReaderChrome=1&hideEmbedControls=1&hideDiscussion=1`;
              const wisdomBigPictureDone = dayProgress?.is_completed === true;
              const wisdomReadingDone = dayProgress?.reading_completed === true || readerChapterDone;
              const wisdomTriviaDone = completedTriviaDayNumbers.has(day.day_number);
              const wisdomDiscussionDone = completedDiscussionDayNumbers.has(day.day_number);
              const wisdomCompletedCount = [
                wisdomBigPictureDone,
                wisdomReadingDone,
                wisdomTriviaDone,
                wisdomDiscussionDone,
              ].filter(Boolean).length;
              const displayedTaskProgress = isModernStudyPlan
                ? { completed: wisdomCompletedCount, total: WISDOM_TASK_TOTAL }
                : taskProgress;
              const remainingTasks = Math.max(displayedTaskProgress.total - displayedTaskProgress.completed, 0);
              const isCompleted = isModernStudyPlan
                ? wisdomCompletedCount >= WISDOM_TASK_TOTAL
                : isChapterJourneyStudy
                  ? taskProgress.completed >= taskProgress.total
                  : dayProgress?.is_completed === true;
              const wisdomOverviewText = stripWisdomOverviewHeading(day.devotional_text);
              const wisdomTaskKey = (task: WisdomTaskKey) => `${day.day_number}:${task}`;
              // Compact activity rows (Louis's mock-up, 2026-12-03): a check or an empty
              // ring, then a chevron. The study's accent colour marks the open row.
              const wisdomStatusPill = (done: boolean) => (
                <span className="flex shrink-0 items-center gap-2">
                  <span
                    role="img"
                    aria-label={done ? t("library.status.done") : t("library.status.notDone")}
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-black ${
                      done
                        ? "bg-emerald-500 text-white"
                        : "border-2 border-[var(--bb-card-border,#cbd5e1)] text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span aria-hidden="true" className="text-lg font-black text-[var(--bb-text-muted,#6b7280)]">›</span>
                </span>
              );
              const wisdomTaskSummaryClass = (_done: boolean) =>
                "flex min-h-[56px] w-full cursor-pointer list-none items-center gap-3 px-3 py-2.5 text-left transition hover:bg-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_8%,transparent)]";
              const wisdomTaskCardClass = (_done: boolean, open: boolean) =>
                `overflow-hidden transition ${open ? "bg-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_7%,transparent)]" : ""}`;

              const dotTotal = Math.max(displayedTaskProgress.total, 0);
              const dotDone = isModernStudyPlan ? wisdomCompletedCount : displayedTaskProgress.completed;
              const progressDots =
                dotTotal > 0 && dotTotal <= 8 ? (
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    {Array.from({ length: dotTotal }).map((_, dotIndex) => (
                      <span
                        key={dotIndex}
                        className={`h-2.5 w-2.5 rounded-full ${
                          dotIndex < dotDone
                            ? "bg-[var(--bb-accent,#2f7fe8)]"
                            : "bg-[color-mix(in_srgb,var(--bb-text-muted,#6b7280)_30%,transparent)]"
                        }`}
                      />
                    ))}
                  </span>
                ) : null;
              const completionText =
                dotTotal > 0
                  ? t("library.progress.partsCompleted", { done: dotDone, total: dotTotal })
                  : isCompleted
                    ? t("library.tiles.complete")
                    : "";

              return (
                <div
                  key={day.id}
                  id={`devotional-day-${day.day_number}`}
                  className={`overflow-hidden rounded-2xl border bg-[var(--bb-card,#ffffff)] shadow-sm transition ${
                    isExpanded
                      ? "border-[var(--bb-accent,#2f7fe8)] ring-2 ring-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_35%,transparent)]"
                      : "border-[var(--bb-card-border,#dbe7f4)]"
                  } ${isUnlocked ? "" : "opacity-60"}`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      if (shouldBlockFreeWisdomDay(day.day_number)) {
                        openFreeWisdomDayGate();
                        return;
                      }

                      setExpandedDayNumber((current) => {
                        const next = current === day.day_number ? null : day.day_number;
                        if (next === null) {
                          setExpandedWisdomTask(null);
                        } else if (isModernStudyPlan) {
                          setExpandedWisdomTask(null);
                          scrollDevotionalElementIntoView(`devotional-day-${day.day_number}`);
                        }
                        return next;
                      });
                    }}
                    disabled={!isUnlocked}
                    className={`flex w-full items-center gap-3 p-2.5 text-left transition ${
                      isUnlocked
                        ? "cursor-pointer hover:bg-[color-mix(in_srgb,var(--bb-accent,#2f7fe8)_8%,transparent)]"
                        : "cursor-not-allowed"
                    }`}
                  >
                    <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--bb-accent,#2f7fe8)] leading-none text-white">
                      <span className="text-[11px] font-black">
                        {isChapterJourneyStudy && !isModernStudyPlan
                          ? t.language === "de"
                            ? "Kap."
                            : "Ch."
                          : t("library.day.number", { day: "" }).trim()}
                      </span>
                      <span className={`mt-0.5 font-black ${day.day_number > 99 ? "text-lg" : "text-2xl"}`}>
                        {isChapterJourneyStudy && !isModernStudyPlan ? day.bible_reading_chapter : day.day_number}
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block text-base font-black leading-snug text-[var(--bb-text-primary,#111827)] [overflow-wrap:anywhere]"
                        lang={t.language}
                        style={{ hyphens: "auto" }}
                      >
                        {day.day_title}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-[var(--bb-text-secondary,#5f6368)]">
                        {dayCommentCount > 0 ? (
                          <span title={t.plural(dayCommentCount, "library.comments.onDay.one", "library.comments.onDay.other")}>
                            💬 {dayCommentCount}
                          </span>
                        ) : null}
                        {dayCommentCount > 0 && completionText ? <span aria-hidden="true">·</span> : null}
                        {completionText ? <span>{completionText}</span> : null}
                        {/* On a phone the dots sit under the title, so the title keeps the width. */}
                        <span className="basis-full sm:hidden">{progressDots}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="hidden sm:block">{progressDots}</span>
                      {!isUnlocked ? (
                        <span aria-hidden="true">🔒</span>
                      ) : (
                        <span aria-hidden="true" className="text-xl font-black text-[var(--bb-text-muted,#6b7280)]">
                          {isExpanded ? "⌄" : "›"}
                        </span>
                      )}
                    </span>
                  </button>

                  {isUnlocked && isExpanded && (
                    <div className="border-t border-[var(--bb-card-border,#dbe7f4)] px-2 py-2">
                      {isModernStudyPlan ? (
                        <div className="divide-y divide-[var(--bb-card-border,#dbe7f4)] overflow-hidden rounded-xl border border-[var(--bb-card-border,#dbe7f4)]">
                          <details
                            id={`devotional-day-${day.day_number}-overview`}
                            open={expandedWisdomTask === wisdomTaskKey("overview")}
                            className={wisdomTaskCardClass(wisdomBigPictureDone, expandedWisdomTask === wisdomTaskKey("overview"))}
                          >
                            <summary
                              className={wisdomTaskSummaryClass(wisdomBigPictureDone)}
                              onClick={(event) => {
                                event.preventDefault();
                                setExpandedWisdomTask((current) =>
                                  current === wisdomTaskKey("overview") ? null : wisdomTaskKey("overview"),
                                );
                                if (expandedWisdomTask !== wisdomTaskKey("overview")) {
                                  scrollDevotionalElementIntoView(`devotional-day-${day.day_number}-overview`);
                                }
                              }}
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-primary,#111827)]">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                  <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-lg font-black leading-tight text-[var(--bb-text-primary,#111827)]">{t("library.task.overview")}</span>
                                <span className="mt-1 block text-sm leading-5 text-[var(--bb-text-secondary,#5f6368)]">{t("library.task.overviewHint")}</span>
                              </span>
                              {wisdomStatusPill(wisdomBigPictureDone)}
                            </summary>
                            <div className="border-t border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-4 py-4 text-sm leading-7 text-[var(--bb-text-secondary,#5f6368)]">
                              <BrowserTtsButton
                                text={wisdomOverviewText}
                                label={t("library.task.listenOverview")}
                                audioSrc={getDevotionalOverviewTtsSrc(devotional?.id, day.day_number)}
                                progressKey={`bb:wop-overview-audio:${devotional?.id || "wisdom"}:${day.day_number}`}
                                backgroundMusicSrcs={BIBLE_READING_BACKGROUND_TRACKS}
                                backgroundMusicVolume={BIBLE_READING_BACKGROUND_VOLUME}
                                className="mb-5"
                                aiDisclosure
                              />
                              <ChapterNotesMarkdown compactMobile databaseTermMode="light">
                                {wisdomOverviewText}
                              </ChapterNotesMarkdown>
                              <button
                                type="button"
                                onClick={() => handleIntroComplete(day.day_number)}
                                className={`mt-5 w-full rounded-2xl px-4 py-3 text-sm font-black transition ${
                                  wisdomBigPictureDone
                                    ? "border border-emerald-300 bg-emerald-50 text-emerald-700"
                                    : "bg-[var(--bb-accent,#0b63f6)] text-white shadow-[0_10px_22px_rgba(11,99,246,0.18)]"
                                }`}
                              >
                                {wisdomBigPictureDone ? t("library.task.overviewDone") : t("library.task.markOverviewDone")}
                              </button>
                            </div>
                          </details>

                          <details
                            id={`devotional-day-${day.day_number}-reading`}
                            open={expandedWisdomTask === wisdomTaskKey("reading")}
                            className={wisdomTaskCardClass(wisdomReadingDone, expandedWisdomTask === wisdomTaskKey("reading"))}
                          >
                            <summary
                              className={wisdomTaskSummaryClass(wisdomReadingDone)}
                              onClick={(event) => {
                                event.preventDefault();
                                setExpandedWisdomTask((current) =>
                                  current === wisdomTaskKey("reading") ? null : wisdomTaskKey("reading"),
                                );
                                if (expandedWisdomTask !== wisdomTaskKey("reading")) {
                                  scrollDevotionalElementIntoView(`devotional-day-${day.day_number}-reading`);
                                }
                              }}
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-primary,#111827)]">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-lg font-black leading-tight text-[var(--bb-text-primary,#111827)]">{t("library.day.todaysReading")}</span>
                                <span className="mt-1 block text-sm leading-5 text-[var(--bb-text-secondary,#5f6368)]">{t("library.task.readChapter", { chapter: day.bible_reading_chapter })}</span>
                              </span>
                              {wisdomStatusPill(wisdomReadingDone)}
                            </summary>
                            <div className="border-t border-[var(--bb-card-border,#dbe7f4)] px-0 py-0">
                              <div className="overflow-hidden bg-[var(--bb-background,#f8fbff)]">
                                <iframe
                                  key={planReaderSrc}
                                  title={chapterLabel}
                                  src={planReaderSrc}
                                  loading="eager"
                                  style={{ height: `${readerFrameHeight}px` }}
                                  className="w-full border-0 bg-[var(--bb-background,#f8fbff)]"
                                />
                              </div>
                              <div className="border-t border-[var(--bb-card-border,#dbe7f4)] bg-transparent px-4 py-4">
                                <button
                                  type="button"
                                  disabled={wisdomReadingDone || readerChapterMarking}
                                  onClick={() => handlePlanReaderChapterComplete(day)}
                                  className={`w-full rounded-2xl px-4 py-4 text-sm font-black transition ${
                                    wisdomReadingDone
                                      ? "cursor-not-allowed border border-emerald-300 bg-emerald-50 text-emerald-700"
                                      : readerChapterMarking
                                        ? "cursor-wait bg-[color-mix(in_srgb,var(--bb-accent,#0b63f6)_55%,white)] text-white"
                                        : "bg-[var(--bb-accent,#0b63f6)] text-white shadow-[0_12px_26px_rgba(11,99,246,0.20)] hover:brightness-95"
                                  }`}
                                >
                                  {wisdomReadingDone
                                    ? t("library.task.chapterCompleted", { chapter: chapterLabel })
                                    : readerChapterMarking
                                      ? t("library.task.markingChapter")
                                      : t("library.task.markChapterDone", { chapter: chapterLabel })}
                                </button>
                              </div>
                            </div>
                          </details>

                          <details
                            id={`devotional-day-${day.day_number}-trivia`}
                            open={expandedWisdomTask === wisdomTaskKey("trivia")}
                            className={wisdomTaskCardClass(wisdomTriviaDone, expandedWisdomTask === wisdomTaskKey("trivia"))}
                          >
                            <summary
                              className={wisdomTaskSummaryClass(wisdomTriviaDone)}
                              onClick={(event) => {
                                event.preventDefault();
                                setExpandedWisdomTask((current) =>
                                  current === wisdomTaskKey("trivia") ? null : wisdomTaskKey("trivia"),
                                );
                                if (expandedWisdomTask !== wisdomTaskKey("trivia")) {
                                  scrollDevotionalElementIntoView(`devotional-day-${day.day_number}-trivia`);
                                }
                              }}
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-primary,#111827)]">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="12" r="9" />
                                  <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.1-2.5 4" />
                                  <path d="M12 17h.01" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-lg font-black leading-tight text-[var(--bb-text-primary,#111827)]">{t("library.day.todaysTrivia")}</span>
                                <span className="mt-1 block text-sm leading-5 text-[var(--bb-text-secondary,#5f6368)]">{t("library.task.triviaHint")}</span>
                              </span>
                              {wisdomStatusPill(wisdomTriviaDone)}
                            </summary>
                            <div className="border-t border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-4 py-4">
                              <TriviaGamePlayer
                                bookName={day.bible_reading_book}
                                bookSlug={wisdomTriviaConfig.triviaRouteSlug}
                                chapter={wisdomTriviaConfig.triviaPack!}
                                compact
                                skipUpgradeGate
                                hideSkipButton
                                onComplete={() => {
                                  armDayCelebration(day.day_number);
                                  setCompletedTriviaDayNumbers((previous) => {
                                    const next = new Set(previous);
                                    next.add(day.day_number);
                                    return next;
                                  });
                                  updateWisdomTaskProgress(day.day_number, { trivia: true });
                                }}
                              />
                            </div>
                          </details>

                          <details
                            id={`devotional-day-${day.day_number}-discussion`}
                            open={expandedWisdomTask === wisdomTaskKey("discussion")}
                            className={wisdomTaskCardClass(wisdomDiscussionDone, expandedWisdomTask === wisdomTaskKey("discussion"))}
                          >
                            <summary
                              className={wisdomTaskSummaryClass(wisdomDiscussionDone)}
                              onClick={(event) => {
                                event.preventDefault();
                                setExpandedWisdomTask((current) =>
                                  current === wisdomTaskKey("discussion") ? null : wisdomTaskKey("discussion"),
                                );
                                if (expandedWisdomTask !== wisdomTaskKey("discussion")) {
                                  scrollDevotionalElementIntoView(`devotional-day-${day.day_number}-discussion`);
                                }
                              }}
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-[var(--bb-text-primary,#111827)]">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-lg font-black leading-tight text-[var(--bb-text-primary,#111827)]">{t("library.day.discussion")}</span>
                                <span className="mt-1 block text-sm leading-5 text-[var(--bb-text-secondary,#5f6368)]">{t("library.task.discussionHint")}</span>
                              </span>
                              {wisdomStatusPill(wisdomDiscussionDone)}
                            </summary>
                            <div className="border-t border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-4 py-4">
                              <p className="text-sm font-bold text-[var(--bb-text-primary,#111827)]">
                                {day.reflection_question ||
                                  t("library.day.standOut", { label: t("library.day.number", { day: day.day_number }) })}
                              </p>
                              <div className="mt-4">
                                {eventDayPosts.get(day.day_number) ? (
                                  <>
                                    <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">
                                      {t("library.day.groupDiscussion")}
                                    </p>
                                    <GroupPostThread
                                      postId={eventDayPosts.get(day.day_number)!.group_post_id}
                                      groupId={eventDayPosts.get(day.day_number)!.group_id}
                                      placeholderText={t("library.day.typeThoughts")}
                                      submitButtonText={t("library.day.postComment")}
                                      onPosted={() => {
                                        armDayCelebration(day.day_number);
                                        setCompletedDiscussionDayNumbers((previous) => {
                                          const next = new Set(previous);
                                          next.add(day.day_number);
                                          return next;
                                        });
                                        updateWisdomTaskProgress(day.day_number, { discussion: true });
                                      }}
                                      onUserHasPosted={() => {
                                        setCompletedDiscussionDayNumbers((previous) => {
                                          if (previous.has(day.day_number)) return previous;
                                          const next = new Set(previous);
                                          next.add(day.day_number);
                                          return next;
                                        });
                                        updateWisdomTaskProgress(day.day_number, { discussion: true });
                                      }}
                                    />
                                  </>
                                ) : (
                                <CommentSection
                                  articleSlug={discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter)}
                                  headingText=""
                                  placeholderText={t("library.day.typeThoughts")}
                                  submitButtonText={t("library.day.postComment")}
                                  variant="plain"
                                  onPosted={() => {
                                    armDayCelebration(day.day_number);
                                    setCompletedDiscussionDayNumbers((previous) => {
                                      const next = new Set(previous);
                                      next.add(day.day_number);
                                      return next;
                                    });
                                    updateWisdomTaskProgress(day.day_number, { discussion: true });
                                  }}
                                  onUserHasPosted={() => {
                                    setCompletedDiscussionDayNumbers((previous) => {
                                      if (previous.has(day.day_number)) return previous;
                                      const next = new Set(previous);
                                      next.add(day.day_number);
                                      return next;
                                    });
                                    updateWisdomTaskProgress(day.day_number, { discussion: true });
                                  }}
                                />
                                )}
                              </div>
                            </div>
                          </details>

                        </div>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-[var(--bb-text-primary,#111827)]">
                            {isChapterJourneyStudy ? chapterLabel : t("library.day.number", { day: day.day_number })}: {day.day_title}
                          </p>
                          <div className="mt-2 text-sm leading-6 text-[var(--bb-text-secondary,#5f6368)]">
                            {day.devotional_text ? (
                              <ChapterNotesMarkdown compactMobile databaseTermMode="light">
                                {day.devotional_text}
                              </ChapterNotesMarkdown>
                            ) : (
                              <p>{t("library.legacy.tapToRead")}</p>
                            )}
                          </div>
                          <div className="mt-4 space-y-4">
                            <div className="rounded-3xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f8fbff)] px-4 py-5 shadow-[0_10px_24px_rgba(47,127,232,0.06)]">
                              <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">{t("library.legacy.attachedReading")}</p>
                              <p className="mt-2 text-lg font-black text-[var(--bb-text-primary,#111827)]">
                                {chapterLabel}
                              </p>
                              <p className="mt-1 text-sm leading-6 text-[var(--bb-text-secondary,#5f6368)]">
                                {t("library.legacy.openInReader")}
                              </p>
                              <div className="mt-4 rounded-2xl bg-white px-3 py-3">
                                <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-text-muted,#6b7280)]">{t("library.legacy.actualReading")}</p>
                                <p className="mt-1 text-sm font-semibold text-[var(--bb-text-primary,#111827)]">
                                  {chapterLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDayClick(day)}
                                className="mt-4 rounded-full bg-[var(--bb-accent,#2f7fe8)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95"
                              >
                                {t("library.legacy.openReading")}
                              </button>
                            </div>

                            <div className="rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] px-4 py-4">
                              <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--bb-accent,#2f7fe8)]">{t("library.day.discussion")}</p>
                              <p className="mt-2 text-sm font-bold text-[var(--bb-text-primary,#111827)]">
                                {day.reflection_question || t("library.day.standOut", { label: day.day_title })}
                              </p>
                              <div className="mt-4">
                                <CommentSection
                                  articleSlug={discussionSlug(devotionalId, day.day_number, day.bible_reading_book, day.bible_reading_chapter)}
                                  headingText=""
                                  placeholderText={t("library.day.typeThoughts")}
                                  submitButtonText={t("library.day.postComment")}
                                  variant="plain"
                                />
                              </div>
                            </div>

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => setExpandedDayNumber(null)}
                                className="rounded-full border border-[var(--bb-card-border,#dbe7f4)] bg-white px-4 py-2 text-sm font-semibold text-[var(--bb-text-primary,#111827)] transition hover:bg-gray-50"
                              >
                                {t("library.close")}
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                      {/* The printed book, compact, under the day's activities so it never interrupts them. */}
                      <div className="mt-2">
                        <PaperbackStrip href={devotional?.paperback_url} title={devotional?.title} placement="study_page" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* LEGACY SECTION MODAL */}
      {selectedDay && (
        <DevotionalDayModal
          devotionalId={devotional.id}
          devotionalTitle={devotional.title}
          day={selectedDay}
          dayProgress={progress.get(selectedDay.day_number)}
          showCreditBlocked={showCreditBlocked}
          onClose={() => setSelectedDay(null)}
          onBibleReadingClick={handleBibleReadingClick}
          onReadingComplete={() => handleReadingComplete(selectedDay.day_number)}
          onReflectionSave={(text) => handleReflectionSave(selectedDay.day_number, text)}
          onIntroComplete={() => handleIntroComplete(selectedDay.day_number)}
          onDayComplete={(reflectionText, readingCompleted) => handleDayComplete(selectedDay.day_number, reflectionText, readingCompleted)}
        />
      )}

      {celebrationDay !== null && devotional && (
        <DevotionalDayCompletionModal
          dayNumber={celebrationDay}
          devotionalTitle={devotional.title}
          devotionalId={devotionalId}
          totalDays={devotional.total_days}
          nextDayAvailability={
            celebrationDay < Math.max(1, Number(devotional.total_days || 1)) && !isDayUnlocked(celebrationDay + 1)
              ? t("library.complete.notOpenYet", { day: celebrationDay + 1 })
              : null
          }
          onClose={() => setCelebrationDay(null)}
          primaryButtonText={
            celebrationDay < Math.max(1, Number(devotional.total_days || 1))
              ? t("library.day.start", { day: celebrationDay + 1 })
              : t("library.complete.backToStudy")
          }
          onPrimary={() => {
            const next = days.find((d) => d.day_number === celebrationDay + 1);
            setCelebrationDay(null);
            if (!next) return;
            // A four-task day opens in place, exactly as tapping its row in
            // the list does - same free-day gate, same scroll.
            if (isModernStudyPlan) {
              if (shouldBlockFreeWisdomDay(next.day_number)) {
                openFreeWisdomDayGate();
                return;
              }
              setExpandedWisdomTask(null);
              setExpandedDayNumber(next.day_number);
              scrollDevotionalElementIntoView(`devotional-day-${next.day_number}`);
              return;
            }
            // handleDayClick, not setSelectedDay: it carries the unlock and
            // credit checks, and routes journey studies to the dashboard the
            // same way tapping the day in the list does.
            void handleDayClick(next);
          }}
          secondaryButtonText={t("library.complete.backToBookshelf")}
          onSecondary={() => {
            setCelebrationDay(null);
            router.push("/dashboard");
          }}
        />
      )}
      {selectedBibleReading && (
        <BibleReadingModal
          book={selectedBibleReading.book}
          chapter={selectedBibleReading.chapter}
          onClose={() => setSelectedBibleReading(null)}
          onMarkComplete={() => {
            if (selectedDay) {
              handleReadingComplete(selectedDay.day_number);
            }
          }}
        />
      )}

      {freeDevotionalGate && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-sm"
          onClick={() => setFreeDevotionalGate(null)}
        >
          <div
            className="relative w-full max-w-md rounded-[28px] border border-[var(--bb-card-border,#dbe7f4)] bg-white p-6 text-center shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFreeDevotionalGate(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bb-surface-soft,#eef4f8)] text-lg font-black text-[var(--bb-text-primary,#111827)] transition hover:bg-[var(--bb-card-border,#dbe7f4)]"
              aria-label="Close free devotional limit"
            >
              x
            </button>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[var(--bb-accent,#0b63f6)]">
              Free Plan Limit
            </p>
            <h2 className="mt-3 text-2xl font-black text-[var(--bb-text-primary,#111827)]">
              One devotional day each day
            </h2>
            <p className="mt-3 text-sm font-semibold leading-6 text-[var(--bb-text-secondary,#5f6368)]">
              As a free user, you can only do one devotional day each day. Please wait{" "}
              <span className="font-black text-[var(--bb-text-primary,#111827)]">{freeDevotionalGate.countdown}</span>{" "}
              to continue {freeDevotionalGate.planTitle}.
            </p>
            <button
              type="button"
              onClick={() => setFreeDevotionalGate(null)}
              className="mt-6 w-full rounded-2xl bg-[var(--bb-accent,#0b63f6)] px-5 py-3 text-sm font-black text-white shadow-[0_12px_28px_rgba(11,99,246,0.20)] transition hover:brightness-95"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* READING REQUIRED MODAL */}
      {showReadingRequiredModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-3 py-4"
          onClick={() => setShowReadingRequiredModal(false)}
        >
          <div 
            className="relative w-full max-w-md rounded-3xl bg-white border border-gray-200 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowReadingRequiredModal(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-gray-800 text-xl font-semibold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
            >
              ✕
            </button>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("library.readingRequired.title")}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {isChapterJourneyStudy ? t("library.readingRequired.chapter") : t("library.readingRequired.section")}
            </p>
            
            <button
              type="button"
              onClick={() => setShowReadingRequiredModal(false)}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              {t("library.gotIt")}
            </button>
          </div>
        </div>
      )}

      {/* FREE DEVOTIONAL CHOICE MODAL */}
      {showChooseFreeModal && devotional && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => { setShowChooseFreeModal(false); setPendingDayClick(null); }}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
          <h2 className="text-xl font-bold text-gray-900 mb-3">🎁 You have one free plan</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              As a free user, you're gifted <strong>one complete plan</strong> — all {devotional.total_days} {isChapterJourneyStudy ? "chapters" : "sections"}, fully unlocked.
              <br /><br />
              Once you choose, this will be your free plan. Is <strong>{devotional.title}</strong> the one you want to start?
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={handleConfirmFreeChoice}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Yes, start {devotional.title}
              </button>
              <button
                type="button"
                onClick={() => { setShowChooseFreeModal(false); setPendingDayClick(null); }}
                className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition"
              >
                Not yet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UPGRADE MODAL - free user on a non-free Bible Study */}
      {showUpgradeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setShowUpgradeModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowUpgradeModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 text-xl"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Unlock All Reading Plans</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              You've already started your free plan. Upgrade to Bible Buddy Pro to unlock every plan — including this one — plus all future releases.
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => router.push('/upgrade')}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Upgrade to Pro
              </button>
              <button
                type="button"
                onClick={() => setShowUpgradeModal(false)}
                className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
