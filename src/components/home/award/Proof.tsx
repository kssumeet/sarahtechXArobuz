"use client";
/**
 * Proof: a pile of real client messages you can throw around (Draggable + inertia),
 * next to a big cycling testimonial with a progress bar and a client switcher.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowRight } from "@/components/ui/Icons";
import { gsap, loadDraggable } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { getProfile } from "@/motion/env";
import { Clay } from "./Clay";
import type { Voice } from "./data";

const tilt = [-8, 6, -3, 9];
const spot = [
  { top: "4%", left: "6%" },
  { top: "14%", left: "40%" },
  { top: "46%", left: "2%" },
  { top: "52%", left: "36%" },
];
const tones = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffd23f"];

export function Proof({ snaps, voices, disclaimer }: { snaps: string[]; voices: Voice[]; disclaimer: string | null }) {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const quote = useRef<HTMLQuoteElement>(null);

  useScene(root, (profile, q) => {
    gsap.from(q("[data-snap]"), { y: 160, rotate: 0, opacity: 0, duration: 1.2, ease: "back.out(1.4)", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 70%" } });
    if (profile !== "full") return;
    let ds: { kill: () => void }[] = [];
    let alive = true;
    loadDraggable().then((Draggable) => {
      if (!alive) return;
      let z = 10;
      ds = q("[data-snap]").flatMap((el) =>
        Draggable.create(el, { type: "x,y", bounds: q("[data-pile]")[0], inertia: true, onPress: () => gsap.set(el, { zIndex: ++z }), onDragStart: () => gsap.to(el, { scale: 1.06, duration: 0.2 }), onRelease: () => gsap.to(el, { scale: 1, duration: 0.3 }) }),
      );
    });
    return () => {
      alive = false;
      ds.forEach((d) => d.kill());
    };
  });

  // auto-advance quotes
  useEffect(() => {
    if (voices.length < 2) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % voices.length), 7000);
    return () => window.clearTimeout(t);
  }, [i, voices.length]);
  useEffect(() => {
    if (!quote.current || getProfile() === "reduced") return;
    gsap.fromTo(quote.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" });
  }, [i]);

  const v = voices[i];
  return (
    <section ref={root} aria-labelledby="proof-title" data-theme="ink" className="relative overflow-hidden py-[var(--space-section)]">
      <div aria-hidden className="absolute -top-40 -left-20 h-[30rem] w-[30rem] rounded-full bg-[#ff2e7e] opacity-25 blur-3xl" />
      <div aria-hidden className="absolute -right-20 -bottom-40 h-[30rem] w-[30rem] rounded-full bg-[#7b2cff] opacity-35 blur-3xl" />
      <div className="container-wide relative">
        <h2 id="proof-title" className="font-display text-[clamp(2.6rem,1.2rem+5vw,7rem)] leading-[0.86] font-extrabold tracking-[-0.055em] text-white">
          Don’t take
          <br />
          <span className="text-[#ffd23f]">our word</span> for it.
        </h2>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          {/* pile */}
          <div data-pile data-cursor="Drag" className="relative h-[30rem] touch-pan-y md:h-[34rem]">
            <Clay kind="star" color="#ffd23f" size={80} rotate={14} className="right-4 bottom-4 z-0" />
            {snaps.map((s, k) => (
              <div key={s} data-snap className="absolute w-[64%] cursor-grab rounded-2xl bg-white p-2 shadow-[0_30px_50px_-20px_rgb(0_0_0/0.7)] active:cursor-grabbing" style={{ ...spot[k], rotate: `${tilt[k]}deg`, zIndex: k + 1 }}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#17171b]">
                  <Image src={s} alt="Client message about our work" fill sizes="(min-width: 1024px) 30vw, 60vw" className="pointer-events-none object-contain" draggable={false} />
                </div>
                <p className="px-1 pt-2 pb-1 font-display text-[0.8rem] font-extrabold text-[#1d0b36]">Real client message ✦</p>
              </div>
            ))}
            <p className="absolute -bottom-8 left-0 text-[0.8125rem] text-white/60">Go on, throw them around.</p>
          </div>

          {/* quote */}
          <div>
            <p className="text-[2rem] tracking-[0.15em] text-[#ffd23f]">★★★★★</p>
            {v && (
              <figure className="mt-4">
                <blockquote ref={quote} key={i} className="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.8rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-white">
                  “{v.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 text-white">
                  <span className="grid h-12 w-12 place-items-center rounded-full font-display text-[1.2rem] font-extrabold" style={{ background: tones[i % 4], color: i % 4 === 3 ? "#1d0b36" : "#fff" }}>
                    {v.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-bold">{v.name}</span>
                    <span className="text-[0.875rem] text-white/65">{v.role}</span>
                  </span>
                </figcaption>
              </figure>
            )}
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose a testimonial">
              {voices.map((x, k) => (
                <button
                  key={x.name}
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => setI(k)}
                  className={`relative min-h-11 overflow-hidden rounded-full border-2 px-4 text-[0.875rem] font-bold transition-colors ${k === i ? "border-white text-white" : "border-white/25 text-white/80 hover:border-white"}`}
                >
                  {k === i && <span key={i} aria-hidden className="quote-fill absolute inset-0 origin-left bg-[#ff2e7e]" />}
                  <span className="relative">{x.name}</span>
                </button>
              ))}
            </div>
            <Link href="/work" data-cursor="Read" className="btn mt-8 !border-[#ffd23f] !bg-[#ffd23f] !text-[#1d0b36]">
              Read the success stories <ArrowRight size={16} className="btn-arrow" />
            </Link>
          </div>
        </div>
        {disclaimer && <p className="mt-20 max-w-[90ch] text-[0.75rem] leading-relaxed text-white/45">Disclaimer: {disclaimer}</p>}
      </div>
    </section>
  );
}
