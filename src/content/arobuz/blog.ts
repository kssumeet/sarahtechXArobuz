import raw from "./blog.json";
import { stripBroken } from "./clean";

// Articles keep their location references (they are editorial); only the name is rebranded.
const data = stripBroken(raw, { stripLocation: false, keepBrand: true });
import type { Block, Img } from "./types";

export type Post = {
  slug: string;
  sourceUrl: string;
  title: string;
  date: string | null;
  author: string | null;
  categories: string[];
  excerpt: string | null;
  featuredImage: Img | null;
  blocks: Block[];
};

export const posts = (data.posts as unknown as Post[])
  .filter((p) => p.slug && p.title && !/bengaluru|bangalore/i.test(p.title))
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postCategories = Array.from(new Set(posts.flatMap((p) => p.categories))).sort();

export function readingTime(p: Post) {
  const words = p.blocks.reduce((n, b) => n + ((b.text ?? "") + " " + (b.items ?? []).join(" ")).split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (iso: string | null) =>
  iso ? new Date(iso.slice(0, 10) + "T00:00:00Z").toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : null;

/** First paragraph, trimmed — used when the post has no excerpt. */
export function summary(p: Post, max = 170) {
  const raw = (p.excerpt ?? p.blocks.find((b) => b.type === "p")?.text ?? "").replace(/\s+/g, " ").trim();
  return raw.length > max ? raw.slice(0, max).replace(/\s+\S*$/, "") + "…" : raw;
}
