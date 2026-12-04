"use client";
/**
 * Illustrated, animated infographics built from Arobuz's real, published work
 * (website case studies and the "Where brands take flight" deck):
 *  HeroClimb · RoasGauge · FollowerCrowd · SearchPodium · SectorMap · LogoWall · LogoMarquee · Walker
 */
import Link from "next/link";
import { useRef } from "react";
import Image from "@/components/ui/RemoteImage";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArrowUpRight } from "@/components/ui/Icons";
import { IconBolt, IconBuilding, IconCart, IconCheck, IconEye, IconGlobe, IconHeart, IconLayers, IconBulb, IconSearch, IconSpark, IconTarget, IconTrophy, IconUsers } from "@/components/ui/InfoIcons";
import { Bubble, Person } from "./Characters";

const C = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];
type Ico = (p: { size?: number; className?: string }) => React.ReactNode;

/* ============================================================ hero climb */
export function HeroClimb({ views, leads, zuk }: { views: string; leads: string; zuk?: { slug: string; img: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (profile, q) => {
    const tl = gsap.timeline({ delay: 0.5 });
    tl.from(q("[data-cbar]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1, ease: "expo.out", stagger: 0.12 })
      .from(q("[data-cval]"), { y: 14, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.7")
      .from(q("[data-cchar]"), { y: -120, opacity: 0, duration: 0.9, ease: "bounce.out", stagger: 0.18 }, "-=0.4")
      .from(q("[data-ccoin]"), { scale: 0, duration: 0.6, ease: "back.out(2.5)", stagger: 0.08 }, "-=0.5");
    if (profile === "full") {
      gsap.to(q("[data-ccoin]"), { y: (i) => (i % 2 ? -10 : 10), duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.3, delay: 2.5 });
    }
  });
  const bars: [Ico, string, string, number][] = [
    [IconEye, views, "views generated", 36],
    [IconTarget, leads, "leads generated", 52],
    [IconBolt, "6X", "ROAS · Greenverz", 68],
    [IconTrophy, "#1", "on Google · Meena Elements", 86],
  ];
  return (
    <div ref={ref} className="absolute inset-0">
      <p className="absolute top-3 left-3 hidden items-center sm:flex gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[0.75rem] font-bold shadow-lg sm:top-4 sm:left-4 gap-1.5">
        <IconSpark size={14} className="text-[#ff2e7e]" /> Where brands take flight
      </p>
      {zuk && (
        <Link href={`/work/${zuk.slug}`} className="absolute top-3 right-3 z-10 flex items-center gap-2 rounded-2xl bg-white/92 p-1.5 pr-3 shadow-lg sm:top-4 sm:right-4">
          <span className="relative h-10 w-10 overflow-hidden rounded-xl">
            <Image src={zuk.img} alt="" fill sizes="40px" className="object-cover" />
          </span>
          <span className="text-[0.7rem] leading-tight font-bold">
            Zukpack
            <br />
            <span className="text-[#ff5a36]">100 leads in a day</span>
          </span>
          <ArrowUpRight size={14} />
        </Link>
      )}
      {[
        [IconHeart, "left-[8%] top-[22%]", C[1]],
        [IconSearch, "left-[40%] top-[14%]", C[2]],
        [IconCart, "right-[10%] top-[26%]", C[0]],
      ].map(([I, pos, c], k) => {
        const Icon = I as Ico;
        return (
          <span key={k} data-ccoin className={`absolute grid h-10 w-10 place-items-center rounded-full bg-white shadow-[0_10px_20px_-8px_rgb(29_11_54/0.5)] ring-4 ring-white/40 ${pos as string}`} style={{ color: c as string }}>
            <Icon size={18} />
          </span>
        );
      })}
      <div className="absolute inset-x-[4%] bottom-0 grid h-[56%] grid-cols-4 items-end gap-1.5 sm:gap-2.5">
        {bars.map(([I, v, l, h], i) => (
          <div key={l} className="relative" style={{ height: `${h}%` }}>
            <div data-cbar className="absolute inset-0 rounded-t-[16px] bg-white/95 shadow-[0_-10px_30px_-10px_rgb(29_11_54/0.35)]">
              <span className="absolute inset-x-0 top-0 h-1.5 rounded-t-[16px]" style={{ background: C[i] }} />
            </div>
            <div data-cval className="relative flex flex-col items-center px-1 pt-3 text-center">
              <span className="grid h-8 w-8 place-items-center rounded-xl text-white" style={{ background: C[i] }}>
                <I size={16} />
              </span>
              <span className="mt-1.5 font-display text-[clamp(0.85rem,0.6rem+0.9vw,1.25rem)] leading-none font-extrabold">{v}</span>
              <span className="mt-1 text-[0.6rem] leading-tight text-[var(--text-muted)] sm:text-[0.68rem]">{l}</span>
            </div>
            {i === 1 && (
              <div data-cchar className="absolute bottom-[calc(100%-4px)] left-1/2 w-[105%] -translate-x-1/2">
                <Person pose="tablet" who="sam" className="w-full" />
              </div>
            )}
            {i === 3 && (
              <div data-cchar className="absolute bottom-[calc(100%-4px)] left-1/2 w-[105%] -translate-x-1/2">
                <Bubble className="-top-4 -left-16 hidden sm:block" tail="right">
                  We hit #1!
                </Bubble>
                <Person pose="flag" who="maya" className="w-full" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================= ROAS speedometer */
export function RoasGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const max = 8;
  const val = 6;
  useScene(ref, (_p, q) => {
    const st = { trigger: ref.current, start: "top 80%" };
    gsap.fromTo(q("[data-needle]"), { rotate: -90 }, { rotate: -90 + (val / max) * 180, duration: 2.2, ease: "elastic.out(1,0.45)", scrollTrigger: st });
    const arc = q("[data-garc]")[0] as unknown as SVGPathElement;
    const len = arc.getTotalLength();
    gsap.fromTo(arc, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: len * (1 - val / max), duration: 1.8, ease: "power3.out", scrollTrigger: st });
    gsap.from(q("[data-gchip]"), { x: -20, opacity: 0, stagger: 0.1, duration: 0.6, scrollTrigger: st });
  });
  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-[22px] bg-[var(--color-ink)] p-5 text-white sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#ff5a36]">
            <IconBolt size={16} />
          </span>
          Greenverz · paid ads
        </p>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.7rem] font-bold">Arobuz case study</span>
      </div>
      <div className="mt-2 grid items-center gap-4 sm:grid-cols-[1.1fr_1fr]">
        <div className="relative mx-auto w-full max-w-[16rem]">
          <svg viewBox="0 0 200 116" className="w-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="roas-g" x1="0" x2="1">
                <stop offset="0" stopColor="#ffd23f" />
                <stop offset="0.5" stopColor="#ff5a36" />
                <stop offset="1" stopColor="#ff2e7e" />
              </linearGradient>
            </defs>
            <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="16" strokeLinecap="round" />
            <path data-garc d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#roas-g)" strokeWidth="16" strokeLinecap="round" />
            {Array.from({ length: max + 1 }, (_, k) => {
              const a = Math.PI - (k / max) * Math.PI;
              return (
                <g key={k}>
                  <line x1={100 + Math.cos(a) * 62} y1={100 - Math.sin(a) * 62} x2={100 + Math.cos(a) * 54} y2={100 - Math.sin(a) * 54} stroke="rgb(255 255 255 / 0.5)" strokeWidth="2" />
                  <text x={100 + Math.cos(a) * 44} y={104 - Math.sin(a) * 44} fontSize="9" fill="rgb(255 255 255 / 0.6)" textAnchor="middle">
                    {k}x
                  </text>
                </g>
              );
            })}
            <g data-needle style={{ transformOrigin: "100px 100px" }} transform="rotate(0)">
              <path d="M100 96 L100 30 L104 100 Z" fill="#fff" />
            </g>
            <circle cx="100" cy="100" r="9" fill="#fff" />
            <circle cx="100" cy="100" r="4" fill="#ff5a36" />
          </svg>
          <p className="-mt-1 text-center font-display text-[2.6rem] leading-none font-extrabold text-[#ffd23f]">6X</p>
          <p className="text-center text-[0.8125rem] text-white/70">return on ad spend</p>
        </div>
        <ul className="space-y-2 text-[0.8125rem]">
          <li data-gchip className="flex items-center gap-2 rounded-xl bg-white/10 p-2.5">
            <IconCart size={18} className="shrink-0 text-[#ffd23f]" />
            <span>
              <strong className="block font-display text-[1.15rem] leading-none">3,231</strong>website purchases
            </span>
          </li>
          {["Audience research", "Scroll-stopping creatives", "Smart placements", "Always-on optimisation"].map((t) => (
            <li key={t} data-gchip className="flex items-center gap-2">
              <IconCheck size={14} className="shrink-0 text-[#00d08f]" /> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ====================================================== follower crowd */
export function FollowerCrowd() {
  const ref = useRef<HTMLDivElement>(null);
  const n = 60;
  useScene(ref, (_p, q) => {
    const st = { trigger: ref.current, start: "top 80%" };
    gsap.from(q("[data-fan]"), { scale: 0, duration: 0.4, ease: "back.out(3)", stagger: { each: 0.018, from: "start" }, scrollTrigger: st });
    gsap.from(q("[data-tactic]"), { y: 16, opacity: 0, stagger: 0.12, duration: 0.6, scrollTrigger: st });
  });
  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#ff2e7e] text-white">
            <IconUsers size={16} />
          </span>
          Royal Ritz · social media
        </p>
        <span className="rounded-full bg-[var(--color-sand-100)] px-2.5 py-1 text-[0.7rem] font-bold">Arobuz case study</span>
      </div>
      <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-12 gap-1" aria-hidden>
          {Array.from({ length: n }, (_, k) => (
            <span key={k} data-fan className="aspect-square rounded-full" style={{ background: k < 6 ? "rgb(29 11 54 / 0.18)" : C[k % 4] }} />
          ))}
        </div>
        <div className="text-center sm:text-left">
          <p data-count className="font-display text-[2.4rem] leading-none font-extrabold">
            10,000+
          </p>
          <p className="text-[0.8125rem] text-[var(--text-muted)]">Instagram followers for a resort brand</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {[
          [IconBolt, "Boosted the right posts"],
          [IconUsers, "Local influencers"],
          [IconHeart, "Behind-the-scenes stories"],
        ].map(([I, t], k) => {
          const Icon = I as Ico;
          return (
            <li key={t as string} data-tactic className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] font-bold text-white" style={{ background: C[k] }}>
              <Icon size={13} /> {t as string}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ======================================================= search podium */
export function SearchPodium() {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (_p, q) => {
    const st = { trigger: ref.current, start: "top 80%" };
    gsap.from(q("[data-pod]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1, ease: "expo.out", stagger: 0.15, scrollTrigger: st });
    gsap.from(q("[data-podchar]"), { y: -80, opacity: 0, duration: 0.9, ease: "bounce.out", delay: 0.6, scrollTrigger: st });
    gsap.from(q("[data-type]"), { width: 0, duration: 1.2, ease: "steps(18)", scrollTrigger: st });
  });
  return (
    <div ref={ref} className="relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
      <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#7b2cff] text-white">
          <IconSearch size={16} />
        </span>
        Search rankings
      </p>
      <div className="mt-3 flex items-center gap-2 rounded-full border-2 border-[var(--color-ink)] px-3 py-1.5 text-[0.8125rem]">
        <IconSearch size={14} />
        <span data-type className="inline-block overflow-hidden whitespace-nowrap">khakhi powder</span>
        <span className="h-4 w-[2px] animate-pulse bg-[var(--color-ink)]" />
      </div>
      <div className="relative mt-auto grid grid-cols-2 items-end gap-2 pt-28">
        <div className="relative">
          <div data-podchar className="absolute bottom-full left-1/2 w-[70%] -translate-x-1/2">
            <Person pose="cheer" who="leo" className="w-full" />
          </div>
          <div data-pod className="grad-bg flex h-28 flex-col items-center justify-center rounded-t-2xl text-white">
            <span className="font-display text-[2rem] leading-none font-extrabold">#1</span>
            <span className="px-1 text-center text-[0.7rem] font-semibold">“khakhi powder” · Meena Elements</span>
          </div>
        </div>
        <div className="relative">
          <div data-pod className="flex h-20 flex-col items-center justify-center rounded-t-2xl bg-[var(--color-ink)] text-white">
            <span className="font-display text-[1.6rem] leading-none font-extrabold">#2</span>
            <span className="px-1 text-center text-[0.7rem] font-semibold">“rosewood conservation” · Overseas Traders</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================== sector map */
const sectors: { n: string; v: number; I: Ico; col: string; row: string; c: string }[] = [
  { n: "Retail & e-commerce", v: 30, I: IconCart, col: "1 / 4", row: "1 / 3", c: "#ff2e7e" },
  { n: "Export", v: 20, I: IconGlobe, col: "4 / 6", row: "1 / 3", c: "#ff5a36" },
  { n: "Manufacturing", v: 20, I: IconLayers, col: "6 / 10", row: "1 / 2", c: "#7b2cff" },
  { n: "Real estate", v: 10, I: IconBuilding, col: "6 / 8", row: "2 / 3", c: "#ffb800" },
  { n: "Education", v: 10, I: IconBulb, col: "8 / 10", row: "2 / 3", c: "#2f6bff" },
  { n: "Environment", v: 10, I: IconSpark, col: "10 / 12", row: "1 / 3", c: "#00b37e" },
];
export function SectorMap() {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (_p, q) => {
    gsap.from(q("[data-sec]"), { scale: 0.4, opacity: 0, duration: 0.8, ease: "back.out(1.8)", stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 82%" } });
  });
  return (
    <div ref={ref}>
      <div className="hidden h-60 gap-1.5 sm:grid" style={{ gridTemplateColumns: "repeat(11, 1fr)", gridTemplateRows: "1fr 1fr" }}>
        {sectors.map(({ n, v, I, col, row, c }) => (
          <div key={n} data-sec className="relative flex flex-col justify-between overflow-hidden rounded-2xl p-2.5 text-white" style={{ gridColumn: col, gridRow: row, background: c }}>
            <I size={18} />
            <div>
              <p className="font-display text-[1.35rem] leading-none font-extrabold">{v}%</p>
              <p className="text-[0.7rem] leading-tight font-semibold [overflow-wrap:anywhere]">{n}</p>
            </div>
            <span aria-hidden className="absolute -right-4 -bottom-4 h-14 w-14 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
      <ul className="space-y-2 sm:hidden">
        {sectors.map(({ n, v, I, c }) => (
          <li key={n} data-sec className="flex items-center gap-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white" style={{ background: c }}>
              <I size={15} />
            </span>
            <span className="flex-1">
              <span className="flex justify-between text-[0.8125rem] font-bold">
                {n} <span>{v}%</span>
              </span>
              <span className="mt-1 block h-2 rounded-full" style={{ width: `${v * 3}%`, background: c }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ========================================================== logo wall */
export function LogoWall({ logos }: { logos: string[] }) {
  const ref = useRef<HTMLUListElement>(null);
  useScene(ref, (_p, q) => {
    gsap.from(q("li"), { y: 40, scale: 0.6, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0, duration: 0.8, ease: "back.out(1.8)", stagger: { each: 0.025, from: "random" }, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  });
  return (
    <ul ref={ref} className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6 lg:grid-cols-8">
      {logos.map((l) => (
        <li key={l} className="group">
          <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-white shadow-[0_8px_20px_-14px_rgb(29_11_54/0.5)] ring-1 ring-[var(--line)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-2deg]">
            <Image src={l} alt="Client logo" fill sizes="(min-width: 960px) 140px, 30vw" className="scale-[1.35] object-contain transition-transform duration-300 group-hover:scale-[1.5]" />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function LogoMarquee({ logos, speed = 70, reverse = false }: { logos: string[]; speed?: number; reverse?: boolean }) {
  return (
    <div className="wall overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul className={`wall-track gap-2 ${reverse ? "rev" : ""}`} style={{ "--wall-speed": `${speed}s` } as React.CSSProperties}>
        {[...logos, ...logos].map((l, k) => (
          <li key={k} aria-hidden={k >= logos.length} className={`relative h-12 w-24 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-[var(--line)] sm:h-14 sm:w-28 ${k >= logos.length ? "motion-reduce:hidden" : ""}`}>
            <Image src={l} alt={k < logos.length ? "Client logo" : ""} fill sizes="112px" className="scale-[1.35] object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ==================================================== process walker */
export function Walker() {
  const ref = useRef<HTMLDivElement>(null);
  useScene(ref, (profile) => {
    const el = ref.current!;
    const track = el.parentElement!;
    if (profile !== "full") return;
    gsap.fromTo(
      el,
      { x: 0 },
      { x: () => track.clientWidth - el.clientWidth, ease: "none", scrollTrigger: { trigger: track, start: "top 80%", end: "bottom 35%", scrub: 1, invalidateOnRefresh: true } },
    );
  });
  return (
    <div ref={ref} className="absolute bottom-0 left-0 w-20 xl:w-24">
      <Person pose="walk" who="ava" className="w-full" />
    </div>
  );
}
