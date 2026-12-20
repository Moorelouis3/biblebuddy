"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef, useCallback } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabaseClient";
import { syncNotesCount, shouldSyncNotesCount } from "../lib/syncNotesCount";
// Side-effect import: registers the beforeinstallprompt/appinstalled listeners
// at bundle load, before React hydrates, so the early Chrome event isn't missed.
import "../hooks/useInstallPrompt";
import { clearCapturedInstallPrompt, useInstallPrompt } from "../hooks/useInstallPrompt";
import {
  openAppStore,
  recordAppInstalled,
  recordInstallAskShown,
  shouldOfferAppStore,
  shouldShowInstallBanner,
} from "./HomeInstallBanner";
import { getInstallEnvironment } from "../lib/installEnvironment";
import InstallIOSSheet from "./InstallIOSSheet";
import { isNativeApp } from "../lib/nativeApp";
import { signupSurface } from "../lib/appDownload";
import { recordNativeAppUse } from "../lib/nativeUsage";
import AppStorePopup from "./AppStorePopup";
import AndroidBetaPopup from "./AndroidBetaPopup";
import DeletionCancelledNotice from "./DeletionCancelledNotice";
import BibleLockWatcher from "./BibleLockWatcher";
import BibleLockLiftedToast from "./BibleLockLiftedToast";
import BibleLockBanner from "./home/BibleLockBanner";
import { recordPendingTermsAcceptance } from "../lib/termsAcceptance";
import { syncChaptersCount, shouldSyncChaptersCount } from "../lib/syncChaptersCount";
import { trackUserActivity } from "../lib/trackUserActivity";
import { readShareLandingReferral } from "../lib/shareLandingReferral";
import { recalculateTotalActions } from "../lib/recalculateTotalActions";
import { syncCurrentStreakToProfileStats } from "../lib/profileStats";
import { FeatureRenderPriorityProvider } from "./FeatureRenderPriorityContext";
import { getDailyRecommendation, type DailyRecommendation } from "../lib/dailyRecommendation";
import { LouisAvatar } from "./LouisAvatar";
import { SELECTED_BUDDY_STORAGE_KEY, getBuddyAvatar, normalizeBuddyAvatarId, type BuddyAvatarId } from "../lib/buddyAvatars";
import { normalizeCustomMemberBadge } from "../lib/userBadges";
import { BIBLE_COVER_EVENT, isCoverExcludedPath, normalizeBibleCoverId, readBibleCover, setBibleCover } from "../lib/bibleCovers";
import ProfileCompletionGate, { useProfileGateBlocking } from "./ProfileCompletionGate";
import { useAccountGate } from "./AccountRequiredModal";
import { isChurchGuestUser } from "../lib/churchGuest";
import { extractLegacyDirectMessageAction } from "../lib/directMessageActions";
import {
  GROUP_ERA_NOTIFICATION_TYPES,
  communityStudyDiscussionPath,
  resolveCommunityStudyTargets,
  type CommunityStudyTarget,
} from "../lib/notificationTargets";
import BibleStudyBreadcrumb from "./BibleStudyBreadcrumb";
import BottomNav from "./BottomNav";
import PopupCoordinator from "./popups/PopupCoordinator";
import ReportProblemCard from "./ReportProblemCard";
import { APP_NAV_ITEMS, buildBreadcrumbs, isNavItemActive } from "../lib/appNavigation";
import {
  applyAppThemeToDocument,
  cacheAppThemeForUser,
  clearPendingAppThemeSync,
  getAppTheme,
  normalizeAppThemeId,
  readCachedAppTheme,
  shouldPreferCachedAppTheme,
  type AppThemeId,
} from "../lib/appThemes";
import { preloadImage, scheduleIdleWork, syncPerformanceModeToDocument } from "../lib/appPerformance";
import type { BuddyCelebrationUser } from "./BuddyCelebrationModal";
import UserBadge from "./UserBadge";
import StreakFlameBadge from "./StreakFlameBadge";
import StreakFlameEmoji from "./StreakFlameEmoji";
import AppLoadingScreen from "./AppLoadingScreen";
import { ACTION_TYPE } from "../lib/actionTypes";
import { trackNavigationActionOnce } from "../lib/navigationActionTracker";
import { ACTIVE_STREAK_FLAME_STORAGE_KEY, normalizeFlameCosmeticId, persistActiveStreakFlame, type FlameCosmeticId } from "../lib/flameCosmetics";
import { getActivePopupFromQueue, markPopupShown, POPUP_QUEUE_PRIORITIES, type PopupQueueItem } from "../lib/popupQueue";
import { BIRTHDAY_HAT_SRC, isBirthdayWindow, msUntilBirthdayChange } from "../lib/birthday";
import { OPEN_REVIEW_FORM_EVENT } from "../lib/reviewForm";
import { localizeNotificationText } from "@/lib/i18n/notificationText";
import { useT } from "../lib/i18n/useT";
import GermanBetaBadge from "./i18n/GermanBetaBadge";
import {
  clearPendingSignupAttribution,
  getSignupAttributionFromBrowser,
  readPendingSignupAttribution,
  type SignupAttribution,
} from "../lib/signupAttribution";
const ConversationPage = dynamic(() => import("../app/messages/[conversationId]/page"), { ssr: false });

const FeedbackModal = dynamic(() => import("./FeedbackModal").then((mod) => mod.FeedbackModal), {
  ssr: false,
});
const ContactUsModal = dynamic(() => import("./ContactUsModal").then((mod) => mod.ContactUsModal), {
  ssr: false,
});
const NewMessageAlert = dynamic(() => import("./NewMessageAlert").then((mod) => mod.NewMessageAlert), {
  ssr: false,
});
const DailyRecommendationModal = dynamic(() => import("./DailyRecommendationModal"), {
  ssr: false,
});
const BuddyCelebrationModal = dynamic(
  () => import("./BuddyCelebrationModal").then((mod) => mod.BuddyCelebrationModal),
  { ssr: false },
);

// "/app" is the native shell's front door - a signed-out welcome screen that
// must not wear the app chrome (bottom nav, header, popups) around it.
// "/de" is the landing page in German and "/impressum" its legal notice: no app header, same as "/".
const HIDDEN_ROUTES = ["/", "/de", "/impressum", "/app", "/login", "/signup", "/reset-password", "/privacy", "/terms", "/contact", "/community-guidelines", "/delete-account"];
// How long the dashboard splash may hide the app chrome before the shell shows
// it regardless. HomeScreen reports itself loaded on mount, so the normal path
// resolves in milliseconds and never reaches this; it only bites when nothing
// reports at all. See the watchdog effect for why that happens.
const DASHBOARD_CHROME_REVEAL_MS = 2500;
const DAILY_RECOMMENDATIONS_ENABLED = false;
const AUTOMATIC_FEEDBACK_POPUPS_ENABLED = false;
const AUTOMATIC_STREAK_RESCUE_POPUPS_ENABLED = false;
const PENDING_REFERRER_STORAGE_KEY = "bb:pending-referrer-user-id";

/**
 * Everything the group ever wrote, which the bell no longer shows at all.
 *
 * Louis, 2026-10-18: "I don't want any alerts from the group to show to
 * anyone, no one should be able to go there. It's the feed now, with the
 * Community tab, the new spot for all users at once."
 *
 * So this is not a noise filter any more, it is a closed door. Every type
 * here was written by the group or its weekly series, and tapping one could
 * only ever lead back into a room that is no longer part of the app. There
 * is nowhere good to send them, so they are not shown.
 *
 * What that leaves in the bell: direct messages, buddy requests, bug
 * updates, the daily reading reminder, and the feed's own alerts - somebody
 * liked or replied to YOUR post - which carry feed ids and open the post.
 *
 * The rows themselves are gone: 13,387 of them deleted on 2026-10-18 once
 * Louis said so - "delete them, I'm not going back, the next time we do
 * groups it will be users creating their own, Skool type thing."
 *
 * ONE EXCEPTION, FOUND 2026-10-25. The community study's daily posts are
 * group posts, so its alerts carry these types too, and a blanket hide threw
 * them away while push kept delivering them to people's phones. The list
 * itself now lives in lib/notificationTargets.ts as
 * GROUP_ERA_NOTIFICATION_TYPES, and the rule is no longer "never show" but
 * "show only if the post is a study day, and open that day" - everything
 * else still lands where nobody sees it.
 */

/**
 * Alerts about a post in the feed.
 *
 * Only the feed's own types. The group's used to be in here too, routed to
 * the feed and then, when the feed could not find their posts, to the group
 * thread - which was the wrong answer twice over (Louis: "I don't want it to
 * open the group, the group is gone"). They are not shown at all now, so
 * there is nothing for this list to catch.
 */
const FEED_NOTIFICATION_TYPES = [
  "feed_post_liked",
  "feed_post_commented",
  "feed_post_replied",
  "feed_comment_liked",
];

/**
 * Tells an already-open feed which post to go to.
 *
 * Louis, 2026-10-18: "I click it and it takes me to the feed page but nothing
 * happens - we spent a lot of time on this in the group, the alert needs to
 * show the exact post."
 *
 * Pushing /bb-feed?post=… is not enough on its own. If the feed is the page
 * you are already on, Next keeps the component mounted and only the query
 * string changes, so the effect that reads it on mount never runs again -
 * the URL updates and the screen does not. The group solved this with an
 * event, and this is the same answer for the feed.
 */
export const FEED_OPEN_POST_EVENT = "bb:feed-open-post";
function isOwnerEmail(email: string | null | undefined) {
  return email?.toLowerCase() === "moorelouis3@gmail.com";
}

/**
 * A reply notification on a chapter's reading discussion (the task used both
 * on /bible/<book>/<chapter> and inside a devotional day) carries the
 * discussion's storage key as its article_slug - "bible-chapter-proverbs-15"
 * - not a page path, because that key is shared by whichever screen the
 * reader is on. Routing straight to it 404s, which is why tapping the bell
 * for one of these never lands anywhere (reported 2026-10-19). Resolve it to
 * the actual chapter page instead.
 */
function chapterDiscussionSlugToPath(slug: string | null | undefined): string | null {
  const match = /^bible-chapter-(.+)-(\d+)$/.exec(slug ?? "");
  if (!match) return null;
  const book = match[1].replace(/-/g, " ");
  const chapter = match[2];
  return `/bible/${encodeURIComponent(book)}/${chapter}`;
}

function isMissingSignupAttributionColumn(error: { message?: string } | null | undefined) {
  return /signup_source|signup_source_detail|signup_referrer_url|signup_landing_session_id|signup_utm_source|signup_utm_medium|signup_utm_campaign|signup_source_recorded_at|schema cache|column/i.test(
    error?.message || "",
  );
}

function getCurrentSignupAttribution() {
  return readPendingSignupAttribution() || getSignupAttributionFromBrowser();
}

/**
 * A name we are willing to save on a profile.
 *
 * This function used to be called with `username || "Bible Buddy User"`, and
 * it writes display_name AND username, so an OAuth signup that reached here
 * before the username had loaded was stamped with that placeholder for good.
 * 325 profiles ended up carrying it, and it is what the community feed shows
 * next to their activity (Louis, 2026-11-13). The placeholder is worse than
 * no name at all: the feed already falls back to "Bible Buddy" on an empty
 * name, and ProfileCompletionGate requires a real one before the app opens -
 * using the shared placeholder rule in lib/profileCompleteness.ts.
 *
 * So: save a real name or save nothing.
 */
function usableName(candidate: string | null | undefined): string | null {
  const trimmed = (candidate || "").trim();
  if (!trimmed) return null;
  // "Bible Buddy" is absent on purpose: it is the real name of
  // bible-buddy@mybiblebuddy.net, the account that posts the Verse of the Day.
  if (/^(bible buddy user|user|new user|guest|anonymous)$/i.test(trimmed)) return null;
  return trimmed;
}

async function saveSignupAttributionForUser(
  currentUserId: string,
  displayName: string | null,
  attribution: SignupAttribution = getCurrentSignupAttribution(),
) {
  const nowIso = new Date().toISOString();
  const realName = usableName(displayName);
  const basePayload = {
    user_id: currentUserId,
    // Omitted entirely when we have no real name, so the upsert leaves the
    // column alone rather than writing a placeholder over it.
    ...(realName ? { display_name: realName, username: realName } : {}),
    app_theme: "light",
    traffic_source: attribution.source,
    // Same fix as app/signup/page.tsx (2026-10-23), and it has to be in both:
    // this is the path an OAuth and native Apple/Google sign-in takes, which
    // is where a large share of signups actually come from. Both call sites
    // below are account setup for a NEW account, so "registered" is always
    // right here - a guest never reaches this function.
    account_type: "registered",
  };
  const fullPayload = {
    ...basePayload,
    signup_source: attribution.source,
    signup_source_detail: attribution.sourceDetail,
    signup_referrer_url: attribution.referrerUrl,
    signup_landing_session_id: attribution.landingSessionId,
    signup_utm_source: attribution.utmSource,
    signup_utm_medium: attribution.utmMedium,
    signup_utm_campaign: attribution.utmCampaign,
    signup_first_touch_source: attribution.firstTouchSource,
    signup_first_touch_referrer: attribution.firstTouchReferrer,
    signup_source_recorded_at: nowIso,
  };

  let { error } = await supabase.from("profile_stats").upsert(fullPayload, { onConflict: "user_id" });
  if (error && isMissingSignupAttributionColumn(error)) {
    const fallback = await supabase.from("profile_stats").upsert(basePayload, { onConflict: "user_id" });
    error = fallback.error;
  }

  if (error) {
    console.warn("[SIGNUP_ATTRIBUTION] Profile source save skipped:", error.message);
  }
}

function normalizeLandingGoalForProfile(goal: string | null | undefined) {
  if (goal === "Understand the Bible better") return "understand_bible";
  if (goal === "Grow closer to God") return "grow_closer_to_god";
  if (goal === "Study with other believers") return "study_with_buddies";
  return "build_consistency";
}

function normalizeLandingExperienceForProfile(experience: string | null | undefined) {
  if (experience === "I'm just getting started") return "brand_new";
  if (experience === "Less than 1 year") return "beginner";
  if (experience === "1-3 years") return "intermediate";
  return "experienced";
}

function normalizeFirstLoginExperienceForProfile(experience: string | null | undefined) {
  if (experience === "beginner") return "brand_new";
  if (experience === "intermediate") return "beginner";
  if (experience === "advanced") return "intermediate";
  return "experienced";
}

function normalizeFirstLoginGoalForProfile(goal: string | null | undefined) {
  if (goal === "understanding") return "understand_bible";
  if (goal === "completion") return "finish_bible";
  if (goal === "spiritual_growth") return "grow_closer_to_god";
  return "build_consistency";
}

function formatFirstLoginExperienceLabel(experience: string | null | undefined) {
  if (experience === "beginner") return "I'm brand new";
  if (experience === "intermediate") return "I've read some of the Bible";
  if (experience === "advanced") return "I've read most of it";
  return "I've finished the Bible before";
}

function formatFirstLoginGoalLabel(goal: string | null | undefined) {
  if (goal === "understanding") return "Understand the Bible better";
  if (goal === "completion") return "Finish the Bible";
  if (goal === "spiritual_growth") return "Grow closer to God";
  return "Build a daily habit";
}

function isMissingStudyNotesCompletedColumn(error: { message?: string | null } | null | undefined) {
  return /study_notes_completed/i.test(error?.message || "");
}

function getAppShellLocalDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getLocalSkinLockedFlame(): FlameCosmeticId | null {
  return null;
}

function isSupabaseEmailConfirmed(user: { email_confirmed_at?: string | null; confirmed_at?: string | null } | null | undefined) {
  return Boolean(user?.email_confirmed_at || user?.confirmed_at);
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}

async function runBackgroundSessionSync(currentUserId: string) {
  await trackUserActivity(currentUserId);

  const tasks: Promise<unknown>[] = [
    recalculateTotalActions(currentUserId),
    syncCurrentStreakToProfileStats(currentUserId),
  ];

  if (shouldSyncNotesCount(currentUserId)) {
    console.log("[APPSHELL] Syncing notes count in background");
    tasks.push(syncNotesCount(currentUserId));
  }

  if (shouldSyncChaptersCount(currentUserId)) {
    console.log("[APPSHELL] Syncing chapters count in background");
    tasks.push(syncChaptersCount(currentUserId));
  }

  await Promise.allSettled(tasks);
}

async function applyPendingInviteLink(currentUserId: string) {
  if (typeof window === "undefined") return;

  const referrerUserId = window.localStorage.getItem(PENDING_REFERRER_STORAGE_KEY)?.trim();
  if (!referrerUserId || referrerUserId === currentUserId) {
    if (referrerUserId === currentUserId) window.localStorage.removeItem(PENDING_REFERRER_STORAGE_KEY);
    return;
  }

  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    const response = await fetch("/api/ambassador/apply-code", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ referrerUserId }),
    });

    if (response.ok) {
      window.localStorage.removeItem(PENDING_REFERRER_STORAGE_KEY);
    }
  } catch (error) {
    console.warn("[BUDDY_REWARDS] Invite attribution skipped:", error);
  }
}

function browserHasSupabaseAuthCookie() {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((cookie) => {
    const name = cookie.trim().split("=")[0] || "";
    return name.startsWith("sb-") && name.includes("auth-token");
  });
}

// supabase-js serializes getSession()/refreshSession() across tabs with an
// exclusive Web Lock keyed on the auth storage key. If a backgrounded or
// discarded tab dies mid-refresh, that lock can be left held forever,
// permanently hanging getSession() in every other tab (including brand new
// ones) until the browser restarts. withTimeout keeps a stuck lock in one
// tab from freezing the whole app shell on this one instead of resolving.
function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    promise.then(
      (value) => { window.clearTimeout(timer); resolve(value); },
      (error) => { window.clearTimeout(timer); reject(error); },
    );
  });
}

async function getSessionWithRefreshGrace() {
  const { data } = await withTimeout(supabase.auth.getSession(), 8000, "supabase.auth.getSession()");
  if (data.session || !browserHasSupabaseAuthCookie()) {
    return data.session;
  }

  await new Promise((resolve) => window.setTimeout(resolve, 400));
  const { data: retryData } = await withTimeout(supabase.auth.getSession(), 8000, "supabase.auth.getSession() retry");
  return retryData.session;
}

/**
 * The profile menu's rows and headings (Louis, 2026-10-25: "when you click the
 * profile picture, there's a lot of stuff. It should be in more order").
 *
 * It had grown to fourteen rows in one flat run - some wearing an emoji, some
 * not, Logout the only thing a divider separated - because every feature that
 * lost its place in the bottom bar landed here. These two components give it
 * one shape instead: an icon column so the labels line up whatever is in the
 * list, and headings with dividers so You / App / Help / Admin read as four
 * short lists rather than one long one.
 *
 * The container also scrolls now. With the admin rows showing, the menu is
 * fourteen items tall, which ran off the bottom of a 375x812 phone and put
 * Logout somewhere unreachable.
 */
type ProfileMenuRowProps = {
  /** Decorative - hidden from screen readers, there to align the labels. */
  icon: string;
  label: string;
  /** A link row; leave it out for a row that runs an action instead. */
  href?: string;
  active?: boolean;
  badge?: string;
  onSelect: () => void;
};

