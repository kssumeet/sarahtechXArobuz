/** Server-side: shapes the company's real content into plain props for the award homepage. */
import { arobuzHome } from "@/content/arobuz/core";
import { services } from "@/content/arobuz/services";
import { caseStudies, workFilters, workListing } from "@/content/arobuz/caseStudies";

export type Work = { slug: string; client: string; services: string[]; results: { value: string; label: string }[]; img: string; alt: string };
export type Svc = { slug: string; name: string; intro: string; included: string[]; features: string[]; project: { client: string; slug: string; img: string } | null };
export type Voice = { name: string; role: string; quote: string };

const sentence = (n: string) => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
const squash = (v?: string | null) => (v ?? "").replace("1,00,000+", "100,000+").replace(/\s+/g, "");
const stat = (re: RegExp) => squash(arobuzHome.stats.find((s) => re.test(s.label))?.value);

const order = ["supratech-x", "meena-elements", "zukpack", "ntpl", "aranya-niran", "home-raaga", "shivaay", "naya-nari", "royal-ritz", "shingar-silky", "overseas-traders", "swfi", "qx-global-group", "shree-laxmidas-jewellers"];

export function homeData() {
  const withCover = caseStudies.filter((c) => c.coverImage);
  const sorted = [...order.map((s) => withCover.find((c) => c.slug === s)).filter(Boolean), ...withCover.filter((c) => !order.includes(c.slug))] as typeof withCover;
  const work: Work[] = sorted.map((c) => ({
    slug: c.slug,
    client: c.client,
    services: c.services,
    results: c.results.filter((r) => r.value).map((r) => ({ value: r.value!.replace(/\s+/g, ""), label: r.label })),
    img: c.coverImage!.src,
    alt: c.coverImage!.alt ?? `${c.client} project`,
  }));

  const wants: Record<string, string[]> = {
    "paid-search-marketing": ["Paid ads", "Digital marketing"],
    "search-engine-optimization": ["SEO"],
    "email-marketing": ["Digital marketing", "Content"],
    "conversion-rate-optimization": ["Website design", "Digital marketing"],
    "social-media-marketing": ["Social media"],
    "ad-campaign": ["Paid ads", "Social media"],
    "influencer-marketing": ["Social media", "Content"],
    "website-design": ["Website design"],
    "content-marketing": ["Content"],
    "branding-and-identity": ["Branding"],
  };
  const used = new Set<string>();
  const svcs: Svc[] = services.map((s) => {
    const m = (wants[s.slug] ?? []).flatMap((w) => work.filter((c) => c.services.includes(w))).find((c) => !used.has(c.slug)) ?? (s.sourceUrl ? work.find((c) => !used.has(c.slug)) : undefined);
    if (m) used.add(m.slug);
    return {
      slug: s.slug,
      name: sentence(s.name),
      intro: s.intro[0] ?? "",
      included: s.included.items.map((t) => (t.subheading ?? "").replace(/^\d+\.\s*/, "")).filter(Boolean).slice(0, 4),
      features: s.features.map((f) => f.title).slice(0, 3),
      project: m ? { client: m.client, slug: m.slug, img: m.img } : null,
    };
  });

  const clean = (q: string) => q.replace(/^[“"]+|[”"]+$/g, "").trim().replace(/[.!]*!+[.!]*$/, "!").replace(/\.{2,}$/, ".");
  const voices: Voice[] = workListing.testimonials.map((t) => ({
    name: t.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    role: [t.role, t.company].filter(Boolean).join(", "),
    quote: clean(t.quote),
  }));

  const ntpl = work.find((w) => w.slug === "ntpl")?.results.find((r) => /organic transactions/i.test(r.label))?.value ?? "78%";

  return {
    work,
    filters: workFilters.filter((f) => work.some((w) => w.services.includes(f))),
    svcs,
    voices,
    logos: arobuzHome.clientLogos.map((l) => l.src),
    /** Every client we can name: case studies first (linked), then the named logos and the deck's portfolio. */
    clients: (() => {
      const keep = new Set(["NTPL", "QX", "SWFI", "VP", "MM", "X"]);
      const nice = (n: string) =>
        n
          .split(/\s+/)
          .map((w) => (keep.has(w.toUpperCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
          .join(" ");
      const out: { name: string; slug?: string }[] = [];
      const seen = new Set<string>();
      const add = (name: string, slug?: string) => {
        const k = name.toLowerCase().replace(/[^a-z]/g, "");
        if (!k || seen.has(k)) return;
        seen.add(k);
        out.push({ name: nice(name), slug });
      };
      caseStudies.forEach((c) => add(c.client, c.slug));
      arobuzHome.clientLogos.forEach((l) => l.name && !/^\d+$/.test(l.name) && !/doms/i.test(l.name) && add(l.name));
      ["Molygraph", "Suntek", "Clapjoy", "Babu Singh Thakur Peda", "Yogvalley", "Greenverz"].forEach((n) => add(n));
      return out;
    })(),
    snaps: arobuzHome.snapshots.images.filter((_, k) => k !== 1 && k !== 3).slice(0, 4).map((i) => i.src),
    disclaimer: arobuzHome.snapshots.disclaimer,
    stats: {
      views: `${stat(/million views/i) || "1M"}+`,
      leads: stat(/leads generated/i) || "100,000+",
      reach: stat(/organic reach/i) || "10K",
      ntpl,
      stories: String(caseStudies.length),
      services: String(services.length),
    },
  };
}
export type HomeData = ReturnType<typeof homeData>;
