import { NextRequest, NextResponse } from "next/server";
import { GENESIS_BIBLE_IN_ONE_YEAR_SERIES } from "@/lib/bibleInOneYearPlan";
import { DAY_SCRIPTS } from "@/lib/bibleYearDayScripts";
import { GENESIS_DAY_ONE_CREATION_LESSON } from "@/lib/bibleYearDailyLessons";
import { bookName, formatReference } from "@/lib/i18n/bookNames";

/**
 * A Bible in One Year day's lesson, for the days the app does not carry
 * (Louis, 2026-10-17: "someone told me day 106 don't work").
 *
 * They were right. BIBLE_YEAR_DAY_CONTENT stops at day 105, and the reader
 * needs a lesson AND an audio entry or it falls through to a different page -
 * so days 106 to 365 showed the wrong thing. The audio has existed the whole
 * time: all 365 folders are in the tts-audio bucket and the path is worked out
 * from the day number, not looked up.
 *
 * The writing exists too, as the narration scripts the audio was made from.
 * This turns one of those into the lesson shape the reader already knows.
 *
 * It is a route rather than an import because the scripts are about 2.5MB of
 * text across 364 modules. Pulling that into the dashboard bundle to reach one
 * day would make every page slower for everybody.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clean(text: string) {
  return text.replace(/\s*\[(pause|beat|music|sfx)[^\]]*\]\s*/gi, " ").replace(/\s+/g, " ").trim();
}

type GermanDay = {
  title: string;
  opening: string[];
  blocks: Array<{ book: string; chapter: number; startVerse: number; endVerse: number; teaching: string[] }>;
  closing: string[];
};

/**
 * The day in German (?lang=de), translated from the same script
 * (data/de/bible-year/day-NNN.json, 2026-11-29). Same shape, same verse
 * blocks; references written the German way. Null when the day has no German
 * yet, and the English lesson is returned as before.
 */
async function germanDay(dayNumber: number): Promise<GermanDay | null> {
  try {
    const file = await import(`../../../../../../data/de/bible-year/day-${String(dayNumber).padStart(3, "0")}.json`);
    return (file.default ?? file) as GermanDay;
  } catch {
    return null;
  }
}

/** "Genesis 43-44" -> "1. Mose 43–44" (the plan's own reference, in German). */
function germanPlanReference(reference: string) {
  return reference
    .split(/;\s*/)
    .map((part) => {
      const match = part.match(/^((?:\d\s)?[A-Za-z ]+?)\s+(\d[\d:\-–, ]*)$/);
      if (!match) return part;
      return `${bookName(match[1], "de")} ${match[2].replace(/:/g, ",").replace(/-/g, "–")}`;
    })
    .join("; ");
}

export async function GET(request: NextRequest, context: { params: Promise<{ day: string }> }) {
  const { day } = await context.params;
  const dayNumber = Number(day);
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 365) {
    return NextResponse.json({ error: "Day must be 1 to 365." }, { status: 400 });
  }

  // Day 1 is not one of the narration scripts: its verse blocks live in the
  // built-in lesson, so the German day 1 takes its sections from there.
  const script =
    DAY_SCRIPTS[dayNumber] ??
    (dayNumber === 1
      ? {
          title: GENESIS_DAY_ONE_CREATION_LESSON.title,
          opening: [] as Array<[string, number]>,
          closing: [] as Array<[string, number]>,
          blocks: GENESIS_DAY_ONE_CREATION_LESSON.sections.map((s) => ({ ...s.verseBlock, book: "genesis" })),
        }
      : undefined);
  if (!script) {
    return NextResponse.json({ error: "No script for that day." }, { status: 404 });
  }

  const planDay = GENESIS_BIBLE_IN_ONE_YEAR_SERIES.find((item) => item.dayNumber === dayNumber);

  if (request.nextUrl.searchParams.get("lang") === "de") {
    const de = await germanDay(dayNumber);
    if (de) {
      const lesson = {
        dayNumber,
        language: "de",
        title: de.title,
        reference: germanPlanReference(planDay?.reference || script.blocks[0]?.reference || ""),
        estimatedListenTime: "etwa 15 Min.",
        opening: de.opening.map(clean).filter(Boolean),
        sections: script.blocks.map((block, index) => ({
          heading: formatReference(block.book, block.chapter, block.startVerse, "de", block.endVerse),
          // The English reference stays the key the reader's verse lookup uses.
          verseBlock: { reference: block.reference, chapter: block.chapter, startVerse: block.startVerse, endVerse: block.endVerse },
          teaching: (de.blocks[index]?.teaching ?? []).map(clean).filter(Boolean),
        })),
        closing: de.closing.map(clean).filter(Boolean),
      };
      return NextResponse.json(
        { lesson },
        { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } },
      );
    }
  }

  // Day 1 has no narration script, so the stand-in above has no teaching in it.
  // Its English words are the built-in lesson (until 2026-12-27 this returned an
  // error and day 1 showed only dots).
  if (!DAY_SCRIPTS[dayNumber]) {
    return NextResponse.json(
      { lesson: { ...GENESIS_DAY_ONE_CREATION_LESSON, reference: planDay?.reference || GENESIS_DAY_ONE_CREATION_LESSON.reference } },
      { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } },
    );
  }

  const lesson = {
    dayNumber,
    title: script.title,
    reference: planDay?.reference || script.blocks[0]?.reference || "",
    // The reader prints this beside the play button. The scripts do not carry
    // a duration, and guessing a precise one would be worse than a range.
    estimatedListenTime: "about 15 min",
    // opening and closing are [text, pauseMs] pairs - the pause is a direction
    // to the narrator and means nothing on screen.
    opening: script.opening.map(([text]) => clean(text)).filter(Boolean),
    sections: script.blocks.map((block) => ({
      heading: block.reference,
      // Exactly the shape the reader's verse lookup expects.
      verseBlock: {
        reference: block.reference,
        chapter: block.chapter,
        startVerse: block.startVerse,
        endVerse: block.endVerse,
      },
      teaching: block.teaching.map(clean).filter(Boolean),
    })),
    closing: script.closing.map(([text]) => clean(text)).filter(Boolean),
  };

  return NextResponse.json(
    { lesson },
    // The scripts only change when a day is rewritten, which is rare.
    { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } },
  );
}
