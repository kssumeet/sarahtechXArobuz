"use client";
/**
 * The ONLY module that imports gsap directly (lint-enforced).
 * Core + ScrollTrigger + CustomEase load with the app; SplitText is loaded on
 * demand via `loadSplitText()`.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import { easeCurves } from "./tokens";

let registered = false;

export function registerMotion() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, CustomEase, MotionPathPlugin, useGSAP);
  for (const [name, curve] of Object.entries(easeCurves)) CustomEase.create(name, curve);
  gsap.defaults({ ease: "signal", duration: 0.48 });
  if (process.env.NODE_ENV !== "production") Object.assign(window, { __ST: ScrollTrigger, __gsap: gsap });
  registered = true;
}

registerMotion();

type SplitTextModule = typeof import("gsap/SplitText");
let splitTextPromise: Promise<SplitTextModule["SplitText"]> | null = null;

/** Dynamic import — SplitText only ships when a split reveal is on the page. */
export function loadSplitText() {
  splitTextPromise ??= import("gsap/SplitText").then((m) => {
    gsap.registerPlugin(m.SplitText);
    return m.SplitText;
  });
  return splitTextPromise;
}

type DraggableModule = typeof import("gsap/Draggable");
let draggablePromise: Promise<DraggableModule["Draggable"]> | null = null;

/** Dynamic import — Draggable + Inertia only ship where something can be thrown around. */
export function loadDraggable() {
  draggablePromise ??= Promise.all([import("gsap/Draggable"), import("gsap/InertiaPlugin")]).then(([d, i]) => {
    gsap.registerPlugin(d.Draggable, i.InertiaPlugin);
    return d.Draggable;
  });
  return draggablePromise;
}

export { gsap, ScrollTrigger, useGSAP };
