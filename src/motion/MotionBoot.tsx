"use client";
/**
 * Boots the motion layer once per route:
 *  - [data-reveal="rise"]  → batched scroll entrances
 *  - [data-reveal="split"] → kinetic word/line reveal on scroll
 *  - [data-reveal="manual"] → owned by a component (e.g. the hero)
 * Marks window.__motionBooted so the inline failsafe stands down.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "./gsap";
import { getProfile } from "./env";
import { rise, splitReveal } from "./presets";
import { runEffects } from "./effects";

declare global {
  interface Window {
    __motionBooted?: boolean;
  }
}

export function MotionBoot() {
  const pathname = usePathname();

  useEffect(() => {
    window.__motionBooted = true;
    document.documentElement.classList.remove("motion-failsafe");

    const splits: { revert: () => void }[] = [];
    let triggers: ScrollTrigger[] = [];
    let stopEffects: () => void = () => {};

    const revealAll = () => {
      gsap.set("[data-reveal], [data-hero], [data-anim]", { opacity: 1, clearProps: "transform" });
    };

    const setup = () => {
      const profile = getProfile();
      if (profile === "reduced" || !document.documentElement.classList.contains("motion-ready")) {
        revealAll();
        stopEffects = runEffects("reduced");
        return;
      }

      stopEffects = runEffects(profile);

      // Anything already visible at load animates now — a "top 88%" start that sits a few
      // pixels below scroll 0 would otherwise never fire until the user scrolls.
      const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.95;
      const splitBy = (el: HTMLElement) => (el.dataset.splitBy as "words" | "lines") ?? "words";

      // Headings marked "split" now rise as a whole: keeps the brand gradient continuous across words.
      const rises = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal="rise"], [data-reveal="split"]'));
      const risesNow = rises.filter(inView);
      if (risesNow.length) rise(risesNow, profile, { delay: 0.15 });
      const risesLater = rises.filter((el) => !risesNow.includes(el));
      triggers = risesLater.length
        ? ScrollTrigger.batch(risesLater, {
            start: "top 88%",
            once: true,
            onEnter: (els) => rise(els, profile),
          })
        : [];

      document.querySelectorAll<HTMLElement>('[data-reveal="split-words"]').forEach((el) => {
        if (inView(el)) {
          splitReveal(el, profile, { by: splitBy(el) }).then((s) => s && splits.push(s));
          return;
        }
        const t = ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            splitReveal(el, profile, { by: splitBy(el) }).then(
              (s) => s && splits.push(s),
            );
          },
        });
        triggers.push(t);
      });

      // Anything already scrolled past on load (e.g. deep links) is shown immediately.
      requestAnimationFrame(() => ScrollTrigger.refresh());
      // Web fonts change line breaks and therefore trigger positions.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    };

    // Yield one task + frame so streamed page segments finish hydrating before
    // we touch their DOM (prevents hydration attribute mismatches).
    // A single task was not always enough on long pages (About, Home): wait for the browser to go
    // idle, which happens after React's hydration work, with a short cap so motion never stalls.
    let raf = 0;
    let idle = 0;
    const ric = window.requestIdleCallback;
    const timer = window.setTimeout(() => {
      const go = () => (raf = requestAnimationFrame(setup));
      if (ric) idle = ric(go, { timeout: 400 });
      else window.setTimeout(go, 120);
    }, 0);

    const onProfile = () => {
      triggers.forEach((t) => t.kill());
      stopEffects();
      revealAll();
    };
    window.addEventListener("motion:profile", onProfile);

    return () => {
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback?.(idle);
      cancelAnimationFrame(raf);
      window.removeEventListener("motion:profile", onProfile);
      triggers.forEach((t) => t.kill());
      stopEffects();
      splits.forEach((s) => s.revert());
    };
  }, [pathname]);

  return null;
}
