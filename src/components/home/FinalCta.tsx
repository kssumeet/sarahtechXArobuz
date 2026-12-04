"use client";
/** Closing invitation used across pages: giant type that slides in from both sides, and a spinning badge button. */
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";

export function FinalCta() {
  const root = useRef<HTMLElement>(null);

  useScene(root, (profile, q) => {
    const lines = q("[data-cta-line]");
    lines.forEach((l, i) => {
      gsap.fromTo(l, { xPercent: i % 2 ? 18 : -18 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center 55%", scrub: 0.6 } });
    });
    gsap.fromTo(q("[data-badge]"), { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 1.4, ease: "elastic.out(1, 0.55)", scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    gsap.to(q("[data-ring]"), { rotate: 360, duration: 14, ease: "none", repeat: -1, transformOrigin: "50% 50%" });

    if (profile !== "full") return;
    const badge = q("[data-badge]")[0];
    const x = gsap.quickTo(badge, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(badge, "y", { duration: 0.6, ease: "power3.out" });
    const zone = q("[data-magnet-zone]")[0];
    const move = (e: PointerEvent) => {
      const r = badge.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < r.width;
      x(near ? dx * 0.35 : 0);
      y(near ? dy * 0.35 : 0);
    };
    const leave = () => (x(0), y(0));
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", leave);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", leave);
    };
  });

  const ringText = "BOOK A STRATEGY CALL ✦ BOOK A STRATEGY CALL ✦ ";

  return (
    <section ref={root} aria-labelledby="cta-title" data-theme="paper" className="overflow-x-clip px-2 py-[var(--space-section)] md:px-3">
      <div data-magnet-zone className="grain relative isolate overflow-hidden rounded-[28px] bg-[#2a45e8] px-6 py-16 text-white md:rounded-[40px] md:px-14 md:py-24">
        <div aria-hidden className="pointer-events-none absolute -top-1/3 -right-1/4 -z-10 h-[90%] w-[60%] rounded-full bg-[#5b74ff] opacity-70 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 -z-10 h-80 w-80 rounded-full bg-[#ffb547] md:h-[26rem] md:w-[26rem]" />

        <h2 id="cta-title" className="font-display text-[clamp(2.75rem,0.8rem+7.4vw,8.5rem)] leading-[0.92] font-extrabold tracking-[-0.05em]">
          <span data-cta-line className="block">
            Got a brand
          </span>
          <span data-cta-line className="block text-right">
            worth <span className="text-[#2bd9a8]">talking</span>
          </span>
          <span data-cta-line className="block">
            about?
          </span>
        </h2>

        <div className="mt-12 flex flex-col items-start gap-10 md:mt-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[40ch]">
            <p className="text-[clamp(1.0625rem,1rem+0.35vw,1.3125rem)] leading-relaxed text-white/90">
              Book a free 60-minute strategy call. We’ll look at what you have and map out how to grow it.
            </p>
            <Link href="/free-audit" className="mt-6 inline-flex items-center gap-2 font-semibold text-white underline decoration-[#2bd9a8] decoration-2 underline-offset-[6px] transition-colors hover:text-[#2bd9a8]">
              Or start with a free audit <ArrowRight size={18} />
            </Link>
          </div>

          <Link href="/contact" data-badge aria-label="Book a strategy call" className="group relative grid h-44 w-44 shrink-0 place-items-center md:h-56 md:w-56">
            <span className="absolute inset-0 rounded-full bg-[#2bd9a8] transition-transform duration-500 ease-[var(--ease-snap)] group-hover:scale-110" />
            <svg data-ring aria-hidden viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <defs>
                <path id="cta-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
              </defs>
              <text className="fill-[#0b1530] font-display text-[13.5px] font-extrabold tracking-[0.1em]">
                <textPath href="#cta-ring">{ringText}</textPath>
              </text>
            </svg>
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#0b1530] text-white transition-transform duration-500 ease-[var(--ease-snap)] group-hover:-rotate-45 md:h-20 md:w-20">
              <ArrowRight size={26} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
