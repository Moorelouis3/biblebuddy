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
