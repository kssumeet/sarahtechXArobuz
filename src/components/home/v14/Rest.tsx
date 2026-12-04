"use client";
/**
 * v14: services as giant type rows (cursor-following project preview), a full-bleed quote
 * stage, a full-screen final call where the whole cast reacts to the cursor, and the guide
 * character that follows the visitor down the page.
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { Bubble, Person } from "../art/Characters";
import { ArtCanvas } from "../art/Art";
import { palettes } from "../art/gl";
import { ArrowRight } from "@/components/ui/Icons";
import { IconCalendar, IconClipboard, IconCode, IconCursor, IconEye, IconMail, IconMegaphone, IconPen, IconQuote, IconSearch, IconStar, IconTarget, IconTrend, IconTrophy, IconUsers, IconX } from "@/components/ui/InfoIcons";
import type { HomeData } from "../award/data";

const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];
const giant = "font-display font-extrabold leading-[0.9] tracking-[-0.05em]";
const svcIcon: Record<string, typeof IconSearch> = {
  "paid-search-marketing": IconSearch,
  "search-engine-optimization": IconTrend,
  "email-marketing": IconMail,
  "conversion-rate-optimization": IconCursor,
  "social-media-marketing": IconMegaphone,
  "ad-campaign": IconTarget,
  "influencer-marketing": IconStar,
  "website-design": IconCode,
  "content-marketing": IconPen,
};

/* -------------------------------------------------------------- SERVICES */
export function ServiceRows({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  useScene(root, (profile, q) => {
    q("[data-srow]").forEach((r) => gsap.from(r.querySelector("[data-sname]"), { yPercent: 110, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: r, start: "top 92%" } }));
    if (profile !== "full") return;
    const prev = q("[data-preview]")[0];
    const x = gsap.quickTo(prev, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(prev, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = root.current!.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    root.current?.addEventListener("pointermove", move);
    return () => root.current?.removeEventListener("pointermove", move);
  });
  const shown = hover !== null ? d.svcs[hover] : null;

  return (
    <section ref={root} id="services" aria-labelledby="svc-title" data-theme="paper" data-guide="tablet|Hover a service to see the work." className="relative py-20 sm:py-28">
      <div className="mx-auto w-[calc(100%-1.5rem)] max-w-[1500px] sm:w-[calc(100%-3rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.1em] text-[#1d0b36] uppercase">
              <IconUsers size={15} /> {d.svcs.length} services, one team
            </p>
            <h2 id="svc-title" className={`${giant} mt-3 max-w-[14ch] text-[clamp(2.4rem,1.4rem+3.6vw,5.6rem)] text-[#1d0b36]`}>
              Everything your growth needs.
            </h2>
          </div>
          <div className="relative hidden w-32 md:block" aria-hidden>
            <Bubble className="-top-8 -left-24" tail="right">
              Pick what you need!
            </Bubble>
            <Person pose="tablet" className="w-full" />
          </div>
        </div>

        <ul className="mt-10 border-t-2 border-[#1d0b36]/20" onPointerLeave={() => setHover(null)}>
          {d.svcs.map((s, i) => {
            const I = svcIcon[s.slug] ?? IconStar;
            return (
              <li key={s.slug} data-srow onPointerEnter={() => setHover(i)} className="border-b-2 border-[#1d0b36]/20">
                <Link href={`/services/${s.slug}`} className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-3 overflow-hidden py-4 sm:gap-6 sm:py-5">
                  <span aria-hidden className="absolute inset-0 origin-left scale-x-0 rounded-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-x-100" style={{ background: tone[i % tone.length] }} />
                  <span className="relative pl-2 font-display text-[0.9rem] font-extrabold text-[#1d0b36]/50 group-hover:text-white sm:pl-4">0{i + 1}</span>
                  <span className="relative min-w-0">
                    <span className="block overflow-clip">
                      <span data-sname className={`${giant} block text-[clamp(1.7rem,0.9rem+3.4vw,5rem)] text-[#1d0b36] transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-white`}>
                        {s.name}
                      </span>
                    </span>
                    <span className="mt-1 line-clamp-2 max-w-[70ch] text-[0.875rem] text-[#1d0b36]/75 group-hover:text-white/90 md:hidden">{s.intro}</span>
                  </span>
                  <span className="relative mr-2 grid h-12 w-12 place-items-center rounded-full bg-[#1d0b36] text-white transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#1d0b36] sm:mr-4 sm:h-16 sm:w-16">
                    <I size={22} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* cursor-following preview of the matching project */}
      <div data-preview aria-hidden className="pointer-events-none absolute top-0 left-0 z-20 hidden md:block">
        <div className={`-translate-x-1/2 -translate-y-[115%] transition-[opacity,scale] duration-300 ${shown?.project ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
          <div className="w-[300px] overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-20px_rgb(29_11_54/0.6)] ring-4 ring-white">
            <div className="relative aspect-[4/3]">{shown?.project && <Image src={shown.project.img} alt="" fill sizes="300px" className="object-cover" />}</div>
            {shown && (
              <div className="p-3">
                <p className="line-clamp-2 text-[0.8rem] leading-snug text-[#1d0b36]/80">{shown.intro}</p>
                {shown.project && <p className="mt-1.5 text-[0.75rem] font-bold text-[#7b2cff]">See it in action: {shown.project.client} →</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- QUOTES */
export function Quotes({ d }: { d: HomeData }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = d.voices.length;
  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const v = d.voices[i];
  if (!v) return null;
  return (
    <section id="clients" aria-labelledby="quotes-title" data-theme="ink" data-guide="wave|They said it, not us!" className="relative overflow-clip py-20 sm:py-28" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <ArtCanvas palette={palettes.candy} seed={6.1} zoom={1.1} />
        <div className="absolute inset-0 bg-[#1d0b36]/25" />
      </div>
      <div className="mx-auto grid w-[calc(100%-1.5rem)] max-w-[1400px] items-center gap-10 text-white sm:w-[calc(100%-3rem)] lg:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-2 text-[0.8125rem] font-bold tracking-[0.1em] text-[#ffd23f] uppercase">
            <IconQuote size={15} /> What Arobuz clients say
          </p>
          <h2 id="quotes-title" className="sr-only">
            What Arobuz clients say
          </h2>
          <span aria-hidden className="mt-2 block font-display text-[6rem] leading-[0.6] font-extrabold text-[#ffd23f]">
            “
          </span>
          <blockquote key={i} aria-live="polite" className="quote-in max-w-[30ch] font-display text-[clamp(1.4rem,1rem+1.3vw,2.3rem)] leading-[1.15] font-extrabold tracking-[-0.03em]">
            {v.quote}
          </blockquote>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p key={`n${i}`} className="quote-in">
              <span className="block text-[1.05rem] font-bold">{v.name}</span>
              <span className="text-[0.9rem] text-white/70">{v.role}</span>
            </p>
            <div className="flex items-center gap-2">
              {d.voices.map((x, k) => (
                <button key={x.name} type="button" aria-label={`Show quote from ${x.name}`} aria-current={k === i} onClick={() => setI(k)} className={`h-3 rounded-full transition-all ${k === i ? "w-10 bg-[#ffd23f]" : "w-3 bg-white/40 hover:bg-white/70"}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-52 sm:w-64" aria-hidden>
          <Bubble className="-top-6 -left-6">Real words, real clients!</Bubble>
          <Person pose="wave" className="w-full" />
          <p className="mt-2 flex justify-center gap-1 text-[#ffd23f]">
            {[0, 1, 2, 3, 4].map((k) => (
              <IconStar key={k} size={20} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ FINAL CALL */
export function FinalCall({ d }: { d: HomeData }) {
  const root = useRef<HTMLElement>(null);
  const cast = ["wave", "tablet", "megaphone", "cheer", "flag"] as const;
  useScene(root, (profile, q) => {
    gsap.from(q("[data-fline] > span"), { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 65%" } });
    gsap.from(q("[data-castm]"), { y: 160, duration: 1, ease: "back.out(1.5)", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 55%" } });
    if (profile !== "full") return;
    const people = q("[data-castm]");
    const turners = people.map((p) => gsap.quickTo(p, "rotate", { duration: 0.6, ease: "power3.out" }));
    const move = (e: PointerEvent) =>
      people.forEach((p, k) => {
        const r = p.getBoundingClientRect();
        turners[k](gsap.utils.clamp(-14, 14, (e.clientX - (r.left + r.width / 2)) / 30));
      });
    root.current?.addEventListener("pointermove", move);
    const btn = q("[data-cta]")[0];
    const jump = () => gsap.to(people, { y: -40, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.05 });
    btn?.addEventListener("pointerenter", jump);
    return () => {
      root.current?.removeEventListener("pointermove", move);
      btn?.removeEventListener("pointerenter", jump);
    };
  });

  const stats: [typeof IconEye, string, string][] = [
    [IconEye, d.stats.views, "views"],
    [IconTarget, d.stats.leads, "leads"],
    [IconTrophy, d.stats.stories, "case studies"],
    [IconUsers, "100+", "brands"],
  ];

  return (
    <section ref={root} id="start" aria-labelledby="final-title" data-theme="paper" data-guide="hide" className="relative flex min-h-[100svh] flex-col overflow-clip pt-24">
      <div className="mx-auto w-[calc(100%-1.5rem)] max-w-[1500px] flex-1 text-center sm:w-[calc(100%-3rem)]">
        <p className="inline-flex items-center gap-2 rounded-full bg-[#1d0b36] px-3.5 py-1.5 text-[0.8125rem] font-bold text-white">
          <IconCalendar size={15} className="text-[#ffd23f]" /> Free 60-min strategy call
        </p>
        <h2 id="final-title" className={`${giant} mt-5 text-[clamp(2.4rem,1.4rem+3.4vw,4.6rem)] text-[#1d0b36]`}>
          <span data-fline className="block overflow-clip pb-[0.05em]">
            <span className="block">Your brand takes flight</span>
          </span>
          <span data-fline className="block overflow-clip pb-[0.08em]">
            <span className="block text-white [text-shadow:0_8px_40px_rgb(29_11_54/0.25)]">next.</span>
          </span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link data-cta href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#1d0b36] px-7 py-4 text-[1.05rem] font-bold text-white shadow-[0_20px_40px_-14px_rgb(29_11_54/0.7)] transition-transform hover:scale-105">
            Book a strategy call <ArrowRight size={18} />
          </Link>
          <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[1.05rem] font-bold text-[#1d0b36] transition-transform hover:scale-105">
            <IconClipboard size={18} /> Free audit only
          </Link>
        </div>
        <ul className="mx-auto mt-8 flex max-w-[760px] flex-wrap justify-center gap-2">
          {stats.map(([I, v, l]) => (
            <li key={l} className="flex items-center gap-2 rounded-full bg-white/25 px-4 py-2 text-white ring-1 ring-white/50 backdrop-blur-md">
              <I size={16} />
              <span className="font-display text-[1.1rem] font-extrabold">{v}</span>
              <span className="text-[0.8125rem] font-semibold">{l}</span>
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="relative mx-auto mt-10 flex w-full max-w-[1280px] items-end justify-center gap-[2%] px-4">
        {cast.map((p) => (
          <span key={p} data-castm className="block w-[19%] max-w-[240px] origin-bottom">
            <Person pose={p} className="w-full" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- GUIDE */
export function Guide() {
  const [state, setState] = useState<{ pose: string; text: string } | null>(null);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-guide]"));
    let raf = 0;
    const pick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = innerHeight * 0.55;
        const el = els.find((e) => {
          const r = e.getBoundingClientRect();
          return r.top <= mid && r.bottom >= mid;
        });
        const g = el?.dataset.guide;
        if (!g || g === "hide") return setState(null);
        const [pose, text] = g.split("|");
        setState((s) => (s?.pose === pose && s.text === text ? s : { pose, text }));
      });
    };
    pick();
    addEventListener("scroll", pick, { passive: true });
    addEventListener("resize", pick);
    return () => {
      removeEventListener("scroll", pick);
      removeEventListener("resize", pick);
      cancelAnimationFrame(raf);
    };
  }, []);
  if (closed) return null;
  return (
    <div aria-hidden className={`pointer-events-none fixed right-4 bottom-4 z-40 hidden w-[104px] transition-[opacity,translate] duration-500 lg:block ${state ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"}`}>
      {state && (
        <div key={state.pose + state.text} className="guide-pop relative">
          <Bubble className="-top-12 right-0" tail="right">
            {state.text}
          </Bubble>
          <Person pose={state.pose as "wave"} className="w-full" />
        </div>
      )}
      <button type="button" tabIndex={-1} onClick={() => setClosed(true)} className="pointer-events-auto absolute -top-2 -left-2 grid h-6 w-6 place-items-center rounded-full bg-[#1d0b36] text-white" title="Hide guide">
        <IconX size={12} />
      </button>
    </div>
  );
}

