import Link from "next/link";
import { posts, formatDate, summary } from "@/content/arobuz/blog";
import { SiteImage } from "@/components/content/Prose";

/** "Digital marketing & industry insights" — latest posts from the imported blog. */
export function InsightsTeaser() {
  const latest = posts.filter((p) => p.featuredImage).slice(0, 3);
  if (!latest.length) return null;
  return (
    <section aria-labelledby="insights-title" data-theme="paper" className="section">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hand text-[1.6rem] text-[var(--signal)]">fresh from the blog</p>
            <h2 id="insights-title" className="t-display-m mt-2">
              Digital marketing &amp; industry <span className="gradient-text">insights</span>
            </h2>
          </div>
          <Link href="/insights" className="btn btn-secondary">
            All {posts.length} articles
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {latest.map((p) => (
            <li key={p.slug}>
              <Link href={`/insights/${p.slug}`} className="panel panel-glow flex h-full flex-col overflow-hidden" data-reveal="rise">
                <SiteImage img={p.featuredImage!} className="aspect-[16/10]" sizes="(min-width: 960px) 30vw, 100vw" />
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <p className="t-label faint">{formatDate(p.date)}</p>
                  <h3 className="t-heading-m">{p.title}</h3>
                  <p className="t-small muted line-clamp-2">{summary(p)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
