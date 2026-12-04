/**
 * Server-only: imported solely from the contact server action.
 *
 * Lead automation: runs after every valid contact / free-audit submission.
 *
 * Channels (each turns on only when its env vars are set; see .env.example and docs/DEPLOYMENT.md):
 *   1. Team alert email   — Resend      RESEND_API_KEY, LEAD_FROM_EMAIL, LEAD_NOTIFY_TO
 *   2. Google Sheet row   — Apps Script SHEETS_WEBHOOK_URL, SHEETS_WEBHOOK_SECRET
 *   3. Generic webhook    — any CRM     CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_SECRET
 *   4. Auto-reply to lead — Resend      sent only once at least one team channel has the lead
 *
 * A submission counts as delivered when at least one TEAM channel (1–3) succeeds, so a lead is
 * never lost silently and the visitor is never told "sent" when nothing reached the team.
 */
import { siteUrl } from "@/content/site";

/** PNG (not SVG: Gmail and Outlook don't render SVG), 744×160, shown at 186×40. */
const LOGO = () =>
  `<img src="${siteUrl}/brand/sarahtech-logo.png" width="186" height="40" alt="Sarahtech" style="display:block;border:0;height:40px;width:186px">`;

export type Lead = Record<string, string> & {
  submittedAt: string;
  freeEmailDomain: string;
  source: string;
};

export type DeliveryResult =
  | { status: "not_configured" }
  | { status: "failed"; errors: string[] }
  | { status: "delivered"; channels: string[]; errors: string[] };

const env = (k: string) => process.env[k]?.trim() || "";
const TIMEOUT = 8000;

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  company: "Company",
  market: "Market",
  website: "Website",
  service: "Service",
  budget: "Budget",
  enquiry: "Enquiry type",
  message: "Message",
  tool: "Free tool",
  score: "Tool score",
  report: "Tool report",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

function alertEmail(lead: Lead) {
  const rows = Object.keys(LABELS)
    .filter((k) => lead[k])
    .map(
      (k) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#6b5a85;vertical-align:top;white-space:nowrap">${LABELS[k]}</td><td style="padding:6px 0;color:#1d0b36;white-space:pre-wrap">${esc(lead[k])}</td></tr>`,
    )
    .join("");
  const flag = lead.freeEmailDomain === "yes" ? " · free email domain" : "";
  return {
    from: env("LEAD_FROM_EMAIL"),
    to: env("LEAD_NOTIFY_TO").split(",").map((s) => s.trim()).filter(Boolean),
    reply_to: lead.email,
    subject: `New lead: ${lead.name}${lead.company ? ` (${lead.company})` : ""}${lead.tool ? ` · free ${lead.tool} · score ${lead.score}` : lead.service ? ` · ${lead.service}` : ""}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px">
${LOGO()}
<h2 style="color:#1d0b36;margin:20px 0 4px">New website enquiry</h2>
<p style="color:#6b5a85;margin:0 0 16px;font-size:13px">${esc(lead.source)} · ${esc(lead.submittedAt)}${flag}</p>
<table style="border-collapse:collapse;font-size:14px">${rows}</table>
<p style="margin-top:20px;font-size:13px;color:#6b5a85">Reply to this email to answer ${esc(lead.name)} directly.</p></div>`,
    text: Object.keys(LABELS)
      .filter((k) => lead[k])
      .map((k) => `${LABELS[k]}: ${lead[k]}`)
      .join("\n"),
  };
}

function autoReply(lead: Lead) {
  const first = lead.name.split(/\s+/)[0];
  const replyTo = env("LEAD_REPLY_TO") || env("LEAD_NOTIFY_TO").split(",")[0]?.trim();
  return {
    from: env("LEAD_FROM_EMAIL"),
    to: [lead.email],
    ...(replyTo ? { reply_to: replyTo } : {}),
    subject: "We’ve got your message. Here’s what happens next",
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;color:#1d0b36;line-height:1.55">
${LOGO()}
<div style="height:6px;margin-top:20px;background:#ff2e7e;background:linear-gradient(90deg,#ff5a36,#ff2e7e,#7b2cff);border-radius:3px"></div>
<h2 style="margin:24px 0 8px">Thanks, ${esc(first)}!</h2>
<p>Your enquiry is with the Sarahtech team. Here’s what happens next:</p>
<ol style="padding-left:20px">
<li><b>We review it.</b> A strategist reads your message${lead.website ? ` and takes a look at ${esc(lead.website)}` : ""}.</li>
<li><b>We reply by email</b>, usually within one business day, with questions or a time to talk.</li>
<li><b>We plan together.</b> If we’re a fit, you get a clear plan before any commitment.</li>
</ol>
<p>Need to add something? Just reply to this email.</p>
<p style="margin-top:24px">The Sarahtech team<br><span style="color:#6b5a85;font-size:13px">US growth partner of Arobuz</span></p>
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="font-size:12px;color:#8a7aa3">You’re receiving this because you submitted a form on our website. We sent only this message.</p></div>`,
    text: `Thanks, ${first}!\n\nYour enquiry is with the Sarahtech team.\n\n1. We review it.\n2. We reply by email, usually within one business day.\n3. If we're a fit, you get a clear plan before any commitment.\n\nNeed to add something? Just reply to this email.\n\nThe Sarahtech team`,
  };
}

async function postJson(url: string, body: unknown, bearer?: string) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT),
    redirect: "follow", // Apps Script answers via a 302 to googleusercontent.com
  });
  if (!res.ok) throw new Error(`${new URL(url).host} ${res.status}`);
  return res;
}

async function appendToSheet(lead: Lead) {
  const res = await postJson(env("SHEETS_WEBHOOK_URL"), { secret: env("SHEETS_WEBHOOK_SECRET"), lead });
  // Apps Script always returns 200; the script reports its own result in the body.
  const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!out?.ok) throw new Error(`Sheet: ${out?.error ?? "unexpected response"}`);
}

export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const email = Boolean(env("RESEND_API_KEY") && env("LEAD_FROM_EMAIL") && env("LEAD_NOTIFY_TO"));
  const team: [string, () => Promise<unknown>][] = [];
  if (email) team.push(["email", () => sendEmail(alertEmail(lead))]);
  if (env("SHEETS_WEBHOOK_URL")) team.push(["sheet", () => appendToSheet(lead)]);
  if (env("CONTACT_WEBHOOK_URL"))
    team.push(["webhook", () => postJson(env("CONTACT_WEBHOOK_URL"), lead, env("CONTACT_WEBHOOK_SECRET") || undefined)]);

  if (!team.length) return { status: "not_configured" };

  const settled = await Promise.allSettled(team.map(([, run]) => run()));
  const channels: string[] = [];
  const errors: string[] = [];
  settled.forEach((r, i) =>
    r.status === "fulfilled" ? channels.push(team[i][0]) : errors.push(`${team[i][0]}: ${String(r.reason?.message ?? r.reason)}`),
  );
  if (!channels.length) return { status: "failed", errors };

  // Auto-reply only once the team actually has the lead, and only if it's switched on.
  if (email && env("LEAD_AUTOREPLY") !== "0") {
    try {
      await sendEmail(autoReply(lead));
      channels.push("autoreply");
    } catch (e) {
      errors.push(`autoreply: ${(e as Error).message}`);
    }
  }
  return { status: "delivered", channels, errors };
}
