import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { company, primaryNav, socials } from "@/content/site";
import { services } from "@/content/arobuz/services";
import { arobuzHome } from "@/content/arobuz/core";
import { caseStudies } from "@/content/arobuz/caseStudies";
import { Wordmark } from "@/components/ui/Wordmark";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import {
  IconArrowUp,
  IconBrush,
  IconBroadcast,
  IconCart,
  IconGauge,
  IconBook,
  IconBuilding,
  IconCalendar,
  IconClipboard,
  IconCode,
  IconCursor,
  IconEye,
  IconGlobe,
  IconLayers,
  IconMail,
  IconMegaphone,
  IconMessage,
  IconPen,
  IconPhone,
  IconSearch,
  IconSpark,
  IconStar,
  IconTarget,
  IconTrend,
  IconTrophy,
  IconUsers,
} from "@/components/ui/InfoIcons";
import { ArtCanvas } from "@/components/home/art/Art";
import { palettes } from "@/components/home/art/gl";
import { Bubble, Person } from "@/components/home/art/Characters";
import { LogoMarquee } from "@/components/home/art/Scenes";
import { MotionToggle } from "./MotionToggle";
import { TrustStrip } from "@/components/home/art/TrustStrip";
import { WhatsAppIcon, whatsappHref } from "./WhatsApp";

type Ico = (p: { size?: number; className?: string }) => React.ReactNode;
const svcIcon: Record<string, Ico> = {
  "paid-search-marketing": IconSearch,
  "search-engine-optimization": IconTrend,
  "email-marketing": IconMail,
  "conversion-rate-optimization": IconCursor,
  "social-media-marketing": IconMegaphone,
  "ad-campaign": IconTarget,
  "influencer-marketing": IconStar,
  "website-design": IconCode,
  "content-marketing": IconPen,
  "branding-and-identity": IconBrush,
  "video-and-motion": IconBroadcast,
  "amazon-and-ecommerce": IconCart,
  "analytics-and-automation": IconGauge,
};
const navIcon: Record<string, Ico> = { "/services": IconLayers, "/work": IconTrophy, "/about": IconUsers, "/insights": IconBook, "/tools": IconGauge, "/contact": IconMessage };
const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];

