"use client";

/**
 * What Bible Buddy Match shows for a board, a tile, a book and a Bible
 * reference, in the reader's language. The board and tile ids, the book
 * names in MatchLevel and the references in boards.generated.json stay
 * English: they are keys for art, links, progress and analytics. Only the
 * display changes.
 *
 * German board and tile names are a separate chunk
 * (lib/i18n/content/matchBoards.de.ts), fetched the first time a German
 * reader opens Match. Until it arrives, and for anything it does not list,
 * the English name shows.
 */

import { useEffect, useMemo, useState } from "react";
import { bookName } from "@/lib/i18n/bookNames";
import type { AppLanguage } from "@/lib/i18n/language";
import type { MatchLevel } from "@/lib/match/engine";

type GermanNames = { boards: Record<string, string>; tiles: Record<string, string> };

let germanNames: GermanNames | null = null;
let germanLoading: Promise<GermanNames> | null = null;

function loadGermanNames(): Promise<GermanNames> {
  if (germanNames) return Promise.resolve(germanNames);
  if (!germanLoading) {
    germanLoading = import("@/lib/i18n/content/matchBoards.de")
      .then((m) => {
        germanNames = { boards: m.MATCH_BOARD_NAMES_DE, tiles: m.MATCH_TILE_NAMES_DE };
        return germanNames;
      })
      .catch((error) => {
        // The chunk did not arrive: English names show, the next visit tries again.
        germanLoading = null;
        throw error;
      });
  }
  return germanLoading;
}

/**
 * A board's reference ("Exodus 13:17–15:21", "Deuteronomy 8:1–6, 11–20") the
 * way the language writes it: "2. Mose 13,17–15,21", "5. Mose 8,1–6.11–20".
 * In German the comma is the chapter-verse mark, so a list of verses joins
 * with a full stop and a list of chapters with a semicolon.
 */
export function localizeScripture(reference: string, language: AppLanguage): string {
  if (language !== "de") return reference;
  const m = /^\s*((?:\d\s)?[A-Za-z ]+?)\s+(\d.*)$/.exec(reference || "");
  if (!m) return reference;
  const [first, ...more] = m[2].split(/\s*,\s*/);
  let rest = first;
  for (const piece of more) rest += piece.includes(":") ? `; ${piece}` : `.${piece}`;
  return `${bookName(m[1], language)} ${rest.replace(/:/g, ",")}`;
}

export function useMatchNames(language: AppLanguage) {
  const [loaded, setLoaded] = useState<GermanNames | null>(germanNames);
  useEffect(() => {
    if (language !== "de" || loaded) return;
    let live = true;
    loadGermanNames()
      .then((names) => {
        if (live) setLoaded(names);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [language, loaded]);

  const names = language === "de" ? loaded : null;
  return useMemo(
    () => ({
      title: (level: Pick<MatchLevel, "id" | "title">) => names?.boards[level.id] || level.title,
      /** English keeps the tile's kind as it always was (its alt text). */
      tile: (type: string) => names?.tiles[type] || type,
      book: (book: string) => bookName(book, language),
      reference: (reference: string) => localizeScripture(reference, language),
    }),
    [names, language],
  );
}
