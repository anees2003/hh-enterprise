// Runs after `vite build`.
// 1. GitHub Pages has no server-side routing. Serving index.html for unknown paths (404.html)
//    lets deep links such as /services/paper-cones/ open the app instead of a 404 page.
// 2. Writes sitemap.xml and robots.txt for the address the site is built for (VITE_SITE_URL),
//    so they never point at an old address.
import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { GUIDES, PRODUCTS } from "../src/data/content.js";

const DEFAULT_SITE_URL = "https://anees2003.github.io/hh-enterprise";
const site = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

if (!existsSync("dist/index.html")) {
  console.error("postbuild: dist/index.html not found, nothing to do");
  process.exit(1);
}

copyFileSync("dist/index.html", "dist/404.html");
writeFileSync("dist/.nojekyll", "");

// Every route in src/App.jsx, with the trailing slash the site's links use.
const routes = [
  "/",
  "/services/",
  ...PRODUCTS.map((p) => `/services/${p.slug}/`),
  "/industries/",
  "/process/",
  "/guides/",
  ...GUIDES.map((g) => `/guides/${g.slug}/`),
  "/tools/carton-cbm/",
  "/tools/carton-builder/",
  "/about/",
  "/contact/",
];

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((r) => `  <url><loc>${site}${r}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
writeFileSync("dist/sitemap.xml", sitemap);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

console.log(`postbuild: wrote 404.html, .nojekyll, robots.txt and sitemap.xml (${routes.length} URLs) for ${site}`);
