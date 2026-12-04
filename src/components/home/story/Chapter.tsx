"use client";
/**
 * One chapter of the homepage story.
 * Live (motion allowed): the chapter is `len` viewport-heights tall, its stage
 * sticks to the screen, and a scrubbed timeline (0 → 10) plays as you scroll.
 * Static (reduced motion / no JS): normal height, the illustration shows its
 * final state and every caption line is visible in order.
 */
import type { CSSProperties, ReactNode, RefObject } from "react";
import { gsap } from "@/motion/gsap";
import type { MotionProfile } from "@/motion/env";
import { useScene } from "@/motion/useScene";

type Q = (sel: string) => HTMLElement[];
type Build = (tl: gsap.core.Timeline, q: Q, profile: Exclude<MotionProfile, "reduced">, root: HTMLElement) => void | (() => void);

export const LENGTH = 10;

export function useChapter(scope: RefObject<HTMLElement | null>, build: Build) {
  useScene(scope, (profile, q, root) => {
    root.classList.add("story-live");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true },
    });
    captions(tl, q);
    const extra = build(tl, q, profile, root);
    tl.set({}, {}, LENGTH);
    return () => {
      extra?.();
      root.classList.remove("story-live");
    };
  });
}

/** Caption lines take turns across the chapter; the last one stays. */
function captions(tl: gsap.core.Timeline, q: Q) {
  const lines = q("[data-cap]");
  if (!lines.length) return;
  gsap.set(lines, { opacity: 0, y: 46 });
  const slot = LENGTH / lines.length;
  lines.forEach((l, i) => {
    tl.to(l, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, i * slot + (i ? 0.15 : 0.1));
    if (i < lines.length - 1) tl.to(l, { opacity: 0, y: -46, duration: 0.5, ease: "power2.in" }, (i + 1) * slot - 0.45);
  });
}

export function Chapter({
  scope,
  id,
  num,
  name,
  len,
  lines,
  canvas,
  backdrop,
  bg,
  theme = "paper",
  capClass = "",
}: {
  scope: RefObject<HTMLElement | null>;
  id: string;
  num: string;
  name: string;
  len: number;
  lines: ReactNode[];
  canvas: ReactNode;
  backdrop?: ReactNode;
  bg?: string;
  theme?: string;
  capClass?: string;
}) {
  return (
    <section ref={scope} id={id} aria-labelledby={`${id}-title`} data-theme={theme} data-chapter={num} className="story-ch relative" style={{ "--len": `${len}vh`, backgroundColor: bg } as CSSProperties}>
      <div className="story-stage flex flex-col lg:flex-row-reverse">
        {backdrop && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {backdrop}
          </div>
        )}
        <div className="relative z-10 grid flex-1 place-items-center px-4 pt-20 lg:px-0 lg:pt-0">
          <div data-canvas className="relative aspect-square w-[min(84vw,50svh)] lg:w-[min(46vw,76svh)]">
            {canvas}
          </div>
        </div>
        <div data-capbox className={`relative z-20 px-[var(--grid-margin)] pt-4 pb-12 lg:flex lg:w-[46%] lg:flex-col lg:justify-center lg:pt-0 lg:pb-0 lg:pl-[calc(var(--grid-margin)+1rem)] ${capClass}`}>
          <h2 id={`${id}-title`} className="t-label flex items-center gap-3">
            <span className="tabular-nums">Chapter {num}</span>
            <span aria-hidden className="h-px w-8 bg-current opacity-40" />
            <span>{name}</span>
          </h2>
          <div className="story-caps mt-5">
            {lines.map((l, i) => (
              <p key={i} data-cap className="max-w-[18ch] font-display text-[clamp(1.6rem,1rem+2.4vw,3.6rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-balance">
                {l}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
