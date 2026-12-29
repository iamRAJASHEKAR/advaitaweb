/**
 * After `vite build`, writes one HTML file per public route so Netlify can
 * serve path-specific title/canonical/body instead of the homepage shell.
 *
 * Run: node --import tsx scripts/prerender-route-html.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  applyRouteHtml,
  distFileForRoute,
  normalizeRoutePath,
} from "./apply-route-html.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const distIndex = path.join(distDir, "index.html");

const html = fs.readFileSync(distIndex, "utf8");
const match = html.match(/window\.__ADV_SEO__ = (\{.*?\});\n/);
if (!match) throw new Error("__ADV_SEO__ map not found in dist/index.html");
const seoMap = JSON.parse(match[1]);

let written = 0;
for (const routePath of Object.keys(seoMap)) {
  const normalized = normalizeRoutePath(routePath);
  if (normalized === "/") continue;
  const routeHtml = applyRouteHtml(html, normalized);
  const fileRel = distFileForRoute(normalized);
  const outPath = path.join(distDir, fileRel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, routeHtml);
  if (!normalized.endsWith(".html")) {
    const prettyHtmlPath = path.join(distDir, `${normalized.slice(1)}.html`);
    fs.mkdirSync(path.dirname(prettyHtmlPath), { recursive: true });
    fs.writeFileSync(prettyHtmlPath, routeHtml);
  }
  written += 1;
}

const pvcFile = path.join(distDir, "pvc-strip-curtain.html");
if (!fs.existsSync(pvcFile)) {
  throw new Error("prerender missed pvc-strip-curtain.html");
}
const pvcHtml = fs.readFileSync(pvcFile, "utf8");
if (!pvcHtml.includes('rel="canonical" href="https://advaitahygiene.com/pvc-strip-curtain.html"')) {
  throw new Error("prerendered PVC HTML still points canonical at the homepage");
}
if (pvcHtml.includes('id="crawlable-home-summary"')) {
  throw new Error("prerendered PVC HTML still includes the homepage summary");
}
if (!pvcHtml.includes("PVC Strip Curtains and Industrial PVC Curtains in Bangalore")) {
  throw new Error("prerendered PVC HTML is missing the PVC H1");
}
const pvcH1 = pvcHtml.match(/<h1>([^<]+)<\/h1>/)?.[1];
if (pvcH1 !== "PVC Strip Curtains and Industrial PVC Curtains in Bangalore") {
  throw new Error(`prerendered PVC HTML first H1 is "${pvcH1}"`);
}

console.log(`prerendered route HTML: ${written} files`);
