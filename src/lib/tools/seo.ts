/**
 * Server-only: website / SEO checker used by the free tool at /tools/seo-checker.
 *
 * Two sources, run in parallel:
 *  1. Our own scan of the page's HTML (title, description, headings, alt text, schema, robots, sitemap…).
 *  2. Google PageSpeed Insights (mobile): performance, SEO, accessibility and best-practice scores plus
 *     lab Core Web Vitals. Works without a key at low volume; set PAGESPEED_API_KEY for production.
 *
 * Safety: we fetch a URL the visitor typed, so every hop is checked. Only http/https on default
 * ports, every resolved IP must be public (no localhost, private ranges, link-local/metadata,
 * CGNAT, multicast), redirects are followed manually (max 4) and re-checked, 10 s timeout,
 * 1.5 MB cap, no cookies or credentials sent.
 */
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export type Check = { id: string; label: string; pass: boolean; weight: number; detail: string; fix: string };
export type Vitals = { lcp?: string; cls?: string; tbt?: string; fcp?: string; si?: string };
export type SeoResult =
  | { ok: false; error: string }
  | {
      ok: true;
      url: string;
      checkedAt: string;
      score: number;
      onPage: number;
      psi: { performance?: number; seo?: number; accessibility?: number; bestPractices?: number; vitals: Vitals } | null;
      psiError?: string;
      checks: Check[];
    };

const UA = "Mozilla/5.0 (compatible; SarahtechSiteChecker/1.0; +free website checker)";
const MAX_BYTES = 1_500_000;

function privateV4(ip: string) {
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19))
  );
}
function privateIp(ip: string) {
  if (isIP(ip) === 4) return privateV4(ip);
  const v = ip.toLowerCase();
  const mapped = v.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return privateV4(mapped[1]);
  return v === "::" || v === "::1" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe8") || v.startsWith("fe9") || v.startsWith("fea") || v.startsWith("feb") || v.startsWith("ff");
}

async function assertPublic(u: URL) {
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("Only http and https websites can be checked.");
  if (u.port && u.port !== "80" && u.port !== "443") throw new Error("Only websites on the standard ports can be checked.");
  if (u.username || u.password) throw new Error("Please enter the address without a username or password.");
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (/^(localhost|.*\.local|.*\.internal|.*\.localhost)$/i.test(host)) throw new Error("That address isn’t a public website.");
  const addrs = isIP(host) ? [{ address: host }] : await lookup(host, { all: true }).catch(() => []);
  if (!addrs.length) throw new Error("We couldn’t find that website. Check the address and try again.");
  if (addrs.some((a) => privateIp(a.address))) throw new Error("That address isn’t a public website.");
}

export function normaliseUrl(raw: string): URL | null {
  const t = raw.trim();
  if (!t || t.length > 300) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`);
    return /\.[a-z]{2,}$/i.test(u.hostname) ? u : null;
  } catch {
    return null;
  }
}

async function safeFetch(start: URL, accept = "text/html") {
  let url = start;
  for (let hop = 0; hop < 5; hop++) {
    await assertPublic(url);
    const res = await fetch(url, {
      redirect: "manual",
      headers: { "User-Agent": UA, Accept: accept },
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      url = new URL(res.headers.get("location")!, url);
      continue;
    }
    const reader = res.body?.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    if (reader) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > MAX_BYTES) {
          await reader.cancel();
          break;
        }
        chunks.push(value);
      }
    }
    const body = new TextDecoder().decode(Buffer.concat(chunks.map((c) => Buffer.from(c))));
    return { res, url, body, size };
  }
  throw new Error("That website redirects too many times.");
}

const attr = (tag: string, name: string) =>
  tag.match(new RegExp(`[\\s"']${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))?.slice(2).find((x) => x != null)?.trim();

/** True only when the group for "User-agent: *" contains a bare "Disallow: /". */
function robotsBlocksAll(txt: string) {
  let agents: string[] = [];
  let inRules = false;
  for (const raw of txt.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, "").trim().match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    const v = m[2].trim();
    if (k === "user-agent") {
      if (inRules) agents = [];
      inRules = false;
      agents.push(v);
    } else if (k === "disallow" || k === "allow") {
      inRules = true;
      if (k === "disallow" && v === "/" && agents.includes("*")) return true;
    }
  }
  return false;
}
const metaContent = (html: string, key: string, by = "name") => {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) if (attr(m[0], by)?.toLowerCase() === key) return attr(m[0], "content") ?? "";
  return undefined;
};
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

