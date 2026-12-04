"use client";
/** Two crossing kinetic ribbons; they speed up with scroll velocity. */
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";

function Band({ words, className, reverse }: { words: string[]; className: string; reverse?: boolean }) {
  const run = [...words, ...words];
  return (
    <div className={`overflow-hidden py-4 md:py-5 ${className}`}>
      <ul data-band={reverse ? "rev" : "fwd"} className="flex w-max items-center gap-8 pr-8 font-display text-[clamp(1.5rem,1rem+2.2vw,3rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap md:gap-12 md:pr-12">
        {run.map((w, i) => (
          <li key={`${w}-${i}`} aria-hidden={i >= words.length} className="flex items-center gap-8 md:gap-12">
            {w}
            <span aria-hidden className="text-[0.6em]">
              ✦
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Ribbons({ top, bottom }: { top: string[]; bottom: string[] }) {
  const root = useRef<HTMLElement>(null);

  useScene(root, (_profile, q) => {
    const tweens = q("[data-band]").map((el) =>
      el.dataset.band === "rev"
        ? gsap.fromTo(el, { xPercent: -50 }, { xPercent: 0, duration: 38, ease: "none", repeat: -1 })
        : gsap.to(el, { xPercent: -50, duration: 32, ease: "none", repeat: -1 }),
    );
    // scroll velocity → speed boost that eases back to cruise
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
        tweens.forEach((t) => {
          gsap.to(t, { timeScale: boost, duration: 0.15, overwrite: true });
          gsap.to(t, { timeScale: 1, duration: 1.2, delay: 0.15, ease: "power2.out" });
        });
      },
    });
    // the crossing ribbons straighten slightly as they pass
    gsap.fromTo(q("[data-tilt]"), { rotate: (i) => (i ? 4 : -5) }, { rotate: (i) => (i ? 1.5 : -2), ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={root} aria-label="What we do, in short" data-theme="paper" className="relative overflow-x-clip py-16 md:py-24">
      <div data-tilt className="relative z-10 -mx-4 -rotate-2 shadow-[0_20px_40px_-24px_rgb(11_21_48/0.4)]">
        <Band words={top} className="bg-[#0b1530] text-white" />
      </div>
      <div data-tilt className="relative -mx-4 -mt-2 rotate-[1.5deg] md:-mt-8">
        <Band words={bottom} reverse className="bg-[#2bd9a8] text-[#0b1530]" />
      </div>
    </section>
  );
}
