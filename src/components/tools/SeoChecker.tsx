"use client";
import { useEffect, useMemo, useState, useSyncExternalStore, useTransition } from "react";
import { runSeoCheck } from "@/app/tools/actions";
import type { Check, SeoResult } from "@/lib/tools/seo";
import { Fix, grade, MiniScore, ReportGate, ScoreRing, scoreColour } from "./ToolKit";
import { IconCheck, IconSearch } from "@/components/ui/InfoIcons";

const STEPS = ["Loading your page", "Reading titles, headings and tags", "Checking robots.txt and sitemap", "Running Google’s mobile speed test", "Scoring the results"];

function CheckRow({ c }: { c: Check }) {
  return (
    <li className="flex gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[var(--line)]">
      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${c.pass ? "bg-[#00b37e]" : "bg-[#ff2e7e]"}`} aria-hidden>
        {c.pass ? <IconCheck size={13} /> : <span className="text-[0.85rem] leading-none font-extrabold">!</span>}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.92rem] font-bold">
          {c.label} <span className="sr-only">{c.pass ? "passed" : "needs work"}</span>
        </span>
        <span className="block text-[0.84rem] break-words text-[var(--text-muted)]">{c.detail}</span>
        {!c.pass && <span className="mt-1 block text-[0.84rem]"><b>Fix:</b> {c.fix}</span>}
      </span>
    </li>
  );
}

const KEY = "sarahtech-seo-result";
const noop = () => () => {};

export function SeoChecker() {
  // A scan run from the homepage hero is handed over here, so it doesn't run twice.
  const stored = useSyncExternalStore(noop, () => sessionStorage.getItem(KEY), () => null);
  const handed = useMemo<SeoResult | null>(() => {
    try {
      return stored ? (JSON.parse(stored) as SeoResult) : null;
    } catch {
      return null;
    }
  }, [stored]);
  const [url, setUrl] = useState("");
  const [res, setRes] = useState<SeoResult | null>(null);
  const [step, setStep] = useState(0);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!pending) return;
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 4500);
    return () => clearInterval(t);
  }, [pending]);

  const shown = res ?? handed;
  const ok = shown && shown.ok ? shown : null;
  const failed = ok ? ok.checks.filter((c) => !c.pass && c.weight > 0).sort((a, b) => b.weight - a.weight) : [];
  const report = ok
    ? `Score ${ok.score} (on-page ${ok.onPage}, speed ${ok.psi?.performance ?? "n/a"}, Google SEO ${ok.psi?.seo ?? "n/a"}). Issues: ${failed.map((c) => c.label).join("; ") || "none"}`
    : "";

  return (
    <div>
      <form
        className="flex flex-col gap-2.5 rounded-[22px] bg-white p-3 shadow-[0_24px_60px_-30px_rgb(29_11_54/0.45)] ring-1 ring-[var(--line)] sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          setStep(0);
          start(async () => {
            const r = await runSeoCheck(url);
            if (r.ok) sessionStorage.setItem(KEY, JSON.stringify(r));
            setRes(r);
          });
        }}
      >
        <label className="flex flex-1 items-center gap-2.5 rounded-xl bg-[var(--color-sand-100)] px-4 ring-1 ring-[var(--line)] focus-within:ring-2 focus-within:ring-[#7b2cff]">
          <IconSearch size={18} className="text-[var(--text-muted)]" />
          <span className="sr-only">Your website address</span>
          <input value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url" autoComplete="url" placeholder="yourwebsite.com" required className="w-full bg-transparent py-3.5 text-[1rem] outline-none" />
        </label>
        <button type="submit" disabled={pending} className="btn btn-primary justify-center disabled:opacity-60">
          {pending ? "Checking…" : "Check my website"}
        </button>
      </form>
      <p className="mt-2 px-1 text-[0.78rem] text-[var(--text-muted)]">Checks the page you enter (usually your home page) plus Google’s mobile speed test. Takes 20–40 seconds.</p>

      <div aria-live="polite">
        {pending && (
          <ol className="mt-6 space-y-2 rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)]">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-2.5 text-[0.92rem] ${i <= step ? "font-bold" : "text-[var(--text-muted)]"}`}>
                <span className={`h-2.5 w-2.5 rounded-full ${i < step ? "bg-[#00b37e]" : i === step ? "animate-pulse bg-[#7b2cff]" : "bg-[#e5dcef]"}`} />
                {s}
              </li>
            ))}
          </ol>
        )}

        {!pending && res && !res.ok && <p className="mt-6 rounded-[18px] bg-[#fff0f5] p-4 text-[0.92rem] font-semibold text-[#b0003f]">{res.error}</p>}

        {!pending && ok && (
          <div className="mt-6 space-y-5">
            <div className="grid items-center gap-5 rounded-[24px] bg-white p-5 ring-1 ring-[var(--line)] sm:p-6 md:grid-cols-[auto_1fr]">
              <div className="flex items-center gap-4">
                <ScoreRing value={ok.score} label="Website score" />
                <div>
                  <p className="text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">Website score</p>
                  <p className="font-display text-[1.6rem] font-extrabold" style={{ color: scoreColour(ok.score) }}>
                    {grade(ok.score)}
                  </p>
                  <p className="max-w-[28ch] text-[0.8rem] break-all text-[var(--text-muted)]">{ok.url}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <MiniScore label="On-page SEO" value={ok.onPage} />
                <MiniScore label="Mobile speed" value={ok.psi?.performance} note={ok.psiError ?? "Not available"} />
                <MiniScore label="Google SEO" value={ok.psi?.seo} note={ok.psiError ? "Speed test unavailable" : undefined} />
              </div>
            </div>

            <div>
              <h3 className="font-display text-[1.2rem] font-extrabold">{failed.length ? "Fix these first" : "Nothing urgent to fix"}</h3>
              <ol className="mt-3 grid gap-2.5 md:grid-cols-3">
                {failed.slice(0, 3).map((c, i) => (
                  <Fix key={c.id} n={i + 1} title={c.label} body={c.fix} />
                ))}
              </ol>
            </div>

            <ReportGate
              tool="seo-checker"
              score={String(ok.score)}
              report={report}
              website={ok.url}
              teaser={
                <ul className="grid gap-2.5 p-4 md:grid-cols-2">
                  {ok.checks.slice(0, 8).map((c) => (
                    <CheckRow key={c.id} c={c} />
                  ))}
                </ul>
              }
            >
              <div className="space-y-5">
                {ok.psi && (
                  <div className="rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)]">
                    <h3 className="font-display text-[1.1rem] font-extrabold">Google mobile test</h3>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <MiniScore label="Performance" value={ok.psi.performance} />
                      <MiniScore label="SEO" value={ok.psi.seo} />
                      <MiniScore label="Accessibility" value={ok.psi.accessibility} />
                      <MiniScore label="Best practices" value={ok.psi.bestPractices} />
                    </div>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.88rem] sm:grid-cols-5">
                      {(
                        [
                          ["Largest paint (LCP)", ok.psi.vitals.lcp],
                          ["Layout shift (CLS)", ok.psi.vitals.cls],
                          ["Blocking time", ok.psi.vitals.tbt],
                          ["First paint", ok.psi.vitals.fcp],
                          ["Speed index", ok.psi.vitals.si],
                        ] as const
                      ).map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-[0.75rem] font-bold text-[var(--text-muted)]">{k}</dt>
                          <dd className="font-bold">{v ?? "–"}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-[0.75rem] text-[var(--text-muted)]">Lab test on a simulated mid-range phone by Google PageSpeed Insights. Results vary a little run to run.</p>
                  </div>
                )}
                <div>
                  <h3 className="font-display text-[1.1rem] font-extrabold">All {ok.checks.length} checks</h3>
                  <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
                    {[...ok.checks].sort((a, b) => Number(a.pass) - Number(b.pass) || b.weight - a.weight).map((c) => (
                      <CheckRow key={c.id} c={c} />
                    ))}
                  </ul>
                </div>
              </div>
            </ReportGate>
          </div>
        )}
      </div>
    </div>
  );
}
