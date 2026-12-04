"use client";
/**
 * v14 hero: full-bleed, no box. Giant kinetic headline + a real 3D "growth city" built from
 * CSS 3D (extruded bars on a tilted platform) floating over the live WebGL artwork. The scene
 * tilts with the cursor, the bars grow in on load, and the 3D cast stands on the bars as
 * billboards that always turn to face you.
 */
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { runSeoCheck } from "@/app/tools/actions";
import type { SeoResult } from "@/lib/tools/seo";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Person } from "../art/Characters";
import { QuickAudit } from "../art/QuickAudit";
import { TrustStrip } from "../art/TrustStrip";
import { IconCode, IconEye, IconGauge, IconGlobe, IconHeart, IconSearch, IconStar, IconTarget, IconTrophy, IconTrend } from "@/components/ui/InfoIcons";
import { ArrowRight } from "@/components/ui/Icons";
import type { HomeData } from "../award/data";

type Pose = "wave" | "cheer" | "flag" | "tablet" | "megaphone";
type Bar = { x: number; y: number; h: number; c: string; v: string; l: string; I: typeof IconEye; who?: Pose };

const W = 86; // bar footprint (px, platform units)
const SIZE = 540; // platform size

function Billboard({ left, top, w, h, z = "0px", children, className = "" }: { left: number; top: number; w: number; h: number; z?: string; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        left,
        top,
        width: w,
        height: h,
        transformOrigin: "50% 100%",
        transformStyle: "preserve-3d",
        transform: `translateZ(${z}) rotateZ(calc(var(--rz) * -1)) rotateX(calc(var(--rx) * -1))`,
      }}
    >
      {children}
    </div>
  );
}

function Tower({ b, i }: { b: Bar; i: number }) {
  const hv = "calc(var(--h) * 1px)";
  const face = "absolute [backface-visibility:visible]";
  return (
    <div data-bar data-h={b.h} className="c3d-bar" style={{ position: "absolute", left: b.x, top: b.y, width: W, height: W, transformStyle: "preserve-3d", ["--h0" as string]: b.h }}>
      {/* ground shadow */}
      <div className="absolute -inset-3 rounded-2xl bg-[#1d0b36]/20 blur-md" />
      {/* side faces (shaded) */}
      <div className={face} style={{ left: 0, top: "100%", width: W, height: hv, transformOrigin: "50% 0", transform: "rotateX(90deg)", background: `linear-gradient(0deg, ${b.c}, color-mix(in oklab, ${b.c} 70%, #1d0b36))` }} />
      <div className={face} style={{ left: 0, top: `calc(var(--h) * -1px)`, width: W, height: hv, transformOrigin: "50% 100%", transform: "rotateX(-90deg)", background: `color-mix(in oklab, ${b.c} 55%, #1d0b36)` }} />
      <div className={face} style={{ left: "100%", top: 0, width: hv, height: W, transformOrigin: "0 50%", transform: "rotateY(-90deg)", background: `color-mix(in oklab, ${b.c} 60%, #1d0b36)` }} />
      <div className={face} style={{ left: `calc(var(--h) * -1px)`, top: 0, width: hv, height: W, transformOrigin: "100% 50%", transform: "rotateY(90deg)", background: `linear-gradient(90deg, color-mix(in oklab, ${b.c} 80%, white), ${b.c})` }} />
      {/* top face with stripes */}
      <div
        className={`${face} inset-0 grid place-items-center rounded-[6px] text-white`}
        style={{ transform: `translateZ(${hv})`, background: `repeating-linear-gradient(45deg, color-mix(in oklab, ${b.c} 85%, white) 0 8px, ${b.c} 8px 16px)` }}
      >
        <b.I size={26} />
      </div>
      {/* metric label floating above the bar */}
      <Billboard left={W / 2 - 80} top={W / 2 - (b.who ? 196 : 64)} w={160} h={b.who ? 196 : 64} z={hv}>
        <div className="flex h-full flex-col items-center justify-start">
          <span data-pill className="hero3d-bob flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 whitespace-nowrap shadow-[0_10px_24px_-8px_rgb(29_11_54/0.45)]" style={{ animationDelay: `${i * 0.4}s` }}>
            <span className="font-display text-[1.05rem] leading-none font-extrabold" style={{ color: b.c }}>
              {b.v}
            </span>
            <span className="text-[0.72rem] font-bold text-[#1d0b36]">{b.l}</span>
          </span>
          {b.who && (
            <span data-char className="mt-1 block w-[96px]">
              <Person pose={b.who} className="w-full" />
            </span>
          )}
        </div>
      </Billboard>
    </div>
  );
}

