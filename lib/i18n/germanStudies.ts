"use client";

/**
 * German study days for German readers.
 *
 *   const day = useGermanStudyDay(devotionalId, englishDay);
 *
 * Returns the English day as it is for English readers, or the same day with
 * its title and text in German when the reader uses the app in German and
 * Louis's German edition has that day. Day numbers, readings, reflection
 * questions (the discussion stays English) and progress are the English
 * study's own, so a day done in one language is done in both.
 *
 * Each study's German days are fetched once per page load, only for German
 * readers. See app/api/study-de and scripts/build-german-studies.mjs.
 */

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../supabaseClient";
import { useT } from "./useT";

type GermanDays = Record<string, { title: string; text: string }>;

const cache = new Map<string, Promise<GermanDays | null>>();

function loadGermanStudy(devotionalId: string): Promise<GermanDays | null> {
  if (!cache.has(devotionalId)) {
    cache.set(
      devotionalId,
      supabase.auth
        .getSession()
        .then(({ data }) => {
          const token = data.session?.access_token;
          if (!token) return null;
          return fetch(`${window.location.origin}/api/study-de?devotionalId=${encodeURIComponent(devotionalId)}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
            .then((response) => (response.ok ? response.json() : null))
            .then((body) => (body?.days as GermanDays | null) ?? null);
        })
        .catch(() => {
          cache.delete(devotionalId);
          return null;
        }),
    );
  }
  return cache.get(devotionalId)!;
}

/** The study's German days for a German reader, or null (English reader, no German edition, or still loading). */
export function useGermanStudy(devotionalId: string | null | undefined): GermanDays | null {
  const t = useT();
  const [days, setDays] = useState<GermanDays | null>(null);
  useEffect(() => {
    if (t.language !== "de" || !devotionalId) {
      setDays(null);
      return;
    }
    let cancelled = false;
    void loadGermanStudy(devotionalId).then((found) => {
      if (!cancelled) setDays(found);
    });
    return () => {
      cancelled = true;
    };
  }, [t.language, devotionalId]);
  return days;
}

type DayLike = { day_number: number; day_title?: string | null; devotional_text?: string | null };

/** The day with its title and text in German when there is a German version of it. */
export function withGermanDay<T extends DayLike>(day: T, german: GermanDays | null): T & { isGerman: boolean } {
  const found = german?.[String(day.day_number)];
  if (!found) return { ...day, isGerman: false };
  return { ...day, day_title: found.title, devotional_text: found.text, isGerman: true };
}

export function useGermanStudyDay<T extends DayLike>(devotionalId: string | null | undefined, day: T | null): (T & { isGerman: boolean }) | null {
  const german = useGermanStudy(devotionalId);
  return useMemo(() => (day ? withGermanDay(day, german) : null), [day, german]);
}

/**
 * German title and front cover of each study, keyed by devotional id.
 * Covers are Louis's German editions (public/books-de); the Versuchung Jesu
 * cover is not made yet, so it keeps the English one.
 */
const GERMAN_STUDY_META: Record<string, { title: string; cover?: string }> = {
  "486cff66-b50e-488d-9330-3951589e6fa8": { title: "Der Anfang von allem", cover: "/books-de/beginning-of-everything.webp" },
  "c0ca300a-c0e9-47b8-84c5-99aca743a203": { title: "Die Weisheit der Sprüche", cover: "/books-de/wisdom-of-proverbs.webp" },
  "86cc0f5e-5414-4691-8348-6a91c9354bde": { title: "Die Versuchung Jesu", cover: "/books-de/tempting-of-jesus.webp" },
  "0a6d6ab9-03a3-4ac6-8a72-44f24f3be254": { title: "21 Frauen der Bibel", cover: "/books-de/21-women-of-the-bible.webp" },
  "170cb29a-39fc-47b7-9083-db1664df04f6": { title: "Höhere Hoffnung", cover: "/books-de/higher-hope.webp" },
  "2c7641c1-0280-4847-b36e-e89004a58534": { title: "Abrahams Gehorsam", cover: "/books-de/obedience-of-abraham.webp" },
  "17f72207-8693-4577-ac3f-80ddd806c0da": { title: "Die Söhne Abrahams", cover: "/books-de/sons-of-abraham.webp" },
  // Bible in One Year is not a devotional row; its shelf id is "bible-in-one-year" (lib/libraryCatalog.ts).
  "bible-in-one-year": { title: "Die Bibel in einem Jahr", cover: "/books-de/bible-in-one-year.webp" },
};

/** Title and cover to show: the German edition's for a German reader, else the English ones passed in. */
export function germanStudyMeta(
  language: string,
  id: string | null | undefined,
  title: string,
  cover: string | null | undefined,
): { title: string; cover: string | null | undefined } {
  const meta = language === "de" && id ? GERMAN_STUDY_META[id] : undefined;
  if (!meta) return { title, cover };
  return { title: meta.title, cover: meta.cover ?? cover };
}