function ProfileMenuRow({ icon, label, href, active, badge, onSelect }: ProfileMenuRowProps) {
  const className = `flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors ${
    active ? "bg-sky-100 font-medium text-black" : "text-gray-700 hover:bg-gray-100"
  }`;

  const body = (
    <>
      <span aria-hidden="true" className="w-5 shrink-0 text-center text-base leading-none">
        {icon}
      </span>
      <span className="flex-1 truncate">{label}</span>
      {badge ? (
        <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white shadow-sm animate-pulse">
          {badge}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onSelect} className={className}>
        {body}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSelect} className={className}>
      {body}
    </button>
  );
}

function ProfileMenuHeading({ children }: { children: string }) {
  return (
    <div className="px-4 pb-1 pt-2 text-[10px] font-black uppercase tracking-wider text-gray-400">
      {children}
    </div>
  );
}


export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();

  // When loaded inside an iframe (group hub embed), skip the shell entirely
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [dashboardFullscreenLoading, setDashboardFullscreenLoading] = useState(Boolean(pathname?.startsWith("/dashboard")));
  const [appShellBooting, setAppShellBooting] = useState(Boolean(pathname?.startsWith("/dashboard")));
  useEffect(() => {
    try { setIsEmbedded(window.self !== window.top); } catch { setIsEmbedded(true); }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isDashboardRoute = Boolean(pathname?.startsWith("/dashboard"));
    setDashboardFullscreenLoading(isDashboardRoute);
    if (!isDashboardRoute) {
      setDashboardFullscreenLoading(false);
      return;
    }

    const handleDashboardLoaderState = (event: Event) => {
      const customEvent = event as CustomEvent<{ loading?: boolean }>;
      setDashboardFullscreenLoading(Boolean(customEvent.detail?.loading));
    };

    setDashboardFullscreenLoading(true);
    window.addEventListener("bb:dashboard-loader-state", handleDashboardLoaderState as EventListener);
    return () => {
      window.removeEventListener("bb:dashboard-loader-state", handleDashboardLoaderState as EventListener);
    };
  }, [pathname]);

  /**
   * The header is hidden on /dashboard until something dispatches
   * bb:dashboard-loader-state with loading:false. Exactly two components ever
   * send it - HomeScreen and BibleYearJourneyDashboard - so any route into
   * /dashboard that does not mount one of them leaves the top header, the
   * alerts, the messages and the profile picture gone for good. That is not
   * hypothetical: it is what "Bring the top header back and stop the double
   * bottom menu" fixed on 2026-08-31, and app/dashboard/page.tsx still returns
   * null for every group- and plan-shaped URL while it redirects.
   *
   * So the splash keeps its say, but it no longer gets the last word. If
   * nothing reports the dashboard loaded within the timeout, the chrome comes
   * back anyway. The failure mode flips from "header gone until reload" to
   * "header appears a beat late", which is the one worth having.
   *
   * Re-armed whenever the flag goes true, so a real loading state later still
   * gets its own watchdog.
   */
  useEffect(() => {
    if (typeof window === "undefined" || !dashboardFullscreenLoading) return;
    const revealTimer = window.setTimeout(() => {
      setDashboardFullscreenLoading(false);
    }, DASHBOARD_CHROME_REVEAL_MS);
    return () => window.clearTimeout(revealTimer);
  }, [dashboardFullscreenLoading]);

  useEffect(() => {
    function loadSelectedBuddy(event?: Event) {
      if (typeof window === "undefined") return;
      const detailBuddyId = (event as CustomEvent<{ buddyId?: string }> | undefined)?.detail?.buddyId;
      let storedBuddyId: string | null = null;
      try {
        storedBuddyId = window.localStorage.getItem(SELECTED_BUDDY_STORAGE_KEY);
      } catch {
        // Storage blocked (e.g. private browsing) - fall back to no stored buddy.
      }
      if (detailBuddyId || storedBuddyId) {
        const buddyId = normalizeBuddyAvatarId(detailBuddyId || storedBuddyId);
        setSelectedBuddyId(buddyId);
        preloadImage(getBuddyAvatar(buddyId).profileImage, "high");
      } else {
        setSelectedBuddyId(null);
      }
    }

    loadSelectedBuddy();
    window.addEventListener("bb:selected-buddy-avatar-changed", loadSelectedBuddy);
    window.addEventListener("storage", loadSelectedBuddy);
    return () => {
      window.removeEventListener("bb:selected-buddy-avatar-changed", loadSelectedBuddy);
      window.removeEventListener("storage", loadSelectedBuddy);
    };
  }, []);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAnonymousGuest, setIsAnonymousGuest] = useState(false);
  const [guestLogoutWarningOpen, setGuestLogoutWarningOpen] = useState(false);
  // "Save my progress" on the guest log-out warning opens the one account
  // form right here: name, email + password and a picture, kept on the same
  // user so nothing is lost (Louis, 2026-12-20).
  const { ensureFullAccount: saveGuestProgress, accountGateModal: saveProgressModal } = useAccountGate("save your progress");
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(true);
  const [showEmailConfirmationGate, setShowEmailConfirmationGate] = useState(false);
  const [resendConfirmationLoading, setResendConfirmationLoading] = useState(false);
  const [resendConfirmationMessage, setResendConfirmationMessage] = useState<string | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const closeProfileMenu = () => setIsProfileMenuOpen(false);
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  /**
   * The birthday hat (lib/birthday.ts). Decided after mount, never during the
   * server render, so the page cannot hydrate with one header and switch to
   * another. A tab left open across a boundary flips by itself: one timer to
   * the next start or end, no polling.
   */
  const [isBirthday, setIsBirthday] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const check = () => {
      setIsBirthday(isBirthdayWindow());
      const wait = msUntilBirthdayChange();
      // setTimeout overflows past ~24.8 days; re-check then instead.
      if (wait !== null) timer = setTimeout(check, Math.min(wait + 1000, 2_000_000_000));
    };
    check();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);
  const navMenuRef = useRef<HTMLDivElement>(null);
  const [isDashboardStoreOpen, setIsDashboardStoreOpen] = useState(false);
  const [appThemeId, setAppThemeId] = useState<AppThemeId>(() => {
    if (typeof window === "undefined") return "light";
    return readCachedAppTheme(null);
  });
  const [selectedBuddyId, setSelectedBuddyId] = useState<BuddyAvatarId | null>(null);
  const selectedBuddy = selectedBuddyId ? getBuddyAvatar(selectedBuddyId) : null;
  
  // Feedback system state
  const [userId, setUserId] = useState<string | null>(null);
  const [username, setUsername] = useState<string>("");
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackFromReviewTap, setFeedbackFromReviewTap] = useState(false);
  // A tap on "Leave us a review" on the web (lib/reviewForm.ts) opens the
  // same form. Only on a tap: the automatic feedback popup stays off.
  useEffect(() => {
    const openForm = () => {
      setFeedbackFromReviewTap(true);
      setShowFeedbackModal(true);
    };
    window.addEventListener(OPEN_REVIEW_FORM_EVENT, openForm);
    return () => window.removeEventListener(OPEN_REVIEW_FORM_EVENT, openForm);
  }, []);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [feedbackChecked, setFeedbackChecked] = useState(false);
  
  // Contact Us modal state
  const [showContactUsModal, setShowContactUsModal] = useState(false);
  
  // True while the mandatory profile step (ProfileCompletionGate) is up, so no
  // popup stacks on top of it. Replaced the old showFullNameModal, whose check
  // had been reduced to "always false" and was never called (2026-11-19).
  const showFullNameModal = useProfileGateBlocking();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const resolvedTheme = readCachedAppTheme(userId);
    setAppThemeId(resolvedTheme);
    applyAppThemeToDocument(resolvedTheme);
    let storedBuddyIdForPreload: string | null = null;
    try {
      storedBuddyIdForPreload = window.localStorage.getItem(SELECTED_BUDDY_STORAGE_KEY);
    } catch {
      // Storage blocked (e.g. private browsing) - fall back to the default buddy.
    }
    preloadImage(getBuddyAvatar(normalizeBuddyAvatarId(storedBuddyIdForPreload)).profileImage, "high");
    syncPerformanceModeToDocument();

    const handleVisibilityChange = () => syncPerformanceModeToDocument();
    const handleMotionChange = () => syncPerformanceModeToDocument();
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener?.("change", handleMotionChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    function handleStreakFlameChanged(event: Event) {
      const customEvent = event as CustomEvent<{ flameId?: string }>;
      const skinLockedFlame = getLocalSkinLockedFlame();
      let storedFlameId: string | null = null;
      try {
        storedFlameId = window.localStorage.getItem(ACTIVE_STREAK_FLAME_STORAGE_KEY);
      } catch {
        // Storage blocked (e.g. private browsing) - fall back to no stored flame.
      }
      const nextFlameId = skinLockedFlame ?? normalizeFlameCosmeticId(
        customEvent.detail?.flameId || storedFlameId,
      );
      persistActiveStreakFlame(nextFlameId);
      setHeaderSelectedFlame(nextFlameId);
    }

    handleStreakFlameChanged(new CustomEvent("bb:streak-flame-changed"));
    window.addEventListener("bb:streak-flame-changed", handleStreakFlameChanged);
    window.addEventListener("storage", handleStreakFlameChanged);
    return () => {
      window.removeEventListener("bb:streak-flame-changed", handleStreakFlameChanged);
      window.removeEventListener("storage", handleStreakFlameChanged);
    };
  }, []);

  // Bible Covers (lib/bibleCovers.ts). Putting one on or off re-runs the theme
  // code, which writes the cover's tokens or the theme's alone. Until the
  // cover picker lands in Settings, ?cover=winter-cabin / ?cover=none switches
  // it on this device (for review, 2026-11-21).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reapply = () => applyAppThemeToDocument(readCachedAppTheme(userId));
    window.addEventListener(BIBLE_COVER_EVENT, reapply);
    const requested = new URLSearchParams(window.location.search).get("cover");
    if (requested) setBibleCover(requested === "none" ? null : normalizeBibleCoverId(requested));
    // The cover saved on the account (user_metadata.bible_cover, written by
    // /api/bible-covers) follows the Buddy to this device. Only when the
    // account has made a choice - an account that never picked one leaves
    // the device alone.
    else if (userId) {
      void supabase.auth.getSession().then(({ data }) => {
        const meta = data.session?.user?.user_metadata as Record<string, unknown> | undefined;
        if (!meta || !("bible_cover" in meta)) return;
        const saved = meta.bible_cover === null ? null : normalizeBibleCoverId(meta.bible_cover);
        if (saved !== readBibleCover()) setBibleCover(saved);
      });
    }
    return () => window.removeEventListener(BIBLE_COVER_EVENT, reapply);
  }, [userId]);

  // Moving between a page that keeps its own look (the blog, sign-in) and an
  // app page puts the cover on or takes it off. Only then - an ordinary
  // navigation between app pages touches nothing.
  useEffect(() => {
    if (typeof window === "undefined" || !readBibleCover()) return;
    const shouldWear = !isCoverExcludedPath(window.location.pathname);
    const wearing = Boolean(document.documentElement.dataset.bbCover);
    if (shouldWear !== wearing) applyAppThemeToDocument(readCachedAppTheme(userId));
  }, [pathname, userId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    function handlePurchasedTheme(event: Event) {
      const customEvent = event as CustomEvent<{ themeId?: string }>;
      const themeId = normalizeAppThemeId(customEvent.detail?.themeId);
      cacheAppThemeForUser(userId, themeId);
      setAppThemeId(themeId);
      applyAppThemeToDocument(themeId);
    }
    window.addEventListener("bb:app-theme-purchased", handlePurchasedTheme);
    return () => window.removeEventListener("bb:app-theme-purchased", handlePurchasedTheme);
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    const channel = supabase
      .channel(`profile-skin-sync:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "profile_stats",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const nextProfile = payload.new as {
            app_theme?: unknown;
            app_theme_selected_at?: string | null;
          } | null;
          const incomingTheme = normalizeAppThemeId(nextProfile?.app_theme);
          const useCachedTheme = shouldPreferCachedAppTheme(userId, incomingTheme);
          const resolvedTheme = useCachedTheme ? readCachedAppTheme(userId) : incomingTheme;
          cacheAppThemeForUser(userId, resolvedTheme);
          if (!useCachedTheme) clearPendingAppThemeSync(userId, resolvedTheme);
          setAppThemeId(resolvedTheme);
          applyAppThemeToDocument(resolvedTheme);
          window.dispatchEvent(new CustomEvent("bb:app-theme-purchased", { detail: { themeId: resolvedTheme } }));
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [appThemeId, userId]);

  function applyThemeLocally(themeId: AppThemeId, options: { markSelected?: boolean } = {}) {
    setAppThemeId(themeId);
    if (typeof window !== "undefined") {
      cacheAppThemeForUser(userId, themeId, options);
    }
    applyAppThemeToDocument(themeId);
  }

  async function loadSavedTheme(currentUserId: string, email?: string | null) {
    // Only app_theme. This used to ask for app_theme_selected_at as well - a
    // column that does not exist in the database and whose value this never
    // read - so the request failed with a 400 and was sent a second time
    // without it, on every page load, for every person (audit, 2026-11-15).
    const { data, error } = await supabase
      .from("profile_stats")
      .select("app_theme")
      .eq("user_id", currentUserId)
      .maybeSingle();

    if (error) {
      console.warn("[THEME] Could not load saved profile theme; using local theme.", error.message);
      return;
    }

    const dbTheme = normalizeAppThemeId(data?.app_theme);
    const savedTheme = shouldPreferCachedAppTheme(currentUserId, dbTheme) ? readCachedAppTheme(currentUserId) : dbTheme;
    applyThemeLocally(savedTheme);
    if (dbTheme === savedTheme) clearPendingAppThemeSync(currentUserId, savedTheme);
  }

  async function saveThemeToProfile(themeId: AppThemeId) {
    if (!userId) return;

    const selectedAt = new Date().toISOString();
    let { error } = await supabase
      .from("profile_stats")
      .update({ app_theme: themeId, app_theme_selected_at: selectedAt, updated_at: selectedAt })
      .eq("user_id", userId);

    if (error && /app_theme_selected_at/i.test(error.message || "")) {
      const fallback = await supabase
        .from("profile_stats")
        .update({ app_theme: themeId, updated_at: selectedAt })
        .eq("user_id", userId);
      error = fallback.error;
    }

    if (error) {
      console.warn("[THEME] Theme saved locally, but profile theme could not be saved.", error.message);
      return;
    }
    clearPendingAppThemeSync(userId, themeId);
  }

  function handleThemeChange(themeId: AppThemeId) {
    const theme = getAppTheme(themeId);
    if (theme.isLocked) return;
    applyThemeLocally(theme.id, { markSelected: true });
    void saveThemeToProfile(theme.id);
  }

  // Daily recommendation modal state
  const [showDailyRecommendation, setShowDailyRecommendation] = useState(false);
  const [dailyRecommendation, setDailyRecommendation] = useState<DailyRecommendation | null>(null);

  // Notifications bell state
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    type: string | null;
    from_user_id: string | null;
    from_user_name: string;
    article_slug: string | null;
    comment_id: string | null;
    post_id: string | null;
    message: string | null;
    is_read: boolean;
    created_at: string;
    /** Set when the alert is about a community study day - see lib/notificationTargets.ts. */
    studyTarget?: CommunityStudyTarget | null;
  }>>([]);
  const [buddyActionLoadingId, setBuddyActionLoadingId] = useState<string | null>(null);
  const [showBuddyCelebration, setShowBuddyCelebration] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{ me: BuddyCelebrationUser; buddy: BuddyCelebrationUser } | null>(null);
  const shownCelebrationIds = useRef<Set<string>>(new Set());
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  // Messages panel state
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const [conversationPreviews, setConversationPreviews] = useState<Array<{
    id: string;
    otherUserId: string;
    otherUserName: string;
    otherUserImage: string | null;
    otherUserBadge: string | null;
    otherUserIsPaid: boolean;
    otherUserCurrentStreak: number | null;
    otherUserSelectedStreakFlame: string | null;
    lastMessagePreview: string | null;
    lastMessageAt: string | null;
    hasUnread: boolean;
    bucket: "primary" | "general";
  }>>([]);
  const [loadingPreviews, setLoadingPreviews] = useState(false);
  const [openConversationId, setOpenConversationId] = useState<string | null>(null);
  // Cache of unread conversation IDs from the service-role API (bypasses RLS)
  const _cachedUnreadConvoIds = useRef<Set<string>>(new Set());

  const criticalSessionBootUserRef = useRef<string | null>(null);
  const deferredSessionBootUserRef = useRef<string | null>(null);
  const [pushSupported, setPushSupported] = useState(false);
  const [pushPermission, setPushPermission] = useState<NotificationPermission | "unsupported">("unsupported");
  const [pushSubscribed, setPushSubscribed] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [pushError, setPushError] = useState<string | null>(null);
  const [showPushPrompt, setShowPushPrompt] = useState(false);
  // Post-completion push ask (2026-09-06): finishing a Bible in One Year
  // reading is the moment the daily reminder is an easy yes. Re-asks at
  // most every few days, even if the bell-dropdown prompt was dismissed.
  const [completionPushDay, setCompletionPushDay] = useState<number | null>(null);
  // Post-completion "put Bible Buddy on your phone" ask (2026-09-09): only
  // ~1 in 10 users has the icon installed, and the ones without it mostly
  // never find their way back - the biggest retention leak. One prompt per
  // completion at most: push reminder first if eligible, else this.
  const [completionInstallDay, setCompletionInstallDay] = useState<number | null>(null);
  const [completionInstallSheetOpen, setCompletionInstallSheetOpen] = useState(false);
  const [completionInstallBlocked, setCompletionInstallBlocked] = useState<string | null>(null);
  const { promptEvent: installPromptEvent } = useInstallPrompt();
  const [pushPromptClosing, setPushPromptClosing] = useState(false);
  const [headerCurrentLevel, setHeaderCurrentLevel] = useState<number>(1);
  const [headerCurrentStreak, setHeaderCurrentStreak] = useState<number>(0);
  const [headerGraceDays, setHeaderGraceDays] = useState<number>(0);
  const [headerSelectedFlame, setHeaderSelectedFlame] = useState<FlameCosmeticId>(() => {
    if (typeof window === "undefined") return "default";
    let storedFlameId: string | null = null;
    try {
      storedFlameId = window.localStorage.getItem(ACTIVE_STREAK_FLAME_STORAGE_KEY);
    } catch {
      // Storage blocked (e.g. private browsing) - fall back to no stored flame.
    }
    return getLocalSkinLockedFlame() ?? normalizeFlameCosmeticId(storedFlameId);
  });
  const [headerProfileImageUrl, setHeaderProfileImageUrl] = useState<string | null>(null);
  const [headerProfileName, setHeaderProfileName] = useState<string>("You");
  const [headerMemberBadge, setHeaderMemberBadge] = useState<string | null>(null);
  const [headerProfileImageFailed, setHeaderProfileImageFailed] = useState(false);
  const [graceReward, setGraceReward] = useState<{ streak: number; graceDays: number; earnedGraceDays?: number; isBackfill?: boolean } | null>(null);
  const [graceUsePrompt, setGraceUsePrompt] = useState<{
    lastActiveDate: string;
    today: string;
    currentStreak: number;
    graceDays: number;
    missedDays?: number;
  } | null>(null);
  const [graceActionLoading, setGraceActionLoading] = useState(false);

  const visibleUnreadNotificationCount = notifications.filter(
    (notification) => notification.type !== "direct_message" && !notification.is_read,
  ).length;

  const headerProfileInitials = headerProfileName
    .split(" ")
    .map((word) => word[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase() || "Y";

  const headerAvatarPalette = ["#4a9b6f", "#5b8dd9", "#c97b3e", "#9b6bb5", "#d45f7a", "#3ea8a8"];
  let headerAvatarHash = 0;
  for (let i = 0; i < headerProfileName.length; i++) {
    headerAvatarHash = headerProfileName.charCodeAt(i) + ((headerAvatarHash << 5) - headerAvatarHash);
  }
  const headerAvatarBg = headerAvatarPalette[Math.abs(headerAvatarHash) % headerAvatarPalette.length];

  function getPushPromptDismissKey(currentUserId: string) {
    return `bb:push-prompt-dismissed:${currentUserId}`;
  }

  function hidePushPrompt(persist = false) {
    setPushPromptClosing(true);
    window.setTimeout(() => {
      setShowPushPrompt(false);
      setPushPromptClosing(false);
    }, 220);

    if (persist && userId && typeof window !== "undefined") {
      window.localStorage.setItem(getPushPromptDismissKey(userId), "1");
    }
  }

  async function savePushSubscription(currentUserId: string, subscription: PushSubscription) {
    const json = subscription.toJSON();
    const p256dh = json.keys?.p256dh;
    const auth = json.keys?.auth;

    if (!p256dh || !auth) {
      throw new Error("Push subscription keys are missing.");
    }

    const { error } = await supabase
      .from("push_subscriptions")
      .upsert(
        {
          user_id: currentUserId,
          endpoint: subscription.endpoint,
          p256dh,
          auth,
          user_agent: typeof navigator !== "undefined" ? navigator.userAgent : null,
          updated_at: new Date().toISOString(),
          last_seen_at: new Date().toISOString(),
        },
        { onConflict: "endpoint" }
      );

    if (error) {
      throw new Error(error.message || "Could not save push subscription.");
    }
  }

  async function ensurePushSubscription(currentUserId: string) {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
    if (isNativeApp()) return;
    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!vapidPublicKey) {
      throw new Error("Missing NEXT_PUBLIC_VAPID_PUBLIC_KEY.");
    }

    const registration = await navigator.serviceWorker.register("/service-worker.js");
    const worker = await navigator.serviceWorker.ready;
    let subscription = await worker.pushManager.getSubscription();

    if (!subscription) {
      subscription = await worker.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      });
    }

    await savePushSubscription(currentUserId, subscription);
    setPushSubscribed(true);
  }

  async function handleEnablePushAlerts() {
    if (!userId) return;
    setPushLoading(true);
    setPushError(null);
    try {
      /**
       * Never the browser's permission request inside the app (Louis,
       * 2026-10-24, and he said so first).
       *
       * ensurePushSubscription below bails on isNativeApp(), but this runs
       * BEFORE it, so the guard was never reached. In WKWebView
       * Notification.requestPermission() does not resolve and does not
       * reject - it simply never comes back, taking whatever awaited it with
       * it, and iOS is never told anything. pushSupported already hides the
       * button that leads here, so this is the belt to that braces.
       */
      if (isNativeApp()) {
        throw new Error(
          t("shell.push.error.native"),
        );
      }
      if (typeof window === "undefined" || !("Notification" in window)) {
        throw new Error(t("shell.push.error.unsupported"));
      }

      const permission =
        Notification.permission === "granted"
          ? "granted"
          : await Notification.requestPermission();
      setPushPermission(permission);

      if (permission !== "granted") {
        throw new Error(
          t("shell.push.error.blocked"),
        );
      }

      await ensurePushSubscription(userId);
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(getPushPromptDismissKey(userId));
      }
      hidePushPrompt(true);
    } catch (error: any) {
      setPushError(error?.message || t("shell.push.error.enableFailed"));
    } finally {
      setPushLoading(false);
    }
  }

  async function loadHeaderDashboardStats(currentUserId: string) {
    let { data, error }: { data: any; error: any } = await supabase
      .from("profile_stats")
      .select("current_level, current_streak, grace_days_count, last_grace_day_earned_at, profile_image_url, display_name, username, selected_buddy_avatar, selected_streak_flame, member_badge")
      .eq("user_id", currentUserId)
      .maybeSingle();

    if (error && /grace_days_count|last_grace_day_earned_at|selected_buddy_avatar|selected_streak_flame/i.test(error.message || "")) {
      const fallback = await supabase
        .from("profile_stats")
        .select("current_level, current_streak, profile_image_url, display_name, username, member_badge")
        .eq("user_id", currentUserId)
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      console.warn("[APPSHELL] Could not load header dashboard stats:", error);
      return;
    }

    if (typeof window !== "undefined") {
      const normalizedBuddy = normalizeBuddyAvatarId(data?.selected_buddy_avatar);
      window.localStorage.setItem(SELECTED_BUDDY_STORAGE_KEY, normalizedBuddy);
      setSelectedBuddyId(normalizedBuddy);
      window.dispatchEvent(new CustomEvent("bb:selected-buddy-avatar-changed", { detail: { buddyId: normalizedBuddy } }));
    }
    if (typeof window !== "undefined") {
      const localSelectedFlame = window.localStorage.getItem(ACTIVE_STREAK_FLAME_STORAGE_KEY);
      const dbSelectedFlame = normalizeFlameCosmeticId(data?.selected_streak_flame);
      const resolvedSelectedFlame = dbSelectedFlame !== "default" ? dbSelectedFlame : normalizeFlameCosmeticId(localSelectedFlame);
      persistActiveStreakFlame(resolvedSelectedFlame);
      setHeaderSelectedFlame(resolvedSelectedFlame);
    }

    setHeaderCurrentLevel(typeof data?.current_level === "number" && data.current_level > 0 ? data.current_level : 1);
    const loadedStreak = typeof data?.current_streak === "number" && data.current_streak > 0 ? data.current_streak : 0;
    const loadedGraceDays = Math.max(0, Math.min(5, Number(data?.grace_days_count || 0)));
    setHeaderCurrentStreak(loadedStreak);
    setHeaderGraceDays(loadedGraceDays);
    if (typeof window !== "undefined" && loadedGraceDays > 0 && typeof data?.last_grace_day_earned_at === "string") {
      const today = new Date();
      const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      const dbRewardSeenKey = `bb:grace-days:db-reward:${todayKey}:${currentUserId}`;
      const localEarnedSeenKey = `bb:grace-days:earned:${todayKey}:${currentUserId}:shown`;
      if (
        data.last_grace_day_earned_at === todayKey &&
        window.localStorage.getItem(dbRewardSeenKey) !== "1" &&
        window.localStorage.getItem(localEarnedSeenKey) !== "1"
      ) {
        setGraceReward({
          streak: loadedStreak,
          graceDays: loadedGraceDays,
          earnedGraceDays: loadedGraceDays,
          isBackfill: true,
        });
        window.localStorage.setItem(dbRewardSeenKey, "1");
        window.localStorage.setItem(`bb:grace-days:reward-active:${currentUserId}`, "1");
      }
    }
    setHeaderProfileImageUrl(typeof data?.profile_image_url === "string" && data.profile_image_url.trim() ? data.profile_image_url : null);
    setHeaderMemberBadge(typeof data?.member_badge === "string" ? data.member_badge : null);
    setHeaderProfileImageFailed(false);
    setHeaderProfileName(
      typeof data?.display_name === "string" && data.display_name.trim()
        ? data.display_name.trim()
        : typeof data?.username === "string" && data.username.trim()
          ? data.username.trim()
          : "You",
    );
  }

  /**
   * Make sure a signed-in account has the rows it needs, then get out of the way.
   *
   * There is no onboarding any more (Louis, 2026-10-18). Signing up IS the
   * onboarding: email and password, and you are in the app. What used to sit
   * between the two was a 10-slide first-login modal and then the /start
   * chooser, and the numbers said both were costing more than they returned -
   * of 174 accounts made in the twelve days after guest accounts were switched
   * off, 17% ever finished the flow, and the two questions it asked (goal and
   * Bible experience) saved to nothing at all.
   *
   * It was also actively broken. /start called ensureGuestSession() to find the
   * current user, and that function returns `disabled` immediately now that
   * guests are off - without ever looking for an existing session. So a person
   * who had JUST signed up picked a plan, was told they were not signed in, and
   * got bounced to /signup. Their study mode never saved, onboarding_completed
   * stayed false, and the next page sent them back to /start again. You can see
   * it in the data: before 6 October 37% of new accounts chose a plan other
   * than the default, after it 11%.
   *
   * What survives is only what a signed-in account genuinely needs: the
   * profile_stats row and a record of where they came from. No plan is picked
   * for them - they land on the home screen with nothing chosen, and go to the
   * Plans tab if and when they want one. Name and profile picture are
   * required up front by ProfileCompletionGate (since 2026-11-19; before that
   * they were asked only after a first community action). That is the whole of it.
   */
  async function ensureNewAccountSetUp(currentUserId: string) {
    try {
      let { data: profileStats, error: profileStatsError } = await supabase
        .from("profile_stats")
        .select("onboarding_completed, traffic_source, display_name, username, bible_year_started_at, bible_year_launch_seen_at, preferred_study_mode")
        .eq("user_id", currentUserId)
        .maybeSingle();

      if (profileStatsError && /preferred_study_mode/i.test(profileStatsError.message || "")) {
        const fallback = await supabase
          .from("profile_stats")
          .select("onboarding_completed, traffic_source, display_name, username, bible_year_started_at, bible_year_launch_seen_at")
          .eq("user_id", currentUserId)
          .maybeSingle();
        profileStats = fallback.data as typeof profileStats;
        profileStatsError = fallback.error;
      }

      if (profileStatsError) {
        console.error("[ACCOUNT_SETUP] Error loading profile:", profileStatsError);
        return;
      }

      if (!profileStats) {
        const signupAttribution = getCurrentSignupAttribution();
        // No plan is chosen here. A brand-new account gets a row, a theme and
        // its attribution, and lands on the home screen with nothing picked -
        // Louis, 2026-10-18: "i dont want bible in one year to be waiting i
        // want them to be dropped in the dashbaord right away".
        //
        // So no preferred_study_mode, no bible_year_started_at, and no seeded
        // Day 1. Choosing a plan is a thing someone does from the Plans tab
        // when they want one, not something the app does to them while they
        // are still looking around. A null preferred_study_mode is a state the
        // app already handles - every guest account ever made had one.
        //
        // onboarding_completed is true from the first moment. Nothing asks the
        // questions it used to gate, but dailyRecommendation and the weekly
        // report both read it as "is this account set up", and leaving it
        // false would have them nagging people who have nothing to finish.
        const { error: upsertError } = await supabase.from("profile_stats").upsert(
          {
            user_id: currentUserId,
            onboarding_completed: true,
            app_theme: "light",
            traffic_source: signupAttribution.source,
          },
          { onConflict: "user_id" }
        );

        if (upsertError) {
          console.error("[ACCOUNT_SETUP] Error creating profile_stats row:", upsertError);
        }

        // The name the provider gave us, if any - Apple and Google both send
        // one, and reusing it means the account never has to be asked. Null
        // when there is nothing real to save; see usableName.
        void (async () => {
          let providerName: string | null = usableName(username);
          if (!providerName) {
            const { data: authData } = await supabase.auth.getUser();
            const meta = (authData?.user?.user_metadata || {}) as Record<string, unknown>;
            providerName =
              usableName(meta.full_name as string) ||
              usableName(meta.name as string) ||
              usableName(
                meta.firstName && meta.lastName ? `${meta.firstName} ${meta.lastName}` : null,
              ) ||
              usableName(
                meta.given_name && meta.family_name ? `${meta.given_name} ${meta.family_name}` : null,
              );
          }
          await saveSignupAttributionForUser(currentUserId, providerName, signupAttribution);
        })();
        return;
      }

      // Repair, for people who ARE on Bible in One Year but lost the dates off
      // their profile. Deliberately keyed on an explicit preferred_study_mode
      // of "bible_year" and nothing else: it used to run for anyone who was not
      // on a devotional, which with no plan chosen now means everybody, and it
      // would quietly enrol every new account in the plan this change exists to
      // stop enrolling them in.
      const todayKey = getAppShellLocalDateKey();
      const nowIso = new Date().toISOString();

      if (
        profileStats.preferred_study_mode === "bible_year" &&
        (!profileStats.bible_year_started_at || !profileStats.bible_year_launch_seen_at)
      ) {
        await supabase
          .from("profile_stats")
          .update({
            bible_year_started_at: profileStats.bible_year_started_at || todayKey,
            bible_year_launch_seen_at: profileStats.bible_year_launch_seen_at || nowIso,
          })
          .eq("user_id", currentUserId);

        const { data: existingBibleYearProgressRows } = await supabase
          .from("bible_year_day_progress")
          .select("day_number")
          .eq("user_id", currentUserId)
          .limit(1);

        if (!existingBibleYearProgressRows || existingBibleYearProgressRows.length === 0) {
          const { error: dayProgressError } = await supabase.from("bible_year_day_progress").upsert(
            {
              user_id: currentUserId,
              day_number: 1,
              reading_completed: false,
              study_notes_completed: false,
              trivia_completed: false,
              reflection_completed: false,
            },
            { onConflict: "user_id,day_number" },
          );
          if (dayProgressError && isMissingStudyNotesCompletedColumn(dayProgressError)) {
            await supabase.from("bible_year_day_progress").upsert(
              {
                user_id: currentUserId,
                day_number: 1,
                reading_completed: false,
                trivia_completed: false,
                reflection_completed: false,
              },
              { onConflict: "user_id,day_number" },
            );
          }
        }
      }

      // Anyone left stranded by the old flow - signed up after guests went off,
      // bounced around /start, never got the flag set. Clear it so they stop
      // being treated as half-finished.
      if (profileStats.onboarding_completed !== true) {
        await supabase
          .from("profile_stats")
          .update({ onboarding_completed: true })
          .eq("user_id", currentUserId);
      }
    } catch (_err) {
      console.error("[ACCOUNT_SETUP] Unexpected error:", _err);
    }
  }

  async function handleResendConfirmationEmail() {
    if (!userEmail) {
      setResendConfirmationMessage("We could not find an email address for this session. Please log out and sign back in.");
      return;
    }

    setResendConfirmationLoading(true);
    setResendConfirmationMessage(null);
    const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/dashboard` : undefined;
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: userEmail,
      options: redirectTo ? { emailRedirectTo: redirectTo } : undefined,
    });
    setResendConfirmationLoading(false);

    if (error) {
      setResendConfirmationMessage(error.message || "We could not resend the confirmation email. Try again in a minute.");
      return;
    }

    setResendConfirmationMessage("Confirmation email sent. Check your inbox and spam folder.");
  }

  async function checkDailyRecommendation(currentUserId: string) {
    // No popups for church-link guests (lib/churchGuest.ts).
    if (isChurchGuestUser((await supabase.auth.getSession()).data.session?.user)) return;
    try {
      const today = new Date().toISOString().slice(0, 10);

      // Gate: onboarding complete + not shown today
      const { data } = await supabase
        .from("profile_stats")
        .select("onboarding_completed, daily_recommendation_shown, level_1_skipped_date")
        .eq("user_id", currentUserId)
        .maybeSingle();

      if (!data) return;
      if (data.onboarding_completed !== true) return;
      if (data.daily_recommendation_shown === today) return;

      // Mark as shown for today immediately
      await supabase
        .from("profile_stats")
        .update({ daily_recommendation_shown: today })
        .eq("user_id", currentUserId);

      // Suppress Level 1 if user skipped one within the last 3 days
      let suppressLevel1 = false;
      if (data.level_1_skipped_date) {
        const skippedDate = new Date(data.level_1_skipped_date);
        const diffDays = Math.floor((Date.now() - skippedDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays < 3) suppressLevel1 = true;
      }

      // Build the recommendation
      const recommendation = await getDailyRecommendation(currentUserId, suppressLevel1);
      if (!recommendation) return;

      setDailyRecommendation(recommendation);
      setShowDailyRecommendation(true);
    } catch (err) {
      console.warn("[DAILY_RECOMMENDATION] Check skipped:", err);
    }
  }

  async function handleLevel1Skipped() {
    if (!userId) return;
    const today = new Date().toISOString().slice(0, 10);
    await supabase
      .from("profile_stats")
      .update({ level_1_skipped_date: today })
      .eq("user_id", userId);
  }

  // Re-fetch notifications on every page navigation
  useEffect(() => {
    if (userId) void fetchNotifications(userId);
  }, [pathname, userId]);

  useEffect(() => {
    if (!userId || !isLoggedIn || !pathname || HIDDEN_ROUTES.includes(pathname)) return;
    if (pathname !== "/dashboard") return;
    if (typeof window !== "undefined") {
      const skipInitialDashboardViewKey = `bb:skip-initial-dashboard-view:${userId}`;
      if (window.localStorage.getItem(skipInitialDashboardViewKey) === "1") {
        window.localStorage.removeItem(skipInitialDashboardViewKey);
        return;
      }
    }

    void trackNavigationActionOnce({
      userId,
      username,
      actionType: ACTION_TYPE.dashboard_viewed,
      actionLabel: "page_view:/dashboard",
      dedupeKey: "page_view:/dashboard",
    }).catch((error) => {
      console.warn("[ACTIVITY] Page view tracking skipped:", error);
    });
  }, [isLoggedIn, pathname, userId, username]);

  // Google sign-in: record the Terms/Privacy/Guidelines acceptance the user
  // agreed to on the page before leaving for Google.
  useEffect(() => {
    if (!userId || !isLoggedIn || typeof window === "undefined") return;
    void recordPendingTermsAcceptance();
  }, [isLoggedIn, userId]);

  useEffect(() => {
    if (!userId || !isLoggedIn || typeof window === "undefined") return;
    const pendingProvider = window.localStorage.getItem("bb:pending-oauth-signup");
    if (!pendingProvider) return;

    const signupAttribution = getCurrentSignupAttribution();
    const landingSessionId = signupAttribution.landingSessionId || window.localStorage.getItem("bb:landing-session-id") || "";
    const landingSource = signupAttribution.source;

    void (async () => {
      try {
        // Was `username || "Bible Buddy User"`. It is written to
        // master_actions.username, and bibleEntityProgress copies that onto
        // profile_stats.username the first time the account does anything -
        // which is the second way the placeholder reached the feed. A real
        // name from the provider, or nothing.
        let displayName: string | null = usableName(username);
        if (!displayName) {
          const { data: authData } = await supabase.auth.getUser();
          const meta = (authData?.user?.user_metadata || {}) as Record<string, unknown>;
          displayName =
            usableName(meta.full_name as string) ||
            usableName(meta.name as string) ||
            usableName(meta.firstName && meta.lastName ? `${meta.firstName} ${meta.lastName}` : null) ||
            usableName(meta.given_name && meta.family_name ? `${meta.given_name} ${meta.family_name}` : null);
        }

        const { data: existingSignup, error: signupLookupError } = await supabase
          .from("master_actions")
          .select("id")
          .eq("user_id", userId)
          .eq("action_type", ACTION_TYPE.user_signup)
          .limit(1);

        if (signupLookupError) {
          console.warn("[SIGNUP_TRACKING] Existing signup lookup skipped:", signupLookupError.message);
        } else if (!existingSignup?.length) {
          await supabase.from("user_signups").insert({
            user_id: userId,
            email: null,
          });

          // This is the path every Apple and Google account takes: the
          // provider sends them straight to the dashboard, so /signup never
          // gets to record them. Stamping the surface here is what makes the
          // app-versus-browser split cover all of them and not just the
          // handful who typed an email and a password.
          await supabase.from("master_actions").insert({
            user_id: userId,
            username: displayName,
            action_type: ACTION_TYPE.user_signup,
            action_label: "Signed up for Bible Buddy",
            event_metadata: signupSurface(),
            created_at: new Date().toISOString(),
          });
        }

        await saveSignupAttributionForUser(userId, displayName, signupAttribution);

        // Set when a public share landing page sent them here. An Apple or
        // Google signup lands back on /dashboard, where the /signup?next= that
        // sent them is long gone, so this marker is the only way that page gets
        // the credit (2026-10-16).
        const shareLandingReferral = readShareLandingReferral();

        await fetch("/api/landing-analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event_name: "created_account_successfully",
            session_id: landingSessionId,
            user_id: userId,
            source: landingSource,
            referrer: signupAttribution.referrerUrl || document.referrer || null,
            page_path: `${window.location.pathname}${window.location.search}`,
            metadata: {
              provider: pendingProvider,
              oauthSignup: true,
              signupSource: signupAttribution.source,
              signupSourceDetail: signupAttribution.sourceDetail,
              signupReferrerUrl: signupAttribution.referrerUrl,
              signupLandingSessionId: signupAttribution.landingSessionId,
              utmSource: signupAttribution.utmSource,
              utmMedium: signupAttribution.utmMedium,
              utmCampaign: signupAttribution.utmCampaign,
              startJourneyClicked: window.localStorage.getItem("bb:landing-start-clicked") === "1",
              startJourneyClickedAt: window.localStorage.getItem("bb:landing-start-clicked-at"),
              startJourneyClickedFrom: window.localStorage.getItem("bb:landing-start-clicked-from"),
              shareLandingPage: shareLandingReferral?.page ?? null,
              shareLandingPlacement: shareLandingReferral?.placement ?? null,
              shareLandingClickedAt: shareLandingReferral?.at ?? null,
            },
          }),
          keepalive: true,
        });
      } catch (error) {
        console.warn("[SIGNUP_TRACKING] OAuth signup tracking skipped:", error);
      } finally {
        window.localStorage.removeItem("bb:pending-oauth-signup");
        clearPendingSignupAttribution();
      }
    })();
  }, [isLoggedIn, userId, username]);

  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel(`notifications:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`,
        },
        () => {
          void fetchNotifications(userId);
          // Also refresh the message badge — DM notifications are created server-side
          // (service role) so this channel is guaranteed to fire when a new message arrives
          void refreshUnreadMessageCount(userId);
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId]);

  // Fetch unread message count by conversation, not by raw message rows
  useEffect(() => {
    if (!userId) return;
    void refreshUnreadMessageCount(userId);
  }, [pathname, userId]);

  useEffect(() => {
    if (!userId) return;

    const currentUserId = userId;
    const refresh = () => {
      void refreshUnreadMessageCount(currentUserId);
      if (isMessagesOpen) {
        void fetchConversationPreviews(currentUserId);
      }
      void fetchNotifications(currentUserId);
    };

    /**
     * This used to run every 8 seconds and never stop (2026-10-08).
     *
     * One pass is about 13 Supabase calls - roughly 6 for the unread count and
     * 7 for notifications - so a single open tab was making ~5,850 calls an
     * hour, and kept going while the tab sat in the background. That alone
     * accounted for the project's ~147,000 requests a day, which is what
     * starved the database into three outages in four days.
     *
     * It was always a safety net rather than the mechanism: the realtime
     * channels above (`notifications:${userId}` and `messages-unread:…`) push
     * these updates the moment anything changes. So the net now checks once a
     * minute, and only while the tab is actually visible. Returning to the tab
     * still refreshes immediately, so nothing feels slower to a real person.
     */
    const POLL_MS = 60_000;
    let interval: number | null = null;

    const stop = () => {
      if (interval !== null) {
        window.clearInterval(interval);
        interval = null;
      }
    };
    const start = () => {
      if (interval === null) interval = window.setInterval(refresh, POLL_MS);
    };

    if (document.visibilityState === "visible") start();
    window.addEventListener("focus", refresh);

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        refresh();
        start();
      } else {
        stop();
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stop();
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userId, isMessagesOpen]);

  // Stable realtime channel — only depends on userId so it never tears down when the panel opens/closes
  useEffect(() => {
    if (!userId) return;
    const currentUserId = userId;

    const channel = supabase
      .channel(`messages-unread:${currentUserId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
        },
        () => {
          void refreshUnreadMessageCount(currentUserId);
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId]);

  // Event listener for explicit mark-read / send signals from conversation pages
  useEffect(() => {
    if (!userId) return;
    const currentUserId = userId;

    function handleRefreshEvent(event: Event) {
      const customEvent = event as CustomEvent<{ conversationId?: string; markRead?: boolean }>;
      if (customEvent.detail?.markRead && customEvent.detail.conversationId) {
        const convId = customEvent.detail.conversationId;
        // Optimistic update using the cached set (works even if panel was never opened)
        if (_cachedUnreadConvoIds.current.has(convId)) {
          _cachedUnreadConvoIds.current.delete(convId);
          setUnreadMessageCount((count) => Math.max(0, count - 1));
        }
        setConversationPreviews((prev) =>
          prev.map((c) => (c.id === convId ? { ...c, hasUnread: false } : c))
        );
      }
      // Delay DB confirmation so mark-read API has time to complete first
      setTimeout(() => {
        void refreshUnreadMessageCount(currentUserId);
        if (isMessagesOpen) void fetchConversationPreviews(currentUserId);
      }, 1500);
    }

    window.addEventListener("bb:refresh-unread-messages", handleRefreshEvent);

    return () => {
      window.removeEventListener("bb:refresh-unread-messages", handleRefreshEvent);
    };
  }, [userId, isMessagesOpen]);

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    // The native app shell loads the live site itself; no PWA service worker
    // (and no reload-on-new-worker) inside the App Store / Play Store app.
    if (isNativeApp()) return;

    let cancelled = false;
    let hasReloadedForNewWorker = false;
    const hadController = Boolean(navigator.serviceWorker.controller);

    const handleControllerChange = () => {
      if (!hadController || hasReloadedForNewWorker) return;
      hasReloadedForNewWorker = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        if (cancelled) return;
        registration.waiting?.postMessage({ type: "SKIP_WAITING" });
        void registration.update();
      })
      .catch((error) => {
        console.warn("[PWA] Could not register mobile app shell.", error);
      });

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
    };
  }, []);

  // Register the service worker for everyone, logged in or not, web or app.
  //
  // It was only ever registered as a side effect of setting up web push, in
  // three places, all of them behind "is push supported and is this person
  // logged in". So the entire offline story - public/service-worker.js caches
  // every page you visit and serves it back when the network is gone - only
  // existed for people who had turned notifications on. Anyone who declined
  // got nothing, and the native app, where push is deliberately off, got
  // nothing at all.
  //
  // Registering is idempotent, so the push paths can keep calling it.
  //
  // NOT in local dev: the worker already passes every request straight to the
  // network on localhost, and having it installed there mostly produces
  // confusing stale-cache behaviour after a rebuild.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return;
    navigator.serviceWorker.register("/service-worker.js").catch((error) => {
      console.warn("[SW] registration failed:", error);
    });
  }, []);

  // Notifications inside the store apps: remote push first, then the daily
  // reading reminder.
  //
  // Web push never reaches an app, so without this an App Store install has no
  // reminder at all and no way for a DM to reach the phone. Only for
  // signed-in readers - reminding a stranger to continue a plan they have not
  // started is noise.
  //
  // One effect, not two, and that is the whole point: see below.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void (async () => {
      /**
       * After push, never beside it.
       *
       * Two plugins are installed - local-notifications for the daily reading
       * reminder, push-notifications for everything the server sends - and
       * both call requestPermissions(). These were two effects firing on the
       * same userId, so on every app open both asked iOS for notification
       * authorization in the same moment.
       *
       * iOS shows one prompt for one request. Two concurrent requestAuthorization
       * calls is a known way to end up with a completion handler that never
       * fires, and that is exactly what Louis had: no prompt at all, both
       * plugins hanging, from 2026-10-11 until tonight. It looked like a broken
       * plugin because both were broken, and they were breaking each other.
       *
       * Ordering them was not enough (Louis, 2026-10-24). Push went first and
       * raced a six second timeout, which stops OUR code waiting but cannot
       * cancel the request iOS is still holding - so the reminder asked on top
       * of an open one anyway, and iOS answered neither. Through four builds
       * no prompt ever appeared.
       *
       * So neither of these asks any more. Both only read the permission;
       * the "Turn on notifications" button in Settings is the single place
       * allowed to spend the one prompt iOS gives an app. Once that has been
       * answered yes, the two calls below find it granted and carry on.
       */
      const { ensureNativeNotifications } = await import("@/lib/nativePush");
      // Asks here, on open, when iOS has not been asked yet - which is what
      // anyone would expect and what the Settings button was only ever
      // standing in for while the prompt was broken (Louis, 2026-10-24).
      // A refusal is final, and the in-flight lock stops this and the button
      // asking at the same time.
      await ensureNativeNotifications((url) => {
        // Tapping the notification opens what it was about.
        if (!cancelled) router.push(url);
      });

      if (cancelled) return;
      const { ensureDailyReminder } = await import("@/lib/nativeReminders");
      await ensureDailyReminder();

      // Put this reader's milestones on the community wall.
      //
      // The scheduled sweep is deployed and other crons on the same secret are
      // plainly running, yet the wall had nothing hours after twenty
      // qualifying completions. Rather than keep guessing at Vercel's
      // scheduler, the work also happens here, where somebody who finished
      // something definitely has an app open. Repeats and the two-a-day cap
      // are handled server side, so calling it every open is free.
      if (cancelled) return;
      try {
        const { data } = await supabase.auth.getSession();
        const accessToken = data.session?.access_token;
        if (accessToken) {
          await fetch("/api/feed/milestones/self", {
            method: "POST",
            headers: { authorization: `Bearer ${accessToken}` },
            keepalive: true,
          });
        }
      } catch {
        // The wall missing a line is not worth a broken app open.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Web push stays off in the native app: remote notifications there go
    // through APNs, not the Push API, so every web push prompt and nudge
    // should stay hidden. This is about push only — the service worker above
    // does register in the app, and its offline caching works there.
    const supported =
      !isNativeApp() && "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
    setPushSupported(supported);
    setPushPermission(supported ? Notification.permission : "unsupported");
  }, []);

  useEffect(() => {
    if (!pushSupported || !userId || typeof window === "undefined") {
      setShowPushPrompt(false);
      return;
    }

    const dismissed = window.localStorage.getItem(getPushPromptDismissKey(userId)) === "1";
    const enabled = pushPermission === "granted" && pushSubscribed;
    setShowPushPrompt(!dismissed && !enabled);
  }, [pushSupported, pushPermission, pushSubscribed, userId]);

  // Finishing a day's reading is the easy-yes moment. ONE ask per
  // completion, in priority order: the push reminder (when eligible),
  // otherwise the Add to Home Screen ask - the icon on the phone is what
  // separates the users who come back from the ones who google their way
  // back or never return. Both are throttled to once every 3 days.
  useEffect(() => {
    if (!userId || typeof window === "undefined") return;

    function onDayCompleted(event: Event) {
      // Neither web push nor Add to Home Screen applies inside the native app.
      if (isNativeApp()) return;
      const detail = (event as CustomEvent).detail as { nextDay?: number; completedDay?: number } | undefined;

      if (pushSupported && !(pushPermission === "granted" && pushSubscribed)) {
        const throttleKey = `bb:push-completion-asked:${userId}`;
        const lastAsked = Number(window.localStorage.getItem(throttleKey) || 0);
        if (Date.now() - lastAsked >= 3 * 24 * 60 * 60 * 1000) {
          window.localStorage.setItem(throttleKey, String(Date.now()));
          setCompletionPushDay(detail?.nextDay ?? null);
          return;
        }
      }

      // Push settled (enabled, unsupported, or recently asked) -> install ask.
      try {
        if (!shouldShowInstallBanner()) return;
      } catch {
        return;
      }
      const installKey = `bb:install-completion-asked:${userId}`;
      const lastInstallAsk = Number(window.localStorage.getItem(installKey) || 0);
      if (Date.now() - lastInstallAsk < 3 * 24 * 60 * 60 * 1000) return;
      window.localStorage.setItem(installKey, String(Date.now()));
      recordInstallAskShown();
      setCompletionInstallBlocked(null);
      setCompletionInstallDay(detail?.completedDay ?? null);
    }

    window.addEventListener("bb:bible-day-completed", onDayCompleted);
    return () => window.removeEventListener("bb:bible-day-completed", onDayCompleted);
  }, [pushPermission, pushSubscribed, pushSupported, userId]);

  useEffect(() => {
    if (!isLoggedIn || !userId || !pushSupported) return;

    let cancelled = false;
    const currentUserId = userId;

    async function syncPushState() {
      try {
        await navigator.serviceWorker.register("/service-worker.js");
        const worker = await navigator.serviceWorker.ready;
        const existingSubscription = await worker.pushManager.getSubscription();
        if (!cancelled) {
          setPushSubscribed(!!existingSubscription);
        }

        if (Notification.permission === "granted" && !existingSubscription) {
          await ensurePushSubscription(currentUserId);
        }
      } catch (error: any) {
        if (!cancelled) {
          setPushError(error?.message || t("shell.push.error.initFailed"));
        }
      }
    }

    void syncPushState();

    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, userId, pushSupported]);

  async function refreshUnreadMessageCount(_currentUserId: string) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) return;
      const res = await fetch("/api/messages/unread-count", {
        headers: { authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) return;
      const json = await res.json();
      setUnreadMessageCount(json.count ?? 0);
      // Cache unread conversation IDs so fetchConversationPreviews can use them
      _cachedUnreadConvoIds.current = new Set(json.unreadConversationIds ?? []);
    } catch {
      // silently ignore — badge will retry on next tick
    }
  }

  async function fetchConversationPreviews(currentUserId: string) {
    setLoadingPreviews(true);
    try {
      // Step 1 — refresh unread IDs so we know exactly which convos have new messages
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.access_token) {
        try {
          const res = await fetch("/api/messages/unread-count", {
            headers: { authorization: `Bearer ${session.access_token}` },
          });
          if (res.ok) {
            const json = await res.json();
            setUnreadMessageCount(json.count ?? 0);
            _cachedUnreadConvoIds.current = new Set(json.unreadConversationIds ?? []);
          }
        } catch { /* ignore */ }
      }

      const unreadIds = [..._cachedUnreadConvoIds.current];

      // Step 2 — fetch unread conversations (by ID) + top 5 recent, in parallel
      const [unreadConvosResult, recentConvosResult] = await Promise.all([
        unreadIds.length > 0
          ? supabase
              .from("conversations")
              .select("id, user_id_1, user_id_2, last_message_at, last_message_preview")
              .in("id", unreadIds)
              .order("last_message_at", { ascending: false, nullsFirst: false })
          : Promise.resolve({ data: [] as any[] }),
        supabase
          .from("conversations")
          .select("id, user_id_1, user_id_2, last_message_at, last_message_preview")
          .or(`user_id_1.eq.${currentUserId},user_id_2.eq.${currentUserId}`)
          .order("last_message_at", { ascending: false, nullsFirst: false })
          .limit(5),
      ]);

      // Step 3 — merge: unread first, then recent (deduplicated), max 7 shown
      const unreadConvos = (unreadConvosResult.data || []) as any[];
      const recentConvos = (recentConvosResult.data || []) as any[];
      const seen = new Set(unreadConvos.map((c: any) => c.id));
      const merged = [
        ...unreadConvos,
        ...recentConvos.filter((c: any) => !seen.has(c.id)),
      ].slice(0, 7);

      if (merged.length === 0) { setConversationPreviews([]); return; }

      const otherIds = merged.map((c: any) => c.user_id_1 === currentUserId ? c.user_id_2 : c.user_id_1).filter(Boolean);
      const [profileResult, replyStatusResult] = await Promise.all([
        supabase
          .from("profile_stats")
          .select("user_id, display_name, username, profile_image_url, member_badge, is_paid, current_streak, selected_streak_flame")
          .in("user_id", [...new Set(otherIds)]),
        // Primary means I have written back, the way every messaging app means
        // it. It used to mean the other person had written to me, which is true
        // of nearly every conversation there is - so everything was Primary and
        // the split said nothing (Louis, 2026-10-17: "it is making all my
        // messages primary and I do not like that").
        //
        // is_automated keeps the Bug Fixer out of it: those replies go out as
        // Louis, and counting them would quietly put every bug report back in
        // Primary.
        supabase
          .from("messages")
          .select("conversation_id")
          .in("conversation_id", merged.map((c: any) => c.id))
          .eq("sender_id", currentUserId)
          .eq("is_automated", false),
      ]);

      const profiles = profileResult.data || [];
      const unreadConvoIds = _cachedUnreadConvoIds.current;
      const repliedConvoIds = new Set((replyStatusResult.data || []).map((m: any) => m.conversation_id));

      const previews: Array<{
        id: string;
        otherUserId: string;
        otherUserName: string;
        otherUserImage: string | null;
        otherUserBadge: string | null;
        otherUserIsPaid: boolean;
        otherUserCurrentStreak: number | null;
        otherUserSelectedStreakFlame: string | null;
        lastMessagePreview: string | null;
        lastMessageAt: string | null;
        hasUnread: boolean;
        bucket: "primary" | "general";
      }> = merged.map((c: any) => {
        const otherId = c.user_id_1 === currentUserId ? c.user_id_2 : c.user_id_1;
        const profile = profiles.find((p: any) => p.user_id === otherId);
        return {
          id: c.id,
          otherUserId: otherId ?? "",
          otherUserName: otherId ? profile?.display_name || profile?.username || "Bible Buddy" : "Deleted account",
          otherUserImage: profile?.profile_image_url || null,
          otherUserBadge: profile?.member_badge || null,
          otherUserIsPaid: profile?.is_paid === true,
          otherUserCurrentStreak: profile?.current_streak ?? null,
          otherUserSelectedStreakFlame: profile?.selected_streak_flame ?? null,
          lastMessagePreview: c.last_message_preview
            ? extractLegacyDirectMessageAction(c.last_message_preview).body
            : null,
          lastMessageAt: c.last_message_at || null,
          hasUnread: unreadConvoIds.has(c.id),
          bucket: repliedConvoIds.has(c.id) ? "primary" : "general",
        };
      });

      previews.sort((a, b) => {
        if (a.bucket !== b.bucket) return a.bucket === "primary" ? -1 : 1;
        if (a.hasUnread !== b.hasUnread) return a.hasUnread ? -1 : 1;
        return (b.lastMessageAt ?? "").localeCompare(a.lastMessageAt ?? "");
      });

      setConversationPreviews(previews);
    } finally {
      setLoadingPreviews(false);
    }
  }

  function formatMessageTime(dateStr: string | null): string {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const diffMs = Date.now() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return t("shell.time.now");
    if (diffMins < 60) return t("shell.time.minutes", { count: diffMins });
    if (diffHours < 24) return t("shell.time.hours", { count: diffHours });
    if (diffDays === 1) return t("shell.time.yesterday");
    if (diffDays < 7) return t("shell.time.days", { count: diffDays });
    return date.toLocaleDateString(t.locale, { month: "short", day: "numeric" });
  }

  function cleanNotificationMessageBody(actorName: string | null | undefined, message: string | null | undefined) {
    let body = (message || "").trim();

    for (let i = 0; i < 4; i += 1) {
      body = body.replace(/^\s*from bible buddy[:\s-]*/i, "").trim();

      if (actorName) {
        const actorPrefix = `${actorName} `.toLowerCase();
        if (body.toLowerCase().startsWith(actorPrefix)) {
          body = body.slice(actorName.length + 1).trim();
        }
      }
    }

    return body || t("shell.notif.fallbackBody");
  }

  function renderNotificationCopy(notif: {
    from_user_name: string;
    message: string | null;
  }) {
    const actorName = notif.from_user_name?.trim() || "";
    // Stored as an English phrase; translated here, for the reader (lib/i18n/notificationText.ts).
    const body = localizeNotificationText(cleanNotificationMessageBody(actorName || null, notif.message), t.language);

    if (!actorName) {
      return body;
    }

    return `${actorName} ${body}`;
  }

  async function triggerBuddyCelebration(currentUserId: string, buddyUserId: string) {
    const { data: profiles } = await supabase
      .from("profile_stats")
      .select("user_id, display_name, username, profile_image_url")
      .in("user_id", [currentUserId, buddyUserId]);
    if (!profiles || profiles.length < 2) return;
    const me = profiles.find((p) => p.user_id === currentUserId);
    const buddy = profiles.find((p) => p.user_id === buddyUserId);
    if (!me || !buddy) return;
    setCelebrationData({ me, buddy });
    setShowBuddyCelebration(true);
  }

  function getBuddyCelebrationSeenKey(notificationId: string) {
    return `bb:buddy-celebration-seen:${notificationId}`;
  }

  async function fetchNotifications(currentUserId: string) {
    /**
     * The group-era types are no longer excluded in SQL (Louis, 2026-10-25).
     *
     * Hiding all ten of them was right while they all led back into the
     * closed group, but the community study's day posts are group posts too:
     * "Louis posted Day 25 of The Wisdom of Proverbs" and everyone answering
     * that day's question were being binned with the rest, while push kept
     * delivering them to the phone. They are fetched now and kept only if
     * their post resolves to a study day, which is also where they open.
     *
     * The limit is higher than the 20 shown because the filtering moved from
     * SQL to here, and orphaned group rows must not crowd out real alerts.
     */
    const { data } = await supabase
      .from("notifications")
      .select("id, type, from_user_id, from_user_name, article_slug, comment_id, post_id, message, is_read, created_at")
      .eq("user_id", currentUserId)
      .order("created_at", { ascending: false })
      .limit(60);
    if (data) {
      const groupEra = data.filter((n) => GROUP_ERA_NOTIFICATION_TYPES.includes((n.type ?? "") as never));
      const studyTargets = groupEra.length
        ? await resolveCommunityStudyTargets(supabase, groupEra.map((n) => n.post_id))
        : new Map<string, CommunityStudyTarget>();

      const visibleNotifications = data
        .filter((n) => n.type !== "direct_message")
        .filter((n) => !n.from_user_id || n.from_user_id !== currentUserId)
        .filter((n) => {
          if (!GROUP_ERA_NOTIFICATION_TYPES.includes((n.type ?? "") as never)) return true;
          // A group alert with no study day behind it has nowhere to open.
          return Boolean(n.post_id && studyTargets.has(n.post_id));
        })
        .map((n) => ({ ...n, studyTarget: (n.post_id ? studyTargets.get(n.post_id) : null) ?? null }))
        .slice(0, 20);
      setNotifications(visibleNotifications);
      // Trigger celebration for the sender when they see an unread buddy_accepted notification
      const unreadAccepted = visibleNotifications.find(
        (n) =>
          n.type === "buddy_accepted" &&
          !n.is_read &&
          n.from_user_id &&
          !shownCelebrationIds.current.has(n.id) &&
          (typeof window === "undefined" || window.localStorage.getItem(getBuddyCelebrationSeenKey(n.id)) !== "1")
      );
      if (unreadAccepted && unreadAccepted.from_user_id) {
        shownCelebrationIds.current.add(unreadAccepted.id);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(getBuddyCelebrationSeenKey(unreadAccepted.id), "1");
        }
        // Mark it read silently
        void supabase.from("notifications").update({ is_read: true }).eq("id", unreadAccepted.id);
        setNotifications((prev) =>
          prev.map((n) => n.id === unreadAccepted.id ? { ...n, is_read: true } : n)
        );
        void triggerBuddyCelebration(currentUserId, unreadAccepted.from_user_id);
      }
    }
  }

  async function handleBuddyRequestAccept(notif: typeof notifications[0]) {
    if (!userId || !notif.from_user_id || buddyActionLoadingId) return;
    setBuddyActionLoadingId(notif.id);
    try {
      // Find the pending buddy request
      const { data: req } = await supabase
        .from("buddy_requests")
        .select("id")
        .eq("sender_id", notif.from_user_id)
        .eq("receiver_id", userId)
        .eq("status", "pending")
        .maybeSingle();

      if (req) {
        await supabase
          .from("buddy_requests")
          .update({ status: "accepted" })
          .eq("id", req.id);

        // Log feed activity
        void supabase.rpc("log_feed_activity", {
          p_activity_type: "buddy_added",
          p_activity_data: {
            buddy_id: notif.from_user_id,
            buddy_name: notif.from_user_name || "Bible Buddy",
          },
          p_is_public: true,
        });
      }

      // Mark notification as read
      await supabase.from("notifications").update({ is_read: true }).eq("id", notif.id);
      setNotifications((prev) =>
        prev.map((n) => n.id === notif.id ? { ...n, is_read: true, type: "buddy_accepted_done" } : n)
      );
      setIsNotifOpen(false);

      // Show celebration for the receiver
      if (notif.from_user_id) {
        void triggerBuddyCelebration(userId, notif.from_user_id);
      }
    } finally {
      setBuddyActionLoadingId(null);
    }
  }

  async function handleBuddyRequestDecline(notif: typeof notifications[0]) {
    if (!userId || !notif.from_user_id || buddyActionLoadingId) return;
    setBuddyActionLoadingId(notif.id);
    try {
      // Delete the buddy request
      await supabase
        .from("buddy_requests")
        .delete()
        .eq("sender_id", notif.from_user_id)
        .eq("receiver_id", userId)
        .eq("status", "pending");

      // Mark notification as read
      await supabase.from("notifications").update({ is_read: true }).eq("id", notif.id);
      setNotifications((prev) =>
        prev.map((n) => n.id === notif.id ? { ...n, is_read: true, type: "buddy_declined_done" } : n)
      );
    } finally {
      setBuddyActionLoadingId(null);
    }
  }

  async function markAllRead() {
    if (!userId) return;
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", userId)
      .eq("is_read", false);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  }

  function getGroupNotificationTarget(notif: typeof notifications[0]) {
    let postId = notif.post_id || null;
    let commentId = notif.comment_id || null;

    if (notif.article_slug && typeof window !== "undefined") {
      try {
        const parsed = new URL(notif.article_slug, window.location.origin);
        postId = postId || parsed.searchParams.get("post") || parsed.searchParams.get("postId");
        commentId = commentId || parsed.searchParams.get("comment") || parsed.searchParams.get("commentId");
        if (!commentId && parsed.hash.startsWith("#comment-")) {
          commentId = parsed.hash.replace("#comment-", "");
        }
      } catch {
        // Older notifications can have plain paths. The saved post/comment ids above are enough.
      }
    }

    return { postId, commentId };
  }

  async function handleNotifClick(notif: typeof notifications[0]) {
    // Mark this one as read
    await supabase.from("notifications").update({ is_read: true }).eq("id", notif.id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, is_read: true } : n))
    );
    setIsNotifOpen(false);

    /**
     * A community study alert opens that day's Discussion task.
     *
     * This is the half that was broken rather than missing: the alert existed,
     * push delivered it, and its link went to /study-groups/<id>/chat, which
     * redirects to /bb-feed - a page that reads feed_posts and so could never
     * find a group_posts id. The reply is in the day's thread, so that is
     * where this goes.
     */
    if (notif.studyTarget) {
      router.push(communityStudyDiscussionPath(notif.studyTarget));
      return;
    }

    /**
     * A feed alert opens that post in the feed.
     *
     * Only the feed's own alerts reach here now. The group's are not shown
     * at all - see BROADCAST_NOTIFICATION_TYPES - which is the answer to the
     * version of this that tried to be clever: it looked the post up, found
     * it was a group post, and opened the group thread. Louis: "no, I don't
     * want it to open the group, the group is gone, no one should be able to
     * go there."
     *
     * The feed reads post and comment from the query string and scrolls to
     * that post with its thread open; one that is not in the ranked week is
     * fetched by id. Every alert written since the triggers were repointed
     * carries a feed id, so there is nothing here that cannot be found.
     */
    if (FEED_NOTIFICATION_TYPES.includes(notif.type ?? "")) {
      const { postId, commentId } = getGroupNotificationTarget(notif);
      const params = new URLSearchParams();
      if (postId) params.set("post", postId);
      if (commentId) params.set("comment", commentId);
      const query = params.toString();
      router.push(query ? `/bb-feed?${query}` : "/bb-feed");

      // And tell the feed, in case it is already the page on screen.
      if (postId && typeof window !== "undefined") {
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent(FEED_OPEN_POST_EVENT, { detail: { postId, commentId } }),
          );
        }, 150);
      }
      return;
    }
    if (notif.article_slug?.startsWith("/dashboard/")) {
      router.push("/dashboard");
      return;
    }
    const hash = notif.comment_id ? `#comment-${notif.comment_id}` : "";
    const chapterDiscussionPath = chapterDiscussionSlugToPath(notif.article_slug);
    router.push(`${chapterDiscussionPath ?? notif.article_slug ?? "/dashboard"}${hash}`);
  }

  function runCriticalSessionBoot(session: Session) {
    setUserId(session.user.id);
    // One row a day per account, native app only, so retention can be split
    // by app vs browser later. No-op on the web. See lib/nativeUsage.ts.
    void recordNativeAppUse(session.user.id);
    setIsAnonymousGuest(Boolean((session.user as any).is_anonymous || !session.user.email || session.user.identities?.length === 0));
    const meta: any = session.user.user_metadata || {};
    const extractedUsername =
      meta.firstName ||
      meta.first_name ||
      (session.user.email ? session.user.email.split("@")[0] : null) ||
      "User";
    setUsername(extractedUsername);
    if (criticalSessionBootUserRef.current === session.user.id) {
      return;
    }
    criticalSessionBootUserRef.current = session.user.id;
    void loadSavedTheme(session.user.id, session.user.email);
    void loadHeaderDashboardStats(session.user.id);
  }

  function runDeferredSessionBoot(currentUserId: string, currentUserEmail?: string | null) {
    if (deferredSessionBootUserRef.current === currentUserId) {
      return;
    }
    deferredSessionBootUserRef.current = currentUserId;

    scheduleIdleWork(() => {
      void applyPendingInviteLink(currentUserId);
      void (async () => {
        await ensureNewAccountSetUp(currentUserId);
      })();
      if (DAILY_RECOMMENDATIONS_ENABLED) {
        void checkDailyRecommendation(currentUserId);
      }
      void fetchNotifications(currentUserId);
      void refreshUnreadMessageCount(currentUserId);
    }, 1200);

    scheduleIdleWork(() => {
      void runBackgroundSessionSync(currentUserId).catch(() => {
        console.warn("[APPSHELL] Background sync skipped due to transient issue.");
      });
    }, 2500);
  }

  useEffect(() => {
    const getSession = async () => {
      let session = null;
      try {
        session = await getSessionWithRefreshGrace();
      } catch (error) {
        console.warn("[APPSHELL] Session check failed; continuing without blocking the shell.", error);
      }

      setIsLoggedIn(!!session);
      setUserEmail(session?.user?.email ?? null);
      setIsAnonymousGuest(Boolean(session?.user && ((session.user as any).is_anonymous || !session.user.email || session.user.identities?.length === 0)));
      setIsEmailConfirmed(true);
      setShowEmailConfirmationGate(false);
      
      // Set userId and username for feedback system
      if (session?.user?.id) {
        runCriticalSessionBoot(session);
        runDeferredSessionBoot(session.user.id, session.user.email);
      } else {
        try {
          const previewAccount = JSON.parse(window.localStorage.getItem("bb:landing-preview-account") || "null") as
            | { firstName?: string; email?: string }
            | null;
          if (previewAccount?.email) {
            setIsLoggedIn(true);
            setUserEmail(previewAccount.email);
            setUserId("landing-preview-user");
            setUsername(previewAccount.firstName || previewAccount.email.split("@")[0] || "Preview");
            return;
          }
        } catch {
          window.localStorage.removeItem("bb:landing-preview-account");
        }

        criticalSessionBootUserRef.current = null;
        deferredSessionBootUserRef.current = null;
        setUserId(null);
        setIsAnonymousGuest(false);
        setUsername("");
        setIsEmailConfirmed(true);
        setShowEmailConfirmationGate(false);
        setResendConfirmationMessage(null);
        setNotifications([]);
        setHeaderCurrentLevel(1);
        setHeaderCurrentStreak(0);
        setHeaderProfileImageUrl(null);
      }

      setAppShellBooting(false);

    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setAppShellBooting(false);
        let activeSession = session;
        if (!activeSession && _event !== "SIGNED_OUT" && browserHasSupabaseAuthCookie()) {
          activeSession = await getSessionWithRefreshGrace();
        }

        setIsLoggedIn(!!activeSession);
        setUserEmail(activeSession?.user?.email ?? null);
        setIsAnonymousGuest(Boolean(activeSession?.user && ((activeSession.user as any).is_anonymous || !activeSession.user.email || activeSession.user.identities?.length === 0)));
        setIsEmailConfirmed(true);
        setShowEmailConfirmationGate(false);
        
        // Set userId and username for feedback system
        if (activeSession?.user?.id) {
          runCriticalSessionBoot(activeSession);
          runDeferredSessionBoot(activeSession.user.id, activeSession.user.email);
        } else {
          try {
            const previewAccount = JSON.parse(window.localStorage.getItem("bb:landing-preview-account") || "null") as
              | { firstName?: string; email?: string }
              | null;
            if (previewAccount?.email) {
              setIsLoggedIn(true);
              setUserEmail(previewAccount.email);
              setUserId("landing-preview-user");
              setUsername(previewAccount.firstName || previewAccount.email.split("@")[0] || "Preview");
              return;
            }
          } catch {
            window.localStorage.removeItem("bb:landing-preview-account");
          }

          criticalSessionBootUserRef.current = null;
          deferredSessionBootUserRef.current = null;
          setUserId(null);
          setIsAnonymousGuest(false);
          setUsername("");
          setIsEmailConfirmed(true);
          setShowEmailConfirmationGate(false);
          setResendConfirmationMessage(null);
          setNotifications([]);
          setHeaderCurrentLevel(1);
          setHeaderCurrentStreak(0);
          setHeaderProfileImageUrl(null);
        }

      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!userId || pathname !== "/dashboard") return;

    void loadHeaderDashboardStats(userId);

    const refresh = () => {
      void loadHeaderDashboardStats(userId);
    };

    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
    };
  }, [pathname, userId]);

  useEffect(() => {
    if (!userId || typeof window === "undefined") return;

    const markActive = () => {
      void trackUserActivity(userId);
    };

    const markActiveWhenVisible = () => {
      if (document.visibilityState === "visible") {
        markActive();
      }
    };

    window.addEventListener("focus", markActive);
    window.addEventListener("pointerdown", markActive, { passive: true });
    window.addEventListener("keydown", markActive);
    document.addEventListener("visibilitychange", markActiveWhenVisible);

    return () => {
      window.removeEventListener("focus", markActive);
      window.removeEventListener("pointerdown", markActive);
      window.removeEventListener("keydown", markActive);
      document.removeEventListener("visibilitychange", markActiveWhenVisible);
    };
  }, [userId]);

  useEffect(() => {
    function handleDashboardStatsSync(event: Event) {
      const customEvent = event as CustomEvent<{ level?: number; streak?: number; graceDays?: number }>;
      if (typeof customEvent.detail?.level === "number" && customEvent.detail.level > 0) {
        setHeaderCurrentLevel(customEvent.detail.level);
      }
      if (typeof customEvent.detail?.streak === "number" && customEvent.detail.streak >= 0) {
        setHeaderCurrentStreak(customEvent.detail.streak);
      }
      if (typeof customEvent.detail?.graceDays === "number" && customEvent.detail.graceDays >= 0) {
        setHeaderGraceDays(Math.max(0, Math.min(5, customEvent.detail.graceDays)));
      }
    }

    window.addEventListener("bb:dashboard-stats-sync", handleDashboardStatsSync as EventListener);
    return () => {
      window.removeEventListener("bb:dashboard-stats-sync", handleDashboardStatsSync as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!userId || !isLoggedIn || typeof window === "undefined") return;

    function readGraceEvents() {
      const today = new Date();
      const dayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      window.localStorage.removeItem(`bb:grace-days:pending-purchase:${userId}`);

      const pendingRaw = window.localStorage.getItem(`bb:grace-days:pending-use:${userId}`);
      if (pendingRaw) {
        try {
          setGraceUsePrompt(JSON.parse(pendingRaw));
        } catch {
          window.localStorage.removeItem(`bb:grace-days:pending-use:${userId}`);
        }
      }

      const earnedKey = `bb:grace-days:earned:${dayKey}:${userId}`;
      const earnedSeenKey = `${earnedKey}:shown`;
      const earnedRaw = window.localStorage.getItem(earnedKey);
      if (earnedRaw && window.localStorage.getItem(earnedSeenKey) !== "1") {
        try {
          const parsed = JSON.parse(earnedRaw);
          setGraceReward(parsed);
          setHeaderGraceDays(Math.max(0, Math.min(5, Number(parsed.graceDays || 0))));
          window.localStorage.setItem(earnedSeenKey, "1");
          window.localStorage.setItem(`bb:grace-days:reward-active:${userId}`, "1");
        } catch {
          window.localStorage.removeItem(earnedKey);
        }
      }
    }

    readGraceEvents();
    window.addEventListener("bb:grace-days-updated", readGraceEvents);
    return () => {
      window.removeEventListener("bb:grace-days-updated", readGraceEvents);
    };
  }, [userId, isLoggedIn]);

  // Read after mount, never during render: isNativeApp() looks at the user
  // agent, and the server has no idea, so using it inline would hydrate
  // against a different tree.
  const [isNativeShell, setIsNativeShell] = useState(false);
  useEffect(() => {
    setIsNativeShell(isNativeApp());
  }, []);

  // Treat iframe-embedded pages the same as bare pages (no shell/nav)
  const isPublicProfilePage = Boolean(pathname?.startsWith("/profile/"));
  // Blog pages carry their own landing-style top menu (BlogTopNav), so the
  // app shell header stays out of the way there.
  //
  // Not in the native app, though (Louis, 2026-10-17: "make it so the blog
  // post stays in the app"). On the website a bare page is right - it is a
  // marketing page with a website nav. Inside the app it stripped the bottom
  // tabs and replaced them with a website header, so opening an article from
  // the dashboard dumped you somewhere with no way back and read as if the
  // app had handed you to a browser.
  const isBlogPage = Boolean(pathname === "/blog" || pathname?.startsWith("/blog/"));
  const isBarePage =
    HIDDEN_ROUTES.includes(pathname ?? "/") || isEmbedded || isPublicProfilePage || (isBlogPage && !isNativeShell);

  useEffect(() => {
    function handleDashboardStoreState(event: Event) {
      const customEvent = event as CustomEvent<{ open?: boolean }>;
      setIsDashboardStoreOpen(Boolean(customEvent.detail?.open));
    }

    window.addEventListener("bb:dashboard-store-state", handleDashboardStoreState as EventListener);
    return () => window.removeEventListener("bb:dashboard-store-state", handleDashboardStoreState as EventListener);
  }, []);

  const isAdmin = isLoggedIn && userEmail === "moorelouis3@gmail.com";
  const isModerator = normalizeCustomMemberBadge(headerMemberBadge) === "moderator";
  const shouldHideShellChrome = Boolean(pathname?.startsWith("/dashboard")) && dashboardFullscreenLoading;
  const shouldShowOnlyLoadingScreen = Boolean(pathname?.startsWith("/dashboard")) && appShellBooting;

  // The bottom tab bar is the app's one menu now. The old header dropdown
  // stays in the code but never renders - Louis wants one menu, not two.
  const shouldShowNavMenu = false;
  // Unlike the header dropdown this DOES show on the dashboard, because the
  // dashboard is now the home tab.
  const showBottomNav = Boolean(isLoggedIn && !isBarePage);
  const breadcrumbItems = buildBreadcrumbs(pathname);
  // Genesis 1 is the clean-reader prototype and supplies its own chapter
  // navigation, so it opts out of the breadcrumb row. Genesis 1 only.
  const isGenesisOneReader = /^\/bible\/genesis\/1\/?$/i.test(pathname || "");
  const shouldShowBreadcrumbs =
    isLoggedIn &&
    !isBarePage &&
    !isGenesisOneReader &&
    !pathname?.startsWith("/study-groups") &&
    // The Plans experience navigates with its own tabs (Louis, 2026-09-05),
    // so the breadcrumb row is just noise there.
    !pathname?.startsWith("/plan") &&
    breadcrumbItems.length > 0;
  const showDashboardStatusButtons = false;
  const shouldBlendHeaderIntoPage = Boolean(pathname?.startsWith("/dashboard"));

  function diffLocalDayKeys(fromDayKey: string, toDayKey: string) {
    const [fromYear, fromMonth, fromDay] = fromDayKey.split("-").map(Number);
    const [toYear, toMonth, toDay] = toDayKey.split("-").map(Number);
    return Math.max(1, Math.round((Date.UTC(toYear, toMonth - 1, toDay) - Date.UTC(fromYear, fromMonth - 1, fromDay)) / 86400000));
  }

  function getGraceMissedDays(prompt: Pick<NonNullable<typeof graceUsePrompt>, "lastActiveDate" | "today" | "missedDays">) {
    if (typeof prompt.missedDays === "number" && prompt.missedDays > 0) {
      return Math.max(1, Math.round(prompt.missedDays));
    }
    return Math.max(1, diffLocalDayKeys(prompt.lastActiveDate, prompt.today) - 1);
  }

  async function handleUseGraceDay() {
    if (!userId || !graceUsePrompt) return;
    setGraceActionLoading(true);
    try {
      const daysSinceLastActive = diffLocalDayKeys(graceUsePrompt.lastActiveDate, graceUsePrompt.today);
      const missedDays = getGraceMissedDays(graceUsePrompt);
      const graceDaysToUse = Math.min(graceUsePrompt.graceDays, missedDays);
      const nextGraceDays = Math.max(0, graceUsePrompt.graceDays - graceDaysToUse);
      const nextStreak = Math.max(1, graceUsePrompt.currentStreak + daysSinceLastActive);

      const { error } = await supabase
        .from("profile_stats")
        .update({
          last_active_date: graceUsePrompt.today,
          current_streak: nextStreak,
          grace_days_count: nextGraceDays,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", userId);
      if (error) throw error;

      await supabase.from("app_logins").insert({ user_id: userId });
      await supabase.from("master_actions").insert({
        user_id: userId,
        username,
        action_type: "user_login",
        action_label: `grace_day_used:${graceDaysToUse}:${graceUsePrompt.today}`,
      });

      window.localStorage.removeItem(`bb:grace-days:pending-use:${userId}`);
      setGraceUsePrompt(null);
      setHeaderCurrentStreak(nextStreak);
      setHeaderGraceDays(nextGraceDays);
      window.dispatchEvent(new CustomEvent("bb:dashboard-stats-sync", { detail: { streak: nextStreak, graceDays: nextGraceDays } }));
    } catch (error) {
      console.error("[GRACE_DAYS] Could not use Grace Day:", error);
    } finally {
      setGraceActionLoading(false);
    }
  }

  async function handleEndGraceStreak() {
    const activePrompt = graceUsePrompt;
    if (!userId || !activePrompt) return;
    setGraceActionLoading(true);
    try {
      const { error } = await supabase
        .from("profile_stats")
        .update({
          last_active_date: activePrompt.today,
          current_streak: 1,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", userId);
      if (error) throw error;

      await supabase.from("app_logins").insert({ user_id: userId });
      window.localStorage.removeItem(`bb:grace-days:pending-use:${userId}`);
      setGraceUsePrompt(null);
      setHeaderCurrentStreak(1);
      window.dispatchEvent(new CustomEvent("bb:dashboard-stats-sync", { detail: { streak: 1, graceDays: activePrompt.graceDays } }));
    } catch (error) {
      console.error("[GRACE_DAYS] Could not end streak:", error);
    } finally {
      setGraceActionLoading(false);
    }
  }

  async function handleLogout() {
    if (isAnonymousGuest) {
      setGuestLogoutWarningOpen(true);
      return;
    }
    await performLogout();
  }

  async function performLogout() {
    setGuestLogoutWarningOpen(false);
    if (typeof window !== "undefined") {
      try {
        Object.keys(window.sessionStorage)
          .filter((key) => key.startsWith("bb:bible-year-dashboard-day:"))
          .forEach((key) => window.sessionStorage.removeItem(key));
      } catch {
        // Session storage cleanup should never block logout.
      }
    }
    await supabase.auth.signOut();
    router.push("/login");
  }

  function openGuestAccountPromptFromLogout() {
    setGuestLogoutWarningOpen(false);
    void saveGuestProgress();
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setIsProfileMenuOpen(false);
      }
      if (
        navMenuRef.current &&
        !navMenuRef.current.contains(event.target as Node)
      ) {
        setIsNavMenuOpen(false);
      }
    }

    if (isProfileMenuOpen || isNavMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isProfileMenuOpen, isNavMenuOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    }
    if (isNotifOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isNotifOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (messagesRef.current && !messagesRef.current.contains(event.target as Node)) {
        setIsMessagesOpen(false);
      }
    }
    if (isMessagesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isMessagesOpen]);

  // Close dropdowns on Escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (isProfileMenuOpen) setIsProfileMenuOpen(false);
        if (isNavMenuOpen) setIsNavMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isProfileMenuOpen, isNavMenuOpen]);

  // Check feedback eligibility and show modal directly (no banner)
  useEffect(() => {
    async function checkFeedbackEligibility() {
      if (!AUTOMATIC_FEEDBACK_POPUPS_ENABLED) {
        setFeedbackChecked(true);
        return;
      }
      if (!userId || feedbackChecked || showFeedbackModal) {
        return;
      }

      try {
        // Check if user has 5+ total actions
        const { data: profileStats, error: statsError } = await supabase
          .from("profile_stats")
          .select("total_actions")
          .eq("user_id", userId)
          .maybeSingle();

        if (statsError) {
          console.warn("[FEEDBACK] Profile stats unavailable; skipping feedback check.");
          setFeedbackChecked(true);
          return;
        }

        const totalActions = profileStats?.total_actions || 0;
        
        if (totalActions < 5) {
          setFeedbackChecked(true);
          return;
        }

        // Check if user has already submitted feedback
        const { data: existingFeedback, error: feedbackError } = await supabase
          .from("user_feedback")
          .select("happiness_rating, usefulness_rating, usage_frequency, recommendation_likelihood, last_dismissed_at, permanently_dismissed")
          .eq("user_id", userId)
          .maybeSingle();

        if (feedbackError && feedbackError.code !== 'PGRST116') {
          console.warn("[FEEDBACK] Feedback lookup unavailable; skipping feedback modal.");
          setFeedbackChecked(true);
          return;
        }

        // Check if user has submitted feedback (has any rating filled)
        const hasSubmitted = existingFeedback?.happiness_rating || 
                            existingFeedback?.usefulness_rating || 
                            existingFeedback?.usage_frequency || 
                            existingFeedback?.recommendation_likelihood;
        
        if (hasSubmitted) {
          // User has submitted feedback, never show again
          setFeedbackChecked(true);
          return;
        }

        // If user clicked "No" (permanently dismissed), never show again
        if (existingFeedback?.permanently_dismissed) {
          setFeedbackChecked(true);
          return;
        }

        // If user clicked "Do later", check if 30 days have passed
        if (existingFeedback?.last_dismissed_at && !existingFeedback?.permanently_dismissed) {
          const dismissedDate = new Date(existingFeedback.last_dismissed_at);
          const thirtyDaysAgo = new Date();
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          
          if (dismissedDate > thirtyDaysAgo) {
            // Still within 30 day window, don't show
            setFeedbackChecked(true);
            return;
          }
        }

        // All conditions met - show modal directly
        setShowFeedbackModal(true);
        setFeedbackChecked(true);
      } catch (err) {
        console.warn("[FEEDBACK] Eligibility check skipped due to transient issue.");
        setFeedbackChecked(true);
      }
    }

    if (userId && isLoggedIn) {
      checkFeedbackEligibility();
    }
  }, [userId, isLoggedIn, feedbackChecked, showFeedbackModal]);

  const appShellPopupQueue: PopupQueueItem[] = [
    ...(AUTOMATIC_STREAK_RESCUE_POPUPS_ENABLED && graceReward
      ? [{ popup_id: "reward:grace-day-earned", type: "reward" as const, priority: POPUP_QUEUE_PRIORITIES.reward + 20, user_id: userId, payload: graceReward }]
      : []),
    ...(AUTOMATIC_STREAK_RESCUE_POPUPS_ENABLED && graceUsePrompt
      ? [{ popup_id: "streak:grace-day-owned", type: "streak_rescue" as const, priority: POPUP_QUEUE_PRIORITIES.streakRescue + 20, user_id: userId, payload: graceUsePrompt }]
      : []),
    ...(DAILY_RECOMMENDATIONS_ENABLED && showDailyRecommendation && dailyRecommendation
      ? [{ popup_id: "daily:bible-buddy-recommendation", type: "daily_guidance" as const, priority: POPUP_QUEUE_PRIORITIES.dailyGuidance, user_id: userId }]
      : []),
  ];
  const activeAppShellPopup = getActivePopupFromQueue(appShellPopupQueue);
  const shellDisplayFlameId = appThemeId === "light" ? "default" : headerSelectedFlame;

  useEffect(() => {
    if (activeAppShellPopup) markPopupShown(activeAppShellPopup);
  }, [activeAppShellPopup?.popup_id]);

  return (
    <FeatureRenderPriorityProvider value={{ featureToursEnabled: true }}>
      {shouldShowOnlyLoadingScreen ? (
        <AppLoadingScreen />
      ) : (
        <>

      {saveProgressModal}
      {guestLogoutWarningOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/55 px-4">
          <div className="w-full max-w-md rounded-3xl border border-[#d8e7f2] bg-white p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setGuestLogoutWarningOpen(false)}
              className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-lg font-black text-gray-500 transition hover:bg-gray-200"
              aria-label={t("shell.guestLogout.close")}
            >
              x
            </button>
            <div className="mx-auto mt-1 flex h-24 w-24 items-center justify-center rounded-full bg-[#edf7ff]">
              <LouisAvatar mood="think" size={82} />
            </div>
            <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-[#5f93b8]">
              {t("shell.guestLogout.eyebrow")}
            </p>
            <h2 className="mt-2 text-2xl font-black text-gray-950">{t("shell.guestLogout.title")}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              {t("shell.guestLogout.body")}
            </p>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                onClick={openGuestAccountPromptFromLogout}
                className="w-full rounded-2xl bg-[#7BAFD4] px-5 py-3 text-sm font-black text-[#05111f] shadow-lg transition hover:bg-[#91c2df]"
              >
                {t("shell.guestLogout.create")}
              </button>
              <button
                type="button"
                onClick={() => void performLogout()}
                className="w-full rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700 transition hover:bg-red-100"
              >
                {t("shell.guestLogout.anyway")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* APP STORE POPUP - signed in, on an iPhone, not already in the app.
          Held back while a full-name prompt or the email gate is up, so two
          dialogs never stack on top of each other. */}
      <AppStorePopup
        enabled={Boolean(isLoggedIn && userId && !showFullNameModal && !showEmailConfirmationGate)}
      />

      {/* ANDROID BETA POPUP - the same gate, the other half of the phones.
          The two can never both appear: one requires an iPhone and the
          other requires Android, so they are passed the same condition
          rather than being sequenced. */}
      <AndroidBetaPopup
        enabled={Boolean(isLoggedIn && userId && !showFullNameModal && !showEmailConfirmationGate)}
      />

      {/* Someone who asked to delete and then signed in again inside the 30
          day grace period. Renders nothing for everybody else. */}
      {isLoggedIn && userId && <DeletionCancelledNotice />}

      {/* FEEDBACK MODAL */}
      {isLoggedIn && userId && !showFullNameModal && !showEmailConfirmationGate && (
        <FeedbackModal
          userId={userId}
          username={username}
          isOpen={showFeedbackModal}
          startWithSurvey={feedbackFromReviewTap}
          onClose={() => {
            setShowFeedbackModal(false);
            setFeedbackFromReviewTap(false);
            // Don't dismiss banner on close - only on "No"
          }}
          onDoLater={() => {
            setShowFeedbackModal(false);
            // Banner stays visible
          }}
          onNo={() => {
            setShowFeedbackModal(false);
            setBannerDismissed(true); // Permanently hide banner
          }}
        />
      )}

      {/* DAILY RECOMMENDATION MODAL */}
      {activeAppShellPopup?.popup_id === "daily:bible-buddy-recommendation" && isLoggedIn && userId && dailyRecommendation && (
        <DailyRecommendationModal
          greeting={dailyRecommendation.greeting}
          contextLine={dailyRecommendation.contextLine}
          recommendationLine={dailyRecommendation.recommendationLine}
          primaryButtonText={dailyRecommendation.primaryButtonText}
          primaryButtonHref={dailyRecommendation.primaryButtonHref}
          onClose={() => setShowDailyRecommendation(false)}
          onSecondary={dailyRecommendation.level === 1 ? handleLevel1Skipped : undefined}
        />
      )}

      {isLoggedIn && userId && activeAppShellPopup?.popup_id === "reward:grace-day-earned" && graceReward && (
        <div className="fixed inset-0 z-[260] flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
              <LouisAvatar mood="stareyes" size={82} />
            </div>
            <div className="mx-auto mt-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-2xl bg-blue-100 text-4xl shadow-[0_0_28px_rgba(59,130,246,0.35)]">
              💎
            </div>
            <h2 className="mt-4 text-2xl font-black text-gray-900">{t("shell.grace.earned.title")}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              {graceReward.isBackfill || (graceReward.earnedGraceDays || 1) > 1
                ? t("shell.grace.earned.many", { streak: graceReward.streak, count: graceReward.earnedGraceDays || graceReward.graceDays })
                : t("shell.grace.earned.single", { streak: graceReward.streak })}
            </p>
            <p className="mt-3 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700">
              {t("shell.grace.available", { count: Math.max(0, Math.min(5, graceReward.graceDays)) })}
            </p>
            <button
              type="button"
              onClick={() => {
                window.localStorage.removeItem(`bb:grace-days:reward-active:${userId}`);
                setGraceReward(null);
              }}
              className="mt-5 w-full rounded-2xl bg-[#2878f0] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#1f6ee3]"
            >
              {t("shell.grace.awesome")}
            </button>
          </div>
        </div>
      )}

      {isLoggedIn && userId && activeAppShellPopup?.popup_id === "streak:grace-day-owned" && graceUsePrompt && (
        <div className="fixed inset-0 z-[260] flex items-center justify-center bg-black/45 px-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
              <LouisAvatar mood="think" size={82} />
            </div>
            <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl shadow-[0_0_22px_rgba(59,130,246,0.25)]">
              💎
            </div>
            <h2 className="mt-4 text-2xl font-black text-gray-900">{t("shell.grace.use.title")}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              {t.plural(getGraceMissedDays(graceUsePrompt), "shell.grace.use.body.one", "shell.grace.use.body.other")}
            </p>
            <div className="mt-4 grid gap-2 rounded-2xl bg-gray-50 px-4 py-3 text-left text-sm font-bold text-gray-700">
              <p>{t("shell.grace.use.currentStreak", { count: graceUsePrompt.currentStreak })}</p>
              <p>{t("shell.grace.use.remaining", { count: Math.max(0, Math.min(5, graceUsePrompt.graceDays)) })}</p>
            </div>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                disabled={graceActionLoading}
                onClick={() => void handleUseGraceDay()}
                className="w-full rounded-2xl bg-[#2878f0] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#1f6ee3] disabled:opacity-60"
              >
                {t.plural(getGraceMissedDays(graceUsePrompt), "shell.grace.use.cta.one", "shell.grace.use.cta.other")}
              </button>
              <button
                type="button"
                disabled={graceActionLoading}
                onClick={() => void handleEndGraceStreak()}
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
              >
                {t("shell.grace.use.end")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT US MODAL */}
      {isLoggedIn && userId && !showFullNameModal && !showEmailConfirmationGate && (
        <ContactUsModal
          userId={userId}
          username={username}
          isOpen={showContactUsModal}
          onClose={() => setShowContactUsModal(false)}
        />
      )}

      {/* Unlocks the phone as soon as today's reading is done, however it was
          done - not only through the screens that remember to ask. */}
      <BibleLockWatcher userId={userId} />
      <BibleLockLiftedToast />

      {/* NAVBAR (hidden on landing/login/signup) */}
      {!isBarePage && !isDashboardStoreOpen && !shouldHideShellChrome && (
        <header className={`bb-safe-top-header w-full bg-[var(--bb-background,#eef4fb)] ${shouldBlendHeaderIntoPage ? "" : "border-b border-[var(--bb-card-border,#dbe7f4)]"}`}>
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                {/* Logo removed as requested */}
                <div>
                  <div className="relative text-sm font-bold text-[var(--bb-text-primary,#f9fafb)] tracking-tight">
                    Bible Buddy
                    {/* First birthday, 21-30 Nov 2026 Berlin (lib/birthday.ts):
                        a small static party hat perched on the top-left corner of
                        the first B (Louis, 2026-11-22: "on the corner of the
                        B", not over it), sparkles to
                        its left. Absolutely placed over the wordmark, so the
                        header never moves or grows, and aria-hidden so the
                        link still reads "Bible Buddy". */}
                    {isBirthday ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={BIRTHDAY_HAT_SRC}
                        alt=""
                        aria-hidden="true"
                        width={17}
                        height={18}
                        className="pointer-events-none absolute -left-[11px] -top-[14px] h-[18px] w-auto origin-bottom -rotate-[14deg] select-none"
                      />
                    ) : null}
                  </div>
                </div>
              </Link>
              {/* German only: flag + Beta, with a note on tap (Louis, 2026-11-29). */}
              <GermanBetaBadge />

            </div>

            <div className="flex items-center gap-2">
              {/* NAVIGATION DROPDOWN MENU */}
              {shouldShowNavMenu && (
                <div className="relative" ref={navMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsNavMenuOpen(!isNavMenuOpen)}
                    className="px-3 py-1.5 text-sm font-medium text-[var(--bb-text-primary,#f9fafb)] bg-[var(--bb-card,#19212c)] border border-[var(--bb-card-border,#374151)] rounded-md hover:bg-[var(--bb-surface-soft,#1e2733)] transition-all duration-150 active:scale-[0.98] shadow-sm"
                    aria-label="Navigation menu"
                    aria-expanded={isNavMenuOpen}
                  >
                    Navigation
                  </button>

                  {/* NAVIGATION DROPDOWN */}
                  {isNavMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-[var(--bb-card,#19212c)] rounded-lg shadow-lg border border-[var(--bb-card-border,#374151)] py-1.5 z-50">
                      {APP_NAV_ITEMS.map((item) => {
                        const active = isNavItemActive(pathname, item);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={(event) => {
                              if (active) {
                                event.preventDefault();
                              } else {
                                setIsNavMenuOpen(false);
                              }
                            }}
                            className={`block px-4 py-2.5 text-sm transition-all duration-150 ${
                              active ? item.activeClasses : item.hoverClasses
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {showDashboardStatusButtons && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("bb:dashboard-open-streak-info"));
                    }}
                    className="relative flex h-9 items-center gap-1.5 rounded-full bg-[var(--bb-surface-soft,#1e2733)] px-3 text-[var(--bb-text-primary,#f9fafb)] transition-colors hover:brightness-110"
                    aria-label={t("shell.header.streakLabel", { count: headerCurrentStreak })}
                    title={t("shell.header.streakTitle", { count: headerCurrentStreak })}
                  >
                    <span aria-hidden="true">
                      <StreakFlameEmoji flameId={shellDisplayFlameId} currentStreak={headerCurrentStreak} size={18} title={t("shell.header.streakTitle", { count: headerCurrentStreak })} />
                    </span>
                    <span className="text-xs font-semibold leading-none text-[var(--bb-text-primary,#f9fafb)]">
                      {headerCurrentStreak}
                    </span>
                  </button>

                  <div
                    className="relative flex h-9 items-center gap-1.5 rounded-full bg-[var(--bb-surface-soft,#1e2733)] px-3 text-[var(--bb-text-primary,#f9fafb)]"
                    aria-label={t("shell.header.graceDays", { count: headerGraceDays })}
                    title={t("shell.header.graceDays", { count: headerGraceDays })}
                  >
                    <span className="text-base leading-none" aria-hidden="true">💎</span>
                    <span className="text-xs font-semibold leading-none text-[var(--bb-text-primary,#f9fafb)]">
                      {Math.max(0, Math.min(5, headerGraceDays))}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("bb:dashboard-open-level-info"));
                    }}
                    className="relative flex h-9 items-center gap-1.5 rounded-full bg-[var(--bb-surface-soft,#1e2733)] px-3 text-[var(--bb-text-primary,#f9fafb)] transition-colors hover:brightness-110"
                    aria-label={t("shell.header.levelLabel", { level: headerCurrentLevel })}
                    title={t("shell.header.levelTitle", { level: headerCurrentLevel })}
                  >
                    <span className="text-base leading-none" aria-hidden="true">🛡️</span>
                    <span className="text-xs font-semibold leading-none text-[var(--bb-text-primary,#f9fafb)]">
                      {headerCurrentLevel}
                    </span>
                  </button>
                </>
              )}

              {/* NOTIFICATION BELL */}
              {isLoggedIn && (
                <div className="relative" ref={notifRef}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotifOpen(!isNotifOpen);
                      if (!isNotifOpen && userId) fetchNotifications(userId);
                    }}
                    className="relative flex h-9 w-9 items-center justify-center rounded-[14px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f4f8ff)] text-[var(--bb-text-primary,#111827)] shadow-sm transition hover:bg-[var(--bb-accent-soft,rgba(47,127,232,0.12))] hover:text-[var(--bb-accent,#2f7fe8)]"
                    aria-label={t("shell.notif.title")}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    {visibleUnreadNotificationCount > 0 && (
                      <span
                        className="absolute -right-1.5 -top-1.5 flex h-[1.1rem] min-w-[1.1rem] items-center justify-center rounded-full border-2 border-[var(--bb-card,#ffffff)] px-1 text-[10px] font-bold leading-none shadow-sm"
                        style={{ backgroundColor: "var(--bb-button)", color: "var(--bb-button-text)" }}
                      >
                        {visibleUnreadNotificationCount > 9 ? "9+" : visibleUnreadNotificationCount}
                      </span>
                    )}
                  </button>

                  {isNotifOpen && (
                    <div className="bb-skin-notification-panel fixed top-16 left-4 right-4 z-50 overflow-hidden rounded-xl border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)] shadow-lg sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80">
                      <div className="bb-skin-notification-header flex items-center justify-between border-b border-[var(--bb-card-border,#e5e7eb)] px-4 py-3">
                        <span className="text-sm font-semibold text-[var(--bb-text-primary,#111827)]">{t("shell.notif.title")}</span>
                        {visibleUnreadNotificationCount > 0 && (
                          <button onClick={markAllRead} className="text-xs font-medium text-[var(--bb-accent,#2563eb)] transition hover:opacity-80">
                            {t("shell.notif.markAllRead")}
                          </button>
                        )}
                      </div>
                      {pushSupported && showPushPrompt && (
                        <div
                          className={`bb-skin-notification-push border-b border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-surface-soft,#f4f8ff)] px-4 py-3 transition-all duration-200 ${
                            pushPromptClosing ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[var(--bb-text-primary,#111827)]">{t("shell.notif.push.title")}</p>
                              <p className="mt-0.5 text-xs text-[var(--bb-text-secondary,#6b7280)]">
                                {pushPermission === "granted" && pushSubscribed
                                  ? t("shell.notif.push.on")
                                  : t("shell.notif.push.off")}
                              </p>
                            </div>
                            {!(pushPermission === "granted" && pushSubscribed) && (
                              <button
                                type="button"
                                onClick={handleEnablePushAlerts}
                                disabled={pushLoading}
                                className="bb-skin-notification-primary px-3 py-2 rounded-lg text-xs font-semibold text-white transition disabled:opacity-60"
                                style={{ backgroundColor: "var(--bb-button)", color: "var(--bb-button-text)" }}
                              >
                                {pushLoading ? t("shell.notif.push.saving") : t("shell.notif.push.enable")}
                              </button>
                            )}
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => hidePushPrompt(true)}
                              className="text-xs font-medium text-[var(--bb-text-muted,#9ca3af)] transition hover:text-[var(--bb-text-secondary,#6b7280)]"
                            >
                              {t("shell.notif.push.noThanks")}
                            </button>
                            {pushPermission === "granted" && pushSubscribed && (
                              <span className="text-[11px] font-medium text-[var(--bb-accent,#4a9b6f)]">{t("shell.notif.push.saved")}</span>
                            )}
                          </div>
                          {pushError && <p className="text-xs text-red-500 mt-2">{pushError}</p>}
                        </div>
                      )}
                      <div className="bb-skin-notification-list max-h-72 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="bb-skin-notification-empty flex flex-col items-center justify-center px-5 py-7 text-center">
                            <div className="rounded-full bg-[#f4f8ff] p-2 shadow-sm">
                              <LouisAvatar mood="wave" size={44} />
                            </div>
                            <p className="mt-3 text-sm font-semibold text-[var(--bb-text-primary,#111827)]">{t("shell.notif.empty.title")}</p>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--bb-text-secondary,#6b7280)]">
                              {t("shell.notif.empty.body")}
                            </p>
                          </div>
                        ) : (
                          notifications.map((notif) => {
                            // Friendly label for the notification source.
                            //
                            // This used to end with "take the last segment of
                            // the link and title-case it", which is fine for
                            // /blog/bible-chapter-proverbs-1 and became
                            // "Bb Feed?post=75d14836 15f9 4ecc A84c…" the
                            // moment feed alerts started carrying a query
                            // string (Louis, 2026-10-18, with it circled in
                            // green: "I got an alert and it looks bad").
                            //
                            // A label is a word for where this came from. If
                            // there isn't one, there is no label - printing
                            // the URL at somebody is not a fallback.
                            const notifSourceLabel = (() => {
                              if (FEED_NOTIFICATION_TYPES.includes(notif.type ?? "")) return t("shell.notif.source.feed");
                              const path = (notif.article_slug || "").split(/[?#]/)[0];
                              if (!path || path === "/") return "";
                              if (path.startsWith("/bb-feed")) return t("shell.notif.source.feed");
                              if (path.startsWith("/bible-study-games/clue")) return t("shell.notif.source.trivia");
                              if (path.startsWith("/dashboard") || path.startsWith("/study-groups")) return t("shell.notif.source.studyGroup");
                              if (path.startsWith("/messages")) return "";
                              const last = path.split("/").filter(Boolean).pop() || "";
                              if (!last || /^[0-9a-f-]{20,}$/i.test(last) || /^\d+$/.test(last)) return "";
                              return last.split("-").map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
                            })();
                            const timeStr = new Date(notif.created_at).toLocaleDateString(t.locale, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

                            // Buddy request — show Accept / Not Now buttons
                            if (notif.type === "buddy_request") {
                              const isLoading = buddyActionLoadingId === notif.id;
                              return (
                                <div
                                  key={notif.id}
                                  className={`bb-skin-notification-item border-b border-[var(--bb-card-border,#e5e7eb)] px-4 py-3 ${!notif.is_read ? "bg-[var(--bb-accent-soft,#eef7f1)]" : ""}`}
                                >
                                  <p className="text-sm font-medium text-[var(--bb-text-primary,#111827)]">{renderNotificationCopy(notif)}</p>
                                  <p className="mb-2 mt-0.5 text-xs text-[var(--bb-text-muted,#9ca3af)]">{timeStr}</p>
                                  <div className="flex gap-2">
                                    <button
                                      type="button"
                                      disabled={isLoading}
                                      onClick={() => handleBuddyRequestAccept(notif)}
                                      className="bb-skin-notification-primary flex-1 py-1.5 rounded-lg text-xs font-semibold text-white transition disabled:opacity-60"
                                      style={{ backgroundColor: "var(--bb-button)", color: "var(--bb-button-text)" }}
                                    >
                                      {isLoading ? "..." : t("shell.notif.accept")}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isLoading}
                                      onClick={() => handleBuddyRequestDecline(notif)}
                                      className="flex-1 rounded-lg border border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-surface-soft,#f3f4f6)] py-1.5 text-xs font-semibold text-[var(--bb-text-secondary,#6b7280)] transition hover:bg-[var(--bb-accent-soft,rgba(47,127,232,0.12))] disabled:opacity-60"
                                    >
                                      {t("shell.notif.notNow")}
                                    </button>
                                  </div>
                                </div>
                              );
                            }

                            // Buddy accepted — no action needed, just show message
                            if (notif.type === "buddy_accepted" || notif.type === "buddy_accepted_done" || notif.type === "buddy_declined_done") {
                              return (
                                <div
                                  key={notif.id}
                                  className={`bb-skin-notification-item border-b border-[var(--bb-card-border,#e5e7eb)] px-4 py-3 ${!notif.is_read ? "bg-[var(--bb-accent-soft,#eef7f1)]" : ""}`}
                                >
                                  <p className="text-sm font-medium text-[var(--bb-text-primary,#111827)]">{renderNotificationCopy(notif)}</p>
                                  <p className="mt-0.5 text-xs text-[var(--bb-text-muted,#9ca3af)]">{timeStr}</p>
                                </div>
                              );
                            }

                            // Default notification — clickable
                            return (
                              <button
                                key={notif.id}
                                type="button"
                                onClick={() => handleNotifClick(notif)}
                                className={`bb-skin-notification-item w-full border-b border-[var(--bb-card-border,#e5e7eb)] px-4 py-3 text-left transition-colors hover:bg-[var(--bb-surface-soft,#f3f4f6)] ${!notif.is_read ? "bg-[var(--bb-accent-soft,#eef7f1)]" : ""}`}
                              >
                                <p className="text-sm font-medium text-[var(--bb-text-primary,#111827)]">{renderNotificationCopy(notif)}</p>
                                {notifSourceLabel && <p className="mt-0.5 text-xs text-[var(--bb-accent,#2563eb)]">{notifSourceLabel}</p>}
                                <p className="mt-0.5 text-xs text-[var(--bb-text-muted,#9ca3af)]">{timeStr}</p>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MESSAGES PANEL */}
              {isLoggedIn && (
                <div className="relative" ref={messagesRef}>
                  <button
                    type="button"
                    onClick={() => {
                      const opening = !isMessagesOpen;
                      setIsMessagesOpen(opening);
                      if (opening && userId) void fetchConversationPreviews(userId);
                    }}
                    className="relative flex h-9 w-9 items-center justify-center rounded-[14px] border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-surface-soft,#f4f8ff)] text-[var(--bb-text-primary,#111827)] shadow-sm transition hover:bg-[var(--bb-accent-soft,rgba(47,127,232,0.12))] hover:text-[var(--bb-accent,#2f7fe8)]"
                    aria-label={t("shell.messages.title")}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {unreadMessageCount > 0 && (
                      <span
                        className="absolute -top-1.5 -right-1.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full border-2 border-[var(--bb-card,#ffffff)] text-[10px] leading-none font-bold flex items-center justify-center text-white"
                        style={{ backgroundColor: "var(--bb-button)", color: "var(--bb-button-text)" }}
                        aria-label={t.plural(unreadMessageCount, "shell.messages.unread.one", "shell.messages.unread.other")}
                      >
                        {unreadMessageCount > 99 ? "99+" : unreadMessageCount}
                      </span>
                    )}
                  </button>

                  {isMessagesOpen && (
                    <div className="fixed top-16 left-4 right-4 sm:absolute sm:top-full sm:left-auto sm:right-0 sm:mt-2 sm:w-80 bg-[var(--bb-card,#ffffff)] rounded-xl shadow-lg border border-[var(--bb-card-border,#e5e7eb)] z-50 overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--bb-card-border,#e5e7eb)]">
                        <span className="font-semibold text-sm text-[var(--bb-text-primary,#111827)]">{t("shell.messages.title")}</span>
                        <div className="flex items-center gap-3">
                          {/* Forty-seven conversations were unread, some since June, because
                              a message is only marked read by opening its conversation
                              (Louis, 2026-10-17: "always blocked by 40 new messages that
                              aren't new"). Opening forty-seven of them is not a fix. */}
                          {unreadMessageCount > 0 ? (
                            <button
                              type="button"
                              onClick={async () => {
                                const { data: { session } } = await supabase.auth.getSession();
                                if (!session?.access_token) return;
                                setConversationPreviews((prev) => prev.map((c) => ({ ...c, hasUnread: false })));
                                setUnreadMessageCount(0);
                                _cachedUnreadConvoIds.current = new Set();
                                await fetch("/api/messages/mark-all-read", {
                                  method: "POST",
                                  headers: { authorization: `Bearer ${session.access_token}` },
                                }).catch(() => {});
                              }}
                              className="text-xs font-medium text-[var(--bb-text-muted,#6b7280)] hover:text-[var(--bb-text-primary,#111827)]"
                            >
                              {t("shell.messages.markAllRead")}
                            </button>
                          ) : null}
                          <Link
                            href="/messages"
                            onClick={() => setIsMessagesOpen(false)}
                            className="text-xs font-medium"
                            style={{ color: "var(--bb-accent)" }}
                          >
                            {t("shell.messages.seeAll")}
                          </Link>
                        </div>
                      </div>

                      <div className="max-h-80 overflow-y-auto">
                        {loadingPreviews ? (
                          <p className="text-sm text-[var(--bb-text-muted,#9ca3af)] text-center py-6">{t("shell.messages.loading")}</p>
                        ) : conversationPreviews.length === 0 ? (
                          <div className="text-center py-8 px-4">
                            <div className="mx-auto flex w-fit rounded-full bg-[var(--bb-accent-soft,#eef7f1)] p-2 shadow-sm">
                              <LouisAvatar mood="hands" size={48} />
                            </div>
                            <p className="text-sm font-semibold text-[var(--bb-text-primary,#1f2937)] mt-3 mb-1">{t("shell.messages.empty.title")}</p>
                            <p className="text-xs text-[var(--bb-text-secondary,#6b7280)] leading-relaxed">
                              {t("shell.messages.empty.body")}
                            </p>
                          </div>
                        ) : (
                          conversationPreviews.map((convo, index) => {
                            const initials = convo.otherUserName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
                            const COLORS = ["#4a9b6f","#5b8dd9","#c97b3e","#9b6bb5","#d45f7a","#3ea8a8"];
                            let hash = 0;
                            for (let i = 0; i < convo.otherUserId.length; i++) hash = convo.otherUserId.charCodeAt(i) + ((hash << 5) - hash);
                            const avatarBg = COLORS[Math.abs(hash) % COLORS.length];
                            const previousBucket = index > 0 ? conversationPreviews[index - 1]?.bucket : null;
                            const showBucketLabel = index === 0 || previousBucket !== convo.bucket;

                            return (
                              <div key={convo.id}>
                                {showBucketLabel && (
                                  <div className="border-b border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-surface-soft,#f3f4f6)] px-4 py-2">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--bb-text-secondary,#6b7280)]">
                                      {convo.bucket === "primary" ? t("shell.messages.bucket.primary") : t("shell.messages.bucket.general")}
                                    </span>
                                  </div>
                                )}
                                <div
                                  role="button"
                                  tabIndex={0}
                                  onClick={() => {
                                    if (convo.hasUnread) {
                                      setConversationPreviews((prev) =>
                                        prev.map((c) => (c.id === convo.id ? { ...c, hasUnread: false } : c))
                                      );
                                      setUnreadMessageCount((count) => Math.max(0, count - 1));
                                    }
                                    setIsMessagesOpen(false);
                                    setOpenConversationId(convo.id);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      if (convo.hasUnread) {
                                        setConversationPreviews((prev) =>
                                          prev.map((c) => (c.id === convo.id ? { ...c, hasUnread: false } : c))
                                        );
                                        setUnreadMessageCount((count) => Math.max(0, count - 1));
                                      }
                                      setIsMessagesOpen(false);
                                      setOpenConversationId(convo.id);
                                    }
                                  }}
                                  className={`w-full flex items-center gap-3 px-4 py-3 border-b border-[var(--bb-card-border,#e5e7eb)] hover:bg-[var(--bb-surface-soft,#f3f4f6)] transition-colors text-left cursor-pointer ${convo.hasUnread ? "bg-[var(--bb-accent-soft,#eef7f1)]" : ""}`}
                                >
                                  <div className="flex-shrink-0">
                                    {convo.otherUserImage ? (
                                      <img src={convo.otherUserImage} alt={convo.otherUserName} className="w-10 h-10 rounded-full object-cover" />
                                    ) : (
                                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: avatarBg }}>
                                        {initials}
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex min-w-0 items-center gap-2">
                                        {/* Plain text, not a link to the profile. The name is the
                                            biggest thing in the row and the obvious place to tap, so
                                            a link here meant tapping a message usually opened the
                                            person instead of the conversation (Louis, 2026-10-17:
                                            "clicking the alert most the time opens the person
                                            profile cause clicking their name does that"). The
                                            profile is a tap away inside the conversation. */}
                                        <span
                                          className={`text-sm truncate ${convo.hasUnread ? "font-bold text-[var(--bb-text-primary,#111827)]" : "font-medium text-[var(--bb-text-primary,#1f2937)]"}`}
                                        >
                                          {convo.otherUserName}
                                        </span>
                                        <StreakFlameBadge currentStreak={convo.otherUserCurrentStreak} flameId={convo.otherUserSelectedStreakFlame} />
                                        <UserBadge customBadge={convo.otherUserBadge} isPaid={convo.otherUserIsPaid} />
                                      </div>
                                      <span className="text-xs text-[var(--bb-text-muted,#9ca3af)] flex-shrink-0">{formatMessageTime(convo.lastMessageAt)}</span>
                                    </div>
                                    <p className={`text-xs truncate mt-0.5 ${convo.hasUnread ? "text-[var(--bb-text-primary,#1f2937)] font-medium" : "text-[var(--bb-text-muted,#9ca3af)]"}`}>
                                      {convo.lastMessagePreview || t("shell.messages.empty.title")}
                                    </p>
                                  </div>

                                  {convo.hasUnread && (
                                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--bb-accent)" }} />
                                  )}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>

                      <div className="border-t border-[var(--bb-card-border,#e5e7eb)] px-4 py-2.5">
                        <Link
                          href="/messages"
                          onClick={() => setIsMessagesOpen(false)}
                          className="block text-center text-sm font-medium text-[var(--bb-text-secondary,#4b5563)] hover:text-[var(--bb-text-primary,#111827)] transition"
                        >
                          {t("shell.messages.viewAll")}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PROFILE DROPDOWN MENU */}
              {isLoggedIn && (
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="bb-profile-glow-frame flex items-center justify-center w-9 h-9 overflow-hidden rounded-full border border-[var(--bb-card-border,#374151)] bg-[var(--bb-surface-soft,#1e2733)] text-[var(--bb-text-primary,#f9fafb)] transition-colors hover:brightness-110"
                  aria-label={t("shell.menu.label")}
                  aria-expanded={isProfileMenuOpen}
                >
                  {headerProfileImageUrl && !headerProfileImageFailed ? (
                    <img
                      src={headerProfileImageUrl}
                      alt={t("shell.menu.photoAlt")}
                      className="h-full w-full rounded-full object-cover"
                      onError={() => setHeaderProfileImageFailed(true)}
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: headerAvatarBg }}
                    >
                      {headerProfileInitials}
                    </div>
                  )}
                </button>

                {/* DROPDOWN MENU */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain bg-[var(--bb-card,#19212c)] rounded-lg shadow-lg border border-[var(--bb-card-border,#374151)] py-1.5 z-50">
                    <ProfileMenuHeading>{t("shell.menu.you")}</ProfileMenuHeading>
                    <ProfileMenuRow
                      href="/dashboard"
                      icon="🏠"
                      label={t("shell.menu.home")}
                      active={pathname?.startsWith("/dashboard")}
                      onSelect={closeProfileMenu}
                    />
                    <ProfileMenuRow
                      href="/profile"
                      icon="👤"
                      label={t("shell.menu.profile")}
                      active={pathname?.startsWith("/profile")}
                      onSelect={closeProfileMenu}
                    />
                    {/* Notes stays (Louis, 2026-10-25: "leave notes there!!! i
                        wanna add it to the dashboard somehow"). The numbers say
                        almost nobody writes one - 134 ever, none between May and
                        October - but that is a reason to surface it better, not
                        to take the only way into it away from the people who
                        have notes saved. */}
                    <ProfileMenuRow
                      href="/notes"
                      icon="📝"
                      label={t("shell.menu.notes")}
                      active={pathname?.startsWith("/notes")}
                      onSelect={closeProfileMenu}
                    />
                    <ProfileMenuRow
                      href="/bookmarks"
                      icon="🔖"
                      label={t("shell.menu.bookmarks")}
                      active={pathname?.startsWith("/bookmarks")}
                      onSelect={closeProfileMenu}
                    />

                    <div className="my-1 border-t border-gray-200" />
                    <ProfileMenuHeading>{t("shell.menu.app")}</ProfileMenuHeading>
                    {/* A plain link to /settings, which is the whole fix (Louis,
                        2026-10-18: "make sure the settings button works cause it
                        don't now").

                        It used to push /dashboard, set a localStorage flag and
                        fire bb:dashboard-show-settings-tab, asking the dashboard
                        to switch to a settings slide inside itself. That is the
                        same mechanism the More sheet abandoned weeks ago for
                        exactly this reason - it bounced people back to the
                        dashboard instead of opening settings, and account
                        deletion, which App Review checks for, had no dependable
                        way in. /settings is a real route. */}
                    <ProfileMenuRow
                      href="/settings"
                      icon="⚙️"
                      label={t("shell.menu.settings")}
                      active={pathname?.startsWith("/settings")}
                      onSelect={closeProfileMenu}
                    />
                    {/* From the More sheet, which the TV tab replaced. */}
                    <ProfileMenuRow
                      href="/ambassador"
                      icon="💌"
                      label={t("shell.menu.invite")}
                      active={pathname?.startsWith("/ambassador")}
                      onSelect={closeProfileMenu}
                    />

                    {/* No buddy row here (Louis, 2026-10-18: "remove Lil Louis
                        from the menu"). It was the /change-buddy link wearing the
                        selected buddy's name, so it read "Lil Louis" and
                        duplicated the tab in the bar - which goes to the chat
                        people actually want, not to a picker. Choosing a
                        different buddy lives in Settings.

                        No Group entry either. It pointed at /dashboard?view=group,
                        which redirects to the feed now, and the feed has its own
                        tab in the bar. */}

                    <div className="my-1 border-t border-gray-200" />
                    <ProfileMenuHeading>{t("shell.menu.help")}</ProfileMenuHeading>
                    <ProfileMenuRow
                      href="/lessons"
                      icon="🧭"
                      label={t("shell.menu.howTo")}
                      active={pathname?.startsWith("/lessons")}
                      onSelect={closeProfileMenu}
                    />
                    <ProfileMenuRow
                      icon="✉️"
                      label={t("shell.menu.contact")}
                      onSelect={() => {
                        setIsProfileMenuOpen(false);
                        setShowContactUsModal(true);
                      }}
                    />
                    <ProfileMenuRow
                      href="/updates"
                      icon="📣"
                      label={t("shell.menu.updates")}
                      active={pathname?.startsWith("/updates")}
                      onSelect={closeProfileMenu}
                    />

                    {(isAdmin || isModerator) && (
                      <>
                        <div className="my-1 border-t border-gray-200" />
                        <ProfileMenuHeading>Admin</ProfileMenuHeading>
                        {isAdmin && (
                          <>
                            <ProfileMenuRow
                              href="/admin/analytics"
                              icon="📊"
                              label="Analytics"
                              active={pathname?.startsWith("/admin/analytics")}
                              onSelect={closeProfileMenu}
                            />
                            {/* Louis, 2026-10-10: the broadcast screen existed
                                but there was no way into it from the app.

                                2026-11-10: this pointed at /admin/campaigns,
                                so the menu had two doors into email - this one
                                and the Email tab under Analytics - and they
                                showed different numbers for the same send.
                                It now opens the one authoritative list.
                                Editing and sending still live on
                                /admin/campaigns, one click further in. */}
                            <ProfileMenuRow
                              href="/admin/analytics?tab=email"
                              icon="📧"
                              label="Email"
                              active={
                                pathname?.startsWith("/admin/campaigns") ||
                                pathname?.startsWith("/admin/email-broadcasts") ||
                                pathname?.startsWith("/admin/email-analytics")
                              }
                              onSelect={closeProfileMenu}
                            />
                            <ProfileMenuRow
                              href="/admin/top-buddies"
                              icon="🏆"
                              label="Top Buddies"
                              active={pathname?.startsWith("/admin/top-buddies")}
                              onSelect={closeProfileMenu}
                            />
                            <ProfileMenuRow
                              href="/admin/little-louis"
                              icon="🧸"
                              label="Little Louis"
                              active={pathname?.startsWith("/admin/little-louis")}
                              onSelect={closeProfileMenu}
                            />
                            {/* Louis, 2026-11-04: "in my menu, there's no
                                way where I can track to see all the bugs".
                                /admin/bugs has existed since the tracker
                                shipped and nothing ever linked to it, so the
                                only way in was to type the URL. */}
                            <ProfileMenuRow
                              href="/admin/bugs"
                              icon="🐞"
                              label="Bug Tracker"
                              active={pathname?.startsWith("/admin/bugs")}
                              onSelect={closeProfileMenu}
                            />
                            <ProfileMenuRow
                              href="/admin/outreach"
                              icon="⛪"
                              label="Church Outreach"
                              active={pathname?.startsWith("/admin/outreach")}
                              onSelect={closeProfileMenu}
                            />
                          </>
                        )}
                        <ProfileMenuRow
                          href="/comments-admin"
                          icon="🛡️"
                          label="Moderator Dashboard"
                          badge="New"
                          active={pathname === "/comments-admin"}
                          onSelect={closeProfileMenu}
                        />
                      </>
                    )}

                    <div className="my-1 border-t border-gray-200" />
                    <ProfileMenuRow
                      icon="🚪"
                      label={t("shell.menu.logout")}
                      onSelect={() => {
                        setIsProfileMenuOpen(false);
                        handleLogout();
                      }}
                    />
                  </div>
                )}
              </div>
            )}
            </div>
          </div>
        </header>
      )}

      {/* PAGE CONTENT */}
      <main
        className={
          !isBarePage
            ? `min-h-screen bg-[var(--bb-background,#eef4fb)] ${shouldHideShellChrome ? "" : "pt-2 pb-2"} ${
                // Reserve the bar's height so it never covers the last thing
                // on a page.
                showBottomNav ? "pb-[calc(92px+env(safe-area-inset-bottom,0px))]" : ""
              }`
            : ""
        }
      >
        {/* The app-wide breadcrumb row is gone (Louis, 2026-10-18: "we have
            two breadcrumb menus and we don't need any since we have the menu
            at the bottom, it's taking up space").

            He is right about both halves. The bottom bar already says which
            section you are in and reaches every other one, so a "Home › Bb
            Feed" strip repeated that in less space and with fewer
            destinations - and on a phone it cost a line at the top of every
            single screen. BibleStudyBreadcrumb and the items that fed it are
            still here, unused, for whichever page eventually wants one. */}
        {/* The lock strip, at the top of EVERY app page (Louis, 2026-10-17: "a
            banner at the top on every page that says my apps are locked until
            you do a meaningful act"). It lived in HomeScreen, so somebody who
            opened Bible Buddy on any other page saw nothing and had no idea
            why their phone was shielded. Same gate as the bottom bar: this is
            the app, not the blog or a public profile. It renders nothing
            unless the lock is on or has never been set up, and it carries its
            own spacing so there is no empty gap when it is silent. */}
        {showBottomNav ? <BibleLockBanner /> : null}
        {/* Mandatory first name, last name and picture before any app page
            renders (Louis, 2026-11-19). Public pages pass straight through. */}
        <ProfileCompletionGate>{children}</ProfileCompletionGate>
        {/* Report a Problem lives at the bottom of EVERY app page (Louis,
            2026-09-03) so people report from the page where the issue
            happened - the report captures the current page itself. */}
        {showBottomNav ? <ReportProblemCard /> : null}
      </main>

      {/* The way in to TV, the games, invite, chat and notes, none of which
          anything linked to before. Hidden on bare pages - blog, public
          profiles, embeds - which are not the app. */}
      {showBottomNav ? <BottomNav /> : null}

      {/* THE popup system (2026-11-13). Every popup Bible Buddy shows on its
          own comes from here: one per visit, chosen by lib/popups/decide.ts
          from the one list in lib/popups/catalog.ts. Each also needs its row
          in popup_settings. See docs/POPUP_SYSTEM_PROPOSAL.md.

          Until 2026-11-15 six more components were mounted beside it, each
          with its own timer: the Beginning of Everything invitation, the
          daily "Day N is ready", the Proverbs launch, the book popup, the two
          new games, Bible Lock, and the weekly prayer request and poll.
          Louis: "every pop up needs to be under here and work from this
          system". The ones still wanted are entries in the list; the daily
          one and the two that had ended are gone (git has them). Do not mount
          a popup with its own trigger here again - add an entry to the list. */}
      {isLoggedIn && userId && userId !== "landing-preview-user" && !isBarePage ? (
        <PopupCoordinator
          userId={userId}
          pathname={pathname}
          blocked={Boolean(
            completionPushDay || completionInstallDay || showBuddyCelebration || openConversationId || isDashboardStoreOpen ||
              // No popup in the middle of a Bible Clue round (Louis, 2026-11-22).
              pathname?.startsWith("/bible-study-games/clue"),
          )}
        />
      ) : null}

      {/* BUDDY CELEBRATION MODAL */}
      {showBuddyCelebration && celebrationData && (
        <BuddyCelebrationModal
          me={celebrationData.me}
          buddy={celebrationData.buddy}
          onClose={() => {
            setShowBuddyCelebration(false);
            setCelebrationData(null);
          }}
        />
      )}

      {/* INLINE CONVERSATION MODAL — opened from the messages panel, no page navigation */}
      {openConversationId && (
        <ConversationPage
          externalId={openConversationId}
          onExternalClose={() => setOpenConversationId(null)}
        />
      )}

      {/* POST-COMPLETION PUSH ASK — a finished reading is the easy-yes moment */}
      {completionPushDay !== null && !(pushPermission === "granted" && pushSubscribed) && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/60 px-6" role="dialog" aria-modal="true" aria-label={t("shell.completion.push.label")}>
          <div className="w-full max-w-sm rounded-[28px] bg-white p-6 text-center shadow-2xl">
            <div className="text-4xl" aria-hidden>🎉</div>
            <h2 className="mt-2 text-xl font-black text-gray-950">{t("shell.completion.readingDone")}</h2>
            <p className="mt-2 text-sm font-semibold text-gray-600">
              {t("shell.completion.push.body", { day: completionPushDay })}
            </p>
            {pushError && <p className="mt-2 text-xs font-bold text-red-500">{pushError}</p>}
            <button
              type="button"
              disabled={pushLoading}
              onClick={async () => {
                await handleEnablePushAlerts();
                setCompletionPushDay(null);
              }}
              className="mt-4 w-full rounded-2xl px-5 py-3 text-sm font-black transition hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: "var(--bb-button, #2f7fe8)", color: "var(--bb-button-text, #ffffff)" }}
            >
              {pushLoading ? t("shell.completion.push.turningOn") : t("shell.completion.push.remind")}
            </button>
            <button
              type="button"
              onClick={() => setCompletionPushDay(null)}
              className="mt-2 w-full rounded-2xl px-5 py-2.5 text-sm font-bold text-gray-500 transition hover:text-gray-700"
            >
              {t("shell.completion.notNow")}
            </button>
          </div>
        </div>
      )}

      {/* POST-COMPLETION INSTALL ASK — the icon on the phone is the way back */}
      {completionInstallDay !== null && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/60 px-6" role="dialog" aria-modal="true" aria-label={t("shell.completion.install.label")}>
          <div className="w-full max-w-sm rounded-[28px] bg-white p-6 text-center shadow-2xl">
            <div className="text-4xl" aria-hidden>📱</div>
            <h2 className="mt-2 text-xl font-black text-gray-950">
              {completionInstallDay ? t("shell.completion.dayDone", { day: completionInstallDay }) : t("shell.completion.readingDone")}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gray-600">
              {completionInstallBlocked ||
                (shouldOfferAppStore()
                  ? t("shell.completion.install.appStoreBody")
                  : t("shell.completion.install.homeScreenBody"))}
            </p>
            {!completionInstallBlocked ? (
              <button
                type="button"
                onClick={async () => {
                  const env = getInstallEnvironment();
                  if (env.isInAppBrowser) {
                    setCompletionInstallBlocked(
                      t("shell.completion.install.inAppBrowser"),
                    );
                    return;
                  }
                  if (env.isIOS) {
                    setCompletionInstallDay(null);
                    // The real app beats a home-screen bookmark, so once the
                    // listing exists this is where an iPhone goes. The sheet
                    // stays for when it does not.
                    if (shouldOfferAppStore()) {
                      openAppStore("completion_popup");
                      return;
                    }
                    setCompletionInstallSheetOpen(true);
                    return;
                  }
                  if (installPromptEvent) {
                    try {
                      await installPromptEvent.prompt();
                      const choice = await installPromptEvent.userChoice;
                      clearCapturedInstallPrompt();
                      if (choice.outcome === "accepted") {
                        recordAppInstalled("completion_prompt_accepted");
                      }
                    } catch {
                      clearCapturedInstallPrompt();
                    }
                    setCompletionInstallDay(null);
                    return;
                  }
                  setCompletionInstallBlocked(t("shell.completion.install.unavailable"));
                }}
                className="mt-4 w-full rounded-2xl px-5 py-3 text-sm font-black transition hover:opacity-90"
                style={{ backgroundColor: "var(--bb-button, #2f7fe8)", color: "var(--bb-button-text, #ffffff)" }}
              >
                {shouldOfferAppStore() ? t("shell.completion.install.appStoreCta") : t("shell.completion.install.addCta")}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setCompletionInstallDay(null)}
              className="mt-2 w-full rounded-2xl px-5 py-2.5 text-sm font-bold text-gray-500 transition hover:text-gray-700"
            >
              {completionInstallBlocked ? t("shell.completion.gotIt") : t("shell.completion.notNow")}
            </button>
          </div>
        </div>
      )}
      <InstallIOSSheet isOpen={completionInstallSheetOpen} onClose={() => setCompletionInstallSheetOpen(false)} />
        </>
      )}
    </FeatureRenderPriorityProvider>
  );
}
