"use client";

/**
 * How to Play, for Bible Buddy Match (2026-11-27).
 *
 * Louis: "can we add like a rules or something on the game about matches,
 * what they get, the different kinds... think Candy Crush, this is that."
 * It came out of a player's two bug reports the same day that were not bugs:
 * chain matches "not counting" (they do, but only three of a board's seven
 * kinds are goals) and an L of five "not giving the super special" (it gives
 * the Trumpet Blast). The game was right and had never said so anywhere.
 *
 * Every line here states a rule in lib/match/engine.ts. When a rule changes
 * there (runsToClear, comboBeams, playSwap, jubilee), change it here too.
 *
 * Opened from the ? beside the gear on every board, and from Settings.
 */

import { useT } from "@/lib/i18n/useT";

type Shape = { cols: number; rows: number; on: Array<[number, number]> };

const SHAPES: Record<string, Shape> = {
  three: { cols: 3, rows: 1, on: [[0, 0], [0, 1], [0, 2]] },
  fourAcross: { cols: 4, rows: 1, on: [[0, 0], [0, 1], [0, 2], [0, 3]] },
  fourDown: { cols: 1, rows: 4, on: [[0, 0], [1, 0], [2, 0], [3, 0]] },
  ell: { cols: 3, rows: 3, on: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]] },
  tee: { cols: 3, rows: 3, on: [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]] },
  square: { cols: 2, rows: 2, on: [[0, 0], [0, 1], [1, 0], [1, 1]] },
  five: { cols: 5, rows: 1, on: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]] },
};

function Diagram({ shapes }: { shapes: string[] }) {
  return (
    <span className="bbmr-shapes" aria-hidden="true">
      {shapes.map((name) => {
        const shape = SHAPES[name];
        const on = new Set(shape.on.map(([r, c]) => `${r},${c}`));
        return (
          <span key={name} className="bbmr-shape" style={{ gridTemplateColumns: `repeat(${shape.cols}, 11px)` }}>
            {Array.from({ length: shape.rows * shape.cols }, (_, i) => {
              const r = Math.floor(i / shape.cols);
              const c = i % shape.cols;
              return <i key={i} className={on.has(`${r},${c}`) ? "is-on" : ""} />;
            })}
          </span>
        );
      })}
    </span>
  );
}

// The words are in lib/i18n/messages/en/play.ts (play.match.rules.*).
const POWERS: Array<{ id: "light" | "pillar" | "blast" | "dove" | "orb"; shapes: string[]; icon: string }> = [
  { id: "light", shapes: ["fourAcross"], icon: "✨" },
  { id: "pillar", shapes: ["fourDown"], icon: "🔥" },
  { id: "blast", shapes: ["ell", "tee"], icon: "📯" },
  { id: "dove", shapes: ["square"], icon: "🕊️" },
  { id: "orb", shapes: ["five"], icon: "🌟" },
];

const COMBOS = ["lightPillar", "blastLine", "blastBlast", "orbPower", "orbOrb"] as const;

export default function MatchRules({ onClose }: { onClose: () => void }) {
  const t = useT();
  return (
    <div className="bbmr-wrap" role="dialog" aria-modal="true" aria-label={t("play.match.rules.aria")}
      onClick={(event) => {
        // Opened over Settings too: a tap outside closes this, not Settings under it.
        event.stopPropagation();
        onClose();
      }}
    >
      <style>{RULES_CSS}</style>
      <div className="bbmr-sheet" onClick={(event) => event.stopPropagation()}>
        <h2>{t("play.match.rules.title")}</h2>

        <section>
          <h3>{t("play.match.rules.basics")}</h3>
          <p className="bbmr-row">
            <Diagram shapes={["three"]} />
            <span>
              {t("play.match.rules.basicsBefore")} <b>{t("play.match.rules.basicsBold")}</b> {t("play.match.rules.basicsAfter")}
            </span>
          </p>
          <ul>
            <li>
              <b>{t("play.match.rules.goalsBold")}</b> {t("play.match.rules.goalsRest")}
            </li>
            <li>
              <b>{t("play.match.rules.chainsBold")}</b> {t("play.match.rules.chainsRest")}
            </li>
            <li>{t("play.match.rules.slideBack")}</li>
          </ul>
        </section>

        <section>
          <h3>{t("play.match.rules.powerUps")}</h3>
          <div className="bbmr-list">
            {POWERS.map((power) => (
              <div key={power.id} className="bbmr-power">
                <Diagram shapes={power.shapes} />
                <div>
                  <p className="bbmr-make">{t(`play.match.rules.make.${power.id}`)}</p>
                  <p className="bbmr-name">
                    <span aria-hidden="true">{power.icon}</span> {t(`play.match.power.${power.id}`)}
                  </p>
                  <p className="bbmr-does">{t(`play.match.rules.does.${power.id}`)}</p>
                </div>
              </div>
            ))}
          </div>
          <ul>
            <li>
              {t("play.match.rules.dropBefore")} <b>{t("play.match.rules.dropBold")}</b>
              {t("play.match.rules.dropAfter")}
            </li>
            <li>
              {t("play.match.rules.goOffBefore")} <b>{t("play.match.rules.goOffBold")}</b> {t("play.match.rules.goOffAfter")}
            </li>
            <li>
              {t("play.match.rules.swapOffBefore")} <b>{t("play.match.rules.swapOffBold")}</b>
              {t("play.match.rules.swapOffAfter")}
            </li>
          </ul>
        </section>

        <section>
          <h3>{t("play.match.rules.combos")}</h3>
          <div className="bbmr-combos">
            {COMBOS.map((combo) => (
              <p key={combo}>
                <b>{t(`play.match.rules.combo.${combo}`)}</b>
                <span>{t(`play.match.rules.combo.${combo}Does`)}</span>
              </p>
            ))}
          </div>
        </section>

        <section>
          <h3>{t("play.match.rules.goodToKnow")}</h3>
          <ul>
            <li>
              <b>{t("play.match.rules.jubileeBold")}</b> {t("play.match.rules.jubileeRest")}
            </li>
            <li>{t("play.match.rules.hint")}</li>
            <li>{t("play.match.rules.shuffle")}</li>
          </ul>
        </section>

        <button type="button" className="bbmr-done" onClick={onClose}>
          {t("play.match.rules.gotIt")}
        </button>
      </div>
    </div>
  );
}

