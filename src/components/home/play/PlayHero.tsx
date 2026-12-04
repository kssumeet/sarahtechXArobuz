"use client";
/**
 * Homepage hero: a bright blue stage with oversized type, a live work "capsule"
 * set into the headline, and throwable stat stickers (desktop).
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useEffect, useRef, useState } from "react";
import { gsap, loadDraggable } from "@/motion/gsap";
import { getProfile } from "@/motion/env";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";

export type HeroTile = { src: string; alt: string; client: string };
type Stat = { value: string; label: string };

export function PlayHero({ tiles, views, leads, brands, logos }: { tiles: HeroTile[]; views: Stat; leads: Stat; brands: Stat; logos: string[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Cycle the work capsule (paused for reduced motion and when the tab is hidden).
  useEffect(() => {
    if (tiles.length < 2 || getProfile() === "reduced") return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % tiles.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [tiles.length]);

  useScene(root, (profile, q) => {
    const full = profile === "full";
    const panel = q("[data-panel]")[0];

    /* ---- entrance ---- */
    const tl = gsap.timeline({ defaults: { ease: "signal" }, delay: 0.05 });
    tl.fromTo(panel, { clipPath: "inset(5% 4% 5% 4% round 56px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.25, ease: "signalInOut", clearProps: "clipPath" })
      .fromTo(q("[data-line]"), { opacity: 0, yPercent: 115, rotate: 4 }, { opacity: 1, yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.11 }, 0.35)
      .fromTo(q("[data-capsule]"), { opacity: 0, scale: 0, rotate: -25 }, { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: "elastic.out(1, 0.6)" }, 0.85)
      .fromTo(q("[data-underline] path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 1.05)
      .fromTo(q("[data-fade]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.9)
      .fromTo(
        q("[data-sticker]"),
        { opacity: 0, scale: 0.2, rotate: (i) => [-40, 35, -25, 30][i % 4] },
        { opacity: 1, scale: 1, rotate: 0, duration: 1.4, ease: "elastic.out(1, 0.55)", stagger: 0.12 },
        1.0,
      )
      .add(() => {
        // idle float, each sticker on its own rhythm
        q("[data-sticker]").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 10 : -12, duration: 2.6 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      });

    /* ---- slow orbit decoration ---- */
    gsap.to(q("[data-orbit]"), { rotate: 360, duration: 60, ease: "none", repeat: -1 });

    /* ---- scroll exit: stage recedes, stickers scatter at different speeds ---- */
    gsap.to(panel, {
      scale: 0.94,
      borderRadius: 48,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(q("[data-copy]"), { yPercent: -14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    q("[data-depth]").forEach((el) => {
      const d = Number(el.dataset.depth) || 1;
      gsap.to(el, { yPercent: -40 * d, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    });

    if (!full) return;

    /* ---- pointer parallax on the sticker layer ---- */
    const layers = q("[data-sway]").map((el) => ({
      x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
      d: Number(el.dataset.sway) || 1,
    }));
    const move = (e: PointerEvent) => {
      const r = panel.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => (l.x(px * l.d * 34), l.y(py * l.d * 34)));
    };
    panel.addEventListener("pointermove", move);

    /* ---- throwable stickers ---- */
    let killed = false;
    let draggables: { kill: () => void }[] = [];
    loadDraggable().then((Draggable) => {
      if (killed) return;
      draggables = Draggable.create(q("[data-drag]"), {
        type: "x,y",
        bounds: panel,
        inertia: true,
        zIndexBoost: true,
        onPress() {
          gsap.to(this.target, { scale: 1.08, rotate: gsap.utils.random(-8, 8), duration: 0.35, ease: "snap" });
          q("[data-hint]").forEach((h) => gsap.to(h, { opacity: 0, scale: 0.6, duration: 0.3 }));
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, rotate: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        },
      });
    });

    return () => {
      killed = true;
      panel.removeEventListener("pointermove", move);
      draggables.forEach((d) => d.kill());
    };
  });

  return (
    <section ref={root} aria-labelledby="hero-title" data-theme="paper" className="px-2 pt-[4.5rem] md:px-3 md:pt-[5.25rem]">
      <div
        data-panel
        className="grain relative isolate flex min-h-[calc(100svh-5.5rem)] flex-col overflow-hidden rounded-[28px] bg-[#2a45e8] text-white will-change-transform md:rounded-[40px]"
      >
        {/* decoration */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-1/3 -left-1/4 h-[90%] w-[70%] rounded-full bg-[#5b74ff] opacity-60 blur-[120px]" />
          <div className="absolute -right-[12%] -bottom-[38%] h-[80vmin] w-[80vmin] rounded-full bg-[#2bd9a8] opacity-90" />
          <div className="absolute -right-[12%] -bottom-[38%] h-[80vmin] w-[80vmin] rounded-full [background:radial-gradient(circle_at_30%_30%,rgb(255_255_255/0.45),transparent_55%)]" />
          <div data-orbit className="absolute top-[8%] right-[6%] h-[62vmin] w-[62vmin] rounded-full border border-white/20">
            <span className="absolute top-1/2 -left-2 h-4 w-4 rounded-full bg-[#ffb547]" />
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-white" />
          </div>
        </div>

        <div data-copy className="relative z-10 flex flex-1 flex-col justify-center px-5 pt-14 pb-10 sm:px-10 md:px-14 lg:px-20 lg:pt-20">
          <p data-anim data-fade className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white/12 px-4 py-2 text-[0.875rem] font-semibold backdrop-blur-sm">
            <span className="ping-soft relative h-2 w-2 rounded-full bg-[#2bd9a8]" />
            Growth marketing studio · USA
          </p>

          <h1 id="hero-title" className="mt-7 max-w-[13ch] font-display text-[clamp(2.5rem,1rem+5.6vw,6.75rem)] leading-[0.98] font-extrabold tracking-[-0.045em] lg:max-w-none">
            <span className="mask-line">
              <span data-anim data-line className="block">
                We make brands
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-line className="block whitespace-nowrap">
                <span
                  data-anim
                  data-capsule
                  className="relative mr-[0.18em] inline-block h-[0.8em] w-[1.35em] translate-y-[0.06em] overflow-hidden rounded-full bg-white/20 align-baseline ring-[3px] ring-white/80 sm:w-[1.75em]"
                >
                  {tiles.map((t, i) => (
                    <Image
                      key={t.src}
                      src={t.src}
                      alt=""
                      fill
                      priority={i === 0}
                      sizes="200px"
                      className="object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-signal)]"
                      style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.25)" }}
                    />
                  ))}
                </span>
                impossible
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-line className="block">
                to{" "}
                <span className="relative inline-block text-[#2bd9a8]">
                  scroll past.
                  <svg data-underline aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-0 h-[0.18em] w-full overflow-visible">
                    <path d="M4 14 C 60 4, 140 4, 296 10" pathLength={1} strokeDasharray="1" fill="none" stroke="#ffb547" strokeWidth="7" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>
          <p className="sr-only">Now showing: {tiles[active]?.client} project.</p>

          <p data-anim data-fade className="mt-8 max-w-[40ch] text-[clamp(1.0625rem,1rem+0.35vw,1.3125rem)] leading-relaxed text-white/90">
            Strategy, creative, tech and performance under one roof, so more people notice you, remember you and pick you.
          </p>
          <div data-anim data-fade className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-mint">
              Book a strategy call <ArrowRight size={18} className="btn-arrow" />
            </Link>
            <Link href="/work" className="btn btn-ghost-light">
              See our work
            </Link>
          </div>

          {/* stickers: inline on small screens, scattered and throwable on desktop */}
          <div className="mt-12 flex flex-wrap items-start gap-4 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[40%]">
            <div data-depth="0.6" data-sway="1.2" className="lg:pointer-events-auto lg:absolute lg:top-[16%] lg:left-[22%]">
              <div data-anim data-sticker>
                <div data-drag className="lg:cursor-grab lg:active:cursor-grabbing">
                  <div className="grid h-36 w-36 -rotate-6 place-items-center rounded-full bg-[#2bd9a8] text-center text-[#0b1530] shadow-[0_24px_50px_-18px_rgb(11_21_48/0.55)] lg:h-48 lg:w-48">
                    <span>
                      <span data-count className="block font-display text-[2.4rem] leading-none font-extrabold tracking-tight lg:text-[3.25rem]">
                        {views.value}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] font-semibold lg:text-[0.9375rem]">{views.label}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div data-depth="1.1" data-sway="2" className="lg:pointer-events-auto lg:absolute lg:top-[46%] lg:left-[54%]">
              <div data-anim data-sticker>
                <div data-drag className="lg:cursor-grab lg:active:cursor-grabbing">
                  <div className="rotate-[5deg] rounded-[26px] bg-[#ffb547] px-6 py-5 text-[#0b1530] shadow-[0_24px_50px_-18px_rgb(11_21_48/0.55)]">
                    <span data-count className="block font-display text-[2rem] leading-none font-extrabold tracking-tight lg:text-[2.6rem]">
                      {leads.value}
                    </span>
                    <span className="mt-1.5 block text-[0.875rem] font-semibold">{leads.label}</span>
                  </div>
                </div>
              </div>
            </div>
            <div data-depth="0.8" data-sway="1.5" className="lg:pointer-events-auto lg:absolute lg:top-[68%] lg:left-[8%]">
              <div data-anim data-sticker>
                <div data-drag className="lg:cursor-grab lg:active:cursor-grabbing">
                  <div className="flex -rotate-3 items-center gap-3 rounded-full bg-white py-2.5 pr-5 pl-2.5 text-[#0b1530] shadow-[0_24px_50px_-18px_rgb(11_21_48/0.55)]">
                    <span className="flex -space-x-2.5">
                      {logos.slice(0, 3).map((src) => (
                        <span key={src} className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-white">
                          <Image src={src} alt="" fill sizes="36px" className="scale-150 object-contain" />
                        </span>
                      ))}
                    </span>
                    <span className="text-[0.875rem] leading-tight font-semibold">
                      <strong className="font-display text-[1.05rem] font-extrabold">{brands.value}</strong> {brands.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div data-hint aria-hidden className="hidden lg:absolute lg:top-[8%] lg:left-[62%] lg:block">
              <div data-anim data-sticker>
                <span className="inline-block rotate-6 rounded-full bg-[#0b1530] px-4 py-2 text-[0.8125rem] font-semibold text-white">✦ go on, throw us around</span>
              </div>
            </div>
          </div>
        </div>

        <div data-anim data-fade className="relative z-10 flex items-center justify-between gap-6 border-t border-white/15 px-5 py-5 text-[0.875rem] font-medium text-white/80 sm:px-10 md:px-14 lg:px-20">
          <span className="flex items-center gap-3">
            <span aria-hidden className="relative block h-8 w-[18px] rounded-full border-2 border-white/60">
              <span className="scroll-dot absolute top-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white" />
            </span>
            Scroll to explore
          </span>
          <span className="hidden sm:block">SEO · Paid ads · Social · Web · Content</span>
        </div>
      </div>
    </section>
  );
}
