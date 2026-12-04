"use client";
/**
 * What ties the homepage together:
 *  - ArtBackdrop: one continuous artwork fixed behind the whole page that flows as you scroll
 *  - Thread: a glowing line + numbered node that draws itself between two sections
 *  - Rail: a side index of the chapters that lights up the one you're reading
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArtCanvas } from "./Art";
import { palettes } from "./gl";

export function ArtBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <ArtCanvas palette={palettes.sunset} seed={4.2} zoom={0.75} scrollLinked />
      <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgb(255_255_255/0.18),transparent_60%)]" />
    </div>
  );
}

/**
 * Gap between two sections. It used to draw a numbered connector ("02 Who we've grown") with lines;
 * the owner found those gaps too big, so it is now just a compact spacer. Props are kept so pages
 * don't need changing.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Thread(_: { n: string; label: string; href: string }) {
  return <div aria-hidden className="h-5 sm:h-7" />;
}

export function Rail({ items }: { items: { id: string; label: string }[] }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  const idx = Math.max(0, items.findIndex((i) => i.id === on));
  return (
    <nav aria-label="On this page" className={`fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 transition-all duration-500 min-[1200px]:block ${idx === 0 ? "pointer-events-none translate-x-6 opacity-0" : ""}`}>
      <ol className="relative flex flex-col gap-3 rounded-full bg-white/70 p-2 shadow-[0_20px_40px_-20px_rgb(29_11_54/0.5)] ring-1 ring-white/70 backdrop-blur-xl">
        <span aria-hidden className="absolute top-5 bottom-5 left-1/2 w-[2px] -translate-x-1/2 bg-[var(--color-ink)]/10" />
        <span aria-hidden className="grad-bg absolute top-5 left-1/2 w-[2px] -translate-x-1/2 transition-all duration-500" style={{ height: `calc(${(idx / Math.max(1, items.length - 1)) * 100}% - ${(idx / Math.max(1, items.length - 1)) * 2.5}rem)` }} />
        {items.map((it, k) => (
          <li key={it.id} className="group relative">
            <a
              href={`#${it.id}`}
              aria-current={on === it.id ? "true" : undefined}
              className={`relative grid h-7 w-7 place-items-center rounded-full text-[0.7rem] font-extrabold transition-all duration-300 ${k <= idx ? "bg-[var(--color-ink)] text-white" : "bg-white text-[var(--color-ink)]"} ${on === it.id ? "scale-125 ring-4 ring-[#ff2e7e]/40" : ""}`}
            >
              {String(k).padStart(2, "0")}
              <span className="pointer-events-none absolute right-10 rounded-full bg-[var(--color-ink)] px-3 py-1 text-[0.75rem] whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">{it.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Page-wide motion: frosted panels rise and settle as they scroll in, and anything marked
 * [data-float="0.3"] drifts at its own speed (parallax). Off under reduced motion.
 */
export function PageFx() {
  const root = useRef<HTMLSpanElement>(null);
  useScene(root, (profile) => {
    if (profile !== "full") return;
    document.querySelectorAll<HTMLElement>("[data-panel]").forEach((el) => {
      gsap.fromTo(el, { y: 90, scale: 0.94, rotate: -1.2 }, { y: 0, scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 65%", scrub: 0.6 } });
    });
    document.querySelectorAll<HTMLElement>("[data-float]").forEach((el) => {
      const s = parseFloat(el.dataset.float || "0.3");
      gsap.fromTo(el, { y: 160 * s }, { y: -160 * s, rotate: s * 40, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  });
  return <span ref={root} hidden />;
}
