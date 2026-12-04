"use client";
/** Finale: a full-bleed gradient stage where "Let's talk" grows to fill the screen as you arrive, with clay shapes scattering outward. */
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay, SpinBadge } from "./Clay";

export function Cta({ stats }: { stats: { v: string; l: string }[] }) {
  const root = useRef<HTMLElement>(null);
  useScene(root, (profile, q) => {
    const st = { trigger: root.current, start: "top bottom", end: "top 15%", scrub: true };
    if (profile === "full") {
      gsap.fromTo(q("[data-big]"), { scale: 0.55, yPercent: 30 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: st });
      q("[data-scatter]").forEach((c, i) => gsap.fromTo(c, { x: 0, y: 0, rotate: 0 }, { x: [-180, 200, -140, 160][i % 4], y: [-60, -90, 80, 60][i % 4], rotate: (i % 2 ? 1 : -1) * 120, ease: "none", scrollTrigger: st }));
    }
    gsap.from(q("[data-cup]"), { y: 30, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 55%" } });
  });

  return (
    <section ref={root} aria-labelledby="cta-title" data-theme="clay" className="grad-bg relative overflow-hidden py-[clamp(5rem,12vw,10rem)] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span data-scatter className="absolute top-[30%] left-[42%]">
          <Clay kind="star" color="#ffd23f" size={90} className="relative" />
        </span>
        <span data-scatter className="absolute top-[34%] left-[54%]">
          <Clay kind="donut" color="#ff8ac0" size={100} className="relative" />
        </span>
        <span data-scatter className="absolute top-[52%] left-[44%]">
          <Clay kind="ball" color="#1d0b36" size={60} className="relative" />
        </span>
        <span data-scatter className="absolute top-[50%] left-[56%]">
          <Clay kind="cube" color="#00c389" size={50} className="relative" />
        </span>
      </div>
      <div className="container-wide relative text-center">
        <p data-cup className="t-label text-white/85">(Ready when you are)</p>
        <h2 id="cta-title" className="mt-4">
          <span data-big className="block font-display text-[clamp(4.5rem,1rem+17vw,19rem)] leading-[0.8] font-extrabold tracking-[-0.06em] will-change-transform">
            Let’s talk.
          </span>
          <span data-cup className="mt-6 block font-display text-[clamp(1.25rem,1rem+1vw,2rem)] font-bold">Let’s make your brand impossible to ignore.</span>
        </h2>
        <div data-cup className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" data-magnetic data-cursor="Let’s go" className="btn !min-h-[60px] !border-white !bg-white !px-8 !text-[1.05rem] !text-[#1d0b36]">
            Book a free strategy call <ArrowRight size={18} className="btn-arrow" />
          </Link>
          <Link href="/free-audit" data-cursor="Free" className="btn !min-h-[60px] !border-white/70 !px-8 !text-white">
            Get a free audit
          </Link>
        </div>
        <ul data-cup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <li key={s.l} className="rounded-2xl bg-white/15 p-4 ring-1 ring-white/30 backdrop-blur-sm">
              <p className="font-display text-[1.8rem] leading-none font-extrabold">{s.v}</p>
              <p className="mt-1 text-[0.8125rem] text-white/85">{s.l}</p>
            </li>
          ))}
        </ul>
      </div>
      <Link href="/contact" aria-label="Book a free call" data-cursor="Book" className="absolute right-[4%] bottom-[8%] hidden lg:block">
        <SpinBadge text="Free 60-min call ✦ No obligation ✦ " size={150} ring="#fff">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-[#ffd23f] text-[#1d0b36]">
            <ArrowRight size={24} className="-rotate-45" />
          </span>
        </SpinBadge>
      </Link>
    </section>
  );
}
