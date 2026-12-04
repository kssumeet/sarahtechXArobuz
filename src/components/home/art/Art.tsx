"use client";
/**
 * ArtCanvas: live, slowly flowing artwork that bends toward the pointer. Pauses off-screen;
 * renders one still frame under reduced motion; CSS gradient if WebGL is unavailable.
 * ArtImage: a baked still of the same artwork (cheap enough to use many times).
 */
import { useEffect, useRef, useState } from "react";
import { getProfile } from "@/motion/env";
import { bakeArt, createArt, type ArtOpts } from "./gl";

/*
 * Performance: the artwork shader is expensive (≈2.3 s of main-thread time on a mid-range phone when
 * everything started at once during hydration). So nothing WebGL runs until the page has loaded, and then
 * one job at a time in idle periods. Until a job runs, the CSS gradient fallback shows.
 */
type Ric = (cb: () => void, o?: { timeout: number }) => number;
const jobs: (() => void)[] = [];
let pumping = false;
function pump() {
  const ric: Ric = (window as Window & { requestIdleCallback?: Ric }).requestIdleCallback ?? ((cb) => window.setTimeout(cb, 50));
  ric(() => {
    jobs.shift()?.();
    if (jobs.length) pump();
    else pumping = false;
  }, { timeout: 2500 });
}
/** Queue heavy work for after load, one job per idle period. Returns a cancel function. */
function idleJob(fn: () => void) {
  let live = true;
  const job = () => live && fn();
  jobs.push(job);
  const start = () => {
    if (!pumping && jobs.length) {
      pumping = true;
      pump();
    }
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
  return () => {
    live = false;
    const i = jobs.indexOf(job);
    if (i >= 0) jobs.splice(i, 1);
  };
}

/** Phones, low-core machines and data-saver: draw one still frame instead of animating. */
const lowPower = () => {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency ?? 8) <= 4 || Boolean(nav.connection?.saveData);
};

const fallback = (p: ArtOpts["palette"]) => `radial-gradient(120% 90% at 20% 15%, ${p[3]} 0%, transparent 55%), radial-gradient(100% 80% at 85% 80%, ${p[2]} 0%, transparent 60%), linear-gradient(135deg, ${p[0]}, ${p[1]})`;

export function ArtCanvas({ className = "", interactive = true, scrollLinked = false, ...o }: ArtOpts & { className?: string; interactive?: boolean; scrollLinked?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = `${o.palette.join()}|${o.seed}|${o.mode}|${o.zoom}`;

  useEffect(() => {
    let teardown: (() => void) | undefined;
    const cancel = idleJob(() => {
      teardown = start();
    });
    return () => {
      cancel();
      teardown?.();
    };

    function start() {
      const canvas = ref.current;
      if (!canvas) return;
      const art = createArt(canvas);
      if (!art) return;
      canvas.style.background = "none";
      const opts: ArtOpts = { palette: o.palette, seed: o.seed, mode: o.mode, zoom: o.zoom };
      const still = getProfile() === "reduced" || lowPower();
      // The artwork is soft noise, so a low internal resolution upscaled by CSS looks the same.
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * (o.mode ? 0.6 : 0.35);
      const size = () => {
        const r = canvas.getBoundingClientRect();
        canvas.width = Math.max(2, Math.round(r.width * scale));
        canvas.height = Math.max(2, Math.round(r.height * scale));
      };
      size();
      const mouse: [number, number] = [0.5, 0.5];
      const target: [number, number] = [0.5, 0.5];
      let raf = 0;
      let visible = true;
      const t0 = performance.now();
      let last = 0;
      const loop = (now: number) => {
        // ~30 fps is plenty for slow-flowing art and halves the GPU work.
        if (now - last >= 32) {
          last = now;
          frame();
        } else if (visible && !still) raf = requestAnimationFrame(loop);
      };
      const frame = () => {
        mouse[0] += (target[0] - mouse[0]) * 0.04;
        mouse[1] += (target[1] - mouse[1]) * 0.04;
        if (scrollLinked) {
          const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const want = window.scrollY / max;
          opts.scroll = (opts.scroll ?? 0) + (want - (opts.scroll ?? 0)) * 0.08;
        }
        art.draw(opts, 10 + o.seed * 5 + (performance.now() - t0) / 1000, mouse);
        if (visible && !still) raf = requestAnimationFrame(loop);
      };
      frame();
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !still) raf = requestAnimationFrame(loop);
      });
      io.observe(canvas);
      let pending = false;
      const onScroll = () => {
        // Still mode redraws on scroll, at most once per frame.
        if (!still || pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          opts.scroll = window.scrollY / max;
          frame();
        });
      };
      if (scrollLinked) window.addEventListener("scroll", onScroll, { passive: true });
      const ro = new ResizeObserver(() => {
        size();
        if (still) frame();
      });
      ro.observe(canvas);
      const move = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        target[0] = Math.min(1.2, Math.max(-0.2, (e.clientX - r.left) / r.width));
        target[1] = Math.min(1.2, Math.max(-0.2, (e.clientY - r.top) / r.height));
      };
      if (interactive && !still) window.addEventListener("pointermove", move, { passive: true });
      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("scroll", onScroll);
        // The context is kept: losing it would break a remount on the same canvas.
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, interactive, scrollLinked]);

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} style={{ background: fallback(o.palette) }} />;
}

export function ArtImage({ className = "", w = 640, h = 480, ...o }: ArtOpts & { className?: string; w?: number; h?: number }) {
  const [src, setSrc] = useState<string | null>(null);
  const key = `${o.palette.join()}|${o.seed}|${o.mode}|${o.zoom}|${w}|${h}`;
  useEffect(() => {
    // Bake after load, one per idle period, at reduced size: the soft art upscales invisibly.
    const k = o.mode ? 0.75 : 0.5;
    return idleJob(() =>
      setSrc(bakeArt({ palette: o.palette, seed: o.seed, mode: o.mode, zoom: o.zoom }, Math.max(48, Math.round(w * k)), Math.max(48, Math.round(h * k)))),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <span aria-hidden className={`block bg-cover bg-center transition-opacity duration-700 ${className}`} style={{ backgroundImage: src ? `url(${src})` : fallback(o.palette) }} />
  );
}
