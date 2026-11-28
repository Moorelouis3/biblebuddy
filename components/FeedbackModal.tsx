"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { ModalShell } from "./ModalShell";
import { useT } from "../lib/i18n/useT";
import type { MessageKey } from "../lib/i18n/messages/en";

/**
 * What an answer shows. The English option is still what is saved to
 * user_feedback and quoted in the admin inbox; this only changes the display.
 * Brand names (Instagram, Threads...) have no entry and show as they are.
 */
const OPTION_KEYS: Record<string, MessageKey> = {
  "Someone I know": "misc.feedback.opt.someoneIKnow",
  Other: "misc.feedback.opt.other",
  "Very happy": "misc.feedback.opt.veryHappy",
  "Somewhat happy": "misc.feedback.opt.somewhatHappy",
  Neutral: "misc.feedback.opt.neutral",
  "Not happy": "misc.feedback.opt.notHappy",
  "Extremely useful": "misc.feedback.opt.extremelyUseful",
  "Very useful": "misc.feedback.opt.veryUseful",
  "Somewhat useful": "misc.feedback.opt.somewhatUseful",
  "Not very useful": "misc.feedback.opt.notVeryUseful",
  Daily: "misc.feedback.opt.daily",
  "4–5 days a week": "misc.feedback.opt.4to5",
  "2–3 days a week": "misc.feedback.opt.2to3",
  "Once in a while": "misc.feedback.opt.onceInAWhile",
  "Very likely": "misc.feedback.opt.veryLikely",
  Likely: "misc.feedback.opt.likely",
  Unlikely: "misc.feedback.opt.unlikely",
};

interface FeedbackModalProps {
  userId: string;
  username: string;
  isOpen: boolean;
  onClose: () => void;
  onDoLater: () => void;
  onNo: () => void;
  /**
   * Skip the "take a short questionnaire?" ask and open on the questions:
   * the person already tapped "Leave us a review" (lib/reviewForm.ts).
   */
  startWithSurvey?: boolean;
}

