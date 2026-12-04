import broken from "./broken-images.json";

/**
 * The content in this folder was imported from arobuz.com. Sarahtech is the US brand
 * working in public partnership with Arobuz (owner's instruction, 2026-12-04):
 * - service / company copy is rebranded to Sarahtech (what Sarahtech offers);
 * - case studies and articles keep Arobuz's name (keepBrand), because that work was
 *   delivered by Arobuz and is shown as the partnership's proof.
 * URLs (image hosting, links) are left untouched.
 */
const dead = new Set(broken.broken);

/** Keys whose values are URLs or identifiers — never rewritten. */
const URL_KEYS = new Set(["src", "href", "sourceUrl", "url", "clientWebsite", "logo", "favicon", "mapUrl", "directionsUrl", "calendlyUrl", "slug", "applyHref"]);

export function rebrandText(s: string, { stripLocation = true, keepBrand = false } = {}): string {
  const brand = keepBrand ? "Arobuz" : "Sarahtech";
  let t = s
    .replace(/[\w.+-]+@arobuz\.com/gi, "our team")
    .replace(/\bAROBUZ\s*(LLC|LLP)\b/g, brand)
    .replace(/\barobuz\b/gi, brand);
  if (stripLocation) {
    t = t
      .replace(/\s*\|\s*(SEO|Digital Marketing|Marketing)?\s*(Company|Agency)\s+in\s+(Bangalore|Bengaluru)/gi, "")
      .replace(/\s+(in|from|based in)\s+(Bangalore|Bengaluru)(,?\s*India)?\b/gi, "")
      .replace(/\b(Bangalore|Bengaluru)\s+(?=(Marketing|Digital|SEO|Agency|Company))/gi, "");
  }
  return t.replace(/\s{2,}/g, " ").replace(/\s+([,.!?:;])/g, "$1").trim();
}

/**
 * Deep-copies imported data: drops images that are dead on the source site and
 * rebrands every text field.
 */
export function stripBroken<T>(input: T, opts: { stripLocation?: boolean; keepBrand?: boolean } = {}): T {
  const visit = (v: unknown, key?: string): unknown => {
    if (typeof v === "string") return key && URL_KEYS.has(key) ? v : rebrandText(v, opts);
    if (Array.isArray(v)) {
      return v
        .filter((x) => !(x && typeof x === "object" && "src" in (x as object) && dead.has((x as { src: string }).src)))
        .map((x) => visit(x, key));
    }
    if (v && typeof v === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
        if (val && typeof val === "object" && !Array.isArray(val) && "src" in (val as object) && dead.has((val as { src: string }).src)) {
          out[k] = null;
        } else out[k] = visit(val, k);
      }
      return out;
    }
    return v;
  };
  return visit(input) as T;
}
