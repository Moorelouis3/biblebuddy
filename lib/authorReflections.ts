import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { COMMUNITY_EVENTS, isCommunityEventDayUnlocked, type CommunityEvent } from "./communityEvents";
import { discussionSlug } from "./devotionalDiscussion";
import abrahamSeed from "../data/author-reflections/obedience-of-abraham.json";

/**
 * Daily author reflections for live studies (Louis, 2026-12-01).
 *
 * Louis wrote the studies and wants to be present in every live discussion
 * without posting by hand each day. For each day of a live study there is ONE
 * top-level comment from him, drafted in advance, reviewed and approved as a
 * set, and published when that day opens.
 *
 * Reusable: a study joins by having a seed file here (day, title, question,
 * draft text) and an entry in COMMUNITY_EVENTS. Nothing else is
 * study-specific.
 *
 * Where it lives. The set (text, approval, publishing state) is kept as one file
 * per study in the private admin-analytics storage bucket (NOT through the analytics
 * snapshot helpers, which throw a file away after six hours), so Louis can edit and approve in
 * the admin page without a database change. The first read seeds it from the
 * file; after that the store is the truth.
 *
 * Exactly once. Each reflection is published under a comment id derived from
 * (study, day), so a retry, a second cron run or a restart cannot create a
 * second copy: the insert collides on the id and is skipped.
 *
 * Unattended publishing is OFF until AUTHOR_REFLECTIONS_PUBLISH=1 is set; the
 * cron route otherwise only reports what it would publish.
 */

export type ReflectionStatus = "draft" | "approved";

export type Reflection = {
  day: number;
  title: string;
  question: string;
  text: string;
  status: ReflectionStatus;
  editedAt?: string | null;
  publishedAt?: string | null;
  commentId?: string | null;
  publishError?: string | null;
};

export type ReflectionSet = { devotionalId: string; title: string; items: Reflection[] };

type Seed = { devotionalId: string; title: string; items: Array<{ day: number; title: string; question: string; text: string }> };

const SEEDS: Record<string, Seed> = {
  [(abrahamSeed as Seed).devotionalId]: abrahamSeed as Seed,
};

// Louis, 2026-12-03: nothing on his comments says AI. They are stored with is_auto in the database.
export const REFLECTION_NOTE = "";

const BUCKET = "admin-analytics";
const pathFor = (devotionalId: string) => `author-reflections/${devotionalId}.json`;

async function readStored(admin: SupabaseClient, devotionalId: string): Promise<ReflectionSet | null> {
  try {
    const { data, error } = await admin.storage.from(BUCKET).download(pathFor(devotionalId));
    if (error || !data) return null;
    return JSON.parse(await data.text()) as ReflectionSet;
  } catch {
    return null;
  }
}

async function writeStored(admin: SupabaseClient, set: ReflectionSet): Promise<void> {
  const upload = () =>
    admin.storage.from(BUCKET).upload(pathFor(set.devotionalId), JSON.stringify(set), { contentType: "application/json", upsert: true });
  let { error } = await upload();
  if (error && /bucket not found|not found/i.test(error.message)) {
    await admin.storage.createBucket(BUCKET, { public: false });
    ({ error } = await upload());
  }
  if (error) throw new Error(`Could not save reflections: ${error.message}`);
}

export function reflectionStudies(): Array<{ devotionalId: string; title: string }> {
  return Object.values(SEEDS).map((s) => ({ devotionalId: s.devotionalId, title: s.title }));
}

export async function loadReflectionSet(admin: SupabaseClient, devotionalId: string): Promise<ReflectionSet | null> {
  const stored = await readStored(admin, devotionalId);
  if (stored && Array.isArray(stored.items) && stored.items.length) return stored;
  const seed = SEEDS[devotionalId];
  if (!seed) return null;
  const fresh: ReflectionSet = {
    devotionalId,
    title: seed.title,
    items: seed.items.map((item) => ({ ...item, status: "draft" as const })),
  };
  await writeStored(admin, fresh);
  return fresh;
}

export async function saveReflectionSet(admin: SupabaseClient, set: ReflectionSet) {
  await writeStored(admin, set);
}

/** The same id every time for the same (study, day): what makes publishing idempotent. */
export function reflectionCommentId(devotionalId: string, day: number): string {
  const hex = createHash("sha1").update(`author-reflection:${devotionalId}:${day}`).digest("hex");
  const variant = ((parseInt(hex.slice(16, 18), 16) & 0x3f) | 0x80).toString(16).padStart(2, "0");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${variant}${hex.slice(18, 20)}-${hex.slice(20, 32)}`;
}

export type PublishReport = {
  devotionalId: string;
  dryRun: boolean;
  published: number[];
  alreadyPublished: number[];
  notYetOpen: number[];
  notApproved: number[];
  failed: Array<{ day: number; error: string }>;
};

/**
 * Publish every approved, unpublished reflection whose day is open. `dryRun`
 * reports without writing anything.
 */
export async function publishDueReflections(
  admin: SupabaseClient,
  louis: { id: string; name: string },
  event: CommunityEvent,
  now: Date,
  dryRun: boolean,
): Promise<PublishReport> {
  const report: PublishReport = {
    devotionalId: event.devotionalId,
    dryRun,
    published: [],
    alreadyPublished: [],
    notYetOpen: [],
    notApproved: [],
    failed: [],
  };
  const set = await loadReflectionSet(admin, event.devotionalId);
  if (!set) return report;
  let changed = false;

  for (const item of set.items) {
    if (item.publishedAt) {
      report.alreadyPublished.push(item.day);
      continue;
    }
    if (item.status !== "approved") {
      report.notApproved.push(item.day);
      continue;
    }
    if (!isCommunityEventDayUnlocked(event, item.day, now)) {
      report.notYetOpen.push(item.day);
      continue;
    }
    if (dryRun) {
      report.published.push(item.day);
      continue;
    }
    const id = reflectionCommentId(event.devotionalId, item.day);
    const { error } = await admin.from("article_comments").insert({
      id,
      article_slug: discussionSlug(event.devotionalId, item.day, "", 0),
      user_id: louis.id,
      user_name: louis.name,
      content: item.text.trim() + REFLECTION_NOTE,
      parent_id: null,
      is_auto: true,
    });
    // A collision on the id means it was already published (a retry): that is success.
    if (error && !/duplicate key|already exists|23505/i.test(error.message)) {
      item.publishError = error.message;
      report.failed.push({ day: item.day, error: error.message });
      changed = true;
      continue;
    }
    item.publishedAt = now.toISOString();
    item.commentId = id;
    item.publishError = null;
    report.published.push(item.day);
    changed = true;
  }
  if (changed) await saveReflectionSet(admin, set);
  return report;
}

export function eventForDevotional(devotionalId: string): CommunityEvent | null {
  return COMMUNITY_EVENTS.find((event) => event.devotionalId === devotionalId) ?? null;
}
