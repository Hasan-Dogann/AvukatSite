import { readFile, readdir, access } from "node:fs/promises";
import { resolve, join } from "node:path";
const root = resolve("dist");
let count = 0;
const seenTitles = new Set();
const failures = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.name.endsWith(".html")) await check(file);
  }
}
async function check(file) {
  count++;
  const html = await readFile(file, "utf8"),
    title = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!title) failures.push(file + ": missing title");
  if (seenTitles.has(title)) failures.push(file + ": duplicate title");
  seenTitles.add(title);
  if ((html.match(/<h1[ >]/g) || []).length !== 1)
    failures.push(file + ": must have exactly one H1");
  if (!html.includes('<main id="main">'))
    failures.push(file + ": missing rendered content");
  if (!html.match(/rel="canonical" href="https:\/\/www.doganhukukburosu.com/))
    failures.push(file + ": missing canonical");
  for (const m of html.matchAll(
    /<script type="application\/ld\+json">(.*?)<\/script>/g,
  )) {
    try {
      JSON.parse(m[1]);
    } catch {
      failures.push(file + ": invalid schema");
    }
  }
  for (const m of html.matchAll(/(?:src|href)="(\/(?!\/)[^"?#]*)/g)) {
    const url = m[1];
    if (!url) continue;
    const target = join(root, url);
    try {
      await access(
        url === "/"
          ? join(root, "index.html")
          : url.includes(".")
            ? target
            : target + ".html",
      );
    } catch {
      failures.push(file + ": broken local asset/link " + url);
    }
  }
  if (file.endsWith("404.html") && !html.includes("noindex,follow"))
    failures.push("404 missing noindex");
}
await walk(root);
const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (urls.length !== 24 || new Set(urls).size !== 24)
  failures.push("Unexpected sitemap routes");
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(
  `Verified ${count} HTML pages: unique titles, one H1, prerendered content, canonicals, JSON-LD, every local link/asset and ${urls.length} sitemap URLs.`,
);
