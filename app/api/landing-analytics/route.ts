import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const ALLOWED_EVENTS = new Set([
  // Game hearts (Supporter project Step 2, 2027-01-01) + the round events
  // Word Search and Scrambled never had. Found in testing: events the
  // client sends but this list lacks are dropped silently, so every new
  // FeatureEventName needs a line here too.
  "heart_consumed",
  "heart_blocked",
  "hearts_empty",
  "word_search_started",
  "word_search_completed",
  "scrambled_started",
  "scrambled_completed",
  "book_trivia_started",
  // Bible Buddy Give pop-up (impressions, dismissals, clicks).
  "give_popup_shown",
  "give_popup_dismissed",
  "give_popup_cta",
  // Community devotional events (Wisdom of Proverbs and successors).
  "community_event_banner_impression",
  "community_event_banner_click",
  "community_event_page_view",
  "community_event_join_click",
  "community_event_joined",
  "community_event_reminder_optin",
  "community_event_day_started",
  "community_event_day_completed",
  "community_event_book_click",
  // Printed Wisdom of Proverbs books (2026-09-22). Event-page banner ->
  // /books/wisdom-of-proverbs -> Amazon. Metadata: {source, placement, utm_*,
  // referrer_host, product}.
  "wisdom_book_banner_viewed",
  "wisdom_book_banner_clicked",
  "wisdom_book_page_viewed",
  "wisdom_hardcover_amazon_clicked",
  "wisdom_paperback_amazon_clicked",
  "wisdom_journal_amazon_clicked",
  // A tap on any study's "buy the book" link: the Library button and, since
  // 15 Nov 2026, the strip on every study day. It was being sent by the
  // Library button from the start and refused here as an unknown event, so
  // none were ever saved.
  "study_guide_amazon_clicked",
  // The day-complete popup (components/DevotionalDayCompletionModal.tsx).
  "day_complete_popup_shown",
  "day_complete_book_shown",
  "day_complete_next_clicked",
  "day_complete_bookshelf_clicked",
  "day_complete_closed",
  // One-time "New Book Live!" popup for Proverbs members / devotional readers.
  "wisdom_book_popup_impression",
  "wisdom_book_popup_dismissed",
  "wisdom_book_popup_clicked",
  // One-time "2 New Game Modes" popup (2026-11-13). Metadata: {promotion_id, game}.
  "new_games_popup_impression",
  "new_games_popup_dismissed",
  "new_games_popup_clicked",
  "bible_lock_popup_impression",
  "bible_lock_popup_dismissed",
  "bible_lock_popup_clicked",
  "popup_shown",
  "popup_dismissed",
  "popup_cta_clicked",
  "popup_feature_adopted",
  // A study sign-up popup (lib/popups/catalog.ts, `event`). A tap is
  // popup_cta_clicked; this is the registration actually being saved.
  "popup_registration_completed",
  "popup_registration_failed",
  // New-feature usage (2026-11-13), sent by lib/featureEvents.ts and read by
  // lib/newFeaturesReport.ts for the Features tab on /admin/analytics.
  "bible_memory_opened",
  "bible_memory_verse_saved",
  "word_search_opened",
  // Bible Clue Game (2026-11-22): opened, a game dealt, each card's outcome,
  // and the finished game. Read by lib/newFeaturesReport.ts.
  // Bible Buddy Match (2026-11-22): opened, each board started / won / lost /
  // left, power-ups made and set off, hints. Read by lib/newFeaturesReport.ts.
  "match_opened",
  "match_board_started",
  "match_board_won",
  "match_board_lost",
  "match_board_left",
  "match_power_made",
  "match_power_used",
  "match_hint",
  "match_extra_moves",
  "match_session",
  "clue_game_opened",
  "clue_game_started",
  "clue_game_card",
  "clue_game_finished",
  // Bible Clue Game Beta, 90-day evaluation: study opens, rooms, Feed
  // challenges, and the "enjoyed it / want more" answer.
  "clue_game_study_opened",
  "clue_game_review_opened",
  "clue_game_room_created",
  "clue_game_room_joined",
  "clue_game_challenge_shared",
  "clue_game_challenge_opened",
  "clue_game_challenge_started",
  "clue_game_challenge_finished",
  "clue_game_feedback",
  // Room invites (2026-11-22): sent from a room, and the /play/<code> link
  // opened - often by someone with no account yet, so user_id can be null.
  "clue_game_invite_shared",
  "clue_game_invite_opened",
  // A Create Room that failed, with the status and reason, so it can be diagnosed.
  "clue_game_room_failed",
  // One-time "It starts today" popup for members who have not started (Oct 1+).
  "proverbs_launch_popup_impression",
  "proverbs_launch_popup_dismissed",
  "proverbs_launch_popup_clicked",
  // Study landing pages that are not community events: a share link lands
  // here, reads about the study and signs up. Metadata: {study, placement,
  // destination, signed_in, opened}.
  //
  // Higher Hope's two were missing from this list from the day its page
  // shipped (2026-10-24), so every call 400'd and the page launched with no
  // measurement at all. The tracker swallows the error, which is why nothing
  // looked wrong. Adding a landing page means adding its events here.
  "higher_hope_page_view",
  "higher_hope_start_click",
  "beginning_page_view",
  "beginning_start_click",
  "beginning_book_click",
  // Every study landing page built on components/library/
  // StudyShareLandingPage.tsx (2026-11-13, first: The Obedience of Abraham).
  // The study is in the metadata, so the next page needs no new entry here.
  "study_landing_page_view",
  "study_landing_start_click",
  // The companion book banner on the Genesis signup page (2026-10-28).
  // Metadata: {study, placement}.
  "genesis_book_amazon_click",
  // Daily "Day N is ready" reminder for community study members.
  "community_event_day_popup_impression",
  "community_event_day_popup_dismissed",
  "community_event_day_popup_clicked",
  // Verse of the Day system (2026-09-02). Metadata carries {date, reference,
  // background} so performance can be split by verse and by background theme.
  "votd_card_impression",
  "votd_card_click",
  "votd_read_breakdown_click",
  "votd_breakdown_open",
  "votd_breakdown_complete",
  "votd_bookmark",
  "votd_share",
  "votd_open_in_bible",
  "votd_page_view",
  // Paid text-to-speech renders and the ones the daily cap refused
  // (2026-11-02). Written server-side by lib/ttsGenerationGuard.ts, not from
  // the browser; listed here so the event names are documented in one place.
  // Metadata: {kind, client, path} or {kind, client, reason}.
  "tts_audio_generated",
  "tts_audio_blocked",
  "votd_reflection_posted",
  // Daily Verse archive + Bookmarks (2026-09-13). Metadata: {daily_verse_id, date, source}.
  "daily_verse_archive_opened",
  "daily_verse_previous_opened",
  "daily_verse_bookmarked",
  "daily_verse_unbookmarked",
  "bookmarks_page_opened",
  "bookmark_opened",
  // Wisdom of Proverbs one-time promo popup (2026-09-13). Metadata: {promotion_id, event_slug, source}.
  "wisdom_proverbs_popup_impression",
  "wisdom_proverbs_popup_dismissed",
  "wisdom_proverbs_popup_join_clicked",
  "wisdom_proverbs_popup_join_success",
  "wisdom_proverbs_popup_join_failed",
  // The Beginning of Everything invitation (2026-10-25). Its popup has sent
  // these since the day it launched, but they were never on this list, so
  // every one was refused: no clicks or closes were ever recorded for it.
  // Found on 2026-11-15 building the admin Popups tab. Same metadata.
  "beginning_popup_impression",
  "beginning_popup_dismissed",
  "beginning_popup_join_clicked",
  "beginning_popup_join_success",
  "beginning_popup_join_failed",
  // The shareable Proverbs landing page (2026-10-16). It is the one Proverbs
  // surface that reported nothing, so its first ten days of visitors could not
  // be told apart from bounces. Metadata: {event_slug, placement, signed_in}.
  "proverbs_share_page_view",
  "proverbs_share_start_click",
  // The two weekly feed nudges (2026-10-18): a prayer request on a Sunday
  // week, the poll on a Wednesday week. Metadata: {kind, week, option, poll}.
  "weekly_popup_impression",
  "weekly_popup_dismissed",
  "weekly_popup_poll_voted",
  "weekly_popup_prayer_clicked",
  // The shareable Tempting of Jesus landing page (2026-10-16), built the day the
  // study was rebased on the second edition of the book. Same shape as the
  // Proverbs pair. Metadata: {devotional_id, placement, signed_in}.
  "tempting_share_page_view",
  "tempting_share_start_click",
  // Homepage redesign (2026-09-02) - section click-throughs.
  "home_continue_plan_click",
  "home_nearby_day_click",
  "home_article_click",
  "home_see_all_click",
  "home_trivia_click",
  "home_scrambled_click",
  // The two games added to the dashboard on 15 Nov 2026.
  "home_word_search_click",
  "home_memory_click",
  "home_word_search_impression",
  "home_memory_impression",
  // Bible Buddy Match took Scrambled's place on the dashboard, 27 Nov 2026.
  "home_match_click",
  "home_match_impression",
  // The dashboard bookshelf (components/home/YourBookshelf.tsx): one event
  // for the row as shown, one per tap on a card.
  "bookshelf_shown",
  "bookshelf_card_clicked",
  "home_group_click",
  "home_trivia_impression",
  "home_scrambled_impression",
  "home_group_impression",
  "landing_page_visit",
  "clicked_start_journey",
  // The black App Store button on the landing page (2026-11-02). Metadata:
  // {clickedFrom: hero|buddies|bottom_cta, store: ios|android}. The web
  // button beside it keeps firing clicked_start_journey, so the two are
  // comparable per placement.
  "clicked_app_store",
  "started_onboarding",
  "viewed_onboarding_intro",
  "viewed_question_1",
  "viewed_question_2",
  "viewed_question_3_age",
  "viewed_question_3_focus",
  "viewed_question_4",
  "viewed_question_5",
  "completed_question_1",
  "completed_question_2",
  "completed_question_3_age",
  "completed_question_3_focus",
  "completed_question_4",
  "completed_question_5",
  "viewed_results_loading",
  "viewed_results_page",
  "reached_results_page",
  "clicked_yes_start_my_journey",
  "started_guest_journey",
  "viewed_create_account_modal",
  "opened_create_account_modal",
  "created_free_account",
  "created_account_successfully",
  // A guest entering the app. This IS a signup - see recordGuestSignup.
  "guest_account_created",
  "closed_onboarding",
  "video_played",
  "video_progress",
  "video_completed",
]);

