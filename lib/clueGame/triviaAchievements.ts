/**
 * Bible Trivia achievements (Louis, 2026-12-20: the lobby shows "achievements
 * earned", and a round's results show the ones it unlocked).
 *
 * Nothing new is stored for them: each is read from the saved progress
 * (lib/clueGame/quickStudy.ts), so no achievement can be awarded twice or
 * lost, and a reader who already played gets the ones they had earned. The
 * pictures are the sticker sheet already in public/games/trivia.
 */
import { MILESTONE_ART, MOMENT_ART } from "./triviaArt";
import { journeyLevel, levelFrom, type QuickProgress } from "./quickStudy";

export type AchievementId =
  | "first_round"
  | "streak_5"
  | "streak_10"
  | "streak_25"
  | "streak_50"
  | "streak_100"
  | "perfect"
  | "new_book"
  | "world_1"
  | "gospels"
  | "collector"
  | "faithful"
  | "journey_done";

export type Achievement = {
  id: AchievementId;
  art: string | null;
  /** For the streak ones, the streak (it goes into the name and the text). */
  count?: number;
  done: (p: QuickProgress) => boolean;
};

const streak = (n: 5 | 10 | 25 | 50 | 100): Achievement => ({
  id: `streak_${n}` as AchievementId,
  art: MILESTONE_ART[n] ?? null,
  count: n,
  done: (p) => p.bestCombo >= n,
});

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_round", art: MOMENT_ART.chapter_done ?? null, done: (p) => p.rounds >= 1 },
  streak(5),
  streak(10),
  { id: "new_book", art: MOMENT_ART.new_book ?? null, done: (p) => journeyLevel(p.xp) >= 2 },
  { id: "perfect", art: MOMENT_ART.perfect ?? null, done: (p) => p.perfects >= 1 },
  streak(25),
  { id: "world_1", art: MOMENT_ART.board_done ?? null, done: (p) => journeyLevel(p.xp) >= 7 },
  { id: "collector", art: MOMENT_ART.new_best ?? null, count: 25, done: (p) => p.earned >= 25 },
  { id: "faithful", art: MOMENT_ART.level_up ?? null, count: 50, done: (p) => p.rounds >= 50 },
  streak(50),
  { id: "gospels", art: MOMENT_ART.new_book ?? null, done: (p) => levelFrom(p.xp).level >= 40 },
  streak(100),
  { id: "journey_done", art: MOMENT_ART.journey_done ?? null, done: (p) => journeyLevel(p.xp) >= 66 },
];

export const earnedAchievements = (p: QuickProgress): AchievementId[] => ACHIEVEMENTS.filter((a) => a.done(p)).map((a) => a.id);

/** The ones a round unlocked: earned after it, not before. */
export function newlyEarned(before: QuickProgress, after: QuickProgress): AchievementId[] {
  const had = new Set(earnedAchievements(before));
  return earnedAchievements(after).filter((id) => !had.has(id));
}

export const achievement = (id: AchievementId) => ACHIEVEMENTS.find((a) => a.id === id)!;
