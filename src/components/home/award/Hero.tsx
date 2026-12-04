"use client";
/**
 * Award hero: giant kinetic headline with inline project-image pills, clay shapes
 * floating in pointer parallax, a rotating call badge and a live stats strip.
 * Motion: per-character rise on load, lines drift apart as you scroll away.
 */
import Link from "next/link";
import { useRef } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowRight } from "@/components/ui/Icons";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay, SpinBadge } from "./Clay";

const grad = ["#ff5a36", "#ff3f5f", "#ff2e7e", "#e02a9c", "#b82bd0", "#9a2ce8", "#7b2cff", "#7b2cff", "#7b2cff", "#7b2cff"];

function Chars({ text, colors }: { text: string; colors?: string[] }) {
  let n = 0;
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="inline-block whitespace-nowrap">
          {[...w].map((c, k) => (
            <span key={k} data-char className="inline-block will-change-transform" style={colors ? { color: colors[n++ % colors.length] } : undefined}>
              {c}
            </span>
          ))}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

function Pill({ src, alt, tone, className = "" }: { src: string; alt: string; tone: string; className?: string }) {
  return (
    <span data-pill className={`relative mx-[0.06em] inline-block h-[0.74em] w-[1.75em] -translate-y-[0.06em] overflow-hidden rounded-full align-middle ring-[0.05em] ring-white ${className}`} style={{ background: tone, boxShadow: "0 0.08em 0.25em -0.08em rgb(29 11 54 / 0.45)" }}>
      <Image src={src} alt={alt} fill sizes="300px" className="object-cover" priority />
    </span>
  );
}

export function Hero({ pills, stats }: { pills: { src: string; alt: string }[]; stats: { v: string; l: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useScene(root, (profile, q) => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.from(q("[data-char]"), { yPercent: 120, rotate: 12, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.018 })
      .from(q("[data-pill]"), { scale: 0, rotate: -20, duration: 0.9, ease: "back.out(1.8)", stagger: 0.12 }, "-=0.8")
      .from(q("[data-up]"), { y: 30, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.07 }, "-=0.7")
      .from(q("[data-pop]"), { scale: 0, opacity: 0, duration: 0.9, ease: "back.out(2)", stagger: 0.08 }, "-=0.9");
    if (profile !== "full") return;
    q("[data-line]").forEach((line, i) => {
      gsap.to(line, { xPercent: i % 2 ? 9 : -9, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });
    gsap.fromTo(q("[data-pill]"), { scale: 1 }, { scale: 1.25, ease: "none", immediateRender: false, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={root} aria-labelledby="hero-title" data-theme="paper" data-pointer-scope className="relative overflow-hidden pt-28 pb-10 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dots-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000,transparent)]" />
        <div className="drift absolute -top-40 -left-24 h-[560px] w-[560px] rounded-full bg-[#ffb800] opacity-[0.18] blur-3xl" />
        <div className="drift-slow absolute top-10 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#ff2e7e] opacity-[0.16] blur-3xl" />
        <div className="drift absolute bottom-[-30%] left-1/3 h-[520px] w-[520px] rounded-full bg-[#7b2cff] opacity-[0.14] blur-3xl" />
      </div>

      {/* clay shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <span data-pop className="float-y absolute top-[16%] right-[6%]">
          <Clay kind="star" color="#ffd23f" size={110} depth={2.4} rotate={12} className="relative" />
        </span>
        <span data-pop className="float-y-slow absolute top-[47%] right-[3%]">
          <Clay kind="donut" color="#ff2e7e" size={120} depth={1.6} className="relative" />
        </span>
        <span data-pop className="float-y absolute top-[56%] left-[2%]">
          <Clay kind="pill" color="#7b2cff" size={54} depth={2} rotate={-28} className="relative" />
        </span>
        <span data-pop className="float-y-slow absolute top-[13%] left-[44%]">
          <Clay kind="ball" color="#ff5a36" size={46} depth={3} className="relative" />
        </span>
        <span data-pop className="float-y absolute top-[34%] left-[1.5%]">
          <Clay kind="cube" color="#00c389" size={40} depth={2.6} rotate={18} className="relative" />
        </span>
      </div>

      <div className="container-wide relative">
        <div className="flex flex-wrap items-center gap-3">
          <p data-up className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/90 px-4 py-2 text-[0.875rem] font-semibold shadow-[var(--shadow-soft)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00c389] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00c389]" />
            </span>
            Taking on new brands now
          </p>
          <p data-up className="rounded-full bg-[var(--color-ink)] px-4 py-2 text-[0.875rem] font-semibold text-white">Growth marketing agency · USA</p>
        </div>

        <h1 id="hero-title" aria-label="We make brands impossible to ignore." className="mt-8 font-display text-[clamp(3.1rem,10.6vw,11rem)] leading-[0.86] font-extrabold tracking-[-0.055em] text-[var(--color-ink)]">
          <span aria-hidden className="block">
            <span data-line className="block overflow-clip pb-[0.04em]">
              <Chars text="We make" /> <Pill {...pills[0]} tone="#ff5a36" />
            </span>
            <span data-line className="block overflow-clip pb-[0.04em] pl-[0.9em]">
              <Chars text="brands" />{" "}
              <span data-pop className="relative inline-grid h-[0.62em] -translate-y-[0.12em] rotate-[-8deg] place-items-center rounded-full bg-[#ffd23f] px-[0.28em] align-middle text-[0.2em] leading-none font-extrabold tracking-normal text-[var(--color-ink)] shadow-[0_0.2em_0.4em_-0.2em_rgb(29_11_54/0.5)]">
                ★ 100+ brands grown
              </span>
            </span>
            <span data-line className="block overflow-clip pb-[0.14em]">
              <Pill {...pills[1]} tone="#ff2e7e" /> <Chars text="impossible" />
            </span>
            <span data-line className="block overflow-clip pb-[0.2em] pl-[1.4em]">
              <Chars text="to ignore." colors={grad} /> <Pill {...pills[2]} tone="#7b2cff" className="!hidden sm:!inline-block" />
            </span>
          </span>
        </h1>

        <div className="mt-12 grid items-end gap-8 border-t-2 border-[var(--color-ink)] pt-8 lg:grid-cols-[1.1fr_1.6fr_auto]">
          <div data-up>
            <p className="max-w-[40ch] text-[1.0625rem] leading-relaxed text-[var(--text-muted)]">
              Strategy, creative, tech and performance in one team. We turn brands people scroll past into brands people stop for.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" data-magnetic data-cursor="Let’s talk" className="btn btn-primary">
                Book a free strategy call <ArrowRight size={18} className="btn-arrow" />
              </Link>
              <Link href="/work" data-cursor="View" className="btn btn-secondary">
                See our work
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s, i) => (
              <li key={s.l} data-up className="rounded-2xl p-4" style={{ background: ["#fff1ec", "#ffe9f2", "#f1e9ff", "#fff6d6"][i] }}>
                <p className="font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)] leading-none font-extrabold" style={{ color: ["#ff5a36", "#ff2e7e", "#7b2cff", "#c48a00"][i] }}>
                  {s.v}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-snug font-medium">{s.l}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" data-pop data-cursor="Book" aria-label="Book a free call" className="hidden justify-self-end lg:block">
            <SpinBadge text="Book a free call ✦ Free strategy ✦ " size={140}>
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#ff2e7e] text-white transition-transform duration-500 hover:scale-110">
                <ArrowRight size={24} className="-rotate-45" />
              </span>
            </SpinBadge>
          </Link>
        </div>
      </div>
    </section>
  );
}
