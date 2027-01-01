"use client";

/**
 * The Games tab menu, built from Louis's example (2026-11-25: "can u make the
 * game menu better", with a ChatGPT mock-up): a centred header with a gold
 * controller badge, then one dark glass row per game with a glossy icon, a
 * divider, the name and line, and a round button. The first game is the
 * featured one: gold edge, soft glow and a gold play button.
 *
 * Icons: Louis's painted icons (2026-11-25) in public/games/menu/<key>.webp.
 * A game without `icon` falls back to its emoji on the game's colour.
 */

import Link from "next/link";
import { useT } from "../../lib/i18n/useT";
import type { MessageKey } from "../../lib/i18n/messages/en";
import { useHearts } from "@/lib/hearts/useHearts";
import HeartMeter from "@/components/games/HeartMeter";

// The name, the line and the badge are message keys (lib/i18n/messages/en/home.ts),
// read with t() where the row is drawn.
type Game = { key: string; href: string; titleKey: MessageKey; lineKey: MessageKey; emoji: string; tile: string; icon?: string; badgeKey?: MessageKey };

const GAMES: Game[] = [
  {
    key: "match",
    href: "/bible-study-games/match?from=games",
    titleKey: "home.games.match.title",
    lineKey: "home.games.match.line",
    emoji: "💎",
    tile: "linear-gradient(145deg,#2f7bff 0%,#0b3db8 100%)",
    icon: "/games/menu/match.webp",
    badgeKey: "home.games.new",
  },
  {
    key: "trivia",
    href: "/bible-study-games/clue?from=games",
    titleKey: "home.games.trivia.title",
    lineKey: "home.games.trivia.line",
    emoji: "📜",
    tile: "linear-gradient(145deg,#2f8a55 0%,#0f4a2a 100%)",
    icon: "/games/menu/trivia.webp",
  },
  {
    key: "memory",
    href: "/bible-study-games/memory",
    titleKey: "home.games.memory.title",
    lineKey: "home.games.memory.line",
    emoji: "🧠",
    tile: "linear-gradient(145deg,#8b4fd1 0%,#4a1f86 100%)",
    icon: "/games/menu/memory.webp",
  },
  {
    key: "word-search",
    href: "/bible-study-games/word-search",
    titleKey: "home.games.wordSearch.title",
    lineKey: "home.games.wordSearch.line",
    emoji: "🔎",
    tile: "linear-gradient(145deg,#2f5fa8 0%,#132d5c 100%)",
    icon: "/games/menu/word-search.webp",
  },
];

// Colours come from the selected Bible Cover (lib/bibleCovers.ts sets these
// variables), so the menu matches the cover instead of one fixed brown
// (Louis, 2026-11-25: "the menus need to match the theme selected").
const GOLD = "var(--bb-accent,#e9b45a)";
const mix = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

function ControllerBadge() {
  return (
    <span
      className="grid h-14 w-14 place-items-center rounded-2xl"
      style={{ background: "var(--bb-card,#1c120a)", boxShadow: `inset 0 0 0 2px ${GOLD}, 0 0 18px ${mix(GOLD, 35)}` }}
      aria-hidden="true"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9h12a4 4 0 0 1 3.9 4.9l-.9 3.6a2.2 2.2 0 0 1-3.8.9L15 16H9l-2.2 2.4a2.2 2.2 0 0 1-3.8-.9l-.9-3.6A4 4 0 0 1 6 9z" />
        <path d="M8 11.5v3M6.5 13h3" />
        <circle cx="15.5" cy="12.3" r=".7" fill={GOLD} />
        <circle cx="17.3" cy="14" r=".7" fill={GOLD} />
      </svg>
    </span>
  );
}

