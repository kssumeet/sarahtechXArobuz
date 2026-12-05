import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Image from "@/components/ui/RemoteImage";
import { posts, formatDate, readingTime, summary } from "@/content/arobuz/blog";
import { homeData } from "@/components/home/award/data";
import { ArtCta, F, Kicker } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { InsightsGrid, type InsightCard } from "@/components/insights/InsightsGrid";
import { ArrowRight } from "@/components/ui/Icons";
import { IconBook } from "@/components/ui/InfoIcons";

export const metadata: Metadata = pageMeta({
  title: "Insights",
  description: "Articles, guides and stories on marketing, branding, SEO, social media and growth from the Sarahtech team.",
  path: "/insights",
});

export default function InsightsPage() {
  const d = homeData();
  // Feature a post that speaks to US readers; India-specific pieces stay in the list but don't lead.
  const local = /india|indiamart|chennai|mumbai|delhi|rupee|Rs\.?/i;
  const lead = posts.find((p) => p.featuredImage && !local.test(p.title + " " + summary(p, 300))) ?? posts[0];
  const rest = posts.filter((p) => p !== lead);
  const cards: InsightCard[] = rest.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: formatDate(p.date),
    mins: readingTime(p),
    cat: p.categories.find((c) => c !== "Marketing") ?? p.categories[0] ?? "Blog",
    img: p.featuredImage ? { src: p.featuredImage.src, alt: p.featuredImage.alt ?? "" } : null,
    summary: summary(p, 160),
  }));
  const cats = Array.from(new Set(cards.map((c) => c.cat)));

  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      <section aria-labelledby="insights-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Kicker n="00" icon={<IconBook size={14} />}>
                Insights
              </Kicker>
              <h1 id="insights-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.6rem]">
                Ideas from <span className="grad-text">the growth team.</span>
              </h1>
              <p className="mt-4 max-w-[50ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
                {posts.length} articles and stories on brand, marketing, search, social and growth.
              </p>
            </div>
            <div className="relative hidden h-44 md:block" aria-hidden>
              <Bubble className="top-0 left-4">Fresh ideas inside!</Bubble>
              <Person pose="tablet" className="absolute right-8 bottom-0 w-32" />
            </div>
          </div>

          {lead && (
            <Link href={`/insights/${lead.slug}`} className="card-lift group mt-6 grid overflow-hidden rounded-[24px] border border-[var(--line)] bg-white md:grid-cols-[1.1fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[320px]">
                {lead.featuredImage ? (
                  <Image src={lead.featuredImage.src} alt={lead.featuredImage.alt ?? ""} fill priority sizes="(min-width: 960px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="grad-bg absolute inset-0" />
                )}
              </div>
              <div className="flex flex-col justify-center gap-3 p-6 md:p-9">
                <p className="text-[0.75rem] font-bold tracking-[0.08em] text-[#ff2e7e] uppercase">
                  Latest · {formatDate(lead.date)} · {readingTime(lead)} min read
                </p>
                <h2 className="font-display text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] leading-tight font-extrabold">{lead.title}</h2>
                <p className="line-clamp-3 text-[0.95rem] text-[var(--text-muted)]">{summary(lead, 220)}</p>
                <span className="inline-flex items-center gap-1.5 font-bold text-[#7b2cff]">
                  Read article <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      <Thread n="" label="" href="#all-articles" />
      <section id="all-articles" aria-label="All articles" data-theme="paper">
        <div className={F}>
          <InsightsGrid items={cards} cats={cats} />
        </div>
      </section>

      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n="01" />
    </div>
  );
}
