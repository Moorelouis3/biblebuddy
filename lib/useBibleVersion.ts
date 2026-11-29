"use client";

/**
 * The site-wide Bible version, as a hook: `[version, setVersion]`, shaped like
 * the `useState` it replaces in the readers.
 *
 * It starts on "kjv" (what the server renders, and the app's own default),
 * then takes the reader's saved choice once the page is on screen, and keeps
 * in step with a change made on any other screen. See
 * lib/bibleVersionPreference.ts for where the choice lives and who obeys it.
 *
 * In its own file because a module with a hook in it cannot be imported by a
 * server route, and the preference functions themselves have no such limit.
 */

import { useCallback, useEffect, useState } from "react";
import { onAppLanguageChange, readAppLanguage } from "./i18n/language";
import {
  onBibleVersionChange,
  pullBibleVersionFromAccount,
  readPreferredBibleVersion,
  savePreferredBibleVersion,
  type BibleVersion,
} from "./bibleVersionPreference";

export function useBibleVersion(): [BibleVersion, (version: BibleVersion) => void] {
  const [version, setVersion] = useState<BibleVersion>("kjv");

  useEffect(() => {
    const adopt = () => {
      // A reader who has never picked a Bible and uses the app in German reads
      // Luther 1912, so someone who signs up from the German site opens a
      // German Bible, not the King James. Their own pick always wins.
      const saved = readPreferredBibleVersion() ?? (readAppLanguage() === "de" ? "lut" : null);
      setVersion(saved ?? "kjv");
    };
    adopt();
    const stopVersion = onBibleVersionChange(adopt);
    const stopLanguage = onAppLanguageChange(adopt);
    void pullBibleVersionFromAccount();
    return () => {
      stopVersion();
      stopLanguage();
    };
  }, []);

  const choose = useCallback((next: BibleVersion) => {
    setVersion(next);
    savePreferredBibleVersion(next);
  }, []);

  return [version, choose];
}
