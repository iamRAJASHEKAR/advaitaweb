/**
 * After `vite build`, points the pre-React share image (og:image) of catalogue
 * product and category routes at each product's own hashed photo.
 *
 * Run: node --import tsx scripts/inject-catalog-og-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const { siteUrl } = await import("../src/seo/siteMeta.ts");
const { paths, categoryUrl, productUrl } = await import("../src/routes/paths.ts");
const { entryHygieneLandingPageList } = await import("../src/comms/entryHygieneLandingPages.ts");
const { default: catalog } = await import("../src/comms/catalog.json", {
  with: { type: "json" },
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const distIndex = path.join(root, "dist", "index.html");
const manifestPath = path.join(root, "dist", ".vite", "manifest.json");

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const assetsSource = fs.readFileSync(path.join(root, "src", "assets", "assets.tsx"), "utf8");

const importFiles = new Map();
for (const m of assetsSource.matchAll(/import\s+(\w+)\s+from\s+"\.\/([^"]+)"/g)) {
  importFiles.set(m[1], `src/assets/${m[2]}`);
}

const assetFirstFile = new Map();
for (const m of assetsSource.matchAll(/^\s*(\w+):\s*\[\s*(\w+)/gm)) {
  const file = importFiles.get(m[2]);
  if (file) assetFirstFile.set(m[1], file);
}

function builtUrl(assetName) {
  const source = assetName && assetFirstFile.get(assetName);
  const entry = source && manifest[source];
  return entry ? `${siteUrl}/${entry.file}` : undefined;
}

let html = fs.readFileSync(distIndex, "utf8");
const match = html.match(/window\.__ADV_SEO__ = (\{.*?\});\n/);
if (!match) throw new Error("__ADV_SEO__ map not found in dist/index.html");
const seoMap = JSON.parse(match[1]);

let updated = 0;
function setImage(routePath, imageUrl) {
  if (!imageUrl || !seoMap[routePath]) return;
  seoMap[routePath].imageUrl = imageUrl;
  updated += 1;
}

for (const product of catalog.products) {
  setImage(productUrl(product.id), builtUrl(product.imagename));
}

for (const category of catalog.categories) {
  const routePath = categoryUrl(category.id);
  if (routePath === paths.bioMedicalWasteSolutions || routePath === paths.commercialKitchenSolutions) {
    continue;
  }
  const first = catalog.products.find((p) => p.categoryId === category.id && builtUrl(p.imagename));
  if (first) setImage(routePath, builtUrl(first.imagename));
}

setImage(paths.outdoorSegregationBins, builtUrl("ssthreeinone"));

for (const page of entryHygieneLandingPageList) {
  setImage(page.path, builtUrl(page.heroImage));
}

html = html.replace(match[0], `window.__ADV_SEO__ = ${JSON.stringify(seoMap)};\n`);
fs.writeFileSync(distIndex, html);
console.log(`catalogue share images injected: ${updated} routes`);
