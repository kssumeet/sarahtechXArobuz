/**
 * v10 homepage: a dense, fully structured agency homepage in the bright palette.
 * Every section is built from the company's real content (imported, rebranded).
 */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { arobuzHome } from "@/content/arobuz/core";
import { services } from "@/content/arobuz/services";
import { caseStudies, workFilters, workListing } from "@/content/arobuz/caseStudies";
import { posts, formatDate, summary } from "@/content/arobuz/blog";
import { company } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { IconBolt, IconChart, IconCheck, IconFlag, IconRepeat, IconSearch, IconSpark, IconTarget, IconTrend, IconX } from "@/components/ui/InfoIcons";
import { ServiceTabs, type ServicePanel } from "./ServiceTabs";
import { tones } from "./tones";
import { CaseGrid, type CaseCard } from "./CaseGrid";

const pick = (slug: string) => caseStudies.find((c) => c.slug === slug);
const tidy = (v?: string | null) => (v ?? "").replace("1,00,000+", "100,000+").replace(/\s+/g, "");
const sentence = (n: string) => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
const stat = (re: RegExp) => arobuzHome.stats.find((s) => re.test(s.label));

function Label({ children, tone = "#ff2e7e" }: { children: React.ReactNode; tone?: string }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.8125rem] font-bold tracking-wide uppercase shadow-[var(--shadow-soft)]" style={{ color: tone }}>
      <span className="h-2 w-2 rounded-full" style={{ background: tone }} />
      {children}
    </p>
  );
}

