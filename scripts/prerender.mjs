import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, join } from "node:path";
import {
  render,
  paths,
  getPage,
  schemaFor,
  office,
} from "../.ssr/prerender.js";
const dist = resolve("dist");
const template = await readFile(join(dist, "index.html"), "utf8");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const path of [...paths, "/404"]) {
  const page = getPage(path),
    url = office.url + (path === "/" ? "/" : path);
  const head = `<title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><meta name="robots" content="${page.notFound ? "noindex,follow" : "index,follow,max-image-preview:large"}"><link rel="canonical" href="${url}"><meta property="og:type" content="${page.article ? "article" : "website"}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Doğan Hukuk Bürosu"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${office.url}/social-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta name="twitter:image" content="${office.url}/social-preview.jpg"><script type="application/ld+json">${JSON.stringify(schemaFor(path)).replaceAll("<", "\\u003c")}</script>`;
  const html = template
    .replace("<!-- SEO -->", head)
    .replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);
  const file =
    path === "/"
      ? join(dist, "index.html")
      : path === "/404"
        ? join(dist, "404.html")
        : join(dist, path + ".html");
  await mkdir(resolve(file, ".."), { recursive: true });
  await writeFile(file, html);
}
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths
    .filter((p) => p != "/gizlilik")
    .map((p) => `<url><loc>${office.url}${p === "/" ? "/" : p}</loc></url>`)
    .join("")}</urlset>\n`,
);
await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${office.url}/sitemap.xml\n`,
);
console.log(
  `Pre-rendered ${paths.length} pages and 404; sitemap and structured data generated.`,
);
