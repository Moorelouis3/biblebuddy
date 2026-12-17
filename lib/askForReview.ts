import { supabase } from "./supabaseClient";
import { maybeRequestAppReview, type ReviewTrigger } from "./appReviewPrompt";

/**
 * Ask for a store review after a win, from places that do not already hold a
 * Supabase client and user id. Fire and forget: every rule about who may be
 * asked and how often lives in lib/appReviewPrompt.ts, and it says no far more
 * often than yes. Does nothing on the web.
 */
export function askForReviewAfter(trigger: ReviewTrigger, value: number): void {
  void (async () => {
    try {
      const { data } = await supabase.auth.getUser();
      await maybeRequestAppReview({ supabase, userId: data.user?.id, trigger, value });
    } catch {
      // a review ask must never break the moment it follows
    }
  })();
}

const TRIVIA_FINISHED_KEY = "bb:trivia-games-finished";

/** Counts finished Bible Trivia games on this device; the third one qualifies. */
export function countFinishedTriviaGame(): number {
  try {
    const next = (Number(window.localStorage.getItem(TRIVIA_FINISHED_KEY)) || 0) + 1;
    window.localStorage.setItem(TRIVIA_FINISHED_KEY, String(next));
    return next;
  } catch {
    return 0;
  }
}
