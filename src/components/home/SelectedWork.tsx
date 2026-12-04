/** SELECTED WORK — real case studies imported from arobuz.com. */
import Link from "next/link";
import { caseStudies } from "@/content/arobuz/caseStudies";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkGrid } from "@/components/work/WorkGrid";

const FEATURED = ["supratech-x", "meena-elements", "zukpack", "greenverz", "aranya-niran", "ntpl"];

export function SelectedWork() {
  const featured = FEATURED.map((s) => caseStudies.find((c) => c.slug === s)).filter((c): c is (typeof caseStudies)[number] => Boolean(c));
  return (
    <section id="work" aria-labelledby="work-title" data-theme="sand" className="section">
      <SectionHeader
        id="work-title"
        index=""
        label="Our clients"
        title={
          <>
            Success stories from <span className="gradient-text">brands we’ve grown</span>
          </>
        }
        intro={`${caseStudies.length} success stories across branding, social, SEO, websites and performance.`}
      />
      <div className="container-wide mt-[var(--space-block)]">
        <WorkGrid items={featured} />
        <div className="mt-12 flex justify-center">
          <Link href="/work" className="btn btn-primary">
            See all {caseStudies.length} projects
          </Link>
        </div>
      </div>
    </section>
  );
}