function onPageChecks(html: string, finalUrl: URL, status: number, size: number, robotsTxt: string | null, hasSitemap: boolean): Check[] {
  const head = html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? html;
  const title = decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const desc = decode(metaContent(head, "description") ?? "");
  const h1s = [...html.matchAll(/<h1\b[\s\S]*?<\/h1>/gi)];
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => attr(t, "alt") == null).length;
  const robotsMeta = (metaContent(head, "robots") ?? "").toLowerCase();
  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, " "));
  const words = text ? text.split(" ").length : 0;
  const canonical = [...head.matchAll(/<link\b[^>]*>/gi)].some((m) => attr(m[0], "rel")?.toLowerCase() === "canonical");
  const lang = attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang");
  const ogTitle = metaContent(head, "og:title", "property");
  const ogImage = metaContent(head, "og:image", "property");
  const schema = /<script[^>]+application\/ld\+json/i.test(html);
  const viewport = metaContent(head, "viewport");
  const blockedByRobotsTxt = robotsTxt ? robotsBlocksAll(robotsTxt) : false;

  return [
    { id: "https", label: "Secure connection (HTTPS)", weight: 10, pass: finalUrl.protocol === "https:", detail: finalUrl.protocol === "https:" ? "The site loads over HTTPS." : "The site loads without HTTPS.", fix: "Install an SSL certificate and redirect every http:// address to https://." },
    { id: "status", label: "Page loads correctly", weight: 10, pass: status === 200, detail: `The page answered with status ${status}.`, fix: "Make sure the home page returns a 200 status, not an error or a redirect loop." },
    { id: "indexable", label: "Search engines are allowed in", weight: 12, pass: !robotsMeta.includes("noindex") && !blockedByRobotsTxt, detail: robotsMeta.includes("noindex") ? "A robots meta tag tells Google not to index this page." : blockedByRobotsTxt ? "robots.txt blocks all crawlers from the whole site." : "Nothing blocks search engines from this page.", fix: "Remove the noindex tag / the “Disallow: /” rule so Google can index the site." },
    { id: "title", label: "Page title", weight: 10, pass: title.length >= 25 && title.length <= 65, detail: title ? `“${title.slice(0, 90)}” (${title.length} characters).` : "No page title found.", fix: "Write a unique title of roughly 30–60 characters with your main service and location or brand." },
    { id: "description", label: "Meta description", weight: 8, pass: desc.length >= 70 && desc.length <= 165, detail: desc ? `${desc.length} characters.` : "No meta description found.", fix: "Add a 120–160 character description that says what you offer and why to click." },
    { id: "h1", label: "One clear main heading (H1)", weight: 8, pass: h1s.length === 1, detail: h1s.length === 1 ? "Exactly one H1 on the page." : `${h1s.length} H1 headings found.`, fix: h1s.length ? "Keep a single H1 that states what the page is about; use H2s for sections." : "Add one H1 heading that states what the page is about." },
    { id: "viewport", label: "Mobile-friendly setup", weight: 8, pass: Boolean(viewport && /width\s*=\s*device-width/i.test(viewport)), detail: viewport ? `Viewport: ${viewport.slice(0, 60)}` : "No viewport meta tag, so phones may show a zoomed-out desktop page.", fix: "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">." },
    { id: "alt", label: "Image descriptions (alt text)", weight: 6, pass: imgs.length === 0 || noAlt / imgs.length <= 0.1, detail: imgs.length ? `${imgs.length - noAlt} of ${imgs.length} images have alt text.` : "No images found in the HTML.", fix: "Give every meaningful image a short alt description; it helps accessibility and image search." },
    { id: "content", label: "Enough text for Google to understand", weight: 6, pass: words >= 250, detail: `About ${words.toLocaleString("en-US")} words of text in the page HTML.`, fix: "Add clear copy about your services, who you serve and where. Thin pages rarely rank." },
    { id: "canonical", label: "Canonical URL", weight: 4, pass: canonical, detail: canonical ? "A canonical link is set." : "No canonical link found.", fix: "Add <link rel=\"canonical\"> pointing to the preferred address to avoid duplicate pages." },
    { id: "lang", label: "Page language set", weight: 3, pass: Boolean(lang), detail: lang ? `lang="${lang}"` : "The <html> tag has no lang attribute.", fix: "Add lang=\"en-US\" (or your language) to the <html> tag." },
    { id: "social", label: "Social sharing preview", weight: 5, pass: Boolean(ogTitle && ogImage), detail: ogTitle && ogImage ? "Open Graph title and image are set." : "Missing Open Graph title or image, so shared links look plain.", fix: "Add og:title, og:description and a 1200×630 og:image." },
    { id: "schema", label: "Structured data (schema)", weight: 5, pass: schema, detail: schema ? "JSON-LD structured data found." : "No structured data found.", fix: "Add Organization / LocalBusiness schema so Google understands who you are." },
    { id: "robots", label: "robots.txt file", weight: 2, pass: robotsTxt != null, detail: robotsTxt != null ? "robots.txt found." : "No robots.txt found.", fix: "Add a robots.txt that allows crawling and lists your sitemap." },
    { id: "sitemap", label: "XML sitemap", weight: 3, pass: hasSitemap, detail: hasSitemap ? "A sitemap was found." : "No sitemap found at /sitemap.xml or in robots.txt.", fix: "Publish /sitemap.xml and submit it in Google Search Console." },
    { id: "weight", label: "Lightweight HTML", weight: 0, pass: size < 600_000, detail: `The HTML is ${(size / 1024).toFixed(0)} KB.`, fix: "Trim inline scripts, styles and embedded data to keep the HTML small." },
  ];
}

