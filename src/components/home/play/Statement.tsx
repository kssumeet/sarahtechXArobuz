"use client";
/**
 * A statement that "inks in" word by word as you scroll, with highlight chips
 * that slap on, followed by playful stat tiles that tilt toward the pointer.
 */
import { Fragment, useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";

type Part = string | { hl: string; tone: "blue" | "mint" | "butter" };
export type StatTile = { value: string; label: string };

const LEAD: Part[] = [
  "Most marketing gets scrolled past. We build brands people",
  { hl: "notice,", tone: "blue" },
  { hl: "remember", tone: "mint" },
  "and",
  { hl: "choose,", tone: "butter" },
  "by joining up strategy, creative, tech and performance in one team.",
];

const chip = {
  blue: { bg: "#2a45e8", fg: "#ffffff", rot: "-2deg" },
  mint: { bg: "#2bd9a8", fg: "#0b1530", rot: "1.5deg" },
  butter: { bg: "#ffb547", fg: "#0b1530", rot: "-1deg" },
};

const tileStyle = [
  { cls: "md:col-span-5 md:row-span-2 bg-[#2a45e8] text-white", num: "text-[clamp(4rem,2rem+7vw,8.5rem)]", shape: "ring" },
  { cls: "md:col-span-7 bg-[#2bd9a8] text-[#0b1530]", num: "text-[clamp(3rem,1.8rem+4vw,5.5rem)]", shape: "dots" },
  { cls: "md:col-span-3 bg-[#ffb547] text-[#0b1530]", num: "text-[clamp(2.75rem,1.8rem+3vw,4.5rem)]", shape: "arc" },
  { cls: "md:col-span-4 bg-[#0b1530] text-white", num: "text-[clamp(2.75rem,1.8rem+3vw,4.5rem)]", shape: "spark" },
] as const;

function Shape({ kind }: { kind: (typeof tileStyle)[number]["shape"] }) {
  const common = "pointer-events-none absolute";
  if (kind === "ring")
    return (
      <svg aria-hidden data-spin viewBox="0 0 200 200" className={`${common} -right-16 -bottom-16 h-72 w-72 opacity-90`}>
        <circle cx="100" cy="100" r="80" fill="none" stroke="#2bd9a8" strokeWidth="26" strokeDasharray="60 22" />
      </svg>
    );
  if (kind === "dots")
    return (
      <svg aria-hidden viewBox="0 0 120 60" className={`${common} top-6 right-6 h-16 w-32 opacity-60`}>
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} cx={10 + (i % 6) * 20} cy={10 + Math.floor(i / 6) * 20} r="5" fill="#0b1530" />
        ))}
      </svg>
    );
  if (kind === "arc")
    return (
      <svg aria-hidden viewBox="0 0 100 100" className={`${common} -top-6 -right-6 h-28 w-28`}>
        <path d="M0 100 A100 100 0 0 1 100 0 L100 100 Z" fill="#ffffff" opacity="0.55" />
      </svg>
    );
  return (
    <svg aria-hidden data-spin viewBox="0 0 100 100" className={`${common} top-5 right-5 h-14 w-14`}>
      <path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="#2bd9a8" />
    </svg>
  );
}

export function Statement({ stats }: { stats: StatTile[] }) {
  const root = useRef<HTMLElement>(null);
  const plain = LEAD.map((p) => (typeof p === "string" ? p : p.hl)).join(" ");

  useScene(root, (profile, q) => {
    /* ---- statement inks in with scroll ---- */
    const words = q("[data-w]");
    gsap.set(words, { color: "#c3cadd" });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 78%", end: "bottom 40%", scrub: 0.6 },
    });
    q("[data-w], [data-chip]").forEach((el) => {
      if (el.dataset.w !== undefined) {
        tl.to(el, { color: "#0b1530", duration: 0.3, ease: "none" });
      } else {
        const bg = el.querySelector("[data-chip-bg]");
        const txt = el.querySelector("[data-chip-txt]");
        tl.fromTo(bg, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "back.out(2)" }).fromTo(txt, { color: "#c3cadd" }, { color: el.dataset.fg, duration: 0.3 }, "<0.1");
      }
    });

    /* ---- stat tiles pop in ---- */
    gsap.fromTo(
      q("[data-tile]"),
      { opacity: 0, y: 80, scale: 0.86, rotate: (i) => [-5, 4, -3, 5][i % 4] },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        duration: 1.1,
        ease: "elastic.out(1, 0.75)",
        stagger: 0.1,
        scrollTrigger: { trigger: q("[data-tiles]")[0], start: "top 82%", once: true },
      },
    );
    gsap.to(q("[data-spin]"), { rotate: 360, duration: 24, ease: "none", repeat: -1, transformOrigin: "50% 50%" });

    if (profile !== "full") return;

    /* ---- 3D tilt toward the pointer ---- */
    const offs: (() => void)[] = [];
    q("[data-tile]").forEach((tile) => {
      gsap.set(tile, { transformPerspective: 900 });
      const rx = gsap.quickTo(tile, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(tile, "rotationY", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = tile.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
      };
      const leave = () => (rx(0), ry(0));
      tile.addEventListener("pointermove", move);
      tile.addEventListener("pointerleave", leave);
      offs.push(() => {
        tile.removeEventListener("pointermove", move);
        tile.removeEventListener("pointerleave", leave);
      });
    });
    return () => offs.forEach((o) => o());
  });

  return (
    <section ref={root} aria-labelledby="statement-title" data-theme="paper" className="section pt-8">
      <div className="container-wide">
        <h2 id="statement-title" className="sr-only">
          Why brands work with Sarahtech
        </h2>
        <p className="sr-only">{plain}</p>
        <p
          aria-hidden
          data-statement
          className="max-w-[22ch] font-display text-[clamp(2rem,1.1rem+3.6vw,4.75rem)] leading-[1.08] font-extrabold tracking-[-0.035em] text-[#0b1530] md:max-w-[24ch]"
        >
          {LEAD.map((p, i) =>
            typeof p === "string" ? (
              <Fragment key={i}>
                {p.split(" ").map((w, j) => (
                  <Fragment key={j}>
                    <span data-w>{w}</span>{" "}
                  </Fragment>
                ))}
              </Fragment>
            ) : (
              <Fragment key={i}>
                <span data-chip data-fg={chip[p.tone].fg} className="relative inline-block px-[0.18em]">
                  <span data-chip-bg className="absolute inset-x-0 inset-y-[0.06em] origin-left rounded-[0.22em]" style={{ background: chip[p.tone].bg, rotate: chip[p.tone].rot }} />
                  <span data-chip-txt className="relative" style={{ color: chip[p.tone].fg }}>
                    {p.hl}
                  </span>
                </span>{" "}
              </Fragment>
            ),
          )}
        </p>

        <ul data-tiles className="mt-[var(--space-block)] grid gap-4 md:mt-24 md:grid-cols-12 md:grid-rows-[minmax(15rem,auto)_minmax(15rem,auto)] md:gap-5">
          {stats.slice(0, 4).map((s, i) => {
            const st = tileStyle[i];
            return (
              <li
                key={s.label}
                data-anim
                data-tile
                className={`relative isolate flex min-h-[13rem] flex-col justify-end overflow-hidden rounded-[28px] p-7 will-change-transform md:p-9 ${st.cls}`}
              >
                <Shape kind={st.shape} />
                <p data-count className={`relative font-display leading-[0.9] font-extrabold tracking-[-0.05em] ${st.num}`}>
                  {s.value}
                </p>
                <p className="relative mt-3 max-w-[26ch] text-[1rem] font-semibold opacity-90">{s.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
