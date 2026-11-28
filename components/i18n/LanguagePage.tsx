"use client";

/**
 * Wraps a page that is always in one language: the German landing page at
 * /de, which flyers, QR codes and German search results point to.
 *
 * - Everything inside reads German from the first render, server included
 *   (the messages are imported here, not fetched later).
 * - A visitor who has not chosen a language yet gets German saved as their
 *   choice, so signing up from this page carries on in German and their
 *   account, emails and notifications start in German. Somebody who already
 *   chose a language keeps it.
 * - <html lang> says German while the page is open.
 */

import { useEffect, type ReactNode } from "react";
import { de } from "@/lib/i18n/messages/de";
import { saveAppLanguage } from "@/lib/i18n/language";
import { LanguageOverride } from "@/lib/i18n/useT";

const GERMAN = { language: "de" as const, messages: de };

export default function GermanPage({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = "de";
    let chosen: string | null = null;
    try {
      chosen = window.localStorage.getItem("bb:app-language:v1");
    } catch {
      chosen = null;
    }
    if (!chosen) saveAppLanguage("de");
  }, []);

  return <LanguageOverride.Provider value={GERMAN}>{children}</LanguageOverride.Provider>;
}
