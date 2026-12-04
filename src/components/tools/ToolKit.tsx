"use client";
/** Shared UI for the free tools: score ring, grade, and the "unlock the full report" lead gate. */
import { useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { submitToolLead, type ToolLeadState } from "@/app/tools/actions";
import { IconCheck, IconClipboard } from "@/components/ui/InfoIcons";
import { ArrowRight } from "@/components/ui/Icons";

export const scoreColour = (n: number) => (n >= 80 ? "#00b37e" : n >= 50 ? "#ffb800" : "#ff2e7e");
export const grade = (n: number) => (n >= 90 ? "Excellent" : n >= 80 ? "Good" : n >= 65 ? "Fair" : n >= 50 ? "Needs work" : "Poor");

export function ScoreRing({ value, size = 140, label }: { value: number; size?: number; label?: string }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const col = scoreColour(value);
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${label ?? "Score"}: ${value} out of 100`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#eee6f5" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={col} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${((value / 100) * c).toFixed(2)} ${c.toFixed(2)}`} className="transition-[stroke-dasharray] duration-700" />
      </svg>
      <span className="text-center">
        <span className="block font-display leading-none font-extrabold" style={{ fontSize: size * 0.3 }}>
          {value}
        </span>
        <span className="block text-[0.7rem] font-bold text-[var(--text-muted)]">/ 100</span>
      </span>
    </div>
  );
}

export function MiniScore({ label, value, note }: { label: string; value?: number; note?: string }) {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-[var(--line)]">
      <p className="text-[0.75rem] font-bold text-[var(--text-muted)]">{label}</p>
      {value == null ? (
        <p className="mt-1 text-[0.8rem] text-[var(--text-muted)]">{note ?? "Not available"}</p>
      ) : (
        <>
          <p className="mt-0.5 font-display text-[1.6rem] leading-none font-extrabold" style={{ color: scoreColour(value) }}>
            {value}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eee6f5]">
            <div className="h-full rounded-full" style={{ width: `${value}%`, background: scoreColour(value) }} />
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Shows `children` (the full report) once the visitor leaves a name + email. The visitor always
 * gets the report; whether the lead reached the team is logged server-side, not shown as success.
 */
export function ReportGate({ tool, score, report, website, children, teaser }: { tool: string; score: string; report: string; website?: string; children: ReactNode; teaser: ReactNode }) {
  const [state, setState] = useState<ToolLeadState>({ status: "idle" });
  const [pending, start] = useTransition();
  const [started] = useState(() => Date.now());
  const open = state.status === "sent" || state.status === "unsaved";

  if (open)
    return (
      <div>
        <p className="mb-4 flex items-center gap-2 rounded-2xl bg-[#e9fbf3] px-4 py-3 text-[0.9rem] font-semibold text-[#0b6b4c]">
          <IconCheck size={18} /> Full report unlocked{state.status === "sent" ? ". A strategist may follow up by email with ideas." : "."}
        </p>
        {children}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[22px] bg-[var(--color-ink)] p-5 text-white sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-display text-[1.2rem] font-extrabold">Want a human to go deeper?</p>
            <p className="text-[0.9rem] text-white/75">Our team reviews your site, ads, social and content, and walks you through it on a free call.</p>
          </div>
          <Link href="/free-audit" className="btn btn-primary shrink-0">
            Get the free full audit <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );

  const err = state.status === "invalid" ? state.errors : {};
  return (
    <div className="relative overflow-hidden rounded-[22px] ring-1 ring-[var(--line)]">
      <div aria-hidden className="pointer-events-none max-h-[320px] overflow-hidden opacity-60 blur-[3px] select-none">
        {teaser}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/85 to-white" />
      <form
        className="absolute inset-x-3 bottom-3 rounded-[20px] bg-white p-4 shadow-[0_30px_60px_-30px_rgb(29_11_54/0.55)] ring-1 ring-[var(--line)] sm:inset-x-6 sm:bottom-6 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          start(async () => {
            setState(
              await submitToolLead({
                name: String(f.get("name") ?? ""),
                email: String(f.get("email") ?? ""),
                company: String(f.get("company") ?? ""),
                website: String(f.get("website") ?? website ?? ""),
                fax: String(f.get("fax") ?? ""),
                started,
                tool,
                score,
                report,
              }),
            );
          });
        }}
      >
        <p className="flex items-center gap-2 font-display text-[1.15rem] font-extrabold">
          <IconClipboard size={20} /> Unlock the full report
        </p>
        <p className="mt-1 text-[0.85rem] text-[var(--text-muted)]">Every check, with what to fix and how. Free, no spam.</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          <label className="block">
            <span className="sr-only">Your name</span>
            <input name="name" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(err.name)} className="w-full rounded-xl bg-[var(--color-sand-100)] px-3.5 py-2.5 text-[0.9rem] ring-1 ring-[var(--line)] outline-none focus:ring-2 focus:ring-[#7b2cff]" />
            {err.name && <span className="mt-1 block text-[0.75rem] font-semibold text-[#d1004f]">{err.name}</span>}
          </label>
          <label className="block">
            <span className="sr-only">Work email</span>
            <input name="email" type="email" autoComplete="email" placeholder="Work email" aria-invalid={Boolean(err.email)} className="w-full rounded-xl bg-[var(--color-sand-100)] px-3.5 py-2.5 text-[0.9rem] ring-1 ring-[var(--line)] outline-none focus:ring-2 focus:ring-[#7b2cff]" />
            {err.email && <span className="mt-1 block text-[0.75rem] font-semibold text-[#d1004f]">{err.email}</span>}
          </label>
          <label className="block">
            <span className="sr-only">Company (optional)</span>
            <input name="company" autoComplete="organization" placeholder="Company (optional)" className="w-full rounded-xl bg-[var(--color-sand-100)] px-3.5 py-2.5 text-[0.9rem] ring-1 ring-[var(--line)] outline-none focus:ring-2 focus:ring-[#7b2cff]" />
          </label>
        </div>
        <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
            {pending ? "Unlocking…" : "Show my full report"} <ArrowRight size={16} />
          </button>
          {state.status === "error" && <span className="text-[0.8rem] font-semibold text-[#d1004f]">{state.message}</span>}
          <span className="text-[0.72rem] text-[var(--text-muted)]">
            We’ll use your details to send ideas about your results. See our{" "}
            <Link href="/privacy-policy" className="underline">
              privacy policy
            </Link>
            .
          </span>
        </div>
      </form>
    </div>
  );
}

export function Fix({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <li className="flex gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[var(--line)]">
      <span className="grad-bg grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.8rem] font-extrabold text-white">{n}</span>
      <span>
        <span className="block text-[0.92rem] font-bold">{title}</span>
        <span className="block text-[0.84rem] text-[var(--text-muted)]">{body}</span>
      </span>
    </li>
  );
}
