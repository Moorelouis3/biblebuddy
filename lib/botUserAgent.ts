/**
 * Is this visitor a robot? (Louis, 2026-11-29: "500 blog views in one day, are
 * those real people?" - about three quarters were crawlers: Meta's web
 * indexer, Yandex's page renderer, ByteDance. They run the page like a
 * browser, so the view counter fired for them.)
 *
 * One list, used when a view is recorded (a robot is not stored) and when
 * views are counted (rows stored before this existed are ignored). Matches on
 * the browser string the visitor sends, case-insensitive.
 */
const BOT_WORDS = [
  "bot",
  "crawl",
  "spider",
  "slurp",
  "webindexer",
  "facebookexternalhit",
  "headless",
  "lighthouse",
  "python",
  "curl",
  "wget",
  "bytespider",
  "yandex",
  "ahrefs",
  "semrush",
  "gptbot",
  "claudebot",
  "amazonbot",
  "preview",
  "monitor",
  "scanner",
];

export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  const ua = String(userAgent || "").toLowerCase();
  if (!ua) return false;
  return BOT_WORDS.some((word) => ua.includes(word));
}
