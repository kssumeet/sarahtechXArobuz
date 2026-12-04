"use client";
/**
 * Work: three featured projects in an offset collage with scroll parallax, then
 * the full index as giant rows. Hovering a row sweeps colour across it and a
 * preview image follows the cursor. Filter chips narrow the index.
 */
import Link from "next/link";
import { useRef, useState } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowUpRight } from "@/components/ui/Icons";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Clay } from "./Clay";
import type { Work } from "./data";

const sweep = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffd23f", "#00c389"];

export function WorkIndex({ items, filters }: { items: Work[]; filters: string[] }) {
  const root = useRef<HTMLElement>(null);
  const prev = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<string | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const featured = items.slice(0, 3);
  const list = f ? items.filter((w) => w.services.includes(f)) : items;

  useScene(root, (profile, q) => {
    q("[data-feat]").forEach((card, i) => {
      gsap.from(card, { y: 120, rotate: i % 2 ? 6 : -6, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%" } });
      const img = card.querySelector("[data-par]");
      if (img && profile === "full") gsap.fromTo(img, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
    });
    if (profile !== "full" || !window.matchMedia("(pointer: fine)").matches) return;
    const box = prev.current!;
    const x = gsap.quickTo(box, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(box, "y", { duration: 0.6, ease: "power3.out" });
    const r = gsap.quickTo(box, "rotate", { duration: 0.8, ease: "power3.out" });
    let lx = 0;
    const list = q("[data-index]")[0];
    const move = (e: PointerEvent) => {
      const b = list.getBoundingClientRect();
      x(e.clientX - b.left);
      y(e.clientY - b.top);
      r(gsap.utils.clamp(-14, 14, (e.clientX - lx) * 0.6));
      lx = e.clientX;
    };
    list.addEventListener("pointermove", move);
    return () => list.removeEventListener("pointermove", move);
  });

  return (
    <section ref={root} aria-labelledby="work-title" data-theme="paper" className="relative overflow-hidden py-[var(--space-section)]">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="font-display text-[clamp(2.6rem,1.2rem+5vw,7rem)] leading-[0.86] font-extrabold tracking-[-0.055em]">
            Selected
            <br />
            work<sup className="ml-2 align-super text-[0.3em] text-[#ff2e7e]">({items.length})</sup>
          </h2>
          <p className="max-w-[34ch] text-[1.0625rem] text-[var(--text-muted)]">Brands we’ve built, launched and grown: from first logo to 100 leads in a day.</p>
        </div>

        {/* featured collage */}
        <div className="relative mt-14 grid gap-6 md:grid-cols-12">
          <Clay kind="star" color="#ffd23f" size={96} rotate={-10} className="top-[38%] left-[52%] z-20 hidden md:block" />
          {featured.map((w, i) => (
            <Link
              key={w.slug}
              href={`/work/${w.slug}`}
              data-feat
              data-cursor="View case"
              className={`group relative block ${["md:col-span-7 md:row-span-2", "md:col-span-5 md:mt-16", "md:col-span-5 md:col-start-8"][i]}`}
            >
              <span className={`relative block overflow-hidden rounded-[32px] ${["aspect-[5/4]", "aspect-[4/3]", "aspect-[4/3]"][i]}`}>
                <span data-par className="absolute -inset-y-[12%] inset-x-0 block">
                  <Image src={w.img} alt={w.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                </span>
                <span className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {w.services.slice(0, 3).map((s, k) => (
                    <span key={s} className="rounded-full px-3 py-1 text-[0.75rem] font-bold text-white" style={{ background: sweep[(i + k) % sweep.length] }}>
                      {s}
                    </span>
                  ))}
                </span>
              </span>
              <span className="mt-4 flex items-start justify-between gap-4">
                <span>
                  <span className="block font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.4rem)] leading-none font-extrabold tracking-[-0.03em]">{w.client}</span>
                  {w.results[0] && (
                    <span className="mt-2 block text-[0.95rem] text-[var(--text-muted)]">
                      <strong className="grad-text font-display text-[1.15rem] font-extrabold">{w.results[0].value}</strong> {w.results[0].label.toLowerCase()}
                    </span>
                  )}
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* index */}
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-[1.5rem] font-extrabold">The full index</p>
          <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
            {[null, ...filters].map((x) => (
              <button
                key={x ?? "all"}
                type="button"
                aria-pressed={f === x}
                onClick={() => setF(x)}
                className={`min-h-11 rounded-full border-2 px-4 text-[0.875rem] font-bold transition-colors ${f === x ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white" : "border-[var(--color-ink)]/15 hover:border-[var(--color-ink)]"}`}
              >
                {x ?? "All"}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {list.length} projects shown
        </p>
        <div data-index className="relative mt-6" onPointerLeave={() => setHover(null)}>
          <div
            ref={prev}
            aria-hidden
            className={`pointer-events-none absolute top-0 left-0 z-20 -mt-36 -ml-28 hidden h-72 w-56 overflow-hidden rounded-[22px] border-[6px] border-white shadow-[0_30px_60px_-20px_rgb(29_11_54/0.6)] transition-[opacity,scale] duration-300 lg:block ${hover === null ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
          >
            {list.map((w, i) => (
              <Image key={w.slug} src={w.img} alt="" fill sizes="240px" className={`object-cover transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <ol className="border-t-2 border-[var(--color-ink)]">
            {list.map((w, i) => (
              <li key={w.slug} className="border-b-2 border-[var(--color-ink)]">
                <Link
                  href={`/work/${w.slug}`}
                  data-cursor="View"
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden py-5 md:grid-cols-[4rem_1.4fr_1fr_9rem_3rem] md:py-6"
                >
                  <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-y-100" style={{ background: sweep[i % sweep.length] }} />
                  <span className="relative font-display text-[0.95rem] font-extrabold text-[var(--text-muted)] group-hover:text-[var(--color-ink)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="relative font-display text-[clamp(1.5rem,1rem+2vw,3.2rem)] leading-none font-extrabold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-3">{w.client}</span>
                  <span className="relative hidden text-[0.95rem] font-semibold md:block">{w.services.join(" · ")}</span>
                  <span className="relative hidden text-right md:block">
                    {w.results[0] ? (
                      <>
                        <span className="block font-display text-[1.6rem] leading-none font-extrabold">{w.results[0].value}</span>
                        <span className="text-[0.75rem] font-semibold opacity-70">{w.results[0].label}</span>
                      </>
                    ) : null}
                  </span>
                  <span className="relative grid h-11 w-11 place-items-center justify-self-end rounded-full border-2 border-[var(--color-ink)] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[var(--color-ink)] group-hover:text-white">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
