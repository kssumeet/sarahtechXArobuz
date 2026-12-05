/**
 * About — v13d: same art direction as the homepage (live artwork backdrop, frosted panels,
 * threads, 3D cast). Tells the Sarahtech × Arobuz partnership story honestly: Sarahtech is the
 * US brand; the track record shown is Arobuz's published work.
 */
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { services } from "@/content/arobuz/services";
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { arobuzAbout } from "@/content/arobuz/core";
import { homeData } from "@/components/home/award/data";
import { ArtCta, Chips, F, H2, Kicker, StatTiles, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { ArtCanvas } from "@/components/home/art/Art";
import { palettes } from "@/components/home/art/gl";
import { Bubble, Person } from "@/components/home/art/Characters";
import { LogoMarquee, SectorMap } from "@/components/home/art/Scenes";
import { ArrowRight } from "@/components/ui/Icons";
import {
  IconAward,
  IconBulb,
  IconCheck,
  IconClock,
  IconCompass,
  IconGlobe,
  IconHeart,
  IconLayers,
  IconMessage,
  IconTarget,
  IconTrophy,
  IconUsers,
} from "@/components/ui/InfoIcons";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: "Sarahtech is the US partner of Arobuz, the growth agency behind 100+ brands. Strategy built for the US market, delivered by a proven team.",
  path: "/about",
});

/** First two sentences, so each card reads in a glance. */
const brief = (t?: string | null) => (t ?? "").match(/[^.!?]+[.!?]+/g)?.slice(0, 2).join("").trim() ?? t ?? "";

const valueIcons = [IconAward, IconClock, IconBulb, IconTarget, IconHeart];