const SLOTS = [
  { x: 40, y: 100, who: "tablet" as Pose },
  { x: 160, y: 194 },
  { x: 280, y: 288 },
  { x: 400, y: 382, who: "flag" as Pose },
];
const proofBars = (d: HomeData): Bar[] => [
  { ...SLOTS[0], h: 70, c: "#ffb800", v: d.stats.views, l: "views", I: IconEye },
  { ...SLOTS[1], h: 128, c: "#ff5a36", v: d.stats.leads, l: "leads", I: IconTarget },
  { ...SLOTS[2], h: 186, c: "#ff2e7e", v: "100", l: "leads in a day", I: IconTrend },
  { ...SLOTS[3], h: 240, c: "#7b2cff", v: "#1", l: "on Google", I: IconTrophy },
];
const tone = (n: number) => (n >= 80 ? "#00b37e" : n >= 50 ? "#ffb800" : "#ff2e7e");
/** The visitor's own scores, as bars: 0–100 maps to 24–240 px. */
function scoreBars(r: Extract<SeoResult, { ok: true }>): Bar[] {
  const vals: [number | undefined, string, typeof IconEye][] = [
    [r.psi?.performance, "mobile speed", IconGauge],
    [r.onPage, "on-page SEO", IconCode],
    [r.psi?.seo, "Google SEO", IconSearch],
    [r.score, "overall", IconTrophy],
  ];
  return vals.map(([v, l, I], i) => ({ ...SLOTS[i], h: v == null ? 24 : Math.max(24, Math.round(v * 2.4)), c: v == null ? "#b9a9cf" : tone(v), v: v == null ? "–" : String(v), l, I }));
}