export function FeedbackModal({
  userId,
  username,
  isOpen,
  onClose,
  onDoLater,
  onNo,
  startWithSurvey = false,
}: FeedbackModalProps) {
  const t = useT();
  const showOption = (option: string) => (OPTION_KEYS[option] ? t(OPTION_KEYS[option]) : option);
  const [submitting, setSubmitting] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isOpen && startWithSurvey) setShowSurvey(true);
  }, [isOpen, startWithSurvey]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Survey questions (EXACT text as specified)
  const questions = [
    {
      id: "discovery_source",
      question: "How did you find out about Bible Buddy?",
      type: "dropdown",
      options: ["Instagram", "Threads", "Facebook", "YouTube", "Someone I know", "Other"],
    },
    {
      id: "happiness_rating",
      question: "How happy are you with Bible Buddy?",
      options: ["Very happy", "Somewhat happy", "Neutral", "Not happy"],
    },
    {
      id: "usefulness_rating",
      question: "How useful do you find Bible Buddy for understanding the Bible?",
      options: ["Extremely useful", "Very useful", "Somewhat useful", "Not very useful"],
    },
    {
      id: "usage_frequency",
      question: "How often would you use Bible Buddy?",
      options: ["Daily", "4–5 days a week", "2–3 days a week", "Once in a while"],
    },
    {
      id: "recommendation_likelihood",
      question: "How likely are you to recommend Bible Buddy to someone else?",
      options: ["Very likely", "Likely", "Neutral", "Unlikely"],
    },
    {
      id: "improvement_feedback",
      question: "If you could change, remove, or add anything to Bible Buddy, what would it be?",
      type: "textarea",
      optional: true,
    },
    {
      id: "review_text",
      question: "Could you write us a 2–3 sentence review for Bible Buddy please?",
      type: "textarea",
      optional: true,
    },
  ];

  const saveDismissal = async () => {
    let finalUsername = username;
    if (!finalUsername) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const meta: any = user.user_metadata || {};
        finalUsername =
          meta.firstName ||
          meta.first_name ||
          (user.email ? user.email.split("@")[0] : null) ||
          "User";
      }
    }

    const { error: dismissError } = await supabase
      .from("user_feedback")
      .upsert({
        user_id: userId,
        username: finalUsername,
        last_dismissed_at: new Date().toISOString(),
        permanently_dismissed: false,
      }, {
        onConflict: "user_id",
      });

    if (dismissError) {
      console.error("[FEEDBACK] Error saving feedback dismissal:", dismissError);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // Get username from auth if not provided
      let finalUsername = username;
      if (!finalUsername) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const meta: any = user.user_metadata || {};
          finalUsername =
            meta.firstName ||
            meta.first_name ||
            (user.email ? user.email.split("@")[0] : null) ||
            "User";
        }
      }

      // Insert feedback with exact column names
      const { error: insertError } = await supabase
        .from("user_feedback")
        .upsert({
          user_id: userId,
          username: finalUsername,
          discovery_source: answers.discovery_source || null,
          happiness_rating: answers.happiness_rating || null,
          usefulness_rating: answers.usefulness_rating || null,
          usage_frequency: answers.usage_frequency || null,
          recommendation_likelihood: answers.recommendation_likelihood || null,
          improvement_feedback: answers.improvement_feedback || null,
          review_text: answers.review_text || null,
        }, {
          onConflict: "user_id",
        });

      if (insertError) {
        console.error("[FEEDBACK] Error submitting feedback:", insertError);
        console.error("[FEEDBACK] Insert error details:", JSON.stringify(insertError, null, 2));
        alert(t("misc.feedback.errSubmit"));
        setSubmitting(false);
        return;
      }

      // Send to analytics inbox
      await sendToAnalyticsInbox(userId, finalUsername, answers);

      // Close modal and hide banner permanently
      onClose();
      // Reload page to hide banner
      window.location.reload();
    } catch (err) {
      console.error("[FEEDBACK] Error in submit:", err);
      alert(t("misc.feedback.errSubmit"));
      setSubmitting(false);
    }
  };

  const handleDoLater = async () => {
    try {
      await saveDismissal();
      onDoLater();
      setShowSurvey(false);
      setAnswers({});
    } catch (err) {
      console.error("[FEEDBACK] Error in do later:", err);
      onDoLater();
    }
  };

  const handleNo = async () => {
    try {
      // Get username from auth if not provided
      let finalUsername = username;
      if (!finalUsername) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const meta: any = user.user_metadata || {};
          finalUsername =
            meta.firstName ||
            meta.first_name ||
            (user.email ? user.email.split("@")[0] : null) ||
            "User";
        }
      }

      // Mark as permanently dismissed - never show again, and save username
      const { error: updateError } = await supabase
        .from("user_feedback")
        .upsert({
          user_id: userId,
          username: finalUsername,
          permanently_dismissed: true,
          // Set a flag to indicate they clicked "No"
          happiness_rating: "Declined survey",
        }, {
          onConflict: "user_id",
        });

      if (updateError) {
        console.error("[FEEDBACK] Error saving no response:", updateError);
      }

      // Permanently hide banner and modal
      onNo();
      setShowSurvey(false);
      setAnswers({});
      // Reload to hide banner
      window.location.reload();
    } catch (err) {
      console.error("[FEEDBACK] Error in no:", err);
      onNo();
    }
  };

  const sendToAnalyticsInbox = async (
    userId: string,
    username: string,
    feedbackData: Record<string, string>
  ) => {
    try {
      // Create a message in admin_logs
      const feedbackText = Object.entries(feedbackData)
        .filter(([_, value]) => value && value.trim())
        .map(([key, value]) => {
          const question = questions.find((q) => q.id === key);
          return `${question?.question || key}: ${value}`;
        })
        .join("\n\n");

      const message = `New Feedback from ${username} (${userId}):\n\n${feedbackText}`;

      // Insert into admin_logs as an inbox message
      const { error: logError } = await supabase
        .from("admin_logs")
        .insert({
          message,
          admin_email: "moorelouis3@gmail.com",
        });

      if (logError) {
        console.error("[FEEDBACK] Error sending to analytics inbox:", logError);
      }
    } catch (err) {
      console.error("[FEEDBACK] Error in sendToAnalyticsInbox:", err);
    }
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={() => {
        void saveDismissal();
        onClose();
        setShowSurvey(false);
        setAnswers({});
      }}
      backdropColor="bg-black/50"
    >
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {!showSurvey ? (
            <>
              {/* Personal Message (EXACT text) */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">{t("misc.feedback.hey", { name: username })}</h2>
                <p className="text-gray-700 text-lg">
                  {t("misc.feedback.thanks")}
                </p>
                <p className="text-gray-700 text-lg mt-2">
                  {t("misc.feedback.ask")}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end">
                <button
                  onClick={handleNo}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  {t("misc.feedback.no")}
                </button>
                <button
                  onClick={handleDoLater}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  {t("misc.feedback.doLater")}
                </button>
                <button
                  onClick={() => setShowSurvey(true)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {t("misc.feedback.takeSurvey")}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Survey Questions */}
              <div className="space-y-6 mb-6">
                {questions.map((q) => (
                  <div key={q.id}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t(`misc.feedback.q.${q.id}` as MessageKey)}
                      {q.optional && <span className="text-gray-500 text-xs ml-2">{t("misc.feedback.optional")}</span>}
                    </label>
                    {q.type === "textarea" ? (
                      <textarea
                        value={answers[q.id] || ""}
                        onChange={(e) =>
                          setAnswers({ ...answers, [q.id]: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={4}
                        placeholder={q.optional ? t("misc.feedback.answerOptional") : t("misc.feedback.answer")}
                      />
                    ) : q.type === "dropdown" ? (
                      <select
                        value={answers[q.id] || ""}
                        onChange={(e) =>
                          setAnswers({ ...answers, [q.id]: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">{t("misc.common.selectOption")}</option>
                        {q.options?.map((option) => (
                          <option key={option} value={option}>
                            {showOption(option)}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="space-y-2">
                        {q.options?.map((option) => (
                          <label
                            key={option}
                            className="flex items-center space-x-2 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={option}
                              checked={answers[q.id] === option}
                              onChange={(e) =>
                                setAnswers({ ...answers, [q.id]: e.target.value })
                              }
                              className="text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-gray-700">{showOption(option)}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setShowSurvey(false);
                    setAnswers({});
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                  disabled={submitting}
                >
                  {t("misc.common.back")}
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={submitting}
                >
                  {submitting ? t("misc.common.sending") : t("misc.feedback.send")}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
