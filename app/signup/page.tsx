"use client";

import { authErrorKey } from "@/lib/authErrorKey";
import { FormEvent, Fragment, type ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LegalPageThemeReset from "@/components/LegalPageThemeReset";
import PublicHomeButton from "@/components/PublicHomeButton";
import BrandHomeLink from "@/components/BrandHomeLink";
import { supabase } from "../../lib/supabaseClient";
import { authErrorMessage, isUnreachableAuthError, type AuthErrorish } from "../../lib/authErrorMessage";
import { readAppLanguage } from "../../lib/i18n/language";
import { useT, type Translate } from "../../lib/i18n/useT";
import SignInWithAppleButton from "@/components/SignInWithAppleButton";
import { markTermsAcceptancePending, recordTermsAcceptance } from "../../lib/termsAcceptance";
import { signupSurface } from "@/lib/appDownload";
import { isInAppBrowser } from "@/lib/installEnvironment";
import { signInWithProviderNatively } from "../../lib/nativeAuth";
import { ACTION_TYPE } from "../../lib/actionTypes";
import { reportCloserSignup } from "../../lib/closerSignup";
import { readShareLandingReferral } from "../../lib/shareLandingReferral";
import {
  getSignupAttributionFromBrowser,
  writePendingSignupAttribution,
  type SignupAttribution,
} from "../../lib/signupAttribution";

const DASHBOARD_ENTRY_PATH = "/dashboard";

/** What to tell the reader, with the two sentences the app wrote itself translated. */
function authErrorText(t: Translate, error: AuthErrorish) {
  if (isUnreachableAuthError(error)) return t("auth.error.unreachable");
  const known = authErrorKey(error, "signup");
  if (known) return t(known);
  // Never the service's own English wording (Louis, 2026-12-05): anything we do not know says the generic sentence.
  return t("auth.error.generic");
}

/** One translated sentence with links inside it: "{terms}" becomes that link. */
function withLinks(text: string, links: Record<string, ReactNode>) {
  return text.split(/\{(\w+)\}/g).map((part, index) =>
    index % 2 === 1 ? <Fragment key={index}>{links[part] ?? part}</Fragment> : part,
  );
}

// Honour ?next= the same way the login page does (2026-09-19): someone who
// arrives from an email link and signs up should land where they were going.
function signupNextPath() {
  if (typeof window === "undefined") return DASHBOARD_ENTRY_PATH;
  const raw = new URLSearchParams(window.location.search).get("next");
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) return DASHBOARD_ENTRY_PATH;
  return raw;
}

function getSignupLandingSessionId() {
  if (typeof window === "undefined") return "server";
  const key = "bb:landing-session-id";
  const existing = window.localStorage.getItem(key);
  if (existing) return existing;
  const next =
    typeof window.crypto?.randomUUID === "function"
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  window.localStorage.setItem(key, next);
  return next;
}

function isMissingSignupAttributionColumn(error: { message?: string } | null | undefined) {
  return /signup_source|signup_source_detail|signup_referrer_url|signup_landing_session_id|signup_utm_source|signup_utm_medium|signup_utm_campaign|signup_source_recorded_at|signup_first_touch_source|signup_first_touch_referrer|schema cache|column/i.test(
    error?.message || "",
  );
}

async function saveSignupAttributionToProfile(userId: string, username: string, attribution: SignupAttribution) {
  const nowIso = new Date().toISOString();
  const basePayload = {
    user_id: userId,
    display_name: username,
    username,
    app_theme: "light",
    traffic_source: attribution.source,
    // Stamped here since 2026-10-23. It never was, because until anonymous
    // guests were turned off on 2026-10-06 the only thing writing this column
    // was the guest -> registered conversion in DashboardJourneyExperience:
    // lib/guestSession.ts wrote "guest", the conversion rewrote "registered",
    // and a signup that started here never passed through either.
    //
    // With guests gone, nothing set it at all, so 190 of October's 375
    // profiles are real named accounts sitting at NULL. Every report that
    // filters account_type = 'registered' therefore reads ZERO for October -
    // which is how the blog, and every other channel, came to look like it
    // converts nobody.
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
    signup_source_recorded_at: nowIso,
    // First touch: the channel that originally found them, kept alongside
    // signup_source (last touch). Pinterest -> blog post -> promo click gives
    // signup_source "Blog" and signup_first_touch_source "Pinterest".
    signup_first_touch_source: attribution.firstTouchSource,
    signup_first_touch_referrer: attribution.firstTouchReferrer,
  };

  let { error } = await supabase.from("profile_stats").upsert(fullPayload, { onConflict: "user_id" });
  if (error && isMissingSignupAttributionColumn(error)) {
    const fallback = await supabase.from("profile_stats").upsert(basePayload, { onConflict: "user_id" });
    error = fallback.error;
  }

  if (error) {
    console.error("Signup attribution save failed (non-blocking):", error);
  }
}