function Row({ game, featured, href, onClick }: { game: Game; featured: boolean; href?: string; onClick?: () => void }) {
  const t = useT();
  return (
    <Link
      href={href ?? game.href}
      onClick={onClick}
      className="group flex items-center gap-3 rounded-2xl p-3 transition hover:-translate-y-0.5 sm:gap-4 sm:p-4"
      style={{
        background: featured
          ? `linear-gradient(180deg, ${mix(GOLD, 22)}, transparent), var(--bb-card,rgba(34,22,14,.86))`
          : "var(--bb-card,rgba(28,20,16,.72))",
        boxShadow: featured
          ? `inset 0 0 0 1.5px ${GOLD}, 0 0 24px ${mix(GOLD, 28)}, 0 10px 24px rgba(0,0,0,.35)`
          : `inset 0 0 0 1px ${mix(GOLD, 30)}, 0 8px 20px rgba(0,0,0,.3)`,
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <span
        className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl text-[38px] sm:h-[92px] sm:w-[92px]"
        style={game.icon ? { filter: "drop-shadow(0 4px 10px rgba(0,0,0,.45))" } : { background: game.tile, boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 4px 12px rgba(0,0,0,.4)" }}
        aria-hidden="true"
      >
        {game.icon ? <img src={game.icon} alt="" className="h-full w-full object-contain" /> : game.emoji}
      </span>
      <span className="hidden h-12 w-px shrink-0 sm:block" style={{ background: mix(GOLD, 35) }} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[19px] font-black leading-tight text-[var(--bb-text-primary,#fbf3e4)] sm:text-[22px]">{t(game.titleKey)}</span>
          {game.badgeKey ? (
            <span className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide" style={{ background: "#f4c64e", color: "#2a1d05" }}>
              {t(game.badgeKey)}
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block text-[13px] leading-snug text-[var(--bb-text-secondary,#e9dcc6)] sm:text-[15px]">{t(game.lineKey)}</span>
      </span>
      {featured ? (
        <span
          className="grid h-11 w-14 shrink-0 place-items-center rounded-full"
          style={{ background: "var(--bb-button,#d99a3e)", boxShadow: `0 0 14px ${mix(GOLD, 55)}, inset 0 1px 0 rgba(255,255,255,.5)` }}
          aria-hidden="true"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--bb-button-text,#fff)"><path d="M8 5v14l11-7z" /></svg>
        </span>
      ) : (
        <span
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition group-hover:translate-x-0.5"
          style={{ background: "var(--bb-surface-soft,rgba(0,0,0,.35))", boxShadow: `inset 0 0 0 1px ${mix("var(--bb-text-secondary,#e9dcc6)", 45)}` }}
          aria-hidden="true"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--bb-text-primary,#fbf3e4)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </span>
      )}
    </Link>
  );
}

/**
 * One game's row, for a screen that is not the Games tab. The Home screen's
 * game cards are these since 2026-11-27 (Louis: "replace the game boxes on
 * the dashboard with the same ones on the game feed"), so a game looks the
 * same wherever it is offered and there is one place to change it.
 */
export function GameMenuRow({ gameKey, href, onClick }: { gameKey: string; href?: string; onClick?: () => void }) {
  const game = GAMES.find((item) => item.key === gameKey);
  if (!game) return null;
  return <Row game={game} featured={false} href={href} onClick={onClick} />;
}

export default function GamesMenu() {
  const t = useT();
  // Game hearts (Supporter project): the shared pool, shown where the games
  // live. Renders nothing while hearts_enforcement is 'off' in game_config.
  const hearts = useHearts("trivia");
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 pb-28 pt-5 sm:gap-4">
      <header className="mb-1 flex flex-col items-center text-center">
        <span className="flex w-full items-center justify-center gap-4">
          <span className="h-px max-w-[220px] flex-1" style={{ background: `linear-gradient(90deg,transparent,${GOLD})` }} aria-hidden="true" />
          <ControllerBadge />
          <span className="h-px max-w-[220px] flex-1" style={{ background: `linear-gradient(90deg,${GOLD},transparent)` }} aria-hidden="true" />
        </span>
        <h1
          className="mt-2 text-[40px] font-black leading-none sm:text-[52px]"
          style={{ color: "var(--bb-text-primary,#fff6e3)", textShadow: `0 2px 18px ${mix(GOLD, 45)}, 0 2px 4px rgba(0,0,0,.5)` }}
        >
          {t("home.games.title")}
        </h1>
        <p className="mt-2 text-[14px] font-semibold text-[var(--bb-text-secondary,#e9dcc6)] sm:text-[16px]" style={{ textShadow: "0 1px 6px rgba(0,0,0,.6)" }}>
          {t("home.games.subtitle")}
        </p>
        {hearts.state?.enforced ? (
          <div className="mt-3 flex justify-center">
            <HeartMeter hearts={hearts} />
          </div>
        ) : null}
      </header>
      {GAMES.map((g, i) => (
        <Row key={g.key} game={g} featured={i === 0} />
      ))}
    </div>
  );
}
