// Offline checks for /api/stats/life-buddy. Run: npm run verify:life-buddy-stats
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { NextRequest } from "next/server";
import { addDays, berlinMidnight, berlinToday, isDay, statsFor } from "../lib/lifeBuddyStats";

let n = 0;
const ok = async (name: string, fn: () => unknown) => { await fn(); n++; console.log(`ok ${n} - ${name}`); };
const iso = (day: string) => new Date(berlinMidnight(day)).toISOString();
const send = (church_id: string | null, sent_at: string, to_email = `${church_id}@x.org`) => ({ church_id, to_email, sent_at });

async function main() {
  await ok("Berlin days start at the right moment, also when the clocks change", () => {
    assert.equal(iso("2026-12-25"), "2026-12-24T23:00:00.000Z");
    assert.equal(iso("2026-07-01"), "2026-06-30T22:00:00.000Z");
    assert.equal(iso("2027-03-28"), "2027-03-27T23:00:00.000Z");
    assert.equal(iso("2027-03-29"), "2027-03-28T22:00:00.000Z");
    assert.equal(iso("2026-10-25"), "2026-10-24T22:00:00.000Z");
    assert.equal(iso("2026-10-26"), "2026-10-25T23:00:00.000Z");
    assert.equal(berlinToday(new Date("2026-12-24T23:30:00Z")), "2026-12-25");
    assert.equal(addDays("2026-12-31", 1), "2027-01-01");
    for (const bad of ["2026-02-30", "25.12.2026", "", null]) assert.equal(isDay(bad), false);
  });

  const sends = [
    send("a", "2026-12-20T18:00:00Z"),
    send("b", "2026-12-24T22:59:59Z"), // still the 24th in Berlin
    send("c", "2026-12-24T23:00:00Z"), // the 25th
    send("a", "2026-12-25T10:00:00Z"), // a second letter to the same church
    send(null, "2026-12-25T11:00:00Z", "Gone@x.org"),
    send(null, "2026-12-26T11:00:00Z", "gone@x.org"),
  ];
  const users = ["2026-12-01T10:00:00Z", "2026-12-23T23:00:00Z", "2026-12-24T22:59:59Z", "2026-12-24T23:00:00Z"].map(Date.parse);
  await ok("letters per day, each church once", () => {
    const d = (x: string) => { const s = statsFor(x, sends, users); return [s.emailsSent, s.churchesContacted]; };
    assert.deepEqual(d("2026-12-24"), [1, 2]);
    assert.deepEqual(d("2026-12-25"), [3, 4]);
    assert.deepEqual(d("2026-12-26"), [1, 4]);
    assert.deepEqual(d("2026-12-22"), [0, 1]); // a real zero
    assert.deepEqual(d("2026-12-19"), [null, null]); // before the first letter
  });
  await ok("registrations of the day before, and the total through the day", () => {
    const d = (x: string) => { const s = statsFor(x, sends, users); return [s.registrationsDayBefore, s.registeredUsers]; };
    assert.deepEqual(d("2026-12-25"), [2, 4]);
    assert.deepEqual(d("2026-12-24"), [0, 3]);
    assert.deepEqual(d("2026-12-01"), [null, 1]);
    assert.deepEqual(d("2026-11-01"), [null, null]);
  });

  // The route itself, against a stand-in database.
  let down = false;
  let walks = 0;
  const asked: string[] = [];
  const server = createServer((req, res) => {
    asked.push(`${req.method} ${req.url}`);
    const url = new URL(req.url!, "http://x");
    const reply = (code: number, data: unknown) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(data)); };
    if (down) return reply(500, { message: "down" });
    if (url.pathname.endsWith("/admin/users")) {
      walks++;
      const all = Array.from({ length: 1500 }, (_, i) => ({ id: `u${i}`, email: "secret@x.org", created_at: "2026-12-24T12:00:00Z", is_anonymous: i % 3 === 0 }));
      const p = Number(url.searchParams.get("page")) - 1;
      return reply(200, { users: all.slice(p * 1000, p * 1000 + 1000) });
    }
    const from = Number(url.searchParams.get("offset") || 0);
    reply(200, Array.from({ length: 1200 }, (_, i) => send(`c${i}`, "2026-12-24T12:00:00Z", "church@x.org")).slice(from, from + 1000));
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "service";
  delete process.env.LIFE_BUDDY_STATS_SECRET;
  const { GET } = await import("../app/api/stats/life-buddy/route");
  const ask = (q: string, auth?: string) => GET(new NextRequest(`http://x/api/stats/life-buddy${q}`, { headers: auth ? { authorization: auth } : {} }));

  await ok("closed without a key, with a wrong key, and with the other stats key", async () => {
    assert.equal((await ask("", "Bearer undefined")).status, 401);
    process.env.LIFE_BUDDY_STATS_SECRET = "right";
    process.env.SECOND_BRAIN_STATS_SECRET = "other";
    for (const a of [undefined, "Bearer wrong", "Bearer other", "right"]) assert.equal((await ask("", a)).status, 401);
    assert.equal(asked.length, 0);
  });
  await ok("a failed read gives no numbers at all", async () => {
    down = true;
    const res = await ask("?date=2026-12-25", "Bearer right");
    assert.equal(res.status, 502);
    assert.deepEqual(Object.keys(await res.json()), ["error"]);
    down = false;
  });
  await ok("totals over several pages, guests left out, nothing personal, reads only", async () => {
    const res = await ask("?date=2026-12-25", "Bearer right");
    const { asOf, ...data } = await res.json();
    assert.ok(Date.parse(asOf));
    assert.deepEqual(data, { date: "2026-12-25", timeZone: "Europe/Berlin", emailsSent: 0, churchesContacted: 1200, registrationsDayBefore: 1000, registeredUsers: 1000 });
    assert.equal(res.headers.get("cache-control"), "no-store");
    const before = walks;
    await ask("?date=2026-12-24", "Bearer right");
    assert.equal(walks, before);
    assert.ok(asked.every((a) => a.startsWith("GET ")));
  });
  await ok("refuses a wrong or future date", async () => {
    for (const q of ["?date=2026-02-30", `?date=${addDays(berlinToday(), 1)}`, "?date=x"]) assert.equal((await ask(q, "Bearer right")).status, 400);
  });
  server.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