const RULES_CSS = `
.bbmr-wrap { position:fixed; inset:0; z-index:40; display:grid; place-items:center; padding: 12px; background: rgba(10,6,2,.66); animation: bbm-fade .2s ease-out both; }
.bbmr-sheet { width: min(100%, 460px); max-height: min(92dvh, 760px); overflow-y:auto; -webkit-overflow-scrolling:touch; padding: 18px 16px 16px; border-radius: 22px; text-align:left;
  color:#4a2a10; background: linear-gradient(180deg,#fff8e3,#f2dfb0); border: 3px solid #b8893c; box-shadow: 0 0 0 2px #7a5320, 0 20px 44px rgba(0,0,0,.55); }
.bbmr-sheet h2 { margin: 0 0 4px; text-align:center; font-family: Georgia, serif; font-size: 28px; font-weight:900; color:#4a2a10 !important; }
.bbmr-sheet h3 { margin: 14px 0 6px; padding-bottom: 4px; font-family: Georgia, serif; font-size: 18px; font-weight:900; color:#7a4a12 !important; border-bottom: 2px solid rgba(184,137,60,.55); }
.bbmr-sheet p, .bbmr-sheet li { font-size: 14.5px; line-height: 1.45; font-weight:600; color:#4a2a10 !important; }
.bbmr-sheet b { font-weight:900; }
.bbmr-sheet ul { margin: 8px 0 0; padding-left: 18px; list-style: disc; }
.bbmr-sheet li { margin-top: 4px; }
.bbmr-row { display:flex; align-items:center; gap:12px; margin:0; }
.bbmr-shapes { flex:none; display:flex; align-items:center; justify-content:center; gap:6px; width: 88px; }
.bbmr-shape { display:grid; gap:2px; }
.bbmr-shape i { width:11px; height:11px; border-radius:3px; background: rgba(122,83,32,.14); }
.bbmr-shape i.is-on { background: linear-gradient(180deg,#ffd24a,#e39a14); box-shadow: inset 0 0 0 1px #9a6410; }
.bbmr-list { display:flex; flex-direction:column; gap:8px; }
.bbmr-power { display:flex; align-items:center; gap:12px; padding: 9px 10px; border-radius: 14px; background: rgba(255,255,255,.55); border: 1px solid rgba(184,137,60,.5); }
.bbmr-make { margin:0; font-size: 12.5px !important; font-weight:800 !important; text-transform:uppercase; letter-spacing:.04em; color:#8a5a12 !important; }
.bbmr-name { margin: 1px 0 0; font-family: Georgia, serif; font-size: 17px !important; font-weight:900 !important; }
.bbmr-does { margin: 1px 0 0; }
.bbmr-combos p { display:flex; flex-direction:column; margin: 0; padding: 7px 0; border-top: 1px solid rgba(184,137,60,.4); }
.bbmr-combos p:first-child { border-top:0; padding-top:0; }
.bbmr-done { display:block; width:100%; margin-top: 16px; padding: 13px; border:0; border-radius: 16px; cursor:pointer; font-size: 18px; font-weight:900; color:#fff7dd !important;
  background: linear-gradient(180deg,#4fae6a,#1f7a3c); box-shadow: 0 4px 0 #0f4a22; text-shadow: 0 2px 0 rgba(0,0,0,.3); }
.bbmr-done:active { transform: translateY(2px); box-shadow: 0 2px 0 #0f4a22; }
`;
