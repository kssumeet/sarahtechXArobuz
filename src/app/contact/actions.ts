"use server";
/**
 * Contact form handler. Validates, rate-limits, then hands the lead to `deliverLead`
 * (src/lib/leads.ts): team email alert, Google Sheet row, optional webhook, auto-reply.
 *
 * If no delivery channel is configured, the form NEVER pretends to succeed: it returns
 * `not_configured` and the UI offers the published email address.
 */
import { headers } from "next/headers";
import { isFreeEmail, validate, type ContactState } from "./schema";
import { deliverLead } from "@/lib/leads";

const FIELDS = ["name", "email", "company", "market", "website", "service", "budget", "enquiry", "message"] as const;

// Best-effort, per-instance rate limit. Replace with a shared store (e.g. Upstash) at deployment.
const hits = new Map<string, number[]>();
function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}

export async function submitEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values: Record<string, string> = {};
  for (const f of FIELDS) values[f] = String(formData.get(f) ?? "").trim();

  // Spam protection: honeypot + minimum fill time.
  const honeypot = String(formData.get("fax") ?? "");
  const started = Number(formData.get("started") ?? 0);
  if (honeypot || (started && Date.now() - started < 2500)) {
    return { status: "error", message: "We couldn’t accept that submission. Please try again.", values };
  }

  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many submissions. Please wait a few minutes and try again.", values };
  }

  const source = String(formData.get("source") ?? "").trim() || "website-contact";
  const result = await deliverLead({
    ...values,
    freeEmailDomain: isFreeEmail(values.email) ? "yes" : "no",
    submittedAt: new Date().toISOString(),
    source: source.slice(0, 60),
    page: (h.get("referer") ?? "").slice(0, 300),
  });

  if (result.status === "not_configured") return { status: "not_configured", values };
  if (result.status === "failed") {
    console.error("[contact] all delivery channels failed", result.errors);
    return {
      status: "error",
      message: "Your message couldn’t be delivered just now. Nothing was sent — please try again or email us.",
      values,
    };
  }
  if (result.errors.length) console.warn("[contact] partial delivery", result.channels, result.errors);
  return { status: "sent", market: values.market };
}
