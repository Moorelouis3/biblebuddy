import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Thoughtful replies to comments in a LIVE devotional discussion (Louis,
 * 2026-12-01). The prepared replies ("Glad this chapter gave you something to
 * chew on") acknowledge that someone commented but never answer what they
 * said. For a live Bible study the reply should.
 *
 * Only comments in a per-day discussion thread (see lib/devotionalDiscussion.ts,
 * slug "devotional-<id>-day-<n>") come here. Routine community posts keep the
 * inexpensive prepared replies.
 *
 * OFF until switched on: needs DEVOTIONAL_AI_REPLIES=1 and OPENAI_API_KEY in
 * the environment. Model: DEVOTIONAL_REPLY_MODEL (default gpt-4o-mini).
 * Replies carry no visible AI note (Louis, 2026-12-03); they are stored with is_auto. Comments that sound like crisis or
 * harm are never answered automatically: they are left for Louis.
 */

const SLUG = /^devotional-([0-9a-f-]{36})-day-(\d+)$/;

export function parseDevotionalDay(context: string): { devotionalId: string; day: number } | null {
  const match = SLUG.exec(context);
  return match ? { devotionalId: match[1], day: Number(match[2]) } : null;
}

export function devotionalAiEnabled(): boolean {
  return process.env.DEVOTIONAL_AI_REPLIES === "1" && Boolean(process.env.OPENAI_API_KEY);
}

/** Words that mean a person may be in danger or distress. Never auto-answered. */
const SENSITIVE = [
  "suicid",
  "kill myself",
  "end my life",
  "want to die",
  "self harm",
  "self-harm",
  "cut myself",
  "abuse",
  "abused",
  "molest",
  "rape",
  "overdose",
  "no reason to live",
];

export function looksSensitive(text: string): boolean {
  const lower = text.toLowerCase();
  return SENSITIVE.some((word) => lower.includes(word));
}

// Louis, 2026-12-03: no note on the replies saying they are AI-written. They stay marked is_auto in the database.
export const AI_REPLY_NOTE = "";

type DayContext = {
  devotionalTitle: string;
  dayNumber: number;
  dayTitle: string;
  scripture: string;
  teaching: string;
  question: string;
};

const dayCache = new Map<string, DayContext | null>();

async function loadDay(db: SupabaseClient, devotionalId: string, day: number): Promise<DayContext | null> {
  const key = `${devotionalId}:${day}`;
  if (dayCache.has(key)) return dayCache.get(key) ?? null;
  const [{ data: dev }, { data: row }] = await Promise.all([
    db.from("devotionals").select("title").eq("id", devotionalId).maybeSingle(),
    db
      .from("devotional_days")
      .select("day_title, devotional_text, bible_reading_book, bible_reading_chapter, bible_reading_start_verse, bible_reading_end_verse, reflection_question")
      .eq("devotional_id", devotionalId)
      .eq("day_number", day)
      .maybeSingle(),
  ]);
  if (!row) {
    dayCache.set(key, null);
    return null;
  }
  const verses =
    row.bible_reading_start_verse && row.bible_reading_end_verse
      ? `:${row.bible_reading_start_verse}-${row.bible_reading_end_verse}`
      : "";
  const context: DayContext = {
    devotionalTitle: String(dev?.title ?? "Bible study"),
    dayNumber: day,
    dayTitle: String(row.day_title ?? ""),
    scripture: `${row.bible_reading_book} ${row.bible_reading_chapter}${verses}`,
    teaching: String(row.devotional_text ?? "").slice(0, 6000),
    question: String(row.reflection_question ?? ""),
  };
  dayCache.set(key, context);
  return context;
}

const SYSTEM = `You are replying, in a Bible study discussion, to a comment from a participant. You write on behalf of Louis Moore, a pastor, as an AI-assisted reply that he has approved in general.

Write 2 to 5 sentences that respond DIRECTLY to what this person actually wrote: name their idea in your own words, then add one thing worth thinking about. Be warm, conversational and spiritually encouraging, like a teacher at the same table, never a sermon.
- Make a biblical connection only when it truly fits the day's passage.
- Ask a follow-up question only when it would naturally keep the conversation going.
- Do not repeat generic encouragement such as "great job" or "thanks for sharing".
- Do not simply agree with a wrong reading of Scripture: gently say what the passage says.
- If they share a struggle, answer with compassion first.
- NEVER invent personal experiences, memories or testimonies for Louis, and never promise outcomes for God.
- Do not mention that you are an AI inside the reply; the app adds that note.
- No emoji, no hashtags, no quotation of long Bible passages. Plain text only.`;

export type AiReply = { body: string; model: string; inputTokens: number; outputTokens: number };

export async function generateDevotionalReply(
  db: SupabaseClient,
  devotionalId: string,
  day: number,
  comment: string,
  authorName: string | null,
): Promise<AiReply | { skip: string }> {
  if (looksSensitive(comment)) return { skip: "sensitive: left for Louis" };
  const context = await loadDay(db, devotionalId, day);
  if (!context) return { skip: "day not found" };

  const model = process.env.DEVOTIONAL_REPLY_MODEL || "gpt-4o-mini";
  const user = `Study: ${context.devotionalTitle}
Day ${context.dayNumber}: ${context.dayTitle}
Scripture: ${context.scripture}
Today's teaching (for background):
${context.teaching}

Discussion question: ${context.question}

${authorName ? `${authorName} wrote` : "A participant wrote"}:
"""
${comment.trim().slice(0, 2000)}
"""

Write the reply.`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      max_tokens: 260,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: user },
      ],
    }),
  });
  if (!response.ok) return { skip: `OpenAI ${response.status}` };
  const json = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  const text = (json.choices?.[0]?.message?.content ?? "").trim();
  if (text.length < 40) return { skip: "empty reply" };
  return {
    body: text + AI_REPLY_NOTE,
    model,
    inputTokens: json.usage?.prompt_tokens ?? 0,
    outputTokens: json.usage?.completion_tokens ?? 0,
  };
}
