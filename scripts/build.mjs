// Renders src/ into dist/. No dependencies.
import { rm, mkdir, cp, writeFile, readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src"), dist = path.join(root, "dist");
const load = (f) => import(path.join("file://", src, f));
const config = (await load("site.config.mjs")).default;
const { layout, PAGES } = await load("components.mjs");
const simple = await load("pages/simple.mjs");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(src, "assets"), path.join(dist, "assets"), { recursive: true });

const urls = [];
for (const lang of config.locales) {
  const t = (await load(`content/${lang}.mjs`)).default;
  const sub = lang === "en" ? "" : lang;
  const out = path.join(dist, sub);
  await mkdir(out, { recursive: true });
  const pages = {};
  for (const p of PAGES) pages[p] = (await load(`pages/${p}.mjs`)).default;
  Object.assign(pages, { platform: simple.platform, privacy: simple.privacy, 404: simple.notFound });
  for (const [name, render] of Object.entries(pages)) {
    const html = layout(t, name, render(t)).replaceAll("@@", sub ? "../" : "");
    await writeFile(path.join(out, `${name}.html`), html);
    if (![ "platform", "404" ].includes(name)) urls.push(`${sub ? sub + "/" : ""}${name === "index" ? "" : name + ".html"}`);
  }
}
if (config.siteUrl) {
  const base = config.siteUrl.replace(/\/$/, "");
  await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${base}/${u}</loc></url>`).join("")}</urlset>`);
  await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
}
console.log(`Built ${urls.length} public pages into dist/`);
