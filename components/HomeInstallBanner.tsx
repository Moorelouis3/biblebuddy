"use client";

import { useEffect, useState } from "react";
import InstallBanner from "./InstallBanner";
import InstallIOSSheet from "./InstallIOSSheet";
import { supabase } from "../lib/supabaseClient";
import { getInstallEnvironment, getInstallPlatform, isStandalone } from "../lib/installEnvironment";
import { isNativeApp } from "../lib/nativeApp";
import { APP_STORE_ID } from "../lib/appReviewPrompt";
import { canAskForAppStore, recordAppStoreTap, silenceAppStoreAsk, snoozeAppStoreAsk } from "../lib/appStoreAsk";
import {
  INSTALL_PROMPT_STORAGE_KEY,
  clearCapturedInstallPrompt,
  useInstallPrompt,
} from "../hooks/useInstallPrompt";
import { useT } from "../lib/i18n/useT";
import type { MessageKey } from "../lib/i18n/messages/en";

// Owns the Add to Home Screen banner's behavior: environment detection, what
// tapping the links does, and persistence. localStorage decides what renders
// (instant, no network); Supabase is the background backup copy, written only
// when the user acts — never on page load.

const SESSION_HIDE_KEY = "bb-install-prompt-session-hide";
const SYNC_EVENT = "bb:install-prompt-sync";

function readLocalInstallState(): string {
  try {
    return window.localStorage.getItem(INSTALL_PROMPT_STORAGE_KEY) || "pending";
  } catch {
    return "pending";
  }
}

function writeLocalInstallState(state: "never" | "installed") {
  try {
    window.localStorage.setItem(INSTALL_PROMPT_STORAGE_KEY, state);
  } catch {
    // ignore
  }
}

/** Synchronous, localStorage-only visibility decision — safe to run before paint. */
export function shouldShowInstallBanner(): boolean {
  if (typeof window === "undefined") return false;
  // Never inside the App Store / Play Store app.
  if (isNativeApp()) return false;
  const env = getInstallEnvironment();
  if (env.isStandalone) return false;
  // On an iPhone this banner only ever offers the App Store, so a "no" given
  // to any of the other asks silences it too - and ONLY those asks.
  //
  // It used to fall through to the Add to Home Screen bookkeeping as well,
  // which quietly shut the App Store ask for everyone who had ever taken the
  // home-screen shortcut (241 of them) or said never to it. That is the one
  // thing lib/appStoreAsk.ts says must not happen: a bookmark somebody took
  // in August is not an answer to "do you want the real app", which did not
  // exist until 2026-11-01. It showed: install_banner_app_store_clicked was
  // zero for its whole life, and iPhone traffic on this banner stopped dead
  // on 14 October.
  if (shouldOfferAppStore()) {
    if (!canAskForAppStore()) return false;
  } else {
    const state = readLocalInstallState();
    if (state === "never" || state === "installed") return false;
  }
  try {
    if (window.sessionStorage.getItem(SESSION_HIDE_KEY) === "1") return false;
  } catch {
    // ignore
  }
  return true;
}

const INSTALL_EVENT_LOGGED_KEY = "bb-install-event-logged";

/**
 * On an iPhone we now have something better than "Add to Home Screen": the
 * real app (live 2026-11-01). A home-screen shortcut is a bookmark - no push
 * notifications worth the name, no Screen Time integration, and it drops out
 * the moment Safari evicts its storage. So when the listing exists, the iOS
 * branch of this banner offers the App Store instead of the manual-steps
 * sheet, and the sheet stays only as the fallback for when it does not.
 *
 * Gated on APP_STORE_ID rather than hardcoded, so clearing that one constant
 * puts the old behaviour back rather than leaving a dead link on the home
 * screen of every iPhone visitor.
 */
export function shouldOfferAppStore(): boolean {
  if (typeof window === "undefined") return false;
  if (isNativeApp()) return false;
  if (!APP_STORE_ID) return false;
  return getInstallEnvironment().isIOS;
}

/** Message keys; the words are looked up in the reader's language at render. */
const APP_STORE_COPY: { headline: MessageKey; subline: MessageKey } = {
  headline: "misc.appStore.get",
  subline: "misc.install.appStoreSubline",
};

/**
 * Send someone to the App Store and record which surface sent them.
 *
 * Shared rather than duplicated because there are two places that ask: this
 * banner, and the popup after a reading is finished (AppShell). They are
 * different moments and want different copy, but the destination, the event
 * and the "hide it for this visit" bookkeeping are identical - and when they
 * were not shared, only one of them got updated when the app went live.
 */
