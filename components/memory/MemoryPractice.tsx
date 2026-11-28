"use client";

/**
 * One Bible Memory session, in either of its two modes (2026-11-26):
 *
 *   learn  one verse, ten steps on that verse alone, no hearts to lose. It
 *          ends by asking "Do you know this verse now?" - "I know it" moves
 *          the verse to the known list, "Keep studying" leaves it where it is.
 *   test   ten questions across the verses the reader has said they know,
 *          with hearts, and a clean test moves a verse up a medal.
 *
 * Before that date there was one mode that mixed every saved verse into five
 * questions. Louis: "that's not how you learn."
 *
 * The rules (what is asked, what counts as right, the points) are all in
 * lib/bibleMemoryGames.ts. This file is only the screens.
 *
 * Game look since 2026-11-24 (Louis: "on the same level as the trivia and the
 * Bible matching game"): the verse's own painted scene, three hearts, speed
 * points and a streak like Bible Trivia, each question dealt in on a
 * parchment card, sounds, and the Trivia ending. Two games were added: First
 * letters and The fading verse. A verse earns a medal as it climbs (Bronze,
 * Silver, Gold), shown on the results.
 *
 * Progress is written after every answer, not at the end, so leaving half way
 * through keeps what was done. Running out of hearts ends the run early, but
 * every answer given still counts toward the verse's practice.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { FloatPoints, GameHud, GameResults, GameStage, GameTopBar } from "@/components/games/GameStage";
import { ACTION_TYPE } from "@/lib/actionTypes";
import { logActionToMasterActions } from "@/lib/actionRecorder";
import { saveMemoryProgress, setMemoryVerseKnown } from "@/lib/bibleMemory";
import {
  answerPoints,
  buildLearnSession,
  buildTestSession,
  cleanVerseText,
  firstLetter,
  HEARTS,
  isFadePickCorrect,
  isFillChoiceCorrect,
  isOrderCorrect,
  LETTERS_SLIPS,
  medalFor,
  sessionStars,
  summariseSession,
  type AnswerResult,
  type FadeQuestion,
  type FillQuestion,
  type LettersQuestion,
  type MemoryQuestion,
  type MemoryVerse,
  type OrderQuestion,
  type OrderTile,
  type ReadQuestion,
  type ReciteQuestion,
  type ReferenceQuestion,
} from "@/lib/bibleMemoryGames";
import { bookScene } from "@/lib/games/bookScene";
import { matchSound } from "@/lib/match/sound";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import type { AppLanguage } from "@/lib/i18n/language";
import { showReference, verseReference } from "./memoryReference";

type Props = {
  mode: "learn" | "test";
  userId: string;
  /** Every saved verse. The test picks the known ones; learning borrows wrong choices from the rest. */
  verses: MemoryVerse[];
  /** Learn mode: the one verse being studied. */
  focus?: MemoryVerse | null;
  onFinished: () => void;
  onExit: () => void;
  onAgain: () => void;
};

// Each game's title and one-line instruction: play.memory.game.<type>.title / .hint
// in lib/i18n/messages/en/play.ts.

/** An answer, or the read-it step, which is not a question and is never scored. */
type Mark = AnswerResult & { unscored?: boolean };

const MEDAL_ICON: Record<string, string> = { Bronze: "🥉", Silver: "🥈", Gold: "🥇" };

/** A verse in quotation marks: “English”, „Deutsch“. */
function quoted(text: string, language: AppLanguage): string {
  return language === "de" ? `„${text}“` : `“${text}”`;
}
const CALLOUTS: Record<number, MessageKey> = { 3: "play.callout.amen", 5: "play.callout.hallelujah" };

