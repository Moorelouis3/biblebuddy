import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import webpush from "web-push";
import { apnsConfigured, sendApnsPush } from "@/lib/apnsSender";
import {
  GROUP_ERA_NOTIFICATION_TYPES,
  repairNotificationUrl,
  resolveCommunityStudyTargets,
} from "@/lib/notificationTargets";
import { localizeNotificationText } from "@/lib/i18n/notificationText";
import type { AppLanguage } from "@/lib/i18n/language";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PushJobRow = {
  id: string;
  user_id: string;
  payload: {
    title?: string;
    body?: string;
    url?: string;
    type?: string;
    notificationId?: string;
  } | null;
  attempts: number;
};

type PushSubscriptionRow = {
  id: string;
  user_id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

function cleanNotificationBody(actorName: string | null, message: string | null | undefined) {
  let body = (message || "").trim() || "sent you a new alert";

  for (let i = 0; i < 4; i += 1) {
    body = body.replace(/^\s*from bible buddy[:\s-]*/i, "").trim();

    if (actorName) {
      const actorPrefix = `${actorName} `.toLowerCase();
      if (body.toLowerCase().startsWith(actorPrefix)) {
        body = body.slice(actorName.length + 1).trim();
      }
    }
  }

  return body || "sent you a new alert";
}

function normalizePushPayload(payload: PushJobRow["payload"]) {
  const rawTitle = (payload?.title || "").trim();
  const actorName =
    rawTitle.replace(/\s+from Bible Buddy\s*$/i, "").trim() ||
    null;
  const body = cleanNotificationBody(actorName, payload?.body);
  const title = actorName || rawTitle || "Bible Buddy";

  return {
    title,
    body,
    url: payload?.url || "/dashboard",
    type: payload?.type || "notification",
    notificationId: payload?.notificationId || null,
  };
}

function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true;
  const authHeader = request.headers.get("authorization");
  return authHeader === `Bearer ${secret}`;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
  const vapidSubject = process.env.VAPID_SUBJECT || "mailto:support@mybiblebuddy.net";

  if (!supabaseUrl || !serviceKey || !vapidPublicKey || !vapidPrivateKey) {
    return NextResponse.json({ error: "Push notifications are not configured on the server." }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);

  const { data: jobs, error: jobsError } = await supabase
    .from("push_notification_jobs")
    .select("id, user_id, payload, attempts")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(50);

  if (jobsError) {
    return NextResponse.json({ error: jobsError.message }, { status: 500 });
  }

  const pendingJobs = (jobs || []) as PushJobRow[];
  if (pendingJobs.length === 0) {
    return NextResponse.json({ ok: true, processed: 0 });
  }

  /**
   * Where each of these should actually open.
   *
   * The payload's url is whatever article_slug the notifications trigger
   * wrote, and two of those routes have moved since - see
   * lib/notificationTargets.ts. The post and comment ids are already in the
   * query string the trigger built, so they are read back out of it rather
   * than joining notifications again.
   */
  const jobLinks = new Map<string, { postId: string | null; commentId: string | null }>();
  for (const job of pendingJobs) {
    const url = job.payload?.url || "";
    const query = url.includes("?") ? new URLSearchParams(url.slice(url.indexOf("?") + 1)) : null;
    jobLinks.set(job.id, { postId: query?.get("post") || null, commentId: query?.get("comment") || null });
  }
  const studyTargets = await resolveCommunityStudyTargets(
    supabase,
    [...jobLinks.values()].map((link) => link.postId),
  );

  const userIds = [...new Set(pendingJobs.map((job) => job.user_id))];
  const { data: subscriptions, error: subscriptionsError } = await supabase
    .from("push_subscriptions")
    .select("id, user_id, endpoint, p256dh, auth")
    .in("user_id", userIds);

  if (subscriptionsError) {
    return NextResponse.json({ error: subscriptionsError.message }, { status: 500 });
  }

  // Phones, as well as browsers (Louis, 2026-10-17: no notification on a new
  // DM). iOS delivers through APNs, not the Push API, so an app install has a
  // device token here and no push_subscriptions row at all.
  const tokensByUser = new Map<string, string[]>();
  if (apnsConfigured()) {
    const { data: deviceRows } = await supabase
      .from("native_push_tokens")
      .select("token, user_id")
      .in("user_id", userIds);
    for (const row of deviceRows || []) {
      const current = tokensByUser.get(row.user_id) || [];
      current.push(row.token);
      tokensByUser.set(row.user_id, current);
    }
  }

  const subsByUser = new Map<string, PushSubscriptionRow[]>();
  ((subscriptions || []) as PushSubscriptionRow[]).forEach((subscription) => {
    const current = subsByUser.get(subscription.user_id) || [];
    current.push(subscription);
    subsByUser.set(subscription.user_id, current);
  });

  /**
   * Who reads German. The language lives on the account (auth metadata,
   * lib/i18n/language.ts) and is copied to email_subscribers.locale. While
   * nobody on the list has picked German, this is one small count and no
   * account is looked up at all.
   */
  const languageByUser = new Map<string, AppLanguage>();
  const { count: germanReaders } = await supabase
    .from("email_subscribers")
    .select("email", { count: "exact", head: true })
    .eq("locale", "de");
  if (germanReaders) {
    const userIds = [...new Set(pendingJobs.map((job) => job.user_id))];
    await Promise.all(
      userIds.map(async (userId) => {
        const { data } = await supabase.auth.admin.getUserById(userId);
        if (data.user?.user_metadata?.app_language === "de") languageByUser.set(userId, "de");
      }),
    );
  }

  let processed = 0;

  for (const job of pendingJobs) {
    const userSubscriptions = subsByUser.get(job.user_id) || [];
    const normalizedPayload = normalizePushPayload(job.payload);
    const readerLanguage = languageByUser.get(job.user_id) ?? "en";
    normalizedPayload.body = localizeNotificationText(normalizedPayload.body, readerLanguage);
    const link = jobLinks.get(job.id);
    const repaired = repairNotificationUrl(
      normalizedPayload.url,
      link?.postId,
      link?.commentId,
      studyTargets,
    );
    // The repaired url is written back to the job as well, so what was sent
    // and what is on record are the same thing.
    if (repaired) normalizedPayload.url = repaired;

    /**
     * Nothing the app refuses to show is allowed to buzz a phone.
     *
     * A group-era alert with no study day behind it is not in the bell and
     * has nowhere to open, so sending it can only produce the thing Louis
     * reported: a notification that is not there when you go looking. The
     * ones that DO point at a study day were just repaired above and go out
     * as normal.
     */
    const orphanedGroupAlert =
      GROUP_ERA_NOTIFICATION_TYPES.includes(normalizedPayload.type as never) &&
      !(link?.postId && studyTargets.has(link.postId));
    if (orphanedGroupAlert) {
      await supabase
        .from("push_notification_jobs")
        .update({
          status: "skipped",
          attempts: job.attempts + 1,
          last_error: "Group-era alert with no live destination; the app does not show it either.",
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);
      processed += 1;
      continue;
    }

    const deviceTokens = tokensByUser.get(job.user_id) || [];

    if (userSubscriptions.length === 0 && deviceTokens.length === 0) {
      await supabase
        .from("push_notification_jobs")
        .update({
          status: "no_subscription",
          attempts: job.attempts + 1,
          last_error: "No active push subscriptions for this user.",
          updated_at: new Date().toISOString(),
        })
        .eq("id", job.id);
      processed += 1;
      continue;
    }

    let sentAny = false;
    let lastError: string | null = null;
    /**
     * Kept separate, and never erased (Louis, 2026-10-24).
     *
     * This is the bug that hid the real one for a fortnight. sentAny was set
     * by EITHER channel, and last_error was written as `sentAny ? null :
     * lastError` - so whenever the web subscription succeeded, the job was
     * marked "sent" and the APNs failure was thrown away. Three notifications
     * read "sent" with no error while Louis's phone showed nothing, and I
     * twice told him that proved his phone had received them. It proved only
     * that a stale Safari web-push subscription from 7 October was still
     * accepting them.
     *
     * Louis said it was the web notifications from the first hour. It was.
     */
    let apnsError: string | null = null;

    if (deviceTokens.length > 0) {
      const apns = await sendApnsPush(deviceTokens, normalizedPayload);
      if (apns.sent > 0) sentAny = true;
      if (apns.lastError) {
        lastError = apns.lastError;
        apnsError = apns.lastError;
      }
      if (apns.sent === 0 && !apns.lastError) {
        apnsError = "APNs accepted nothing and reported no error";
      }
      // A token Apple has disowned will never work again; keeping it only
      // guarantees an error on every future notification.
      for (const dead of apns.dead) {
        await supabase.from("native_push_tokens").delete().eq("token", dead);
      }
    }

    /**
     * A phone wins outright over a browser subscription.
     *
     * Louis has an app install AND a Safari web-push subscription from
     * before it existed. Sending to both means a doubled notification at
     * best, and at worst exactly what happened here: the browser one quietly
     * succeeds and nothing ever investigates the phone. Web push is for
     * people without the app.
     */
    const webTargets = deviceTokens.length > 0 ? [] : userSubscriptions;

    for (const subscription of webTargets) {
      try {
        await webpush.sendNotification(
          {
            endpoint: subscription.endpoint,
            keys: {
              p256dh: subscription.p256dh,
              auth: subscription.auth,
            },
          },
          JSON.stringify(normalizedPayload)
        );
        sentAny = true;
      } catch (error: any) {
        lastError = error?.body || error?.message || "Unknown push error";
        const statusCode = error?.statusCode;
        if (statusCode === 404 || statusCode === 410) {
          await supabase.from("push_subscriptions").delete().eq("id", subscription.id);
        }
      }
    }

    await supabase
      .from("push_notification_jobs")
      .update({
        payload: normalizedPayload,
        status: sentAny ? "sent" : "failed",
        attempts: job.attempts + 1,
        sent_at: sentAny ? new Date().toISOString() : null,
        // An APNs failure is recorded even when something else succeeded.
        // Erasing it is what made this invisible.
        last_error: apnsError ?? (sentAny ? null : lastError),
        updated_at: new Date().toISOString(),
      })
      .eq("id", job.id);

    processed += 1;
  }

  return NextResponse.json({ ok: true, processed });
}
