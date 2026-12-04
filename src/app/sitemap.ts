import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { services } from "@/content/arobuz/services";
import { caseStudies } from "@/content/arobuz/caseStudies";
import { posts } from "@/content/arobuz/blog";

/** Only routes that exist and have content. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-04"); // last content change; update when pages change
  const pages = ["", "/services", "/work", "/insights", "/about", "/free-audit", "/tools", "/tools/seo-checker", "/tools/ads-calculator", "/tools/social-audit", "/digital-products", "/contact", "/privacy-policy", "/terms-conditions"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, lastModified: now, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${siteUrl}/insights/${p.slug}`, lastModified: p.date ? new Date(p.date.slice(0, 10)) : now, priority: 0.5 })),
  ];
}