function Head({ label, tone, title, intro, action }: { label: string; tone?: string; title: React.ReactNode; intro?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div data-reveal="rise" className="max-w-[46rem]">
        <Label tone={tone}>{label}</Label>
        <h2 className="mt-4 font-display text-[clamp(2rem,1.3rem+2.8vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">{title}</h2>
        {intro && <p className="muted mt-4 max-w-[58ch] text-[1.0625rem] leading-relaxed">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/* =============================================================== HERO */
export function DenseHero() {
  const imgs = ["meena-elements", "zukpack", "aranya-niran"].map(pick).filter((c) => c?.coverImage);
  const leads = tidy(stat(/leads generated/i)?.value) || "100,000+";
  const views = `${tidy(stat(/million views/i)?.value) || "1M"}+`;
  const ntpl = pick("ntpl")?.results.find((r) => /organic transactions/i.test(r.label))?.value?.replace(/\s+/g, "");
  return (
    <section aria-labelledby="hero-title" data-theme="paper" className="relative overflow-hidden pt-28 pb-14 md:pt-32 md:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dots-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_75%_40%,#000,transparent)]" />
        <div className="drift absolute -top-32 -right-20 h-[520px] w-[520px] rounded-full bg-[#ff2e7e] opacity-[0.16] blur-3xl" />
        <div className="drift-slow absolute top-1/3 right-1/4 h-[420px] w-[420px] rounded-full bg-[#7b2cff] opacity-[0.14] blur-3xl" />
        <div className="drift absolute -bottom-40 left-[10%] h-[380px] w-[380px] rounded-full bg-[#ffb800] opacity-[0.16] blur-3xl" />
      </div>
      <div className="container-grid relative items-center gap-y-14">
        <div className="col-span-full lg:col-span-6">
          <p data-hero="pill" className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2 text-[0.875rem] font-semibold shadow-[var(--shadow-soft)]">
            <span className="text-[#ffb800]">★★★★★</span> Growth marketing agency · {company.country}
          </p>
          <h1 id="hero-title" className="mt-6 font-display text-[clamp(2.6rem,1.2rem+4.2vw,4.9rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
            <span className="block overflow-clip pb-[0.06em]">
              <span data-hero="line" className="block">
                Grow faster with
              </span>
            </span>
            <span className="block overflow-clip pb-[0.06em]">
              <span data-hero="line" className="block">
                one team that
              </span>
            </span>
            <span className="block overflow-clip pb-[0.06em]">
              <span data-hero="line" className="block">
                <span className="grad-text">does it all.</span>
              </span>
            </span>
          </h1>
          <p data-hero="fade" className="muted mt-6 max-w-[48ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-relaxed">
            {company.proposition}
          </p>
          <ul data-hero="fade" className="mt-6 grid gap-2.5">
            {[
              "Strategy, creative, tech and performance under one roof",
              `${leads} leads generated for our clients so far`,
              "Start with a free 60-minute strategy call",
            ].map((t, i) => (
              <li key={t} className="flex items-center gap-3 font-medium">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ background: tones[i] }}>
                  <IconCheck size={14} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div data-hero="fade" className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" data-magnetic className="btn btn-primary">
              Book a free strategy call <ArrowRight size={18} className="btn-arrow" />
            </Link>
            <Link href="/work" className="btn btn-secondary">
              See {caseStudies.length} success stories
            </Link>
          </div>
          <div data-hero="fade" className="mt-8 flex items-center gap-4 border-t border-[var(--line)] pt-6">
            <div className="flex -space-x-3">
              {arobuzHome.clientLogos.slice(0, 5).map((l) => (
                <span key={l.src} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-white shadow-[var(--shadow-soft)]">
                  <Image src={l.src} alt="" fill sizes="44px" className="scale-150 object-contain" />
                </span>
              ))}
            </div>
            <p className="text-[0.9375rem] leading-snug">
              <strong className="font-display font-extrabold">{arobuzHome.trustedCount}</strong>
            </p>
          </div>
        </div>

        <div data-pointer-scope className="relative col-span-full lg:col-span-6">
          <div className="grid grid-cols-5 grid-rows-6 gap-3 [aspect-ratio:1/0.95] md:gap-4">
            {imgs.map((c, i) => (
              <Link
                key={c!.slug}
                href={`/work/${c!.slug}`}
                data-hero="tile"
                aria-label={`${c!.client} case study`}
                className={`group relative overflow-hidden rounded-[26px] shadow-[var(--shadow-lift)] ${["col-span-3 row-span-6", "col-span-2 row-span-3", "col-span-2 row-span-3"][i]}`}
              >
                <Image src={c!.coverImage!.src} alt={c!.coverImage!.alt ?? `${c!.client} project`} fill priority={i === 0} sizes="(min-width: 1280px) 30vw, 60vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[0.75rem] font-bold">{c!.client}</span>
              </Link>
            ))}
          </div>
          <div data-hero="badge" data-depth="2" className="absolute top-[8%] -left-3 hidden w-48 rounded-2xl bg-white p-4 shadow-[var(--shadow-lift)] sm:block md:-left-8">
            <p className="text-[0.75rem] font-bold text-[var(--text-muted)] uppercase">Views generated</p>
            <p data-count className="grad-text font-display text-[2rem] leading-none font-extrabold">
              {views}
            </p>
            <div aria-hidden className="mt-3 flex h-10 items-end gap-1">
              {[30, 45, 38, 60, 52, 75, 90].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: tones[i % 3] }} />
              ))}
            </div>
          </div>
          <div data-hero="badge" data-depth="2.6" className="absolute -right-2 bottom-[30%] hidden items-center gap-3 rounded-2xl bg-[var(--color-ink)] p-4 text-white shadow-[var(--shadow-lift)] sm:flex md:-right-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#ffd23f] text-[var(--color-ink)]">
              <IconTrend size={22} />
            </span>
            <span>
              <span className="block font-display text-[1.5rem] leading-none font-extrabold">{ntpl ?? "78%"}</span>
              <span className="text-[0.8125rem] text-white/75">more organic transactions · NTPL</span>
            </span>
          </div>
          <div data-hero="badge" data-depth="1.6" className="absolute -bottom-5 left-[12%] hidden items-center gap-3 rounded-full bg-white py-2.5 pr-5 pl-2.5 shadow-[var(--shadow-lift)] sm:flex">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ff2e7e] text-white">
              <IconBolt size={20} />
            </span>
            <span className="text-[0.875rem] font-semibold">
              <strong className="font-display font-extrabold">100 leads</strong> in a single day · Zukpack
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== LOGO WALL */
export function LogoWall() {
  const logos = arobuzHome.clientLogos;
  const half = Math.ceil(logos.length / 2);
  const rows = [logos.slice(0, half), logos.slice(half)];
  return (
    <section aria-label="Clients" data-theme="sand" className="border-y border-[var(--line)] py-12">
      <div className="container-wide flex flex-wrap items-center justify-between gap-4">
        <p className="font-display text-[1.25rem] font-extrabold">
          Trusted by <span className="grad-text">100+ brands</span> and business owners
        </p>
        <Link href="/work" className="inline-flex items-center gap-1.5 font-semibold text-[var(--signal)]">
          See their stories <ArrowRight size={16} />
        </Link>
      </div>
      <div className="relative mt-8 space-y-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {rows.map((row, r) => (
          <ul key={r} className={`marquee flex w-max gap-4 ${r ? "marquee-rev" : ""}`} style={{ "--speed": `${55 + r * 10}s` } as React.CSSProperties}>
            {[...row, ...row].map((l, i) => (
              <li key={`${l.src}-${i}`} aria-hidden={i >= row.length} className="relative h-20 w-40 shrink-0 rounded-2xl border border-[var(--line)] bg-white">
                <Image src={l.src} alt={i < row.length ? "Client logo" : ""} fill sizes="160px" className="scale-[1.25] object-contain p-2" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

/* ========================================================== STATS BAND */
export function StatsBand() {
  const items = [
    { v: `${tidy(stat(/million views/i)?.value) || "1M"}+`, l: "Views generated for clients", I: IconChart },
    { v: tidy(stat(/leads generated/i)?.value) || "100,000+", l: "Leads generated so far", I: IconTarget },
    { v: tidy(stat(/organic reach/i)?.value) || "10K", l: "Organic reach on a single reel", I: IconTrend },
    { v: "100+", l: "Brands & business owners served", I: IconSpark },
    { v: String(caseStudies.length), l: "Published success stories", I: IconFlag },
    { v: String(services.length), l: "Services under one roof", I: IconRepeat },
  ];
  return (
    <section aria-label="Sarahtech in numbers" data-theme="paper" className="py-[var(--space-block)]">
      <div className="container-wide">
        <div className="grad-bg relative overflow-hidden rounded-[32px] p-6 text-white md:p-10">
          <div aria-hidden className="absolute -top-20 -right-10 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#ffd23f]/30 blur-2xl" />
          <ul className="relative grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {items.map(({ v, l, I }) => (
              <li key={l} data-reveal="rise" className="rounded-2xl bg-white/12 p-5 ring-1 ring-white/25 backdrop-blur-sm">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#7b2cff]">
                  <I size={20} />
                </span>
                <p data-count className="mt-4 font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.6rem)] leading-none font-extrabold">
                  {v}
                </p>
                <p className="mt-2 text-[0.875rem] leading-snug text-white/90">{l}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ SERVICES */
export function ServicesExplorer() {
  const wants: Record<string, string[]> = {
    "paid-search-marketing": ["Paid ads", "Digital marketing"],
    "search-engine-optimization": ["SEO"],
    "email-marketing": ["Digital marketing", "Content"],
    "conversion-rate-optimization": ["Website design", "Digital marketing"],
    "social-media-marketing": ["Social media"],
    "ad-campaign": ["Paid ads", "Social media"],
    "influencer-marketing": ["Social media", "Content"],
    "website-design": ["Website design"],
    "content-marketing": ["Content"],
  };
  const used = new Set<string>();
  const panels: ServicePanel[] = services.map((s) => {
    const pool = caseStudies.filter((c) => c.coverImage);
    const match =
      (wants[s.slug] ?? []).flatMap((w) => pool.filter((c) => c.services.includes(w))).find((c) => !used.has(c.slug)) ?? pool.find((c) => !used.has(c.slug));
    if (match) used.add(match.slug);
    return {
      slug: s.slug,
      name: sentence(s.name),
      intro: s.intro[0] ?? "",
      included: s.included.items.map((t) => (t.subheading ?? "").replace(/^\d+\.\s*/, "")).filter(Boolean).slice(0, 4),
      features: s.features.map((f) => f.title).slice(0, 3),
      image: match?.coverImage?.src ?? null,
      project: match ? { client: match.client, slug: match.slug } : null,
    };
  });
  return (
    <section aria-labelledby="svc-title" data-theme="paper" className="section">
      <div className="container-wide">
        <Head
          label="What we do"
          tone="#7b2cff"
          title={
            <span id="svc-title">
              Nine services. <span className="grad-text">One growth team.</span>
            </span>
          }
          intro="Pick a service to see exactly what’s included. Most clients combine three or more, and we run them as one joined-up plan."
          action={
            <Link href="/services" className="btn btn-secondary">
              All services <ArrowRight size={16} className="btn-arrow" />
            </Link>
          }
        />
        <ServiceTabs items={panels} />
      </div>
    </section>
  );
}

/* ============================================================== WHY US */
export function WhyUs() {
  const a = pick("royal-ritz")?.coverImage ?? pick("greenverz")?.coverImage;
  const b = pick("shingar-silky")?.coverImage ?? pick("swfi")?.coverImage;
  const points = [
    ...arobuzHome.differentiators.map((d) => ({ t: d.title || d.kicker, d: d.body })),
    { t: "One team, every channel", d: "Strategy, creative, tech and performance people work from the same plan, so nothing falls between agencies." },
    { t: "Clear, regular reporting", d: "You always see what’s working, what isn’t and what we’re changing next." },
    { t: "Fast, focused execution", d: "We launch quickly, test what matters and keep improving the things that move your numbers." },
  ].slice(0, 6);
  const icons = [IconSearch, IconTarget, IconRepeat, IconSpark, IconChart, IconBolt];
  return (
    <section aria-labelledby="why-title" data-theme="sand" className="section">
      <div className="container-grid items-start gap-y-12">
        <div className="relative col-span-full lg:sticky lg:top-28 lg:col-span-5">
          <div className="grid grid-cols-5 gap-4">
            {a && (
              <div data-clip className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-[26px] shadow-[var(--shadow-lift)]">
                <Image src={a.src} alt={a.alt ?? "Client work"} fill sizes="(min-width: 960px) 25vw, 60vw" className="object-cover" />
              </div>
            )}
            {b && (
              <div data-clip className="relative col-span-2 mt-16 aspect-[3/5] overflow-hidden rounded-[26px] shadow-[var(--shadow-lift)]">
                <Image src={b.src} alt={b.alt ?? "Client work"} fill sizes="(min-width: 960px) 16vw, 40vw" className="object-cover" />
              </div>
            )}
          </div>
          <div className="float-y absolute -bottom-6 left-6 rounded-2xl bg-[var(--color-ink)] px-5 py-4 text-white shadow-[var(--shadow-lift)]">
            <p className="font-display text-[1.25rem] font-extrabold">A partner, not a vendor.</p>
            <p className="text-[0.875rem] text-white/75">One team · one plan · one report</p>
          </div>
          <span aria-hidden className="absolute -top-5 -right-3 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-[#ffd23f] text-center font-display text-[0.9rem] leading-tight font-extrabold text-[var(--color-ink)] shadow-[var(--shadow-lift)]">
            16
            <br />
            stories
          </span>
        </div>
        <div className="col-span-full lg:col-span-6 lg:col-start-7">
          <Head label="Why Sarahtech" tone="#ff5a36" title={<span id="why-title">Built around your goals, not our templates.</span>} intro={arobuzHome.whyUs.body} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => {
              const I = icons[i];
              return (
                <li key={p.t} data-reveal="rise" className="card-lift rounded-2xl border border-[var(--line)] bg-white p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: tones[i % tones.length] }}>
                    <I size={22} />
                  </span>
                  <p className="mt-3 font-display text-[1.0625rem] leading-snug font-extrabold">{p.t}</p>
                  <p className="muted mt-1.5 line-clamp-3 text-[0.9rem] leading-relaxed">{p.d}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== COMPARISON */
type Mark = "yes" | "some" | "no";
export function Comparison() {
  const rows: [string, Mark, Mark, Mark][] = [
    ["Strategy and execution in one team", "yes", "some", "no"],
    ["Branding, content and design", "yes", "yes", "some"],
    ["SEO, paid ads and social media", "yes", "some", "some"],
    ["Website design and conversion work", "yes", "no", "some"],
    ["Clear, regular reporting", "yes", "some", "no"],
    ["One point of contact for everything", "yes", "no", "yes"],
    ["Scales up as you grow", "yes", "some", "no"],
  ];
  const cell = (m: Mark, hi = false) =>
    m === "yes" ? (
      <span className={`mx-auto grid h-8 w-8 place-items-center rounded-full ${hi ? "bg-white text-[#7b2cff]" : "bg-[#e7f8f0] text-[#00875f]"}`} aria-label="Yes">
        <IconCheck size={16} />
      </span>
    ) : m === "some" ? (
      <span className="mx-auto block w-fit rounded-full bg-[#fff3d6] px-2.5 py-1 text-[0.75rem] font-bold text-[#8a5a00]">Sometimes</span>
    ) : (
      <span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-[#ffe8ea] text-[#c4203a]" aria-label="No">
        <IconX size={14} />
      </span>
    );
  return (
    <section aria-labelledby="cmp-title" data-theme="paper" className="section">
      <div className="container-wide">
        <Head label="Compare" tone="#00b37e" title={<span id="cmp-title">Why brands switch to Sarahtech</span>} intro="One integrated team instead of juggling several agencies and freelancers." />
        <div data-reveal="rise" className="mt-10 overflow-x-auto rounded-[26px] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="p-5 font-display text-[1rem] font-extrabold">
                  What you get
                </th>
                <th scope="col" className="grad-bg w-[20%] p-5 text-center font-display text-[1.05rem] font-extrabold text-white">
                  Sarahtech
                </th>
                <th scope="col" className="w-[20%] p-5 text-center font-display text-[1rem] font-bold text-[var(--text-muted)]">
                  Typical agency
                </th>
                <th scope="col" className="w-[20%] p-5 text-center font-display text-[1rem] font-bold text-[var(--text-muted)]">
                  Freelancer
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, a, b, c]) => (
                <tr key={label} className="border-t border-[var(--line)]">
                  <th scope="row" className="p-4 pl-5 text-[0.95rem] font-semibold">
                    {label}
                  </th>
                  <td className="bg-[#7b2cff]/[0.06] p-4">{cell(a)}</td>
                  <td className="p-4">{cell(b)}</td>
                  <td className="p-4">{cell(c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ============================================================= PROCESS */
export function ProcessTimeline() {
  const steps = [
    { t: "Strategy call", d: "A 60-minute session to understand your business, goals and what’s working today.", g: ["Goals & KPIs agreed", "Quick wins spotted"], I: IconFlag },
    { t: "In-depth audit", d: "We review your website, ads, search, social and content to find the biggest gaps.", g: ["Channel-by-channel audit", "Competitor snapshot"], I: IconSearch },
    { t: "Growth roadmap", d: "A clear, prioritised plan: which channels, what to build and how we’ll measure it.", g: ["90-day plan", "Budget & targets"], I: IconTarget },
    { t: "Launch & optimise", d: "We execute, report openly and keep improving what drives results.", g: ["Regular reports", "Continuous testing"], I: IconRepeat },
  ];
  return (
    <section aria-labelledby="proc-title" data-theme="sand" className="section dots-bg">
      <div className="container-wide">
        <Head label="How we work" tone="#ff2e7e" title={<span id="proc-title">From first call to compounding growth</span>} />
        <ol className="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute top-10 right-[10%] left-[10%] hidden h-1 rounded-full bg-[image:var(--brand-gradient-x)] opacity-40 lg:block" />
          {steps.map(({ t, d, g, I }, i) => (
            <li key={t} data-reveal="rise" className="card-lift relative rounded-[24px] border border-[var(--line)] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="relative grid h-20 w-20 place-items-center rounded-full text-white shadow-[var(--shadow-lift)]" style={{ background: tones[i] }}>
                  <I size={32} />
                </span>
                <span className="font-display text-[3rem] leading-none font-extrabold text-[var(--color-sand-300)]">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-[1.3rem] font-extrabold">{t}</h3>
              <p className="muted mt-2 text-[0.95rem] leading-relaxed">{d}</p>
              <ul className="mt-4 space-y-1.5 border-t border-[var(--line)] pt-4">
                {g.map((x) => (
                  <li key={x} className="flex items-center gap-2 text-[0.875rem] font-semibold">
                    <IconCheck size={14} className="text-[#00b37e]" /> {x}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ========================================================== CASE STUDIES */
export function CaseStudies() {
  const order = ["supratech-x", "meena-elements", "zukpack", "ntpl", "aranya-niran", "home-raaga", "shivaay", "naya-nari", "royal-ritz", "shingar-silky", "overseas-traders", "swfi", "qx-global-group", "shree-laxmidas-jewellers"];
  const cards: CaseCard[] = order
    .map(pick)
    .filter((c) => c?.coverImage)
    .map((c) => ({
      slug: c!.slug,
      client: c!.client,
      services: c!.services,
      results: c!.results.filter((r) => r.value).map((r) => ({ value: r.value!.replace(/\s+/g, ""), label: r.label })),
      img: c!.coverImage!.src,
      alt: c!.coverImage!.alt ?? `${c!.client} project`,
    }));
  const used = new Set(cards.flatMap((c) => c.services));
  return (
    <section aria-labelledby="work-title" data-theme="paper" className="section">
      <div className="container-wide">
        <Head
          label="Success stories"
          tone="#ff5a36"
          title={
            <span id="work-title">
              Brands we’ve <span className="grad-text">helped grow</span>
            </span>
          }
          intro={`${caseStudies.length} published case studies across branding, social, SEO, websites and performance.`}
          action={
            <Link href="/work" className="btn btn-primary">
              View all work <ArrowRight size={16} className="btn-arrow" />
            </Link>
          }
        />
        <CaseGrid items={cards} filters={workFilters.filter((f) => used.has(f))} />
      </div>
    </section>
  );
}

/* ============================================================ SNAPSHOTS */
export function Snapshots() {
  const s = arobuzHome.snapshots;
  if (!s.images.length) return null;
  return (
    <section aria-labelledby="snap-title" data-theme="ink" className="section relative overflow-hidden">
      <div aria-hidden className="absolute -top-40 -left-20 h-96 w-96 rounded-full bg-[#ff2e7e] opacity-25 blur-3xl" />
      <div aria-hidden className="absolute -right-20 -bottom-40 h-96 w-96 rounded-full bg-[#7b2cff] opacity-30 blur-3xl" />
      <div className="container-wide relative">
        <div data-reveal="rise" className="max-w-[46rem]">
          <p className="t-label text-[#ffd23f]">Real campaign results</p>
          <h2 id="snap-title" className="mt-3 font-display text-[clamp(2rem,1.3rem+2.6vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-white">
            Snapshots from our clients’ dashboards
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.images.filter((_, k) => k !== 1 && k !== 3).slice(0, 4).map((img, i) => (
            <li key={img.src} data-reveal="rise" className={`overflow-hidden rounded-2xl bg-white/10 p-2 ring-1 ring-white/15 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] ${i % 2 === 1 ? "lg:translate-y-6" : ""}`}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#17171b]">
                <Image src={img.src} alt={img.alt ?? "Campaign results screenshot"} fill sizes="(min-width: 960px) 30vw, 50vw" className="object-contain" />
              </div>
            </li>
          ))}
        </ul>
        {s.disclaimer && (
          <p className="mt-14 max-w-[90ch] text-[0.8125rem] leading-relaxed text-white/60">
            <strong className="text-white/80">{s.disclaimerTitle || "Disclaimer"}:</strong> {s.disclaimer}
          </p>
        )}
      </div>
    </section>
  );
}

/* ========================================================= TESTIMONIALS */
export function Reviews() {
  const list = workListing.testimonials;
  if (!list.length) return null;
  const clean = (q: string) => q.replace(/^[“"]+|[”"]+$/g, "").trim().replace(/[.!]*!+[.!]*$/, "!").replace(/\.{2,}$/, ".");
  return (
    <section aria-labelledby="rev-title" data-theme="sand" className="section">
      <div className="container-grid gap-y-10">
        <div className="col-span-full lg:col-span-4">
          <div className="grad-bg sticky top-28 rounded-[28px] p-8 text-white">
            <span aria-hidden className="font-display text-[5rem] leading-[0.6] font-extrabold">“</span>
            <h2 id="rev-title" className="mt-4 font-display text-[2.2rem] leading-[1.02] font-extrabold tracking-[-0.03em]">
              Kind words from our clients
            </h2>
            <p className="mt-3 text-white/90">Real feedback from the founders and teams we work with.</p>
            <Link href="/work" className="btn mt-6 !border-white !bg-white !text-[#1d0b36]">
              Read success stories <ArrowRight size={16} className="btn-arrow" />
            </Link>
          </div>
        </div>
        <ul className="col-span-full grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {list.map((t, i) => (
            <li key={t.name} data-reveal="rise" className="card-lift flex flex-col justify-between rounded-[24px] border-t-[6px] bg-white p-6 shadow-[var(--shadow-soft)]" style={{ borderTopColor: tones[i % tones.length] }}>
              <div>
                <p aria-hidden className="text-[#ffb800]">★★★★★</p>
                <blockquote className="mt-3 text-[1.02rem] leading-relaxed">{clean(t.quote)}</blockquote>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-[var(--line)] pt-4">
                <span className="grid h-11 w-11 place-items-center rounded-full font-display font-extrabold text-white" style={{ background: tones[i % tones.length] }}>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold capitalize">{t.name.toLowerCase()}</span>
                  <span className="text-[0.875rem] text-[var(--text-muted)]">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ======================================================== AUDIT + CALL */
export function AuditBand() {
  const c = arobuzHome.consultation;
  const steps = c.bullets.length ? c.bullets.map((b) => b.replace(/\s+-\s*/g, "-").replace("In- depth", "In-depth")) : ["60-min strategy call", "In-depth audit", "Growth roadmap"];
  return (
    <section aria-labelledby="audit-title" data-theme="paper" className="section">
      <div className="container-wide grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div data-reveal="rise" className="relative overflow-hidden rounded-[30px] bg-[var(--color-ink)] p-8 text-white md:p-12">
          <div aria-hidden className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#ff2e7e] opacity-40 blur-2xl" />
          <span className="relative inline-block -rotate-3 rounded-full bg-[#ffd23f] px-4 py-1.5 text-[0.8125rem] font-extrabold text-[var(--color-ink)]">FREE · no obligation</span>
          <h2 id="audit-title" className="relative mt-5 font-display text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            Get a free marketing audit of your brand
          </h2>
          <p className="relative mt-4 max-w-[46ch] text-white/80">We’ll review your website, search, ads, social and content, and show you the quickest wins.</p>
          <ul className="relative mt-6 grid gap-2 sm:grid-cols-2">
            {["Website & conversion check", "SEO & search visibility", "Ads & social performance", "Content & brand review"].map((x) => (
              <li key={x} className="flex items-center gap-2 text-[0.95rem]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#00b37e]">
                  <IconCheck size={12} />
                </span>
                {x}
              </li>
            ))}
          </ul>
          <Link href="/free-audit" className="btn btn-primary relative mt-8 !border-[#ffd23f] !bg-[#ffd23f] !text-[var(--color-ink)]">
            Get my free audit <ArrowRight size={16} className="btn-arrow" />
          </Link>
        </div>
        <div data-reveal="rise" className="rounded-[30px] border border-[var(--line)] bg-white p-8 shadow-[var(--shadow-soft)] md:p-10">
          <h3 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.02em]">{c.heading || "Discover how we grow your business"}</h3>
          <ol className="mt-6 space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-2xl bg-[var(--color-sand-100)] p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-[1.25rem] font-extrabold text-white" style={{ background: tones[i] }}>
                  {i + 1}
                </span>
                <span className="font-display text-[1.1rem] font-bold">{s}</span>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="btn btn-secondary mt-6 w-full">
            Book a call now
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== FAQ */
export function FaqBlock() {
  const { heading, items } = arobuzHome.howToChoose;
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq-title" data-theme="sand" className="section">
      <div className="container-wide">
        <Head label="Buyer’s guide" tone="#7b2cff" title={<span id="faq-title">{heading}</span>} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((it, i) => (
            <details key={it.title} data-reveal="rise" open={i < 2} className="group rounded-2xl border border-[var(--line)] bg-white p-6 open:shadow-[var(--shadow-soft)]">
              <summary className="flex cursor-pointer list-none items-center gap-4 font-display text-[1.1rem] font-extrabold">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: tones[i % tones.length] }}>
                  {i + 1}
                </span>
                <span className="flex-1">{it.title}</span>
                <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-sand-200)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="muted mt-3 pl-14 leading-relaxed">{it.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ INSIGHTS */
export function LatestArticles() {
  const withImg = posts.filter((p) => p.featuredImage);
  const top = withImg.slice(0, 3);
  const more = posts.filter((p) => !top.includes(p)).slice(0, 5);
  if (!top.length) return null;
  return (
    <section aria-labelledby="blog-title" data-theme="paper" className="section">
      <div className="container-wide">
        <Head
          label="Insights"
          tone="#00b37e"
          title={<span id="blog-title">Marketing ideas you can use today</span>}
          action={
            <Link href="/insights" className="btn btn-secondary">
              All {posts.length} articles
            </Link>
          }
        />
        <div className="mt-10 grid items-start gap-5 lg:grid-cols-[2fr_1fr]">
          <ul className="grid gap-5 sm:grid-cols-3 lg:grid-cols-3">
            {top.map((p) => (
              <li key={p.slug}>
                <Link href={`/insights/${p.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white">
                  <span className="relative block aspect-[16/11] overflow-hidden bg-[var(--color-sand-100)]">
                    <Image src={p.featuredImage!.src} alt={p.featuredImage!.alt ?? ""} fill sizes="(min-width: 960px) 20vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-[0.8125rem] font-semibold text-[var(--signal)]">{formatDate(p.date)}</span>
                    <span className="mt-1.5 line-clamp-3 font-display text-[1.05rem] leading-snug font-extrabold">{p.title}</span>
                    <span className="muted mt-2 line-clamp-2 text-[0.875rem]">{summary(p, 110)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="rounded-[22px] border border-[var(--line)] bg-[var(--color-sand-100)] p-6">
            <p className="font-display text-[1.1rem] font-extrabold">More from the blog</p>
            <ul className="mt-4 divide-y divide-[var(--line)]">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link href={`/insights/${p.slug}`} className="group flex items-start justify-between gap-3 py-3.5">
                    <span>
                      <span className="line-clamp-2 text-[0.95rem] leading-snug font-semibold group-hover:text-[var(--signal)]">{p.title}</span>
                      <span className="text-[0.8125rem] text-[var(--text-faint)]">{formatDate(p.date)}</span>
                    </span>
                    <ArrowUpRight size={16} className="mt-1 shrink-0 text-[var(--signal)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================= CTA */
export function BigCta() {
  return (
    <section aria-labelledby="cta-title" data-theme="paper" className="pb-[var(--space-section)]">
      <div className="container-wide">
        <div className="grad-bg relative overflow-hidden rounded-[34px] px-7 py-14 text-white md:px-14 md:py-20">
          <div aria-hidden className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[#ffd23f]/35 blur-3xl" />
          <div aria-hidden className="absolute -right-16 -bottom-24 h-96 w-96 rounded-full border-[40px] border-white/15" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div data-reveal="rise">
              <h2 id="cta-title" className="font-display text-[clamp(2.1rem,1.3rem+2.8vw,3.6rem)] leading-[0.98] font-extrabold tracking-[-0.04em]">
                Ready to grow faster? Let’s build your growth engine.
              </h2>
              <p className="mt-5 max-w-[48ch] text-[1.125rem] text-white/90">Book a free 60-minute strategy call. We’ll audit what you have and map out how to grow.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" data-magnetic className="btn !border-white !bg-white !text-[#1d0b36]">
                  Book a strategy call <ArrowRight size={18} className="btn-arrow" />
                </Link>
                <Link href="/free-audit" className="btn !border-white/60 !text-white">
                  Get a free audit
                </Link>
              </div>
            </div>
            <ul data-reveal="rise" className="grid grid-cols-2 gap-3">
              {[
                ["60 min", "free strategy call"],
                [String(services.length), "services, one team"],
                [String(caseStudies.length), "success stories"],
                ["100+", "brands grown"],
              ].map(([v, l]) => (
                <li key={l} className="rounded-2xl bg-white/15 p-5 ring-1 ring-white/30 backdrop-blur-sm">
                  <p className="font-display text-[2rem] leading-none font-extrabold">{v}</p>
                  <p className="mt-1.5 text-[0.875rem] text-white/85">{l}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
