"use client";

/**
 * The Verse of the Day in German (2026-11-29).
 *
 * The daily verses are stored in the King James. For a German reader the same
 * verse is read out of Luther 1912 (public/luther1912), the same chapter
 * files the Bible reader uses, so the card, the breakdown, bookmarks and Bible
 * Memory all show the verse in German and say LUT. The breakdown's own writing
 * (title, author, meaning) is still English.
 */

import { useEffect, useState } from "react";
import { chapterSlug } from "../chapterStaticData";
import { useT } from "./useT";

type VerseLike = {
  book: string;
  chapter: number;
  verse_start: number;
  verse_end?: number | null;
  verse_text: string;
  translation: string;
};

const chapters = new Map<string, Promise<Array<{ number: number; text: string }> | null>>();

function loadLutherChapter(book: string, chapter: number) {
  const key = `${chapterSlug(book)}/${chapter}`;
  if (!chapters.has(key)) {
    chapters.set(
      key,
      fetch(`${window.location.origin}/luther1912/${key}.json`)
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => {
          chapters.delete(key);
          return null;
        }),
    );
  }
  return chapters.get(key)!;
}

/** The entry with its verse text in Luther 1912 for a German reader; unchanged otherwise (or while it loads). */
export function useGermanVerse<T extends VerseLike>(entry: T | null): T | null {
  const t = useT();
  const [german, setGerman] = useState<{ key: string; text: string } | null>(null);
  const key = entry ? `${entry.book}|${entry.chapter}|${entry.verse_start}|${entry.verse_end ?? ""}` : "";

  useEffect(() => {
    if (!entry || t.language !== "de") {
      setGerman(null);
      return;
    }
    let cancelled = false;
    void loadLutherChapter(entry.book, entry.chapter).then((verses) => {
      if (cancelled || !verses) return;
      const last = entry.verse_end && entry.verse_end > entry.verse_start ? entry.verse_end : entry.verse_start;
      const text = verses
        .filter((v) => v.number >= entry.verse_start && v.number <= last)
        .map((v) => v.text.replace(/\s+/g, " ").trim())
        .join(" ");
      if (text) setGerman({ key, text });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, t.language]);

  if (!entry) return entry;
  if (t.language === "de" && german && german.key === key) return { ...entry, verse_text: german.text, translation: "LUT" };
  return entry;
}
