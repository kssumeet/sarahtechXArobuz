"use client";
/** Story wrapper: chapter rail, and the mascot's eyes following the visitor. */
import { useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { BuildChapter, GrowthChapter, LaunchChapter, NoiseChapter, SparkChapter, type LaunchItem, type Milestone } from "./Chapters";

const RAIL = [
  { id: "ch-noise", n: "01", t: "The noise" },
  { id: "ch-spark", n: "02", t: "The spark" },
  { id: "ch-build", n: "03", t: "The build" },
  { id: "ch-launch", n: "04", t: "The launch" },
  { id: "ch-growth", n: "05", t: "The growth" },
];

export function StoryChapters({ launch, milestones, total }: { launch: LaunchItem[]; milestones: Milestone[]; total: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useScene(root, (profile, q, el) => {
    RAIL.forEach((c, i) => {
      ScrollTrigger.create({
        trigger: `#${c.id}`,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(i),
      });
    });
    ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 45%", onLeave: () => setActive(-1), onLeaveBack: () => setActive(-1) });

    // chapters switched to their tall "live" layout before this ran
    requestAnimationFrame(() => ScrollTrigger.refresh());

    if (profile !== "full") return;
    // pupils look at the pointer
    const pupils = q("[data-pupil]").map((p) => ({ el: p, x: gsap.quickTo(p, "x", { duration: 0.4 }), y: gsap.quickTo(p, "y", { duration: 0.4 }) }));
    const move = (e: PointerEvent) => {
      pupils.forEach((p) => {
        const r = p.el.getBoundingClientRect();
        if (!r.width) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const a = Math.atan2(dy, dx);
        const d = Math.min(1, Math.hypot(dx, dy) / 300);
        p.x(Math.cos(a) * 18 * d);
        p.y(Math.sin(a) * 22 * d);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  });

  return (
    <div ref={root} className="relative">
      <nav aria-label="Story chapters" className={`fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${active < 0 ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <ol className="flex flex-col items-end gap-3">
          {RAIL.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === i ? "step" : undefined} className="group flex items-center gap-3 rounded-full bg-white/85 py-1.5 pr-2 pl-3 text-[0.8125rem] font-semibold text-[#0b1530] shadow-[0_6px_20px_-12px_rgb(11_21_48/0.5)] backdrop-blur">
                <span className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-500 ${active === i ? "max-w-40 opacity-100" : "max-w-0 opacity-0 group-hover:max-w-40 group-hover:opacity-100"}`}>{c.t}</span>
                <span className={`grid h-7 w-7 place-items-center rounded-full font-display text-[0.75rem] font-extrabold tabular-nums transition-colors ${active === i ? "bg-[#2a45e8] text-white" : "bg-[#e3e5eb]"}`}>{c.n}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <NoiseChapter />
      <SparkChapter />
      <BuildChapter />
      <LaunchChapter items={launch} />
      <GrowthChapter milestones={milestones} total={total} />
    </div>
  );
}
