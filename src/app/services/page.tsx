import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { services, servicesOverview } from "@/content/arobuz/services";
import { homeData } from "@/components/home/award/data";
import { proofFor } from "@/content/sarahtech/serviceProof";
import Image from "@/components/ui/RemoteImage";
import { ArtCta, F, H2, Kicker, svcIcon, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { ArrowRight } from "@/components/ui/Icons";
import { IconCart, IconCode, IconCompass, IconLayers, IconMegaphone, IconSpark, IconTrend } from "@/components/ui/InfoIcons";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description: servicesOverview.metaDescription ?? "Growth marketing services for US brands from Sarahtech, delivered with Arobuz.",
  path: "/services",
});

/** First n sentences of a paragraph. */
const brief = (t: string | null | undefined, n = 2) => (t ? (t.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [t]).slice(0, n).join("").trim() : "");
const clean = (h: string | null | undefined) => (h ?? "").replace(/^\d+\.\s*/, "").trim();

/** "Where do I start?" — goals mapped to the services that serve them. Unique to this page. */
const goals = [
  { I: IconTrend, title: "More traffic", line: "Get found by people already searching.", slugs: ["search-engine-optimization", "paid-search-marketing", "content-marketing"] },
  { I: IconCart, title: "More sales", line: "Turn the visitors you have into buyers.", slugs: ["conversion-rate-optimization", "ad-campaign", "amazon-and-ecommerce", "email-marketing"] },
  { I: IconMegaphone, title: "A bigger brand", line: "Be the name people recognise and trust.", slugs: ["branding-and-identity", "social-media-marketing", "video-and-motion", "influencer-marketing"] },
  { I: IconCode, title: "A better website", line: "A site that looks right and sells.", slugs: ["website-design", "conversion-rate-optimization", "analytics-and-automation", "search-engine-optimization"] },
];

