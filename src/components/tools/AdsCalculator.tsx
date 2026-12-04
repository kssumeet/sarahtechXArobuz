"use client";
/**
 * Ads calculator: pure maths on the visitor's own numbers. No industry benchmarks are shown,
 * because we don't have sourced ones; every output is derived from what they type.
 */
import { useMemo, useState } from "react";
import { Fix, ReportGate } from "./ToolKit";

type K = "spend" | "clicks" | "conv" | "value" | "margin";
const FIELDS: { k: K; label: string; hint: string; prefix?: string; suffix?: string }[] = [
  { k: "spend", label: "Monthly ad spend", hint: "Total across Google, Meta etc.", prefix: "$" },
  { k: "clicks", label: "Clicks", hint: "Clicks from those ads that month" },
  { k: "conv", label: "Conversions", hint: "Leads or sales the ads produced" },
  { k: "value", label: "Value per conversion", hint: "Average order value, or what a lead is worth", prefix: "$" },
  { k: "margin", label: "Gross margin", hint: "Optional: for break-even maths", suffix: "%" },
];
const EXAMPLE: Record<K, string> = { spend: "5000", clicks: "2500", conv: "75", value: "180", margin: "45" };

const usd = (n: number, dp = 2) => (Number.isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: dp, minimumFractionDigits: dp }) : "–");
const pct = (n: number) => (Number.isFinite(n) ? `${(n * 100).toFixed(1)}%` : "–");
const x = (n: number) => (Number.isFinite(n) ? `${n.toFixed(2)}x` : "–");

function calc(spend: number, clicks: number, conv: number, value: number, margin: number) {
  const revenue = conv * value;
  return {
    cpc: spend / clicks,
    cvr: conv / clicks,
    cpa: spend / conv,
    revenue,
    roas: revenue / spend,
    beRoas: margin > 0 ? 1 / margin : NaN,
    profit: margin > 0 ? revenue * margin - spend : NaN,
    maxCpa: margin > 0 ? value * margin : NaN,
  };
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-[var(--line)]">
      <p className="text-[0.75rem] font-bold text-[var(--text-muted)]">{label}</p>
      <p className="mt-1 font-display text-[1.5rem] leading-none font-extrabold" style={tone ? { color: tone } : undefined}>
        {value}
      </p>
      {sub && <p className="mt-1.5 text-[0.75rem] text-[var(--text-muted)]">{sub}</p>}
    </div>
  );
}

