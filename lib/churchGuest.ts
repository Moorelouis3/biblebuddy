/**
 * A church guest: someone who came in through a church outreach email link
 * (/c/<token>) and has not added an email yet. Louis, 2026-12-20: for them the
 * app is a demo - no name/photo wall on arrival and no popups, so the pastor
 * just sees the app. They are asked for a name and picture only when they
 * comment or post, and to save with an email when they log out.
 *
 * Once they add an email they are an ordinary member again.
 */
/** This browser asks not to be tracked. Church links then open the app and count nothing. */
export function asksNotToBeTracked(): boolean {
  if (typeof navigator === "undefined") return false;
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.globalPrivacyControl === true || n.doNotTrack === "1";
}

type MaybeUser = { email?: string | null; user_metadata?: Record<string, unknown> | null } | null | undefined;

export function isChurchGuestUser(user: MaybeUser): boolean {
  return Boolean(user && !user.email && user.user_metadata?.guest_entry_source === "church_outreach");
}
