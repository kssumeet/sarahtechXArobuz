"use client";
/**
 * Homepage growth story (v16p): one real Arobuz case study (Amariz) in a compact frosted panel.
 * The three published results count up once when the panel comes into view; no pinning.
 * Only the figures published in the case study are used (no invented curve or timeline).
 */
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import RemoteImage from "@/components/ui/RemoteImage";
import { getCaseStudy } from "@/content/arobuz/caseStudies";
import { F, H2, Kicker } from "./ArtHome";
import { ArrowRight } from "@/components/ui/Icons";
import { IconArrowUp } from "@/components/ui/InfoIcons";

const COLORS = ["#ff5a36", "#ff2e7e", "#7b2cff"];

export function GrowthStory({ n }: { n: string }) {
  const root = useRef<HTMLElement>(null);
  const cs = getCaseStudy("amariz");
  const beats = (cs?.results ?? [])
    .filter((r) => r.value)
    .slice(0, 3)
    .map((r) => {
      const v = r.value ?? "";
      return { label: r.label ?? "", num: parseFloat(v.replace(/[^\d.]/g, "")) || 0, plus: v.trim().startsWith("+") };
    });

  useScene(root, (_profile, q) => {
    const nums = q("[data-num]");
    const tiles = q("[data-stat]");
    gsap.from(tiles, { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    nums.forEach((el, i) => {
      const o = { v: 0 };
      gsap.to(o, { v: beats[i]?.num ?? 0, duration: 1.4, delay: i * 0.12, ease: "power2.out", onUpdate: () => (el.textContent = String(Math.round(o.v))), scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    });
  });

  if (!cs || !beats.length) return null;
  const img = cs.coverImage?.src;

  return (
    <section ref={root} id="story" aria-labelledby="story-title" data-theme="paper">
      <div data-panel className={`${F} grid items-center gap-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] md:gap-8`}>
        <div>
          <Kicker n={n} icon={<IconArrowUp size={14} />}>
            A growth story
          </Kicker>
          <h2 id="story-title" className={`${H2} mt-3`}>
            How {cs.client} <span className="grad-text">grew online.</span>
          </h2>
          <p className="mt-2 text-[0.95rem] text-[var(--text-muted)]">A new website for the art-supplies sister brand of DOMS India, built by the Arobuz team.</p>
          <Link href={`/work/${cs.slug}`} className="btn btn-primary mt-5">
            Read the case study <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
          {img && (
            <div data-stat className="relative hidden overflow-hidden rounded-[20px] ring-1 ring-[var(--line)] sm:block">
              <RemoteImage src={img} alt={`${cs.client} artist essentials`} fill sizes="(min-width: 600px) 220px, 90vw" className="object-cover" />
            </div>
          )}
          {beats.map((b, i) => (
            <div key={b.label} data-stat className="rounded-[18px] bg-white p-3 ring-1 ring-[var(--line)] sm:rounded-[20px] sm:p-4">
              <span className="hidden h-8 w-8 place-items-center rounded-full text-white sm:grid" style={{ background: COLORS[i] }}>
                <IconArrowUp size={14} />
              </span>
              <p className="font-display text-[1.55rem] sm:mt-3 sm:text-[clamp(2rem,1.4rem+1.6vw,2.8rem)] leading-none font-extrabold tracking-[-0.04em]" style={{ color: COLORS[i] }}>
                {b.plus ? "+" : ""}
                <span data-num>{b.num}</span>%
              </p>
              <p className="mt-1.5 text-[0.74rem] leading-snug font-semibold sm:text-[0.86rem]">{b.label}</p>
            </div>
          ))}
          <p className="col-span-3 text-[0.72rem] text-[var(--text-muted)] sm:col-span-4">Figures as published in Arobuz’s {cs.client} case study.</p>
        </div>
      </div>
    </section>
  );
}
