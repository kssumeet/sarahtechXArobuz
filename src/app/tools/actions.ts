"use server";
/**
 * Free tools: the website check and the "unlock the full report" lead form.
 * Leads go through the same pipeline as the contact form (src/lib/leads.ts): Google Sheet row,
 * team email and webhook, whichever are configured.
 */
import { headers } from "next/headers";
import { analyseSite, type SeoResult } from "@/lib/tools/seo";
import { deliverLead } from "@/lib/leads";
import { isFreeEmail } from "../contact/schema";

const hits = new Map<string, number[]>();
function limited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > limit;
}
async function ip() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function runSeoCheck(url: string): Promise<SeoResult> {
  if (limited(`seo:${await ip()}`, 8, 60 * 60_000)) return { ok: false, error: "You’ve run a lot of checks this hour. Please try again a little later." };
  return analyseSite(String(url ?? ""));
}

export type ToolLeadState = { status: "idle" | "sent" | "unsaved" } | { status: "invalid"; errors: Partial<Record<"name" | "email", string>> } | { status: "error"; message: string };

const TOOLS = new Set(["seo-checker", "ads-calculator", "social-audit"]);

export async function submitToolLead(input: { name: string; email: string; company?: string; website?: string; tool: string; score: string; report: string; fax?: string; started?: number }): Promise<ToolLeadState> {
  const name = String(input.name ?? "").trim().slice(0, 120);
  const email = String(input.email ?? "").trim().slice(0, 200);
  const errors: Partial<Record<"name" | "email", string>> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email address.";
  if (Object.keys(errors).length) return { status: "invalid", errors };
  if (input.fax || (input.started && Date.now() - input.started < 1500)) return { status: "error", message: "We couldn’t accept that. Please try again." };
  if (!TOOLS.has(input.tool)) return { status: "error", message: "Unknown tool." };
  if (limited(`lead:${await ip()}`, 6, 10 * 60_000)) return { status: "error", message: "Too many requests. Please wait a few minutes." };

  const h = await headers();
  const result = await deliverLead({
    name,
    email,
    company: String(input.company ?? "").trim().slice(0, 160),
    website: String(input.website ?? "").trim().slice(0, 300),
    enquiry: "free-tool",
    tool: input.tool,
    score: String(input.score ?? "").slice(0, 40),
    report: String(input.report ?? "").slice(0, 4000),
    freeEmailDomain: isFreeEmail(email) ? "yes" : "no",
    submittedAt: new Date().toISOString(),
    source: `tool-${input.tool}`,
    page: (h.get("referer") ?? "").slice(0, 300),
  });
  // The visitor always gets their report; the team-side outcome is logged, never faked to them.
  if (result.status === "delivered") return { status: "sent" };
  if (result.status === "failed") console.error("[tool-lead] delivery failed", result.errors);
  else console.warn("[tool-lead] no lead channel configured; lead not saved");
  return { status: "unsaved" };
}