export default function MemoryPractice({ mode, userId, verses, focus = null, onFinished, onExit, onAgain }: Props) {
  const t = useT();
  const learning = mode === "learn";
  // Built once per session: the verse list must not reshuffle the questions
  // when progress saves and the parent hands down fresh rows.
  const [questions] = useState<MemoryQuestion[]>(() =>
    learning
      ? focus
        ? buildLearnSession(focus, verses.filter((other) => other.id !== focus.id))
        : []
      : buildTestSession(verses, verses, new Date()),
  );
  const [startVerses] = useState<MemoryVerse[]>(() => verses);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Mark[]>([]);
  const [known, setKnown] = useState<"no" | "saving" | "yes" | "failed">("no");
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [hearts, setHearts] = useState(HEARTS);
  const [score, setScore] = useState(0);
  const [bump, setBump] = useState(0);
  const [streak, setStreak] = useState(0);
  const [float, setFloat] = useState<{ id: number; text: string } | null>(null);
  const [callout, setCallout] = useState<{ id: number; text: string } | null>(null);
  const [shake, setShake] = useState(0);
  const askedAt = useRef(0);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  // Running totals per verse, so each write is the true count and not a
  // stale one from when the session opened.
  const tallies = useRef(new Map<string, { correct: number; mistakes: number }>());

  const question = questions[index] ?? null;
  const verseById = useMemo(() => new Map(startVerses.map((verse) => [verse.id, verse])), [startVerses]);
  const firstVerse = verseById.get(questions[0]?.verseId ?? "");
  const [scene] = useState(() => bookScene(firstVerse?.book ?? "Psalms", firstVerse?.chapter ?? 1));

  useEffect(() => {
    askedAt.current = performance.now();
  }, [index]);

  useEffect(() => {
    if (answered === null) return;
    // On a phone the result panel lands below the fold. Bring Next into view.
    const timer = window.setTimeout(() => nextRef.current?.scrollIntoView({ block: "end", behavior: "smooth" }), 120);
    return () => window.clearTimeout(timer);
  }, [answered]);

  useEffect(() => {
    if (!shake) return;
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove("bbg-shake");
    void el.offsetWidth;
    el.classList.add("bbg-shake");
  }, [shake]);

  function recordAnswer(correct: boolean) {
    if (!question || answered !== null) return;
    setAnswered(correct);
    setResults((current) => [...current, { verseId: question.verseId, correct }]);

    if (correct) {
      const seconds = (performance.now() - askedAt.current) / 1000;
      const nextStreak = streak + 1;
      const points = answerPoints(question.type, seconds, nextStreak);
      setStreak(nextStreak);
      setScore((value) => value + points);
      setBump((n) => n + 1);
      setFloat({ id: Date.now(), text: `+${points}` });
      if (CALLOUTS[nextStreak]) setCallout({ id: Date.now(), text: t(CALLOUTS[nextStreak]) });
      matchSound.match(Math.min(nextStreak, 6));
      if (nextStreak >= 3) window.setTimeout(() => matchSound.power(), 120);
    } else {
      setStreak(0);
      // Learning has no hearts: a miss shows the verse and carries on.
      if (!learning) setHearts((value) => Math.max(0, value - 1));
      setShake((n) => n + 1);
      matchSound.lose();
    }

    const verse = verseById.get(question.verseId);
    if (!verse) return;
    const tally = tallies.current.get(verse.id) ?? { correct: 0, mistakes: 0 };
    if (correct) tally.correct += 1;
    else tally.mistakes += 1;
    tallies.current.set(verse.id, tally);
    void saveMemoryProgress(userId, verse.id, {
      correct_count: verse.correct_count + tally.correct,
      mistake_count: verse.mistake_count + tally.mistakes,
      last_practised_at: new Date().toISOString(),
    }).then((ok) => {
      if (!ok) setSaveFailed(true);
    });
  }

  /** The read-it step: nothing to get right, so it moves straight on. */
  function readDone() {
    if (!question || answered !== null) return;
    const nextResults: Mark[] = [...results, { verseId: question.verseId, correct: true, unscored: true }];
    setResults(nextResults);
    matchSound.swap();
    if (index < questions.length - 1) setIndex(index + 1);
    else void finish(nextResults);
  }

  async function markKnown() {
    if (!focus || known === "saving" || known === "yes") return;
    setKnown("saving");
    const ok = await setMemoryVerseKnown(userId, focus.id, true);
    setKnown(ok ? "yes" : "failed");
    if (ok) onFinished();
  }

  async function finish(everyMark: Mark[]) {
    setFinishing(true);
    const allResults = everyMark.filter((mark) => !mark.unscored);
    // Learning never moves a verse's medal: that is what the test is for. Its
    // right and wrong counts were already written answer by answer.
    const outcomes = learning ? [] : summariseSession(startVerses, allResults);
    const now = new Date().toISOString();
    const saved = await Promise.all(
      outcomes.map((outcome) => {
        const verse = verseById.get(outcome.verseId);
        if (!verse) return Promise.resolve(true);
        return saveMemoryProgress(userId, verse.id, {
          level: outcome.level,
          correct_count: verse.correct_count + outcome.correct,
          mistake_count: verse.mistake_count + outcome.mistakes,
          last_practised_at: now,
        });
      }),
    );
    if (saved.some((ok) => !ok)) setSaveFailed(true);

    // One logged action per finished session. It keeps the streak alive like
    // any other action, and lib/pointsEngine.ts only scores two of them a day.
    // A failure here must not cost the person their results screen.
    const right = allResults.filter((result) => result.correct).length;
    try {
      await logActionToMasterActions(
        userId,
        ACTION_TYPE.bible_memory_session_completed,
        `Bible Memory ${learning ? "study" : "test"} - ${right}/${allResults.length}`,
      );
    } catch {
      // Logged by the recorder. Practice progress is already saved above.
    }
    setFinishing(false);
    setDone(true);
    onFinished();
  }

  function next() {
    if ((learning || hearts > 0) && index < questions.length - 1) {
      setIndex(index + 1);
      setAnswered(null);
      cardRef.current?.scrollIntoView({ block: "start" });
      return;
    }
    void finish(results);
  }

  const outOfHearts = !learning && hearts <= 0;
  const lastQuestion = index >= questions.length - 1;

  if (!question && !done) {
    return (
      <GameStage scene={scene}>
        <GameTopBar title={t("play.memory.title")} onBack={onExit} />
        <div className="bbg-col">
          <div className="bbg-parch text-center">
            <p className="bbg-serif text-lg font-bold">
              {learning ? t("play.memory.empty.learn") : t("play.memory.empty.test")}
            </p>
            <button type="button" onClick={onExit} className="bbg-btn bbg-btn-green mt-4">
              {t("play.memory.backToVerses")}
            </button>
          </div>
        </div>
      </GameStage>
    );
  }

  if (done && learning && focus) {
    const scored = results.filter((result) => !result.unscored);
    const right = scored.filter((result) => result.correct).length;
    return (
      <GameStage scene={scene}>
        <style>{MEM_CSS}</style>
        <GameTopBar title={t("play.memory.title")} sub={verseReference(focus, t.language)} onBack={onExit} />
        <div className="bbg-col">
          <GameResults
            heading={known === "yes" ? t("play.memory.result.knowIt") : t("play.memory.result.verseFinished")}
            name={verseReference(focus, t.language)}
            stars={sessionStars(right, scored.length)}
            score={score}
            lines={<p>{t("play.memory.result.right", { right, total: scored.length })}</p>}
          >
            <p className="bbg-serif text-[16px] font-bold leading-7">{quoted(cleanVerseText(focus.verse_text), t.language)}</p>
            {known === "yes" ? (
              <>
                <p className="text-[14px] font-black">{t("play.memory.result.moved")}</p>
                <button type="button" onClick={onExit} className="bbg-btn bbg-btn-green">
                  {t("play.memory.backToVerses")}
                </button>
              </>
            ) : (
              <>
                <p className="bbg-serif text-[19px] font-black">{t("play.memory.result.knowNow")}</p>
                <button type="button" onClick={() => void markKnown()} disabled={known === "saving"} className="bbg-btn bbg-btn-green">
                  {known === "saving" ? t("play.memory.saving") : t("play.memory.result.iKnowIt")}
                </button>
                <button type="button" onClick={onExit} className="bbg-btn bbg-btn-cream">
                  {t("play.memory.result.keepStudying")}
                </button>
                <button type="button" onClick={onAgain} className="bbmem-small mx-auto">
                  {t("play.memory.result.studyAgain")}
                </button>
                {known === "failed" ? (
                  <p className="text-[13px] font-bold">{t("play.memory.result.knownFailed")}</p>
                ) : null}
                {saveFailed ? <p className="text-[13px] font-bold">{t("play.memory.result.someNotSaved")}</p> : null}
              </>
            )}
          </GameResults>
        </div>
      </GameStage>
    );
  }

  if (done) {
    const right = results.filter((result) => result.correct).length;
    const outcomes = summariseSession(startVerses, results);
    const stars = sessionStars(right, results.length);
    return (
      <GameStage scene={scene}>
        <style>{MEM_CSS}</style>
        <GameTopBar title={t("play.memory.title")} onBack={onExit} />
        <div className="bbg-col">
          <GameResults
            heading={outOfHearts ? t("play.memory.result.outOfHearts") : stars === 3 ? t("play.memory.result.perfect") : t("play.memory.result.testFinished")}
            name={t("play.memory.title")}
            stars={stars}
            score={score}
            lines={<p>{t("play.memory.result.right", { right, total: results.length })}</p>}
          >
            <ul className="flex flex-col gap-2 text-left">
              {outcomes.map((outcome) => {
                const verse = verseById.get(outcome.verseId);
                if (!verse) return null;
                const before = medalFor(verse.level);
                const after = medalFor(outcome.level);
                const up = outcome.level > verse.level;
                return (
                  <li key={outcome.verseId} className={`bbmem-row${up ? " is-up" : ""}`}>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-black">{verseReference(verse, t.language)}</span>
                      <span className="block text-[12px] font-bold opacity-80">
                        {outcome.mistakes === 0 ? t("play.memory.result.allRight") : t("play.memory.result.toReview", { correct: outcome.correct, mistakes: outcome.mistakes })}
                      </span>
                    </span>
                    <span className="bbmem-medal-change">
                      {up && after ? (
                        <>
                          <span className="bbmem-medal is-new">{MEDAL_ICON[after]}</span>
                          <span className="text-[12px] font-black">{t(`play.memory.medalUp.${after}`)}</span>
                        </>
                      ) : after ? (
                        <span className="bbmem-medal">{MEDAL_ICON[after]}</span>
                      ) : before && !after ? (
                        <span className="text-[12px] font-black">{t("play.memory.result.reviewSoon")}</span>
                      ) : (
                        <span className="text-[12px] font-black">{t("play.memory.result.keepGoing")}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-[13px] font-bold">
              {saveFailed ? t("play.memory.result.notSavedCheck") : t("play.memory.result.saved")}
            </p>
            <button type="button" onClick={onAgain} className="bbg-btn bbg-btn-green">
              {t("play.memory.result.testAgain")}
            </button>
            <button type="button" onClick={onExit} className="bbg-btn bbg-btn-cream">
              {t("play.memory.backToVerses")}
            </button>
          </GameResults>
        </div>
      </GameStage>
    );
  }

  if (!question) return null;
  const verse = verseById.get(question.verseId);
  const fullText = verse ? cleanVerseText(verse.verse_text) : "";
  const reference = verse ? verseReference(verse, t.language) : "";

  return (
    <GameStage scene={scene}>
      <style>{MEM_CSS}</style>
      <GameTopBar
        title={t("play.memory.title")}
        sub={learning ? reference : t("play.memory.testProgress", { number: index + 1, total: questions.length })}
        onBack={onExit}
      />
      <div className="bbg-col">
        <div className="relative">
          <GameHud
            items={[
              ...(learning
                ? [{ label: t("play.memory.hud.step"), value: `${index + 1}/${questions.length}` }]
                : []),
              ...(learning ? [] : [{
                label: t("play.memory.hud.hearts"),
                value: (
                  <span className="bbmem-hearts" aria-label={t("play.memory.hud.heartsAria", { hearts, total: HEARTS })}>
                    {Array.from({ length: HEARTS }, (_, i) => (
                      <span key={i} className={i < hearts ? "" : "is-gone"}>
                        ❤
                      </span>
                    ))}
                  </span>
                ),
              }]),
              { label: t("play.memory.hud.streak"), value: streak ? `🔥${streak}` : "0" },
              { label: t("play.memory.hud.score"), value: score.toLocaleString(t.locale), bump },
            ]}
          />
          {float ? <FloatPoints key={float.id} id={float.id} text={float.text} /> : null}
        </div>

        <div className="bbmem-dots" aria-hidden="true">
          {questions.map((_, i) => {
            const result = results[i];
            return <span key={i} className={result ? (result.correct ? "is-right" : "is-wrong") : i === index ? "is-now" : ""} />;
          })}
        </div>

        <div ref={cardRef} key={index} className="bbg-parch bbmem-card">
          <p className="bbmem-chip">{t(`play.memory.game.${question.type}.title`)}</p>
          <p className="mt-1 text-center text-[13px] font-bold opacity-80">{t(`play.memory.game.${question.type}.hint`)}</p>
          <div className="mt-4">
            {question.type === "read" ? (
              <ReadStep question={question} onDone={readDone} />
            ) : question.type === "recite" ? (
              <ReciteStep question={question} locked={answered !== null} onDone={recordAnswer} />
            ) : question.type === "fill" ? (
              <FillGame question={question} locked={answered !== null} onDone={recordAnswer} />
            ) : question.type === "order" ? (
              <OrderGame question={question} locked={answered !== null} onDone={recordAnswer} />
            ) : question.type === "letters" ? (
              <LettersGame question={question} locked={answered !== null} onDone={recordAnswer} />
            ) : question.type === "fade" ? (
              <FadeGame question={question} locked={answered !== null} onDone={recordAnswer} />
            ) : (
              <ReferenceGame question={question} locked={answered !== null} onDone={recordAnswer} />
            )}
          </div>

          {answered !== null ? (
            <div className={`bbmem-answer ${answered ? "is-right" : "is-wrong"}`}>
              <p className="bbg-serif text-[20px] font-black">{answered
                  ? question.type === "recite" ? t("play.memory.answer.wellDone") : t("play.memory.answer.correct")
                  : outOfHearts ? t("play.memory.answer.outOfHearts") : question.type === "recite" ? t("play.memory.answer.nearly") : t("play.memory.answer.notQuite")}</p>
              <p className="bbg-serif mt-2 text-[18px] font-bold leading-7">{fullText}</p>
              <p className="mt-1 text-[13px] font-black opacity-80">
                {reference} · {question.translation}
              </p>
              <button type="button" ref={nextRef} onClick={next} disabled={finishing} className="bbg-btn bbg-btn-green mt-4">
                {finishing ? t("play.memory.saving") : outOfHearts || lastQuestion ? (learning ? t("play.memory.answer.finish") : t("play.memory.answer.seeResults")) : t("play.memory.answer.next")}
              </button>
            </div>
          ) : null}
        </div>
      </div>
      {callout ? (
        <span key={callout.id} className="bbg-callout" aria-hidden="true">
          {callout.text}
        </span>
      ) : null}
    </GameStage>
  );
}

const MEM_CSS = `
.bbmem-card { animation: bbmem-deal .45s cubic-bezier(.2,.9,.3,1.15) both; }
.bbmem-chip { display:table; margin: 0 auto; padding: 4px 18px; border-radius:999px; font-family: Georgia, serif; font-weight:900; font-size:13px; letter-spacing:.08em; text-transform:uppercase;
  color:#fff8dc !important; background: linear-gradient(180deg,#3d9a5c,#1f6b3a); box-shadow: 0 2px 0 #0e3a1e; }
.bbmem-hearts { display:inline-flex; gap:2px; color:#d6283b; font-size: clamp(15px, 4.6vw, 20px); }
.bbmem-hearts .is-gone { color: rgba(120,84,40,.3); animation: bbmem-break .5s ease-out; }
.bbmem-dots { display:flex; justify-content:center; gap:8px; }
.bbmem-dots span { width:12px; height:12px; border-radius:999px; background: rgba(255,243,220,.45); border:2px solid rgba(59,36,18,.5); }
.bbmem-dots span.is-now { background:#f6c445; transform: scale(1.25); }
.bbmem-dots span.is-right { background:#34a35a; }
.bbmem-dots span.is-wrong { background:#d6283b; }
.bbmem-verse { font-family: Georgia, serif; font-weight:700; font-size:19px; line-height:1.75; color:#2a1a0c; }
.bbmem-gap { display:inline-block; min-width:3.6rem; margin: 0 2px; padding: 0 6px; border-bottom: 3px solid rgba(138,90,18,.6); border-radius:4px; text-align:center; background: rgba(138,90,18,.08); }
.bbmem-gap.is-now { background: rgba(246,196,69,.35); border-bottom-color:#8a5a12; animation: bbg-pulse 1.1s ease-in-out infinite; }
.bbmem-word-in { display:inline-block; padding: 0 4px; border-radius:6px; background: rgba(52,163,90,.18); animation: bbg-pop-in .3s cubic-bezier(.2,.9,.3,1.5); }
.bbmem-word-miss { display:inline-block; padding: 0 4px; border-radius:6px; background: rgba(214,40,59,.16); }
.bbmem-choice { display:flex; align-items:center; justify-content:center; min-height:56px; padding: 6px 12px; border-radius:14px; cursor:pointer;
  font-family: Georgia, serif; font-weight:900; font-size:17px; color:#3b2412; background: linear-gradient(180deg,#fff9e8,#f1dfb2); border:2px solid #b8893c; box-shadow: 0 3px 0 #7a5320;
  animation: bbmem-slide .4s cubic-bezier(.2,.9,.3,1.2) both; transition: transform .08s; }
.bbmem-choice:active { transform: translateY(2px); box-shadow: 0 1px 0 #7a5320; }
.bbmem-choice.is-right { color:#fff8dc; background: linear-gradient(180deg,#3d9a5c,#1f6b3a); border-color:#14502a; box-shadow: 0 3px 0 #0e3a1e; }
.bbmem-choice.is-wrong { color:#fff8dc; background: linear-gradient(180deg,#e0505f,#b41d2e); border-color:#7c111e; box-shadow: 0 3px 0 #5a0b15; animation: bbg-shake .35s; }
.bbmem-choice:disabled { cursor:default; }
.bbmem-tile { padding: 8px 12px; border-radius:12px; cursor:pointer; font-family: Georgia, serif; font-weight:900; font-size:16px; color:#3b2412;
  background: linear-gradient(180deg,#fff9e8,#f1dfb2); border:2px solid #b8893c; box-shadow: 0 3px 0 #7a5320; animation: bbg-pop-in .3s both; }
.bbmem-tile:active { transform: translateY(2px); }
.bbmem-tile.is-wrong { animation: bbg-shake .35s; background: linear-gradient(180deg,#ffd6d9,#f3a3aa); }
.bbmem-tray { display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-height:3.6rem; padding:8px; border-radius:14px; border: 2px dashed #b8893c; background: rgba(255,249,232,.55); }
.bbmem-tray.is-right { border-style:solid; border-color:#1f6b3a; background: rgba(52,163,90,.15); }
.bbmem-tray.is-wrong { border-style:solid; border-color:#b41d2e; background: rgba(214,40,59,.12); }
.bbmem-keys { display:grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap:8px; }
.bbmem-key { min-height:54px; border-radius:14px; cursor:pointer; font-family: Georgia, serif; font-weight:900; font-size:24px; color:#3b2412;
  background: linear-gradient(180deg,#fff9e8,#f1dfb2); border:2px solid #b8893c; box-shadow: 0 3px 0 #7a5320; }
.bbmem-key:active { transform: translateY(2px); box-shadow: 0 1px 0 #7a5320; }
.bbmem-key.is-wrong { animation: bbg-shake .35s; background: linear-gradient(180deg,#ffd6d9,#f3a3aa); }
.bbmem-small { padding: 6px 14px; border-radius:999px; font-weight:900; font-size:13px; color:#3b2412; border:2px solid #b8893c; background: rgba(255,249,232,.8); }
.bbmem-small:disabled { opacity:.4; }
.bbmem-answer { margin-top:18px; padding:14px; border-radius:16px; text-align:center; animation: bbg-rise .35s both; }
.bbmem-answer.is-right { background: rgba(52,163,90,.16); border:2px solid #1f6b3a; }
.bbmem-answer.is-wrong { background: rgba(214,40,59,.1); border:2px solid #b41d2e; }
.bbmem-answer.is-right p:first-child { color:#1f6b3a !important; }
.bbmem-answer.is-wrong p:first-child { color:#b41d2e !important; }
.bbmem-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:12px; background: rgba(138,90,18,.1); }
.bbmem-row.is-up { background: rgba(246,196,69,.3); border:2px solid #d9a521; }
.bbmem-medal-change { display:flex; align-items:center; gap:4px; flex:none; }
.bbmem-medal { font-size:26px; line-height:1; }
.bbmem-medal.is-new { animation: bbg-star .6s 1s cubic-bezier(.2,.9,.3,1.4) both; }
@keyframes bbmem-deal { from { opacity:0; transform: perspective(800px) rotateY(-35deg) translateX(40px) scale(.94); } to { opacity:1; transform:none; } }
@keyframes bbmem-slide { from { opacity:0; transform: translateY(16px) scale(.96); } }
@keyframes bbmem-break { 0% { transform: scale(1.6); color:#d6283b; } 100% { transform: scale(1); } }
`;

// ───────────────────────── read it, and say it ─────────────────────────

function ReadStep({ question, onDone }: { question: ReadQuestion; onDone: () => void }) {
  const t = useT();
  return (
    <div className="text-center">
      <p className="bbmem-verse" style={{ fontSize: 22 }}>
        {quoted(question.text, t.language)}
      </p>
      <p className="mt-2 text-[14px] font-black opacity-80">
        {showReference(question.reference, t.language)} · {question.translation}
      </p>
      <button type="button" onClick={onDone} className="bbg-btn bbg-btn-green mt-5">
        {t("play.memory.read.done")}
      </button>
    </div>
  );
}

function ReciteStep({ question, locked, onDone }: { question: ReciteQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  const [shown, setShown] = useState(false);
  if (locked) return null;
  return (
    <div className="text-center">
      <p className="bbg-serif text-[22px] font-black">{showReference(question.reference, t.language)}</p>
      <p className="text-[12px] font-black opacity-70">{question.translation}</p>
      {shown ? (
        <>
          <p className="bbmem-verse mt-3">{quoted(question.text, t.language)}</p>
          <p className="mt-4 text-[14px] font-black">{t("play.memory.recite.check")}</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => onDone(true)} className="bbmem-choice">
              {t("play.memory.recite.hadIt")}
            </button>
            <button type="button" onClick={() => onDone(false)} className="bbmem-choice">
              {t("play.memory.recite.notYet")}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="bbmem-tray mt-3 justify-center" style={{ minHeight: "6rem" }}>
            <span className="px-2 text-[14px] font-bold opacity-70">{t("play.memory.recite.hidden")}</span>
          </div>
          <button type="button" onClick={() => setShown(true)} className="bbg-btn bbg-btn-green mt-4">
            {t("play.memory.recite.show")}
          </button>
        </>
      )}
    </div>
  );
}

// ───────────────────────── fill in the blank ─────────────────────────

function FillGame({ question, locked, onDone }: { question: FillQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  // One entry per blank answered so far: the word that was tapped.
  const [picks, setPicks] = useState<string[]>([]);
  const current = question.blanks[picks.length] ?? null;
  const blankAt = useMemo(() => new Map(question.blanks.map((blank, order) => [blank.index, order])), [question]);

  function choose(choice: string) {
    if (locked || !current) return;
    const nextPicks = [...picks, choice];
    setPicks(nextPicks);
    if (isFillChoiceCorrect(current, choice)) matchSound.swap();
    if (nextPicks.length === question.blanks.length) {
      onDone(nextPicks.every((pick, order) => isFillChoiceCorrect(question.blanks[order], pick)));
    }
  }

  return (
    <div>
      <p className="text-center text-[13px] font-black opacity-80">
        {showReference(question.reference, t.language)} · {question.translation}
      </p>
      <p className="bbmem-verse mt-2">
        {question.tokens.map((token, tokenIndex) => {
          const order = blankAt.get(tokenIndex);
          if (order === undefined) return <span key={tokenIndex}>{token} </span>;
          const blank = question.blanks[order];
          const pick = picks[order];
          if (pick === undefined) {
            return (
              <span key={tokenIndex}>
                <span className={`bbmem-gap${order === picks.length ? " is-now" : ""}`}>&nbsp;</span>{" "}
              </span>
            );
          }
          const right = isFillChoiceCorrect(blank, pick);
          return (
            <span key={tokenIndex}>
              <span className={right ? "bbmem-word-in" : "bbmem-word-miss"}>{token}</span>{" "}
            </span>
          );
        })}
      </p>

      {current && !locked ? (
        <div key={picks.length} className="mt-5 grid grid-cols-2 gap-3">
          {current.choices.map((choice, i) => (
            <button key={choice} type="button" onClick={() => choose(choice)} className="bbmem-choice" style={{ animationDelay: `${i * 70}ms` }}>
              {choice}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ───────────────────────── put the words in order ─────────────────────────

function OrderGame({ question, locked, onDone }: { question: OrderQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  const [placed, setPlaced] = useState<OrderTile[]>([]);
  const placedIds = new Set(placed.map((tile) => tile.id));
  const remaining = question.bank.filter((tile) => !placedIds.has(tile.id));
  const complete = placed.length === question.words.length;
  const correct = complete && isOrderCorrect(placed.map((tile) => tile.word), question.words);

  function place(tile: OrderTile) {
    if (locked) return;
    const nextPlaced = [...placed, tile];
    setPlaced(nextPlaced);
    matchSound.link(nextPlaced.length - 1);
    if (nextPlaced.length === question.words.length) {
      onDone(isOrderCorrect(nextPlaced.map((item) => item.word), question.words));
    }
  }

  function takeBack(tile: OrderTile) {
    if (locked) return;
    setPlaced(placed.filter((item) => item.id !== tile.id));
    matchSound.swap();
  }

  return (
    <div>
      <p className="text-center text-[13px] font-black opacity-80">
        {showReference(question.reference, t.language)} · {question.translation}
      </p>

      <div className="bbmem-verse mt-2" style={{ fontSize: 17 }}>
        {question.before ? <span className="opacity-70">{question.before} </span> : null}
        <span className={`bbmem-tray my-1${locked ? (correct ? " is-right" : " is-wrong") : ""}`}>
          {placed.length === 0 ? <span className="px-2 text-[13px] font-bold opacity-70">{t("play.memory.order.placeholder")}</span> : null}
          {placed.map((tile) => (
            <button key={tile.id} type="button" onClick={() => takeBack(tile)} disabled={locked} aria-label={t("play.memory.order.takeBack", { word: tile.word })} className="bbmem-tile">
              {tile.word}
            </button>
          ))}
        </span>
        {question.after ? <span className="opacity-70"> {question.after}</span> : null}
      </div>

      {!locked ? (
        <>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {remaining.map((tile) => (
              <button key={tile.id} type="button" onClick={() => place(tile)} className="bbmem-tile">
                {tile.word}
              </button>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-2">
            <button type="button" onClick={() => setPlaced(placed.slice(0, -1))} disabled={!placed.length} className="bbmem-small">
              {t("play.memory.order.undo")}
            </button>
            <button type="button" onClick={() => setPlaced([])} disabled={!placed.length} className="bbmem-small">
              {t("play.memory.order.clear")}
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}

// ───────────────────────── where is it found ─────────────────────────

function ReferenceGame({ question, locked, onDone }: { question: ReferenceQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div>
      <p className="bbmem-verse text-center">{quoted(question.text, t.language)}</p>
      <div className="mt-5 flex flex-col gap-3">
        {question.options.map((option, i) => {
          const isRight = picked !== null && option === question.answer;
          const isWrongPick = picked === option && option !== question.answer;
          return (
            <button
              key={option}
              type="button"
              disabled={locked || picked !== null}
              onClick={() => {
                setPicked(option);
                onDone(option === question.answer);
              }}
              className={`bbmem-choice${isRight ? " is-right" : isWrongPick ? " is-wrong" : ""}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {/* The option stays the English string the answer is checked against; only what shows changes. */}
              {showReference(option, t.language)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ───────────────────────── first letters ─────────────────────────

function slipsText(slips: number, t: ReturnType<typeof useT>) {
  const left = LETTERS_SLIPS - slips;
  return left > 0 ? t.plural(left, "play.memory.slips.one", "play.memory.slips.other") : t("play.memory.slips.last");
}

function LettersGame({ question, locked, onDone }: { question: LettersQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [slips, setSlips] = useState(0);
  const [wrongKey, setWrongKey] = useState<{ key: string; n: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const total = question.tokens.length;
  const showAll = locked || failed;

  function press(key: string) {
    if (locked || failed || at >= total) return;
    if (firstLetter(question.tokens[at]) === key) {
      const next = at + 1;
      setAt(next);
      matchSound.link(Math.min(next, 12));
      if (next === total) onDone(true);
      return;
    }
    const nextSlips = slips + 1;
    setSlips(nextSlips);
    setWrongKey({ key, n: Date.now() });
    matchSound.nope();
    if (nextSlips > LETTERS_SLIPS) {
      setFailed(true);
      onDone(false);
    }
  }

  return (
    <div>
      <p className="text-center text-[13px] font-black opacity-80">
        {showReference(question.reference, t.language)} · {question.translation}
      </p>
      <p className="bbmem-verse mt-2">
        {question.before ? <span className="opacity-60">{question.before} </span> : null}
        {question.tokens.map((token, i) => {
          if (i < at) return <span key={i}><span className="bbmem-word-in">{token}</span> </span>;
          if (showAll) return <span key={i}><span className={failed ? "bbmem-word-miss" : ""}>{token}</span> </span>;
          return (
            <span key={i}>
              <span className={`bbmem-gap${i === at ? " is-now" : ""}`} style={{ minWidth: `${Math.min(6, Math.max(1.6, token.length * 0.55))}rem` }}>
                &nbsp;
              </span>{" "}
            </span>
          );
        })}
        {question.after ? <span className="opacity-60">{question.after}</span> : null}
      </p>
      {!showAll ? (
        <>
          <p className="mt-3 text-center text-[12px] font-black opacity-75">
            {t("play.memory.letters.progress", { at, total })} · {slipsText(slips, t)}
          </p>
          <div className="bbmem-keys mt-3">
            {question.keys.map((key) => (
              <button
                key={wrongKey?.key === key ? `${key}-${wrongKey.n}` : key}
                type="button"
                onClick={() => press(key)}
                className={`bbmem-key${wrongKey?.key === key ? " is-wrong" : ""}`}
              >
                {key}
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

// ───────────────────────── the fading verse ─────────────────────────

function FadeGame({ question, locked, onDone }: { question: FadeQuestion; locked: boolean; onDone: (correct: boolean) => void }) {
  const t = useT();
  const [filled, setFilled] = useState<OrderTile[]>([]);
  const [slips, setSlips] = useState(0);
  const [wrong, setWrong] = useState<{ id: number; n: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const usedIds = new Set(filled.map((tile) => tile.id));
  const gapOf = useMemo(() => new Map(question.hidden.map((index, gap) => [index, gap])), [question]);
  const showAll = locked || failed;

  function pick(tile: OrderTile) {
    if (locked || failed) return;
    const gap = filled.length;
    if (isFadePickCorrect(question, gap, tile.word)) {
      const next = [...filled, tile];
      setFilled(next);
      matchSound.link(Math.min(next.length, 12));
      if (next.length === question.hidden.length) onDone(true);
      return;
    }
    const nextSlips = slips + 1;
    setSlips(nextSlips);
    setWrong({ id: tile.id, n: Date.now() });
    matchSound.nope();
    if (nextSlips > LETTERS_SLIPS) {
      setFailed(true);
      onDone(false);
    }
  }

  return (
    <div>
      <p className="text-center text-[13px] font-black opacity-80">
        {showReference(question.reference, t.language)} · {question.translation}
      </p>
      <p className="bbmem-verse mt-2">
        {question.before ? <span className="opacity-60">{question.before} </span> : null}
        {question.tokens.map((token, i) => {
          const gap = gapOf.get(i);
          if (gap === undefined) return <span key={i}>{token} </span>;
          if (gap < filled.length) return <span key={i}><span className="bbmem-word-in">{token}</span> </span>;
          if (showAll) return <span key={i}><span className={failed ? "bbmem-word-miss" : "bbmem-word-in"}>{token}</span> </span>;
          return (
            <span key={i}>
              <span className={`bbmem-gap${gap === filled.length ? " is-now" : ""}`}>&nbsp;</span>{" "}
            </span>
          );
        })}
        {question.after ? <span className="opacity-60">{question.after}</span> : null}
      </p>
      {!showAll ? (
        <>
          <p className="mt-3 text-center text-[12px] font-black opacity-75">
            {slipsText(slips, t)}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {question.bank
              .filter((tile) => !usedIds.has(tile.id))
              .map((tile) => (
                <button
                  key={wrong?.id === tile.id ? `${tile.id}-${wrong.n}` : tile.id}
                  type="button"
                  onClick={() => pick(tile)}
                  className={`bbmem-tile${wrong?.id === tile.id ? " is-wrong" : ""}`}
                >
                  {tile.word}
                </button>
              ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
