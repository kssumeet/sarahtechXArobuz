"use client";
/**
 * Site-wide custom cursor (v16q). Desktop with a fine pointer and full motion only; the native
 * cursor stays visible, so nothing is lost if this never boots.
 * - a small dot plus a soft trailing ring
 * - over any link or button the ring swells a little
 * - over [data-cursor="Label"] it becomes a labelled bubble; links that open a new tab get "Visit"
 * - hidden over text fields so typing isn't obscured
 */
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { getProfile } from "@/motion/env";

type Mode = "idle" | "hover" | "label" | "off";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || getProfile() !== "full") return;
    const d = dot.current!;
    const r = ring.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3.out" });
    const look: Record<Mode, { ring: gsap.TweenVars; dot: gsap.TweenVars }> = {
      idle: { ring: { scale: 0.34, opacity: 0.3 }, dot: { scale: 1, opacity: 1 } },
      hover: { ring: { scale: 0.55, opacity: 0.45 }, dot: { scale: 0.6, opacity: 1 } },
      label: { ring: { scale: 1, opacity: 1 }, dot: { scale: 0, opacity: 1 } },
      off: { ring: { scale: 0.2, opacity: 0 }, dot: { scale: 0, opacity: 0 } },
    };
    let mode: Mode = "idle";
    let text = "";
    const move = (e: PointerEvent) => {
      setOn(true);
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as Element | null;
      const tagged = t?.closest?.("[data-cursor]") as HTMLElement | null;
      const link = t?.closest?.("a, button, [role=button], label, summary") as HTMLElement | null;
      const field = t?.closest?.("input, textarea, select, [contenteditable=true]");
      const nextText = tagged?.dataset.cursor ?? (link?.getAttribute("target") === "_blank" ? "Visit" : "");
      const next: Mode = field ? "off" : nextText ? "label" : link ? "hover" : "idle";
      if (next !== mode || nextText !== text) {
        mode = next;
        text = nextText;
        setLabel(nextText);
        gsap.to(r, { ...look[next].ring, duration: 0.4, ease: "back.out(2)", overwrite: "auto" });
        gsap.to(d, { ...look[next].dot, duration: 0.25, overwrite: "auto" });
      }
    };
    const leave = () => setOn(false);
    const down = () => gsap.to(r, { scale: "-=0.08", duration: 0.15, yoyo: true, repeat: 1 });
    gsap.set(r, look.idle.ring);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}>
      <div ref={ring} className="absolute top-0 left-0 -mt-12 -ml-12 grid h-24 w-24 place-items-center rounded-full text-center text-[0.82rem] leading-tight font-extrabold text-white shadow-[0_10px_30px_-10px_rgb(255_46_126/0.8)]" style={{ background: "linear-gradient(140deg, #ff5a36, #ff2e7e 50%, #7b2cff)" }}>
        <span className={`transition-opacity duration-200 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
      <div ref={dot} className="absolute top-0 left-0 -mt-1.5 -ml-1.5 h-3 w-3 rounded-full bg-[#1d0b36] ring-2 ring-white" />
    </div>
  );
}