const MASTER_ACTION_BY_EVENT: Record<string, string> = {
  landing_page_visit: "landing_page_visited",
  clicked_start_journey: "landing_cta_clicked",
  started_onboarding: "onboarding_intro_started",
  viewed_onboarding_intro: "onboarding_intro_viewed",
  completed_question_1: "onboarding_question_completed",
  completed_question_2: "onboarding_question_completed",
  completed_question_3_age: "onboarding_question_completed",
  completed_question_3_focus: "onboarding_question_completed",
  completed_question_4: "onboarding_question_completed",
  completed_question_5: "onboarding_question_completed",
  viewed_results_page: "onboarding_results_viewed",
  reached_results_page: "onboarding_results_viewed",
  clicked_yes_start_my_journey: "onboarding_journey_started",
  started_guest_journey: "onboarding_journey_started",
  closed_onboarding: "onboarding_intro_skipped",
};

function cleanText(value: unknown, fallback = "unknown") {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, 500) : fallback;
}

export async function POST(request: Request) {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!serviceKey || !url) {
    return NextResponse.json({ ok: false, error: "Server not configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const eventName = cleanText(body.event_name || body.eventName);
  if (!ALLOWED_EVENTS.has(eventName)) {
    return NextResponse.json({ ok: false, error: "Unsupported event" }, { status: 400 });
  }

  const adminSupabase = createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const sessionId = cleanText(body.session_id || body.sessionId);
  const source = cleanText(body.source, "Direct");
  const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 1000) : null;
  const pagePath = typeof body.page_path === "string" ? body.page_path.slice(0, 500) : "/";
  const metadata = typeof body.metadata === "object" && body.metadata !== null ? body.metadata : {};
  const userId = typeof body.user_id === "string" ? body.user_id : null;

  const { error } = await adminSupabase.from("landing_page_events").insert({
    event_name: eventName,
    session_id: sessionId,
    user_id: userId,
    source,
    referrer,
    page_path: pagePath,
    metadata,
  });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  const masterActionType = MASTER_ACTION_BY_EVENT[eventName];
  if (masterActionType) {
    const lowerAgent = request.headers.get("user-agent") || "";
    const isMobile = /mobile|android|iphone|ipad|ipod/i.test(lowerAgent);
    const questionMatch = eventName.match(/question_(\d)/);
    const labelParts = [
      `event=${eventName}`,
      `source=${source}`,
      questionMatch ? `question=${questionMatch[1]}` : "",
    ].filter(Boolean);
    const { error: masterActionError } = await adminSupabase.from("master_actions").insert({
      user_id: userId,
      session_id: sessionId,
      username: userId ? "Bible Buddy User" : "Anonymous Visitor",
      action_type: masterActionType,
      action_label: `BibleBuddy Funnel | ${labelParts.join(" | ")}`,
      journey_day: null,
      account_status: userId ? "guest_or_free" : "anonymous",
      device_info: {
        device: isMobile ? "mobile" : "desktop",
        userAgent: lowerAgent.slice(0, 500),
      },
      event_metadata: {
        landingEvent: eventName,
        source,
        referrer,
        pagePath,
        ...metadata,
      },
    });
    if (masterActionError) {
      console.warn("[LANDING_ANALYTICS] master_actions mirror skipped:", masterActionError.message);
    }
  }

  return NextResponse.json({ ok: true });
}
