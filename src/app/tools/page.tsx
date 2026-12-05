import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { homeData } from "@/components/home/award/data";
import { ArtCta, F, Kicker, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { tools } from "@/components/tools/tools";
import { IconChart, IconGauge, IconMegaphone, IconSearch } from "@/components/ui/InfoIcons";
import { ArrowRight } from "@/components/ui/Icons";

export const metadata: Metadata = pageMeta({
  title: "Free marketing tools",
  description: "Free website & SEO checker, ads ROI calculator and social profile scorecard from Sarahtech.",
  path: "/tools",
});

const icon = { "seo-checker": IconSearch, "ads-calculator": IconChart, "social-audit": IconMegaphone } as const;

export default function ToolsPage() {
  const d = homeData();
  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />
      <section aria-labelledby="tools-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <Kicker n="00" icon={<IconGauge size={14} />}>
            Free tools
          </Kicker>
          <h1 id="tools-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em]">
            Check your marketing <span className="grad-text">in minutes.</span>
          </h1>
          <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">Three free tools from our growth team. Get a score and your top fixes instantly. No sign-up needed to start.</p>
          <ul className="mt-7 grid gap-4 md:grid-cols-3">
            {tools.map((t, i) => {
              const I = icon[t.slug];
              return (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="card-lift group flex h-full flex-col rounded-[24px] bg-white p-6 ring-1 ring-[var(--line)]">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: tone[i] }}>
                      <I size={26} />
                    </span>
                    <span className="mt-4 flex gap-2 text-[0.72rem] font-bold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                      {t.kind} · {t.time}
                    </span>
                    <span className="mt-1 font-display text-[1.35rem] leading-tight font-extrabold">{t.name}</span>
                    <span className="mt-2 text-[0.92rem] leading-relaxed text-[var(--text-muted)]">{t.blurb}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-bold text-[#7b2cff]">
                      Start free <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n="01" />
    </div>
  );
}
