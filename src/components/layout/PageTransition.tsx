"use client";
/**
 * Page transition (v16q). The app template re-mounts on every navigation, so this plays on each
 * in-app page change, but never on the first load (that would delay the first paint).
 * A brand-gradient curtain sweeps up off the screen, then the new page fades in.
 * Skipped entirely for reduced motion.
 */
import { useEffect, useRef } from "react";
import { gsap } from "@/motion/gsap";
import { getProfile } from "@/motion/env";

let firstLoad = true;

export function PageTransition() {
  const curtain = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    if (getProfile() === "reduced") return;
    const el = curtain.current;
    const main = document.getElementById("main");
    if (!el) return;
    const tl = gsap.timeline();
    tl.set(el, { display: "block", yPercent: 0 })
      .to(el, { yPercent: -100, duration: 0.65, ease: "power3.inOut" })
      .set(el, { display: "none" });
    if (main) tl.fromTo(main, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "opacity" }, 0.2);
    return () => {
      tl.kill();
      gsap.set(el, { display: "none" });
      if (main) gsap.set(main, { clearProps: "opacity" });
    };
  }, []);

  return (
    <div ref={curtain} aria-hidden data-curtain className="pointer-events-none fixed inset-0 z-[80] hidden" style={{ background: "linear-gradient(140deg, #ff5a36, #ff2e7e 50%, #7b2cff)" }}>
      <span className="absolute inset-0 grid place-items-center font-display text-[clamp(2rem,1rem+3vw,3.5rem)] font-extrabold tracking-[-0.03em] text-white">Sarahtech</span>
    </div>
  );
}
