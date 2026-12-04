"use client";
/**
 * "Invisible → unforgettable": the homepage as one illustrated story.
 * Prologue · 01 The noise · 02 The spark · 03 The build · 04 The launch · 05 The growth · Finale
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";
import { Chapter, useChapter } from "./Chapter";
import { Mascot, MascotParts } from "./Mascot";

const PAPER = "#f3f4f8";
const GREY = "#e3e5eb";
const BLUE = "#2a45e8";
const INK = "#0b1530";

export type LaunchItem = { slug: string; client: string; src: string };
export type Milestone = { client: string; value: string; label: string };

/* ============================================================ PROLOGUE */
export function Prologue() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (_p, q) => {
    const tl = gsap.timeline({ defaults: { ease: "signal" }, delay: 0.1 });
    tl.fromTo(q("[data-p-line]"), { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.12 })
      .fromTo(q("[data-p-dot]"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 1.4, ease: "elastic.out(1, 0.45)" }, 0.5)
      .fromTo(q("[data-p-note]"), { opacity: 0, x: 30, rotate: 8 }, { opacity: 1, x: 0, rotate: 0, duration: 0.9 }, 1.1)
      .fromTo(q("[data-p-arrow]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 1.2)
      .fromTo(q("[data-p-fade]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.0);
    // as you start scrolling, the world gets noisier: the page greys out under the dot
    gsap.to(root.current, { backgroundColor: GREY, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={root} aria-labelledby="prologue-title" data-theme="paper" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16" style={{ backgroundColor: PAPER }}>
      <div className="container-grid w-full items-center gap-y-12">
        <div className="col-span-full lg:col-span-7">
          <p data-anim data-p-fade className="t-label text-[#2a45e8]">
            Sarahtech · a short story about growth
          </p>
          <h1 id="prologue-title" className="mt-6 font-display text-[clamp(3rem,1.2rem+7vw,8.5rem)] leading-[0.92] font-extrabold tracking-[-0.05em] text-[#0b1530]">
            <span className="mask-line">
              <span data-anim data-p-line className="block">
                This is
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-p-line className="block">
                your brand.
              </span>
            </span>
          </h1>
          <p data-anim data-p-fade className="mt-8 max-w-[38ch] text-[clamp(1.0625rem,1rem+0.4vw,1.375rem)] leading-relaxed text-[#4a5573]">
            Small. Brilliant. Very easy to miss. Scroll to see what happens when it finds the right team.
          </p>
          <div data-anim data-p-fade className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="flex items-center gap-3 font-semibold text-[#0b1530]">
              <span aria-hidden className="relative block h-9 w-[22px] rounded-full border-2 border-[#0b1530]/50">
                <span className="scroll-dot absolute top-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#0b1530]" />
              </span>
              Scroll to follow the story
            </span>
            <Link href="/contact" className="font-semibold text-[#2a45e8] underline decoration-2 underline-offset-[6px]">
              Skip to the happy ending →
            </Link>
          </div>
        </div>
        <div className="relative col-span-full grid min-h-[16rem] place-items-center lg:col-span-5">
          <span data-anim data-p-dot className="relative block h-16 w-16 rounded-full bg-[#2bd9a8] shadow-[0_0_0_10px_rgb(43_217_168/0.15),0_0_60px_10px_rgb(43_217_168/0.35)] md:h-20 md:w-20">
            <span className="story-ripple absolute inset-0 rounded-full border-2 border-[#2bd9a8]" />
            <span className="story-ripple story-ripple-2 absolute inset-0 rounded-full border-2 border-[#2bd9a8]" />
          </span>
          <div data-anim data-p-note className="absolute top-[8%] right-[4%] flex items-start gap-1 text-[#0b1530] md:right-[10%]">
            <svg aria-hidden viewBox="0 0 120 90" className="mt-6 h-16 w-24 -scale-x-100">
              <path data-p-arrow d="M8 10 C 50 6, 96 30, 100 78 M84 64 L100 80 L112 62" pathLength={1} strokeDasharray="1" fill="none" stroke="#0b1530" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="rotate-[4deg] rounded-full bg-white px-4 py-2 font-display text-[1rem] font-extrabold shadow-[0_10px_30px_-14px_rgb(11_21_48/0.5)]">that’s you</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================= 01 THE NOISE */
const shouts = ["SALE!", "NEW", "50% OFF", "BUY NOW", "LIMITED", "#1", "FREE", "HOT"];

function NoiseField() {
  return (
    <div className="absolute inset-[-20%] flex -rotate-[8deg] justify-center gap-4 md:gap-6">
      {Array.from({ length: 7 }, (_, c) => (
        <div key={c} data-col className="flex w-[34vw] shrink-0 flex-col gap-4 sm:w-[22vw] md:gap-6 lg:w-[14vw]" style={{ marginTop: `${(c % 3) * -6}rem` }}>
          {Array.from({ length: 9 }, (_, r) => {
            const k = (c * 9 + r) % 11;
            return (
              <div key={r} data-post className="rounded-[18px] bg-white/80 p-3 shadow-[0_6px_20px_-12px_rgb(11_21_48/0.3)]">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-[#c9ccd6]" />
                  <span className="h-2 w-16 rounded-full bg-[#d5d8e0]" />
                </div>
                <div className="mt-3 grid aspect-[4/3] place-items-center rounded-[12px] bg-[#d9dce4] font-display text-[clamp(0.9rem,0.6rem+0.8vw,1.4rem)] font-extrabold text-[#a3a8b6]">
                  {k % 3 === 0 ? shouts[(c + r) % shouts.length] : ""}
                </div>
                <span className="mt-3 block h-2 w-[80%] rounded-full bg-[#d5d8e0]" />
                <span className="mt-2 block h-2 w-[55%] rounded-full bg-[#dfe1e8]" />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function NoiseChapter() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, (tl, q) => {
    q("[data-col]").forEach((col, i) => {
      tl.fromTo(col, { yPercent: i % 2 ? -4 : 6 }, { yPercent: i % 2 ? -34 : -22 - i * 2, duration: 10 }, 0);
    });
    tl.fromTo(q("[data-post]"), { opacity: 0.35 }, { opacity: 1, duration: 4, stagger: { each: 0.02, from: "random" } }, 0.2);
    const dot = q("[data-n-dot]");
    tl.fromTo(dot, { attr: { r: 40 }, fill: "#2bd9a8" }, { attr: { r: 16 }, fill: "#9aa0ad", duration: 6 }, 2);
    tl.fromTo(q("[data-n-glow]"), { opacity: 0.45, attr: { r: 120 } }, { opacity: 0, attr: { r: 30 }, duration: 4 }, 2);
    tl.fromTo(q("[data-n-label]"), { opacity: 1 }, { opacity: 0, duration: 1.5 }, 5);
    // the dot gets jostled by the crowd
    tl.to(dot, { x: 14, y: -10, duration: 0.6, yoyo: true, repeat: 5, ease: "sine.inOut" }, 3);
  });

  return (
    <Chapter
      scope={root}
      id="ch-noise"
      num="01"
      name="The noise"
      len={340}
      bg={GREY}
      backdrop={<NoiseField />}
      capClass="text-[#0b1530] bg-gradient-to-t from-[#e3e5eb] via-[#e3e5eb]/95 to-transparent lg:bg-gradient-to-r lg:via-[#e3e5eb]/90"
      lines={[
        <>Every day, your customers scroll past thousands of brands.</>,
        <>Same posts. Same promises. Same noise.</>,
        <>
          Most brands vanish in it. <span className="text-[#8a90a0]">Maybe yours too.</span>
        </>,
      ]}
      canvas={
        <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <circle data-n-glow cx="500" cy="500" r="120" fill="#2bd9a8" opacity="0" />
          <circle data-n-dot cx="500" cy="500" r="16" fill="#9aa0ad" />
          <g data-n-label opacity="0">
            <rect x="560" y="380" width="210" height="64" rx="32" fill="#ffffff" />
            <text x="665" y="422" textAnchor="middle" className="font-display" fontSize="30" fontWeight="800" fill={INK}>
              still you?
            </text>
          </g>
        </svg>
      }
    />
  );
}

/* ======================================================= 02 THE SPARK */
const nodes = ["Audience", "Insight", "Story", "Channels", "Numbers"].map((label, i) => {
  const a = (-90 + i * 72) * (Math.PI / 180);
  return { label, x: Math.round(500 + 330 * Math.cos(a)), y: Math.round(500 + 330 * Math.sin(a)) };
});

export function SparkChapter() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, (tl, q, _p, el) => {
    tl.fromTo(el, { backgroundColor: GREY }, { backgroundColor: PAPER, duration: 2 }, 0);
    const dot = q("[data-s-dot]");
    tl.fromTo(dot, { attr: { r: 16 }, fill: "#9aa0ad" }, { attr: { r: 48 }, fill: "#2bd9a8", duration: 1.6, ease: "back.out(2)" }, 0.4);
    q("[data-s-ripple]").forEach((r, i) => {
      tl.fromTo(r, { scale: 1, opacity: 0.7 }, { scale: 5, opacity: 0, duration: 2, svgOrigin: "500 500" }, 1.4 + i * 0.5);
    });
    q("[data-s-line]").forEach((l, i) => tl.fromTo(l, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 3 + i * 0.55));
    q("[data-s-node]").forEach((n, i) => tl.fromTo(n, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2.5)", svgOrigin: `${nodes[i].x} ${nodes[i].y}` }, 3.6 + i * 0.55));
    tl.fromTo(q("[data-s-ring]"), { opacity: 0 }, { opacity: 1, duration: 1 }, 6.6);
    tl.fromTo(q("[data-s-web]"), { rotate: -6 }, { rotate: 0, duration: 10, svgOrigin: "500 500" }, 0);
  });

  return (
    <Chapter
      scope={root}
      id="ch-spark"
      num="02"
      name="The spark"
      len={380}
      bg={PAPER}
      capClass="text-[#0b1530]"
      lines={[
        <>Then someone asks the right questions.</>,
        <>
          Who is it <span className="text-[#2a45e8]">really</span> for? Why should they care? Where do they hang out?
        </>,
        <>
          That’s strategy: <span className="text-[#2a45e8]">connecting the dots</span> before spending a dollar.
        </>,
      ]}
      canvas={
        <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
          <g data-s-web>
            <polygon data-s-ring points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke="#2a45e8" strokeWidth="4" strokeDasharray="10 14" opacity="1" />
            {nodes.map((n) => (
              <line key={n.label} data-s-line x1="500" y1="500" x2={n.x} y2={n.y} pathLength={1} strokeDasharray="1" stroke="#2a45e8" strokeWidth="8" strokeLinecap="round" />
            ))}
            {nodes.map((n, i) => (
              <g key={n.label} data-s-node>
                <circle cx={n.x} cy={n.y} r="34" fill={["#2a45e8", "#ffb547", "#2bd9a8", "#0b1530", "#2a45e8"][i]} />
                <rect x={n.x - 95} y={n.y + (n.y > 500 ? 48 : -110)} width="190" height="60" rx="30" fill="#ffffff" stroke="#0b1530" strokeWidth="3" />
                <text x={n.x} y={n.y + (n.y > 500 ? 88 : -70)} textAnchor="middle" className="font-display" fontSize="30" fontWeight="800" fill={INK}>
                  {n.label}
                </text>
              </g>
            ))}
          </g>
          <circle data-s-ripple cx="500" cy="500" r="40" fill="none" stroke="#2bd9a8" strokeWidth="6" opacity="0" />
          <circle data-s-ripple cx="500" cy="500" r="40" fill="none" stroke="#2bd9a8" strokeWidth="6" opacity="0" />
          <circle data-s-dot cx="500" cy="500" r="48" fill="#2bd9a8" />
        </svg>
      }
    />
  );
}

/* ======================================================= 03 THE BUILD */
export function BuildChapter() {
  const root = useRef<HTMLElement>(null);
  useChapter(root, (tl, q) => {
    tl.fromTo(q("[data-m-body]"), { scale: 0.18, fill: "#2bd9a8" }, { scale: 1, fill: BLUE, duration: 2, ease: "back.out(1.3)", svgOrigin: "500 480" }, 0.4);
    q("[data-eye]").forEach((eye, i) =>
      tl.fromTo(eye, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.6, ease: "back.out(3)", svgOrigin: i ? "580 430" : "420 430" }, 2.5 + i * 0.15),
    );
    tl.fromTo(q("[data-m-smile]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8 }, 3);
    tl.fromTo(q("[data-m-square]"), { x: -700, y: 520, rotate: -200, opacity: 0 }, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1.6, ease: "back.out(1.4)", svgOrigin: "315 705" }, 3.8);
    tl.fromTo(q("[data-m-quarter]"), { x: 640, y: -560, rotate: 120, opacity: 0 }, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1.6, ease: "back.out(1.4)", svgOrigin: "735 255" }, 4.6);
    tl.fromTo(q("[data-m-star]"), { scale: 0, rotate: -360 }, { scale: 1, rotate: 0, duration: 1.2, ease: "back.out(2)", svgOrigin: "790 710" }, 5.5);
    tl.fromTo(q("[data-m-squiggle]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 6.1);
    tl.fromTo(q("[data-m-swatch]"), { y: 160, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "back.out(2.5)", stagger: 0.25 }, 6.6);
    tl.fromTo(q("[data-b-tag]"), { scale: 0, rotate: -30, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: "back.out(2.5)", stagger: 0.3 }, 7.4);
  });

  const tags = [
    { t: "logo", cls: "top-[2%] left-[4%] bg-white text-[#0b1530] -rotate-6" },
    { t: "colour", cls: "top-[46%] -right-[2%] bg-[#0b1530] text-white rotate-6" },
    { t: "voice", cls: "bottom-[4%] left-[10%] bg-[#2bd9a8] text-[#0b1530] rotate-3" },
  ];

  return (
    <Chapter
      scope={root}
      id="ch-build"
      num="03"
      name="The build"
      len={400}
      bg={PAPER}
      capClass="text-[#0b1530]"
      lines={[
        <>Next, it gets a face.</>,
        <>
          Shape. Colour. Type. A voice that sounds like <span className="text-[#2a45e8]">nobody else.</span>
        </>,
        <>A brand people recognise in half a second, and like a little more each time.</>,
      ]}
      canvas={
        <>
          <Mascot className="absolute inset-0 h-full w-full" id="build" />
          {tags.map((g) => (
            <span key={g.t} data-b-tag className={`absolute rounded-full px-4 py-2 font-display text-[clamp(0.8rem,0.6rem+0.5vw,1.05rem)] font-extrabold shadow-[0_10px_24px_-12px_rgb(11_21_48/0.5)] ${g.cls}`}>
              {g.t}
            </span>
          ))}
        </>
      }
    />
  );
}

/* ====================================================== 04 THE LAUNCH */
const spots = [
  { l: 10, t: 14, r: -9 },
  { l: 50, t: 2, r: 4 },
  { l: 90, t: 13, r: 8 },
  { l: 100, t: 50, r: -5 },
  { l: 89, t: 88, r: 6 },
  { l: 50, t: 100, r: -4 },
  { l: 10, t: 86, r: 9 },
  { l: 0, t: 50, r: -7 },
];
const channels = [
  { t: "Social", l: 30, t2: 28, c: "#2bd9a8" },
  { t: "Search", l: 72, t2: 30, c: "#ffb547" },
  { t: "Ads", l: 78, t2: 70, c: "#ffffff" },
  { t: "Web", l: 26, t2: 72, c: "#ffb547" },
  { t: "Content", l: 50, t2: 84, c: "#2bd9a8" },
];

export function LaunchChapter({ items }: { items: LaunchItem[] }) {
  const root = useRef<HTMLElement>(null);
  useChapter(root, (tl, q) => {
    const canvas = q("[data-canvas]")[0];
    tl.fromTo(q("[data-l-mascot]"), { scale: 1 }, { scale: 0.46, duration: 1.4, ease: "power2.inOut", svgOrigin: "0 0" }, 0.2);
    tl.fromTo(q("[data-l-burst]"), { scale: 0, opacity: 0.9 }, { scale: 3.2, opacity: 0, duration: 1.4, svgOrigin: "500 500" }, 1.3);
    q("[data-l-card]").forEach((card, i) => {
      const s = spots[i % spots.length];
      tl.fromTo(
        card,
        { x: () => canvas.offsetWidth * (0.5 - s.l / 100), y: () => canvas.offsetHeight * (0.5 - s.t / 100), scale: 0.1, rotate: s.r * -5, opacity: 0 },
        { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, duration: 2, ease: "power3.out" },
        1.5 + i * 0.14,
      );
      tl.to(card, { y: i % 2 ? -18 : 14, rotate: -s.r * 0.5, duration: 4 }, 6);
    });
    q("[data-l-chan]").forEach((chip, i) => {
      const c = channels[i];
      tl.fromTo(
        chip,
        { x: () => canvas.offsetWidth * (0.5 - c.l / 100), y: () => canvas.offsetHeight * (0.5 - c.t2 / 100), scale: 0, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 1.4, ease: "back.out(1.8)" },
        3.6 + i * 0.25,
      );
    });
  });

  return (
    <Chapter
      scope={root}
      id="ch-launch"
      num="04"
      name="The launch"
      len={420}
      bg={PAPER}
      capClass="text-[#0b1530]"
      lines={[
        <>Then it goes out into the world.</>,
        <>
          Social, search, ads, web, content: <span className="text-[#2a45e8]">everywhere your people already are.</span>
        </>,
        <>Real launches for real brands. Tap any of them for the full story.</>,
      ]}
      canvas={
        <>
          <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
            <circle data-l-burst cx="500" cy="500" r="220" fill="none" stroke="#2bd9a8" strokeWidth="10" opacity="0" />
            <g transform="translate(500 500)">
              <g data-l-mascot transform="scale(0.46)">
                <g transform="translate(-500 -500)">
                  <MascotParts id="launch" />
                </g>
              </g>
            </g>
          </svg>
          {items.slice(0, spots.length).map((it, i) => {
            const s = spots[i];
            return (
              <Link
                key={it.slug}
                href={`/work/${it.slug}`}
                data-l-card
                aria-label={`${it.client} case study`}
                className="group absolute z-10 block w-[27%] -translate-x-1/2 -translate-y-1/2 lg:w-[25%]"
                style={{ left: `${s.l}%`, top: `${s.t}%` }}
              >
                <span style={{ rotate: `${s.r}deg` }} className="block overflow-hidden rounded-[14px] border-[5px] border-white bg-white shadow-[0_18px_40px_-18px_rgb(11_21_48/0.6)] transition-transform duration-500 ease-[var(--ease-snap)] group-hover:scale-110 md:rounded-[18px] md:border-[7px]">
                  <span className="relative block aspect-square">
                    <Image src={it.src} alt="" fill sizes="(min-width: 960px) 14vw, 25vw" className="object-cover" />
                  </span>
                  <span className="block truncate px-1 pt-1.5 pb-0.5 text-center font-display text-[clamp(0.6rem,0.45rem+0.4vw,0.875rem)] font-extrabold text-[#0b1530]">{it.client}</span>
                </span>
              </Link>
            );
          })}
          {channels.map((c) => (
            <span
              key={c.t}
              data-l-chan
              aria-hidden
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0b1530] px-3 py-1 font-display text-[clamp(0.7rem,0.5rem+0.5vw,1rem)] font-extrabold text-[#0b1530] shadow-[3px_3px_0_#0b1530]"
              style={{ left: `${c.l}%`, top: `${c.t2}%`, background: c.c }}
            >
              {c.t}
            </span>
          ))}
        </>
      }
    />
  );
}

/* ====================================================== 05 THE GROWTH */
const P = [
  { x: 300, y: 720 },
  { x: 620, y: 450 },
  { x: 900, y: 140 },
];
const GROWTH_PATH = "M40 930 C 160 920, 220 770, 300 720 S 520 560, 620 450 S 800 210, 900 140 S 965 95, 990 80";

export function GrowthChapter({ milestones, total }: { milestones: Milestone[]; total: number }) {
  const root = useRef<HTMLElement>(null);
  useChapter(root, (tl, q, _p, el) => {
    tl.fromTo(el, { backgroundColor: PAPER }, { backgroundColor: BLUE, duration: 2.6 }, 4.2);
    tl.fromTo(q("[data-capbox]"), { color: INK }, { color: "#ffffff", duration: 1.4 }, 4.8);
    tl.fromTo(q("[data-g-axis]"), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.2);
    tl.fromTo(q("[data-g-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 6.5 }, 0.6);
    tl.fromTo(q("[data-g-rider]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.6);
    tl.to(q("[data-g-rider]"), { motionPath: { path: q("[data-g-path]")[0] as unknown as SVGPathElement, start: 0, end: 1 }, duration: 6.5 }, 0.6);
    [0.27, 0.6, 0.9].forEach((f, i) => {
      const at = 0.6 + 6.5 * f;
      tl.fromTo(q(`[data-g-pin="${i}"]`), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)", svgOrigin: `${P[i].x} ${P[i].y}` }, at);
      tl.fromTo(q(`[data-g-card="${i}"]`), { opacity: 0, y: 30, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(2)" }, at + 0.15);
    });
  });

  const cardPos = ["left-[26%] top-[78%]", "left-[4%] top-[38%]", "left-[36%] top-[3%]"];

  return (
    <Chapter
      scope={root}
      id="ch-growth"
      num="05"
      name="The growth"
      len={400}
      bg={BLUE}
      theme="ink"
      capClass="text-white"
      lines={[
        <>And then people start to notice.</>,
        <>Clicks become leads. Leads become customers. Customers tell their friends.</>,
        <>
          {total} brands have made this journey with us <span className="text-[#2bd9a8]">so far.</span>
        </>,
      ]}
      canvas={
        <>
          <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
            <g data-g-axis opacity="1" stroke="#8fa5ff" strokeWidth="3" strokeDasharray="4 14" strokeLinecap="round">
              {[250, 500, 750].map((y) => (
                <line key={y} x1="20" y1={y} x2="980" y2={y} />
              ))}
            </g>
            <path data-g-path d={GROWTH_PATH} fill="none" stroke="none" />
            <path data-g-line d={GROWTH_PATH} pathLength={1} strokeDasharray="1" fill="none" stroke={INK} strokeWidth="34" strokeLinecap="round" />
            <path data-g-line d={GROWTH_PATH} pathLength={1} strokeDasharray="1" fill="none" stroke="#2bd9a8" strokeWidth="18" strokeLinecap="round" />
            {P.map((p, i) => (
              <g key={i} data-g-pin={i}>
                <circle cx={p.x} cy={p.y} r="26" fill="#ffffff" stroke={INK} strokeWidth="8" />
              </g>
            ))}
            <g data-g-rider transform="translate(990,80)">
              <g transform="matrix(0.2,0,0,0.2,-100,-118)">
                <MascotParts id="rider" body="#2bd9a8" />
              </g>
            </g>
          </svg>
          {milestones.slice(0, 3).map((m, i) => (
            <div key={m.client} data-g-card={i} className={`absolute z-10 w-[44%] rounded-[16px] bg-white p-3 text-[#0b1530] shadow-[6px_6px_0_#0b1530] md:p-4 lg:w-[40%] ${cardPos[i]}`}>
              <p className="font-display text-[clamp(1.25rem,0.8rem+1.6vw,2.4rem)] leading-none font-extrabold tracking-[-0.03em]">{m.value}</p>
              <p className="mt-1 text-[clamp(0.7rem,0.55rem+0.4vw,0.9rem)] leading-snug font-semibold">
                {m.label} · <span className="text-[#2a45e8]">{m.client}</span>
              </p>
            </div>
          ))}
        </>
      }
    />
  );
}

/* ============================================================ FINALE */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (_p, q) => {
    gsap.fromTo(q("[data-f-line]"), { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: 1.1, ease: "signal", stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.fromTo(q("[data-f-mascot]"), { opacity: 0, scale: 0.4, rotate: -20 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.6, ease: "elastic.out(1, 0.5)", scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
    gsap.fromTo(q("[data-f-fade]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "signal", scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
    gsap.to(q("[data-f-mascot]"), { y: -14, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  return (
    <section ref={root} aria-labelledby="finale-title" data-theme="ink" className="relative overflow-hidden pt-[var(--space-section)] pb-[calc(var(--space-section)*1.2)] text-white" style={{ backgroundColor: BLUE }}>
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-grid relative items-center gap-y-12">
        <div className="col-span-full lg:col-span-8">
          <p data-anim data-f-fade className="t-label text-[#2bd9a8]">
            The end. Or rather, your beginning.
          </p>
          <h2 id="finale-title" className="mt-6 font-display text-[clamp(2.75rem,1rem+6.6vw,7.5rem)] leading-[0.94] font-extrabold tracking-[-0.05em]">
            <span className="mask-line">
              <span data-anim data-f-line className="block">
                Your brand is
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-f-line className="block">
                still a dot?
              </span>
            </span>
            <span className="mask-line">
              <span data-anim data-f-line className="block text-[#2bd9a8]">
                Let’s change that.
              </span>
            </span>
          </h2>
          <p data-anim data-f-fade className="mt-8 max-w-[40ch] text-[clamp(1.0625rem,1rem+0.35vw,1.3125rem)] leading-relaxed text-white/90">
            Book a free 60-minute strategy call. We’ll look at where you are today and sketch the story from here.
          </p>
          <div data-anim data-f-fade className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-mint">
              Book a strategy call <ArrowRight size={18} className="btn-arrow" />
            </Link>
            <Link href="/work" className="btn btn-ghost-light">
              Read the client stories
            </Link>
          </div>
        </div>
        <div className="col-span-full flex justify-center lg:col-span-4">
          <div data-anim data-f-mascot className="w-[min(70vw,22rem)]">
            <Mascot className="h-auto w-full" id="finale" body="#2bd9a8" />
          </div>
        </div>
      </div>
    </section>
  );
}
