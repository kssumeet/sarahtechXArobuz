"use client";
/**
 * Reusable motion presets (MOTION_DESIGN_SYSTEM §6).
 * Pages and components compose these — they never write raw tweens.
 */
import { gsap, loadSplitText } from "./gsap";
import { cappedStagger, distance, duration, ease, stagger } from "./tokens";
import type { MotionProfile } from "./env";

type Targets = gsap.TweenTarget;

/** §6.1 / §6.6 — rise from the baseline. */
export function rise(
  targets: Targets,
  profile: MotionProfile,
  opts: { y?: number; delay?: number; stagger?: number; duration?: number } = {},
) {
  if (profile === "reduced") return gsap.set(targets, { opacity: 1, y: 0 });
  const count = gsap.utils.toArray(targets).length;
  return gsap.fromTo(
    targets,
    { opacity: 0, y: opts.y ?? (profile === "lite" ? distance.riseS : 24) },
    {
      opacity: 1,
      y: 0,
      duration: (opts.duration ?? duration.base) * (profile === "lite" ? 0.75 : 1),
      ease: ease.signal,
      delay: opts.delay ?? 0,
      stagger: cappedStagger(opts.stagger ?? stagger.item, count),
      clearProps: "transform",
    },
  );
}

/**
 * §6.2 — kinetic word reveal on a masked line. Returns the SplitText instance
 * so callers can `.revert()` on cleanup. Accessible text is preserved by
 * SplitText's `aria: "auto"` (aria-label on the parent, spans hidden).
 */
export async function splitReveal(
  el: HTMLElement,
  profile: MotionProfile,
  opts: { by?: "words" | "lines"; delay?: number; timeline?: gsap.core.Timeline; at?: number } = {},
) {
  if (profile === "reduced") {
    gsap.set(el, { opacity: 1 });
    return null;
  }
  const SplitText = await loadSplitText();
  await document.fonts?.ready;
  const by = profile === "lite" ? "lines" : (opts.by ?? "words");
  gsap.set(el, { opacity: 1 });
  return SplitText.create(el, {
    type: "words,lines",
    mask: "lines",
    linesClass: "split-line-mask",
    autoSplit: true,
    onSplit(self) {
      const items = by === "words" ? self.words : self.lines;
      const tween = gsap.from(items, {
        yPercent: 110,
        duration: profile === "lite" ? duration.base * 0.8 : duration.slow,
        ease: ease.signal,
        stagger: cappedStagger(by === "words" ? stagger.word : stagger.line, items.length),
        delay: opts.timeline ? 0 : (opts.delay ?? 0),
      });
      if (opts.timeline) opts.timeline.add(tween, opts.at ?? 0);
      return tween;
    },
  });
}

/** §6.3 — prepare an SVG path for drawing and return its length. */
export function prepareDraw(path: SVGPathElement) {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length} ${length}`;
  path.style.strokeDashoffset = `${length}`;
  path.style.opacity = "1";
  return length;
}

export function drawPath(
  path: SVGPathElement,
  profile: MotionProfile,
  opts: { duration?: number; delay?: number } = {},
) {
  const length = prepareDraw(path);
  if (profile === "reduced") {
    path.style.strokeDashoffset = "0";
    return gsap.set(path, {});
  }
  return gsap.fromTo(
    path,
    { strokeDashoffset: length },
    {
      strokeDashoffset: 0,
      duration: (opts.duration ?? duration.signal) * (profile === "lite" ? 0.7 : 1),
      ease: ease.signal,
      delay: opts.delay ?? 0,
    },
  );
}

/** §6.3 — node pop as the drawing head passes. */
export function popNode(el: Element, profile: MotionProfile) {
  if (profile === "reduced") return gsap.set(el, { opacity: 1, scale: 1 });
  return gsap.fromTo(
    el,
    { opacity: 0, scale: 0.4 },
    { opacity: 1, scale: 1, duration: duration.quick, ease: ease.snap },
  );
}

/** §6.11 — pulse that travels along a path (full profile only). */
export function travelPulse(path: SVGPathElement, dot: SVGElement, opts: { duration?: number } = {}) {
  const length = path.getTotalLength();
  const state = { p: 0 };
  return gsap
    .timeline()
    .set(dot, { opacity: 1 })
    .to(state, {
      p: 1,
      duration: opts.duration ?? 1.6,
      ease: ease.signalInOut,
      onUpdate() {
        const pt = path.getPointAtLength(length * state.p);
        dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      },
    })
    .to(dot, { opacity: 0, duration: duration.quick });
}
