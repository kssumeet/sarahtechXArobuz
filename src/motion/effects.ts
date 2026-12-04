"use client";
/**
 * Page effects layer, booted by MotionBoot on every route.
 *  [data-hero="pill|line|fade|tile|badge"] → hero entrance timeline
 *  [data-depth="n"]      → pointer parallax inside [data-pointer-scope] (desktop only)
 *  [data-parallax="px"]  → scroll parallax (desktop only)
 *  [data-count]          → number count-up when scrolled into view
 *  [data-draw]           → line that draws with scroll
 *  [data-clip]           → image unmask on scroll
 *  [data-magnetic], .btn-primary → button drifts toward the cursor (desktop only)
 *  [data-spotlight]      → cursor-following glow (CSS reads --mx / --my)
 *  [data-progress]       → page scroll progress bar
 * Returns a cleanup function.
 */
import { gsap, ScrollTrigger } from "./gsap";
import type { MotionProfile } from "./env";

export function runEffects(profile: MotionProfile): () => void {
  const cleanups: (() => void)[] = [];
  const triggers: ScrollTrigger[] = [];
  const $ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
  const full = profile === "full";

  /* ---------------- reduced: show everything, final values ---------------- */
  if (profile === "reduced") {
    gsap.set("[data-hero]", { opacity: 1, clearProps: "transform,clipPath" });
    return () => {};
  }

  /* ---------------------------- hero entrance ---------------------------- */
  const hero = $("[data-hero]");
  if (hero.length) {
    const tl = gsap.timeline({ defaults: { ease: "signal" }, delay: 0.1 });
    tl.fromTo('[data-hero="pill"]', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
      .fromTo('[data-hero="line"]', { opacity: 0, yPercent: 105 }, { opacity: 1, yPercent: 0, duration: 0.9, stagger: 0.09 }, "-=0.25")
      .fromTo(
        '[data-hero="tile"]',
        { opacity: 0, clipPath: "inset(18% 18% 18% 18% round 20px)", scale: 1.08 },
        { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 20px)", scale: 1, duration: 1.1, stagger: 0.1, clearProps: "clipPath" },
        "-=0.75",
      )
      .fromTo('[data-hero="fade"]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, "-=0.9")
      .fromTo('[data-hero="badge"]', { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "snap", stagger: 0.12 }, "-=0.4");
    cleanups.push(() => tl.kill());
  }

  /* ---------------------- pointer parallax (desktop) ---------------------- */
  if (full) {
    $("[data-pointer-scope]").forEach((scope) => {
      const layers = Array.from(scope.querySelectorAll<HTMLElement>("[data-depth]")).map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        d: Number(el.dataset.depth) || 1,
      }));
      const move = (e: PointerEvent) => {
        const r = scope.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach((l) => {
          l.x(px * l.d * 22);
          l.y(py * l.d * 22);
        });
      };
      const leave = () => layers.forEach((l) => (l.x(0), l.y(0)));
      scope.addEventListener("pointermove", move);
      scope.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        scope.removeEventListener("pointermove", move);
        scope.removeEventListener("pointerleave", leave);
      });
    });

    /* ------------------------- scroll parallax ------------------------- */
    $("[data-parallax]").forEach((el) => {
      const dist = Number(el.dataset.parallax) || 60;
      const tw = gsap.fromTo(
        el,
        { y: dist * 0.5 },
        { y: -dist * 0.5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
      );
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    });

    /* ----------------------------- magnetic ----------------------------- */
    // v16q: every primary button is magnetic site-wide, plus anything marked [data-magnetic]
    $("[data-magnetic], .btn-primary").forEach((el) => {
      const qx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const qy = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        qx(gsap.utils.clamp(-10, 10, (e.clientX - r.left - r.width / 2) * 0.3));
        qy(gsap.utils.clamp(-8, 8, (e.clientY - r.top - r.height / 2) * 0.4));
      };
      const leave = () => (qx(0), qy(0));
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }

  /* ------------------------------ count-up ------------------------------ */
  $("[data-count]").forEach((el) => {
    const final = el.textContent ?? "";
    const m = final.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] ?? "").length;
    const grouped = num.includes(",");
    el.setAttribute("aria-label", final);
    const fmt = (v: number) => {
      const n = decimals ? v.toFixed(decimals) : Math.round(v).toString();
      return pre + (grouped ? Number(n).toLocaleString("en-US") : n) + post;
    };
    const obj = { v: 0 };
    el.textContent = fmt(0);
    const t = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(obj, { v: target, duration: 1.8, ease: "power3.out", onUpdate: () => (el.textContent = fmt(obj.v)) }),
    });
    triggers.push(t);
    cleanups.push(() => (el.textContent = final));
  });

  /* ------------------------------- draw line ------------------------------- */
  $("[data-draw]").forEach((el) => {
    const tw = gsap.fromTo(
      el,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", transformOrigin: "left center", scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: 0.5 } },
    );
    if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
  });

  /* ------------------------------ image unmask ------------------------------ */
  const clips = $("[data-clip]");
  if (clips.length) {
    gsap.set(clips, { clipPath: "inset(10% 10% 10% 10% round 24px)" });
    triggers.push(
      ...ScrollTrigger.batch(clips, {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.1, ease: "signal", stagger: 0.1, clearProps: "clipPath" }),
      }),
    );
  }

  /* ------------------------------ spotlight ------------------------------ */
  const spot = (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointermove", spot, { passive: true });
  cleanups.push(() => document.removeEventListener("pointermove", spot));

  /* --------------------------- scroll progress --------------------------- */
  $("[data-progress]").forEach((el) => {
    const tw = gsap.fromTo(
      el,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", transformOrigin: "left center", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
    );
    if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
  });

  return () => {
    triggers.forEach((t) => t.kill());
    cleanups.forEach((c) => c());
  };
}