async function recordLandingSignupEvent(userId: string, username: string, attribution: SignupAttribution) {
  if (typeof window === "undefined") return;
  // Set when they arrived through a public share landing page, e.g. the
  // Wisdom of Proverbs link (2026-10-16). page_path already carries ?next=,
  // but only for a signup completed on this page.
  const shareLanding = readShareLandingReferral();
  try {
    await fetch("/api/landing-analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: "created_account_successfully",
        session_id: attribution.landingSessionId || getSignupLandingSessionId(),
        user_id: userId,
        source: attribution.source,
        referrer: attribution.referrerUrl || document.referrer || null,
        page_path: `${window.location.pathname}${window.location.search}`,
        metadata: {
          username,
          signupPage: true,
          signupSource: attribution.source,
          signupSourceDetail: attribution.sourceDetail,
          utmSource: attribution.utmSource,
          utmMedium: attribution.utmMedium,
          utmCampaign: attribution.utmCampaign,
          startJourneyClicked: window.localStorage.getItem("bb:landing-start-clicked") === "1",
          startJourneyClickedAt: window.localStorage.getItem("bb:landing-start-clicked-at"),
          startJourneyClickedFrom: window.localStorage.getItem("bb:landing-start-clicked-from"),
          shareLandingPage: shareLanding?.page ?? null,
          shareLandingPlacement: shareLanding?.placement ?? null,
          shareLandingClickedAt: shareLanding?.at ?? null,
        },
      }),
      keepalive: true,
    });
  } catch (landingError) {
    console.error("Landing signup tracking failed (non-blocking):", landingError);
  }
}