export function AdsCalculator() {
  const [v, setV] = useState<Record<K, string>>({ spend: "", clicks: "", conv: "", value: "", margin: "" });
  const [cvrLift, setCvrLift] = useState(20);
  const [cpcChange, setCpcChange] = useState(-10);
  const n = (k: K) => Math.max(0, Number(v[k].replace(/[^0-9.]/g, "")) || 0);
  const ready = n("spend") > 0 && n("clicks") > 0 && n("conv") > 0 && n("value") > 0;
  const margin = Math.min(n("margin"), 100) / 100;
  const r = useMemo(() => calc(n("spend"), n("clicks"), n("conv"), n("value"), margin), [v]); // eslint-disable-line react-hooks/exhaustive-deps

  // What-if: same budget, cheaper/dearer clicks and a better conversion rate.
  const w = useMemo(() => {
    const clicks = n("clicks") / (1 + cpcChange / 100);
    const conv = clicks * r.cvr * (1 + cvrLift / 100);
    return calc(n("spend"), clicks, conv, n("value"), margin);
  }, [r, cvrLift, cpcChange, v]); // eslint-disable-line react-hooks/exhaustive-deps

  const profitable = Number.isFinite(r.beRoas) ? r.roas >= r.beRoas : null;
  const status = profitable == null ? null : profitable ? { t: "Your ads are profitable", c: "#00b37e" } : { t: "Your ads are losing money", c: "#ff2e7e" };
  const report = ready
    ? `Spend ${usd(n("spend"), 0)}, ${n("clicks")} clicks, ${n("conv")} conversions, value ${usd(n("value"), 0)}, margin ${v.margin || "n/a"}%. CPC ${usd(r.cpc)}, CVR ${pct(r.cvr)}, CPA ${usd(r.cpa)}, ROAS ${x(r.roas)}, break-even ROAS ${x(r.beRoas)}.`
    : "";

  const fixes = [
    Number.isFinite(r.maxCpa) && r.cpa > r.maxCpa ?["Cut cost per conversion", `You pay ${usd(r.cpa)} per conversion but can afford ${usd(r.maxCpa)}. Pause the worst keywords, audiences and placements first.`] : null,
    ["Raise your conversion rate", `${pct(r.cvr)} of clicks convert today. A focused landing page with one offer, fast load and a short form is usually the cheapest lever.`],
    ["Check your tracking","Make sure every lead and sale is recorded, or these numbers understate (or overstate) results."],
    ["Lower your cost per click", "Tighter targeting, negative keywords and stronger ad relevance usually reduce CPC."],
  ].filter(Boolean) as [string, string][];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <form className="h-fit space-y-3 rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)] sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="flex items-center justify-between">
          <p className="font-display text-[1.1rem] font-extrabold">Your last month</p>
          <button type="button" onClick={() => setV(EXAMPLE)} className="text-[0.8rem] font-bold text-[#7b2cff] underline">
            Fill example numbers
          </button>
        </div>
        {FIELDS.map((f) => (
          <label key={f.k} className="block">
            <span className="text-[0.85rem] font-bold">{f.label}</span>
            <span className="mt-1 flex items-center rounded-xl bg-[var(--color-sand-100)] px-3 ring-1 ring-[var(--line)] focus-within:ring-2 focus-within:ring-[#7b2cff]">
              {f.prefix && <span className="text-[var(--text-muted)]">{f.prefix}</span>}
              <input inputMode="decimal" value={v[f.k]} onChange={(e) => setV((s) => ({ ...s, [f.k]: e.target.value }))} className="w-full bg-transparent px-1.5 py-2.5 text-[1rem] outline-none" />
              {f.suffix && <span className="text-[var(--text-muted)]">{f.suffix}</span>}
            </span>
            <span className="mt-0.5 block text-[0.75rem] text-[var(--text-muted)]">{f.hint}</span>
          </label>
        ))}
      </form>

      <div aria-live="polite">
        {!ready ? (
          <div className="grid h-full place-items-center rounded-[22px] border-2 border-dashed border-[var(--line)] p-8 text-center text-[var(--text-muted)]">
            <p>Enter spend, clicks, conversions and value per conversion to see your numbers.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {status && (
              <div className="rounded-[22px] p-5 text-white" style={{ background: status.c }}>
                <p className="font-display text-[1.4rem] font-extrabold">{status.t}</p>
                <p className="text-[0.92rem] text-white/90">
                  You make {x(r.roas)} back on ad spend. At a {v.margin}% margin you need {x(r.beRoas)} to break even, so after ad costs you {r.profit >= 0 ? "keep" : "lose"} {usd(Math.abs(r.profit), 0)} a month.
                </p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <Stat label="Cost per click" value={usd(r.cpc)} />
              <Stat label="Conversion rate" value={pct(r.cvr)} />
              <Stat label="Cost per conversion" value={usd(r.cpa)} />
              <Stat label="Revenue from ads" value={usd(r.revenue, 0)} />
              <Stat label="Return on ad spend" value={x(r.roas)} />
              <Stat label="Break-even ROAS" value={x(r.beRoas)} sub={v.margin ? undefined : "Add your margin"} />
            </div>

            <ReportGate
              tool="ads-calculator"
              score={`ROAS ${x(r.roas)}`}
              report={report}
              teaser={
                <div className="grid gap-2.5 p-4 sm:grid-cols-2">
                  <Stat label="What-if conversions" value="—" />
                  <Stat label="What-if ROAS" value="—" />
                  <Stat label="Max affordable cost per conversion" value="—" />
                  <Stat label="Yearly impact" value="—" />
                </div>
              }
            >
              <div className="space-y-5">
                <div className="rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)]">
                  <h3 className="font-display text-[1.1rem] font-extrabold">What if… (same budget)</h3>
                  <label className="mt-4 block">
                    <span className="flex justify-between text-[0.88rem] font-bold">
                      Conversion rate improves by <span>{cvrLift}%</span>
                    </span>
                    <input type="range" min={0} max={100} step={5} value={cvrLift} onChange={(e) => setCvrLift(+e.target.value)} className="w-full accent-[#7b2cff]" />
                  </label>
                  <label className="mt-3 block">
                    <span className="flex justify-between text-[0.88rem] font-bold">
                      Cost per click changes by <span>{cpcChange > 0 ? "+" : ""}{cpcChange}%</span>
                    </span>
                    <input type="range" min={-50} max={50} step={5} value={cpcChange} onChange={(e) => setCpcChange(+e.target.value)} className="w-full accent-[#7b2cff]" />
                  </label>
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    <Stat label="Conversions" value={Math.round(w.cpa ? n("spend") / w.cpa : 0).toLocaleString("en-US")} sub={`now ${n("conv")}`} />
                    <Stat label="Cost per conversion" value={usd(w.cpa)} sub={`now ${usd(r.cpa)}`} />
                    <Stat label="ROAS" value={x(w.roas)} sub={`now ${x(r.roas)}`} />
                    <Stat label="Yearly profit change" value={Number.isFinite(w.profit) ? usd((w.profit - r.profit) * 12, 0) : "Add margin"} tone={w.profit >= r.profit ? "#00b37e" : "#ff2e7e"} />
                  </div>
                </div>
                {Number.isFinite(r.maxCpa) && (
                  <div className="rounded-[22px] bg-white p-5 ring-1 ring-[var(--line)]">
                    <h3 className="font-display text-[1.1rem] font-extrabold">Your limits</h3>
                    <p className="mt-2 text-[0.92rem]">
                      The most you can pay for one conversion and still break even is <b>{usd(r.maxCpa)}</b>. At your conversion rate, that means clicks can cost up to <b>{usd(r.maxCpa * r.cvr)}</b>.
                    </p>
                  </div>
                )}
                <div>
                  <h3 className="font-display text-[1.1rem] font-extrabold">Where to look first</h3>
                  <ol className="mt-3 grid gap-2.5">
                    {fixes.map(([t, b], i) => (
                      <Fix key={t} n={i + 1} title={t} body={b} />
                    ))}
                  </ol>
                </div>
              </div>
            </ReportGate>
          </div>
        )}
      </div>
    </div>
  );
}
