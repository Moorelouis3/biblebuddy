"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { ModalShell } from "./ModalShell";
import { useT } from "../lib/i18n/useT";

type FeedOnboardingModalProps = {
  isOpen: boolean;
  userId: string;
  onFinished: () => void;
};

const TOTAL_STEPS = 4;

export function FeedOnboardingModal({ isOpen, userId, onFinished }: FeedOnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [agreed, setAgreed] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = useT();

  const progressText = t("feed.onboarding.progress", { step: currentStep, total: TOTAL_STEPS });

  async function handleFinish() {
    if (isSaving) return;
    setError(null);
    try {
      setIsSaving(true);
      await supabase
        .from("profile_stats")
        .upsert({ user_id: userId, feed_onboarding_completed: true }, { onConflict: "user_id" });
      onFinished();
    } catch {
      setError(t("feed.onboarding.saveError"));
    } finally {
      setIsSaving(false);
    }
  }

  function handleContinue() {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((s) => s + 1);
    } else {
      void handleFinish();
    }
  }

  const canContinue = currentStep === 3 ? agreed : true;

  return (
    <ModalShell isOpen={isOpen} zIndex="z-[200]" backdropColor="bg-black/70">
      <div
        className="relative w-full max-w-3xl rounded-[32px] bg-white shadow-2xl shadow-black/30 ring-1 ring-black/10 p-2 md:p-3"
        role="dialog"
        aria-modal="true"
        aria-label={t("feed.onboarding.ariaLabel")}
      >
        <div className="rounded-3xl bg-blue-50/80 px-5 md:px-8 py-8 md:py-10 flex flex-col justify-center">
          <div className="absolute right-7 top-6 text-xs font-medium text-gray-500">{progressText}</div>

          <div className="w-full mx-auto">
            <div className="w-full max-w-2xl mx-auto rounded-2xl border border-blue-100 bg-white/80 px-5 md:px-7 py-6 md:py-7 max-h-[58vh] overflow-y-auto">

              {/* ── Step 1 — Welcome ────────────────────────────────────────── */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                    {t("feed.onboarding.welcome.title")}
                  </h2>
                  <div className="space-y-4 text-sm md:text-[15px] text-gray-600 leading-7 max-w-xl">
                    <p>
                      {t("feed.onboarding.welcome.p1")}
                    </p>
                    <p>
                      {t("feed.onboarding.welcome.p2")}
                    </p>
                    <p>
                      {t("feed.onboarding.welcome.p3")}
                    </p>
                  </div>
                </div>
              )}

              {/* ── Step 2 — Three Feed Views ───────────────────────────────── */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                    {t("feed.onboarding.views.title")}
                  </h2>
                  <div className="space-y-5 text-sm md:text-[15px] text-gray-600 leading-7 max-w-xl">
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 px-5 py-4 space-y-1">
                      <p className="font-semibold text-gray-800">🌍 {t("feed.onboarding.views.community.title")}</p>
                      <p>{t("feed.onboarding.views.community.body")}</p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 px-5 py-4 space-y-1">
                      <p className="font-semibold text-gray-800">👥 {t("feed.onboarding.views.buddies.title")}</p>
                      <p>{t("feed.onboarding.views.buddies.body")}</p>
                    </div>
                    <div className="rounded-2xl border border-gray-100 bg-gray-50 px-5 py-4 space-y-1">
                      <p className="font-semibold text-gray-800">📋 {t("feed.onboarding.views.mine.title")}</p>
                      <p>{t("feed.onboarding.views.mine.body")}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 3 — Community Guidelines ──────────────────────────── */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                    {t("feed.onboarding.rules.title")}
                  </h2>
                  <p className="text-sm md:text-[15px] text-gray-600 leading-7 max-w-xl">
                    {t("feed.onboarding.rules.intro")}
                  </p>
                  <ul className="space-y-3.5 text-sm md:text-[15px] text-gray-700 max-w-xl">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">1</span>
                      <span><strong className="text-gray-800">{t("feed.onboarding.rules.1.lead")}</strong> {t("feed.onboarding.rules.1.body")}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">2</span>
                      <span><strong className="text-gray-800">{t("feed.onboarding.rules.2.lead")}</strong> {t("feed.onboarding.rules.2.body")}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">3</span>
                      <span><strong className="text-gray-800">{t("feed.onboarding.rules.3.lead")}</strong> {t("feed.onboarding.rules.3.body")}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">4</span>
                      <span><strong className="text-gray-800">{t("feed.onboarding.rules.4.lead")}</strong> {t("feed.onboarding.rules.4.body")}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">5</span>
                      <span><strong className="text-gray-800">{t("feed.onboarding.rules.5.lead")}</strong> {t("feed.onboarding.rules.5.body")}</span>
                    </li>
                  </ul>
                  <label className="flex items-center gap-3 cursor-pointer pt-2">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-300 accent-blue-600 cursor-pointer"
                    />
                    <span className="text-sm md:text-[15px] font-semibold text-gray-800">
                      {t("feed.onboarding.rules.agree")}
                    </span>
                  </label>
                </div>
              )}

              {/* ── Step 4 — How to Engage ──────────────────────────────────── */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                    {t("feed.onboarding.how.title")}
                  </h2>
                  <div className="space-y-4 text-sm md:text-[15px] text-gray-600 leading-7 max-w-xl">
                    <p>{t("feed.onboarding.how.intro")}</p>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <span className="text-lg">❤️</span>
                        <span><strong className="text-gray-800">{t("feed.onboarding.how.react.lead")}</strong> {t("feed.onboarding.how.react.body")}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-lg">💬</span>
                        <span><strong className="text-gray-800">{t("feed.onboarding.how.comment.lead")}</strong> {t("feed.onboarding.how.comment.body")}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-lg">👤</span>
                        <span><strong className="text-gray-800">{t("feed.onboarding.how.name.lead")}</strong> {t("feed.onboarding.how.name.body")}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-lg">✍️</span>
                        <span><strong className="text-gray-800">{t("feed.onboarding.how.post.lead")}</strong> {t("feed.onboarding.how.post.body")}</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-lg">🔄</span>
                        <span><strong className="text-gray-800">{t("feed.onboarding.how.check.lead")}</strong> {t("feed.onboarding.how.check.body")}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          <div className="mt-8 flex items-center justify-between gap-3 max-w-2xl mx-auto flex-wrap sm:flex-nowrap">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                disabled={isSaving}
                className="px-4 py-4 rounded-2xl text-sm md:text-base font-semibold border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {t("feed.onboarding.back")}
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={handleContinue}
              disabled={isSaving || !canContinue}
              className="px-6 py-4 rounded-2xl text-sm md:text-base font-semibold bg-blue-600 text-white shadow-sm hover:bg-blue-700 transition disabled:bg-blue-300 disabled:cursor-not-allowed"
            >
              {isSaving
                ? t("feed.action.saving")
                : currentStep === TOTAL_STEPS
                ? t("feed.onboarding.letsGo")
                : t("feed.onboarding.continue")}
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