function City({ bars }: { bars: Bar[] }) {
  const coins: [number, number, number, typeof IconEye, string][] = [
    [150, 40, 150, IconHeart, "#ff2e7e"],
    [300, 140, 200, IconStar, "#ffb800"],
    [200, 440, 90, IconSearch, "#7b2cff"],
    [470, 260, 120, IconGlobe, "#ff5a36"],
  ];
  return (
    <div
      data-scene
      className="c3d-scene relative"
      style={{ width: SIZE, height: SIZE }}
    >
      {/* platform slab */}
      <div className="absolute inset-0 rounded-[44px] bg-white/90 shadow-[0_80px_120px_-30px_rgb(29_11_54/0.65)]" style={{ backgroundImage: "linear-gradient(rgb(29 11 54/0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(29 11 54/0.06) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
      <div className="absolute inset-0 rounded-[44px]" style={{ transform: "translateZ(-26px)", background: "#3a1466" }} />
      {/* the road linking the bars */}
      <svg className="absolute inset-0" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
        <path data-road d="M10 90 C 40 110, 60 125, 83 143 S 170 215, 203 237 S 290 310, 323 331 S 410 405, 443 425 S 500 480, 520 520" fill="none" stroke="#1d0b36" strokeOpacity="0.25" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
      </svg>
      {bars.map((b, i) => (
        <Tower key={i} b={b} i={i} />
      ))}
      {/* ground characters */}
      <Billboard left={40} top={290} w={110} h={150}>
        <span data-char className="block h-full">
          <Person pose="wave" className="h-full" />
        </span>
      </Billboard>
      <Billboard left={278} top={374} w={104} h={146}>
        <span data-char className="block h-full">
          <Person pose="cheer" className="h-full" />
        </span>
      </Billboard>
      {/* floating icon coins */}
      {coins.map(([x, y, z, I, c], i) => (
        <Billboard key={i} left={x} top={y} w={52} h={52} z={`${z}px`}>
          <span data-coin className="hero3d-spin grid h-[52px] w-[52px] place-items-center rounded-full bg-white shadow-[0_12px_24px_-8px_rgb(29_11_54/0.5)] ring-4" style={{ color: c, ["--tw-ring-color" as string]: c, animationDelay: `${i * 0.7}s` }}>
            <I size={24} />
          </span>
        </Billboard>
      ))}
    </div>
  );
}

export function Hero3D({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  const fit = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.62);
  const [scan, setScan] = useState<{ site: string; res: SeoResult | null } | null>(null);
  const [busy, start] = useTransition();
  const done = scan?.res?.ok ? scan.res : null;
  const bars = done ? scoreBars(done) : proofBars(d);
  const runScan = (site: string) => {
    setScan({ site, res: null });
    start(async () => {
      const res = await runSeoCheck(site);
      if (res.ok) sessionStorage.setItem("sarahtech-seo-result", JSON.stringify(res));
      setScan({ site, res });
    });
  };

  // Bars: pulse while scanning, then rise to the visitor's real scores (or back to the proof bars).
  useEffect(() => {
    const els = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-bar]") ?? []);
    if (!scan) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (busy) {
      if (reduce) return;
      const tws = els.map((el, i) => gsap.to(el, { ["--h" as string]: 60 + ((i * 53) % 150), duration: 0.55, ease: "sine.inOut", repeat: -1, yoyo: true, delay: i * 0.12 }));
      return () => tws.forEach((t) => t.kill());
    }
    els.forEach((el, i) => gsap.to(el, { ["--h" as string]: bars[i]?.h ?? 0, duration: reduce ? 0 : 1.2, ease: "elastic.out(1,0.6)", delay: reduce ? 0 : i * 0.1 }));
  }, [busy, scan]); // eslint-disable-line react-hooks/exhaustive-deps

  // fit the fixed-size 3D scene to its column
  useEffect(() => {
    const el = fit.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(0.78, e.contentRect.width / 760)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useScene(root, (profile, q) => {
    const scene = q("[data-scene]")[0];
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(q("[data-line] > span"), { yPercent: 110, rotate: 4, duration: 1.1, stagger: 0.09 })
      .from(q("[data-fade]"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.7")
      .fromTo(scene, { ["--rz0" as string]: "-80deg", ["--rx0" as string]: "74deg" }, { ["--rz0" as string]: "-38deg", ["--rx0" as string]: "56deg", duration: 1.6 }, 0.1)
      // Transform-only (no fade from 0): the city and cast are the page's largest paint (LCP), so they
      // must stay visible from the first frame or the browser waits for this animation to count it.
      .from(q("[data-lift]"), { scale: 0.82, duration: 1.4 }, 0.1);
    q("[data-bar]").forEach((b, i) => {
      const h = Number(b.dataset.h);
      tl.fromTo(b, { ["--h" as string]: 0 }, { ["--h" as string]: h, duration: 1.3, ease: "elastic.out(1,0.6)" }, 0.5 + i * 0.12);
    });
    tl.from(q("[data-pill]"), { scale: 0, opacity: 0, duration: 0.6, ease: "back.out(2.4)", stagger: 0.1 }, 1.1)
      .from(q("[data-char]"), { y: 40, duration: 0.8, ease: "back.out(1.8)", stagger: 0.12 }, 0.6)
      .from(q("[data-coin]"), { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.08 }, 1.4);

    // scroll: the city spins away and lifts as you leave the hero
    gsap.to(q("[data-lift]"), { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 } });
    gsap.fromTo(scene, { ["--sz" as string]: "0deg", ["--sx" as string]: "0deg" }, { ["--sz" as string]: "30deg", ["--sx" as string]: "-8deg", ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 } });
    gsap.fromTo(q("[data-glow]"), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out", delay: 0.2 });

    if (profile !== "full") return;
    // cursor: tilt the whole city towards the pointer
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        gsap.to(scene, { ["--cz" as string]: `${nx * 26}deg`, ["--cx" as string]: `${-ny * 12}deg`, duration: 0.9, ease: "power3.out", overwrite: "auto" });
      });
    };
    root.current?.addEventListener("pointermove", move);
    return () => root.current?.removeEventListener("pointermove", move);
  });

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" data-theme="paper" data-guide="wave|Hi! Move your mouse over the city." className="relative overflow-x-clip pt-20 pb-2 sm:pt-24 lg:pb-0">
      <div className="site site-pad grid items-center gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0">
        <div className="relative z-10 min-w-0">
          <p data-fade className="inline-flex items-center gap-2 rounded-full bg-[#1d0b36] px-3.5 py-1.5 text-[0.75rem] font-bold text-white sm:text-[0.8125rem]">
            <IconGlobe size={15} className="text-[#ffd23f]" /> Sarahtech × Arobuz · growth marketing for US brands
          </p>
          <h1 id="hero-title" className="mt-5 font-display text-[clamp(2.2rem,1.3rem+2.4vw,3.8rem)] leading-[0.98] font-extrabold tracking-[-0.05em] text-[#1d0b36]">
            <span data-line className="block overflow-clip pb-[0.06em]">
              <span className="block">
                The team behind <span className="text-white [text-shadow:0_6px_30px_rgb(29_11_54/0.3)]">100+&nbsp;brands</span>
              </span>
            </span>
            <span data-line className="block overflow-clip pb-[0.08em]">
              <span className="block">is now in the USA.</span>
            </span>
          </h1>
          <p data-fade className="mt-4 max-w-[42ch] text-[1rem] leading-relaxed font-medium text-[#1d0b36]/80 sm:text-[1.0625rem]">
            Arobuz’s proven growth team, now working for American brands through Sarahtech.
          </p>
          <div data-fade className="mt-6 max-w-[500px]">
            <QuickAudit onScan={runScan} busy={busy} />
          </div>
          <div aria-live="polite">
            {scan && busy && (
              <p className="mt-3 flex max-w-[500px] items-center gap-2.5 rounded-2xl bg-white/85 px-4 py-3 text-[0.9rem] font-semibold text-[#1d0b36] backdrop-blur">
                <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#7b2cff]" />
                Scanning {scan.site}: page, SEO tags and Google’s mobile test. About 30 seconds.
              </p>
            )}
            {scan?.res && !scan.res.ok && !busy && <p className="mt-3 max-w-[500px] rounded-2xl bg-white/90 px-4 py-3 text-[0.9rem] font-semibold text-[#b0003f]">{scan.res.error}</p>}
            {done && !busy && (
              <div className="mt-3 max-w-[500px] rounded-[20px] bg-white p-4 shadow-[0_20px_40px_-24px_rgb(29_11_54/0.6)] ring-1 ring-[var(--line)]">
                <p className="flex flex-wrap items-baseline gap-x-2 text-[0.95rem] font-bold text-[#1d0b36]">
                  <span className="font-display text-[1.6rem] leading-none font-extrabold" style={{ color: tone(done.score) }}>
                    {done.score}/100
                  </span>
                  <span className="min-w-0 truncate">{done.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                </p>
                {(() => {
                  const top = done.checks.filter((c) => !c.pass && c.weight > 0).sort((a, b) => b.weight - a.weight)[0];
                  return <p className="mt-1.5 text-[0.88rem] text-[var(--text-muted)]">{top ? <>Top fix: <b className="text-[#1d0b36]">{top.label}</b>. {top.fix}</> : "No urgent issues found. Nice work."}</p>;
                })()}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/tools/seo-checker" className="btn btn-primary !min-h-[40px] !px-4 text-[0.88rem]">
                    See the full report <ArrowRight size={15} />
                  </Link>
                  <Link href="/contact" className="btn btn-secondary !min-h-[40px] !px-4 text-[0.88rem]">
                    Get help fixing it
                  </Link>
                </div>
                {!done.psi && <p className="mt-2 text-[0.75rem] text-[var(--text-muted)]">Google’s speed test didn’t respond this time, so speed isn’t scored.</p>}
              </div>
            )}
          </div>
          <div data-fade className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.875rem] font-semibold text-[#1d0b36]">
            <span>Free 60-min strategy call, no obligation</span>
            <Link href="/work" className="underline decoration-2 underline-offset-4 hover:text-white">
              See 16 case studies →
            </Link>
          </div>
          <TrustStrip className="mt-3" />
        </div>

        <div ref={fit} className="relative flex min-w-0 items-center justify-center" style={{ height: 640 * scale }} aria-label={done ? `Your website scores as 3D bars: ${bars.map((b) => `${b.l} ${b.v}`).join(", ")}` : "A 3D city of growth bars: views, leads, 100 leads in a day, and number one on Google"}>
          {/* stage light: a soft glow pool + rings so the city sits in a lit space, not on flat pink */}
          <div aria-hidden data-glow className="pointer-events-none absolute inset-[-8%] -z-10">
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.75),rgb(255_210_63/0.35)_38%,transparent_68%)] blur-2xl" />
            <div className="absolute inset-[18%] rounded-full ring-1 ring-white/50" />
            <div className="absolute inset-[6%] rounded-full ring-1 ring-white/25" />
            <div className="absolute top-[58%] left-1/2 h-[22%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[#1d0b36]/30 blur-3xl" />
          </div>
          <div style={{ perspective: "1600px", transform: `translateY(${110 * scale}px) scale(${scale})`, transformOrigin: "50% 50%" }} className="shrink-0">
            <div data-lift style={{ transformStyle: "preserve-3d" }}>
              <City bars={bars} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