export function openAppStore(placement: string) {
  if (!APP_STORE_ID) return;
  // A tap is not an install, so this quiets the asks for three weeks rather
  // than forever - see recordAppStoreTap.
  recordAppStoreTap();
  void logInstallBannerEvent("install_banner_app_store_clicked", "App Store tapped", {
    store: "ios",
    placement,
  });
  // iOS cannot tell us whether they installed, so never hide it forever on a
  // tap - just for this visit.
  try {
    window.sessionStorage.setItem(SESSION_HIDE_KEY, "1");
  } catch {
    // ignore
  }
  void writeInstallPromptColumns({ install_prompt_last_shown: new Date().toISOString() });
  window.location.href = `https://apps.apple.com/app/id${APP_STORE_ID}`;
}

/** Analytics event for the admin App Installs dashboard. Fire-and-forget. */
async function logInstallBannerEvent(
  actionType:
    | "install_banner_add_clicked"
    | "install_banner_installed"
    | "install_banner_never_clicked"
    | "install_banner_ios_sheet_closed"
    | "install_banner_app_store_clicked",
  actionLabel: string,
  metadata: Record<string, unknown> = {},
) {
  try {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    if (!user) return;
    await supabase.from("master_actions").insert({
      user_id: user.id,
      action_type: actionType,
      action_label: actionLabel,
      event_metadata: { surface: "install_banner", platform: getInstallPlatform(), ...metadata },
      created_at: new Date().toISOString(),
    });
  } catch {
    // Analytics only — never let logging break the banner.
  }
}

/** The install event should count once per device, whichever signal fires first. */
function claimInstallEventLog(): boolean {
  try {
    if (window.localStorage.getItem(INSTALL_EVENT_LOGGED_KEY) === "1") return false;
    window.localStorage.setItem(INSTALL_EVENT_LOGGED_KEY, "1");
    return true;
  } catch {
    return false;
  }
}

/** Background Supabase write. Fire-and-forget from user actions only. */
async function writeInstallPromptColumns(columns: Record<string, string>) {
  try {
    const { data } = await supabase.auth.getSession();
    const userId = data.session?.user?.id;
    if (!userId) return;
    // update, not upsert: profile_stats' primary key is not user_id, so an
    // upsert inserts a duplicate row and dies on the user_id unique constraint.
    // Every user already has a profile_stats row.
    const { error } = await supabase.from("profile_stats").update(columns).eq("user_id", userId);
    if (error) {
      console.warn("[INSTALL_BANNER] Could not save install state:", error.message);
    }
  } catch {
    // Banner persistence is best-effort; localStorage already has the answer.
  }
}

/**
 * Called after the home screen's existing profile query returns (post-paint).
 * Copies the account's saved state into localStorage so "never"/"installed"
 * follows the user across devices, and hides an already-visible banner.
 * The single exception to tap-only writes: iOS never fires appinstalled, so a
 * standalone launch where the DB still says pending does the one "installed"
 * write — guarded by the already-loaded DB value, so it happens once per
 * account, ever.
 */
export function reconcileInstallPromptState(dbState: string | null) {
  if (typeof window === "undefined") return;
  // The native app is not a home-screen install of the web app; leave the
  // web install bookkeeping and analytics alone there.
  if (isNativeApp()) return;
  let changed = false;

  if (isStandalone()) {
    if (readLocalInstallState() !== "installed") {
      writeLocalInstallState("installed");
      changed = true;
    }
    if (dbState !== "installed") {
      void writeInstallPromptColumns({ install_prompt_state: "installed" });
      if (claimInstallEventLog()) {
        void logInstallBannerEvent("install_banner_installed", "App detected as installed", { source: "standalone_launch" });
      }
    }
  } else if ((dbState === "never" || dbState === "installed") && readLocalInstallState() !== dbState) {
    writeLocalInstallState(dbState);
    changed = true;
  }

  if (changed) {
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  }
}

/**
 * Shared "the app got installed" bookkeeping for surfaces outside this
 * banner (the post-day-completion install ask in AppShell): local state,
 * the profile columns, and the once-per-device analytics event.
 */
export function recordAppInstalled(source: string) {
  writeLocalInstallState("installed");
  void writeInstallPromptColumns({ install_prompt_state: "installed" });
  if (claimInstallEventLog()) {
    void logInstallBannerEvent("install_banner_installed", "App installed", { source });
  }
  try {
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // ignore
  }
}

/** Throttle bookkeeping for non-banner install asks. */
export function recordInstallAskShown() {
  void writeInstallPromptColumns({ install_prompt_last_shown: new Date().toISOString() });
}

