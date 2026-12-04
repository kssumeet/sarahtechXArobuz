/**
 * Content imported verbatim from the live arobuz.com (2026-12-04) at the owner's request.
 * Claims (stats, "450 experts", partner badges) are the company's own published
 * statements — see docs/CONTENT_GAPS.md for the items to verify before launch.
 */
import raw from "./core.json";
import { stripBroken } from "./clean";

const data = stripBroken(raw);
import type { Img, Section, Stat } from "./types";

type Item = { title: string; body: string };
type AnySection = Section & { items?: Item[] | unknown[]; pageBanner?: boolean };

const home = data.home as unknown as {
  title: string;
  metaDescription: string | null;
  sections: AnySection[];
  stats: Stat[];
  clientLogos: { name: string | null; src: string; href: string | null }[];
  partnerBadges: Img[];
};

const findHome = (match: (s: AnySection) => boolean) => home.sections.find(match);
const clean = (s?: string | null) => (s ?? "").replace(/\s*\n\s*/g, " ").trim();

export const arobuzHome = {
  heroImage: (findHome((s) => (s.heading ?? "").includes("Trusted by"))?.images ?? [])[0] ?? null,
  trustedBy: clean(findHome((s) => (s.heading ?? "").includes("Trusted by"))?.heading).replace(/^Digital Marketing Agency :\s*/, ""),
  trustedCount: clean(findHome((s) => (s.subheading ?? "").includes("Trusted by"))?.subheading),
  spotlight: clean(findHome((s) => (s.heading ?? "").includes("Trusted by"))?.body?.[0]),
  partnerLine: clean(findHome((s) => (s.body ?? [])[0] === "A partner, not a vendor")?.body?.[0]) || "A partner, not a vendor",
  partnerBadges: home.partnerBadges,
  clientLogos: home.clientLogos,
  stats: home.stats,
  snapshots: (() => {
    const s = findHome((x) => (x.heading ?? "").startsWith("Check out snapshots"));
    return { heading: clean(s?.heading), disclaimerTitle: clean(s?.subheading), disclaimer: clean(s?.body?.[0]), images: s?.images ?? [] };
  })(),
  consultation: (() => {
    const s = findHome((x) => (x.heading ?? "").startsWith("Discover How"));
    return { heading: clean(s?.heading), bullets: s?.bullets ?? [] };
  })(),
  whatWeDo: (() => {
    const s = findHome((x) => (x.subheading ?? "") === "What we do");
    return { heading: clean(s?.heading), body: clean(s?.body?.[0]) };
  })(),
  homeServices: home.sections
    .filter((s) => (s.bullets ?? []).length === 5 && (s.ctas ?? [])[0]?.label === "Learn more")
    .map((s) => ({ name: clean(s.heading), body: clean(s.body?.[0]), bullets: s.bullets ?? [], href: s.ctas?.[0]?.href ?? "" })),
  differentiators: home.sections
    .filter((s) => ["Deep Understanding", "Tailored Solutions", "Seamless Collaboration"].includes(s.subheading ?? ""))
    .map((s) => ({ kicker: clean(s.subheading), title: clean(s.heading), body: clean(s.body?.[0]) })),
  /** "Magic made here" Instagram reels (deduplicated). */
  reels: Array.from(
    new Set(((findHome((x) => (x.heading ?? "").startsWith("Magic made here")) as { embeds?: string[] } | undefined)?.embeds ?? []).map((u) => u.replace(/\/$/, ""))),
  ),
  whyUs: (() => {
    const s = findHome((x) => /^Why (AROBUZ|Sarahtech)/i.test(x.heading ?? ""));
    return { heading: clean(s?.heading), body: clean(s?.body?.[0]) };
  })(),
  howToChoose: (() => {
    const s = findHome((x) => (x.heading ?? "").startsWith("How do you choose"));
    return { heading: clean(s?.heading), items: ((s?.items ?? []) as Item[]).filter((i) => i?.title) };
  })(),
  team: (() => {
    const s = findHome((x) => (x.heading ?? "").startsWith("Team of over"));
    return { kicker: clean(s?.subheading), heading: clean(s?.heading), body: clean(s?.body?.[0]), images: s?.images ?? [] };
  })(),
};

const about = data.about as unknown as { title?: string; metaDescription?: string | null; sections: AnySection[]; values: Item[] };
export const arobuzAbout = {
  title: about.title ?? "About",
  metaDescription: about.metaDescription ?? null,
  sections: about.sections.filter((s) => s.heading && !about.values.some((v) => v.title === s.heading) && s.heading !== "Our Clients"),
  values: about.values,
};

const careers = data.careers as unknown as { title?: string; sections: AnySection[]; openings: { title: string; location: string | null; type: string | null; description: string | null; applyHref: string | null }[] };
export const arobuzCareers = {
  sections: careers.sections.filter((s) => !s.pageBanner),
  // the live site lists some roles twice — show each role once
  openings: careers.openings.filter((o, i, all) => all.findIndex((x) => x.title === o.title && x.location === o.location) === i),
};

const contact = data.contact as unknown as { email: string | null; address: string | null; mapUrl: string | null; directionsUrl?: string | null; title?: string; metaDescription?: string | null };
export const arobuzContact = contact;

export const arobuzFreeAudit = data.freeAudit as unknown as { title?: string; metaDescription?: string | null; sections: AnySection[]; formFields: string[] };
export const arobuzDigitalProducts = data.digitalProducts as unknown as { title?: string; metaDescription?: string | null; sections: AnySection[] };

export const arobuzLegal = data.legal as unknown as {
  terms: { url: string; text: string[] };
  privacy: { url: string; text: string[] };
};

export const arobuzBrand = data.brand as unknown as {
  logo: string | null;
  favicon: string | null;
  socials: { label: string; href: string }[];
  footer?: { cta?: { heading: string; intro?: string; bullets: string[]; button?: { label: string; href: string } } };
};
