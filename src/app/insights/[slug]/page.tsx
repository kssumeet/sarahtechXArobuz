import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, formatDate, readingTime, summary } from "@/content/arobuz/blog";
import { Blocks, SiteImage } from "@/components/content/Prose";
import { homeData } from "@/components/home/award/data";
import { ArtCta, F } from "@/components/home/art/ArtHome";
import { ArtBackdrop, Thread } from "@/components/home/art/Flow";
import { ArrowRight } from "@/components/ui/Icons";

// Every slug is prerendered at build time (generateStaticParams), so reading params is fine;
// opt out of instant-navigation validation for this dynamic segment.
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: summary(p, 155),
    alternates: { canonical: `/insights/${p.slug}` },
    openGraph: { type: "article", title: p.title, images: p.featuredImage ? [p.featuredImage.src] : undefined },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const idx = posts.findIndex((x) => x.slug === p.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    datePublished: p.date ?? undefined,
    author: { "@type": "Organization", name: "Sarahtech" },
    image: p.featuredImage?.src,
  };

  const more = [...posts.slice(idx + 1), ...posts.slice(0, idx)].filter((x) => x.categories[0] === p.categories[0]).slice(0, 3);
  const d = homeData();

  return (
    <div className="on-art relative isolate">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArtBackdrop />
      <article aria-labelledby="post-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <div className="mx-auto max-w-[760px]">
            <nav aria-label="Breadcrumb" className="text-[0.8125rem] font-semibold text-[var(--text-muted)]">
              <Link href="/insights" className="hover:text-[var(--color-ink)]">
                Insights
              </Link>{" "}
              / {p.categories[0] ?? "Article"}
            </nav>
            <h1 id="post-title" className="mt-4 font-display text-[clamp(1.7rem,1.2rem+2vw,2.9rem)] leading-[1.08] font-extrabold tracking-[-0.03em]">
              {p.title}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-[0.85rem] font-semibold text-[var(--text-muted)]">
              {formatDate(p.date) && <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[var(--line)]">{formatDate(p.date)}</span>}
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[var(--line)]">{readingTime(p)} min read</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-[var(--line)]">{p.author ?? "Sarahtech"}</span>
            </p>
          </div>
          {p.featuredImage && (
            <div className="mx-auto mt-8 max-w-[1040px]">
              <SiteImage img={p.featuredImage} className="aspect-[16/9] overflow-hidden rounded-[22px]" priority sizes="(min-width: 1040px) 1040px, 100vw" />
            </div>
          )}
          <div className="mx-auto mt-10 max-w-[720px]">
            <Blocks blocks={p.blocks} />
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <>
          <Thread n="" label="" href="#read-next" />
          <section id="read-next" aria-labelledby="next-title" data-theme="paper">
            <div className={F}>
              <h2 id="next-title" className="font-display text-[clamp(1.4rem,1.1rem+1.2vw,2.2rem)] font-extrabold">
                Read next
              </h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {more.map((x) => (
                  <li key={x.slug}>
                    <Link href={`/insights/${x.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-white">
                      {x.featuredImage ? <SiteImage img={x.featuredImage} className="aspect-[16/9]" sizes="(min-width: 960px) 30vw, 100vw" /> : <div className="grad-bg aspect-[16/9]" />}
                      <span className="flex flex-1 flex-col p-4">
                        <span className="text-[0.75rem] font-semibold text-[var(--text-muted)]">{readingTime(x)} min read</span>
                        <span className="mt-1 line-clamp-2 font-display text-[1rem] leading-snug font-extrabold">{x.title}</span>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.85rem] font-bold text-[#7b2cff]">
                          Read <ArrowRight size={14} />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <Thread n="" label="" href="#start" />
      <ArtCta d={d} n="01" />
    </div>
  );
}
