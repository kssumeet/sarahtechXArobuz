/**
 * v12c homepage sections: frosted panels over the continuous artwork, with icons on
 * every element and an infographic in every section. Breakpoints in this project:
 * sm 600 · md 960 · lg 1280 · xl 1680 (layouts adapt at each).
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  IconArrowUp,
  IconAward,
  IconBolt,
  IconBuilding,
  IconCalendar,
  IconChart,
  IconCheck,
  IconClipboard,
  IconCode,
  IconCompass,
  IconCursor,
  IconEye,
  IconFlag,
  IconGlobe,
  IconHeart,
  IconLayers,
  IconMail,
  IconMegaphone,
  IconMessage,
  IconPen,
  IconQuote,
  IconRepeat,
  IconRocket,
  IconSearch,
  IconSpark,
  IconStar,
  IconTarget,
  IconTrend,
  IconTrophy,
  IconUsers,
  IconBrush,
  IconBroadcast,
  IconCart,
  IconGauge,
} from "@/components/ui/InfoIcons";
import type { HomeData, Work } from "../award/data";
import { services } from "@/content/arobuz/services";
import { ArtCanvas, ArtImage } from "./Art";
import { palettes, type Palette } from "./gl";
import { BarCompare, Ring, ServiceHub } from "./Infographics";
import { Bubble, Person } from "./Characters";
import { FollowerCrowd, HeroClimb, LogoMarquee, LogoWall, RoasGauge, SearchPodium, SectorMap, Walker } from "./Scenes";
import { Clay } from "../award/Clay";
import { QuickAudit } from "./QuickAudit";
import { TrustStrip } from "./TrustStrip";

type Ico = (p: { size?: number; className?: string }) => React.ReactNode;

export const F =
  "relative mx-auto w-[calc(100%-1.25rem)] max-w-[1180px] rounded-[28px] bg-white/[0.86] p-4 shadow-[0_40px_90px_-40px_rgb(29_11_54/0.55)] ring-1 ring-white/80 backdrop-blur-2xl sm:w-[calc(100%-3rem)] sm:rounded-[32px] sm:p-7 md:p-9 xl:max-w-[1400px] xl:p-12";
const FC = "mx-auto w-[calc(100%-1.25rem)] max-w-[1180px] sm:w-[calc(100%-3rem)] xl:max-w-[1400px]";
export const pal = Object.values(palettes);
export const H2 = "font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] xl:text-[3rem] leading-[1.05] font-extrabold tracking-[-0.03em]";
export const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];

export const svcIcon: Record<string, { I: Ico; short: string }> = {
  "paid-search-marketing": { I: IconSearch, short: "PPC" },
  "search-engine-optimization": { I: IconTrend, short: "SEO" },
  "email-marketing": { I: IconMail, short: "Email" },
  "conversion-rate-optimization": { I: IconCursor, short: "CRO" },
  "social-media-marketing": { I: IconMegaphone, short: "Social" },
  "ad-campaign": { I: IconTarget, short: "Ads" },
  "influencer-marketing": { I: IconStar, short: "Influencers" },
  "website-design": { I: IconCode, short: "Web" },
  "content-marketing": { I: IconPen, short: "Content" },
  "branding-and-identity": { I: IconBrush, short: "Branding" },
  "video-and-motion": { I: IconBroadcast, short: "Video" },
  "amazon-and-ecommerce": { I: IconCart, short: "E-commerce" },
  "analytics-and-automation": { I: IconGauge, short: "Analytics" },
};
export const resultIcon = (label: string): Ico =>
  /organic|traffic|users/i.test(label)
    ? IconTrend
    : /brand|recognition|identity|image|awareness/i.test(label)
      ? IconAward
      : /engage|audience/i.test(label)
        ? IconHeart
        : /website/i.test(label)
          ? IconCode
          : /conversion/i.test(label)
            ? IconCursor
            : IconChart;

export function Kicker({ n, icon, children }: { n: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[0.75rem] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase sm:text-[0.8125rem]">
      <span className="grid h-7 min-w-7 place-items-center rounded-full bg-[var(--color-ink)] px-1.5 text-[0.7rem] text-white">{n}</span>
      <span className="grad-bg grid h-7 w-7 place-items-center rounded-full text-white">{icon}</span>
      {children}
    </p>
  );
}

export function StatTiles({ d, glass }: { d: HomeData; glass?: boolean }) {
  const items: [Ico, string, string][] = [
    [IconEye, d.stats.views, "views generated"],
    [IconTarget, d.stats.leads, "leads generated"],
    [IconTrophy, d.stats.stories, "case studies"],
    [IconUsers, "100+", "brands grown"],
  ];
  return (
    <ul className="grid grid-cols-2 gap-3 self-end">
      {items.map(([I, v, l], i) =>
        glass ? (
          <li key={l} className="rounded-2xl bg-white/15 p-3.5 text-white ring-1 ring-white/30 backdrop-blur-md sm:p-4">
            <I size={18} />
            <p className="mt-2 font-display text-[1.35rem] leading-none font-extrabold sm:text-[1.5rem]">{v}</p>
            <p className="mt-1 text-[0.75rem] text-white/85 sm:text-[0.8125rem]">{l}</p>
          </li>
        ) : (
          <li key={l} data-reveal="rise" className="relative overflow-hidden rounded-[20px] p-4 text-white">
            <ArtImage palette={pal[(i + 3) % pal.length] as Palette} seed={70 + i * 2.7} className="absolute inset-0" w={320} h={260} />
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/90 text-[var(--color-ink)]">
              <I size={18} />
            </span>
            <p className="relative mt-3 font-display text-[clamp(1.35rem,1.1rem+0.8vw,1.9rem)] leading-none font-extrabold drop-shadow">{v}</p>
            <p className="relative mt-1 text-[0.8125rem] font-semibold drop-shadow">{l}</p>
          </li>
        ),
      )}
    </ul>
  );
}

export function Chips({ items }: { items: [Ico, string][] }) {
  return (
    <>
      {items.map(([I, t], i) => (
        <li key={t} className="flex items-center gap-1.5 rounded-full bg-[var(--color-sand-100)] px-3 py-1.5 text-[0.8125rem] font-semibold">
          <span style={{ color: tone[i % tone.length] }}>
            <I size={16} />
          </span>
          {t}
        </li>
      ))}
    </>
  );
}

/* ================================================================ HERO */
export function ArtHero({ d }: { d: HomeData }) {
  const zuk = d.work.find((w) => w.slug === "zukpack");
  return (
    <section id="top" aria-labelledby="hero-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
      <div className={`${F} grid items-center gap-7 md:grid-cols-[1.08fr_0.92fr] md:gap-10 xl:gap-14`}>
        <div>
          <p data-hero="pill" className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-[0.75rem] font-semibold sm:text-[0.8125rem]">
            <IconGlobe size={16} className="text-[#7b2cff]" /> Saratech × Arobuz · growth marketing for US brands
          </p>
          <h1 id="hero-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.8rem]">
            <span className="block overflow-clip">
              <span data-hero="line" className="block">
                Saratech brings the team behind <span className="grad-text">Zukpack, NTPL and 100+ brands</span>
              </span>
            </span>
            <span className="block overflow-clip">
              <span data-hero="line" className="block">
                to the USA.
              </span>
            </span>
          </h1>
          <p data-hero="fade" className="mt-4 max-w-[52ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
            Saratech is the US partner of Arobuz, the growth agency behind 100+ brands. You get their proven team for SEO, paid ads, social, content and websites, with strategy built for the US market.
          </p>
          <ul data-hero="fade" className="mt-4 flex flex-wrap gap-2">
            <Chips
              items={[
                [IconGlobe, "Built for the US market"],
                [IconTrophy, "Proven by Arobuz"],
                [IconLayers, `${services.length} services, one team`],
              ]}
            />
          </ul>
          <div data-hero="fade" className="mt-6">
            <QuickAudit />
            <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[0.8125rem] text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <IconCalendar size={14} className="text-[#ff5a36]" /> Free 60-min strategy call, no obligation
              </span>
              <Link href="/work" className="flex items-center gap-1.5 font-bold text-[var(--color-ink)] hover:text-[var(--signal)]">
                <IconTrophy size={14} /> See {d.stats.stories} case studies
              </Link>
            </p>
            <TrustStrip className="mt-3" />
          </div>
          <div data-hero="fade" className="mt-6 grid grid-cols-3 divide-x divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-white py-3">
            <div className="flex flex-col items-center text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#fff1ec] text-[#ff5a36]">
                <span className="flex flex-col items-center leading-none">
                  <IconBolt size={16} />
                  <span className="font-display text-[0.95rem] font-extrabold text-[var(--color-ink)]">100</span>
                </span>
              </span>
              <p className="mt-1.5 max-w-[11ch] text-[0.72rem] leading-snug text-[var(--text-muted)]">leads in a day · Zukpack</p>
            </div>
            <Ring value={d.stats.ntpl} label="organic transactions · NTPL" color="#ff2e7e" size={64} icon={<IconArrowUp size={13} />} />
            <Ring value="91%" label="brand recognition · Aranya Niran" color="#7b2cff" size={64} icon={<IconAward size={13} />} />
          </div>
          <p data-hero="fade" className="mt-2 flex items-center gap-1.5 text-[0.75rem] text-[var(--text-muted)]">
            <IconAward size={13} /> Results delivered by our partner Arobuz, published in their case studies.
          </p>
        </div>

        <div data-hero="tile" className="relative aspect-[4/4.8] overflow-hidden rounded-[24px] shadow-[0_40px_80px_-40px_rgb(123_44_255/0.6)] sm:aspect-[5/4] md:aspect-[5/6] lg:aspect-[5/5.4]">
          <ArtCanvas palette={palettes.grape} seed={3.1} zoom={1.05} mode={1} />
          <HeroClimb views={d.stats.views} leads={d.stats.leads} zuk={zuk ? { slug: zuk.slug, img: zuk.img } : undefined} />
        </div>
      </div>

      <div className={`${FC} mt-3`}>
        <div className="flex items-center gap-3 rounded-[22px] bg-white/[0.86] py-2.5 pl-4 ring-1 ring-white/80 backdrop-blur-2xl">
          <a href="#brands" className="flex shrink-0 items-center gap-2 text-[0.8125rem] font-bold">
            <IconAward size={18} className="text-[#ff2e7e]" />
            <span className="hidden sm:inline">
              100+ brands
              <br />
              <span className="font-semibold text-[var(--text-muted)]">grown by Arobuz</span>
            </span>
          </a>
          <div className="min-w-0 flex-1">
            <LogoMarquee logos={d.logos} speed={80} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================= RESULTS */
function ResultCard({ w, i }: { w: Work; i: number }) {
  return (
    <Link href={`/work/${w.slug}`} data-reveal="rise" className="card-lift group flex flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white">
      <span className="relative block aspect-[16/10] overflow-hidden">
        <ArtImage palette={pal[(i + 1) % pal.length] as Palette} seed={11 + i * 3.3} mode={i === 1 ? 1 : 0} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" w={720} h={450} />
        <span className="absolute top-1/2 left-1/2 h-[72%] w-[46%] -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] overflow-hidden rounded-xl border-4 border-white shadow-[0_20px_30px_-12px_rgb(0_0_0/0.45)] transition-transform duration-500 group-hover:rotate-0">
          <Image src={w.img} alt={w.alt} fill sizes="240px" className="object-cover" />
        </span>
        <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-bold backdrop-blur">
          <IconTrophy size={13} className="text-[#ff5a36]" /> Arobuz case study
        </span>
      </span>
      <span className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-display text-[1.2rem] font-extrabold">
            <IconBuilding size={18} className="text-[var(--text-muted)]" />
            {w.client}
          </span>
          <ArrowUpRight size={18} className="text-[var(--text-muted)] transition-transform group-hover:rotate-45" />
        </span>
        <span className="mt-2 flex flex-wrap gap-1.5">
          {w.services.map((s, k) => (
            <span key={s} className="rounded-full px-2 py-0.5 text-[0.7rem] font-bold text-white" style={{ background: tone[(i + k) % tone.length] }}>
              {s}
            </span>
          ))}
        </span>
        <span className="mt-4 grid grid-cols-3 gap-1 border-t border-[var(--line)] pt-4">
          {w.results.slice(0, 3).map((r, k) => {
            const I = resultIcon(r.label);
            return <Ring key={r.label} value={r.value} label={r.label} color={tone[(i + k) % tone.length]} size={62} icon={<I size={12} />} />;
          })}
        </span>
      </span>
    </Link>
  );
}

export function Results({ d }: { d: HomeData }) {
  const picks = ["ntpl", "aranya-niran", "home-raaga"].map((s) => d.work.find((w) => w.slug === s)).filter(Boolean) as Work[];
  const rows = picks
    .flatMap((w) =>
      w.results
        .filter((r) => /%/.test(r.value))
        .map((r) => {
          const I = resultIcon(r.label);
          return { label: w.client, sub: r.label, value: r.value, icon: <I size={16} /> };
        }),
    )
    .sort((a, b) => parseFloat(b.value) - parseFloat(a.value))
    .slice(0, 6);
  return (
    <section id="results" aria-labelledby="res-title" data-theme="paper">
      <div data-panel className={F}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker n="01" icon={<IconTrophy size={14} />}>
              Proof
            </Kicker>
            <h2 id="res-title" className={`${H2} mt-3 max-w-[24ch]`}>
              What the Saratech × Arobuz team has already delivered.
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] text-[var(--text-muted)]">These results come from Arobuz’s published case studies. It’s the same team and playbook Saratech now brings to US brands.</p>
          </div>
          <Link href="/work" className="inline-flex items-center gap-1.5 font-bold text-[var(--signal)]">
            All {d.stats.stories} case studies <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {picks.map((w, i) => (
            <ResultCard key={w.slug} w={w} i={i} />
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-6">
          <div className="md:col-span-3">
            <RoasGauge />
          </div>
          <div className="md:col-span-3">
            <FollowerCrowd />
          </div>
          <div className="md:col-span-2">
            <SearchPodium />
          </div>
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6 md:col-span-4">
            <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#ffb800] text-white">
                <IconChart size={16} />
              </span>
              Case study scorecard
            </p>
            <p className="mt-0.5 text-[0.8125rem] text-[var(--text-muted)]">Published outcomes from the Arobuz case studies above</p>
            <div className="mt-5">
              <BarCompare rows={rows} />
            </div>
          </div>
        </div>
        <Clay kind="star" color="#ffd23f" size={74} rotate={12} className="-top-8 -right-5 hidden sm:block" />
        <span data-float="0.5" className="pointer-events-none absolute -bottom-10 -left-8 hidden sm:block">
          <Clay kind="donut" color="#7b2cff" size={90} className="relative" />
        </span>
      </div>
    </section>
  );
}

/* ============================================================== BRANDS */
export function Brands({ d }: { d: HomeData }) {
  return (
    <section id="brands" aria-labelledby="brands-title" data-theme="paper">
      <div data-panel className={F}>
        <div className="grid items-end gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Kicker n="02" icon={<IconUsers size={14} />}>
              Brands
            </Kicker>
            <h2 id="brands-title" className={`${H2} mt-3 max-w-[20ch]`}>
              100+ brands have already taken flight with Arobuz.
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.95rem] text-[var(--text-muted)]">
              Retailers, manufacturers, exporters, resorts, jewellers and tech companies. Here are {d.logos.length} of their logos and {d.clients.length} names, with more in the case studies.
            </p>
          </div>
          <div className="relative hidden h-44 md:block" aria-hidden>
            <Bubble className="top-0 left-6">Say hi to the family!</Bubble>
            <Person pose="wave" who="leo" className="absolute bottom-0 left-4 w-28" />
            <Person pose="megaphone" who="ava" flip className="absolute right-6 bottom-0 w-36" />
          </div>
        </div>

        <div className="mt-6">
          <LogoWall logos={d.logos} />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1.15fr_1fr]">
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
            <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#ff5a36] text-white">
                <IconLayers size={16} />
              </span>
              Sectors we’ve served
            </p>
            <p className="mt-0.5 mb-4 text-[0.8125rem] text-[var(--text-muted)]">Share of Arobuz’s client work, by industry</p>
            <SectorMap />
          </div>
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
            <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#7b2cff] text-white">
                <IconBuilding size={16} />
              </span>
              Client list
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {d.clients.map((c, i) =>
                c.slug ? (
                  <li key={c.name}>
                    <Link href={`/work/${c.slug}`} className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.75rem] font-bold text-white transition-transform hover:-translate-y-0.5" style={{ background: tone[i % tone.length] }}>
                      <IconTrophy size={12} /> {c.name}
                    </Link>
                  </li>
                ) : (
                  <li key={c.name} className="rounded-full bg-[var(--color-sand-100)] px-2.5 py-1 text-[0.75rem] font-semibold">
                    {c.name}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-4 flex items-start gap-3 rounded-2xl bg-[var(--color-ink)] p-3.5 text-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#ffd23f]">
                <IconGlobe size={20} />
              </span>
              <p className="text-[0.8125rem] leading-snug">
                <strong className="block font-display text-[0.95rem]">On the global stage</strong>
                A summit presentation in Dubai for an audience of sovereign wealth funds (SWFI), and an investor pitch deck for an AI start-up.
              </p>
            </div>
            <p className="mt-3 flex items-center gap-1 text-[0.75rem] text-[var(--text-muted)]">
              <IconTrophy size={12} /> Coloured names link to full case studies.
            </p>
          </div>
        </div>
        <span data-float="0.6" className="pointer-events-none absolute -top-10 -left-6 hidden sm:block">
          <Clay kind="ball" color="#ff2e7e" size={64} className="relative" />
        </span>
      </div>
    </section>
  );
}

/* ============================================================ SERVICES */
export function ServiceGrid({ d, n = "03", heading = `${services.length} services, run as one plan.` }: { d: HomeData; n?: string; heading?: string }) {
  const facts: [Ico, string][] = [
    [IconUsers, "One team owns the whole plan"],
    [IconChart, "One report across every channel"],
    [IconRepeat, "Channels that feed each other"],
  ];
  return (
    <section id="services" aria-labelledby="svc-title" data-theme="paper">
      <div data-panel className={`${F} grid gap-8 grid-cols-[minmax(0,1fr)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] xl:gap-12`}>
        <div className="md:sticky md:top-24 md:h-fit">
          <Kicker n={n} icon={<IconLayers size={14} />}>
            Services
          </Kicker>
          <h2 id="svc-title" className={`${H2} mt-3`}>
            {heading}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--text-muted)]">Delivered by the combined Saratech × Arobuz team. Most clients combine three or more, and one team owns the whole plan.</p>
          <div className="relative mt-5 hidden overflow-hidden rounded-[22px] p-4 md:block">
            <ArtImage palette={palettes.sunset} seed={7.7} className="absolute inset-0" w={600} h={600} />
            <ServiceHub
              nodes={d.svcs.map((s) => {
                const m = svcIcon[s.slug] ?? { I: IconSpark, short: s.name };
                return { label: m.short, icon: <m.I size={18} /> };
              })}
            />
          </div>
          <ul className="mt-4 space-y-2 text-[0.875rem]">
            {facts.map(([I, t], i) => (
              <li key={t} className="flex items-center gap-2.5 font-semibold">
                <span className="grid h-7 w-7 place-items-center rounded-lg text-white" style={{ background: tone[i] }}>
                  <I size={15} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2.5 sm:grid-cols-2">
          {d.svcs.map((s, i) => {
            const m = svcIcon[s.slug] ?? { I: IconSpark, short: s.name };
            return (
              <li key={s.slug} data-reveal="rise">
                <Link href={`/services/${s.slug}`} className="card-lift group flex h-full items-center gap-3 rounded-[18px] border border-[var(--line)] bg-white p-3 sm:p-3.5">
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl text-white">
                    <ArtImage palette={pal[i % pal.length] as Palette} seed={30 + i * 2.1} className="absolute inset-0" w={96} h={96} />
                    <span className="relative drop-shadow">
                      <m.I size={20} />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[0.98rem] leading-tight font-extrabold">{s.name}</span>
                    {s.included[0] && <span className="mt-0.5 block truncate text-[0.8rem] text-[var(--text-muted)]">{s.included.slice(0, 2).join(" · ")}</span>}
                  </span>
                  <ArrowRight size={15} className="shrink-0 text-[var(--text-faint)] transition-transform group-hover:translate-x-1 group-hover:text-[#7b2cff]" />
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/services" className="group flex h-full items-center justify-between gap-3 rounded-[18px] bg-[var(--color-ink)] p-3.5 text-white">
              <span className="font-display text-[0.98rem] font-extrabold">Compare all services</span>
              <span className="grad-bg grid h-9 w-9 place-items-center rounded-full transition-transform group-hover:translate-x-1">
                <ArrowRight size={15} />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ============================================================ PROCESS */
export function HowWeWork({ n = "04" }: { n?: string } = {}) {
  const steps: { t: string; d: string; g: string[]; I: Ico }[] = [
    { t: "Strategy call", d: "60 minutes on your goals, numbers and what’s working today.", g: ["Goals agreed", "Quick wins"], I: IconCalendar },
    { t: "Audit", d: "Website, ads, search, social and content, channel by channel.", g: ["Gap report", "Competitor view"], I: IconClipboard },
    { t: "Roadmap", d: "A 90-day plan with budgets, targets and creative direction.", g: ["Channel plan", "Targets set"], I: IconCompass },
    { t: "Launch & grow", d: "We ship, test and report openly on leads, sales and reach.", g: ["Live campaigns", "Regular reports"], I: IconRocket },
  ];
  const roles: [Ico, string][] = [
    [IconCompass, "Strategists"],
    [IconPen, "Designers"],
    [IconCode, "Developers"],
    [IconTarget, "Media buyers"],
  ];
  return (
    <section id="how" aria-labelledby="how-title" data-theme="paper">
      <div data-panel className={F}>
        <Kicker n={n} icon={<IconFlag size={14} />}>
          How we work
        </Kicker>
        <h2 id="how-title" className={`${H2} mt-3`}>
          From first call to compounding growth.
        </h2>

        <div aria-hidden className="relative mt-4 hidden h-32 lg:block">
          <span className="absolute inset-x-0 bottom-1 h-1.5 rounded-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_14px,transparent_14px_24px)] opacity-20" />
          {["Call", "Audit", "Roadmap", "Launch"].map((t, i) => (
            <span key={t} className="absolute bottom-4 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-bold shadow-md" style={{ left: `${12.5 + i * 25}%`, color: tone[i] }}>
              <IconFlag size={12} /> {t}
            </span>
          ))}
          <Walker />
        </div>
        <ol className="relative mt-7 grid gap-3 sm:grid-cols-2 lg:mt-3 lg:grid-cols-4">
          <span aria-hidden className="grad-bg absolute top-[2.6rem] right-[12%] left-[12%] hidden h-1 rounded-full opacity-50 lg:block" />
          {steps.map(({ t, d, g, I }, i) => (
            <li key={t} data-reveal="rise" className="relative rounded-[20px] border border-[var(--line)] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl text-white shadow-[0_12px_24px_-10px_rgb(29_11_54/0.5)]" style={{ background: tone[i] }}>
                  <I size={22} />
                </span>
                <span className="font-display text-[1.75rem] font-extrabold text-[var(--color-sand-300)]">0{i + 1}</span>
              </div>
              <p className="mt-3 font-display text-[1.1rem] font-extrabold">{t}</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-[var(--text-muted)]">{d}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.map((x) => (
                  <li key={x} className="flex items-center gap-1 rounded-full bg-[var(--color-sand-100)] px-2.5 py-1 text-[0.75rem] font-semibold">
                    <IconCheck size={12} className="text-[#00b37e]" /> {x}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_1fr]">
          <div className="relative overflow-hidden rounded-[22px] p-4 sm:p-6">
            <ArtImage palette={palettes.coral} seed={19.4} className="absolute inset-0" w={900} h={640} />
            <p className="relative flex w-fit items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-display text-[0.95rem] font-extrabold backdrop-blur">
              <IconUsers size={16} className="text-[#7b2cff]" /> The partnership
            </p>
            <div className="relative mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
              <div className="rounded-2xl bg-white/92 p-3 backdrop-blur sm:p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--color-ink)] text-white">
                  <IconGlobe size={18} />
                </span>
                <p className="mt-2 font-display text-[1.05rem] font-extrabold">Saratech</p>
                <ul className="mt-1.5 space-y-1 text-[0.75rem] text-[var(--text-muted)] sm:text-[0.8125rem]">
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> US brand & partner</li>
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> US-market strategy</li>
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> Your point of contact</li>
                </ul>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white font-display text-[1.25rem] font-extrabold text-[#ff2e7e] shadow-lg">+</span>
              <div className="rounded-2xl bg-white/92 p-3 backdrop-blur sm:p-4">
                <span className="grad-bg grid h-9 w-9 place-items-center rounded-xl text-white">
                  <IconTrophy size={18} />
                </span>
                <p className="mt-2 font-display text-[1.05rem] font-extrabold">Arobuz</p>
                <ul className="mt-1.5 space-y-1 text-[0.75rem] text-[var(--text-muted)] sm:text-[0.8125rem]">
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> 100+ brands grown</li>
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> 16 published case studies</li>
                  <li className="flex gap-1.5"><IconCheck size={13} className="mt-0.5 shrink-0 text-[#00b37e]" /> Full specialist team</li>
                </ul>
              </div>
            </div>
            <div className="relative mt-3 flex items-center gap-3 rounded-2xl bg-[var(--color-ink)] p-3.5 text-white sm:p-4">
              <span className="grad-bg grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                <IconRocket size={20} />
              </span>
              <span>
                <span className="block font-display text-[1rem] font-extrabold">= Your US growth team</span>
                <span className="text-[0.8125rem] text-white/75">One plan, one report, one point of contact.</span>
              </span>
            </div>
          </div>
          <div className="rounded-[22px] border border-[var(--line)] bg-white p-4 sm:p-6">
            <p className="flex items-center gap-2 font-display text-[1.05rem] font-extrabold">
              <IconUsers size={18} className="text-[#7b2cff]" /> Who’s on your team
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {roles.map(([I, t], i) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-[var(--color-sand-100)] p-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white" style={{ color: tone[i] }}>
                    <I size={20} />
                  </span>
                  <span className="text-[0.875rem] font-bold">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 rounded-2xl border border-dashed border-[var(--line-strong)] p-3 text-[0.8125rem] text-[var(--text-muted)]">
              <IconMessage size={18} className="shrink-0 text-[#ff2e7e]" /> One point of contact, and a shared report you can read in five minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ VOICES */
export function Voices({ d, n = "05" }: { d: HomeData; n?: string }) {
  return (
    <section id="clients" aria-labelledby="voice-title" data-theme="paper">
      <div data-panel className={`${F} grid gap-6 md:grid-cols-[0.8fr_2fr]`}>
        <div>
          <Kicker n={n} icon={<IconMessage size={14} />}>
            Clients
          </Kicker>
          <h2 id="voice-title" className={`${H2} mt-3`}>
            What Arobuz clients say.
          </h2>
          <div className="relative mt-5 overflow-hidden rounded-[22px] p-5 text-white">
            <ArtImage palette={palettes.plum} seed={41} className="absolute inset-0" w={500} h={500} />
            <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/90 text-[#7b2cff]">
              <IconQuote size={24} />
            </span>
            <p className="relative mt-4 font-display text-[2.4rem] leading-none font-extrabold">{d.voices.length}</p>
            <p className="relative max-w-[60%] text-[0.9rem] font-semibold">featured reviews from Arobuz clients, founders & CEOs</p>
            <Person pose="wave" who="maya" className="absolute right-1 -bottom-2 w-20 sm:w-24" />
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {d.voices.map((v, i) => (
            <li key={v.name} data-reveal="rise" className="flex flex-col rounded-[20px] border border-[var(--line)] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span style={{ color: tone[i % tone.length] }}>
                  <IconQuote size={26} />
                </span>
              </div>
              <blockquote className="mt-2 flex-1 text-[0.95rem] leading-relaxed">“{v.quote}”</blockquote>
              <div className="mt-4 flex items-center gap-3 border-t border-[var(--line)] pt-3">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                  <ArtImage palette={pal[(i + 2) % pal.length] as Palette} seed={50 + i * 4} className="absolute inset-0" w={96} h={96} />
                  <span className="absolute inset-0 grid place-items-center font-display font-extrabold text-white">{v.name.charAt(0)}</span>
                </span>
                <span className="min-w-0 text-[0.8125rem]">
                  <strong className="block">{v.name}</strong>
                  {v.role && (
                    <span className="flex items-center gap-1 truncate text-[var(--text-muted)]">
                      <IconBuilding size={13} /> {v.role}
                    </span>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =============================================================== CTA */
export function ArtCta({ d, n = "06" }: { d: HomeData; n?: string }) {
  const offer: [Ico, string][] = [
    [IconCalendar, "60-min strategy call"],
    [IconClipboard, "Channel audit"],
    [IconCompass, "Roadmap you keep"],
  ];
  return (
    <section id="start" aria-labelledby="cta-title" data-theme="paper" className="pb-16 sm:pb-20">
      <div className={FC}>
        <div className="relative overflow-hidden rounded-[28px] shadow-[0_40px_90px_-40px_rgb(29_11_54/0.6)] ring-1 ring-white/70 sm:rounded-[32px]">
          <div className="absolute inset-0">
            <ArtCanvas palette={palettes.plum} seed={8.8} zoom={1.2} />
          </div>
          <div className="relative grid gap-4 p-3 sm:p-6 md:grid-cols-[1.4fr_1fr] md:gap-6 md:p-10">
            <div className="self-center rounded-[22px] bg-white/90 p-5 backdrop-blur-md sm:p-7 md:p-8">
              <Kicker n={n} icon={<IconRocket size={14} />}>
                Next step
              </Kicker>
              <h2 id="cta-title" className={`${H2} mt-3`}>
                Bring a proven growth team to your US brand.
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {offer.map(([I, t], i) => (
                  <li key={t} className="flex items-center gap-2 rounded-xl bg-[var(--color-sand-100)] p-2.5 text-[0.8125rem] font-bold">
                    <span style={{ color: tone[i] }}>
                      <I size={18} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" data-magnetic className="btn btn-primary justify-center">
                  <IconCalendar size={18} /> Book the call
                </Link>
                <Link href="/free-audit" className="btn btn-secondary justify-center">
                  <IconClipboard size={18} /> Free audit only
                </Link>
              </div>
            </div>
            <div className="flex flex-col justify-end gap-3">
              <div aria-hidden className="relative flex items-end justify-center gap-1">
                <Bubble className="-top-2 left-[8%] hidden sm:block">Let’s grow!</Bubble>
                <Person pose="megaphone" who="sam" className="w-28 sm:w-32" />
                <Person pose="cheer" who="ava" className="w-24 sm:w-28" />
              </div>
              <StatTiles d={d} glass />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
