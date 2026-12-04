"use client";
/** Process: four poster cards that stack on top of each other as you scroll (sticky), each shrinking back as the next lands. */
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay } from "./Clay";

const steps = [
  { t: "Strategy call", d: "Sixty minutes on your business, your goals and what’s working today. No pitch deck, just questions.", g: ["Goals & KPIs agreed", "Quick wins spotted", "Free, no obligation"], bg: "#ffd23f", ink: "#1d0b36", c: { kind: "ball", color: "#ff2e7e" } },
  { t: "Deep-dive audit", d: "We go through your website, ads, search, social and content to find the biggest gaps and the fastest wins.", g: ["Channel-by-channel audit", "Competitor snapshot", "Priority list"], bg: "#ff2e7e", ink: "#fff", c: { kind: "donut", color: "#ffd23f" } },
  { t: "Growth roadmap", d: "A clear, prioritised plan: which channels, what we’ll build, what it costs and how we’ll measure it.", g: ["90-day plan", "Budget & targets", "Creative direction"], bg: "#7b2cff", ink: "#fff", c: { kind: "star", color: "#ff8ac0" } },
  { t: "Launch & grow", d: "We make it, ship it and keep tuning it, with honest reports on what’s working and what we’re changing next.", g: ["Campaigns live", "Regular reports", "Continuous testing"], bg: "#1d0b36", ink: "#fff", c: { kind: "cube", color: "#ff5a36" } },
] as const;

export function Process() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (profile, q) => {
    const cards = q("[data-step]");
    if (profile !== "full") return;
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      gsap.to(card.firstElementChild, {
        scale: 0.92,
        rotate: i % 2 ? 1.5 : -1.5,
        ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
      });
    });
    q("[data-stepclay]").forEach((c) => gsap.fromTo(c, { rotate: -40, scale: 0.4 }, { rotate: 20, scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "top 30%", scrub: true } }));
  });

  return (
    <section ref={root} aria-labelledby="proc-title" data-theme="sand" className="relative py-[var(--space-section)]">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.8fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="t-label text-[#7b2cff]">(How we work)</p>
          <h2 id="proc-title" className="mt-4 font-display text-[clamp(2.4rem,1.3rem+4vw,5.5rem)] leading-[0.88] font-extrabold tracking-[-0.05em]">
            Four steps.
            <br />
            <span className="grad-text">Zero guesswork.</span>
          </h2>
          <p className="mt-5 max-w-[36ch] text-[1.0625rem] text-[var(--text-muted)]">From the first call to compounding growth, you always know what’s happening and why.</p>
        </div>
        <ol className="relative">
          {steps.map((s, i) => (
            <li key={s.t} data-step className="sticky pb-6" style={{ top: `calc(6.5rem + ${i * 1.75}rem)` }}>
              <div className="relative min-h-[22rem] overflow-hidden rounded-[36px] p-8 shadow-[0_30px_60px_-30px_rgb(29_11_54/0.5)] md:p-10" style={{ background: s.bg, color: s.ink }}>
                <span aria-hidden className="absolute -top-10 -right-2 font-display text-[13rem] leading-none font-extrabold tracking-[-0.06em] opacity-20">
                  0{i + 1}
                </span>
                <div data-stepclay className="absolute right-10 bottom-10 hidden md:block">
                  <Clay kind={s.c.kind} color={s.c.color} size={110} className="relative" />
                </div>
                <p className="relative font-display text-[1rem] font-extrabold opacity-75">Step 0{i + 1}</p>
                <h3 className="relative mt-2 font-display text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none font-extrabold tracking-[-0.04em]">{s.t}</h3>
                <p className="relative mt-4 max-w-[44ch] text-[1.05rem] leading-relaxed opacity-90">{s.d}</p>
                <ul className="relative mt-6 flex max-w-[30rem] flex-wrap gap-2">
                  {s.g.map((g) => (
                    <li key={g} className="rounded-full border-2 px-3.5 py-1.5 text-[0.875rem] font-bold" style={{ borderColor: s.ink }}>
                      ✓ {g}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
