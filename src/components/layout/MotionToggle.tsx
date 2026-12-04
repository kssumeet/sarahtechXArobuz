"use client";
import { useSyncExternalStore } from "react";
import { setReducedPreference } from "@/motion/env";

const subscribe = (cb: () => void) => {
  window.addEventListener("motion:profile", cb);
  return () => window.removeEventListener("motion:profile", cb);
};
const getSnapshot = () => document.documentElement.classList.contains("reduce-motion");
const getServerSnapshot = () => false;

/** Site-level "Reduce motion" switch (MOTION_DESIGN_SYSTEM §8). */
export function MotionToggle() {
  const reduced = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={reduced}
      onClick={() => setReducedPreference(!reduced)}
      className="t-small inline-flex min-h-11 items-center gap-3 text-[var(--text-muted)] hover:text-[var(--text)]"
    >
      <span
        aria-hidden
        className="relative inline-block h-5 w-9 border border-[var(--line-strong)] transition-colors"
        style={{ background: reduced ? "var(--signal)" : "transparent" }}
      >
        <span
          className="absolute top-1/2 h-3 w-3 -translate-y-1/2 transition-[left] duration-[240ms]"
          style={{ left: reduced ? "calc(100% - 15px)" : "3px", background: reduced ? "var(--signal-contrast)" : "var(--text-muted)" }}
        />
      </span>
      Reduce motion
    </button>
  );
}
