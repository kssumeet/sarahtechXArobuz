"use client";
/** Case-study grid with service filters (client-side; URL-free so the page stays static). */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useState } from "react";
import type { CaseStudy } from "@/content/arobuz/caseStudies";

const tints = ["var(--color-clay-100)", "var(--color-butter-100)", "var(--color-sage-100)", "var(--color-sky-100)"];

export function WorkGrid({ items, filters, limit }: { items: CaseStudy[]; filters?: string[]; limit?: number }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = (active ? items.filter((c) => c.services.includes(active)) : items).slice(0, limit ?? items.length);

  return (
    <div>
      {filters && (
        <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
          {[null, ...filters].map((f) => (
            <button
              key={f ?? "all"}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              className={`min-h-11 rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors ${
                active === f ? "bg-[var(--color-ink)] text-[var(--color-paper)]" : "bg-[var(--color-sand-200)] text-[var(--color-ink)] hover:bg-[var(--color-sand-300)]"
              }`}
            >
              {f ?? "All work"}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {shown.length} projects shown
      </p>
      <ul className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${filters ? "mt-10" : ""}`}>
        {shown.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="group block" aria-label={`${c.client} case study`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lift)]" style={{ background: tints[i % 4] }}>
                {c.coverImage && (
                  <Image
                    src={c.coverImage.src}
                    alt={c.coverImage.alt ?? `${c.client} project`}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 600px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-signal)] group-hover:scale-[1.04]"
                  />
                )}
                {c.results[0]?.value && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-[var(--color-card)] px-3 py-1.5 text-[0.8125rem] font-semibold shadow-[var(--shadow-soft)]">
                    {c.results[0].value} {c.results[0].label.toLowerCase()}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="t-heading-m">{c.client}</h3>
                  <p className="t-small muted mt-1">{c.services.slice(0, 3).join(" · ")}</p>
                </div>
                <span aria-hidden className="mt-1 text-[var(--signal)] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
