"use client";
/**
 * v14 signature scroll moments:
 *  - Statement: full-bleed band of giant type that slides against your scroll
 *  - Reel: pinned horizontal case-study reel (native swipe on touch)
 *  - Climb: pinned process scene, the character walks up the growth path as you scroll
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Bubble, Person } from "../art/Characters";
import { LogoMarquee } from "../art/Scenes";
import { ArrowRight } from "@/components/ui/Icons";
import { IconCalendar, IconClipboard, IconCompass, IconFlag, IconRocket } from "@/components/ui/InfoIcons";
import type { HomeData } from "../award/data";

const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];
const giant = "font-display font-extrabold leading-[0.9] tracking-[-0.05em]";

/* ------------------------------------------------------------ STATEMENT */
export function Statement({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  useScene(root, (_p, q) => {
    const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 };
    gsap.fromTo(q("[data-row='a']"), { xPercent: 0 }, { xPercent: -28, ease: "none", scrollTrigger: st });
    gsap.fromTo(q("[data-row='b']"), { xPercent: -28 }, { xPercent: 0, ease: "none", scrollTrigger: st });
    gsap.from(q("[data-shout]"), { y: 120, rotate: -12, opacity: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  });
  const a = [`${"100+"} brands`, `${d.stats.views} views`, `${d.stats.leads} leads`, `${d.stats.stories} case studies`];
  const b = ["SEO", "Paid ads", "Social", "Content", "Websites", "Influencers", "Email", "CRO"];
  return (
    <section ref={root} aria-label="Arobuz's track record in numbers" data-theme="ink" data-guide="megaphone|That’s a lot of growth!" className="relative mt-10 overflow-clip py-20 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#1d0b36] [clip-path:polygon(0_5%,100%_0,100%_95%,0_100%)]" />
      <div aria-hidden className="space-y-2">
        <p data-row="a" className={`${giant} text-[clamp(3.2rem,1.5rem+8vw,11rem)] whitespace-nowrap text-white`}>
          {[...a, ...a].map((t, i) => (
            <span key={i}>
              <span className={i % 2 ? "grad-text" : ""}>{t}</span>
              <span className="mx-[0.25em] text-[#ffd23f]">✦</span>
            </span>
          ))}
        </p>
        <p data-row="b" className={`${giant} text-[clamp(3.2rem,1.5rem+8vw,11rem)] whitespace-nowrap text-transparent [-webkit-text-stroke:2px_rgb(255_255_255/0.7)]`}>
          {[...b, ...b].map((t, i) => (
            <span key={i}>
              {t}
              <span className="mx-[0.25em] [-webkit-text-stroke:0] text-[#ff2e7e]">✦</span>
            </span>
          ))}
        </p>
      </div>
      <h2 className="sr-only">
        100+ brands, {d.stats.views} views and {d.stats.leads} leads, across SEO, paid ads, social, content and websites
      </h2>
      <div className="relative mx-auto mt-10 flex w-[calc(100%-1.5rem)] max-w-[1500px] items-end gap-4 sm:w-[calc(100%-3rem)]">
        <div data-shout className="relative hidden w-36 shrink-0 md:block">
          <Bubble className="-top-10 left-16">Look at that!</Bubble>
          <Person pose="megaphone" className="w-full" />
        </div>
        <div className="min-w-0 flex-1 rounded-full bg-white/95 py-3 pr-2 pl-5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)]">
          <div className="flex items-center gap-4">
            <p className="shrink-0 text-[0.75rem] leading-tight font-bold text-[#1d0b36] uppercase">
              Brands grown
              <br />
              by Arobuz
            </p>
            <div className="min-w-0 flex-1">
              <LogoMarquee logos={d.logos} speed={60} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- REEL */
export function Reel({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  const items = d.work.slice(0, 8);
  useScene(root, (profile, q) => {
    if (profile !== "full") return;
    const track = q("[data-track]")[0];
    const vp = q("[data-viewport]")[0];
    gsap.set(vp, { overflowX: "visible" });
    const dist = () => track.scrollWidth - innerWidth + 48;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    gsap.to(q("[data-progress]"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
    q("[data-card]").forEach((card) => {
      const img = card.querySelector("[data-img]");
      gsap.fromTo(img, { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      gsap.from(card.querySelector("[data-name]"), { yPercent: 100, opacity: 0, ease: "power3.out", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 70%", toggleActions: "play none none reverse" } });
    });
    return () => gsap.set(vp, { clearProps: "overflowX" });
  });

  return (
    <section ref={root} id="work" aria-labelledby="reel-title" data-theme="ink" data-guide="cheer|Real brands, real results!" className="relative overflow-clip">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#140726]" />
      <div className="flex min-h-[100svh] flex-col justify-center py-16">
        <div data-viewport className="overflow-x-auto [scrollbar-width:none] snap-x snap-mandatory">
          <ol data-track className="flex w-max items-stretch gap-5 px-3 sm:gap-6 sm:px-6 lg:px-12">
            <li className="flex w-[min(86vw,420px)] shrink-0 snap-start flex-col justify-center pr-6 text-white">
              <p className="flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.1em] text-[#ffd23f] uppercase">
                <IconFlag size={15} /> Case studies · by Arobuz
              </p>
              <h2 id="reel-title" className={`${giant} mt-4 text-[clamp(2rem,1.3rem+2.2vw,3.4rem)]`}>
                Proof, <span className="grad-text">not promises.</span>
              </h2>
              <p className="mt-5 max-w-[40ch] text-[1.05rem] leading-relaxed text-white/75">
                Real Arobuz projects, real published results.
              </p>
              <p className="mt-8 flex items-center gap-3 text-[0.9rem] font-bold">
                <span className="grid h-12 w-12 animate-[hero3d-nudge_1.6s_ease-in-out_infinite] place-items-center rounded-full bg-white text-[#1d0b36]">
                  <ArrowRight size={20} />
                </span>
                {items.length} stories, {d.stats.stories} in total
              </p>
            </li>
            {items.map((w, i) => (
              <li key={w.slug} data-card className="relative h-[min(68svh,560px)] w-[min(86vw,760px)] shrink-0 snap-start overflow-hidden rounded-[28px] sm:rounded-[36px]">
                <Link href={`/work/${w.slug}`} className="group absolute inset-0 block text-white">
                  <span data-img className="absolute inset-0 block">
                    <Image src={w.img} alt={w.alt} fill sizes="(min-width: 960px) 860px, 86vw" className="object-cover" />
                  </span>
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_7_38/0.1)_30%,rgb(20_7_38/0.92))]" />
                  <span className="absolute top-5 left-5 flex items-center gap-2 sm:top-7 sm:left-7">
                    <span className="rounded-full bg-white px-3 py-1 font-display text-[0.85rem] font-extrabold text-[#1d0b36]">{String(i + 1).padStart(2, "0")}</span>
                    {w.services.slice(0, 3).map((s) => (
                      <span key={s} className="hidden rounded-full bg-white/20 px-3 py-1 text-[0.75rem] font-bold backdrop-blur-md sm:inline">
                        {s}
                      </span>
                    ))}
                  </span>
                  <span className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8">
                    {w.results.length > 0 && (
                      <span className="mb-3 flex flex-wrap gap-2">
                        {w.results.slice(0, 2).map((r, k) => (
                          <span key={r.label} className="rounded-2xl px-3.5 py-2" style={{ background: tone[(i + k) % tone.length] }}>
                            <span className="block font-display text-[clamp(1.3rem,1rem+1vw,2rem)] leading-none font-extrabold">{r.value}</span>
                            <span className="text-[0.75rem] font-bold">{r.label}</span>
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="block overflow-clip">
                      <span data-name className={`${giant} block text-[clamp(1.8rem,1.2rem+2vw,3.2rem)]`}>
                        {w.client}
                      </span>
                    </span>
                    <span className="mt-2 inline-flex items-center gap-2 text-[0.9rem] font-bold text-[#ffd23f] group-hover:underline">
                      Read the case study <ArrowRight size={16} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="relative flex h-[min(68svh,560px)] w-[min(86vw,520px)] shrink-0 snap-start flex-col items-center justify-center overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#ff5a36,#ff2e7e_50%,#7b2cff)] p-8 text-center text-white">
              <div className="relative w-52">
                <Bubble className="-top-8 -left-10">Your turn?</Bubble>
                <Person pose="cheer" className="w-full" />
              </div>
              <p className={`${giant} mt-4 text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)]`}>Your brand is next.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-[#1d0b36]">
                  Book a strategy call <ArrowRight size={16} />
                </Link>
                <Link href="/work" className="inline-flex items-center gap-2 rounded-full border-2 border-white px-5 py-3 font-bold">
                  All {d.stats.stories} case studies
                </Link>
              </div>
            </li>
          </ol>
        </div>
        <div aria-hidden className="mx-auto mt-8 h-1.5 w-[min(60vw,520px)] overflow-hidden rounded-full bg-white/15">
          <span data-progress className="block h-full origin-left scale-x-0 rounded-full bg-[linear-gradient(90deg,#ffd23f,#ff2e7e,#7b2cff)]" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- CLIMB */
const steps = [
  { t: "Strategy call", d: "60 minutes on your goals, numbers and what’s working today.", g: ["Goals agreed", "Quick wins"], I: IconCalendar },
  { t: "Audit", d: "Website, ads, search, social and content, channel by channel.", g: ["Gap report", "Competitor view"], I: IconClipboard },
  { t: "Roadmap", d: "A 90-day plan with budgets, targets and creative direction.", g: ["Channel plan", "Targets set"], I: IconCompass },
  { t: "Launch & grow", d: "We ship, test and report openly on leads, sales and reach.", g: ["Live campaigns", "Regular reports"], I: IconRocket },
];
const PATH = "M40 400 C 120 400, 150 340, 190 318 S 270 282, 300 250 S 380 200, 410 168 S 500 96, 560 50";
const FLAGS: [number, number][] = [
  [40, 400],
  [190, 318],
  [300, 250],
  [560, 50],
];

export function Climb() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (profile, q) => {
    const walker = q("[data-walker]")[0];
    const draw = q("[data-draw]")[0] as unknown as SVGPathElement;
    const len = draw.getTotalLength();
    gsap.set(draw, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(q("[data-pose='walk']"), { opacity: 1 });
    gsap.set(q("[data-pose='flag']"), { opacity: 0 });
    const pin = profile === "full";
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pin
        ? { trigger: root.current, start: "top top", end: "+=2400", pin: true, scrub: 0.8, anticipatePin: 1 }
        : { trigger: q("[data-stage]")[0], start: "top 80%", end: "bottom 30%", scrub: 0.8 },
    });
    // walk the character along the path (path units -> % of the stage, feet on the line)
    const pos = { p: 0 };
    const place = () => {
      const pt = draw.getPointAtLength(pos.p * len);
      walker.style.left = `${(pt.x / 600) * 100}%`;
      walker.style.top = `${(pt.y / 440) * 100}%`;
    };
    place();
    tl.to(draw, { strokeDashoffset: 0, duration: 4 }, 0).to(pos, { p: 1, duration: 4, onUpdate: place }, 0);
    q("[data-flag]").forEach((f, i) => tl.fromTo(f, { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.3, ease: "back.out(2)" }, [0, 1.25, 2.1, 3.85][i]));
    // step texts: each takes its turn in the spotlight
    q("[data-step]").forEach((s, i) => {
      if (i > 0) tl.fromTo(s, { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, i * 1.1 + 0.2);
      if (i < 3) tl.to(s, { opacity: 0.25, duration: 0.3 }, (i + 1) * 1.1 + 0.2);
    });
    tl.to(q("[data-pose='walk']"), { opacity: 0, duration: 0.15 }, 3.85).to(q("[data-pose='flag']"), { opacity: 1, duration: 0.15 }, 3.85);
    tl.fromTo(q("[data-cheer]"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, 3.9);
    gsap.set(q("[data-step]").slice(1), { opacity: 0.25 });
  });

  return (
    <section ref={root} id="how" aria-labelledby="climb-title" data-theme="paper" data-guide="flag|Four steps to the top." className="relative overflow-clip">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#fff8f3] [clip-path:polygon(0_0,100%_4%,100%_100%,0_96%)]" />
      <div className="mx-auto grid min-h-[100svh] w-[calc(100%-1.5rem)] max-w-[1500px] items-center gap-8 py-20 lg:py-16 sm:w-[calc(100%-3rem)] lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.1em] text-[#ff2e7e] uppercase">
            <IconFlag size={15} /> How we work
          </p>
          <h2 id="climb-title" className={`${giant} mt-3 text-[clamp(2rem,1.3rem+2.2vw,3.4rem)] text-[#1d0b36]`}>
            From first call to <span className="grad-text">compounding growth.</span>
          </h2>
          <ol className="mt-6 grid gap-2.5 lg:mt-4">
            {steps.map(({ t, I }, i) => (
              <li key={t} data-step className="flex gap-4 rounded-[22px] bg-white p-3.5 shadow-[0_18px_40px_-28px_rgb(29_11_54/0.5)]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white" style={{ background: tone[i] }}>
                  <I size={22} />
                </span>
                <span>
                  <span className="block font-display text-[1.15rem] font-extrabold text-[#1d0b36]">
                    {i + 1}. {t}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div data-stage className="relative" aria-hidden>
          <div className="relative mx-auto aspect-[600/440] w-full max-w-[760px]">
            <svg viewBox="0 0 600 440" className="absolute inset-0 h-full w-full overflow-visible">
              <defs>
                <linearGradient id="climbGrad" x1="0" x2="1" y1="1" y2="0">
                  <stop offset="0" stopColor="#ff5a36" />
                  <stop offset="0.5" stopColor="#ff2e7e" />
                  <stop offset="1" stopColor="#7b2cff" />
                </linearGradient>
              </defs>
              {/* hills */}
              <path d="M0 440 L0 380 C 120 360, 200 300, 300 270 S 480 120, 600 60 L600 440 Z" fill="#ffe1d3" />
              <path d="M0 440 L0 420 C 160 410, 260 350, 360 330 S 520 260, 600 240 L600 440 Z" fill="#ffd0e2" opacity="0.8" />
              <path d={PATH} fill="none" stroke="#1d0b36" strokeOpacity="0.12" strokeWidth="18" strokeLinecap="round" />
              <path data-draw d={PATH} fill="none" stroke="url(#climbGrad)" strokeWidth="10" strokeLinecap="round" />
              {FLAGS.map(([x, y], i) => (
                <g key={i} data-flag style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}>
                  <line x1={x} y1={y} x2={x} y2={y - 54} stroke="#1d0b36" strokeWidth="3" strokeLinecap="round" />
                  <path d={`M${x} ${y - 54} l 34 9 l -34 9 z`} fill={tone[i]} />
                  <text x={x + 6} y={y - 62} className="font-display" fontSize="15" fontWeight="800" fill="#1d0b36">
                    {["Call", "Audit", "Roadmap", "Growth!"][i]}
                  </text>
                </g>
              ))}
            </svg>
            <div data-walker className="absolute top-[11.4%] left-[93.3%] w-[22%] -translate-x-1/2 -translate-y-full">
              <span data-pose="walk" className="block opacity-0">
                <Person pose="walk" className="w-full" />
              </span>
              <span data-pose="flag" className="absolute inset-0 block">
                <Person pose="flag" className="w-full" />
              </span>
            </div>
            <div data-cheer className="absolute right-[0%] bottom-[0%] w-[26%]">
              <Bubble className="-top-8 -left-14">We made it!</Bubble>
              <Person pose="cheer" className="w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
