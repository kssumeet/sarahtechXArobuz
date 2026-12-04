"use client";
/**
 * v15 services: a bright "citrus" world. Nine glossy tiles, almost no text (a short name and
 * one line), each tilting in 3D under the cursor, with a big megaphone character calling them out.
 * Also the brands wall for v15: logo tiles on a clean light world with a large waving character.
 */
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Bubble, Person } from "../art/Characters";
import { ArtCanvas } from "../art/Art";
import { palettes } from "../art/gl";
import { LogoWall } from "../art/Scenes";
import { IconCode, IconCursor, IconMail, IconMegaphone, IconPen, IconSearch, IconStar, IconTarget, IconTrend, IconUsers } from "@/components/ui/InfoIcons";
import type { HomeData } from "../award/data";

export const H2 = "font-display text-[clamp(2rem,1.3rem+2.2vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]";
export const KICK = "flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.1em] uppercase";
const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];

const svc: Record<string, { I: typeof IconSearch; short: string; line: string }> = {
  "paid-search-marketing": { I: IconSearch, short: "Paid search", line: "Show up when buyers search." },
  "search-engine-optimization": { I: IconTrend, short: "SEO", line: "Rank higher, for free, for years." },
  "email-marketing": { I: IconMail, short: "Email", line: "Turn subscribers into sales." },
  "conversion-rate-optimization": { I: IconCursor, short: "CRO", line: "More sales from the same traffic." },
  "social-media-marketing": { I: IconMegaphone, short: "Social", line: "Content people stop for." },
  "ad-campaign": { I: IconTarget, short: "Ad campaigns", line: "Ads that pay for themselves." },
  "influencer-marketing": { I: IconStar, short: "Influencers", line: "Voices your buyers trust." },
  "website-design": { I: IconCode, short: "Websites", line: "Sites that sell, not just look nice." },
  "content-marketing": { I: IconPen, short: "Content", line: "Stories that bring buyers in." },
};

export function Tiles({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  useScene(root, (profile, q) => {
    gsap.from(q("[data-tile]"), { y: 80, rotateX: -40, opacity: 0, duration: 0.9, ease: "back.out(1.4)", stagger: { each: 0.06, grid: [3, 3], from: "start" }, scrollTrigger: { trigger: q("[data-grid]")[0], start: "top 80%" } });
    gsap.from(q("[data-shout]"), { x: 120, rotate: 15, opacity: 0, duration: 1, ease: "back.out(1.5)", scrollTrigger: { trigger: root.current, start: "top 60%" } });
    if (profile !== "full") return;
    const offs: (() => void)[] = [];
    q("[data-tile]").forEach((t) => {
      const rx = gsap.quickTo(t, "rotateX", { duration: 0.5, ease: "power3.out" });
      const ry = gsap.quickTo(t, "rotateY", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = t.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 22);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 22);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      t.addEventListener("pointermove", move);
      t.addEventListener("pointerleave", leave);
      offs.push(() => {
        t.removeEventListener("pointermove", move);
        t.removeEventListener("pointerleave", leave);
      });
    });
    return () => offs.forEach((f) => f());
  });

  return (
    <section ref={root} id="services" aria-labelledby="svc-title" data-theme="paper" data-guide="tablet|Pick what you need!" className="relative overflow-clip py-20 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        <ArtCanvas palette={palettes.citrus} seed={5.4} zoom={1} />
        <div className="absolute inset-0 bg-white/20" />
      </div>
      <div className="mx-auto grid w-[calc(100%-1.5rem)] max-w-[1280px] items-center gap-10 sm:w-[calc(100%-3rem)] lg:grid-cols-[1fr_300px]">
        <div>
          <p className={`${KICK} text-[#1d0b36]`}>
            <IconUsers size={15} /> {d.svcs.length} services, one team
          </p>
          <h2 id="svc-title" className={`${H2} mt-3 text-[#1d0b36]`}>
            Everything your growth needs.
          </h2>
          <ul data-grid className="mt-8 grid grid-cols-2 gap-3 [perspective:1200px] sm:gap-4 md:grid-cols-3">
            {d.svcs.map((s, i) => {
              const m = svc[s.slug] ?? { I: IconStar, short: s.name, line: "" };
              return (
                <li key={s.slug} data-tile className="[transform-style:preserve-3d]">
                  <Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-4 shadow-[0_24px_50px_-24px_rgb(29_11_54/0.55)] ring-1 ring-white transition-shadow hover:shadow-[0_34px_60px_-20px_rgb(29_11_54/0.6)] sm:p-5">
                    <span aria-hidden className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-20 blur-xl transition-transform duration-500 group-hover:scale-150" style={{ background: tone[i % tone.length] }} />
                    <span className="relative grid h-14 w-14 place-items-center rounded-2xl text-white shadow-[inset_0_-6px_12px_rgb(0_0_0/0.2),0_12px_24px_-10px_rgb(29_11_54/0.6)] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 sm:h-16 sm:w-16" style={{ background: `linear-gradient(145deg, color-mix(in oklab, ${tone[i % tone.length]} 70%, white), ${tone[i % tone.length]})` }}>
                      <m.I size={28} />
                    </span>
                    <span className="relative mt-4 font-display text-[1.2rem] leading-tight font-extrabold text-[#1d0b36] sm:text-[1.4rem]">{m.short}</span>
                    <span className="relative mt-1 text-[0.85rem] leading-snug text-[#1d0b36]/70">{m.line}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div data-shout className="relative mx-auto hidden w-[260px] lg:block" aria-hidden>
          <Bubble className="-top-6 left-2">We do it all!</Bubble>
          <Person pose="megaphone" flip className="w-full" />
        </div>
      </div>
    </section>
  );
}

export function LogoWorld({ d }: { d: HomeData }) {
  return (
    <section id="brands" aria-labelledby="brands-title" data-theme="paper" data-guide="hide" className="relative overflow-clip py-20 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#fffaf5]" />
      <div className="mx-auto grid w-[calc(100%-1.5rem)] max-w-[1280px] items-center gap-10 sm:w-[calc(100%-3rem)] lg:grid-cols-[280px_1fr]">
        <div className="relative mx-auto hidden w-[240px] lg:block" aria-hidden>
          <Bubble className="-top-8 right-0" tail="right">
            Say hi to the family!
          </Bubble>
          <Person pose="wave" className="w-full" />
        </div>
        <div>
          <p className={`${KICK} text-[#ff2e7e]`}>
            <IconUsers size={15} /> Brands grown by Arobuz
          </p>
          <h2 id="brands-title" className={`${H2} mt-3 text-[#1d0b36]`}>
            100+ brands have already taken flight.
          </h2>
          <div className="mt-8">
            <LogoWall logos={d.logos} />
          </div>
        </div>
      </div>
    </section>
  );
}
