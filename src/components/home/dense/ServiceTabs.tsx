"use client";
/** Services explorer: nine tabs, each opening a full panel (image, intro, what's included, why it works). */
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { tones } from "./tones";
import { IconBroadcast, IconBrush, IconCheck, IconCode, IconCursor, IconMegaphone, IconSearch, IconSpark, IconTarget, IconTrend } from "@/components/ui/InfoIcons";

export type ServicePanel = { slug: string; name: string; intro: string; included: string[]; features: string[]; image: string | null; project: { client: string; slug: string } | null };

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
export function ServiceTabs({ items }: { items: ServicePanel[] }) {
  const [i, setI] = useState(0);
  const s = items[i];
  const tone = tones[i % tones.length];
  const Icon = icons[s.slug] ?? IconSpark;

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
      <div role="tablist" aria-label="Services" aria-orientation="vertical" className="-mx-[var(--grid-margin)] flex gap-2 overflow-x-auto px-[var(--grid-margin)] pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((t, k) => {
          const TIcon = icons[t.slug] ?? IconSpark;
          const on = k === i;
          return (
            <button
              key={t.slug}
              role="tab"
              id={`svc-tab-${t.slug}`}
              aria-selected={on}
              aria-controls="svc-panel"
              onClick={() => setI(k)}
              className={`group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                on ? "border-transparent bg-[var(--color-ink)] text-white shadow-[0_16px_30px_-16px_rgb(29_11_54/0.6)]" : "border-[var(--line)] bg-white hover:border-[var(--line-strong)]"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110" style={{ background: tones[k % tones.length] }}>
                <TIcon size={20} />
              </span>
              <span className="font-display text-[1rem] leading-tight font-bold whitespace-nowrap lg:whitespace-normal">{t.name}</span>
              <span aria-hidden className={`ml-auto hidden text-[0.8125rem] font-bold tabular-nums lg:block ${on ? "text-white/60" : "text-[var(--text-faint)]"}`}>
                {String(k + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.slug}`} key={s.slug} className="svc-panel overflow-hidden rounded-[28px] border border-[var(--line)] bg-white shadow-[var(--shadow-soft)]">
        <div className="grid h-full md:grid-cols-[1.05fr_1fr]">
          <div className="relative min-h-[22rem] overflow-hidden" style={{ background: tone }}>
            {s.image && <Image src={s.image} alt="" fill sizes="(min-width: 960px) 30vw, 100vw" className="object-cover" />}
            <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(200deg, transparent 30%, ${tone}66 65%, ${tone}dd)` }} />
            <div className="absolute top-5 left-5 grid h-16 w-16 place-items-center rounded-2xl bg-white text-[var(--color-ink)] shadow-lg">
              <Icon size={30} />
            </div>
            {s.project && (
              <Link href={`/work/${s.project.slug}`} className="absolute top-5 right-5 rounded-full bg-[var(--color-ink)]/85 px-3 py-1.5 text-[0.75rem] font-bold text-white backdrop-blur hover:bg-[var(--color-ink)]">
                Featured project · {s.project.client}
              </Link>
            )}
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
              <p className="t-label" style={{ color: tone }}>
                Why it works
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {s.features.map((f) => (
                  <li key={f} className="rounded-full bg-[var(--color-sand-200)] px-3 py-1 text-[0.8125rem] font-semibold">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <p className="t-label" style={{ color: tone }}>
              Service {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">{s.name}</h3>
            <p className="muted mt-3 line-clamp-4 text-[0.98rem] leading-relaxed">{s.intro}</p>
            <p className="mt-5 font-display text-[0.95rem] font-bold">What’s included</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {s.included.map((x) => (
                <li key={x} className="flex items-start gap-2 text-[0.9375rem]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white" style={{ background: tone }}>
                    <IconCheck size={12} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <Link href={`/services/${s.slug}`} className="btn btn-primary !min-h-[46px]">
                Explore {s.name.toLowerCase()} <ArrowRight size={16} className="btn-arrow" />
              </Link>
              <Link href="/contact" className="btn btn-secondary !min-h-[46px]">
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
