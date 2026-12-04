"use client";
/**
 * Custom cursor (desktop, full motion only): a small dot plus a trailing ring that
 * grows into a labelled bubble over anything with [data-cursor="Label"].
 * The native cursor stays visible, so nothing is lost if this never boots.
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { getProfile } from "@/motion/env";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || getProfile() !== "full") return;
    const d = dot.current!;
    const r = ring.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });
    let current = "";
    const move = (e: PointerEvent) => {
      setOn(true);
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = (e.target as Element | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = t?.dataset.cursor ?? "";
      if (next !== current) {
        current = next;
        setLabel(next);
        gsap.to(r, { scale: next ? 1 : 0.3, opacity: next ? 1 : 0.35, duration: 0.45, ease: "back.out(2)" });
        gsap.to(d, { scale: next ? 0 : 1, duration: 0.3 });
      }
    };
    const leave = () => setOn(false);
    gsap.set(r, { scale: 0.3, opacity: 0.35 });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>
      <div ref={ring} className="absolute top-0 left-0 -mt-12 -ml-12 grid h-24 w-24 place-items-center rounded-full bg-[#ff2e7e] text-center text-[0.8rem] leading-tight font-extrabold text-white shadow-[0_10px_30px_-10px_rgb(255_46_126/0.8)]">
        <span className={`transition-opacity duration-200 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
      <div ref={dot} className="absolute top-0 left-0 -mt-1.5 -ml-1.5 h-3 w-3 rounded-full bg-[var(--color-ink)]" />
    </div>
  );
}