export function Footer() {
  // Static on purpose: keeps the footer fully prerenderable. Update yearly.
  const year = 2026;
  const work = caseStudies.filter((c) => c.coverImage && ["zukpack", "meena-elements", "royal-ritz", "ntpl"].includes(c.slug)).slice(0, 4);
  const logos = arobuzHome.clientLogos.map((l) => l.src);
  const wa = whatsappHref();
  const marquee = "Let’s make your brand take flight ✦ Book a strategy call ✦ ";

  return (
    <footer data-theme="ink" className="relative isolate mt-28 overflow-x-clip bg-[#140726] text-white">
      {/* characters waving from the top edge */}
      <div aria-hidden data-footer-cast className="pointer-events-none absolute -top-[6.6rem] right-[6%] flex items-end gap-1 sm:-top-[8.2rem]">
        <Bubble className="-top-6 -left-24 hidden sm:block" tail="right">
          See you on the call!
        </Bubble>
        <Person pose="wave" who="maya" className="w-20 sm:w-24" />
        <Person pose="cheer" who="leo" className="w-20 sm:w-24" />
        <Person pose="megaphone" who="sam" flip className="hidden w-24 sm:block sm:w-28" />
      </div>

      {/* kinetic call-to-action band */}
      <Link href="/contact" className="group relative block overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 opacity-90">
          <ArtCanvas palette={palettes.sunset} seed={5.5} zoom={0.9} interactive={false} />
        </div>
        <div className="wall relative py-5 [mask-image:linear-gradient(90deg,#000_0,#000_calc(100%-11rem),transparent_calc(100%-5.5rem))] sm:py-7 sm:[mask-image:linear-gradient(90deg,#000_0,#000_calc(100%-15rem),transparent_calc(100%-8rem))]">
          <div className="wall-track" style={{ "--wall-speed": "28s" } as React.CSSProperties}>
            {[0, 1, 2, 3].map((k) => (
              <span key={k} aria-hidden={k > 0} className="shrink-0 pr-8 font-display text-[clamp(2.2rem,1.4rem+4vw,5.5rem)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-white drop-shadow-[0_6px_20px_rgb(29_11_54/0.45)] motion-reduce:[&:not(:first-child)]:hidden">
                {marquee}
              </span>
            ))}
          </div>
        </div>
        <span className="absolute top-1/2 right-4 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45 sm:right-8 sm:h-20 sm:w-20">
          <ArrowUpRight size={28} />
        </span>
      </Link>

      <div className="site site-pad relative pt-14">
        <div aria-hidden className="pointer-events-none absolute -top-10 -left-40 -z-10 h-80 w-80 rounded-full bg-[#7b2cff] opacity-30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute top-40 -right-40 -z-10 h-80 w-80 rounded-full bg-[#ff2e7e] opacity-25 blur-3xl" />

        <div className="grid gap-10 md:grid-cols-12">
          {/* brand */}
          <div className="md:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-4 max-w-[34ch] text-[1.05rem] leading-relaxed text-white/75">{company.positioning}</p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <span className="grad-bg grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                <IconGlobe size={20} />
              </span>
              <p className="text-[0.8125rem] leading-snug text-white/80">
                <strong className="block text-white">Sarahtech × Arobuz</strong>
                The US partner of the growth team behind 100+ brands.
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {(
                [
                  [IconEye, "1M+", "views"],
                  [IconTarget, "100,000+", "leads"],
                  [IconTrophy, String(caseStudies.length), "case studies"],
                ] as [Ico, string, string][]
              ).map(([I, v, l], i) => (
                <li key={l} className="rounded-2xl bg-white/[0.06] p-2.5 ring-1 ring-white/10">
                  <span style={{ color: tone[i] }}>
                    <I size={16} />
                  </span>
                  <p className="mt-1 font-display text-[0.95rem] leading-none font-extrabold">{v}</p>
                  <p className="text-[0.7rem] text-white/60">{l}</p>
                </li>
              ))}
            </ul>
            {(company.email || company.phone || wa || company.address) && (
              <ul className="mt-4 space-y-1.5 text-[0.875rem] text-white/80">
                {company.email && (
                  <li>
                    <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
                      <IconMail size={15} className="text-[#ffd23f]" /> {company.email}
                    </a>
                  </li>
                )}
                {company.phone && (
                  <li>
                    <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 hover:text-white">
                      <IconPhone size={15} className="text-[#ffd23f]" /> {company.phone}
                    </a>
                  </li>
                )}
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                      <WhatsAppIcon size={15} className="text-[#25d366]" /> WhatsApp {company.whatsapp}
                    </a>
                  </li>
                )}
                {company.address && (
                  <li className="flex items-start gap-2">
                    <IconBuilding size={15} className="mt-0.5 shrink-0 text-[#ffd23f]" /> {company.address}
                  </li>
                )}
              </ul>
            )}
            <TrustStrip dark className="mt-4" />
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/contact" className="btn btn-primary">
                <IconCalendar size={18} /> Book a strategy call
              </Link>
              <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.9375rem] font-bold text-white ring-1 ring-white/25 transition hover:bg-white/10">
                <IconClipboard size={18} /> Free audit
              </Link>
            </div>
          </div>

          {/* services */}
          <nav aria-label="Services" className="md:col-span-4">
            <h2 className="mb-4 flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.1em] text-white/55 uppercase">
              <IconLayers size={14} /> Services
            </h2>
            <ul className="grid gap-1.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {services.map((s, i) => {
                const I = svcIcon[s.slug] ?? IconSpark;
                return (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-center gap-2.5 rounded-xl p-1.5 text-[0.9rem] text-white/85 transition hover:bg-white/[0.06] hover:text-white">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white transition-transform group-hover:-rotate-6" style={{ background: tone[i % tone.length] }}>
                        <I size={15} />
                      </span>
                      {s.name.charAt(0).toUpperCase() + s.name.slice(1).toLowerCase()}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* company */}
          <nav aria-label="Company" className="md:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.1em] text-white/55 uppercase">
              <IconBuilding size={14} /> Company
            </h2>
            <ul className="space-y-1.5 text-[0.9rem]">
              {primaryNav.map((n) => {
                const I = navIcon[n.href] ?? IconSpark;
                return (
                  <li key={n.href}>
                    <Link href={n.href} className="group flex items-center gap-2 rounded-xl p-1.5 text-white/85 transition hover:bg-white/[0.06] hover:text-white">
                      <I size={16} className="text-white/50 group-hover:text-[#ffd23f]" /> {n.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href="/digital-products" className="group flex items-center gap-2 rounded-xl p-1.5 text-white/85 transition hover:bg-white/[0.06] hover:text-white">
                  <IconBook size={16} className="text-white/50 group-hover:text-[#ffd23f]" /> Guides
                </Link>
              </li>
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl p-1.5 text-white/85 hover:text-white">
                    <IconGlobe size={16} className="text-white/50" /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* latest work */}
          <div className="md:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.1em] text-white/55 uppercase">
              <IconTrophy size={14} /> Recent work
            </h2>
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {work.map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} className="group flex items-center gap-2.5 rounded-xl p-1 transition hover:bg-white/[0.06]">
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15">
                      <Image src={w.coverImage!.src} alt="" fill sizes="44px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 text-[0.8125rem] leading-tight">
                      <span className="block font-bold text-white">{w.client}</span>
                      <span className="text-white/55">Arobuz case study</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/work" className="mt-3 inline-flex items-center gap-1 text-[0.8125rem] font-bold text-[#ffd23f]">
              All case studies <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* brands strip */}
        <div className="mt-12 flex items-center gap-4 rounded-[22px] bg-white/[0.05] py-3 pl-4 ring-1 ring-white/10">
          <p className="hidden shrink-0 text-[0.8125rem] font-bold text-white/70 sm:block">
            Brands grown
            <br />
            by Arobuz
          </p>
          <div className="min-w-0 flex-1">
            <LogoMarquee logos={logos} speed={90} reverse />
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div aria-hidden className="relative mt-10 overflow-hidden select-none">
        <p className="grad-text translate-y-[18%] text-center font-display text-[clamp(4.5rem,1rem+19vw,22rem)] leading-[0.8] font-extrabold tracking-[-0.06em]">Sarahtech</p>
      </div>

      <div className="relative border-t border-white/10 bg-[#0e041c]">
        <div className="site site-pad flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-white/55">
            © {year} Sarahtech · in partnership with Arobuz. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[0.8125rem] text-white/70">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms
            </Link>
            <MotionToggle />
            <a href="#main" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20">
              <IconArrowUp size={14} /> Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
