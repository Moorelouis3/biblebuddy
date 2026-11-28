import { LEVEL_DEFINITIONS, LEVEL_TIERS } from "@/lib/levelSystem";
import type { MessageKey } from "@/lib/i18n/messages/en";
import type { Translate } from "@/lib/i18n/useT";

/**
 * Level and tier wording in the reader's language.
 *
 * lib/levelSystem.ts stays the source of truth and stays English: the names
 * there are also what /api/points/summary returns and what older snapshots in
 * localStorage hold. Only the display goes through here, keyed by the level
 * NUMBER, so nothing that stores or compares a name changes.
 */

function levelKey(level: number, part: "name" | "identity" | "encouragement") {
  return `misc.level.${level}.${part}` as MessageKey;
}

function known(level: number) {
  return LEVEL_DEFINITIONS.some((def) => def.level === level);
}

export function levelNameT(t: Translate, level: number, fallback = ""): string {
  return known(level) ? t(levelKey(level, "name")) : fallback;
}

export function levelIdentityT(t: Translate, level: number, fallback = ""): string {
  return known(level) ? t(levelKey(level, "identity")) : fallback;
}

export function levelEncouragementT(t: Translate, level: number, fallback = ""): string {
  return known(level) ? t(levelKey(level, "encouragement")) : fallback;
}

/** For a screen that only has the English name (e.g. nextLevelName from the API). */
export function levelNameFromEnglishT(t: Translate, englishName: string | null | undefined): string {
  if (!englishName) return "";
  const def = LEVEL_DEFINITIONS.find((d) => d.levelName === englishName);
  return def ? t(levelKey(def.level, "name")) : englishName;
}

export function tierNameT(t: Translate, tier: number, fallback = ""): string {
  return LEVEL_TIERS.some((item) => item.tier === tier) ? t(`misc.tier.${tier}` as MessageKey) : fallback;
}
