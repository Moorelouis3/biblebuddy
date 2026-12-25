/**
 * The four totals Louis's private Life Buddy app shows for one day
 * (/api/stats/life-buddy). Totals only: no names, addresses or ids leave here.
 *
 * Days are Europe/Berlin days, turned into exact UTC moments, so a past day
 * can always be counted again from the original timestamps.
 *
 * - Emails sent: first letters Amazon accepted (outreach_sends), without tests.
 *   Accepted is not the same as delivered.
 * - Churches contacted: each church once, however many letters it got.
 * - Registered: accounts that are not guests, by the day the account was made.
 *   A guest who registers later keeps the day they first arrived, and an
 *   account that has been deleted is no longer in any past total.
 */
export type SendRow = { church_id: string | null; to_email: string; sent_at: string };

export const isDay = (d: unknown): d is string => {
  if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const at = new Date(`${d}T12:00:00Z`);
  return !Number.isNaN(at.getTime()) && at.toISOString().slice(0, 10) === d;
};
export const berlinToday = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(now);
export function addDays(day: string, n: number) {
  const at = new Date(`${day}T12:00:00Z`);
  at.setUTCDate(at.getUTCDate() + n);
  return at.toISOString().slice(0, 10);
}
/** The moment a Berlin day begins. The clocks change at 01:00 UTC, so the offset at 00:00 UTC is the one midnight had. */
export function berlinMidnight(day: string) {
  const utc = Date.parse(`${day}T00:00:00Z`);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", hourCycle: "h23" }).format(utc));
  return utc - hour * 3_600_000;
}

/** A number is null when the day is before the first record: that is "not recorded", not zero. */
export function statsFor(day: string, sends: SendRow[], registeredAt: number[]) {
  const [before, start, end] = [berlinMidnight(addDays(day, -1)), berlinMidnight(day), berlinMidnight(addDays(day, 1))];
  const until = sends.filter((s) => Date.parse(s.sent_at) < end);
  const accounts = registeredAt.filter((t) => t < end).length;
  return {
    emailsSent: until.length ? until.filter((s) => Date.parse(s.sent_at) >= start).length : null,
    churchesContacted: until.length ? new Set(until.map((s) => s.church_id || s.to_email.toLowerCase())).size : null,
    registrationsDayBefore: registeredAt.some((t) => t < start) ? registeredAt.filter((t) => t >= before && t < start).length : null,
    registeredUsers: accounts || null,
  };
}
