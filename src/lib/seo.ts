import type { Metadata } from "next";

const SITE = "Sarahtech";
/** The site-wide social card (app/opengraph-image.png), used when a page has no image of its own. */
const defaultImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${SITE}: growth engines for ambitious businesses` };

/** Shortens text to fit a search snippet: ends on a sentence if one fits, else on a word. */
export function clip(text: string | null | undefined, max = 155): string {
  const t = (text ?? "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.match(/^.*[.!?](?=\s|$)/)?.[0];
  if (sentence && sentence.length >= max * 0.6) return sentence;
  return cut.replace(/\s+\S*$/, "").replace(/[\s,;:—–-]+$/, "") + "…";
}

/**
 * Metadata for one page: title, description, canonical, and the link preview shown by
 * WhatsApp, LinkedIn, Facebook, X and Slack. Next.js replaces (not merges) `openGraph`
 * per page, so every page must set its own or it inherits the homepage's preview.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
}): Metadata {
  const description = clip(opts.description);
  const shareTitle = `${opts.title} — ${SITE}`;
  const images = opts.image ? [opts.image] : [defaultImage];
  return {
    title: opts.title,
    description,
    alternates: { canonical: opts.path },
    openGraph: { type: opts.type ?? "website", siteName: SITE, title: shareTitle, description, url: opts.path, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
