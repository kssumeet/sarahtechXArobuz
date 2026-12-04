// Sweeps every sitemap URL (expects 200) and sample legacy WordPress URLs (must redirect and end on a 200 page).
// Usage: node scripts/check-routes.mjs http://localhost:3211
const base = process.argv[2] ?? "http://localhost:3211";
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let bad = 0;
for (let i = 0; i < urls.length; i += 10) {
  await Promise.all(
    urls.slice(i, i + 10).map(async (p) => {
      const r = await fetch(base + p, { redirect: "manual" });
      if (r.status !== 200) {
        bad++;
        console.log(`  ${r.status} ${p}`);
      }
    }),
  );
}
console.log(`sitemap: ${urls.length} URLs, ${bad} not 200`);

const legacy = [
  "/digital-marketing-services-and-solutions/",
  "/digital-marketing-services-and-solutions/website_design/",
  "/digital-marketing-services-and-solutions/search-engine-optimization/",
  "/success-stories/",
  "/www-arobuz-com-case-study-supratech-x-branding/",
  "/cos/",
  "/shaping-future-of-marketing-excellence-arobuz-agency/",
  "/contact-arobuz-digital-agency/",
  "/blog/",
  "/why-indiamart-is-not-enough-for-growing-b2b-businesses/",
];
for (const p of legacy) {
  // Follow the whole chain: it must redirect somewhere new and end on a 200 page.
  const r = await fetch(base + p);
  const to = new URL(r.url).pathname;
  const ok = r.redirected && r.status === 200 && to !== p.replace(/\/$/, "");
  if (!ok) bad++;
  console.log(`  ${ok ? "ok " : "BAD"} ${r.status} ${p} -> ${to}`);
}
if (bad) {
  console.error(`${bad} route problem(s)`);
  process.exitCode = 1;
}