export default function SignupPage() {
  const router = useRouter();
  const t = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referrerUserId] = useState(() => {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams(window.location.search);
    const referrerFromUrl = params.get("referrer") || params.get("invitedBy") || "";
    return referrerFromUrl.trim() || localStorage.getItem("bb:pending-referrer-user-id") || "";
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [inAppBrowser, setInAppBrowser] = useState(false);

  useEffect(() => {
    setInAppBrowser(isInAppBrowser());
  }, []);

  useEffect(() => {
    if (referrerUserId) {
      localStorage.setItem("bb:pending-referrer-user-id", referrerUserId);
    }

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        router.push(signupNextPath());
      }
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        router.push(signupNextPath());
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [referrerUserId, router]);

  async function recordSignup(userId: string, userEmail: string | undefined, username: string) {
    const attribution = getSignupAttributionFromBrowser();
    const { data: existingSignupAction } = await supabase
      .from("master_actions")
      .select("id")
      .eq("user_id", userId)
      .eq("action_type", ACTION_TYPE.user_signup)
      .limit(1);
    const alreadyTrackedSignup = Boolean(existingSignupAction?.length);

    try {
      if (!alreadyTrackedSignup) {
        await supabase.from("user_signups").insert({
          user_id: userId,
          email: userEmail,
        });
      }
    } catch (analyticsError) {
      console.error("Analytics insert error (non-blocking):", analyticsError);
    }

    try {
      if (!alreadyTrackedSignup) {
        await supabase.from("master_actions").insert({
          user_id: userId,
          username,
          action_type: ACTION_TYPE.user_signup,
          action_label: "Signed up for Bible Buddy",
          event_metadata: signupSurface(),
          created_at: new Date().toISOString(),
        });
      }
    } catch (actionTrackingError) {
      console.error("Signup action tracking error (non-blocking):", actionTrackingError);
    }

    await saveSignupAttributionToProfile(userId, username, attribution);
    await recordLandingSignupEvent(userId, username, attribution);

    try {
      await fetch("/api/send-welcome-dm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, firstName: username, lastName: "", language: readAppLanguage() }),
      });
    } catch (welcomeError) {
      console.error("Welcome DM failed (non-blocking):", welcomeError);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!agreedToTerms) {
      setError(t("auth.signup.agreeRequired"));
      return;
    }
    setLoading(true);
    setError(null);

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const username = normalizedEmail.split("@")[0] || "New User";

    writePendingSignupAttribution();

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password: normalizedPassword,
      options: {
        emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}${signupNextPath()}` : undefined,
        data: {
          firstName: username,
          first_name: username,
          display_name: username,
        },
      },
    });

    if (error) {
      setLoading(false);
      setError(authErrorText(t, error));
      return;
    }

    const user = data.user;
    if (!user) {
      setLoading(false);
      setError(t("auth.signup.noUser"));
      return;
    }
    if (Array.isArray(user.identities) && user.identities.length === 0) {
      setLoading(false);
      setError(t("auth.signup.emailTaken"));
      return;
    }

    // A real new account exists from here on: everything above is an error or
    // an account that already existed. This is the moment the comment reply
    // that brought them can be credited.
    reportCloserSignup();
    void recordSignup(user.id, user.email, username);
    window.localStorage.setItem(`bb:skip-initial-login:${user.id}`, "1");
    window.localStorage.setItem(`bb:skip-initial-dashboard-view:${user.id}`, "1");

    if (data.session) {
      await recordTermsAcceptance("email_signup");
      await applyReferralCodeIfPresent();
      router.push(signupNextPath());
      return;
    }

    const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password: normalizedPassword,
    });

    if (loginData.session) {
      await recordTermsAcceptance("email_signup");
      await applyReferralCodeIfPresent();
      router.push(signupNextPath());
      return;
    }

    setLoading(false);
    setError(
      loginError?.message?.toLowerCase().includes("email not confirmed")
        ? "Your account was created, but Supabase email confirmation is still turned on. Turn it off in Supabase Auth so new users can enter the dashboard immediately."
        : loginError?.message || t("auth.signup.sessionFailed")
    );
  }

  async function applyReferralCodeIfPresent() {
    const pendingReferrerUserId = referrerUserId.trim() || localStorage.getItem("bb:pending-referrer-user-id") || "";
    if (!pendingReferrerUserId) return;
    try {
      const res = await fetch("/api/ambassador/apply-code", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ referrerUserId: pendingReferrerUserId }),
      });
      if (res.ok) {
        localStorage.removeItem("bb:pending-referrer-user-id");
      }
    } catch (referralError) {
      console.error("Bible Buddy invite apply failed (non-blocking):", referralError);
    }
  }

  async function handleOAuthSignIn(provider: "google") {
    setLoading(true);
    setError(null);

    const redirectTo = typeof window !== "undefined" ? `${window.location.origin}${signupNextPath()}` : undefined;
    if (typeof window !== "undefined") {
      writePendingSignupAttribution();
      window.localStorage.setItem("bb:pending-oauth-signup", provider);
      markTermsAcceptancePending("google_signup");
    }

    // In the app: in-app Safari sheet plus a deep link back. On the web this
    // returns false and the ordinary redirect below runs.
    try {
      const native = await signInWithProviderNatively("google", () => router.replace(signupNextPath()));
      if (native !== false) {
        if (native.ok) {
          router.replace(signupNextPath());
          return;
        }
        setLoading(false);
        if (native.reason !== "cancelled") {
          setError(native.message ?? t("auth.error.signInIncomplete"));
        }
        return;
      }
    } catch (nativeError) {
      setLoading(false);
      setError(nativeError instanceof Error ? nativeError.message : t("auth.error.signInStart"));
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: redirectTo ? { redirectTo } : undefined,
    });

    if (error) {
      setLoading(false);
      setError(authErrorText(t, error));
    }
  }

  // The three links inside the "you agree to" sentences.
  const legalLinks = {
    terms: <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline">{t("auth.legal.terms")}</a>,
    privacy: <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">{t("auth.legal.privacyPolicy")}</a>,
    guidelines: <a href="/community-guidelines" target="_blank" rel="noopener noreferrer" className="underline">{t("auth.legal.guidelines")}</a>,
  };

  return (
    <div className="bb-auth-public flex min-h-screen flex-col bg-[#FAF7EF] text-[#102D4D]">
      <LegalPageThemeReset />
      <style>{`
        /* Cream to the edges, so rubber-banding does not reveal the theme
           system's own background. Matches the app welcome screen. */
        html, body { background-color: #FAF7EF !important; background-image: none !important; }
      `}</style>
      {/* Same reason as the landing page: this renders outside the app shell. */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-5 px-4 pb-4 pt-4 md:pb-6 md:pt-6">
        <BrandHomeLink className="flex items-center gap-3">
          <Image
            src="/TherealiconforBB.png"
            alt="Bible Buddy Logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-cover"
          />
          <div className="text-lg font-bold tracking-tight text-gray-900 md:text-xl">
            Bible Buddy
          </div>
        </BrandHomeLink>
        <PublicHomeButton className="fixed right-5 top-5 z-50 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-black text-[#111827] shadow-[0_10px_24px_rgba(17,24,39,0.06)] transition hover:-translate-y-0.5 sm:right-8" />
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl border border-[#EFE6D6] bg-white/85 px-6 py-8 shadow-[0_24px_70px_rgba(7,22,47,0.08)]">
          <h1 className="mb-2 text-center text-3xl font-black text-[#07162f]">
            {t("auth.signup.title")}
          </h1>
          <p className="mb-7 text-center text-sm font-semibold leading-6 text-[#526075]">
            {t("auth.signup.subtitle")}
          </p>

          {inAppBrowser && (
            <p className="mb-5 rounded-[14px] border border-[#F3C969] bg-[#FFF8E6] px-4 py-3 text-center text-[13px] font-semibold leading-5 text-[#7A5B00]">
              {t("auth.signup.inAppBrowser")}
            </p>
          )}

          <div className="grid gap-2">
            <button
              type="button"
              onClick={() => void handleOAuthSignIn("google")}
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 min-h-[54px] rounded-[14px] border border-[#DCE1E8] bg-white px-4 text-[15px] font-black text-[#1F2937] transition active:scale-[0.99] disabled:opacity-60"
            >
              <GoogleLogo />
              <span>{t("auth.continueGoogle")}</span>
            </button>
          {/* Guideline 4.8: offering Google means Apple must be offered too.
              Native sheet inside the app; on the web it waits for the flag. */}
          <SignInWithAppleButton
            disabled={loading}
            redirectTo={typeof window !== "undefined" ? `${window.location.origin}${signupNextPath()}` : undefined}
            onBeforeSignIn={() => markTermsAcceptancePending("apple_signup")}
            onSignedIn={() => router.replace(signupNextPath())}
            onError={(message) => setError(message)}
          />
            <p className="text-center text-[11px] font-semibold leading-5 text-[#526075]">
              {withLinks(t("auth.legal.agreeContinue"), legalLinks)}
            </p>
          </div>

          <div className="my-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
            <span className="h-px flex-1 bg-[#E7DFCE]" />
            {t("auth.or")}
            <span className="h-px flex-1 bg-[#E7DFCE]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                {t("auth.email")}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-[14px] border border-[#E3DACA] bg-white px-4 py-3.5 text-[15px] text-[#102D4D] outline-none transition focus:border-[#102D4D]"
                placeholder={t("auth.emailPlaceholder")}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                {t("auth.password")}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-[14px] border border-[#E3DACA] bg-white px-4 py-3.5 text-[15px] text-[#102D4D] outline-none transition focus:border-[#102D4D]"
                placeholder={t("auth.signup.passwordPlaceholder")}
              />
            </div>

            <label className="flex items-start gap-2 text-xs font-semibold leading-5 text-gray-700">
              <input
                type="checkbox"
                required
                checked={agreedToTerms}
                onChange={(event) => {
                  setAgreedToTerms(event.target.checked);
                  if (event.target.checked) setError(null);
                }}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#d9e3ee] accent-[#135397]"
              />
              <span>
                {withLinks(t("auth.signup.agree"), legalLinks)}
              </span>
            </label>

            {error && (
              <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !agreedToTerms}
              className="mt-2 flex min-h-[54px] w-full items-center justify-center rounded-[14px] bg-[#102D4D] text-[15px] font-black text-white transition active:scale-[0.99] disabled:opacity-60"
            >
              {loading ? t("auth.signup.creating") : t("auth.signup.create")}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-gray-600">
            {t("auth.signup.haveAccount")}{" "}
            <Link href="/login" className="font-semibold text-black hover:underline">
              {t("auth.logIn")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M21.6 12.23c0-.78-.07-1.53-.2-2.23H12v4.22h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.52Z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.63-2.44l-3.24-2.51c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.6-4.12H3.05v2.59A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 13.89a6 6 0 0 1 0-3.78V7.52H3.05a10 10 0 0 0 0 8.96l3.35-2.59Z" />
      <path fill="#EA4335" d="M12 5.99c1.47 0 2.8.5 3.84 1.5l2.88-2.88C16.97 2.98 14.7 2 12 2a10 10 0 0 0-8.95 5.52l3.35 2.59C7.2 7.75 9.4 5.99 12 5.99Z" />
    </svg>
  );
}
