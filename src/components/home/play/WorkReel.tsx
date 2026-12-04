"use client";
/**
 * Selected work as a reel. Desktop: the section pins and the reel travels
 * sideways with scroll (cards straighten, images parallax). Elsewhere: a
 * native swipeable strip with scroll-snap.
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useRef } from "react";
import { gsap } from "@/motion/gsap";
import { useScene } from "@/motion/useScene";
import { ArrowRight } from "@/components/ui/Icons";

export type ReelItem = { slug: string; client: string; services: string[]; result: string | null; img: { src: string; alt: string } };

const tilts = [-3, 2.5, -2, 3, -2.5, 2];
const tags = ["#2bd9a8", "#ffb547", "#ffffff", "#8fa5ff"];

export function WorkReel({ items, total }: { items: ReelItem[]; total: number }) {
  const root = useRef<HTMLElement>(null);

  useScene(root, (profile, q, el) => {
    const track = q("[data-track]")[0];
    if (profile !== "full") {
      gsap.fromTo(q("[data-card]"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.9, ease: "signal", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
      return;
    }

    el.classList.add("is-pinned");
    gsap.set(q("[data-card]"), { opacity: 1 });
    const distance = () => track.scrollWidth - window.innerWidth;
    const travel = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    gsap.fromTo(q("[data-progress-bar]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true } });

    q("[data-card]").forEach((card, i) => {
      gsap.fromTo(
        card,
        { rotate: tilts[i % tilts.length], y: 50, scale: 0.92 },
        { rotate: 0, y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: travel, start: "left right", end: "center 60%", scrub: true } },
      );
      const img = card.querySelector("[data-cimg]");
      if (img) gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: card, containerAnimation: travel, start: "left right", end: "right left", scrub: true } });
    });

    return () => el.classList.remove("is-pinned");
  });

  return (
    <section ref={root} aria-labelledby="work-title" data-theme="ink" className="work-reel relative overflow-x-clip bg-[#0b1530] text-white">
      <div className="flex flex-col justify-center py-20 md:py-24 lg:min-h-[100svh]">
        <div data-track className="work-track flex snap-x snap-mandatory scroll-px-[var(--grid-margin)] items-center gap-5 overflow-x-auto px-[var(--grid-margin)] pb-6 md:gap-8">
          <div className="w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[36vw] lg:pr-10">
            <p className="t-label text-[#2bd9a8]">Selected work</p>
            <h2 id="work-title" className="mt-5 font-display text-[clamp(2.75rem,1.4rem+5vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.045em]">
              Brands we’ve made <span className="text-[#2bd9a8]">louder.</span>
            </h2>
            <p className="mt-6 max-w-[36ch] text-[1.0625rem] leading-relaxed text-white/75">
              {total} success stories across branding, social, SEO, websites and performance.
            </p>
            <p aria-hidden className="mt-10 hidden items-center gap-3 text-[0.9375rem] font-semibold text-white/70 lg:flex">
              Keep scrolling <ArrowRight size={18} />
            </p>
          </div>

          {items.map((c, i) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              data-card
              data-anim
              className="group relative w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[min(30vw,30rem)]"
              aria-label={`${c.client} case study`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white/5">
                <div data-cimg className="absolute inset-y-0 -inset-x-[10%]">
                  <Image src={c.img.src} alt={c.img.alt} fill sizes="(min-width: 1280px) 32vw, (min-width: 600px) 55vw, 80vw" className="object-cover transition-transform duration-[900ms] ease-[var(--ease-signal)] group-hover:scale-[1.06]" />
                </div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1530]/95 via-[#0b1530]/35 via-35% to-transparent to-60%" />
                {c.result && (
                  <span className="absolute top-4 left-4 max-w-[80%] rotate-[-3deg] rounded-full px-4 py-2 text-[0.8125rem] leading-tight font-bold text-[#0b1530] transition-transform duration-500 ease-[var(--ease-snap)] group-hover:rotate-0" style={{ background: tags[i % tags.length] }}>
                    {c.result}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)] leading-none font-extrabold tracking-[-0.03em]">{c.client}</h3>
                    <p className="mt-2 text-[0.875rem] text-white/75">{c.services.slice(0, 3).join(" · ")}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#0b1530] transition-transform duration-500 ease-[var(--ease-snap)] group-hover:-rotate-45 group-hover:scale-110">
                    <ArrowRight size={20} />
                  </span>
                </div>
              </div>
            </Link>
          ))}

          <Link href="/work" data-card data-anim className="group grid w-[60vw] shrink-0 snap-start place-items-center sm:w-[40vw] lg:w-[24vw]">
            <span className="grid aspect-square w-full max-w-[20rem] place-items-center rounded-full bg-[#2bd9a8] p-8 text-center text-[#0b1530] transition-transform duration-700 ease-[var(--ease-snap)] group-hover:scale-105 group-hover:rotate-6">
              <span>
                <span className="block font-display text-[clamp(2.5rem,1.5rem+3vw,4rem)] leading-none font-extrabold">{total}</span>
                <span className="mt-2 block font-display text-[1.125rem] font-bold">See all projects →</span>
              </span>
            </span>
          </Link>
          <span aria-hidden className="w-px shrink-0 lg:w-[var(--grid-margin)]" />
        </div>

        <div aria-hidden className="reel-progress mx-[var(--grid-margin)] mt-6 hidden h-[3px] overflow-hidden rounded-full bg-white/10 ">
          <div data-progress-bar className="h-full origin-left scale-x-0 rounded-full bg-[#2bd9a8]" />
        </div>
      </div>
    </section>
  );
}
