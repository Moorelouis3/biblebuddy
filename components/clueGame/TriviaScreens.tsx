"use client";

/**
 * Bible Trivia's game screens around the round (Louis, 2026-12-20: "make
 * Bible Buddy Trivia feel like a professionally developed standalone mobile
 * game ... think of the journey navigation of Candy Crush"):
 *
 *   Lobby -> full-screen Journey map -> Level preview -> the round -> Results
 *
 * The round and the results stay in QuickTrivia.tsx, which owns the game
 * state and decides which screen shows; this file only draws. The worlds are
 * lib/clueGame/triviaWorlds.ts, the achievements triviaAchievements.ts.
 */

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useT } from "@/lib/i18n/useT";
import type { MessageKey } from "@/lib/i18n/messages/en";
import {
  POWER_UPS, POWER_UP_IDS, bibleProgress, bookComplete, bookProgress, boardOf, chapterDone, firstOpenChapter, hereLevel, levelFrom, powerUpArt, type QuickProgress,
} from "@/lib/clueGame/quickStudy";
import type { ClueLevel } from "@/lib/clueGame/types";
import { PAINTED_STONE_W } from "@/lib/clueGame/quickStudy";
import { WORLDS, WORLD_COUNT, worldArt, worldFor, worldLevels, worldStones } from "@/lib/clueGame/triviaWorlds";
import { ACHIEVEMENTS, earnedAchievements, type Achievement } from "@/lib/clueGame/triviaAchievements";
import { musicOn, setMusicOn, setSoundOn, soundOn, syncClueMusic } from "@/lib/clueGame/sound";
import { calmOn, hapticsOn, setCalmOn, setHapticsOn } from "@/lib/clueGame/triviaSettings";
import { isNativeApp } from "@/lib/nativeApp";
import { bookScene } from "@/lib/games/bookScene";
import ReportProblemCard from "@/components/ReportProblemCard";
import { shownBankBook } from "./triviaText";

export type Me = { name: string; avatar: string | null };
export type Book = { id: string; name: string; chapters: number[] };
export type SheetKind = "settings" | "powerups" | "achievements" | "stats" | "how";

const initials = (name: string) => (name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2) || "?").toUpperCase();

export function Photo({ src, name, size }: { src: string | null; name: string; size: number }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="qt-photo" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {src && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" onError={() => setBroken(true)} />
      ) : (
        initials(name)
      )}
    </span>
  );
}

function Bar({ value, max, label }: { value: number; max: number; label?: string }) {
  return (
    <div className="bbt-bar" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
      <span style={{ width: `${Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100))}%` }} />
    </div>
  );
}

/* ---------- Screen 1: the lobby ---------- */

