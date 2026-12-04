/**
 * Sarahtech homepage sections — original layout, built on the company's real
 * content and work (imported, rebranded to Sarahtech).
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { arobuzHome } from "@/content/arobuz/core";
import { services } from "@/content/arobuz/services";
import { caseStudies, workListing } from "@/content/arobuz/caseStudies";
import { company } from "@/content/site";
import { ArrowRight } from "@/components/ui/Icons";
import { IconBroadcast, IconBrush, IconCode, IconCursor, IconMegaphone, IconSearch, IconSpark, IconTarget, IconTrend } from "@/components/ui/InfoIcons";

const pick = (slug: string) => caseStudies.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ HERO */
export function Hero() {
  const collage = ["supratech-x", "meena-elements", "zukpack", "naya-nari"].map(pick).filter(Boolean) as typeof caseStudies;
  const leads = arobuzHome.stats.find((s) => /lead/i.test(s.label));
  const views = arobuzHome.stats.find((s) => /view/i.test(s.label));
  const fmt = (v?: string | null) => (v ?? "").replace("1,00,000+", "100,000+").replace(/\s+/g, "");
  return (
    <section aria-labelledby="hero-title" data-theme="paper" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 [background-image:radial-gradient(rgb(11_21_48/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000,transparent)]" />
        <div className="drift absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#3355ff] opacity-[0.14] blur-3xl" />
        <div className="drift-slow absolute top-1/2 right-[25%] h-[320px] w-[320px] rounded-full bg-[#2bd9a8] opacity-[0.14] blur-3xl" />
      </div>

      <div className="container-grid relative items-center gap-y-14">
        <div className="col-span-full lg:col-span-6">
          <p data-hero="pill" className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[0.875rem] font-medium text-[var(--color-ink)] shadow-[var(--shadow-soft)]">
            <span className="ping-soft relative h-2 w-2 rounded-full bg-[var(--color-mint)]" /> Growth marketing agency
          </p>
          <h1 id="hero-title" className="t-display-xl mt-6">
            {["We build the", "growth engines", "behind ambitious", "businesses."].map((line, i) => (
              <span key={line} className="block overflow-clip pb-[0.08em] -mb-[0.08em]">
                <span data-hero="line" className="block">
                  {i === 1 ? <span className="gradient-text">{line}</span> : line}
                </span>
              </span>
            ))}
          </h1>
          <p data-hero="fade" className="t-body-l muted mt-6 max-w-[46ch]">{company.proposition}</p>
          <div data-hero="fade" className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Book a strategy call <ArrowRight size={18} className="btn-arrow" />
            </Link>
            <Link href="/work" className="btn btn-secondary">
              See our work
            </Link>
          </div>
          <div data-hero="fade" className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {arobuzHome.clientLogos.slice(0, 4).map((l) => (
                <span key={l.src} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-white shadow-[var(--shadow-soft)]">
                  <Image src={l.src} alt="" fill sizes="44px" className="scale-150 object-contain" />
                </span>
              ))}
            </div>
            <p className="t-small muted">
              <strong className="font-semibold text-[var(--color-ink)]">{arobuzHome.trustedCount}</strong>
            </p>
          </div>
        </div>

        {/* real work collage */}
        <div data-pointer-scope className="relative col-span-full lg:col-span-6">
          <div className="grid grid-cols-6 grid-rows-6 gap-3 [aspect-ratio:1/0.92] md:gap-4">
            {collage.map((c, i) => (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                data-hero="tile"
                data-depth={[0.8, 1.6, 1.3, 0.6][i]}
                className={`group relative overflow-hidden rounded-[20px] bg-[var(--color-sand-100)] shadow-[var(--shadow-soft)] ${
                  ["col-span-4 row-span-4", "col-span-2 row-span-3", "col-span-2 row-span-3", "col-span-4 row-span-2"][i]
                }`}
                aria-label={`${c.client} case study`}
              >
                {c.coverImage && (
                  <Image src={c.coverImage.src} alt={c.coverImage.alt ?? `${c.client} project`} fill priority={i === 0} sizes="(min-width: 1280px) 30vw, 60vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-3 py-1 text-[0.75rem] font-semibold text-[var(--color-ink)] shadow-sm">{c.client}</span>
              </Link>
            ))}
          </div>
          {leads && (
            <div data-hero="badge" data-depth="2.6" className="absolute -bottom-6 -left-4 hidden sm:block">
             <div className="float-y rounded-[18px] border border-[var(--line)] bg-white p-4 shadow-[var(--shadow-lift)]">
              <p className="font-display text-[1.75rem] leading-none font-extrabold text-[var(--color-clay-600)]">{fmt(leads.value)}</p>
              <p className="t-small muted mt-1">{leads.label.replace(/…$/, "")}</p>
             </div>
            </div>
          )}
          {views && (
            <div data-hero="badge" data-depth="3" className="absolute -top-5 right-4 hidden sm:block">
             <div className="float-y-slow rounded-[18px] bg-[var(--color-ink)] p-4 text-white shadow-[var(--shadow-lift)]">
              <p className="font-display text-[1.75rem] leading-none font-extrabold text-[var(--color-mint)]">{fmt(views.value)}+</p>
              <p className="mt-1 text-[0.875rem] text-white/80">views delivered</p>
             </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- CLIENTS */
export function ClientStrip() {
  const logos = [...arobuzHome.clientLogos, ...arobuzHome.clientLogos];
  return (
    <section aria-label="Clients" data-theme="paper" className="border-y border-[var(--line)] py-10">
      <p className="t-label faint text-center">Brands that trust us</p>
      <div className="relative mt-6 overflow-hidden">
        <ul className="flex w-max animate-[logos_70s_linear_infinite] items-center gap-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {logos.map((l, i) => (
            <li key={`${l.src}-${i}`} aria-hidden={i >= arobuzHome.clientLogos.length} className="relative h-16 w-36 shrink-0 opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
              <Image src={l.src} alt={i < arobuzHome.clientLogos.length ? "Client logo" : ""} fill sizes="144px" className="scale-[1.4] object-contain" />
            </li>
          ))}
        </ul>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white" />
      </div>
      <style>{`@keyframes logos { to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}

/* ------------------------------------------------------------ SERVICES */
const icons: Record<string, (p: { size?: number }) => React.ReactNode> = {
  "paid-search-marketing": IconSearch,
  "search-engine-optimization": IconTrend,
  "email-marketing": IconBroadcast,
  "conversion-rate-optimization": IconCursor,
  "social-media-marketing": IconMegaphone,
  "ad-campaign": IconTarget,
  "influencer-marketing": IconSpark,
  "website-design": IconCode,
  "content-marketing": IconBrush,
};

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" data-theme="sand" className="section">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal="rise" className="max-w-[40rem]">
            <p className="t-label signal-text">What we do</p>
            <h2 id="services-title" className="t-display-l mt-3">
              Everything you need to grow, <span className="gradient-text">under one roof.</span>
            </h2>
          </div>
          <Link href="/services" className="btn btn-secondary">
            All services
          </Link>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.slug] ?? IconSpark;
            return (
              <li key={s.slug} data-reveal="rise">
                <Link href={`/services/${s.slug}`} data-spotlight className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-[var(--line)] bg-white p-7 transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--color-sand-200)] hover:shadow-[var(--shadow-lift)]">
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[var(--color-clay-100)] text-[var(--color-clay-600)] transition-colors group-hover:bg-[var(--color-clay-600)] group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <h3 className="t-heading-m mt-6">{s.name}</h3>
                  <p className="t-small muted mt-2 line-clamp-3 flex-1">{s.intro[0]}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[var(--color-clay-600)]">
                    Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- RESULTS */
export function Results() {
  const want = [/organic reach/i, /views/i, /leads/i];
  const stats = want.map((r) => arobuzHome.stats.find((s) => r.test(s.label))).filter(Boolean) as typeof arobuzHome.stats;
  const items = [
    ...stats.map((s) => ({ value: (s.value ?? "").replace("1,00,000+", "100,000+").replace(/\s+/g, ""), label: s.label.replace(/…$/, "").replace(/^Crossed over 1 Million Views$/i, "Views generated") })),
    { value: "100+", label: "Brands & business owners served" },
  ];
  return (
    <section aria-labelledby="results-title" data-theme="ink" className="section relative overflow-hidden">
      <div aria-hidden className="drift pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full bg-[#3355ff] opacity-25 blur-3xl" />
      <div aria-hidden className="drift-slow pointer-events-none absolute -bottom-40 right-0 h-[360px] w-[360px] rounded-full bg-[#2bd9a8] opacity-[0.12] blur-3xl" />
      <div className="container-wide relative">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div data-reveal="rise" className="md:col-span-7">
            <p className="t-label text-[var(--color-mint)]">Results</p>
            <h2 id="results-title" className="t-display-l mt-3 text-white">
              Growth you can <span className="gradient-text">measure.</span>
            </h2>
          </div>
          <p className="muted md:col-span-5">{arobuzHome.whyUs.body}</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((s) => (
            <li key={s.label} data-reveal="rise" data-spotlight className="rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <p data-count className="font-display text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-none font-extrabold text-white">{s.value}</p>
              <p className="mt-3 text-[0.9375rem] text-[var(--text-muted)]">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- PROCESS */
export function Process() {
  const steps = [
    { t: "Strategy call", d: "A 60-minute session to understand your business, goals and what’s working today." },
    { t: "In-depth audit", d: "We review your website, ads, search, social and content to find the biggest gaps." },
    { t: "Growth roadmap", d: "A clear, prioritised plan: which channels, what to build and how we’ll measure it." },
    { t: "Launch & optimise", d: "We execute, report transparently and keep improving what drives results." },
  ];
  return (
    <section aria-labelledby="process-title" data-theme="paper" className="section">
      <div className="container-wide">
        <div data-reveal="rise" className="max-w-[40rem]">
          <p className="t-label signal-text">How we work</p>
          <h2 id="process-title" className="t-display-l mt-3">
            From first call to <span className="gradient-text">compounding growth.</span>
          </h2>
        </div>
        <ol className="relative mt-12 grid gap-4 md:grid-cols-4">
          <div aria-hidden data-draw className="absolute top-[3.25rem] right-[12%] left-[12%] hidden h-[2px] bg-gradient-to-r from-[var(--color-clay-400)] to-[var(--color-mint)] md:block" />
          {steps.map((s, i) => (
            <li key={s.t} data-reveal="rise" data-spotlight className="relative rounded-[var(--radius-lg)] border border-[var(--line)] bg-white p-6">
              <span className="relative grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-[var(--color-ink)] font-display text-lg font-extrabold text-white shadow-[var(--shadow-soft)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-heading-m mt-5">{s.t}</h3>
              <p className="t-small muted mt-2">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- WHY US */
export function WhySarahtech() {
  const items = arobuzHome.differentiators;
  const img = pick("aranya-niran")?.coverImage ?? pick("greenverz")?.coverImage;
  return (
    <section aria-labelledby="why-title" data-theme="sand" className="section">
      <div className="container-grid items-center gap-y-12">
        <div className="relative col-span-full lg:col-span-5">
          {img && (
            <div data-clip className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-lift)]">
              <div data-parallax="70" className="absolute -inset-y-[8%] inset-x-0">
                <Image src={img.src} alt={img.alt ?? "Recent client work"} fill sizes="(min-width: 1280px) 35vw, 100vw" className="object-cover" />
              </div>
            </div>
          )}
          <div className="float-y absolute -right-4 -bottom-6 max-w-[16rem] rounded-[18px] bg-white p-5 shadow-[var(--shadow-lift)]">
            <p className="font-display text-lg font-bold">A partner, not a vendor.</p>
            <p className="t-small muted mt-1">One team across strategy, creative, tech and performance.</p>
          </div>
        </div>
        <div className="col-span-full lg:col-span-6 lg:col-start-7">
          <p data-reveal="rise" className="t-label signal-text">Why Sarahtech</p>
          <h2 id="why-title" className="t-display-l mt-3">
            Built around <span className="gradient-text">your goals</span>, not our templates.
          </h2>
          <ul className="mt-10 space-y-4">
            {items.map((d, i) => (
              <li key={d.title} data-reveal="rise" data-spotlight className="flex gap-5 rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-soft)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] font-display font-extrabold text-white" style={{ background: ["#2a45e8", "#0c7a5c", "#0b1530"][i % 3] }}>
                  {i + 1}
                </span>
                <span>
                  <span className="t-heading-m block">{d.title}</span>
                  <span className="t-small muted mt-1 block">{d.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- TESTIMONIALS */
export function Testimonials() {
  const list = workListing.testimonials;
  if (!list.length) return null;
  return (
    <section aria-labelledby="t-title" data-theme="paper" className="section">
      <div className="container-wide">
        <div data-reveal="rise" className="max-w-[40rem]">
          <p className="t-label signal-text">Testimonials</p>
          <h2 id="t-title" className="t-display-l mt-3">
            What our clients <span className="gradient-text">say.</span>
          </h2>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {list.map((t) => (
            <li key={t.name} data-reveal="rise" data-spotlight className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--line)] bg-white p-7 md:p-8">
              <div>
                <p aria-hidden className="font-display text-5xl leading-none text-[var(--color-clay-400)]">“</p>
                <blockquote className="t-body-l mt-2 text-[var(--color-ink)]">{t.quote}</blockquote>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-[var(--line)] pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-clay-100)] font-display font-bold text-[var(--color-clay-600)]">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="t-small muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */
export function Faq() {
  const { heading, items } = arobuzHome.howToChoose;
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-title" data-theme="sand" className="section">
      <div className="container-grid gap-y-10">
        <div data-reveal="rise" className="col-span-full lg:col-span-4">
          <p className="t-label signal-text">FAQ</p>
          <h2 id="faq-title" className="t-display-m mt-3">
            {heading}
          </h2>
          <Link href="/contact" className="btn btn-primary mt-8">
            Ask us anything
          </Link>
        </div>
        <div className="col-span-full space-y-3 lg:col-span-7 lg:col-start-6">
          {items.map((it, i) => (
            <details key={it.title} data-reveal="rise" open={i === 0} className="group rounded-[var(--radius-md)] border border-[var(--line)] bg-white p-6 open:shadow-[var(--shadow-soft)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.125rem] font-bold">
                {it.title}
                <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--color-clay-100)] text-[var(--color-clay-600)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="muted mt-3">{it.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
