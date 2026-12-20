import { NextRequest, NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { churchLink, importPlan, letterHtml, letterSubject, STAGES } from "@/lib/outreach/churches";
import { unsubscribeUrl } from "@/lib/email/unsubscribeLink";
import { gmailConfigured, gmailConnectUrl } from "@/lib/outreach/gmail";
import { loadSettings, outreachSender, runOutreach, sendAnswer, sendLetter, whyNotSending } from "@/lib/outreach/run";

// Louis's church outreach dashboard (/admin/outreach). Everything the page
// shows and every button it has. Louis only; service key behind that check.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const ADMIN_EMAIL = "moorelouis3@gmail.com";

async function requireLouis(request: NextRequest): Promise<{ db: SupabaseClient } | NextResponse> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anon || !service) return NextResponse.json({ error: "Server not configured." }, { status: 500 });
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "") || "";
  if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const auth = createClient(url, anon, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || (data.user?.email || "").toLowerCase() !== ADMIN_EMAIL) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }
  return { db: createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } }) };
}

/** Every row, past PostgREST's 1000-row cap. */
async function all<T>(build: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>) {
  const out: T[] = [];
  for (let from = 0; from < 50000; from += 1000) {
    const { data, error } = await build(from, from + 999);
    if (error) throw new Error(error.message);
    out.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return out;
}

const fail = (x: unknown, status = 500) =>
  NextResponse.json({ error: x instanceof Error ? x.message : String(x) }, { status });

export async function GET(request: NextRequest) {
  const auth = await requireLouis(request);
  if (auth instanceof NextResponse) return auth;
  const { db } = auth;
  try {
    const churchId = request.nextUrl.searchParams.get("church");
    if (churchId) {
      const [{ data: church }, { data: events }, { data: sends }] = await Promise.all([
        db.from("outreach_churches").select("*").eq("id", churchId).maybeSingle(),
        db.from("outreach_events").select("*").eq("church_id", churchId).order("at", { ascending: false }).limit(200),
        db.from("outreach_sends").select("*").eq("church_id", churchId).order("sent_at", { ascending: false }),
      ]);
      return NextResponse.json({ church, events: events || [], sends: sends || [] });
    }

    const settings = await loadSettings(db);
    const [churches, sends, arrivals, gmail] = await Promise.all([
      all((a, b) => db.from("outreach_churches").select("*").order("created_at", { ascending: true }).range(a, b)),
      all((a, b) => db.from("outreach_sends").select("*").order("sent_at", { ascending: false }).range(a, b)),
      all((a, b) =>
        db.from("email_arrivals").select("campaign_id, session_id, created_at").like("campaign_id", "church-%").range(a, b),
      ),
      db.from("outreach_gmail").select("email, connected_at, refresh_token").eq("id", 1).maybeSingle(),
    ]);

    const sentEmails = [...new Set((sends as { to_email: string }[]).map((s) => s.to_email))];
    const suppressions: { email: string; reason: string; created_at: string }[] = [];
    for (let i = 0; i < sentEmails.length; i += 300) {
      const { data } = await db
        .from("email_suppressions")
        .select("email, reason, created_at")
        .in("email", sentEmails.slice(i, i + 300));
      suppressions.push(...(data || []));
    }

    // Clicks: distinct browsers per send, and when the first one came.
    const clicks: Record<string, { sessions: number; first: string }> = {};
    const seen = new Set<string>();
    for (const r of arrivals as { campaign_id: string; session_id: string | null; created_at: string }[]) {
      const token = r.campaign_id.slice("church-".length);
      const key = `${token}:${r.session_id || r.created_at}`;
      const c = (clicks[token] ||= { sessions: 0, first: r.created_at });
      if (!seen.has(key)) {
        seen.add(key);
        c.sessions++;
      }
      if (r.created_at < c.first) c.first = r.created_at;
    }

    const sender = outreachSender();
    return NextResponse.json({
      settings,
      stages: STAGES,
      churches,
      sends,
      clicks,
      suppressions,
      gmail: { connected: Boolean(gmail.data?.refresh_token), email: gmail.data?.email || null, connected_at: gmail.data?.connected_at || null },
      setup: {
        notSending: whyNotSending(settings),
        from: sender.from || null,
        replyTo: sender.replyTo || null,
        configurationSet: sender.configurationSet || null,
        gmailClient: gmailConfigured(),
        aiReplies: process.env.OUTREACH_AI_REPLIES === "1",
      },
    });
  } catch (x) {
    return fail(x);
  }
}

type Body = Record<string, unknown> & { action?: string };

export async function POST(request: NextRequest) {
  const auth = await requireLouis(request);
  if (auth instanceof NextResponse) return auth;
  const { db } = auth;
  const body = ((await request.json().catch(() => null)) || {}) as Body;
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  try {
    switch (body.action) {
      case "settings": {
        const patch: Record<string, unknown> = {};
        if (typeof body.auto_send === "boolean") {
          patch.auto_send = body.auto_send;
          if (body.auto_send) patch.paused_reason = null;
        }
        if (typeof body.per_day === "number") patch.per_day = Math.max(0, Math.min(72, Math.round(body.per_day)));
        if (typeof body.sender_name === "string") patch.sender_name = str("sender_name") || "Louis Moore";
        if (typeof body.postal_address === "string") patch.postal_address = str("postal_address") || null;
        if (typeof body.test_address === "string") patch.test_address = str("test_address").toLowerCase() || null;
        if (patch.auto_send === true) {
          const s = await loadSettings(db);
          const pending = whyNotSending({ ...s, ...patch } as typeof s);
          if (pending) return fail(pending, 400);
        }
        const { error } = await db.from("outreach_settings").update(patch).eq("id", 1);
        if (error) throw error;
        return NextResponse.json({ ok: true });
      }

      case "preview_import":
      case "import": {
        const csv = str("csv");
        if (!csv) return fail("Paste or choose a CSV first.", 400);
        const existing = await all((a, b) =>
          db.from("outreach_churches").select("email").not("email", "is", null).range(a, b),
        );
        const batch = str("batch") || `import-${new Date().toISOString().slice(0, 16)}`;
        const plan = importPlan(csv, (existing as { email: string }[]).map((r) => r.email), batch);
        if (body.action === "preview_import") {
          return NextResponse.json({
            columns: plan.columns,
            missingColumns: plan.missingColumns,
            accepted: plan.accepted.length,
            sample: plan.accepted.slice(0, 8),
            refused: plan.refused.slice(0, 200),
            refusedCount: plan.refused.length,
          });
        }
        if (plan.missingColumns.length) return fail(`Missing columns: ${plan.missingColumns.join(", ")}`, 400);
        let inserted = 0;
        for (let i = 0; i < plan.accepted.length; i += 500) {
          const { error, count } = await db
            .from("outreach_churches")
            .insert(plan.accepted.slice(i, i + 500), { count: "exact" });
          if (error) throw error;
          inserted += count || 0;
        }
        return NextResponse.json({ ok: true, inserted, refused: plan.refused.length, batch });
      }

      case "release": {
        // Nothing is sendable on import; this is the deliberate yes.
        const ids = Array.isArray(body.ids) ? (body.ids as string[]) : [];
        let q = db
          .from("outreach_churches")
          .update({ send_allowed: true, updated_at: new Date().toISOString() }, { count: "exact" })
          .eq("status", "identified")
          .eq("country", "US")
          .is("excluded_reason", null)
          .not("email", "is", null)
          .eq("send_allowed", false);
        if (!body.all) {
          if (!ids.length) return fail("Pick churches to release.", 400);
          q = q.in("id", ids);
        }
        const { error, count } = await q;
        if (error) throw error;
        return NextResponse.json({ ok: true, released: count || 0 });
      }

      case "hold": {
        const ids = Array.isArray(body.ids) ? (body.ids as string[]) : [];
        let q = db.from("outreach_churches").update({ send_allowed: false }, { count: "exact" }).eq("send_allowed", true);
        if (!body.all) q = q.in("id", ids);
        const { error, count } = await q;
        if (error) throw error;
        return NextResponse.json({ ok: true, held: count || 0 });
      }

      case "update_church": {
        const id = str("id");
        if (!id) return fail("No church.", 400);
        const { data: before } = await db.from("outreach_churches").select("status").eq("id", id).maybeSingle();
        const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
        for (const k of ["status", "notes", "contact_name", "contact_role", "excluded_reason", "next_follow_up", "denomination", "phone", "website"]) {
          if (k in body) patch[k] = body[k] === "" ? null : body[k];
        }
        if (patch.status && !["identified"].includes(String(patch.status))) patch.send_allowed = false;
        if (patch.excluded_reason) patch.send_allowed = false;
        const { error } = await db.from("outreach_churches").update(patch).eq("id", id);
        if (error) throw error;
        if (patch.status && before && before.status !== patch.status) {
          await db.from("outreach_events").insert({ church_id: id, kind: "status", detail: `${before.status} -> ${patch.status}` });
        }
        if (patch.status === "do_not_contact") {
          const { data: c } = await db.from("outreach_churches").select("email").eq("id", id).maybeSingle();
          if (c?.email) {
            await db
              .from("email_suppressions")
              .upsert({ email: c.email.toLowerCase(), reason: "manual", detail: "church outreach: do not contact" }, { onConflict: "email" });
          }
        }
        return NextResponse.json({ ok: true });
      }

      case "note": {
        const id = str("id");
        const text = str("text");
        if (!id || !text) return fail("Empty note.", 400);
        const { error } = await db.from("outreach_events").insert({ church_id: id, kind: "note", detail: text.slice(0, 4000) });
        if (error) throw error;
        return NextResponse.json({ ok: true });
      }

      case "mark_read": {
        const { error } = await db.from("outreach_sends").update({ reply_unread: false }).eq("id", str("send_id"));
        if (error) throw error;
        return NextResponse.json({ ok: true });
      }

      case "test_send": {
        const s = await loadSettings(db);
        const to = s.test_address || ADMIN_EMAIL;
        const r = await sendLetter(db, s, { email: to, churchId: null, churchName: "Grace Community Church", contactName: "Pastor Louis" }, true);
        return NextResponse.json({ ok: true, to, ...r });
      }

      case "preview": {
        // Exactly what the next church will get, built by the same code that sends it.
        // With send_id: the letter one church was sent, with its own link.
        const s = await loadSettings(db);
        const sender = outreachSender();
        const sendId = str("send_id");
        if (sendId) {
          const { data: sent } = await db
            .from("outreach_sends")
            .select("to_email, token, subject, sent_at, church_id")
            .eq("id", sendId)
            .maybeSingle();
          if (!sent) return fail("That email was not found.", 404);
          const { data: sc } = sent.church_id
            ? await db.from("outreach_churches").select("name, contact_name, city, state").eq("id", sent.church_id).maybeSingle()
            : { data: null };
          return NextResponse.json({
            from: `${s.sender_name} <${(sender.from.match(/<([^>]+)>/) || [, sender.from])[1]}>`,
            replyTo: sender.replyTo,
            to: sent.to_email,
            church: [sc?.name, sc?.city, sc?.state].filter(Boolean).join(", "),
            subject: sent.subject || letterSubject(false),
            sentAt: sent.sent_at,
            html: letterHtml({
              churchName: sc?.name || "",
              contactName: sc?.contact_name || null,
              link: churchLink(sent.token),
              unsubscribeUrl: unsubscribeUrl(sent.to_email),
              postalAddress: (s.postal_address || "").trim(),
            }),
          });
        }
        const { data: c } = await db
          .from("outreach_churches")
          .select("name, contact_name, email, city, state")
          .eq("status", "identified")
          .not("email", "is", null)
          .eq("send_allowed", true)
          .order("send_order", { ascending: true })
          .limit(1)
          .maybeSingle();
        const church = c || { name: "Grace Community Church", contact_name: "Pastor Louis", email: "office@example.org", city: null, state: null };
        const html = letterHtml({
          churchName: church.name,
          contactName: church.contact_name,
          link: churchLink("0".repeat(24)),
          unsubscribeUrl: unsubscribeUrl(church.email),
          postalAddress: (s.postal_address || "(postal address not filled in)").trim(),
        });
        return NextResponse.json({
          from: `${s.sender_name} <${(sender.from.match(/<([^>]+)>/) || [, sender.from])[1]}>`,
          replyTo: sender.replyTo,
          to: church.email,
          church: [church.name, church.city, church.state].filter(Boolean).join(", "),
          subject: letterSubject(false),
          html,
        });
      }

      case "answer": {
        const text = str("text");
        if (!text) return fail("Write something first.", 400);
        const r = await sendAnswer(db, await loadSettings(db), str("send_id"), text);
        return NextResponse.json({ ok: true, ...r });
      }

      case "run_now":
        return NextResponse.json(await runOutreach(db));

      case "gmail_url": {
        if (!gmailConfigured()) return fail("GMAIL_CLIENT_ID and GMAIL_CLIENT_SECRET are not set.", 400);
        return NextResponse.json({ url: gmailConnectUrl(request.nextUrl.origin) });
      }

      default:
        return fail("Unknown action.", 400);
    }
  } catch (x) {
    return fail(x);
  }
}
