/**
 * Saving a finished chapter of trivia, the one way every trivia screen does it
 * (taken out of components/TriviaGamePlayer.tsx on 2026-12-19 so Bible
 * Trivia's chapter rounds count exactly like chapter trivia elsewhere):
 *
 *  - every answer to /api/trivia-answer (trivia_question_answered /
 *    trivia_question_correct, XP per first right answer, profile_stats);
 *  - trivia_chapter_completed, label "{Book} {chapter} - {right}/{total}",
 *    deduped per book and chapter. Study-guide days, Bible in One Year,
 *    badges and the admin reports read it.
 */

import { supabase } from "@/lib/supabaseClient";
import { ACTION_TYPE } from "@/lib/actionTypes";
import { CHAPTER_BASED_TRIVIA_BOOK_CONFIG, getTriviaProgressBookKey } from "@/lib/triviaCatalog";
import { trackNavigationActionOnce } from "@/lib/navigationActionTracker";

/** The old trivia's route slug → the game's book id (only Song of Songs differs). */
export const gameBook = (routeSlug: string) => (routeSlug === "song-of-songs" ? "song-of-solomon" : routeSlug);

/** The catalog entry (title as the old screens write it, and its key) for a question-bank book id. */
export function catalogBook(bankBook: string) {
  return CHAPTER_BASED_TRIVIA_BOOK_CONFIG.find((entry) => gameBook(entry.routeSlug) === bankBook) ?? null;
}

/** "trivia_started", as every trivia game records when it begins. */
export function recordTriviaStarted() {
  void fetch("/api/consume-credit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ actionType: ACTION_TYPE.trivia_started }),
  }).catch(() => null);
}

export async function recordChapterTrivia(p: {
  bookName: string;
  bookKey: string;
  chapter: number;
  progressKey?: string;
  right: number;
  total: number;
  answers: Array<{ id: string; correct: boolean }>;
  /** False when this screen already saved the completion once. */
  logCompletion?: boolean;
}): Promise<{ signedIn: boolean; logged: boolean; earned: number }> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { signedIn: false, logged: false, earned: 0 };
  const meta = (user.user_metadata ?? {}) as Record<string, string | undefined>;
  const username = meta.firstName || meta.first_name || (user.email ? user.email.split("@")[0] : null) || "User";
  const book = p.progressKey ?? getTriviaProgressBookKey(p.bookKey, p.chapter);

  let earned = 0;
  for (const a of p.answers) {
    try {
      const res = await fetch("/api/trivia-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, questionId: a.id, username, isCorrect: a.correct, book }),
      });
      const payload = (await res.json().catch(() => ({}))) as { awardedPoint?: boolean };
      if (payload.awardedPoint) earned += 1;
    } catch {}
  }

  let logged = false;
  if (p.logCompletion !== false) {
    logged = Boolean(
      await trackNavigationActionOnce({
        userId: user.id,
        actionType: ACTION_TYPE.trivia_chapter_completed,
        actionLabel: `${p.bookName} ${p.chapter} - ${p.right}/${p.total}`,
        dedupeKey: `trivia-chapter-completed:${p.bookKey}:${p.chapter}`,
      }),
    );
  }
  return { signedIn: true, logged, earned };
}