export default function HomeInstallBanner() {
  const [visible, setVisible] = useState<boolean>(() => shouldShowInstallBanner());
  const [sheetOpen, setSheetOpen] = useState(false);
  const [blockedMessage, setBlockedMessage] = useState<{ headline: MessageKey; subline: MessageKey } | null>(null);
  const { promptEvent, justInstalled } = useInstallPrompt();
  const t = useT();

  // Background sync (or another tab) may have learned the banner should hide.
  useEffect(() => {
    const revisit = () => setVisible(shouldShowInstallBanner());
    window.addEventListener(SYNC_EVENT, revisit);
    return () => window.removeEventListener(SYNC_EVENT, revisit);
  }, []);

  // appinstalled can fire while the banner is up (e.g. install accepted).
  useEffect(() => {
    if (!justInstalled) return;
    setVisible(false);
    void writeInstallPromptColumns({ install_prompt_state: "installed" });
    if (claimInstallEventLog()) {
      void logInstallBannerEvent("install_banner_installed", "App installed", { source: "appinstalled_event" });
    }
  }, [justInstalled]);

  if (!visible) return null;

  const appStoreOffer = shouldOfferAppStore();

  const markInstalled = () => {
    writeLocalInstallState("installed");
    setVisible(false);
    void writeInstallPromptColumns({ install_prompt_state: "installed" });
    if (claimInstallEventLog()) {
      void logInstallBannerEvent("install_banner_installed", "App installed", { source: "prompt_accepted" });
    }
  };

  const handleAdd = async () => {
    const env = getInstallEnvironment();
    // The App Store tap is logged inside openAppStore, so only the
    // home-screen-install path needs its own event here.
    if (!shouldOfferAppStore()) {
      void logInstallBannerEvent("install_banner_add_clicked", "Install banner Add tapped", {
        context: env.isInAppBrowser
          ? "in_app_blocked"
          : env.isIOS
            ? "ios_sheet"
            : promptEvent
              ? "native_prompt"
              : "no_prompt_available",
      });
    }

    if (env.isInAppBrowser) {
      setBlockedMessage({
        headline: "misc.install.inAppHeadline",
        subline: "misc.install.inAppSubline",
      });
      return;
    }

    if (env.isIOS) {
      if (shouldOfferAppStore()) {
        setVisible(false);
        openAppStore("home_banner");
        return;
      }
      setSheetOpen(true);
      return;
    }

    if (promptEvent) {
      try {
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        clearCapturedInstallPrompt();
        if (choice.outcome === "accepted") {
          markInstalled();
        } else {
          // Dismissed: hide for this session only; it returns next visit.
          try {
            window.sessionStorage.setItem(SESSION_HIDE_KEY, "1");
          } catch {
            // ignore
          }
          setVisible(false);
        }
      } catch {
        clearCapturedInstallPrompt();
      }
      return;
    }

    // No captured prompt (browser without install support, or criteria not met).
    setBlockedMessage({
      headline: "misc.install.unavailableHeadline",
      subline: "misc.install.unavailableSubline",
    });
  };

  const handleDontShowAgain = () => {
    if (shouldOfferAppStore()) silenceAppStoreAsk();
    writeLocalInstallState("never");
    setVisible(false);
    void writeInstallPromptColumns({ install_prompt_state: "never" });
    void logInstallBannerEvent("install_banner_never_clicked", "Install banner dismissed forever");
  };

  const handleSheetClose = () => {
    snoozeAppStoreAsk();
    setSheetOpen(false);
    // iOS can't confirm the install, so hide for this visit only — the banner
    // returns next visit until the app is launched from the home screen icon
    // (which flags the account installed) or they tap Don't show again.
    try {
      window.sessionStorage.setItem(SESSION_HIDE_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
    void writeInstallPromptColumns({ install_prompt_last_shown: new Date().toISOString() });
    void logInstallBannerEvent("install_banner_ios_sheet_closed", "iPhone install sheet closed");
  };

  return (
    <>
      <InstallBanner
        onAdd={blockedMessage ? undefined : handleAdd}
        onDontShowAgain={handleDontShowAgain}
        headline={
          blockedMessage ? t(blockedMessage.headline) : appStoreOffer ? t(APP_STORE_COPY.headline) : undefined
        }
        subline={blockedMessage ? t(blockedMessage.subline) : appStoreOffer ? t(APP_STORE_COPY.subline) : undefined}
        showAddLink={!blockedMessage}
        addLabel={appStoreOffer ? t("misc.install.get") : t("misc.install.add")}
      />
      <InstallIOSSheet isOpen={sheetOpen} onClose={handleSheetClose} />
    </>
  );
}
