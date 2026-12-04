"use client";
/**
 * Motion profiles (MOTION_DESIGN_SYSTEM §8).
 * full    — desktop, fine pointer
 * lite    — touch / narrow / low-power / save-data
 * reduced — prefers-reduced-motion or the site "Reduce motion" setting
 */
export type MotionProfile = "full" | "lite" | "reduced";

export const MOTION_STORAGE_KEY = "motion";

export function getProfile(): MotionProfile {
  if (typeof window === "undefined") return "reduced";
  const root = document.documentElement;
  if (root.classList.contains("reduce-motion")) return "reduced";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  const coarse = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const narrow = window.innerWidth < 960;
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
  if (coarse || narrow || lowPower || nav.connection?.saveData) return "lite";
  return "full";
}

export function setReducedPreference(reduced: boolean) {
  const root = document.documentElement;
  try {
    if (reduced) localStorage.setItem(MOTION_STORAGE_KEY, "reduced");
    else localStorage.removeItem(MOTION_STORAGE_KEY);
  } catch {
    /* storage unavailable — preference applies to this page view only */
  }
  root.classList.toggle("reduce-motion", reduced);
  if (reduced) root.classList.remove("motion-ready");
  window.dispatchEvent(new CustomEvent("motion:profile"));
}

/** Inline, render-blocking boot script (kept tiny). See layout.tsx. */
export const motionBootScript = `(function(){try{var d=document.documentElement;var p=null;try{p=localStorage.getItem('${MOTION_STORAGE_KEY}')}catch(e){}if(p==='reduced')d.classList.add('reduce-motion');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r&&p!=='reduced'){d.classList.add('motion-ready');setTimeout(function(){if(!window.__motionBooted)d.classList.add('motion-failsafe')},3500)}}catch(e){}})();`;
