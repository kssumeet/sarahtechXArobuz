/**
 * Case studies imported from arobuz.com (already published there by the company).
 * Results are shown exactly as published. Before launch, reconfirm client permission
 * and the figures flagged in docs/CONTENT_GAPS.md (Amariz template stats, Greenverz 3X vs 6x).
 */
import raw from "./case-studies.json";
import { stripBroken } from "./clean";

const data = stripBroken(raw, { keepBrand: true });
import type { Img, Section, Stat, Testimonial } from "./types";

export type CaseStudy = {
  slug: string;
  sourceUrl: string;
  client: string;
  title: string;
  category: string | null;
  clientWebsite: string | null;
  summary: string | null;
  sections: (Section & { images?: Img[] })[];
  services: string[];
  results: Stat[];
  coverImage: Img | null;
  gallery: Img[];
};

const titleCase = (s: string) => (s === s.toUpperCase() && s.length > 4 ? s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : s);
const normService = (s: string) => {
  const t = s.trim().toLowerCase();
  const map: Record<string, string> = {
    "social media": "Social media",
    "organic social media": "Social media",
    "social media marketing": "Social media",
    "social media management": "Social media",
    "paid social": "Paid ads",
    "paid search": "Paid ads",
    seo: "SEO",
    "website design": "Website design",
    branding: "Branding",
    "logo design": "Branding",
    designing: "Branding",
    "content writing": "Content",
    "content marketing": "Content",
    "digital marketing": "Digital marketing",
  };
  return map[t] ?? s.trim().replace(/^\w/, (c) => c.toUpperCase());
};

export const caseStudies: CaseStudy[] = (data.caseStudies as unknown as CaseStudy[]).map((c) => ({
  ...c,
  client: titleCase(c.client),
  services: Array.from(new Set((c.services ?? []).map(normService))),
  results: (c.results ?? []).filter((r) => r.label),
}));

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const workFilters = Array.from(new Set(caseStudies.flatMap((c) => c.services))).sort();

const listing = data.listing as unknown as { intro: string[]; testimonials: Testimonial[] };
export const workListing = {
  intro: listing.intro,
  testimonials: listing.testimonials.map((t) => ({ ...t, quote: t.quote.replace(/^[“"]+|[”"]+$/g, "").trim(), name: titleCase(t.name) })),
};

/** Map of the live site's case-study URL path → new slug (for redirects). */
export const legacyCaseStudyPaths: Record<string, string> = Object.fromEntries(
  caseStudies.map((c) => [new URL(c.sourceUrl).pathname.replace(/\/$/, ""), c.slug]),
);
