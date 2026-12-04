"use client";
/**
 * Services as big interactive rows: a colour wash floods each row on hover and
 * a sticker with the service icon chases the cursor (desktop).
 */
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";
import { IconBroadcast, IconBrush, IconCode, IconCursor, IconMegaphone, IconSearch, IconSpark, IconTarget, IconTrend } from "@/components/ui/InfoIcons";

export type ServiceRow = { slug: string; name: string; blurb: string };

const icons: Record<string, (p: { size?: number }) => React.ReactNode> = {
  "paid-search-marketing": IconSearch,
  "search-engine-optimization": IconTrend,
  "email-marketing": IconBroadcast,
  "conversion-rate-optimization": IconCursor,
  "social-media-marketing": IconMegaphone,
  "ad-campaign": IconTarget,
  "influencer-marketing": IconSpark,
  "website-design": IconCode,
  "content-marketing": IconBrush,
};
const washes = [
  { bg: "#2a45e8", fg: "#ffffff", chip: "#2bd9a8", chipFg: "#0b1530" },
  { bg: "#2bd9a8", fg: "#0b1530", chip: "#0b1530", chipFg: "#ffffff" },
  { bg: "#ffb547", fg: "#0b1530", chip: "#2a45e8", chipFg: "#ffffff" },
  { bg: "#0b1530", fg: "#ffffff", chip: "#ffb547", chipFg: "#0b1530" },
];

export function ServiceRows({ items }: { items: ServiceRow[] }) {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useScene(root, (profile, q) => {
    gsap.fromTo(q("[data-title-line]"), { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: 1, ease: "signal", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    q("[data-row]").forEach((row) => {
      gsap.fromTo(row.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "signalInOut", scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      gsap.fromTo(row.querySelector("[data-row-inner]"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "signal", scrollTrigger: { trigger: row, start: "top 92%", once: true } });
    });

    if (profile !== "full") return;
    const list = q("[data-rows]")[0];
    const blob = q("[data-chaser]")[0];
    const x = gsap.quickTo(blob, "x", { duration: 0.55, ease: "power3.out" });
    const y = gsap.quickTo(blob, "y", { duration: 0.55, ease: "power3.out" });
    const r = gsap.quickTo(blob, "rotate", { duration: 0.8, ease: "power3.out" });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      const b = list.getBoundingClientRect();
      x(e.clientX - b.left);
      y(e.clientY - b.top);
      r(gsap.utils.clamp(-25, 25, (e.clientX - lastX) * 1.5));
      lastX = e.clientX;
    };
    const enter = () => gsap.to(blob, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" });
    const leave = () => gsap.to(blob, { scale: 0, opacity: 0, duration: 0.35, ease: "power2.in" });
    gsap.set(blob, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 });
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointerleave", leave);
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointerleave", leave);
    };
  });

  const Hovered = hover !== null ? (icons[items[hover]?.slug] ?? IconSpark) : IconSpark;
  const hw = washes[(hover ?? 0) % washes.length];

  return (
    <section ref={root} aria-labelledby="services-title" data-theme="sand" className="section overflow-x-clip">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="services-title" className="font-display text-[clamp(2.5rem,1.2rem+5vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
            <span className="mask-line">
              <span data-anim data-title-line className="block">
                Nine ways
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-title-line className="block text-[#2a45e8]">
                we make noise.
              </span>
            </span>
          </h2>
          <Link href="/services" className="btn btn-secondary">
            All services <ArrowRight size={18} className="btn-arrow" />
          </Link>
        </div>

        <div data-rows className="relative mt-14 md:mt-20">
          <div
            data-chaser
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 hidden h-28 w-28 place-items-center rounded-full shadow-[0_20px_40px_-16px_rgb(11_21_48/0.5)] lg:grid"
            style={{ background: hw.chip, color: hw.chipFg }}
          >
            <Hovered size={40} />
          </div>
          <ul>
          {items.map((s, i) => {
            const w = washes[i % washes.length];
            return (
              <li key={s.slug} data-row className="relative" onPointerEnter={() => setHover(i)}>
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-[var(--line-strong)]" />
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative block overflow-hidden rounded-[22px] focus-visible:outline-offset-[-3px]"
                  style={{ "--wash": w.bg, "--wash-fg": w.fg } as React.CSSProperties}
                >
                  <span aria-hidden className="service-wash absolute inset-0 origin-bottom rounded-[22px] bg-[var(--wash)]" />
                  <span data-anim data-row-inner className="relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 px-3 py-5 transition-colors duration-500 group-hover:text-[var(--wash-fg)] md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:px-6 md:py-6">
                    <span className="font-display text-[0.9375rem] font-bold tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[clamp(1.5rem,1rem+2vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.035em] transition-transform duration-500 ease-[var(--ease-signal)] group-hover:translate-x-3">
                      {s.name}
                    </span>
                    <span className="col-span-full row-start-2 line-clamp-2 max-w-[48ch] text-[0.9375rem] leading-relaxed opacity-75 md:col-span-1 md:col-start-3 md:row-start-1">{s.blurb}</span>
                    <span className="col-start-3 row-start-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-current transition-transform duration-500 ease-[var(--ease-snap)] group-hover:-rotate-45 md:col-start-4 md:h-14 md:w-14">
                      <ArrowRight size={20} />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          </ul>
        </div>
      </div>
    </section>
  );
}