export default function AboutPage() {
  const d = homeData();
  const values = arobuzAbout.values;
  const teamPhoto = arobuzAbout.sections.flatMap((s) => s.images ?? [])[0];

  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      {/* ------------------------------------------------------------ HERO */}
      <section aria-labelledby="about-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={`${F} grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10`}>
          <div>
            <Kicker n="00" icon={<IconUsers size={14} />}>
              About Sarahtech
            </Kicker>
            <h1 id="about-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.8rem]">
              A US growth brand, backed by a team that’s <span className="grad-text">already grown 100+ brands.</span>
            </h1>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
              Sarahtech is the US partner of Arobuz, the growth agency behind Zukpack, NTPL, Meena Elements and more than 100 other brands. We pair strategy built for American buyers with a team that has done this work, and published the results, many times over.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              <Chips
                items={[
                  [IconGlobe, "Built for the US market"],
                  [IconTrophy, "Proven by Arobuz"],
                  [IconLayers, `${services.length} services, one team`],
                ]}
              />
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" data-magnetic className="inline-flex items-center gap-2 rounded-full bg-[#7b2cff] px-5 py-3 text-[0.95rem] font-bold text-white shadow-[0_14px_30px_-12px_#7b2cff]">
                Book a strategy call <ArrowRight size={16} />
              </Link>
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white px-5 py-3 text-[0.95rem] font-bold">
                See the case studies
              </Link>
            </div>
          </div>

          {/* Partnership scene */}
          <div className="relative overflow-hidden rounded-[24px] p-4 sm:p-6" aria-label="Sarahtech plus Arobuz equals your US growth team">
            <div className="absolute inset-0">
              <ArtCanvas palette={palettes.grape} seed={2.6} zoom={1.1} />
            </div>
            <div className="relative grid grid-cols-[1fr_auto_1fr] items-end gap-2 sm:gap-3">
              {[
                { name: "Sarahtech", pose: "wave" as const, items: ["US brand & partner", "US-market strategy", "Your point of contact"], c: tone[1] },
                { name: "Arobuz", pose: "tablet" as const, items: ["100+ brands grown", "16 published case studies", "Full specialist team"], c: tone[2] },
              ].map((p, i) => (
                <div key={p.name} className={i ? "col-start-3" : ""}>
                  <Person pose={p.pose} className="mx-auto -mb-3 w-[62%] max-w-[150px]" />
                  <div className="relative rounded-2xl bg-white/95 p-3 shadow-lg sm:p-4">
                    <p className="font-display text-[1.05rem] font-extrabold" style={{ color: p.c }}>
                      {p.name}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-[0.75rem] text-[var(--text-muted)] sm:text-[0.8125rem]">
                      {p.items.map((t) => (
                        <li key={t} className="flex gap-1.5">
                          <IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
              <span className="col-start-2 row-start-1 mb-16 grid h-10 w-10 place-items-center self-center rounded-full bg-white font-display text-[1.25rem] font-extrabold text-[#ff2e7e] shadow-lg">+</span>
            </div>
            <div className="relative mt-3 flex items-center gap-3 rounded-2xl bg-[var(--color-ink)] p-3.5 text-white">
              <Person pose="cheer" className="-my-6 w-14 shrink-0 sm:w-16" />
              <p>
                <span className="block font-display text-[1rem] font-extrabold">= Your US growth team</span>
                <span className="text-[0.8125rem] text-white/75">One plan, one report, one point of contact.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Thread n="01" label="Why a partnership" href="#story" />

      {/* ----------------------------------------------------------- STORY */}
      <section id="story" aria-labelledby="story-title" data-theme="paper">
        <div data-panel className={F}>
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <Kicker n="01" icon={<IconCompass size={14} />}>
                Our story
              </Kicker>
              <h2 id="story-title" className={`${H2} mt-3`}>
                New to the US. Not new to growth.
              </h2>
              <div className="mt-4 space-y-3 text-[0.98rem] leading-relaxed text-[var(--text-muted)]">
                <p>
                  A new agency usually asks you to take its word for it. We’d rather show you. Sarahtech was set up to bring Arobuz’s growth team to US brands, so every result on this site is real, published work, credited to the team that delivered it.
                </p>
                <p>
                  Arobuz has spent years combining channels, not selling them one at a time: SEO with content, paid ads with landing pages that convert, social with influencers. Sarahtech brings that playbook to the US market and shapes the strategy around American buyers.
                </p>
              </div>
            </div>
            <ol className="relative grid gap-3">
              <span aria-hidden className="absolute top-6 bottom-6 left-[1.35rem] w-[3px] rounded-full bg-gradient-to-b from-[#ff5a36] via-[#ff2e7e] to-[#7b2cff]" />
              {[
                [IconTrophy, "Arobuz grows 100+ brands", "Retail, export, manufacturing, real estate, education and more."],
                [IconUsers, "Sarahtech and Arobuz partner up", "One team, with Sarahtech as the US brand and your point of contact."],
                [IconGlobe, "Built for US brands", "The same playbook, shaped around American buyers and channels."],
              ].map(([I, t, s], i) => {
                const Ic = I as typeof IconTrophy;
                return (
                  <li key={t as string} data-reveal="rise" className="relative flex gap-4 rounded-[20px] border border-[var(--line)] bg-white p-4">
                    <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full text-white shadow-md" style={{ background: tone[i] }}>
                      <Ic size={20} />
                    </span>
                    <span>
                      <span className="block font-display text-[1.05rem] font-extrabold">{t as string}</span>
                      <span className="text-[0.875rem] text-[var(--text-muted)]">{s as string}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <Thread n="02" label="The track record" href="#record" />

      {/* --------------------------------------------------------- RECORD */}
      <section id="record" aria-labelledby="record-title" data-theme="paper">
        <div data-panel className={F}>
          <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
            <div>
              <Kicker n="02" icon={<IconTrophy size={14} />}>
                Track record
              </Kicker>
              <h2 id="record-title" className={`${H2} mt-3`}>
                The numbers behind the partnership.
              </h2>
              <p className="mt-3 max-w-[54ch] text-[0.95rem] text-[var(--text-muted)]">All from Arobuz’s published case studies and client work.</p>
            </div>
            <StatTiles d={d} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
              <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#ff5a36] text-white">
                  <IconLayers size={16} />
                </span>
                Sectors served
              </p>
              <p className="mt-0.5 mb-4 text-[0.8125rem] text-[var(--text-muted)]">Share of Arobuz’s client work, by industry</p>
              <SectorMap />
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[var(--color-ink)] p-5 text-white sm:p-6">
              <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
                <IconUsers size={18} className="text-[#ffd23f]" /> Brands grown
              </p>
              <div className="-mx-5 my-4 sm:-mx-6">
                <LogoMarquee logos={d.logos} speed={70} />
              </div>
              <Link href="/work" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ffd23f] px-4 py-2 text-[0.875rem] font-bold text-[var(--color-ink)]">
                Read all {d.stats.stories} case studies <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Thread n="03" label="How we work" href="#values" />

      {/* --------------------------------------------------------- VALUES */}
      <section id="values" aria-labelledby="values-title" data-theme="paper">
        <div data-panel className={F}>
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <Kicker n="03" icon={<IconHeart size={14} />}>
                Principles
              </Kicker>
              <h2 id="values-title" className={`${H2} mt-3`}>
                Five rules the whole team works by.
              </h2>
            </div>
            <div className="relative hidden h-40 md:block" aria-hidden>
              <Bubble className="top-0 left-2">Quality first, always!</Bubble>
              <Person pose="megaphone" flip className="absolute right-6 bottom-0 w-28" />
            </div>
          </div>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {values.map((v, i) => {
              const I = valueIcons[i % valueIcons.length];
              return (
                <li key={v.title} data-reveal="rise" className={`relative flex flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white p-5 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                  <span aria-hidden className="absolute -top-6 -right-6 h-20 w-20 rounded-full opacity-15" style={{ background: tone[i % tone.length] }} />
                  <span className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl text-white shadow-md" style={{ background: tone[i % tone.length] }}>
                      <I size={20} />
                    </span>
                    <span className="font-display text-[1.75rem] font-extrabold text-[var(--color-sand-300)]">0{i + 1}</span>
                  </span>
                  <h3 className="mt-4 font-display text-[1.1rem] font-extrabold">{v.title}</h3>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">{brief(v.body)}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {teamPhoto && (
        <>
          <Thread n="04" label="The team" href="#team" />
          <section id="team" aria-labelledby="team-title" data-theme="paper">
            <div data-panel className={`${F} grid items-center gap-8 md:grid-cols-[1fr_1.15fr]`}>
              <div>
                <Kicker n="04" icon={<IconUsers size={14} />}>
                  The team
                </Kicker>
                <h2 id="team-title" className={`${H2} mt-3`}>
                  Meet the people doing the work.
                </h2>
                <p className="mt-3 max-w-[52ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)]">
                  Strategists, designers, writers, developers and ad specialists. This is the Arobuz team that delivers Sarahtech’s campaigns, the same people behind every case study on this site.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <Chips
                    items={[
                      [IconTarget, "Strategy"],
                      [IconAward, "Design & brand"],
                      [IconMessage, "Content & social"],
                      [IconLayers, "Ads, SEO & web"],
                    ]}
                  />
                </ul>
              </div>
              <figure className="relative">
                <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] shadow-[0_30px_60px_-30px_rgb(29_11_54/0.6)] ring-4 ring-white">
                  <Image src={teamPhoto.src} alt="The Arobuz team, Sarahtech’s delivery partner" fill sizes="(min-width: 960px) 50vw, 100vw" className="object-cover" />
                </div>
                <Bubble className="-top-5 right-4" tail="right">
                  Say hi to the team!
                </Bubble>
                <Person pose="wave" className="absolute -bottom-4 -left-6 hidden w-24 sm:block" />
                <figcaption className="mt-3 text-center text-[0.8125rem] text-[var(--text-muted)]">The Arobuz team, Sarahtech’s delivery partner</figcaption>
              </figure>
            </div>
          </section>
        </>
      )}

      <Thread n={teamPhoto ? "05" : "04"} label="Your turn" href="#start" />
      <ArtCta d={d} n={teamPhoto ? "05" : "04"} />
    </div>
  );
}
