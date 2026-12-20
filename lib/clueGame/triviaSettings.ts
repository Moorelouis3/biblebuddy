/**
 * Bible Trivia's own settings, on this device (Louis, 2026-12-20: "persist
 * user preferences ... do not create settings that have no effect").
 *
 * Sound effects and music already have their switches in sound.ts; these are
 * the two the game adds:
 *  - haptics: a short buzz on a right answer, a wrong one and a new power-up.
 *    Only offered in the phone apps, where it can do something.
 *  - calm: reduced motion. Animations stop and the power-up no longer flies
 *    to its slot. (The phone's own reduced-motion setting does the same.)
 */
import { tapHaptic } from "@/lib/nativeShare";

const HAPTICS = "bb:trivia-haptics";
const CALM = "bb:trivia-calm";

const read = (k: string) => {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    window.localStorage.setItem(k, v);
  } catch {}
};

export const hapticsOn = () => read(HAPTICS) !== "off";
export const setHapticsOn = (on: boolean) => write(HAPTICS, on ? "on" : "off");

export function calmOn(): boolean {
  const saved = read(CALM);
  if (saved) return saved === "on";
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
export const setCalmOn = (on: boolean) => write(CALM, on ? "on" : "off");

/** A buzz, if the reader wants them (silent on the web either way). */
export function triviaHaptic(style: "light" | "medium" | "success") {
  if (hapticsOn()) void tapHaptic(style);
}
