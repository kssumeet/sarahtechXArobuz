"use client";
/** How we work: four colour cards that stack up as you scroll (CSS sticky + scrubbed depth). */
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";

const steps = [
  { t: "Strategy call", d: "A 60-minute session to understand your business, your goals and what’s working today.", bg: "#2a45e8", fg: "#ffffff", art: "talk" },
  { t: "In-depth audit", d: "We go through your website, ads, search, social and content to find the biggest gaps.", bg: "#2bd9a8", fg: "#0b1530", art: "scan" },
  { t: "Growth roadmap", d: "A clear, prioritised plan: which channels, what to build and how we’ll measure it.", bg: "#ffb547", fg: "#0b1530", art: "path" },
  { t: "Launch & optimise", d: "We execute, report openly and keep improving whatever drives results.", bg: "#0b1530", fg: "#ffffff", art: "rise" },
] as const;

function Art({ kind, fg }: { kind: (typeof steps)[number]["art"]; fg: string }) {
  const s = { stroke: fg, fill: "none", strokeWidth: 10, strokeLinecap: "round" as const };
  return (
    <svg aria-hidden viewBox="0 0 200 200" className="h-full w-full">
      {kind === "talk" && (
        <g data-art>
          <circle cx="80" cy="90" r="52" {...s} />
          <circle cx="128" cy="112" r="52" fill={fg} opacity="0.25" />
          <circle cx="62" cy="90" r="7" fill={fg} />
          <circle cx="82" cy="90" r="7" fill={fg} />
          <circle cx="102" cy="90" r="7" fill={fg} />
        </g>
      )}
      {kind === "scan" && (
        <g data-art>
          <circle cx="88" cy="88" r="54" {...s} />
          <path d="M128 128 L172 172" {...s} strokeWidth={16} />
          <path d="M60 96 L80 76 L96 92 L118 68" {...s} strokeWidth={8} />
        </g>
      )}
      {kind === "path" && (
        <g data-art>
          <path d="M24 160 C 60 160, 60 100, 100 100 S 140 40, 176 40" {...s} strokeDasharray="2 18" />
          <circle cx="24" cy="160" r="14" fill={fg} />
          <circle cx="100" cy="100" r="14" fill={fg} />
          <circle cx="176" cy="40" r="20" fill="#ffffff" stroke={fg} strokeWidth="8" />
        </g>
      )}
      {kind === "rise" && (
        <g data-art>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={26 + i * 40} y={150 - i * 34} width="28" height={30 + i * 34} rx="8" fill={i === 3 ? "#2bd9a8" : fg} opacity={i === 3 ? 1 : 0.35 + i * 0.15} />
          ))}
          <path d="M30 120 L150 30 M118 30 L150 30 L150 62" {...s} stroke="#2bd9a8" />
        </g>
      )}
    </svg>
  );
}

export function ProcessStack() {
  const root = useRef<HTMLElement>(null);

  useScene(root, (_profile, q) => {
    const cards = q("[data-step]");
    cards.forEach((card, i) => {
      const art = card.querySelector("[data-art]");
      if (art) gsap.fromTo(art, { scale: 0.6, rotate: -20, transformOrigin: "50% 50%" }, { scale: 1, rotate: 0, ease: "elastic.out(1, 0.6)", duration: 1.4, scrollTrigger: { trigger: card, start: "top 75%", once: true } });
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card.querySelector("[data-step-inner]"), {
        scale: 0.9 + i * 0.02,
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
      });
      gsap.to(card.querySelector("[data-shade]"), { opacity: 0.45, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true } });
    });
  });

  return (
    <section ref={root} aria-labelledby="process-title" data-theme="paper" className="section">
      <div className="container-grid gap-y-12">
        <div className="col-span-full lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="t-label text-[#2a45e8]">How we work</p>
            <h2 id="process-title" className="mt-4 font-display text-[clamp(2.5rem,1.4rem+4vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
              Four steps. Zero guesswork.
            </h2>
            <p className="t-body-l muted mt-6 max-w-[34ch]">From the first call to compounding growth, you always know what’s happening and why.</p>
          </div>
        </div>
        <ol className="col-span-full lg:col-span-7 lg:col-start-6">
          {steps.map((s, i) => (
            <li key={s.t} data-step className="sticky mb-6 last:mb-0" style={{ top: `calc(6.5rem + ${i * 1.75}rem)` }}>
              <div
                data-step-inner
                className="relative grid min-h-[22rem] origin-top grid-cols-[1fr_auto] gap-6 overflow-hidden rounded-[32px] p-8 shadow-[0_30px_60px_-30px_rgb(11_21_48/0.5)] will-change-transform md:min-h-[26rem] md:p-12"
                style={{ background: s.bg, color: s.fg }}
              >
                <div className="flex flex-col justify-between gap-10">
                  <span className="font-display text-[clamp(4rem,2.5rem+5vw,7.5rem)] leading-[0.8] font-extrabold tracking-[-0.06em] opacity-90">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">{s.t}</h3>
                    <p className="mt-3 max-w-[38ch] text-[1.0625rem] leading-relaxed opacity-85">{s.d}</p>
                  </div>
                </div>
                <div className="hidden h-40 w-40 self-start sm:block md:h-52 md:w-52">
                  <Art kind={s.art} fg={s.fg} />
                </div>
                <span data-shade aria-hidden className="pointer-events-none absolute inset-0 bg-[#0b1530] opacity-0" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