export function Lobby({
  me, progress, books, onBack, onJourney, onChapters, onStudies, onMulti, onSheet, chapterScene,
}: {
  me: Me;
  progress: QuickProgress;
  books: Book[];
  onBack: () => void;
  onJourney: () => void;
  onChapters: () => void;
  onStudies: () => void;
  onMulti: () => void;
  onSheet: (s: SheetKind) => void;
  chapterScene: string;
}) {
  const t = useT();
  const lv = levelFrom(progress.xp);
  const here = hereLevel(progress, books);
  const book = books[here - 1];
  const bookName = shownBankBook(t, book?.id ?? "");
  const world = worldFor(boardOf(here));
  const badges = earnedAchievements(progress).length;
  const bible = bibleProgress(progress, books);
  const pct = bible.pct;
  const bp = book ? bookProgress(progress, book) : { done: 0, total: 0 };
  return (
    <div className="bbt-screen bbt-lobby">
      <header className="bbt-top">
        <button type="button" className="bbt-round" aria-label={t("games.quick.back")} onClick={onBack}>
          ←
        </button>
        <h1 className="bbt-title">{t("games.trivia.title")}</h1>
        <button type="button" className="bbt-round" aria-label={t("games.bbt.settings")} onClick={() => onSheet("settings")}>
          ⚙
        </button>
      </header>

      <section className="bbt-player">
        <div className="bbt-playerhead">
          <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={60} />
          <div className="min-w-0 flex-1">
            <p className="bbt-playername">{me.name || t("games.quick.you")}</p>
            <p className="bbt-playerlevel">{t("games.quick.journeyLevel", { level: lv.level, book: bookName })}</p>
          </div>
          <span className="bbt-xppill">⭐ {progress.xp.toLocaleString()} XP</span>
        </div>
        <div className="bbt-progline">
          <span>{t("games.bbt.journeyPct", { pct })}</span>
          <span>
            {bible.done}/{bible.total}
          </span>
        </div>
        <Bar value={pct} max={100} />
        <div className="bbt-chips">
          <span className="bbt-chip">
            <b>🔥 {progress.bestCombo}</b>
            {t("games.bbt.statCombo")}
          </span>
          <button type="button" className="bbt-chip" onClick={() => onSheet("achievements")}>
            <b>
              🏆 {badges}/{ACHIEVEMENTS.length}
            </b>
            {t("games.bbt.statBadges")}
          </button>
          <button type="button" className="bbt-chip" onClick={() => onSheet("stats")}>
            <b>🎯 {progress.rounds}</b>
            {t("games.bbt.statRounds")}
          </button>
        </div>
      </section>

      <button type="button" className="bbt-hero" onClick={onJourney} style={{ "--scene": `url(${bookScene(book?.id ?? "genesis").phone})` } as CSSProperties}>
        <span className="bbt-eyebrow">
          {t("games.bbt.worldN", { n: world.board, total: WORLD_COUNT })} · {t(world.nameKey)}
        </span>
        <span className="bbt-herotitle">{t("games.bbt.journeyTitle")}</span>
        <span className="bbt-herotext">{t("games.bbt.journeyText")}</span>
        <span className="bbt-herocta">
          ▶ {t("games.bbt.continue", { book: bookName })}
          <span className="bbt-herolv">
            {bp.done}/{bp.total}
          </span>
        </span>
      </button>

      <div className="bbt-modes">
        <button type="button" className="bbt-mode" onClick={onChapters} style={{ "--scene": `url(${chapterScene})` } as CSSProperties}>
          <span className="bbt-modeicon" aria-hidden="true">📖</span>
          <span className="bbt-modetitle">{t("games.bbt.chapterTitle")}</span>
          <span className="bbt-modetext">{t("games.bbt.chapterText")}</span>
        </button>
        <button type="button" className="bbt-mode" onClick={onStudies} style={{ "--scene": "url(/games/match/ui/creation-phone.webp)" } as CSSProperties}>
          <span className="bbt-modeicon" aria-hidden="true">📚</span>
          <span className="bbt-modetitle">{t("games.quick.tabStudies")}</span>
          <span className="bbt-modetext">{t("games.bbt.studiesText")}</span>
        </button>
        <button type="button" className="bbt-mode bbt-mode-wide" onClick={onMulti} style={{ "--scene": "url(/games/match/ui/eden-phone.webp)" } as CSSProperties}>
          <span className="bbt-modeicon" aria-hidden="true">👥</span>
          <span className="bbt-modetitle">{t("games.trivia.multiplayer")}</span>
          <span className="bbt-modetext">{t("games.bbt.multiText")}</span>
        </button>
      </div>

      <div className="bbt-tools">
        <button type="button" className="bbt-tool" onClick={() => onSheet("achievements")}>
          <span aria-hidden="true">🏆</span>
          {t("games.bbt.achievements")}
        </button>
        <button type="button" className="bbt-tool" onClick={() => onSheet("powerups")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={powerUpArt("red_sea") ?? ""} alt="" aria-hidden="true" />
          {t("games.quick.powerUps")}
        </button>
        <button type="button" className="bbt-tool" onClick={() => onSheet("stats")}>
          <span aria-hidden="true">📊</span>
          {t("games.bbt.stats")}
        </button>
        <button type="button" className="bbt-tool" onClick={() => onSheet("how")}>
          <span aria-hidden="true">❓</span>
          {t("games.quick.howItWorks")}
        </button>
        <ReportProblemCard
          category="Trivia"
          trigger={(open) => (
            <button type="button" className="bbt-tool" onClick={open}>
              <span aria-hidden="true">🛟</span>
              {t("games.bbt.report")}
            </button>
          )}
        />
      </div>
    </div>
  );
}

/* ---------- Screen 2: the journey map ---------- */

/** A smooth path through the stones (Catmull-Rom as cubic Béziers), in the board's 0..100 box. */
function curve(points: Array<[number, number]>): string {
  if (points.length < 2) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

export function JourneyMap({
  books, xp, progress, shown, me, loading, error, onBack, onOpenLevel, onSettings,
}: {
  books: Book[];
  xp: number;
  progress: QuickProgress;
  /** The level the photo stands on (behind the real one while it hops forward after a round). */
  shown: number;
  me: Me;
  loading: boolean;
  error: string | null;
  onBack: () => void;
  onOpenLevel: (level: number) => void;
  onSettings: () => void;
}) {
  const t = useT();
  const here = shown;
  const scroller = useRef<HTMLDivElement>(null);
  const [world, setWorld] = useState(boardOf(here));
  const [picker, setPicker] = useState(false);
  const book = (l: number) => shownBankBook(t, books[l - 1]?.id ?? "");
  const pctOf = (l: number) => {
    const b = books[l - 1];
    const p = b ? bookProgress(progress, b) : { done: 0, total: 0 };
    return { ...p, complete: p.total > 0 && p.done >= p.total };
  };
  const hp = pctOf(here);
  const top = (el: Element, sc: HTMLElement) => el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;

  const scrollToLevel = (level: number, smooth: boolean) => {
    const sc = scroller.current;
    const el = sc?.querySelector(`[data-level="${level}"]`);
    if (!sc || !el) return;
    sc.scrollTo({ top: Math.max(0, top(el, sc) - sc.clientHeight * 0.55), behavior: smooth ? "smooth" : "auto" });
  };
  // Open on your stone; then follow the photo as it hops forward.
  const first = useRef(true);
  useLayoutEffect(() => {
    scrollToLevel(here, !first.current);
    first.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [here]);

  const onScroll = () => {
    const sc = scroller.current;
    if (!sc) return;
    const mid = sc.scrollTop + sc.clientHeight / 2;
    const found = Array.from(sc.querySelectorAll<HTMLElement>("[data-world]")).find((el) => {
      const y = top(el, sc);
      return mid >= y && mid < y + el.offsetHeight;
    });
    const b = Number(found?.dataset.world || 0);
    if (b && b !== world) setWorld(b);
  };

  const goWorld = (b: number) => {
    setPicker(false);
    const sc = scroller.current;
    const el = sc?.querySelector<HTMLElement>(`[data-world="${b}"]`);
    if (!sc || !el) return;
    sc.scrollTo({ top: Math.max(0, top(el, sc) + el.offsetHeight - sc.clientHeight), behavior: "smooth" });
  };

  const w = worldFor(world);
  return (
    <div className="bbt-mapscreen" style={{ "--sky1": w.sky[0], "--sky2": w.sky[1], "--sky3": w.sky[2] } as CSSProperties}>
      <div className="bbt-mapscroll" ref={scroller} onScroll={onScroll}>
        <div className="bbt-mapcol">
          {[...WORLDS].reverse().map((wd) => {
            const art = worldArt(wd.board);
            const stones = worldStones(wd.board);
            const levels = worldLevels(wd.board);
            // Every world's path leaves at the top where the next one's starts at the bottom.
            const pts: Array<[number, number]> = [[52, 100], ...levels.map((_, k) => stones[k]), [52, 0]];
            const above = wd.board < WORLD_COUNT ? worldFor(wd.board + 1).sky[2] : wd.sky[0];
            return (
              <section
                key={wd.board}
                data-world={wd.board}
                className={`bbt-world fx-${wd.effect} ${art ? "has-art" : ""}`}
                style={
                  {
                    "--above": above, "--s1": wd.sky[0], "--s2": wd.sky[1], "--s3": wd.sky[2], "--h1": wd.hills[0], "--h2": wd.hills[1], "--path": wd.path, zIndex: wd.board,
                  } as CSSProperties
                }
              >
                {art ? (
                  <div className="bbt-art" style={{ backgroundImage: `url(${art})` }} aria-hidden="true" />
                ) : (
                  <>
                    <div className="bbt-scene" aria-hidden="true">
                      <span className="bbt-hill h1" />
                      <span className="bbt-hill h2" />
                      <span className="bbt-hill h3" />
                    </div>
                    <svg className="bbt-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d={curve(pts)} className="edge" />
                      <path d={curve(pts)} />
                    </svg>
                  </>
                )}
                <div className="bbt-fx" aria-hidden="true" />
                <p className="bbt-worldtag">
                  <span>{t("games.bbt.worldN", { n: wd.board, total: WORLD_COUNT })}</span>
                  {t(wd.nameKey)}
                </p>
                {levels.map((L, k) => {
                  const [x, y] = stones[k];
                  // Every book is open (Louis, 2026-12-22); a gold stone is a book with every chapter done.
                  const p = pctOf(L);
                  const done = p.complete;
                  const isHere = L === here;
                  const state = isHere ? "is-here" : done ? "is-done" : "is-open";
                  return (
                    <div key={L} className="bbt-stop" style={{ left: `${x}%`, top: `${y}%`, width: art ? `${PAINTED_STONE_W[k]}%` : undefined }} data-level={L}>
                      <button
                        type="button"
                        className={`bbt-node ${state}`}
                        disabled={loading}
                        aria-label={`${book(L)}: ${t("games.bbt.chaptersOf", { done: p.done, total: p.total })}`}
                        onClick={() => onOpenLevel(L)}
                      >
                        {isHere ? (
                          <>
                            <span className="bbt-ring" />
                            <span className="bbt-ring r2" />
                            <span className="bbt-pointer" aria-hidden="true">
                              ▼
                            </span>
                            <Photo src={me.avatar} name={me.name || t("games.quick.you")} size={58} />
                          </>
                        ) : done ? (
                          <span className="bbt-nodecheck">✓</span>
                        ) : (
                          <span className="bbt-nodenum">{L}</span>
                        )}
                      </button>
                      <span className="bbt-nodename">
                        {book(L)}
                        {!done && p.done ? <em className="bbt-nodepct"> {Math.floor((p.done / p.total) * 100)}%</em> : null}
                      </span>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
      </div>

      <header className="bbt-maphead">
        <button type="button" className="bbt-round" aria-label={t("games.quick.back")} onClick={onBack}>
          ←
        </button>
        <button type="button" className="bbt-worldbtn" aria-expanded={picker} onClick={() => setPicker((p) => !p)}>
          <span className="bbt-eyebrow">{t("games.bbt.worldN", { n: world, total: WORLD_COUNT })}</span>
          <span className="bbt-worldname">
            {t(w.nameKey)} <span aria-hidden="true">▾</span>
          </span>
        </button>
        <span className="bbt-xppill">⭐ {xp.toLocaleString()}</span>
        <button type="button" className="bbt-round" aria-label={t("games.bbt.settings")} onClick={onSettings}>
          ⚙
        </button>
      </header>

      {picker ? (
        <div className="bbt-picker" role="dialog" aria-label={t("games.bbt.worlds")}>
          {WORLDS.map((wd) => {
            const levels = worldLevels(wd.board);
            const state = levels.every((l) => pctOf(l).complete) ? "is-done" : levels.includes(here) ? "is-here" : "";
            return (
              <button key={wd.board} type="button" className={`bbt-pick ${state} ${wd.board === world ? "is-on" : ""}`} onClick={() => goWorld(wd.board)}>
                <span className="bbt-picknum">{state === "is-done" ? "✓" : wd.board}</span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="bbt-pickname">{t(wd.nameKey)}</span>
                  <span className="bbt-pickbooks">
                    {book(levels[0])} – {book(levels[levels.length - 1])}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <footer className="bbt-mapfoot">
        <div className="bbt-footcard">
          <div className="bbt-progline">
            <span>{book(here)}</span>
            <span>{hp.complete ? "🏆" : t("games.bbt.chaptersOf", { done: hp.done, total: hp.total })}</span>
          </div>
          <Bar value={hp.done} max={Math.max(1, hp.total)} />
        </div>
        <button type="button" className="bbt-playbtn" disabled={loading} onClick={() => onOpenLevel(here)}>
          ▶ {t("games.bbt.play")}
        </button>
        {error ? <p className="bbt-error">{error}</p> : null}
      </footer>
    </div>
  );
}

/* ---------- sheets ---------- */

export function Sheet({ title, onClose, children, wide }: { title?: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const t = useT();
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);
  return (
    <div className="bbt-sheetwrap" onClick={onClose}>
      <div className={`bbt-sheet ${wide ? "is-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="bbt-grab" aria-hidden="true" />
        <div className="bbt-sheethead">
          {title ? <h2>{title}</h2> : <span />}
          <button type="button" className="bbt-round is-small" aria-label={t("games.bbt.close")} onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Toggle({ label, note, on, onChange }: { label: string; note?: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" className="bbt-toggle" role="switch" aria-checked={on} onClick={() => onChange(!on)}>
      <span className="min-w-0 flex-1 text-left">
        <span className="bbt-togglelabel">{label}</span>
        {note ? <span className="bbt-togglenote">{note}</span> : null}
      </span>
      <span className={`bbt-switch ${on ? "is-on" : ""}`} aria-hidden="true">
        <i />
      </span>
    </button>
  );
}

/** Sound and music, the two everyone wants at hand (also in the level preview). */
export function SoundToggles() {
  const t = useT();
  const [s, setS] = useState({ sound: true, music: true });
  useEffect(() => {
    const id = window.setTimeout(() => setS({ sound: soundOn(), music: musicOn() }), 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <>
      <Toggle label={t("games.bbt.sound")} on={s.sound} onChange={(on) => { setSoundOn(on); setS((x) => ({ ...x, sound: on })); }} />
      <Toggle
        label={t("games.bbt.music")}
        on={s.music}
        onChange={(on) => {
          setMusicOn(on);
          syncClueMusic();
          setS((x) => ({ ...x, music: on }));
        }}
      />
    </>
  );
}

export function SettingsSheet({ onClose, onCalm }: { onClose: () => void; onCalm: (on: boolean) => void }) {
  const t = useT();
  const [haptics, setHaptics] = useState(true);
  const [calm, setCalm] = useState(false);
  const [native, setNative] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => {
      setHaptics(hapticsOn());
      setCalm(calmOn());
      setNative(isNativeApp());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <Sheet title={t("games.bbt.settings")} onClose={onClose}>
      <div className="bbt-list">
        <SoundToggles />
        {native ? (
          <Toggle
            label={t("games.bbt.haptics")}
            on={haptics}
            onChange={(on) => {
              setHapticsOn(on);
              setHaptics(on);
            }}
          />
        ) : null}
        <Toggle
          label={t("games.bbt.calm")}
          note={t("games.bbt.calmNote")}
          on={calm}
          onChange={(on) => {
            setCalmOn(on);
            setCalm(on);
            onCalm(on);
          }}
        />
      </div>
    </Sheet>
  );
}

export function PowerUpsSheet({ held, onClose }: { held: QuickProgress["powerUps"]; onClose: () => void }) {
  const t = useT();
  return (
    <Sheet title={t("games.quick.powerUps")} onClose={onClose}>
      <p className="bbt-note">{t("games.quick.earnNote")}</p>
      <div className="bbt-list">
        {POWER_UP_IDS.map((id) => {
          const n = held[id] || 0;
          return (
            <div key={id} className={`bbt-purow ${n ? "" : "is-empty"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={powerUpArt(id) ?? ""} alt="" />
              <div className="min-w-0 flex-1">
                <p className="bbt-puname">{t(`games.quick.pu.${id}` as MessageKey)}</p>
                <p className="bbt-putext">{t(`games.quick.puText.${id}` as MessageKey)}</p>
                <p className="bbt-puref">{POWER_UPS[id].ref}</p>
              </div>
              <span className={`bbt-count ${n ? "" : "is-zero"}`} aria-label={t("games.bbt.youHave", { count: n })}>
                ×{n}
              </span>
            </div>
          );
        })}
      </div>
    </Sheet>
  );
}

export function achievementName(t: ReturnType<typeof useT>, a: Achievement): { name: string; text: string } {
  if (a.id.startsWith("streak_")) return { name: t("games.bbt.ach.streak", { count: a.count ?? 0 }), text: t("games.bbt.ach.streak.text", { count: a.count ?? 0 }) };
  return {
    name: t(`games.bbt.ach.${a.id}` as MessageKey),
    text: t(`games.bbt.ach.${a.id}.text` as MessageKey, { count: a.count ?? 0 }),
  };
}

export function AchievementsSheet({ progress, onClose }: { progress: QuickProgress; onClose: () => void }) {
  const t = useT();
  const have = new Set(earnedAchievements(progress));
  return (
    <Sheet title={`${t("games.bbt.achievements")} · ${have.size}/${ACHIEVEMENTS.length}`} onClose={onClose} wide>
      <div className="bbt-achgrid">
        {ACHIEVEMENTS.map((a) => {
          const on = have.has(a.id);
          const { name, text } = achievementName(t, a);
          return (
            <div key={a.id} className={`bbt-ach ${on ? "is-on" : ""}`}>
              {a.art ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.art} alt="" />
              ) : (
                <span className="bbt-achicon">🏆</span>
              )}
              <p className="bbt-achname">{name}</p>
              <p className="bbt-achtext">{text}</p>
              <p className="bbt-achstate">{on ? `✓ ${t("games.bbt.earned")}` : t("games.bbt.notYet")}</p>
            </div>
          );
        })}
      </div>
    </Sheet>
  );
}

export function StatsSheet({ progress, onClose }: { progress: QuickProgress; onClose: () => void }) {
  const t = useT();
  const stars = Object.values(progress.stars).reduce((s, n) => s + n, 0);
  const rows: Array<[MessageKey, string | number]> = [
    ["games.bbt.st.level", levelFrom(progress.xp).level],
    ["games.bbt.st.xp", progress.xp.toLocaleString()],
    ["games.bbt.st.rounds", progress.rounds],
    ["games.bbt.st.best", progress.best],
    ["games.bbt.st.combo", progress.bestCombo],
    ["games.bbt.st.perfects", progress.perfects],
    ["games.bbt.st.earned", progress.earned],
    ["games.bbt.st.stars", stars],
  ];
  return (
    <Sheet title={t("games.bbt.stats")} onClose={onClose}>
      <div className="bbt-statgrid">
        {rows.map(([k, v]) => (
          <div key={k} className="bbt-stat">
            <b>{v}</b>
            <span>{t(k)}</span>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function HowSheet({ onClose }: { onClose: () => void }) {
  const t = useT();
  const rows: Array<[string, MessageKey]> = [
    ["🗺️", "games.quick.how1"],
    ["⏱️", "games.quick.how2"],
    ["🎁", "games.quick.how3"],
    ["📖", "games.quick.how4"],
    ["📚", "games.bbt.how6"],
    ["♾️", "games.quick.how5"],
  ];
  return (
    <Sheet title={t("games.quick.howItWorks")} onClose={onClose}>
      <div className="bbt-how">
        {rows.map(([icon, k]) => (
          <p key={k}>
            <span aria-hidden="true">{icon}</span>
            <span>{t(k)}</span>
          </p>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------- Screen 3: the level preview ---------- */

export function LevelSheet({
  level, books, progress, here, loading, error, onPlayChapter, onPlayMix, onClose,
}: {
  level: number;
  books: Book[];
  progress: QuickProgress;
  /** Where your photo stands, for the "You are here" tag. */
  here: number;
  loading: boolean;
  error: string | null;
  onPlayChapter: (chapter: number, level: ClueLevel) => void;
  onPlayMix: () => void;
  onClose: () => void;
}) {
  const t = useT();
  const b = books[level - 1];
  const name = shownBankBook(t, b?.id ?? "");
  const bp = b ? bookProgress(progress, b) : { done: 0, total: 0 };
  const complete = !!b && bookComplete(progress, b);
  // Opens on the first chapter you have not done yet.
  const [pick, setPick] = useState(() => (b ? firstOpenChapter(progress, b) : 1));
  const state = complete ? "done" : level === here ? "here" : null;
  const world = worldFor(boardOf(level));
  return (
    <Sheet onClose={onClose}>
      <div className="bbt-levelart" style={{ "--scene": `url(${bookScene(b?.id ?? "genesis").phone})` } as CSSProperties}>
        {state ? (
          <span className={`bbt-status is-${state}`}>{state === "done" ? `✓ ${t("games.bbt.statusDone")}` : `● ${t("games.bbt.statusHere")}`}</span>
        ) : null}
        <p className="bbt-eyebrow">
          {t("games.bbt.bookN", { n: level })} · {t(world.nameKey)}
        </p>
        <p className="bbt-levelname">{name}</p>
      </div>
      <div className="bbt-levelbody">
        <div className="bbt-progline">
          <span>{t("games.bbt.chaptersOf", { done: bp.done, total: bp.total })}</span>
          <span>{bp.total ? Math.floor((bp.done / bp.total) * 100) : 0}%</span>
        </div>
        <Bar value={bp.done} max={Math.max(1, bp.total)} />
        <p className="bbt-note">{t("games.bbt.doneHow")}</p>
        <div className="qt-chapters bbt-sheetchapters">
          {(b?.chapters ?? []).map((c) => {
            const d = chapterDone(progress, b!.id, c);
            return (
              <button
                key={c}
                type="button"
                className={`${pick === c ? "is-on" : ""} ${d ? "is-done" : ""}`}
                aria-pressed={pick === c}
                aria-label={`${name} ${c}${d ? ` · ${t("games.bbt.statusDone")}` : ""}`}
                onClick={() => setPick(c)}
              >
                <span className="qt-chnum">{c}</span>
                {d ? (
                  <span className="bbt-chtick" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        <div className="bbt-chplay">
          <button type="button" className="bbt-bigplay" disabled={loading || !b} onClick={() => onPlayChapter(pick, "beginner")}>
            {loading ? t("games.quick.loading") : `▶ ${name} ${pick} · ${t("games.trivia.level.beginner")}`}
          </button>
          <button type="button" className="bbt-btn bbt-medium" disabled={loading || !b} onClick={() => onPlayChapter(pick, "medium")}>
            {t("games.trivia.level.medium")}
          </button>
        </div>
        <button type="button" className="qt-link bbt-mixlink" disabled={loading || !b} onClick={onPlayMix}>
          ⏱ {t("games.bbt.mixRound", { book: name })}
        </button>
        <div className="bbt-list is-tight">
          <SoundToggles />
        </div>
        {error ? <p className="bbt-error">{error}</p> : null}
      </div>
    </Sheet>
  );
}
