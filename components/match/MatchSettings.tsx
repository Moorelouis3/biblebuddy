"use client";

/**
 * The one Settings panel of Bible Buddy Match: music and sound effects on or
 * off. Opened from the home screen's gear and from the gear at the bottom of
 * every board (Louis, 2026-11-23: "a settings button to stop the music and
 * sounds"). The choices live in this device's storage (bb:clue-music,
 * bb:clue-sound), the same keys lib/match/sound.ts reads.
 */

import { useEffect, useState } from "react";
import { matchMusicOn, setMatchMusicOn } from "@/lib/match/sound";
import MatchRules from "./MatchRules";
import { useT } from "@/lib/i18n/useT";

export default function MatchSettings({ onClose }: { onClose: () => void }) {
  const t = useT();
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(true);
  // How to Play opens over Settings (2026-11-27), so the rules are one tap
  // from the home screen as well as from every board.
  const [rules, setRules] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        setSound(window.localStorage.getItem("bb:clue-sound") !== "off");
        setMusic(matchMusicOn());
      } catch {}
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    try {
      window.localStorage.setItem("bb:clue-sound", next ? "on" : "off");
    } catch {}
  };
  return (
    <div className="bbm-panelwrap" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="bbm-panel" onClick={(e) => e.stopPropagation()}>
        <h2>{t("play.match.settings.title")}</h2>
        <button
          type="button"
          className="bbm-btn-cream"
          onClick={() => {
            setMatchMusicOn(!music);
            setMusic(!music);
          }}
        >
          {t(music ? "play.match.settings.musicOn" : "play.match.settings.musicOff")}
        </button>
        <button type="button" className="bbm-btn-cream" onClick={toggleSound}>
          {t(sound ? "play.match.settings.soundOn" : "play.match.settings.soundOff")}
        </button>
        <button type="button" className="bbm-btn-cream" onClick={() => setRules(true)}>
          {t("play.match.settings.howToPlay")}
        </button>
        <button type="button" className="bbm-btn-green" onClick={onClose}>
          {t("play.match.settings.done")}
        </button>
      </div>
      {rules ? <MatchRules onClose={() => setRules(false)} /> : null}
    </div>
  );
}
