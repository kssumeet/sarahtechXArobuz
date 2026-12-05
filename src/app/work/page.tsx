import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { caseStudies, workFilters, workListing } from "@/content/arobuz/caseStudies";
import { homeData } from "@/components/home/award/data";
import { WorkGrid } from "@/components/work/WorkGrid";
import { BuildsSection } from "@/components/work/ProjectShowcase";
import { ArtCta, F, H2, Kicker, StatTiles, tone } from "@/components/home/art/ArtHome";
import { ArtBackdrop, PageFx, Thread } from "@/components/home/art/Flow";
import { Bubble, Person } from "@/components/home/art/Characters";
import { IconQuote, IconTrophy } from "@/components/ui/InfoIcons";

export const metadata: Metadata = pageMeta({
  title: "Work",
  description: "Case studies from Arobuz, Sarahtech’s partner: branding, social media, SEO, websites and performance marketing for 100+ brands.",
  path: "/work",
});

export default function WorkPage() {
  const d = homeData();
  const quotes = workListing.testimonials;
  return (
    <div className="on-art relative isolate">
      <ArtBackdrop />
      <PageFx />

      <section aria-labelledby="work-title" data-theme="paper" className="pt-20 sm:pt-24 md:pt-28">
        <div className={F}>
          <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <Kicker n="00" icon={<IconTrophy size={14} />}>
                Case studies
              </Kicker>
              <h1 id="work-title" className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3.2rem)] leading-[1.04] font-extrabold tracking-[-0.04em] xl:text-[3.8rem]">
                {caseStudies.length} growth stories, <span className="grad-text">results included.</span>
              </h1>
              <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
                Real projects delivered by Arobuz, Sarahtech’s partner: branding, social, SEO, websites and paid ads, with the results as they were published. Filter by service to find work like yours.
              </p>
            </div>
            <div className="relative hidden h-44 md:block" aria-hidden>
              <Bubble className="top-0 left-4">Pick a story!</Bubble>
              <Person pose="tablet" className="absolute bottom-0 left-6 w-28" />
              <Person pose="flag" className="absolute right-4 bottom-0 w-32" />
            </div>
          </div>
          <div className="mt-6">
            <StatTiles d={d} />
          </div>
          <div className="mt-8">
            <WorkGrid items={caseStudies} filters={workFilters} />
          </div>
        </div>
      </section>

      <Thread n="01" label="Websites we built" href="#builds" />
      <BuildsSection n="01" />

      {quotes.length > 0 && (
        <>
          <Thread n="02" label="What clients say" href="#kind-words" />
          <section id="kind-words" aria-labelledby="kind-words-title" data-theme="paper">
            <div data-panel className={F}>
              <Kicker n="02" icon={<IconQuote size={14} />}>
                Kind words
              </Kicker>
              <h2 id="kind-words-title" className={`${H2} mt-3`}>
                What Arobuz clients say.
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {quotes.map((t, i) => (
                  <li key={i} data-reveal="rise" className="flex flex-col rounded-[22px] border border-[var(--line)] bg-white p-5 sm:p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: tone[i % tone.length] }}>
                      <IconQuote size={18} />
                    </span>
                    <blockquote className="mt-3 flex-1 text-[1rem] leading-relaxed">“{t.quote}”</blockquote>
                    <p className="mt-4 text-[0.875rem] font-bold">
                      {t.name}
                      <span className="font-normal text-[var(--text-muted)]">
                        {[t.role, t.company].filter(Boolean).length ? `, ${[t.role, t.company].filter(Boolean).join(", ")}` : ""}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      <Thread n={quotes.length ? "03" : "02"} label="Your turn" href="#start" />
      <ArtCta d={d} n={quotes.length ? "03" : "02"} />
    </div>
  );
}
