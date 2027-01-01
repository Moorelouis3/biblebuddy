"use client";

/**
 * Refresh-safe heart session refs (Supporter project Step 2).
 *
 * A heart charge is identified by a ref. The ref for a session is minted once
 * and kept in sessionStorage until the session ends, so a page refresh or
 * reconnect re-sends the SAME ref — and the server's dedupe answers "already
 * paid" instead of charging again. Ending the session clears the ref, so the
 * next round is a new charge.
 */

function storageKey(key: string): string {
  return `bb-heart-ref:${key}`;
}

/** The ref for this session: reuses the stored one (refresh), else mints one. */
export function heartSessionRef(key: string): string {
  try {
    const existing = window.sessionStorage.getItem(storageKey(key));
    if (existing) return existing;
    const fresh =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.sessionStorage.setItem(storageKey(key), fresh);
    return fresh;
  } catch {
    // Private mode with storage blocked: a one-off ref still works, it is
    // just not refresh-safe. The server dedupe window does the rest.
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

/** The session is over (finished, abandoned by choice): next one pays again. */
export function clearHeartSessionRef(key: string): void {
  try {
    window.sessionStorage.removeItem(storageKey(key));
  } catch {
    /* nothing to clear */
  }
}
