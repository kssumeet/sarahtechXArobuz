import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

/** Staging blocks all crawlers until NEXT_PUBLIC_ALLOW_INDEXING=1 at launch. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
