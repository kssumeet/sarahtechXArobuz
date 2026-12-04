"use client";
/** Testimonials: one big quote at a time, swapped with a masked line transition. */
import { useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { getProfile } from "@/motion/env";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";

export type Quote = { quote: string; name: string; role: string };

export function Quotes({ items }: { items: Quote[] }) {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const busy = useRef(false);

  useScene(root, (_p, q) => {
    gsap.fromTo(q("[data-qmark]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 1.4, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.fromTo(q("[data-quote-body]"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "signal", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
  });

  const go = (dir: 1 | -1) => {
    const next = (i + dir + items.length) % items.length;
    const body = root.current?.querySelector("[data-quote-body]");
    if (!body || getProfile() === "reduced" || !document.documentElement.classList.contains("motion-ready")) {
      setI(next);
      return;
    }
    if (busy.current) return;
    busy.current = true;
    gsap.to(body, {
      opacity: 0,
      y: -24 * dir,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setI(next);
        requestAnimationFrame(() => {
          gsap.fromTo(body, { opacity: 0, y: 32 * dir }, { opacity: 1, y: 0, duration: 0.7, ease: "signal", onComplete: () => void (busy.current = false) });
        });
      },
    });
    gsap.fromTo(root.current!.querySelector("[data-qmark]"), { rotate: 0 }, { rotate: 360 * dir, duration: 0.9, ease: "signalInOut" });
  };

  if (!items.length) return null;
  const t = items[i];
  const clean = t.quote
    .replace(/^[“"]+|[”"]+$/g, "")
    .trim()
    .replace(/[.!]*!+[.!]*$/, "!")
    .replace(/\.{2,}$/, ".");

  return (
    <section ref={root} aria-labelledby="quotes-title" data-theme="paper" className="px-2 pb-16 md:px-3 md:pb-24">
      <div className="grain relative isolate overflow-hidden rounded-[28px] bg-[#2bd9a8] px-6 py-16 text-[#0b1530] md:rounded-[40px] md:px-16 md:py-24 lg:px-24">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          <div className="flex items-start justify-between gap-6 lg:flex-col">
            <h2 id="quotes-title" className="t-label">
              Kind words
            </h2>
            <span data-qmark aria-hidden className="grid h-24 w-24 place-items-center rounded-full bg-[#0b1530] font-display text-[4.5rem] leading-none font-extrabold text-[#2bd9a8] md:h-32 md:w-32 md:text-[6rem]">
              <span className="translate-y-[0.18em]">“</span>
            </span>
          </div>
          <figure data-quote-body aria-live="polite">
            <blockquote className="font-display text-[clamp(1.625rem,1.1rem+2.2vw,3.25rem)] leading-[1.12] font-extrabold tracking-[-0.03em]">{clean}</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0b1530] font-display text-lg font-extrabold text-white">{t.name.charAt(0)}</span>
              <span>
                <span className="block font-bold capitalize">{t.name.toLowerCase()}</span>
                <span className="text-[0.9375rem] opacity-75">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
        {items.length > 1 && (
          <div className="mt-12 flex items-center justify-between gap-6 lg:pl-[calc(8rem+4rem)]">
            <p className="font-display font-bold tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#0b1530] transition-[background-color,color,transform] duration-300 hover:bg-[#0b1530] hover:text-[#2bd9a8] active:scale-90">
                <ArrowRight size={20} className="rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-14 w-14 place-items-center rounded-full bg-[#0b1530] text-[#2bd9a8] transition-transform duration-300 hover:scale-110 active:scale-90">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
