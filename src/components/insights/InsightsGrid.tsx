"use client";
/** Insights listing: search, category filter, 12 at a time with "Show more". Posts without an image get a colour tile. */
import Link from "next/link";
import { useMemo, useState } from "react";
import Image from "@/components/ui/RemoteImage";
import { ArrowRight } from "@/components/ui/Icons";
import { IconBook, IconSearch } from "@/components/ui/InfoIcons";

export type InsightCard = { slug: string; title: string; date: string | null; mins: number; cat: string; img: { src: string; alt: string } | null; summary: string };

const tone = ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffb800", "#00b37e", "#2f6bff"];
const PAGE = 12;

export function InsightsGrid({ items, cats }: { items: InsightCard[]; cats: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((p) => (cat === "All" || p.cat === cat) && (!t || p.title.toLowerCase().includes(t) || p.summary.toLowerCase().includes(t)));
  }, [items, cat, q]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {["All", ...cats].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => {
                setCat(c);
                setShown(PAGE);
              }}
              className={`rounded-full px-4 py-2 text-[0.875rem] font-bold transition-colors ${cat === c ? "bg-[var(--color-ink)] text-white" : "bg-white ring-1 ring-[var(--line)] hover:bg-[var(--color-sand-100)]"}`}
            >
              {c} <span className="opacity-60">{c === "All" ? items.length : items.filter((p) => p.cat === c).length}</span>
            </button>
          ))}
        </div>
        <label className="ml-auto flex w-full items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-[var(--line)] focus-within:ring-2 focus-within:ring-[#7b2cff] sm:w-72">
          <IconSearch size={16} className="text-[var(--text-muted)]" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder="Search articles"
            className="w-full bg-transparent text-[0.9rem] outline-none"
          />
        </label>
      </div>

      <p className="mt-4 text-[0.85rem] text-[var(--text-muted)]" aria-live="polite">
        {list.length} article{list.length === 1 ? "" : "s"}
      </p>

      <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((p, i) => (
          <li key={p.slug}>
            <Link href={`/insights/${p.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-white">
              <div className="relative aspect-[16/9] overflow-hidden">
                {p.img ? (
                  <Image src={p.img.src} alt={p.img.alt} fill sizes="(min-width: 1280px) 30vw, (min-width: 600px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex items-end p-5 text-white" style={{ background: `radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, ${tone[i % tone.length]} 55%, white), ${tone[i % tone.length]} 55%, color-mix(in oklab, ${tone[(i + 2) % tone.length]} 80%, #1d0b36))` }}>
                    <IconBook size={64} className="absolute top-4 right-4 opacity-25" />
                    <span className="line-clamp-3 font-display text-[1.25rem] leading-tight font-extrabold drop-shadow">{p.title}</span>
                  </div>
                )}
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-bold text-[var(--color-ink)] backdrop-blur">{p.cat}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[0.75rem] font-semibold text-[var(--text-muted)]">
                  {p.date ? `${p.date} · ` : ""}
                  {p.mins} min read
                </p>
                <h3 className="mt-1.5 line-clamp-2 font-display text-[1.08rem] leading-snug font-extrabold">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-[0.875rem] text-[var(--text-muted)]">{p.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.85rem] font-bold text-[#7b2cff]">
                  Read article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {list.length === 0 && <p className="mt-8 rounded-[18px] bg-white p-6 text-center text-[var(--text-muted)] ring-1 ring-[var(--line)]">No articles match that search.</p>}

      {shown < list.length && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-[0.95rem] font-bold text-white">
            Show more <span className="opacity-60">({list.length - shown} left)</span>
          </button>
        </div>
      )}
    </div>
  );
}
