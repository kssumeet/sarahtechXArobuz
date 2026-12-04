"use client";
/** Case studies: service filter chips + rich result cards. */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";

export type CaseCard = { slug: string; client: string; services: string[]; results: { value: string; label: string }[]; img: string; alt: string };

const chip = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e"];

export function CaseGrid({ items, filters }: { items: CaseCard[]; filters: string[] }) {
  const [f, setF] = useState<string | null>(null);
  const shown = (f ? items.filter((c) => c.services.includes(f)) : items).slice(0, 9);

  return (
    <>
      <div role="group" aria-label="Filter by service" className="mt-8 flex flex-wrap gap-2">
        {[null, ...filters].map((x) => (
          <button
            key={x ?? "all"}
            type="button"
            aria-pressed={f === x}
            onClick={() => setF(x)}
            className={`min-h-11 rounded-full border px-4 text-[0.9rem] font-semibold transition-colors ${
              f === x ? "border-transparent bg-[var(--color-ink)] text-white" : "border-[var(--line)] bg-white hover:border-[var(--line-strong)]"
            }`}
          >
            {x ?? "All work"}
            <span className="ml-1.5 opacity-60">{x ? items.filter((c) => c.services.includes(x)).length : items.length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} projects shown
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/work/${c.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--line)] bg-white" aria-label={`${c.client} case study`}>
              <span className="relative block aspect-[16/11] overflow-hidden">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width: 960px) 30vw, (min-width: 600px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {c.services.slice(0, 2).map((s, k) => (
                    <span key={s} className="rounded-full px-2.5 py-1 text-[0.75rem] font-bold text-white" style={{ background: chip[(i + k) % chip.length] }}>
                      {s}
                    </span>
                  ))}
                </span>
                <span className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="font-display text-[1.3rem] leading-tight font-extrabold">{c.client}</span>
                {c.results.length ? (
                  <span className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-4">
                    {c.results.slice(0, 3).map((r) => (
                      <span key={r.label}>
                        <span className="grad-text block font-display text-[1.25rem] leading-none font-extrabold">{r.value}</span>
                        <span className="mt-1 block text-[0.75rem] leading-snug text-[var(--text-muted)]">{r.label}</span>
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="mt-2 text-[0.875rem] text-[var(--text-muted)]">{c.services.join(" · ")}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
