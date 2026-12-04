// Checks every image URL in the imported arobuz.com content and writes the dead ones
// to src/content/arobuz/broken-images.json (loaders filter these out).
// Usage: node scripts/check-images.mjs
import { readFileSync, writeFileSync } from "node:fs";

const files = ["core", "services", "case-studies", "blog"].map((f) => `src/content/arobuz/${f}.json`);
const urls = new Set();
const walk = (o) => {
  if (Array.isArray(o)) return o.forEach(walk);
  if (o && typeof o === "object") {
    for (const [k, v] of Object.entries(o)) {
      if ((k === "src" || k === "logo" || k === "favicon") && typeof v === "string" && v.startsWith("http")) urls.add(v);
      else walk(v);
    }
  }
};
files.forEach((f) => walk(JSON.parse(readFileSync(f, "utf8"))));

const list = [...urls];
const broken = [];
let i = 0;
async function worker() {
  while (i < list.length) {
    const u = list[i++];
    try {
      const r = await fetch(encodeURI(decodeURI(u)), { method: "HEAD", redirect: "follow" });
      const type = r.headers.get("content-type") ?? "";
      if (!r.ok || !type.startsWith("image")) broken.push(u);
    } catch {
      broken.push(u);
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
broken.sort();
writeFileSync("src/content/arobuz/broken-images.json", JSON.stringify({ checkedAt: new Date().toISOString(), total: list.length, broken }, null, 2));
console.log(`checked ${list.length} images, ${broken.length} broken`);
broken.forEach((b) => console.log("  " + b.split("/").slice(-2).join("/")));
