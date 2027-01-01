"use client";

/**
 * Small "somebody opened this" events for new features (2026-11-13).
 *
 * The games already record what people DO in them (saved verses, finished
 * sessions, found words). What they did not record is somebody arriving and
 * leaving without doing anything, or which of four buttons a verse was saved
 * from - and without those, "nobody uses it" and "nobody finds it" look the
 * same. These events fill exactly that gap and nothing more.
 *
 * They go through the existing /api/landing-analytics route into
 * landing_page_events, the same place the popups report to, and are read back
 * by lib/newFeaturesReport.ts for the Features tab on /admin/analytics.
 * Every name used here must be in that route's ALLOWED_EVENTS or it is
 * rejected.
 *
 * Never awaited and never allowed to throw: analytics must not slow down or
 * break the thing it is measuring.
 */

export type FeatureEventName =
  | "bible_memory_opened"
  | "bible_memory_verse_saved"
  | "word_search_opened"
  | "clue_game_opened"
  | "clue_game_started"
  | "clue_game_card"
  | "clue_game_finished"
  | "clue_game_study_opened"
  | "clue_game_review_opened"
  | "clue_game_room_created"
  | "clue_game_room_joined"
  | "clue_game_challenge_shared"
  | "clue_game_challenge_opened"
  | "clue_game_challenge_started"
  | "clue_game_challenge_finished"
  | "clue_game_feedback"
  | "clue_game_invite_shared"
  | "clue_game_invite_opened"
  | "clue_game_room_failed"
  | "match_opened"
  | "match_board_started"
  | "match_board_won"
  | "match_board_lost"
  | "match_board_left"
  | "match_power_made"
  | "match_power_used"
  | "match_hint"
  | "match_extra_moves"
  | "match_session"
  // Game hearts (Supporter project Step 2) + the round events Word Search and
  // Scrambled never had, added so the hearts dashboard can see real sessions.
  | "heart_consumed"
  | "heart_blocked"
  | "hearts_empty"
  | "word_search_started"
  | "word_search_completed"
  | "scrambled_started"
  | "scrambled_completed"
  | "book_trivia_started"
  // Bible Buddy Give (page 02: track impressions, dismissals, clicks)
  | "give_popup_shown"
  | "give_popup_dismissed"
  | "give_popup_cta";

/** Where "Add to Bible Memory" was tapped. */
export type MemorySaveSource = "daily_verse_card" | "daily_verse_popup" | "reader" | "picker" | "word_search";

export function trackFeatureEvent(
  eventName: FeatureEventName,
  userId: string | null | undefined,
  metadata: Record<string, unknown> = {},
) {
  if (typeof window === "undefined" || !userId) return;
  try {
    // Absolute URL: inside the iOS app a relative fetch can hang forever.
    void fetch(`${window.location.origin}/api/landing-analytics`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: eventName,
        user_id: userId,
        source: "app",
        page_path: window.location.pathname,
        referrer: null,
        metadata,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Not worth surfacing.
  }
}
