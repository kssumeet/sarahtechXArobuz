"use client";
/**
 * v15 hero: the 3D growth city IS the hero. Centre stage on a deep "night" world, large cast,
 * modest headline. On desktop the section pins and scrolling plays a 4-chapter story: the
 * camera swings round the city, each bar takes the spotlight with its caption, and the last
 * chapter ends with the flag on top. Touch / narrow screens get the same scene without the pin.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Person } from "../art/Characters";
import { ArtCanvas } from "../art/Art";
import { palettes } from "../art/gl";
import { ArrowRight } from "@/components/ui/Icons";
import { IconEye, IconGlobe, IconHeart, IconSearch, IconStar, IconTarget, IconTrophy, IconTrend } from "@/components/ui/InfoIcons";
import type { HomeData } from "../award/data";

type Pose = "wave" | "cheer" | "flag" | "tablet" | "megaphone";
type Bar = { x: number; y: number; h: number; c: string; v: string; l: string; I: typeof IconEye; who?: Pose; who2?: string };

const W = 90;
const SIZE = 560;

function Billboard({ left, top, w, h, z = "0px", children }: { left: number; top: number; w: number; h: number; z?: string; children: React.ReactNode }) {
  return (
    <div className="absolute" style={{ left, top, width: w, height: h, transformOrigin: "50% 100%", transformStyle: "preserve-3d", transform: `translateZ(${z}) rotateZ(calc(var(--rz) * -1)) rotateX(calc(var(--rx) * -1))` }}>
      {children}
    </div>
  );
}

function Tower({ b, i }: { b: Bar; i: number }) {
  const hv = "calc(var(--h) * 1px)";
  const face = "absolute";
  const charW = 150;
  const bbH = b.who ? 64 + charW * 1.34 : 64;
  return (
    <div data-bar data-h={b.h} className="c3d-bar" style={{ position: "absolute", left: b.x, top: b.y, width: W, height: W, transformStyle: "preserve-3d", ["--h0" as string]: b.h }}>
      <div className="absolute -inset-4 rounded-2xl bg-black/30 blur-lg" />
      <div className={face} style={{ left: 0, top: "100%", width: W, height: hv, transformOrigin: "50% 0", transform: "rotateX(90deg)", background: `linear-gradient(0deg, ${b.c}, color-mix(in oklab, ${b.c} 70%, #1d0b36))` }} />
      <div className={face} style={{ left: 0, top: "calc(var(--h) * -1px)", width: W, height: hv, transformOrigin: "50% 100%", transform: "rotateX(-90deg)", background: `color-mix(in oklab, ${b.c} 55%, #1d0b36)` }} />
      <div className={face} style={{ left: "100%", top: 0, width: hv, height: W, transformOrigin: "0 50%", transform: "rotateY(-90deg)", background: `color-mix(in oklab, ${b.c} 60%, #1d0b36)` }} />
      <div className={face} style={{ left: "calc(var(--h) * -1px)", top: 0, width: hv, height: W, transformOrigin: "100% 50%", transform: "rotateY(90deg)", background: `linear-gradient(90deg, color-mix(in oklab, ${b.c} 80%, white), ${b.c})` }} />
      <div data-top className={`${face} inset-0 grid place-items-center rounded-[6px] text-white`} style={{ transform: `translateZ(${hv})`, background: `repeating-linear-gradient(45deg, color-mix(in oklab, ${b.c} 85%, white) 0 8px, ${b.c} 8px 16px)`, boxShadow: `0 0 40px ${b.c}` }}>
        <b.I size={28} />
      </div>
      <Billboard left={W / 2 - 100} top={W / 2 - bbH} w={200} h={bbH} z={hv}>
        <div className="flex h-full flex-col items-center justify-start">
          <span data-pill={i} className="flex origin-bottom items-center gap-1.5 rounded-full bg-white px-3.5 py-2 whitespace-nowrap shadow-[0_12px_28px_-8px_rgb(0_0_0/0.5)]">
            <span className="font-display text-[1.25rem] leading-none font-extrabold" style={{ color: b.c }}>
              {b.v}
            </span>
            <span className="text-[0.78rem] font-bold text-[#1d0b36]">{b.l}</span>
          </span>
          {b.who && (
            <span data-char className="mt-1 block" style={{ width: charW }}>
              <Person pose={b.who} className="w-full" />
            </span>
          )}
        </div>
      </Billboard>
    </div>
  );
}

function City({ bars }: { bars: Bar[] }) {
  const coins: [number, number, number, typeof IconEye, string][] = [
    [150, 30, 170, IconHeart, "#ff2e7e"],
    [310, 130, 230, IconStar, "#ffb800"],
    [210, 470, 100, IconSearch, "#7b2cff"],
    [490, 250, 140, IconGlobe, "#ff5a36"],
  ];
  return (
    <div data-scene className="c3d-scene relative" style={{ width: SIZE, height: SIZE }}>
      <div className="absolute inset-0 rounded-[48px] bg-white/95 shadow-[0_90px_140px_-30px_rgb(0_0_0/0.7)]" style={{ backgroundImage: "linear-gradient(rgb(29 11 54/0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(29 11 54/0.06) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute inset-0 rounded-[48px]" style={{ transform: "translateZ(-28px)", background: "#ffb800" }} />
      <svg className="absolute inset-0" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
        <path d="M10 90 C 40 110, 60 125, 85 145 S 175 220, 210 245 S 300 320, 335 345 S 420 420, 455 445 S 510 490, 540 540" fill="none" stroke="#1d0b36" strokeOpacity="0.25" strokeWidth="6" strokeDasharray="2 14" strokeLinecap="round" />
      </svg>
      {bars.map((b, i) => (
        <Tower key={b.l} b={b} i={i} />
      ))}
      <Billboard left={20} top={250} w={160} h={214}>
        <span data-char className="block h-full">
          <Person pose="wave" className="h-full" />
        </span>
      </Billboard>
      <Billboard left={270} top={330} w={150} h={204}>
        <span data-char data-cheer className="block h-full">
          <Person pose="cheer" className="h-full" />
        </span>
      </Billboard>
      {coins.map(([x, y, z, I, c], i) => (
        <Billboard key={i} left={x} top={y} w={56} h={56} z={`${z}px`}>
          <span data-coin className="hero3d-spin grid h-14 w-14 place-items-center rounded-full bg-white shadow-[0_12px_24px_-8px_rgb(0_0_0/0.5)] ring-4" style={{ color: c, ["--tw-ring-color" as string]: c, animationDelay: `${i * 0.7}s` }}>
            <I size={26} />
          </span>
        </Billboard>
      ))}
    </div>
  );
}

export function Story3D({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  const bars: Bar[] = [
    { x: 40, y: 100, h: 80, c: "#ffb800", v: d.stats.views, l: "views", I: IconEye, who: "tablet" },
    { x: 165, y: 200, h: 140, c: "#ff5a36", v: d.stats.leads, l: "leads", I: IconTarget },
    { x: 290, y: 300, h: 200, c: "#ff2e7e", v: "100", l: "leads in a day", I: IconTrend },
    { x: 415, y: 400, h: 260, c: "#7b2cff", v: "#1", l: "on Google", I: IconTrophy, who: "flag" },
  ];
  const chapters = [
    { v: d.stats.views, l: "views generated for Arobuz clients", c: "#ffb800" },
    { v: d.stats.leads, l: "leads generated across 100+ brands", c: "#ff5a36" },
    { v: "100", l: "leads in one day for Zukpack", c: "#ff2e7e" },
    { v: "#1", l: "on Google for Meena Elements", c: "#a879ff" },
  ];

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1.25, e.contentRect.width / 780, (e.contentRect.height || 9999) / 920)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useScene(root, (profile, q) => {
    const scene = q("[data-scene]")[0];
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .from(q("[data-fade]"), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 })
      .fromTo(scene, { ["--rz0" as string]: "-90deg", ["--rx0" as string]: "76deg" }, { ["--rz0" as string]: "-38deg", ["--rx0" as string]: "56deg", duration: 1.8 }, 0)
      .from(q("[data-lift]"), { scale: 0.6, opacity: 0, duration: 1.5 }, 0);
    q("[data-bar]").forEach((b, i) => intro.fromTo(b, { ["--h" as string]: 0 }, { ["--h" as string]: Number(b.dataset.h), duration: 1.4, ease: "elastic.out(1,0.55)" }, 0.5 + i * 0.14));
    intro
      .from(q("[data-pill]"), { scale: 0, duration: 0.6, ease: "back.out(2.4)", stagger: 0.1 }, 1.1)
      .from(q("[data-char]"), { y: 80, opacity: 0, duration: 0.9, ease: "back.out(1.8)", stagger: 0.12 }, 1.2)
      .from(q("[data-coin]"), { scale: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.08 }, 1.4);

    const pills = q("[data-pill]");
    const caps = q("[data-cap]");
    const dots = q("[data-dot]");
    const spot = (k: number, tl: gsap.core.Timeline, at: number) => {
      pills.forEach((p, i) => tl.to(p, { scale: i === k ? 1.25 : 0.92, opacity: i === k ? 1 : 0.55, duration: 0.5 }, at));
      caps.forEach((c, i) => tl.to(c, { opacity: i === k ? 1 : 0, y: i === k ? 0 : i < k ? -30 : 30, duration: 0.5 }, at));
      dots.forEach((dt, i) => tl.to(dt, { scaleY: i === k ? 2.4 : 1, backgroundColor: i === k ? "#ffd23f" : "rgba(255,255,255,0.35)", duration: 0.5 }, at));
    };
    gsap.set(caps.slice(1), { opacity: 0, y: 30 });

    if (profile === "full") {
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: root.current, start: "top top", end: "+=2600", pin: true, scrub: 1, anticipatePin: 1 } });
      spot(0, tl, 0);
      const cam: [number, number, number][] = [
        [0, 0, 1],
        [16, -4, 1.04],
        [32, -7, 1.08],
        [50, -10, 1.12],
      ];
      cam.forEach(([sz, sx, s], k) => {
        if (!k) return;
        tl.to(scene, { ["--sz" as string]: `${sz}deg`, ["--sx" as string]: `${sx}deg`, duration: 1 }, k * 1.2 - 0.6);
        tl.to(q("[data-zoom]"), { scale: s, duration: 1 }, k * 1.2 - 0.6);
        spot(k, tl, k * 1.2 - 0.2);
      });
      tl.to(q("[data-coin]"), { scale: 1.5, duration: 0.5, ease: "back.out(2)" }, 3.6).to(q("[data-cheer]"), { y: -40, duration: 0.25, yoyo: true, repeat: 3, ease: "power2.out" }, 3.6).to({}, { duration: 0.6 });

      let raf = 0;
      const move = (e: PointerEvent) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => gsap.to(scene, { ["--cz" as string]: `${(e.clientX / innerWidth - 0.5) * 22}deg`, ["--cx" as string]: `${-(e.clientY / innerHeight - 0.5) * 10}deg`, duration: 0.9, ease: "power3.out", overwrite: "auto" }));
      };
      root.current?.addEventListener("pointermove", move);
      return () => root.current?.removeEventListener("pointermove", move);
    }
    // lite: cycle the spotlight on a timer instead of the pin
    let k = 0;
    const timer = setInterval(() => {
      k = (k + 1) % 4;
      const tl = gsap.timeline();
      spot(k, tl, 0);
    }, 2600);
    return () => clearInterval(timer);
  });

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" data-theme="ink" data-guide="hide" className="relative h-[100svh] min-h-[640px] overflow-clip text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <ArtCanvas palette={palettes.grape} seed={3.3} zoom={0.9} />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_55%,transparent,rgb(20_7_38/0.75))]" />
      </div>

      {/* the stage: city centred and big */}
      <div ref={stage} className="absolute inset-x-0 top-[34%] bottom-0 md:top-0 md:left-[30%]">
        <div className="absolute inset-0 grid place-items-center">
          <div style={{ transform: `translateY(${150 * scale}px) scale(${scale})` }}>
            <div data-zoom style={{ perspective: "1700px" }}>
              <div data-lift style={{ transformStyle: "preserve-3d" }}>
                <City bars={bars} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* copy: small, top-left */}
      <div className="relative z-10 mx-auto w-[calc(100%-1.5rem)] max-w-[1440px] pt-24 sm:w-[calc(100%-3rem)] md:pt-32">
        <div className="max-w-[440px]">
          <p data-fade className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[0.75rem] font-bold ring-1 ring-white/25 backdrop-blur-md">
            <IconGlobe size={14} className="text-[#ffd23f]" /> Sarahtech × Arobuz
          </p>
          <h1 id="hero-title" data-fade className="mt-4 font-display text-[clamp(1.9rem,1.2rem+2.2vw,3.3rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
            The team behind <span className="text-[#ffd23f]">100+ brands</span>, now in the USA.
          </h1>
          <p data-fade className="mt-3 max-w-[38ch] text-[0.98rem] leading-relaxed text-white/75">
            Growth marketing for US brands, delivered by Arobuz’s proven team.
          </p>
          <div data-fade className="mt-5 flex flex-wrap gap-2.5">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#ffd23f] px-5 py-3 text-[0.95rem] font-bold text-[#1d0b36] shadow-[0_14px_30px_-12px_#ffd23f]">
              Book a strategy call <ArrowRight size={16} />
            </Link>
            <Link href="/work" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-[0.95rem] font-bold ring-1 ring-white/30 backdrop-blur-md">
              See the work
            </Link>
          </div>
        </div>
      </div>

      {/* chapter caption + progress */}
      <div className="absolute right-0 bottom-6 left-0 z-10 mx-auto flex w-[calc(100%-1.5rem)] max-w-[1440px] items-end justify-between gap-4 sm:w-[calc(100%-3rem)] md:bottom-10">
        <div className="relative h-[92px] w-[min(100%,340px)]">
          {chapters.map((c, i) => (
            <div key={c.l} data-cap style={{ opacity: i ? 0 : 1 }} className="absolute inset-0 rounded-[22px] bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur-xl">
              <p className="font-display text-[2.1rem] leading-none font-extrabold" style={{ color: c.c }}>
                {c.v}
              </p>
              <p className="mt-1.5 text-[0.85rem] font-semibold text-white/85">{c.l}</p>
            </div>
          ))}
        </div>
        <div aria-hidden className="flex items-center gap-2 pb-2">
          {chapters.map((c) => (
            <span key={c.l} data-dot className="block h-2.5 w-2.5 origin-bottom rounded-full bg-white/35" />
          ))}
        </div>
      </div>
      <p className="sr-only">
        Arobuz results: {d.stats.views} views, {d.stats.leads} leads, 100 leads in a day for Zukpack, number one on Google for Meena Elements.
      </p>
    </section>
  );
}
