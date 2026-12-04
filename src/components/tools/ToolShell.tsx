/** Server layout shared by the free-tool pages: hero, the tool, then the closing CTA. */
import Link from "next/link";
import type { ReactNode } from "react";
import { homeData } from "@/components/home/award/data";
import { ArtCta, F, Kicker } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { IconGauge } from "@/components/ui/InfoIcons";
import { tools } from "./tools";

export function ToolShell({ slug, title, accent, intro, children }: { slug: string; title: string; accent: string; intro: string; children: ReactNode }) {
  const d = homeData();
  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />
      <section aria-labelledby="tool-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <nav aria-label="Breadcrumb" className="text-[0.8rem] font-semibold text-[var(--text-muted)]">
            <Link href="/tools" className="hover:text-[var(--color-ink)]">
              Free tools
            </Link>{" "}
            / <span aria-current="page">{tools.find((t) => t.slug === slug)?.name}</span>
          </nav>
          <div className="mt-3">
            <Kicker n="00" icon={<IconGauge size={14} />}>
              Free tool
            </Kicker>
          </div>
          <h1 id="tool-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em]">
            {title} <span className="grad-text">{accent}</span>
          </h1>
          <p className="mt-3 max-w-[60ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">{intro}</p>
          <div className="mt-7">{children}</div>
          <ul className="mt-8 flex flex-wrap gap-2 text-[0.85rem]">
            <li className="py-1.5 font-semibold text-[var(--text-muted)]">More free tools:</li>
            {tools
              .filter((t) => t.slug !== slug)
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="inline-block rounded-full bg-white px-3.5 py-1.5 font-bold ring-1 ring-[var(--line)] hover:bg-[var(--color-sand-100)]">
                    {t.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n="01" />
    </div>
  );
}
