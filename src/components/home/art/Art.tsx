"use client";
/**
 * ArtCanvas: live, slowly flowing artwork that bends toward the pointer. Pauses off-screen;
 * renders one still frame under reduced motion; CSS gradient if WebGL is unavailable.
 * ArtImage: a baked still of the same artwork (cheap enough to use many times).
 */
import { useEffect, useRef, useState } from "react";
import { getProfile } from "@/motion/env";
import { bakeArt, createArt, type ArtOpts } from "./gl";

const fallback = (p: ArtOpts["palette"]) => `radial-gradient(120% 90% at 20% 15%, ${p[3]} 0%, transparent 55%), radial-gradient(100% 80% at 85% 80%, ${p[2]} 0%, transparent 60%), linear-gradient(135deg, ${p[0]}, ${p[1]})`;

export function ArtCanvas({ className = "", interactive = true, scrollLinked = false, ...o }: ArtOpts & { className?: string; interactive?: boolean; scrollLinked?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = `${o.palette.join()}|${o.seed}|${o.mode}|${o.zoom}`;

  useEffect(() => {
    const canvas = ref.current!;
    const art = createArt(canvas);
    if (!art) return;
    canvas.style.background = "none";
    const opts: ArtOpts = { palette: o.palette, seed: o.seed, mode: o.mode, zoom: o.zoom };
    const still = getProfile() === "reduced";
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * (o.mode ? 1 : 0.6);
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
    const frame = () => {
      mouse[0] += (target[0] - mouse[0]) * 0.04;
      mouse[1] += (target[1] - mouse[1]) * 0.04;
      if (scrollLinked) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const want = window.scrollY / max;
        opts.scroll = (opts.scroll ?? 0) + (want - (opts.scroll ?? 0)) * 0.08;
      }
      art.draw(opts, 10 + o.seed * 5 + (performance.now() - t0) / 1000, mouse);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    frame();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const onScroll = () => {
      if (still) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        opts.scroll = window.scrollY / max;
        frame();
      }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, interactive, scrollLinked]);

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} style={{ background: fallback(o.palette) }} />;
}

export function ArtImage({ className = "", w = 640, h = 480, ...o }: ArtOpts & { className?: string; w?: number; h?: number }) {
  const [src, setSrc] = useState<string | null>(null);
  const key = `${o.palette.join()}|${o.seed}|${o.mode}|${o.zoom}|${w}|${h}`;
  useEffect(() => {
    const id = requestAnimationFrame(() => setSrc(bakeArt({ palette: o.palette, seed: o.seed, mode: o.mode, zoom: o.zoom }, w, h)));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (
    <span aria-hidden className={`block bg-cover bg-center transition-opacity duration-700 ${className}`} style={{ backgroundImage: src ? `url(${src})` : fallback(o.palette) }} />
  );
}
