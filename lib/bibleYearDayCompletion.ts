import { supabase } from "./supabaseClient";
import { ACTION_TYPE } from "./actionTypes";
import { CORE_STUDY_IS_FREE } from "./accessPolicy";
import { GENESIS_BIBLE_IN_ONE_YEAR_SERIES } from "./bibleInOneYearPlan";
import { markChapterDone } from "./readingProgress";
import { getBibleBuddyLocalDayKey } from "./louisDailyFlow";
import { askForReviewAfter } from "./askForReview";

/**
 * Finishing a Bible in One Year day from the study-guide day page
 * (app/library/[id]/day/[day]).
 *
 * This writes exactly what the older day view in DashboardJourneyExperience
 * writes when a card is finished - same table row, same covered chapters,
 * same master_actions labels - so a day done here is done in both places and
 * for the streak, XP and Bible Lock, which all read those rows. The older view
 * keeps its copy of this logic inline (it is entangled with that screen's
 * state); the labels below are kept identical on purpose. Change one, change
 * both.
 */

export type BibleYearCard = "reading" | "study_notes" | "trivia" | "reflection";

const CARD_ACTION = {
  reading: { type: ACTION_TYPE.bible_in_one_year_reading_completed, number: 1, title: "Audio Lesson" },
  trivia: { type: ACTION_TYPE.bible_in_one_year_trivia_completed, number: 3, title: "Trivia" },
  reflection: { type: ACTION_TYPE.bible_in_one_year_reflection_completed, number: 4, title: "Discussion" },
} as const;

async function username(): Promise<string> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const meta = user?.user_metadata || {};
  return meta.firstName || meta.first_name || (user?.email ? user.email.split("@")[0] : null) || "User";
}

async function bumpTotalActions(userId: string) {
  const nowIso = new Date().toISOString();
  const { data: current, error } = await supabase
    .from("profile_stats")
    .select("total_actions")
    .eq("user_id", userId)
    .maybeSingle();
  if (error && error.code !== "PGRST116") return;
  const updates = {
    user_id: userId,
    total_actions: Number(current?.total_actions || 0) + 1,
    last_active_at: nowIso,
    last_active_date: getBibleBuddyLocalDayKey(),
    updated_at: nowIso,
  };
  if (current) await supabase.from("profile_stats").update(updates).eq("user_id", userId);
  else await supabase.from("profile_stats").upsert(updates, { onConflict: "user_id" });
}

async function logOnce(userId: string, row: { action_type: string; action_label: string; journey_day: number; event_metadata: Record<string, unknown> }) {
  const { data, error } = await supabase
    .from("master_actions")
    .select("id")
    .eq("user_id", userId)
    .eq("action_type", row.action_type)
    .eq("action_label", row.action_label)
    .limit(1);
  if (error) throw error;
  if (data && data.length > 0) return;
  const { error: insertError } = await supabase.from("master_actions").insert({
    user_id: userId,
    username: await username(),
    account_status: CORE_STUDY_IS_FREE ? "pro" : "free_or_guest",
    ...row,
  });
  if (insertError) throw insertError;
  await bumpTotalActions(userId);
}

/** Mark one card of a day finished. A day counts as done when "reading" is. */
export async function completeBibleYearDayCard(
  userId: string,
  dayNumber: number,
  card: BibleYearCard,
  alreadyDone: Partial<Record<BibleYearCard, boolean>> = {},
): Promise<void> {
  const day = GENESIS_BIBLE_IN_ONE_YEAR_SERIES.find((d) => d.dayNumber === dayNumber);
  if (!day) return;
  const occurredAt = new Date().toISOString();

  // Chapters must actually save before the day gets marked done. They used to
  // save after, with failures swallowed by allSettled - so a reader could see
  // "day complete" while one chapter silently never reached completed_chapters,
  // leaving it locked forever in the regular Bible reader (reported on day 68
  // / 1 Samuel 1).
  if (card === "reading") {
    const chapters = Array.from(
      new Map(day.readings.map((r) => [`${r.book.toLowerCase()}:${r.chapter}`, r])).values(),
    );
    await Promise.all(chapters.map((r) => markChapterDone(userId, r.book, r.chapter)));
  }

  const payload: Record<string, unknown> = { user_id: userId, day_number: dayNumber, [`${card}_completed`]: true };
  let { error } = await supabase.from("bible_year_day_progress").upsert(payload, { onConflict: "user_id,day_number" });
  if (error && /study_notes_completed/i.test(error.message || "")) {
    delete payload.study_notes_completed;
    ({ error } = await supabase.from("bible_year_day_progress").upsert(payload, { onConflict: "user_id,day_number" }));
  }
  if (error) throw error;

  if (card === "reading") {
    // The day is finished: its chapters count as read, and the profile's
    // chapter total follows.
    const { count } = await supabase
      .from("completed_chapters")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);
    await supabase
      .from("profile_stats")
      .upsert({ user_id: userId, chapters_completed_count: count || 0, updated_at: occurredAt }, { onConflict: "user_id" });

    if (alreadyDone.reading !== true) {
      const cfg = CARD_ACTION.reading;
      await logOnce(userId, {
        action_type: cfg.type,
        action_label: `Day ${dayNumber} Task ${cfg.number} finished - ${cfg.title}`,
        journey_day: dayNumber,
        event_metadata: {
          plan: "bible_in_one_year",
          task: "reading",
          taskNumber: cfg.number,
          taskTitle: cfg.title,
          taskStatus: "finished",
          canonicalEventName: `day_${dayNumber}_task_${cfg.number}_finished`,
          dayNumber,
          dayTitle: day.title,
          occurredAt,
        },
      });
      await logOnce(userId, {
        action_type: ACTION_TYPE.bible_in_one_year_day_completed,
        action_label: `Bible in One Year Day ${dayNumber} Completed: ${day.title}`,
        journey_day: dayNumber,
        event_metadata: {
          plan: "bible_in_one_year",
          dayNumber,
          dayTitle: day.title,
          status: "finished",
          completedCards: ["reading", "study_notes", "trivia", "reflection"],
          occurredAt,
        },
      });
      // Day 7 and beyond can be a store-review moment (rules in appReviewPrompt).
      askForReviewAfter("bible_year_day_completed", dayNumber);
      if (typeof window !== "undefined") {
        // AppShell offers "remind me when the next day is ready" on this.
        window.dispatchEvent(
          new CustomEvent("bb:bible-day-completed", { detail: { completedDay: dayNumber, nextDay: Math.min(365, dayNumber + 1) } }),
        );
      }
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bb:bible-year-progress-updated", { detail: { dayNumber } }));
  }
}
