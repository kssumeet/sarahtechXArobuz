/**
 * Website builds. Full mode (Work page): one row per project with a browser + phone mock-up,
 * summary, services, highlights, extra screens and a live-site link. Compact mode (homepage):
 * a card grid. Each project keeps its own site's colours. Server component.
 */
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/sarahtech/projects";
import { IconCheck, IconCode } from "@/components/ui/InfoIcons";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { F, H2, Kicker } from "@/components/home/art/ArtHome";

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Browser({ p, sizes }: { p: Project; sizes: string }) {
  const dark = p.theme === "dark";
  return (
    <div className={`overflow-hidden rounded-[14px] shadow-[0_30px_60px_-30px_rgb(29_11_54/0.6)] ring-1 ${dark ? "bg-[#111] ring-white/10" : "bg-white ring-[var(--line)]"}`}>
      <div className={`flex items-center gap-1.5 px-3 py-2 ${dark ? "bg-[#1a1a1a]" : "bg-[#f3f3f6]"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className={`ml-2 truncate rounded-md px-2 py-0.5 text-[0.7rem] ${dark ? "bg-black/60 text-white/60" : "bg-white text-[var(--text-muted)]"}`}>{host(p.url)}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={p.hero} alt={`${p.name} website home page`} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

const shell = (p: Project) =>
  p.theme === "dark"
    ? { className: "bg-[#07080b] text-white", style: undefined }
    : { className: "ring-1 ring-[var(--line)]", style: { background: `linear-gradient(140deg, ${p.tint ?? "#f4f4f6"}, #ffffff 70%)` } };

function LiveLink({ p, small = false }: { p: Project; small?: boolean }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full font-bold ${small ? "px-4 py-2 text-[0.82rem]" : "px-5 py-2.5 text-[0.9rem]"}`}
      style={{ background: p.accent, color: p.ink }}
    >
      Visit the live site <ArrowUpRight size={small ? 14 : 16} />
      <span className="sr-only">(opens {p.name} in a new tab)</span>
    </a>
  );
}

function Eyebrow({ p, children, className }: { p: Project; children: React.ReactNode; className: string }) {
  const dark = p.theme === "dark";
  return (
    <p className={`${className} font-bold uppercase ${dark ? "" : "text-[var(--text-muted)]"}`} style={dark ? { color: p.accent } : undefined}>
      {children}
    </p>
  );
}

function Row({ p, i }: { p: Project; i: number }) {
  const dark = p.theme === "dark";
  const sh = shell(p);
  return (
    <li className={`relative overflow-hidden rounded-[26px] p-4 sm:p-6 md:p-8 ${sh.className}`} style={sh.style}>
      {dark && <div aria-hidden className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ background: p.accent }} />}
      <div className={`relative grid items-center gap-6 lg:gap-10 ${i % 2 ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]"}`}>
        <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
          <Browser p={p} sizes="(min-width: 1280px) 720px, (min-width: 960px) 55vw, 100vw" />
          <div className="absolute -right-1 -bottom-4 hidden w-[22%] overflow-hidden rounded-[20px] border-[5px] border-[#111] shadow-[0_24px_40px_-16px_rgb(0_0_0/0.6)] sm:block">
            <div className="relative aspect-[390/844]">
              <Image src={p.mobile} alt={`${p.name} on mobile`} fill sizes="160px" className="object-cover object-top" />
            </div>
          </div>
        </div>
        <div>
          <Eyebrow p={p} className="text-[0.75rem] tracking-[0.1em]">
            Website build · {p.sector}
          </Eyebrow>
          <h3 className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight font-extrabold">{p.name}</h3>
          {p.location && <p className={`mt-1 text-[0.85rem] font-semibold ${dark ? "text-white/60" : "text-[var(--text-muted)]"}`}>{p.location}</p>}
          <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? "text-white/80" : "text-[var(--text-muted)]"}`}>{p.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.services.map((s) => (
              <li key={s} className={`rounded-full px-2.5 py-1 text-[0.75rem] font-bold ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white ring-1 ring-[var(--line)]"}`}>
                {s}
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid gap-2 text-[0.875rem] sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-0.5 shrink-0" style={{ color: p.accent }}>
                  <IconCheck size={15} />
                </span>
                <span className={dark ? "text-white/85" : ""}>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <LiveLink p={p} />
          </div>
        </div>
      </div>
      <ul className="relative mt-8 grid gap-3 sm:grid-cols-3">
        {p.shots.map((s) => (
          <li key={s.src} className={`relative aspect-[16/10] overflow-hidden rounded-[14px] ring-1 ${dark ? "ring-white/10" : "ring-[var(--line)]"}`}>
            <Image src={s.src} alt={s.alt} fill sizes="(min-width: 960px) 30vw, 100vw" className="object-cover object-top" />
          </li>
        ))}
      </ul>
    </li>
  );
}

function Card({ p }: { p: Project }) {
  const dark = p.theme === "dark";
  const sh = shell(p);
  return (
    <li className={`relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] p-3 sm:w-auto sm:p-4 ${sh.className}`} style={sh.style}>
      <Browser p={p} sizes="(min-width: 1100px) 360px, (min-width: 640px) 45vw, 100vw" />
      <div className="flex flex-1 flex-col px-1 pt-4">
        <Eyebrow p={p} className="text-[0.7rem] tracking-[0.08em]">
          {p.sector}
        </Eyebrow>
        <h3 className="mt-1 font-display text-[1.2rem] leading-tight font-extrabold">{p.name}</h3>
        <p className={`mt-2 line-clamp-2 text-[0.85rem] leading-relaxed ${dark ? "text-white/75" : "text-[var(--text-muted)]"}`}>{p.summary}</p>
        <div className="mt-auto pt-4">
          <LiveLink p={p} small />
        </div>
      </div>
    </li>
  );
}

export function ProjectShowcase({ compact = false }: { compact?: boolean }) {
  return compact ? (
    <ul aria-label="Website builds (swipe for more on phones)" className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
      {projects.map((p) => (
        <Card key={p.slug} p={p} />
      ))}
      <li className="flex w-[70%] shrink-0 snap-start sm:w-auto">
        <Link href="/work#builds" className="group grid w-full place-content-center gap-3 rounded-[22px] bg-[var(--color-ink)] p-6 text-center text-white">
          <span className="font-display text-[1.3rem] font-extrabold">See every build in detail</span>
          <span className="text-[0.85rem] text-white/70">Features, extra screens and mobile views.</span>
          <span className="grad-bg mx-auto grid h-11 w-11 place-items-center rounded-full transition-transform group-hover:translate-x-1">
            <ArrowRight size={17} />
          </span>
        </Link>
      </li>
    </ul>
  ) : (
    <ul className="space-y-5">
      {projects.map((p, i) => (
        <Row key={p.slug} p={p} i={i} />
      ))}
    </ul>
  );
}

/** Panel wrapper used on the homepage (compact) and the Work page (full). */
export function BuildsSection({ n, compact = false, id = "builds" }: { n: string; compact?: boolean; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-theme="paper">
      <div data-panel className={F}>
        <Kicker n={n} icon={<IconCode size={14} />}>
          Recent website builds
        </Kicker>
        <h2 id={`${id}-title`} className={`${H2} mt-3`}>
          Websites we’ve designed and built.
        </h2>
        <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
          {projects.length} live sites, from a Chicago lender to car care, sound, film, real estate, travel tech and non-profit, each with its own look. Click through and try them yourself.
        </p>
        <div className="mt-7">
          <ProjectShowcase compact={compact} />
        </div>
      </div>
    </section>
  );
}
