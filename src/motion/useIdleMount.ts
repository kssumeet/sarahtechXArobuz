"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { getProfile, type MotionProfile } from "./env";

const subscribe = (cb: () => void) => {
  window.addEventListener("resize", cb);
  window.addEventListener("motion:profile", cb);
  return () => {
    window.removeEventListener("resize", cb);
    window.removeEventListener("motion:profile", cb);
  };
};

/** The current motion profile (null during SSR/hydration). */
export function useMotionProfile(): MotionProfile | null {
  return useSyncExternalStore(subscribe, getProfile, () => null);
}

/**
 * True once the page has loaded and the main thread is idle — used to mount
 * heavy WebGL so it never competes with first paint / LCP.
 */
export function useIdleMount(enabled = true) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const go = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      const run = () => !cancelled && setReady(true);
      if (ric) ric(run, { timeout: 2500 });
      else window.setTimeout(run, 600);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", go);
    };
  }, [enabled]);
  return ready;
}
