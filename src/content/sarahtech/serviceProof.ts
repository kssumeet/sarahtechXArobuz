/**
 * Which published Arobuz case studies prove each service. Every link was checked against the
 * case study's own tags or text (2026-12-05); the note says what in that project matches.
 * `related: true` = no project is specifically about this service yet, so we show nearby work
 * and label it honestly as related.
 */
import { caseStudies } from "@/content/arobuz/caseStudies";

type Link = { slug: string; note: string };
const proof: Record<string, { related?: boolean; items: Link[] }> = {
  "paid-search-marketing": {
    items: [
      { slug: "ntpl", note: "Paid search alongside SEO" },
      { slug: "greenverz", note: "Paid ads driving traffic and revenue" },
    ],
  },
  "search-engine-optimization": {
    items: [
      { slug: "ntpl", note: "SEO that grew organic transactions" },
      { slug: "shingar-silky", note: "SEO with a new website" },
      { slug: "swfi", note: "SEO and content writing" },
      { slug: "shivaay", note: "SEO and content writing" },
    ],
  },
  "email-marketing": {
    related: true,
    items: [
      { slug: "zukpack", note: "Content and performance marketing" },
      { slug: "ntpl", note: "Organic growth and conversions" },
      { slug: "greenverz", note: "Paid ads and conversions" },
    ],
  },
  "conversion-rate-optimization": {
    items: [
      { slug: "ntpl", note: "Organic conversion rate improved" },
      { slug: "zukpack", note: "Optimised landing pages for conversions" },
      { slug: "amariz", note: "Website redesign with e-commerce growth" },
    ],
  },
  "social-media-marketing": {
    items: [
      { slug: "zukpack", note: "Organic social and reels" },
      { slug: "meena-elements", note: "Social media management" },
      { slug: "royal-ritz", note: "Social media marketing" },
      { slug: "home-raaga", note: "Social media marketing" },
      { slug: "naya-nari", note: "Community building on social" },
      { slug: "greenverz", note: "Organic and paid social" },
    ],
  },
  "ad-campaign": {
    items: [
      { slug: "greenverz", note: "Paid social ad campaigns" },
      { slug: "zukpack", note: "Performance marketing campaigns" },
      { slug: "ntpl", note: "Paid search campaigns" },
    ],
  },
  "influencer-marketing": {
    items: [{ slug: "meena-elements", note: "Influencer marketing campaigns" }],
  },
  "website-design": {
    items: [
      { slug: "amariz", note: "Website design and e-commerce" },
      { slug: "zukpack", note: "Website design" },
      { slug: "aranya-niran", note: "Website design with branding" },
      { slug: "shingar-silky", note: "Website design with SEO" },
    ],
  },
  "content-marketing": {
    items: [
      { slug: "zukpack", note: "Content marketing" },
      { slug: "royal-ritz", note: "Content marketing" },
      { slug: "home-raaga", note: "Content marketing" },
      { slug: "shivaay", note: "Content writing" },
      { slug: "swfi", note: "Content writing" },
    ],
  },
  "branding-and-identity": {
    items: [
      { slug: "aranya-niran", note: "Branding and website" },
      { slug: "royal-ritz", note: "Branding for a resort" },
      { slug: "supratech-x", note: "Logo design" },
      { slug: "naya-nari", note: "Logo design" },
      { slug: "meena-elements", note: "Packaging design" },
    ],
  },
  "video-and-motion": {
    items: [
      { slug: "zukpack", note: "Founder reel with 10K organic reach" },
      { slug: "royal-ritz", note: "Photo and video production" },
      { slug: "naya-nari", note: "Reels and stories" },
    ],
  },
  "amazon-and-ecommerce": {
    items: [
      { slug: "meena-elements", note: "Amazon A+ listing creatives" },
      { slug: "amariz", note: "E-commerce website growth" },
    ],
  },
  "analytics-and-automation": {
    related: true,
    items: [
      { slug: "ntpl", note: "Organic growth tracked to transactions" },
      { slug: "amariz", note: "Organic sessions and e-commerce growth" },
      { slug: "greenverz", note: "Ad results tracked to revenue" },
    ],
  },
};

export type ProofCard = { slug: string; client: string; note: string; img: string | null; alt: string; result: { value: string; label: string } | null };

export function proofFor(serviceSlug: string): { related: boolean; cards: ProofCard[] } {
  const p = proof[serviceSlug];
  if (!p) return { related: false, cards: [] };
  const cards = p.items
    .map(({ slug, note }) => {
      const c = caseStudies.find((x) => x.slug === slug);
      if (!c) return null;
      const r = c.results.find((x) => x.value);
      return {
        slug,
        client: c.client,
        note,
        img: c.coverImage?.src ?? null,
        alt: c.coverImage?.alt ?? `${c.client} project`,
        result: r ? { value: r.value!.replace(/\s+/g, ""), label: r.label } : null,
      };
    })
    .filter(Boolean) as ProofCard[];
  return { related: !!p.related, cards };
}
