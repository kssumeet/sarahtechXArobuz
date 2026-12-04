"use client";
/**
 * Manifesto + bento. The statement inks in word by word as you scroll; the bento
 * tiles each carry a live graphic: growing bars, a drawn growth line, a progress
 * ring, a fanned photo stack and a services cloud.
 */
import Link from "next/link";
import { useRef } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowUpRight } from "@/components/ui/Icons";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay } from "./Clay";

const statement =
  "We’re strategists, designers, developers and media buyers working as one team. We find what makes your brand worth noticing, put it in front of the right people, and keep the numbers climbing.";

export function Bento({
  stats,
  photos,
  services,
  logos,
}: {
  stats: { views: string; leads: string; reach: string; ntpl: string; stories: string; services: string };
  photos: string[];
  services: string[];
  logos: string[];
}) {
  const root = useRef<HTMLElement>(null);

  useScene(root, (profile, q) => {
    const words = q("[data-word]");
    if (profile === "full") {
      gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 80%", end: "bottom 45%", scrub: true } });
    } else {
      gsap.set(words, { opacity: 1 });
    }
    const st = { trigger: q("[data-bento]")[0], start: "top 75%" };
    gsap.from(q("[data-tile]"), { y: 60, opacity: 0, rotate: (i) => (i % 2 ? 2 : -2), duration: 1, ease: "expo.out", stagger: 0.07, scrollTrigger: st });
    gsap.from(q("[data-bar]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1.2, ease: "expo.out", stagger: 0.06, scrollTrigger: st });
    q("[data-line-path]").forEach((p) => {
      const len = (p as unknown as SVGPathElement).getTotalLength();
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut", scrollTrigger: st });
    });
    q("[data-ring]").forEach((c) => {
      const r = 52;
      const len = 2 * Math.PI * r;
      gsap.fromTo(c, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: len * (1 - 0.78), duration: 1.8, ease: "power3.out", scrollTrigger: st });
    });
    gsap.from(q("[data-fan]"), { rotate: 0, x: 0, duration: 1.2, ease: "back.out(1.6)", stagger: 0.08, scrollTrigger: st });
    gsap.from(q("[data-chip]"), { scale: 0, duration: 0.6, ease: "back.out(2.4)", stagger: 0.04, scrollTrigger: st });
  });

  const tile = "relative overflow-hidden rounded-[30px] p-6 md:p-7";
  return (
    <section ref={root} aria-labelledby="about-title" data-theme="paper" className="relative pt-16 pb-[var(--space-section)] md:pt-24">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr]">
          <p className="t-label flex h-fit items-center gap-2 text-[#ff2e7e]">
            <span className="h-2 w-2 rounded-full bg-[#ff2e7e]" />
            (Who we are)
          </p>
          <h2 id="about-title" data-statement className="font-display text-[clamp(1.75rem,1.1rem+2.6vw,3.6rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            {statement.split(" ").map((w, i) => (
              <span key={i} data-word className="inline">
                {w}{" "}
                {i === 6 && (
                  <span className="relative mx-1 inline-block h-[0.8em] w-[1.6em] translate-y-[0.1em] overflow-hidden rounded-full bg-[#ffd23f] align-baseline">
                    <Image src={photos[0]} alt="" fill sizes="120px" className="object-cover" />
                  </span>
                )}
                {i === 20 && (
                  <span aria-hidden className="mx-1 inline-grid h-[0.9em] w-[0.9em] translate-y-[0.1em] place-items-center rounded-full bg-[#ff5a36] align-baseline text-[0.5em] text-white">
                    ✦
                  </span>
                )}
              </span>
            ))}
          </h2>
        </div>

        <div data-bento className="mt-16 grid auto-rows-[minmax(13rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* views + bars */}
          <div data-tile className={`${tile} bg-[var(--color-ink)] text-white lg:col-span-5 lg:row-span-2`}>
            <p className="t-label text-[#ffd23f]">Reach</p>
            <p data-count className="mt-3 font-display text-[clamp(3.5rem,2rem+5vw,7rem)] leading-[0.85] font-extrabold tracking-[-0.05em]">
              {stats.views}
            </p>
            <p className="mt-2 text-white/75">views generated for our clients’ brands</p>
            <div aria-hidden className="absolute right-6 bottom-6 left-6 flex h-[42%] items-end gap-2">
              {[22, 34, 28, 46, 40, 58, 52, 70, 64, 82, 76, 100].map((h, i) => (
                <span key={i} data-bar className="flex-1 rounded-t-lg" style={{ height: `${h}%`, background: ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffd23f"][i % 4] }} />
              ))}
            </div>
            <Clay kind="ball" color="#ff2e7e" size={70} className="-top-4 right-8" />
          </div>

          {/* leads + line */}
          <div data-tile className={`${tile} bg-[#ff5a36] text-white lg:col-span-4`}>
            <p className="t-label text-white/80">Leads</p>
            <p data-count className="mt-2 font-display text-[clamp(2.6rem,1.8rem+2.4vw,4rem)] leading-none font-extrabold tracking-[-0.04em]">
              {stats.leads}
            </p>
            <p className="mt-1 text-white/85">leads generated so far</p>
            <svg aria-hidden viewBox="0 0 300 90" className="absolute right-0 bottom-0 h-[55%] w-[80%]" preserveAspectRatio="none">
              <path data-line-path d="M0 80 C 40 78, 60 60, 90 62 S 140 40, 170 44 S 220 18, 250 20 S 285 6, 300 4" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          {/* ring */}
          <div data-tile className={`${tile} flex items-center gap-5 border-2 border-[var(--color-ink)] bg-white lg:col-span-3`}>
            <svg aria-hidden viewBox="0 0 120 120" className="h-28 w-28 shrink-0 -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#f1e9ff" strokeWidth="14" />
              <circle data-ring cx="60" cy="60" r="52" fill="none" stroke="#7b2cff" strokeWidth="14" strokeLinecap="round" />
            </svg>
            <div>
              <p className="font-display text-[2.4rem] leading-none font-extrabold text-[#7b2cff]">{stats.ntpl}</p>
              <p className="mt-1 text-[0.9rem] leading-snug">more organic transactions for NTPL</p>
            </div>
          </div>

          {/* fan of photos */}
          <Link href="/work" data-tile data-cursor="View work" className={`${tile} group bg-[#ffd23f] lg:col-span-4`}>
            <p className="t-label text-[var(--color-ink)]/70">Success stories</p>
            <p className="mt-2 font-display text-[4rem] leading-none font-extrabold tracking-[-0.04em]">{stats.stories}</p>
            <p className="text-[0.95rem] font-semibold">published case studies</p>
            <div aria-hidden className="absolute right-6 bottom-5 h-36 w-44">
              {photos.slice(1, 4).map((p, i) => (
                <span
                  key={p}
                  data-fan
                  className="absolute bottom-0 left-8 h-32 w-24 overflow-hidden rounded-2xl border-4 border-white shadow-lg transition-transform duration-500"
                  style={{ transform: `rotate(${(i - 1) * 14}deg) translateX(${(i - 1) * 26}px)`, zIndex: i === 1 ? 2 : 1 }}
                >
                  <Image src={p} alt="" fill sizes="100px" className="object-cover" />
                </span>
              ))}
            </div>
            <ArrowUpRight size={22} className="absolute top-6 right-6 transition-transform duration-500 group-hover:rotate-45" />
          </Link>

          {/* services cloud */}
          <div data-tile className={`${tile} bg-[#f1e9ff] lg:col-span-3`}>
            <p className="t-label text-[#7b2cff]">{stats.services} services</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {services.map((s, i) => (
                <li key={s} data-chip className="rounded-full px-3 py-1 text-[0.8125rem] font-bold text-white" style={{ background: ["#ff5a36", "#ff2e7e", "#7b2cff", "#1d0b36"][i % 4] }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* call tile */}
          <Link href="/contact" data-tile data-cursor="Book" className={`${tile} group flex flex-col justify-between border-2 border-[var(--color-ink)] bg-white md:col-span-2 lg:col-span-5`}>
            <Clay kind="donut" color="#ff5a36" size={110} rotate={20} className="-right-6 -bottom-8" />
            <p className="t-label text-[#ff5a36]">Free · 60 minutes</p>
            <p className="relative max-w-[16ch] font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.6rem)] leading-[1] font-extrabold tracking-[-0.03em]">
              Your growth plan starts with one call.
            </p>
            <span className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-3 font-bold text-white transition-transform group-hover:scale-105">
              Book a strategy call <ArrowUpRight size={18} />
            </span>
          </Link>

          {/* rating + logos */}
          <div data-tile className={`${tile} grad-bg text-white md:col-span-2 lg:col-span-7`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[1.4rem] tracking-[0.1em] text-[#ffd23f]">★★★★★</p>
                <p className="mt-1 font-display text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-tight font-extrabold">Trusted by 100+ brands & founders</p>
              </div>
              <p className="max-w-[24ch] text-white/85">{stats.reach} organic reach on a single reel, and counting.</p>
            </div>
            <ul className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {logos.slice(0, 8).map((l) => (
                <li key={l} className="relative aspect-square rounded-2xl bg-white">
                  <Image src={l} alt="Client logo" fill sizes="80px" className="scale-125 object-contain p-1.5" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
