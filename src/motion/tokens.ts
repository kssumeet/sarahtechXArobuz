/**
 * Motion tokens — mirror of docs/MOTION_DESIGN_SYSTEM.md §2–4.
 * GSAP durations are in seconds.
 */
export const duration = {
  instant: 0.12,
  quick: 0.24,
  base: 0.48,
  slow: 0.8,
  signal: 1.4,
  page: 0.9,
} as const;

export const ease = {
  signal: "signal",
  signalInOut: "signalInOut",
  exit: "signalExit",
  snap: "snap",
  linear: "none",
} as const;

export const easeCurves = {
  signal: "M0,0 C0.22,1 0.36,1 1,1",
  signalInOut: "M0,0 C0.65,0 0.35,1 1,1",
  signalExit: "M0,0 C0.55,0 1,0.45 1,1",
  snap: "M0,0 C0.34,1.4 0.64,1 1,1",
} as const;

export const stagger = {
  word: 0.04,
  line: 0.09,
  item: 0.07,
  /** A staggered group must finish within this many seconds. */
  maxTotal: 1.2,
} as const;

export const distance = {
  riseS: 12,
  riseL: 48,
  magnet: 10,
} as const;

/** Stagger that respects the 1.2s group cap. */
export function cappedStagger(token: number, count: number) {
  return Math.min(token, stagger.maxTotal / Math.max(count, 1));
}
