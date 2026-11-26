import { readFile } from "node:fs/promises";
const base = process.argv[2] || "http://127.0.0.1:4173";
const xml = await readFile("dist/sitemap.xml", "utf8");
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
for (const path of [...paths, "/gizlilik"]) {
  const res = await fetch(base + path),
    html = await res.text();
  if (res.status !== 200) throw Error(path + " status " + res.status);
  const expected = "https://www.doganhukukburosu.com" + path;
  if (!html.includes(`rel="canonical" href="${expected}"`))
    throw Error(path + " incorrect canonical");
  if (html.includes("Sayfa Bulunamadı"))
    throw Error(path + " incorrect 404 content");
}
const missing = await fetch(base + "/olmayan-test-sayfasi");
if (missing.status !== 404) throw Error("Invalid path must return 404");
console.log(
  `HTTP checked ${paths.length + 1} routes, per-route canonicals and real 404 status.`,
);
