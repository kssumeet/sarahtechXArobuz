"use client";
/** Two crossing marquee ribbons that speed up, reverse and skew with scroll velocity. */
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";

const a = ["Branding", "Social media", "SEO", "Paid ads", "Websites", "Content", "Influencers", "Email", "CRO"];
const b = ["Bold ideas", "Real results", "One team", "Zero fluff", "Growth on repeat", "Made to be noticed"];

function Row({ words, star }: { words: string[]; star: string }) {
  const seq = [...words, ...words];
  return (
    <div data-track className="flex w-max items-center">
      {[0, 1].map((k) => (
        <span key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
          {seq.map((w, i) => (
            <span key={i} className="flex items-center gap-[0.6em] pr-[0.6em] whitespace-nowrap">
              {w}
              <span className="inline-block text-[0.7em]" style={{ color: star }}>
                ✦
              </span>
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

export function Ribbons() {
  const root = useRef<HTMLDivElement>(null);
  useScene(root, (profile, q) => {
    const tracks = q("[data-track]");
    const loops = tracks.map((t, i) =>
      gsap.fromTo(t, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: i ? 46 : 38, ease: "none", repeat: -1 }),
    );
    if (profile !== "full") return;
    const skews = tracks.map((t) => gsap.quickTo(t, "skewX", { duration: 0.5, ease: "power3.out" }));
    let idle: gsap.core.Tween | null = null;
    ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        const dir = self.direction;
        loops.forEach((l) => gsap.to(l, { timeScale: dir * (1 + Math.min(Math.abs(v) / 220, 7)), duration: 0.3, overwrite: true }));
        skews.forEach((s, i) => s(gsap.utils.clamp(-12, 12, (v / 160) * (i ? -1 : 1))));
        idle?.kill();
        idle = gsap.delayedCall(0.25, () => {
          loops.forEach((l) => gsap.to(l, { timeScale: dir, duration: 1, overwrite: true }));
          skews.forEach((s) => s(0));
        });
      },
    });
  });

  return (
    <div ref={root} aria-label="What we do" className="relative z-10 -my-6 overflow-hidden py-14 md:-my-10 md:py-20">
      <div className="relative -rotate-[3deg] bg-[var(--color-ink)] py-4 font-display text-[clamp(1.75rem,1rem+3vw,3.75rem)] font-extrabold tracking-[-0.03em] text-white shadow-[0_20px_40px_-20px_rgb(29_11_54/0.6)] md:py-5">
        <Row words={a} star="#ffd23f" />
      </div>
      <div className="grad-bg relative -mt-4 rotate-[2deg] py-3 font-display text-[clamp(1.25rem,0.9rem+2vw,2.5rem)] font-extrabold tracking-[-0.02em] text-white md:-mt-6 md:py-4">
        <Row words={b} star="#1d0b36" />
      </div>
    </div>
  );
}
