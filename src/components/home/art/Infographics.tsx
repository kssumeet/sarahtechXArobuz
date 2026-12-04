"use client";
/**
 * Infographics: ring gauges, bar comparisons, a growth line chart and the services hub.
 * All animate when scrolled into view; under reduced motion they render final values.
 */
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";

const C = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];

/* ---------------------------------------------------------------- ring gauge */
export function Ring({ value, label, color = C[1], size = 76, icon }: { value: string; label: string; color?: string; size?: number; icon?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pct = Math.min(100, parseFloat(value) || 0);
  const r = 15.5;
  const len = 2 * Math.PI * r;
  useScene(ref, (_p, q) => {
    gsap.fromTo(q("[data-arc]"), { strokeDashoffset: len }, { strokeDashoffset: len * (1 - pct / 100), duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 92%" } });
  });
  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="18" cy="18" r={r} fill="none" stroke="rgb(29 11 54 / 0.08)" strokeWidth="3.4" />
          <circle data-arc cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - pct / 100)} />
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <span className="flex flex-col items-center leading-none">
            {icon && <span style={{ color }}>{icon}</span>}
            <span className="font-display text-[0.95rem] font-extrabold">{value}</span>
          </span>
        </span>
      </div>
      <p className="mt-1.5 max-w-[11ch] text-[0.72rem] leading-snug text-[var(--text-muted)]">{label}</p>
    </div>
  );
}

/* ------------------------------------------------------------ horizontal bars */
export function BarCompare({ rows }: { rows: { label: string; sub: string; value: string; icon: React.ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (_p, q) => {
    gsap.from(q("[data-fill]"), { scaleX: 0, transformOrigin: "0 50%", duration: 1.4, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  });
  return (
    <div ref={ref} className="space-y-3">
      {rows.map((r, i) => {
        const pct = Math.min(100, parseFloat(r.value) || 0);
        return (
          <div key={r.label + r.sub} className="grid grid-cols-[2.25rem_1fr_auto] items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: C[i % C.length] }}>
              {r.icon}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[0.8125rem]">
                <strong className="font-bold">{r.label}</strong> <span className="text-[var(--text-muted)]">· {r.sub}</span>
              </p>
              <div className="relative mt-1.5 h-4 rounded-full bg-[rgb(29_11_54/0.07)]">
                <div data-fill className="relative h-full rounded-full shadow-[inset_0_-3px_0_rgb(0_0_0/0.12)]" style={{ width: `${pct}%`, background: `repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.18) 0 6px, transparent 6px 12px), linear-gradient(90deg, ${C[i % C.length]}, ${C[(i + 1) % C.length]})` }}>
                  <span className="absolute top-1/2 right-0 h-6 w-6 translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-md" style={{ background: C[(i + 1) % C.length] }} />
                </div>
              </div>
            </div>
            <span data-count className="min-w-[3.5ch] text-right font-display text-[1.2rem] font-extrabold tabular-nums">{r.value}</span>
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------- line chart */
export function GrowthChart({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pts = [8, 14, 12, 22, 19, 31, 28, 42, 39, 55, 61, 78];
  const W = 240;
  const H = 90;
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * W, H - (v / 80) * H] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  useScene(ref, (_p, q) => {
    const path = q("[data-line]")[0] as unknown as SVGPathElement;
    const len = path.getTotalLength();
    gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", delay: 0.4 });
    gsap.from(q("[data-area]"), { opacity: 0, duration: 1.2, delay: 1 });
    gsap.from(q("[data-dot]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)", delay: 2.1 });
  });
  return (
    <div ref={ref} className={className}>
      <svg viewBox={`0 0 ${W} ${H + 14}`} className="h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="gc-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff2e7e" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ff2e7e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gc-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff5a36" />
            <stop offset="0.5" stopColor="#ff2e7e" />
            <stop offset="1" stopColor="#7b2cff" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgb(29 11 54 / 0.08)" strokeDasharray="3 4" />
        ))}
        <path data-area d={`${line} L${W} ${H} L0 ${H} Z`} fill="url(#gc-fill)" />
        <path data-line d={line} fill="none" stroke="url(#gc-line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle data-dot cx={xy.at(-1)![0]} cy={xy.at(-1)![1]} r="5" fill="#7b2cff" stroke="#fff" strokeWidth="2" />
        {["Q1", "Q2", "Q3", "Q4"].map((t, i) => (
          <text key={t} x={(i / 3) * W} y={H + 13} fontSize="8" fill="rgb(29 11 54 / 0.45)" textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"}>
            {t}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------- services hub */
export function ServiceHub({ nodes }: { nodes: { label: string; icon: React.ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (profile, q) => {
    const st = { trigger: ref.current, start: "top 80%" };
    gsap.from(q("[data-spoke]"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.8, ease: "power3.out", stagger: 0.06, scrollTrigger: st });
    gsap.from(q("[data-hnode]"), { scale: 0, duration: 0.6, ease: "back.out(2.2)", stagger: 0.06, delay: 0.3, scrollTrigger: st });
    if (profile === "full") gsap.to(q("[data-orbit]"), { rotate: 360, duration: 60, ease: "none", repeat: -1 });
  });
  const n = nodes.length;
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[22rem]">
      <div data-orbit className="absolute inset-[8%] rounded-full border-2 border-dashed border-white/70" />
      <div className="absolute inset-[30%] rounded-full bg-white/30 backdrop-blur" />
      {nodes.map((nd, i) => {
        const a = Math.round(((i / n) * 360 - 90) * 100) / 100;
        return (
          <span key={nd.label} data-spoke className="absolute top-1/2 left-1/2 h-[2px] w-[40%] origin-left bg-white/80" style={{ transform: `rotate(${a}deg)` }} aria-hidden />
        );
      })}
      <div className="absolute inset-[34%] grid place-items-center rounded-full bg-[var(--color-ink)] text-center text-white shadow-[0_20px_40px_-15px_rgb(29_11_54/0.7)]">
        <span className="px-2 font-display text-[0.8rem] leading-tight font-extrabold sm:text-[0.95rem]">
          Your
          <br />
          growth plan
        </span>
      </div>
      {nodes.map((nd, i) => {
        const a = ((i / n) * 2 * Math.PI) - Math.PI / 2;
        // rounded so server and client render identical style strings (avoids a hydration mismatch)
        const x = Math.round((50 + Math.cos(a) * 41) * 100) / 100;
        const y = Math.round((50 + Math.sin(a) * 41) * 100) / 100;
        return (
          <span key={nd.label} data-hnode className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${x}%`, top: `${y}%` }}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-lg sm:h-11 sm:w-11" style={{ color: C[i % C.length] }}>
              {nd.icon}
            </span>
            <span className="mt-1 rounded-full bg-white/90 px-1.5 text-[0.6rem] leading-tight font-bold whitespace-nowrap sm:text-[0.65rem]">{nd.label}</span>
          </span>
        );
      })}
    </div>
  );
}