export default function ServicesPage() {
  const d = homeData();
  const byslug = Object.fromEntries(services.map((s, i) => [s.slug, { s, i }]));
  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      {/* Hero + jump menu */}
      <section aria-labelledby="services-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Kicker n="00" icon={<IconLayers size={14} />}>
                Services
              </Kicker>
              <h1 id="services-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.6rem]">
                Pick what you need. <span className="grad-text">We’ll run it as one plan.</span>
              </h1>
              <p className="mt-4 max-w-[52ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
                {services.length} services, each one below with what’s included. Not sure where to start? Choose a goal and we’ll point you to the right mix.
              </p>
            </div>
            <div className="relative hidden h-48 md:block" aria-hidden>
              <Bubble className="top-0 left-2">What’s your goal?</Bubble>
              <Person pose="tablet" className="absolute bottom-0 left-8 w-32" />
              <Person pose="megaphone" flip className="absolute right-4 bottom-0 w-32" />
            </div>
          </div>
          <nav aria-label="Jump to a service" className="mt-6 flex flex-wrap gap-2">
            {services.map((s, i) => {
              const m = svcIcon[s.slug] ?? { I: IconSpark, short: s.name };
              return (
                <a key={s.slug} href={`#${s.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-[0.85rem] font-bold ring-1 ring-[var(--line)] transition-transform hover:-translate-y-0.5">
                  <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: tone[i % tone.length] }}>
                    <m.I size={14} />
                  </span>
                  {m.short}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Goal picker */}
      <Thread n="" label="" href="#goals" />
      <section id="goals" aria-labelledby="goals-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n="01" icon={<IconCompass size={14} />}>
            Where to start
          </Kicker>
          <h2 id="goals-title" className={`${H2} mt-3`}>
            Start with your goal.
          </h2>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((g, gi) => (
              <li key={g.title} className={`relative overflow-hidden rounded-[22px] p-5 ${gi === 3 ? "text-[#1d0b36]" : "text-white"}`} style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${tone[gi]} 70%, white), ${tone[gi]})` }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/50">
                  <g.I size={24} />
                </span>
                <h3 className="mt-4 font-display text-[1.35rem] leading-tight font-extrabold">{g.title}</h3>
                <p className={`mt-1 text-[0.9rem] ${gi === 3 ? "text-[#1d0b36]/80" : "text-white/90"}`}>{g.line}</p>
                <ul className="mt-4 space-y-1.5">
                  {g.slugs.map((sl) => {
                    const it = byslug[sl];
                    if (!it) return null;
                    const m = svcIcon[sl] ?? { I: IconSpark, short: it.s.name };
                    return (
                      <li key={sl}>
                        <a href={`#${sl}`} className="flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-[0.85rem] font-bold text-[var(--color-ink)] transition-transform hover:translate-x-1">
                          <span className="shrink-0" style={{ color: tone[it.i % tone.length] }}>
                            <m.I size={15} />
                          </span>{" "}
                          {it.s.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Every service, in detail */}
      <Thread n="" label="" href="#all" />
      <section id="all" aria-labelledby="all-title" data-theme="paper">
        <div data-panel className={F}>
          <Kicker n="02" icon={<IconLayers size={14} />}>
            All {services.length} services
          </Kicker>
          <h2 id="all-title" className={`${H2} mt-3`}>
            What each service includes.
          </h2>
          <ol className="mt-7 space-y-4">
            {services.map((s, i) => {
              const m = svcIcon[s.slug] ?? { I: IconSpark, short: s.name };
              const c = tone[i % tone.length];
              const kw: Record<string, RegExp> = {
                "paid-search-marketing": /search ads|paid|ppc|clicks/i,
                "search-engine-optimization": /search|organic|seo|online visibility/i,
              };
              const stat = kw[s.slug] ? s.stats.find((x) => x.value && kw[s.slug].test(x.label)) : undefined;
              const pr = proofFor(s.slug);
              const inc = s.included.items.map((x) => clean(x.heading)).filter(Boolean).slice(0, 5);
              return (
                <li key={s.slug} id={s.slug} className="scroll-mt-28" data-reveal="rise">
                  <article className={`grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-white ${i % 2 ? "md:grid-cols-[1fr_260px]" : "md:grid-cols-[260px_1fr]"}`}>
                    <div className={`relative flex min-h-[170px] flex-col justify-between p-5 text-white ${i % 2 ? "md:order-2" : ""}`} style={{ background: `linear-gradient(150deg, color-mix(in oklab, ${c} 65%, white), ${c})` }}>
                      <span className="font-display text-[0.85rem] font-extrabold text-white/80">{String(i + 1).padStart(2, "0")}</span>
                      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/25 ring-1 ring-white/50">
                        <m.I size={32} />
                      </span>
                      {stat ? (
                        <span className="mt-4 block">
                          <span className="block font-display text-[2rem] leading-none font-extrabold">{stat.value}</span>
                          <span className="mt-1 line-clamp-2 block text-[0.78rem] font-semibold text-white/90">{brief(stat.label, 1)}</span>
                        </span>
                      ) : (
                        <span className="mt-4 font-display text-[1.6rem] leading-none font-extrabold">{m.short}</span>
                      )}
                    </div>
                    <div className="flex flex-col p-5 sm:p-6">
                      <h3 className="font-display text-[1.35rem] leading-tight font-extrabold">{s.name}</h3>
                      <p className="mt-2 max-w-[70ch] text-[0.92rem] leading-relaxed text-[var(--text-muted)]">{brief(s.intro[0], 2)}</p>
                      {inc.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {inc.map((x) => (
                            <li key={x} className="rounded-full px-3 py-1 text-[0.8rem] font-semibold" style={{ background: `color-mix(in oklab, ${c} 12%, white)`, color: `color-mix(in oklab, ${c} 70%, #1d0b36)` }}>
                              {x}
                            </li>
                          ))}
                        </ul>
                      )}
                      {pr.cards.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="text-[0.75rem] font-bold tracking-[0.06em] text-[var(--text-faint)] uppercase">{pr.related ? "Related work" : "Case studies"}</span>
                          {pr.cards.slice(0, 4).map((c) => (
                            <Link key={c.slug} href={`/work/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sand-100)] py-1 pr-3 pl-1 text-[0.8rem] font-bold ring-1 ring-[var(--line)] hover:bg-white">
                              <span className="relative h-6 w-6 overflow-hidden rounded-full bg-white">{c.img && <Image src={c.img} alt="" fill sizes="24px" className="object-cover" />}</span>
                              {c.client}
                            </Link>
                          ))}
                        </div>
                      )}
                      <Link href={`/services/${s.slug}`} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-bold text-white transition-transform hover:translate-x-1" style={{ background: c }}>
                        Explore {m.short} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n="03" />
    </div>
  );
}
