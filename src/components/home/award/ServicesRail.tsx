"use client";
/**
 * Services: a pinned horizontal gallery of nine full-colour posters (desktop),
 * a swipeable strip on touch. Each poster: giant outlined number, service name,
 * what's included, a tilted featured-project photo and a clay object.
 */
import Link from "next/link";
import { useRef } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowRight } from "@/components/ui/Icons";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay } from "./Clay";
import type { Svc } from "./data";

const looks = [
  { bg: "#ff5a36", ink: "#fff", clay: { kind: "star", color: "#ffd23f" } },
  { bg: "#7b2cff", ink: "#fff", clay: { kind: "donut", color: "#ff8ac0" } },
  { bg: "#ffd23f", ink: "#1d0b36", clay: { kind: "ball", color: "#ff2e7e" } },
  { bg: "#ff2e7e", ink: "#fff", clay: { kind: "cube", color: "#ffd23f" } },
  { bg: "#1d0b36", ink: "#fff", clay: { kind: "blob", color: "#ff5a36" } },
  { bg: "#00c389", ink: "#1d0b36", clay: { kind: "pill", color: "#7b2cff" } },
  { bg: "#ff8ac0", ink: "#1d0b36", clay: { kind: "star", color: "#7b2cff" } },
  { bg: "#2f6bff", ink: "#fff", clay: { kind: "donut", color: "#ffd23f" } },
  { bg: "#ff5a36", ink: "#fff", clay: { kind: "ball", color: "#7b2cff" } },
] as const;

export function ServicesRail({ items }: { items: Svc[] }) {
  const root = useRef<HTMLElement>(null);

  useScene(root, (profile, q) => {
    const track = q("[data-rail]")[0];
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    if (profile !== "full" || !wide || !track) {
      gsap.from(q("[data-poster]"), { y: 50, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: root.current, start: "top 70%" } });
      return;
    }
    const dist = () => track.scrollWidth - window.innerWidth;
    const move = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    q("[data-poster]").forEach((p) => {
      const img = p.querySelector("[data-tilt]");
      const num = p.querySelector("[data-num]");
      if (img) gsap.fromTo(img, { rotate: 14, y: 40 }, { rotate: -6, y: -20, ease: "none", scrollTrigger: { trigger: p, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      if (num) gsap.fromTo(num, { xPercent: 30 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: p, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
    });
    const bar = q("[data-railbar]")[0];
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: () => `+=${dist()}`, scrub: true } });
    ScrollTrigger.refresh();
  });

  return (
    <section ref={root} aria-labelledby="svc-title" data-theme="paper" className="relative">
      <div data-pin className="overflow-hidden py-16 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
        <div className="container-wide flex flex-wrap items-end justify-between gap-6">
          <h2 id="svc-title" className="font-display text-[clamp(2.4rem,1.3rem+4.4vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.05em]">
            Nine ways we
            <br />
            <span className="grad-text">grow brands.</span>
          </h2>
          <div className="flex items-center gap-4">
            <p className="hidden max-w-[28ch] text-[var(--text-muted)] md:block">Keep scrolling: every service, what’s inside it, and a brand we’ve grown with it.</p>
            <Link href="/services" data-cursor="All" className="btn btn-secondary">
              All services <ArrowRight size={16} className="btn-arrow" />
            </Link>
          </div>
        </div>
        <ul
          data-rail
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--grid-margin)] pb-4 [scrollbar-width:none] lg:w-max lg:snap-none lg:overflow-visible lg:pb-0"
        >
          {items.map((s, i) => {
            const L = looks[i % looks.length];
            return (
              <li
                key={s.slug}
                data-poster
                className="relative flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden rounded-[36px] p-7 sm:w-[30rem] md:p-9 lg:h-[min(68vh,40rem)] lg:w-[min(64vw,56rem)] lg:flex-row lg:gap-8"
                style={{ background: L.bg, color: L.ink }}
              >
                <span
                  data-num
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -bottom-16 font-display text-[16rem] leading-none font-extrabold tracking-[-0.06em] opacity-25 md:text-[22rem]"
                  style={{ WebkitTextStroke: `3px ${L.ink}`, color: "transparent" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10 flex flex-1 flex-col">
                  <p className="font-display text-[1rem] font-extrabold opacity-80">
                    {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2rem,1.4rem+2.4vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.04em]">{s.name}</h3>
                  <p className="mt-4 line-clamp-3 max-w-[42ch] text-[0.98rem] leading-relaxed opacity-90">{s.intro}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.included.map((x) => (
                      <li key={x} className="rounded-full border-2 px-3 py-1 text-[0.8125rem] font-bold" style={{ borderColor: L.ink }}>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    data-cursor="Explore"
                    className="mt-auto inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 pt-3 font-bold transition-transform hover:scale-105"
                    style={{ background: L.ink, color: L.bg, marginTop: "1.5rem" }}
                  >
                    Explore {s.name.toLowerCase()} <ArrowRight size={16} />
                  </Link>
                </div>
                {s.project && (
                  <Link
                    href={`/work/${s.project.slug}`}
                    data-cursor="View"
                    data-tilt
                    className="relative z-10 mt-6 block aspect-[4/5] w-[62%] self-end overflow-hidden rounded-[24px] border-[6px] border-white shadow-[0_30px_50px_-20px_rgb(0_0_0/0.5)] lg:mt-0 lg:w-[38%] lg:self-center"
                    style={{ transform: "rotate(5deg)" }}
                  >
                    <Image src={s.project.img} alt={`${s.project.client} project`} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-extrabold text-[#1d0b36]">{s.project.client}</span>
                  </Link>
                )}
                <Clay kind={L.clay.kind} color={L.clay.color} size={84} className="top-6 right-8 z-20 hidden md:block" rotate={14} />
              </li>
            );
          })}
          <li aria-hidden className="w-[var(--grid-margin)] shrink-0" />
        </ul>
        <div aria-hidden className="container-wide mt-8 hidden lg:block">
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-sand-300)]">
            <div data-railbar className="grad-bg h-full origin-left" />
          </div>
        </div>
      </div>
    </section>
  );
}
