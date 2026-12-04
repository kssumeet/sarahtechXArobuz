/**
 * Service pages imported from arobuz.com. Text is verbatim except for purely
 * mechanical clean-ups of page-builder artefacts: trailing "-->", a Cyrillic "М"
 * in "Мarketing", and stray whitespace. Nothing is reworded.
 */
import raw from "./services.json";
import { stripBroken } from "./clean";
import { newServices } from "../sarahtech/newServices";

const data = stripBroken(raw);
import type { Faq, Img, Section, Stat, Testimonial } from "./types";

type RawSection = Section & { images?: Img[] };
type Feature = { title: string; body: string | null };

type RawService = {
  slug: string;
  sourceUrl: string;
  name: string;
  title: string;
  metaDescription: string | null;
  intro: string[];
  sections: RawSection[];
  features: Feature[];
  faqs: Faq[];
  stats: Stat[];
  testimonials: Testimonial[];
  images: Img[];
};

const tidy = (s?: string | null) =>
  (s ?? "")
    .replace(/-->\s*$/g, "")
    .replace(/\bAROBUS\b/g, "Sarahtech")
    .replace(/М/g, "M")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

const tidySection = (s: RawSection): RawSection => ({
  ...s,
  heading: s.heading ? tidy(s.heading) : s.heading,
  subheading: s.subheading ? tidy(s.subheading) : s.subheading,
  body: (s.body ?? []).map(tidy).filter(Boolean),
  bullets: (s.bullets ?? []).map(tidy).filter(Boolean),
  // drop page-builder decorations (arrows, icon SVGs) — not content
  images: (s.images ?? []).filter((i) => !/line-arrow|google-logo/i.test(i.src)),
});

export type Service = {
  slug: string;
  sourceUrl: string;
  name: string;
  seoTitle: string;
  metaDescription: string | null;
  intro: string[];
  hero: RawSection | undefined;
  story: RawSection[];
  included: { intro: RawSection | undefined; items: RawSection[] };
  featuresHeading: string | null;
  features: Feature[];
  statsHeading: string | null;
  stats: Stat[];
  reviewImages: Img[];
  testimonials: Testimonial[];
  faqHeading: string | null;
  faqs: Faq[];
};

function shape(raw: RawService): Service {
  const sections = raw.sections.map(tidySection);
  const isTab = (s: RawSection) => /^\d+\.\s/.test(s.subheading ?? "");
  const includedIntroIdx = sections.findIndex((s) => (s.heading ?? "").toLowerCase().startsWith("what is included"));
  const featuresHead = sections.find((s) => (s.subheading ?? "") === "Creating Success");
  const statsHead = sections.find((s) => (s.subheading ?? "") === "The proof is in the numbers");
  const faqHead = sections.find((s) => (s.subheading ?? "") === "FAQ");
  const reviews = sections.find((s) => (s.ctas ?? []).some((c) => c.label === "View all reviews"));
  const skip = new Set<RawSection | undefined>([
    sections[0],
    sections[includedIntroIdx],
    featuresHead,
    statsHead,
    faqHead,
    reviews,
  ]);
  const story = sections.filter(
    (s) =>
      !skip.has(s) &&
      !isTab(s) &&
      !(s.heading ?? "").startsWith("How our Digital marketing service") &&
      !(s.ctas ?? []).some((c) => /book a call/i.test(c.label)) &&
      ((s.body ?? []).length || (s.bullets ?? []).length || (s.images ?? []).length),
  );
  return {
    slug: raw.slug,
    sourceUrl: raw.sourceUrl,
    name: tidy(raw.name),
    seoTitle: tidy(raw.title).replace(/\s*\|\s*Sarahtech\s*$/i, "").replace(/\s*\|?\s*#1\s*Sarahtech\s*$/i, ""),
    metaDescription: raw.metaDescription ? tidy(raw.metaDescription) : null,
    intro: raw.intro.map(tidy),
    hero: sections[0],
    story,
    included: { intro: sections[includedIntroIdx], items: sections.filter(isTab) },
    featuresHeading: featuresHead?.heading ?? null,
    features: raw.features.map((f) => ({ title: tidy(f.title), body: f.body ? tidy(f.body) : null })),
    statsHeading: statsHead?.heading ?? null,
    stats: raw.stats.map((s) => ({ value: s.value, label: tidy(s.label).replace(/^[“"]|[”"]$/g, "") })),
    reviewImages: reviews?.images ?? [],
    testimonials: raw.testimonials,
    faqHeading: faqHead?.heading ?? null,
    faqs: raw.faqs.map((f) => ({ q: tidy(f.q), a: tidy(f.a) })),
  };
}

const arobuzServices: Service[] = (data.services as unknown as RawService[]).map(shape);
/** Services Sarahtech added (copy written for the site, not imported from arobuz.com). */
const added: Service[] = newServices.map((n) => ({
  slug: n.slug,
  sourceUrl: "",
  name: n.name,
  seoTitle: n.seoTitle,
  metaDescription: n.metaDescription,
  intro: n.intro,
  hero: n.hero,
  story: n.story,
  included: n.included,
  featuresHeading: n.featuresHeading,
  features: n.features,
  statsHeading: null,
  stats: n.stats,
  reviewImages: [],
  testimonials: n.testimonials,
  faqHeading: null,
  faqs: n.faqs,
}));
export const services: Service[] = [...arobuzServices, ...added];
export const getService = (slug: string) => services.find((s) => s.slug === slug);

const ov = data.overview as unknown as { title: string; metaDescription: string | null; sections: RawSection[] };
export const servicesOverview = {
  title: tidy(ov.title),
  metaDescription: ov.metaDescription,
  hero: tidySection(ov.sections[0]),
  approach: tidySection(ov.sections[1]),
  cards: ov.sections.slice(2, 11).map(tidySection),
};

/** Old WordPress slug → new slug (live URLs use underscores for two pages). */
export const legacyServiceSlugs: Record<string, string> = Object.fromEntries(
  arobuzServices.map((s) => [s.sourceUrl.replace(/\/$/, "").split("/").pop()!, s.slug]),
);
