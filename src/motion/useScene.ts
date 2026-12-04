"use client";
/**
 * Scoped scene hook for component-owned motion.
 * - Elements marked [data-anim] start hidden under .motion-ready (see globals.css)
 *   and are revealed immediately for the reduced profile.
 * - `build` runs inside a gsap.context, so every tween / ScrollTrigger it creates
 *   is reverted on unmount and when the visitor switches to "Reduce motion".
 */
import type { RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { getProfile, type MotionProfile } from "./env";

type Live = Exclude<MotionProfile, "reduced">;
type Select = (sel: string) => HTMLElement[];

export function useScene(
  scope: RefObject<HTMLElement | null>,
  build: (profile: Live, q: Select, root: HTMLElement) => void | (() => void),
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const reveal = () => gsap.set(root.querySelectorAll("[data-anim]"), { opacity: 1, clearProps: "transform" });
      const profile = getProfile();
      if (profile === "reduced" || !document.documentElement.classList.contains("motion-ready")) {
        reveal();
        return;
      }
      const q: Select = (sel) => Array.from(root.querySelectorAll<HTMLElement>(sel));
      let extra: void | (() => void);
      const ctx = gsap.context(() => {
        extra = build(profile, q, root);
      }, root);
      const onProfile = () => {
        extra?.();
        ctx.revert();
        reveal();
      };
      window.addEventListener("motion:profile", onProfile);
      return () => {
        window.removeEventListener("motion:profile", onProfile);
        extra?.();
        ctx.revert();
      };
    },
    { scope, dependencies: deps },
  );
}
