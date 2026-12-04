/**
 * Website builds: each project as a browser + phone mock-up of the live site, what we built,
 * the standout features, and a link to the live site. Server component.
 */
import Image from "next/image";
import { projects } from "@/content/saratech/projects";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { IconCheck, IconCode } from "@/components/ui/InfoIcons";
import { F, H2, Kicker } from "@/components/home/art/ArtHome";
import Link from "next/link";

function Browser({ src, alt, url, dark }: { src: string; alt: string; url: string; dark: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[16px] shadow-[0_30px_60px_-30px_rgb(29_11_54/0.6)] ring-1 ${dark ? "bg-[#111] ring-white/10" : "bg-white ring-[var(--line)]"}`}>
      <div className={`flex items-center gap-1.5 px-3 py-2 ${dark ? "bg-[#1a1a1a]" : "bg-[#f3f3f6]"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className={`ml-2 truncate rounded-md px-2 py-0.5 text-[0.7rem] ${dark ? "bg-black/60 text-white/60" : "bg-white text-[var(--text-muted)]"}`}>{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 720px, (min-width: 960px) 55vw, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

export function ProjectShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="space-y-5">
      {projects.map((p, i) => {
        const dark = p.theme === "dark";
        return (
          <li key={p.slug} className={`relative overflow-hidden rounded-[26px] p-4 sm:p-6 md:p-8 ${dark ? "bg-[#05070a] text-white" : "bg-gradient-to-br from-[#eef4ff] via-white to-[#ecfbf4] ring-1 ring-[var(--line)]"}`}>
            {dark && <div aria-hidden className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: p.accent }} />}
            <div className={`relative grid items-center gap-6 lg:gap-10 ${i % 2 ? "lg:grid-cols-[1fr_1.25fr]" : "lg:grid-cols-[1.25fr_1fr]"}`}>
              <div className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <Browser src={p.hero} alt={`${p.name} website home page`} url={p.url} dark={dark} />
                <div className="absolute -right-1 -bottom-4 hidden w-[22%] overflow-hidden rounded-[20px] border-[5px] border-[#111] shadow-[0_24px_40px_-16px_rgb(0_0_0/0.6)] sm:block">
                  <div className="relative aspect-[390/844]">
                    <Image src={p.mobile} alt={`${p.name} on mobile`} fill sizes="160px" className="object-cover object-top" />
                  </div>
                </div>
              </div>
              <div>
                <p className={`text-[0.75rem] font-bold tracking-[0.1em] uppercase ${dark ? "" : "text-[var(--text-muted)]"}`} style={dark ? { color: p.accent } : undefined}>
                  Website build · {p.sector}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight font-extrabold">{p.name}</h3>
                <p className={`mt-1 text-[0.85rem] font-semibold ${dark ? "text-white/60" : "text-[var(--text-muted)]"}`}>{p.location}</p>
                <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? "text-white/80" : "text-[var(--text-muted)]"}`}>{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.services.map((s) => (
                    <li key={s} className={`rounded-full px-2.5 py-1 text-[0.75rem] font-bold ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white ring-1 ring-[var(--line)]"}`}>
                      {s}
                    </li>
                  ))}
                </ul>
                {!compact && (
                  <ul className="mt-5 grid gap-2 text-[0.875rem] sm:grid-cols-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <IconCheck size={15} className="mt-0.5 shrink-0" />
                        <span className={dark ? "text-white/85" : ""}>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-bold"
                  style={dark ? { background: p.accent, color: "#00141a" } : { background: "#0b1b3a", color: "white" }}
                >
                  Visit the live site <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            {!compact && (
              <ul className="relative mt-8 grid gap-3 sm:grid-cols-3">
                {p.shots.map((s) => (
                  <li key={s.src} className={`relative aspect-[16/10] overflow-hidden rounded-[14px] ring-1 ${dark ? "ring-white/10" : "ring-[var(--line)]"}`}>
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 960px) 30vw, 100vw" className="object-cover object-top" />
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Panel wrapper used on the homepage (compact) and the Work page (full). */
export function BuildsSection({ n, compact = false, id = "builds" }: { n: string; compact?: boolean; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-theme="paper">
      <div data-panel className={F}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker n={n} icon={<IconCode size={14} />}>
              Recent website builds
            </Kicker>
            <h2 id={`${id}-title`} className={`${H2} mt-3`}>
              Websites we’ve designed and built.
            </h2>
            <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-relaxed text-[var(--text-muted)]">Two very different brands, two very different sites: both live, both built by our team. Click through and try them yourself.</p>
          </div>
          {compact && (
            <Link href="/work#builds" className="inline-flex items-center gap-2 text-[0.9rem] font-bold text-[#7b2cff]">
              See the full builds <ArrowRight size={15} />
            </Link>
          )}
        </div>
        <div className="mt-7">
          <ProjectShowcase compact={compact} />
        </div>
      </div>
    </section>
  );
}
