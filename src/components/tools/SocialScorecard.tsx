"use client";
/**
 * Social profile scorecard: a 10-question self-check. We can't read platform data without the
 * owner's login, so this is presented honestly as a self-assessment, not a scan.
 */
import { useState } from "react";
import { Fix, grade, ReportGate, ScoreRing, scoreColour } from "./ToolKit";

const PLATFORMS = ["Instagram", "Facebook", "LinkedIn", "TikTok", "YouTube", "X"];
const QS: { q: string; tip: string }[] = [
  { q: "Your profile photo is your logo (or a clear face) and matches your other channels.", tip: "Use one recognisable image everywhere so people know it’s you at a glance." },
  { q: "Your bio says what you do, who it’s for and why to follow, in plain words.", tip: "Rewrite the bio as: what you do + for whom + what people get by following." },
  { q: "The link in your bio goes to a page made for social visitors, not just your home page.", tip: "Link to a short landing page with your offer, best content and a clear next step." },
  { q: "You’ve posted at least 3 times a week for the last month.", tip: "Set a realistic schedule you can keep. Consistency beats bursts." },
  { q: "You use the formats the platform pushes (short video, carousels, stories).", tip: "Add short vertical video and carousels: they usually get the most reach." },
  { q: "Most posts teach, entertain or show proof, rather than just selling.", tip: "Aim for roughly 4 helpful or proof posts for every 1 direct sales post." },
  { q: "You reply to comments and messages within a day.", tip: "Reply fast; early replies boost reach and turn followers into leads." },
  { q: "Your posts look consistent: same colours, fonts and style.", tip: "Create 3–4 templates so every post looks like your brand." },
  { q: "Captions end with a clear call to action (comment, save, visit, book).", tip: "Tell people exactly what to do next in every caption." },
  { q: "You check your results (reach, saves, clicks, leads) at least monthly.", tip: "Review monthly and do more of what worked. Drop what didn’t." },
];
const OPTS = [
  { v: 2, t: "Yes" },
  { v: 1, t: "Partly" },
  { v: 0, t: "No" },
];

export function SocialScorecard() {
  const [platform, setPlatform] = useState("Instagram");
  const [a, setA] = useState<(number | null)[]>(() => QS.map(() => null));
  const answered = a.filter((x) => x != null).length;
  const done = answered === QS.length;
  const score = done ? Math.round(((a as number[]).reduce((s, x) => s + x, 0) / (QS.length * 2)) * 100) : 0;
  const weak = QS.map((q, i) => ({ ...q, v: a[i] ?? 0, i })).filter((q) => q.v < 2).sort((x, y) => x.v - y.v);
  const report = done ? `${platform} self-check ${score}/100. Weak: ${weak.map((w) => `Q${w.i + 1}${w.v ? " (partly)" : ""}`).join(", ") || "none"}` : "";

  return (
    <div className="space-y-5">
      <div className="rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)] sm:p-6">
        <p className="font-display text-[1.1rem] font-extrabold">Which profile are you checking?</p>
        <div role="radiogroup" aria-label="Platform" className="mt-3 flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button key={p} type="button" role="radio" aria-checked={platform === p} onClick={() => setPlatform(p)} className={`rounded-full px-4 py-2 text-[0.88rem] font-bold ${platform === p ? "bg-[var(--color-ink)] text-white" : "bg-[var(--color-sand-100)] ring-1 ring-[var(--line)]"}`}>
              {p}
            </button>
          ))}
        </div>
        <ol className="mt-5 space-y-2.5">
          {QS.map((q, i) => (
            <li key={q.q} className="flex flex-col gap-2 rounded-2xl bg-[var(--color-sand-100)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[0.92rem]">
                <b className="mr-1.5 text-[var(--text-muted)]">{i + 1}.</b>
                {q.q}
              </span>
              <span role="radiogroup" aria-label={`Question ${i + 1}`} className="flex shrink-0 gap-1.5">
                {OPTS.map((o) => (
                  <button
                    key={o.t}
                    type="button"
                    role="radio"
                    aria-checked={a[i] === o.v}
                    onClick={() => setA((s) => s.map((x, j) => (j === i ? o.v : x)))}
                    className={`rounded-full px-3.5 py-1.5 text-[0.82rem] font-bold transition-colors ${a[i] === o.v ? (o.v === 2 ? "bg-[#00b37e] text-white" : o.v === 1 ? "bg-[#ffb800] text-[#1d0b36]" : "bg-[#ff2e7e] text-white") : "bg-white ring-1 ring-[var(--line)]"}`}
                  >
                    {o.t}
                  </button>
                ))}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eee6f5]" role="progressbar" aria-valuemin={0} aria-valuemax={QS.length} aria-valuenow={answered} aria-label="Questions answered">
          <div className="grad-bg h-full transition-[width]" style={{ width: `${(answered / QS.length) * 100}%` }} />
        </div>
        <p className="mt-1.5 text-[0.78rem] text-[var(--text-muted)]">
          {answered} of {QS.length} answered. This is a self-check based on your answers. We don’t connect to your account.
        </p>
      </div>

      <div aria-live="polite">
        {done && (
          <div className="space-y-5">
            <div className="flex flex-col items-center gap-5 rounded-[24px] bg-white p-5 ring-1 ring-[var(--line)] sm:flex-row sm:p-6">
              <ScoreRing value={score} label={`${platform} profile score`} />
              <div>
                <p className="text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">{platform} profile score</p>
                <p className="font-display text-[1.6rem] font-extrabold" style={{ color: scoreColour(score) }}>
                  {grade(score)}
                </p>
                <p className="text-[0.9rem] text-[var(--text-muted)]">{weak.length ? `${weak.length} area${weak.length > 1 ? "s" : ""} to improve.` : "You’re doing the basics well. The next step is testing content and offers."}</p>
              </div>
            </div>
            {weak.length > 0 && (
              <div>
                <h3 className="font-display text-[1.2rem] font-extrabold">Fix these first</h3>
                <ol className="mt-3 grid gap-2.5 md:grid-cols-3">
                  {weak.slice(0, 3).map((w, i) => (
                    <Fix key={w.i} n={i + 1} title={w.q} body={w.tip} />
                  ))}
                </ol>
              </div>
            )}
            <ReportGate
              tool="social-audit"
              score={String(score)}
              report={report}
              teaser={
                <ol className="grid gap-2.5 p-4 md:grid-cols-2">
                  {QS.slice(0, 6).map((q, i) => (
                    <Fix key={q.q} n={i + 1} title={q.q} body={q.tip} />
                  ))}
                </ol>
              }
            >
              <div>
                <h3 className="font-display text-[1.1rem] font-extrabold">Your full {platform} checklist</h3>
                <ol className="mt-3 grid gap-2.5 md:grid-cols-2">
                  {QS.map((q, i) => {
                    const v = a[i] ?? 0;
                    return (
                      <li key={q.q} className="flex gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-[var(--line)]">
                        <span className={`mt-0.5 h-6 shrink-0 rounded-full px-2 text-[0.72rem] leading-6 font-extrabold ${v === 2 ? "bg-[#00b37e] text-white" : v === 1 ? "bg-[#ffb800] text-[#1d0b36]" : "bg-[#ff2e7e] text-white"}`}>{v === 2 ? "Yes" : v === 1 ? "Partly" : "No"}</span>
                        <span>
                          <span className="block text-[0.9rem] font-bold">{q.q}</span>
                          {v < 2 && <span className="mt-1 block text-[0.84rem] text-[var(--text-muted)]">{q.tip}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </ReportGate>
          </div>
        )}
      </div>
    </div>
  );
}
