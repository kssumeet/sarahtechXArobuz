import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Permanent redirects from the old arobuz.com WordPress URLs to their new paths, so links and
 * search rankings carry over at domain switch. Built from the imported content's `sourceUrl`s.
 */
function legacyRedirects() {
  const read = (f: string) => JSON.parse(readFileSync(join(process.cwd(), "src/content/arobuz", f), "utf8"));
  const path = (u: string) => new URL(u).pathname.replace(/\/$/, "");
  const map = new Map<string, string>([
    ["/blog", "/insights"],
    ["/success-stories", "/work"],
    ["/digital-marketing-services-and-solutions", "/services"],
    ["/shaping-future-of-marketing-excellence-arobuz-agency", "/about"],
    ["/contact-arobuz-digital-agency", "/contact"],
    ["/careers", "/about"],
  ]);
  type Item = { sourceUrl?: string; slug?: string; title?: string };
  const blog = read("blog.json").posts as Item[];
  for (const p of blog) {
    if (!p.sourceUrl || !p.slug) continue;
    // Posts not imported to the new site (see content/arobuz/blog.ts) go to the listing.
    const kept = p.title && !/bengaluru|bangalore/i.test(p.title);
    map.set(path(p.sourceUrl), kept ? `/insights/${p.slug}` : "/insights");
  }
  for (const c of read("case-studies.json").caseStudies as Item[])
    if (c.sourceUrl && c.slug) map.set(path(c.sourceUrl), `/work/${c.slug}`);
  for (const s of read("services.json").services as Item[])
    if (s.sourceUrl && s.slug) map.set(path(s.sourceUrl), `/services/${s.slug}`);
  return [...map]
    .filter(([from, to]) => from && from !== to)
    .map(([source, destination]) => ({ source, destination, permanent: true }));
}

const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects();
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      // Company work and article images are still served from the original WordPress media library.
      new URL("https://arobuz.com/wp-content/**"),
      new URL("https://www.arobuz.com/wp-content/**"),
    ],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
