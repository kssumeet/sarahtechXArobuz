/**
 * Growth Signal geometry.
 * Builds the signature line from points using fixed-radius corners
 * (VISUAL_IDENTITY §3.2) so it always reads as engineered, never freeform.
 */
export type Pt = readonly [number, number];

/** Scale normalised (0..1) points into a pixel box. */
export function scalePoints(points: readonly Pt[], w: number, h: number): Pt[] {
  return points.map(([x, y]) => [x * w, y * h] as const);
}

function dedupe(points: readonly Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.5) out.push(p);
  }
  return out;
}

const f = (n: number) => Math.round(n * 100) / 100;

/** SVG path `d` with rounded corners of (at most) `radius`. */
export function roundedPath(input: readonly Pt[], radius: number): string {
  const pts = dedupe(input);
  if (pts.length < 2) return "";
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const l1 = Math.hypot(x1 - x0, y1 - y0);
    const l2 = Math.hypot(x2 - x1, y2 - y1);
    const cross = (x1 - x0) * (y2 - y1) - (y1 - y0) * (x2 - x1);
    if (Math.abs(cross) < 1e-3 || l1 === 0 || l2 === 0) {
      d += `L${f(x1)},${f(y1)}`;
      continue;
    }
    const r = Math.min(radius, l1 / 2, l2 / 2);
    const ax = x1 - ((x1 - x0) / l1) * r;
    const ay = y1 - ((y1 - y0) / l1) * r;
    const bx = x1 + ((x2 - x1) / l2) * r;
    const by = y1 + ((y2 - y1) / l2) * r;
    d += `L${f(ax)},${f(ay)}Q${f(x1)},${f(y1)} ${f(bx)},${f(by)}`;
  }
  const end = pts[pts.length - 1];
  d += `L${f(end[0])},${f(end[1])}`;
  return d;
}

/** Linear interpolation between two shapes with the same point count. */
export function lerpShape(a: readonly Pt[], b: readonly Pt[], t: number): Pt[] {
  return a.map(([x, y], i) => [x + (b[i][0] - x) * t, y + (b[i][1] - y) * t] as const);
}

/**
 * Fraction (0..1) along a path at which it passes closest to `target`.
 * Used to pop nodes exactly when the drawing head reaches them.
 */
export function fractionAt(path: SVGPathElement, target: Pt, samples = 240): number {
  const total = path.getTotalLength();
  let best = 0;
  let bestDist = Infinity;
  for (let i = 0; i <= samples; i++) {
    const p = path.getPointAtLength((total * i) / samples);
    const dist = Math.hypot(p.x - target[0], p.y - target[1]);
    if (dist < bestDist) {
      bestDist = dist;
      best = i / samples;
    }
  }
  return best;
}
