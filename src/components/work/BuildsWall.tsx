/**
 * Homepage "Recent website builds" (v16p): a compact frosted panel, matching the rest of the page,
 * with a slow auto-gliding strip of live site cards (pauses on hover/focus). No pinning, so it
 * takes one short block of scroll. Reduced motion turns the strip into a plain swipe row.
 */
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/sarahtech/projects";
import { F, H2, Kicker } from "@/components/home/art/ArtHome";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { IconCode } from "@/components/ui/InfoIcons";

const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Card({ p, hidden }: { p: Project; hidden?: boolean }) {
  return (
    <li className="w-[260px] shrink-0 sm:w-[300px]" aria-hidden={hidden || undefined}>
      <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} className="group block overflow-hidden rounded-[18px] bg-white shadow-[0_18px_40px_-24px_rgb(29_11_54/0.55)] ring-1 ring-[var(--line)] transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1">
        <span className="flex items-center gap-1 bg-[#f3eef8] px-2.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-1.5 truncate text-[0.66rem] text-[var(--text-muted)]">{host(p.url)}</span>
        </span>
        <span className="relative block aspect-[16/10] overflow-hidden">
          <Image src={p.hero} alt={hidden ? "" : `${p.name} website`} fill sizes="300px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]" />
        </span>
        <span className="flex items-center justify-between gap-2 px-3 py-2.5">
          <span className="min-w-0">
            <span className="block truncate text-[0.66rem] font-bold tracking-[0.06em] text-[var(--text-muted)] uppercase">{p.sector}</span>
            <span className="block truncate font-display text-[0.98rem] font-extrabold">{p.name}</span>
          </span>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform group-hover:rotate-45" style={{ background: p.accent, color: p.ink }}>
            <ArrowUpRight size={14} />
            {!hidden && <span className="sr-only">Visit the live site (opens in a new tab)</span>}
          </span>
        </span>
      </a>
    </li>
  );
}

export function BuildsWall({ n }: { n: string }) {
  return (
    <section id="builds" aria-labelledby="builds-title" data-theme="paper">
      <div data-panel className={`${F} overflow-hidden`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker n={n} icon={<IconCode size={14} />}>
              Recent website builds
            </Kicker>
            <h2 id="builds-title" className={`${H2} mt-3`}>
              Websites we’ve <span className="grad-text">designed and built.</span>
            </h2>
            <p className="mt-2 max-w-[56ch] text-[0.95rem] text-[var(--text-muted)]">{projects.length} live sites across lending, car care, sound, film, real estate, travel tech and non-profit. Click any one to try it.</p>
          </div>
          <Link href="/work#builds" className="btn btn-primary">
            See every build <ArrowRight size={15} />
          </Link>
        </div>

        <div className="builds-strip -mx-4 mt-6 sm:-mx-7 md:-mx-9 xl:-mx-12">
          <ul className="builds-track flex w-max gap-4 px-4 py-3 sm:px-7 md:px-9 xl:px-12">
            {projects.map((p) => (
              <Card key={p.slug} p={p} />
            ))}
            {projects.map((p) => (
              <Card key={`dup-${p.slug}`} p={p} hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