async function pageSpeed(url: string) {
  const q = new URLSearchParams({ url, strategy: "mobile" });
  for (const c of ["performance", "seo", "accessibility", "best-practices"]) q.append("category", c);
  const key = process.env.PAGESPEED_API_KEY?.trim();
  if (key) q.set("key", key);
  const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, { signal: AbortSignal.timeout(50_000), cache: "no-store" });
  if (!res.ok) throw new Error(res.status === 429 ? "Google’s speed test is busy right now." : `Google’s speed test returned ${res.status}.`);
  const j = (await res.json()) as { lighthouseResult?: { categories?: Record<string, { score: number | null }>; audits?: Record<string, { displayValue?: string }> } };
  const cat = j.lighthouseResult?.categories ?? {};
  const a = j.lighthouseResult?.audits ?? {};
  const pct = (k: string) => (cat[k]?.score == null ? undefined : Math.round(cat[k]!.score! * 100));
  return {
    performance: pct("performance"),
    seo: pct("seo"),
    accessibility: pct("accessibility"),
    bestPractices: pct("best-practices"),
    vitals: {
      lcp: a["largest-contentful-paint"]?.displayValue,
      cls: a["cumulative-layout-shift"]?.displayValue,
      tbt: a["total-blocking-time"]?.displayValue,
      fcp: a["first-contentful-paint"]?.displayValue,
      si: a["speed-index"]?.displayValue,
    },
  };
}

export async function analyseSite(raw: string): Promise<SeoResult> {
  const start = normaliseUrl(raw);
  if (!start) return { ok: false, error: "Please enter a website address, e.g. example.com." };
  try {
    const psiP = pageSpeed(start.toString()).then(
      (v) => ({ v, e: undefined as string | undefined }),
      (e: Error) => ({ v: null, e: e.message }),
    );
    const page = await safeFetch(start);
    const origin = new URL("/", page.url);
    const robots = await safeFetch(new URL("/robots.txt", origin), "text/plain").catch(() => null);
    const robotsTxt = robots && robots.res.status === 200 && !/<html/i.test(robots.body) ? robots.body : null;
    let hasSitemap = Boolean(robotsTxt && /^\s*sitemap:/im.test(robotsTxt));
    if (!hasSitemap) {
      const sm = await safeFetch(new URL("/sitemap.xml", origin), "application/xml").catch(() => null);
      hasSitemap = Boolean(sm && sm.res.status === 200 && /<(urlset|sitemapindex)/i.test(sm.body));
    }
    const checks = onPageChecks(page.body, page.url, page.res.status, page.size, robotsTxt, hasSitemap);
    const total = checks.reduce((s, c) => s + c.weight, 0);
    const onPage = Math.round((checks.reduce((s, c) => s + (c.pass ? c.weight : 0), 0) / total) * 100);
    const { v: psi, e: psiError } = await psiP;
    const parts = [onPage, psi?.performance, psi?.seo].filter((x): x is number => typeof x === "number");
    const score = Math.round(parts.reduce((s, x) => s + x, 0) / parts.length);
    return { ok: true, url: page.url.toString(), checkedAt: new Date().toISOString(), score, onPage, psi, psiError, checks };
  } catch (e) {
    const msg = (e as Error).message;
    const known = /couldn’t find|isn’t a public|Only http|standard ports|username|redirects too many/.test(msg);
    return { ok: false, error: known ? msg : "We couldn’t load that website. It may be down, blocking checks, or too slow to respond." };
  }
}
