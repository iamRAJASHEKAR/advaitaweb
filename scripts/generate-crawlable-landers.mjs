/**
 * Injects path-aware SEO head meta + crawlable body HTML for kitchen & BMW landers
 * into index.html so Google gets correct title/canonical/content before React boots.
 *
 * Run: node --import tsx scripts/generate-crawlable-landers.mjs
 * Also hooked from prebuild.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const { bioMedicalSeoRoutes } = await import("../src/comms/seoRoutesData.ts");
const { kitchenLandingPageList } = await import("../src/comms/kitchenLandingPages.ts");
const {
  siteMeta,
  siteUrl,
  defaultOgImageUrl,
  buildOrganizationJsonLd,
  withCitySpellingVariants,
  productKeywords,
  commercialKitchenKeywords,
} = await import("../src/seo/siteMeta.ts");
const { strings } = await import("../src/comms/strings.ts");
const { paths, categoryUrl, productUrl } = await import("../src/routes/paths.ts");
const { default: catalog } = await import("../src/comms/catalog.json", {
  with: { type: "json" },
});
const { entryHygieneLandingPageList } = await import("../src/comms/entryHygieneLandingPages.ts");
const { formatProductPrice } = await import("../src/comms/productPricing.ts");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(__dirname, "..", "index.html");

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function canonicalFor(routePath) {
  if (!routePath || routePath === "/") return `${siteUrl}/`;
  return `${siteUrl}${routePath}`;
}

/** @type {Record<string, { title: string; description: string; keywords?: string; imageUrl?: string }>} */
const seoMap = {
  "/": {
    title: siteMeta.title,
    description: siteMeta.description,
    keywords: siteMeta.keywords,
    imageUrl: defaultOgImageUrl,
  },
  [paths.about]: {
    title: `About Us | ${strings.company.legalName}`,
    description:
      "IndiaMART-style company profile: incorporation 7 Feb 2026, CEO P Rajashekar Reddy, directors, GSTIN, B2B wholesale model, warehouse dispatch, products, payment and shipment modes.",
    imageUrl: defaultOgImageUrl,
  },
  [paths.contact]: {
    title: `Reach us | ${strings.company.legalName}`,
    description:
      "Contact Advaita Hygiene Solutions for wholesale enquiries, bulk pricing, product availability, and business support in Bengaluru and across India.",
    imageUrl: defaultOgImageUrl,
  },
  [paths.products]: {
    title: `Wholesale Hygiene Products Catalogue | ${strings.company.legalName}`,
    description: strings.productsPage.metaDescription,
    keywords: productKeywords("Wholesale Hygiene Products"),
    imageUrl: defaultOgImageUrl,
  },
  [paths.catalogue]: {
    title: `Product Catalogue Flipbook | ${strings.company.legalName}`,
    description:
      "Turn the pages of the Advaita Hygiene Solutions product catalogue and download the PDF. Wholesale hygiene supply from Bengaluru.",
    keywords: productKeywords("Product Catalogue"),
    imageUrl: defaultOgImageUrl,
  },
  [paths.privacyPolicy]: {
    title: `Privacy Policy | ${strings.company.legalName}`,
    description:
      "How Advaita Hygiene Solutions collects, uses, stores, and protects business data: cookies, consent, retention, your rights, and privacy contact details.",
    imageUrl: defaultOgImageUrl,
  },
  [paths.termsAndConditions]: {
    title: `Terms and Conditions | ${strings.company.legalName}`,
    description:
      "B2B terms for wholesale orders: quotations, payment, delivery, cancellation, warranty, liability, returns, and jurisdiction for Advaita Hygiene Solutions.",
    imageUrl: defaultOgImageUrl,
  },
  [paths.bioMedicalWasteBin]: {
    title: "Colour Coded Bio Medical Waste Bins Bangalore | Advaita Hygiene",
    description:
      "Wholesale colour-coded bio medical waste bins for hospitals, clinics and labs in Bangalore / Bengaluru. Foot-pedal, BMW Rules compliant. Get a quote.",
    keywords:
      "bio medical waste bins Bangalore, biomedical waste bins Bengaluru, colour coded bio medical waste bins, bio medical waste bins manufacturer Bangalore, bio medical waste bins trader Bengaluru, foot operated biomedical waste bins, BMW bins supplier Bangalore",
    imageUrl: defaultOgImageUrl,
  },
  [paths.bioMedicalWasteSolutions]: {
    title: "Bio Medical Waste Bins & Trolleys Bangalore | Advaita Hygiene",
    description:
      "Colour-coded bio medical waste bins and trolleys for hospitals in Bangalore / Bengaluru. Wholesale trader, dealer and supplier. Pan-India dispatch.",
    keywords:
      "bio medical waste bins Bangalore, bio medical waste bins manufacturer Bengaluru, biomedical waste trolley Bangalore, bio medical waste trolley trader Bengaluru, hospital waste trolley Bangalore, colour coded BMW bins, bio medical waste bins supplier Bangalore",
    imageUrl: defaultOgImageUrl,
  },
  [paths.commercialKitchenSolutions]: {
    title: "Commercial Kitchen Equipment & Cutlery Supplier | Advaita Hygiene Solutions",
    description:
      "Kitchen equipment & cutlery for Bangalore / Bengaluru hotels and canteens, plus pan-India wholesale. SS tables, sinks, utilities and tableware. Get a quote.",
    keywords: commercialKitchenKeywords,
    imageUrl: `${siteUrl}/images/commercial-kitchen/ss-kitchen-equipment.jpg`,
  },
};

for (const page of kitchenLandingPageList) {
  seoMap[page.path] = {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    imageUrl: `${siteUrl}${page.ogImage}`,
  };
}

for (const route of bioMedicalSeoRoutes) {
  seoMap[route.path] = {
    title: route.title,
    description: route.description,
    keywords: route.keywords,
    imageUrl: defaultOgImageUrl,
  };
}

const { outdoorLandingContent } = await import("../src/comms/outdoorLandingContent.ts");
seoMap[paths.outdoorSegregationBins] = {
  title: outdoorLandingContent.title,
  description: outdoorLandingContent.description,
  keywords: outdoorLandingContent.keywords,
  imageUrl: defaultOgImageUrl,
};

for (const page of entryHygieneLandingPageList) {
  seoMap[page.path] = {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    imageUrl: defaultOgImageUrl,
  };
}

// Mirrors getCategorySeo / getProductSeo in src/seo/pageSeo.ts for every catalogue category and product.
// Share images are filled in after the Vite build by scripts/inject-catalog-og-images.mjs.
for (const category of catalog.categories) {
  const categoryPath = categoryUrl(category.id);
  if (seoMap[categoryPath]) continue;
  seoMap[categoryPath] = {
    title: category.seoTitle ?? `${category.name} | ${strings.company.legalName}`,
    description:
      category.seoDescription ??
      `${category.tagline} ${category.lead}. Wholesale supply across Bengaluru and India.`,
    keywords: category.keywords,
    imageUrl: defaultOgImageUrl,
  };
}

for (const product of catalog.products) {
  const productPath = productUrl(product.id);
  if (seoMap[productPath]) continue;
  const suffix = ` Wholesale pricing from Bengaluru. Call ${strings.header.phoneDisplay}.`;
  const room = 160 - suffix.length;
  const short =
    product.description.length > room
      ? `${product.description.slice(0, room - 1).trimEnd()}…`
      : product.description;
  seoMap[productPath] = {
    title: `${product.name} | Advaita Hygiene`,
    description: `${short}${suffix}`,
    keywords: productKeywords(product.name),
    imageUrl: defaultOgImageUrl,
  };
}

for (const meta of Object.values(seoMap)) {
  if (meta.keywords) meta.keywords = withCitySpellingVariants(meta.keywords);
}

function buildHeadMetaScript() {
  const json = JSON.stringify(seoMap);
  return `<!-- SEO_ROUTE_META_START -->
    <script>
      window.__ADV_SEO__ = ${json};
      (function () {
        var path = location.pathname.replace(/\\/$/, "") || "/";
        var meta = window.__ADV_SEO__[path];
        if (!meta) return;
        document.title = meta.title;
        function upsert(attr, key, content) {
          var el = document.querySelector("meta[" + attr + '="' + key + '"]');
          if (!el) {
            el = document.createElement("meta");
            el.setAttribute(attr, key);
            document.head.appendChild(el);
          }
          el.setAttribute("content", content);
        }
        function upsertCanonical(href) {
          var el = document.querySelector('link[rel="canonical"]');
          if (!el) {
            el = document.createElement("link");
            el.rel = "canonical";
            document.head.appendChild(el);
          }
          el.href = href;
        }
        upsert("name", "description", meta.description);
        if (meta.keywords) upsert("name", "keywords", meta.keywords);
        var canonical =
          path === "/"
            ? ${JSON.stringify(`${siteUrl}/`)}
            : ${JSON.stringify(siteUrl)} + path;
        upsertCanonical(canonical);
        upsert("property", "og:title", meta.title);
        upsert("property", "og:description", meta.description);
        upsert("property", "og:url", canonical);
        upsert("property", "og:type", "website");
        var image = meta.imageUrl || ${JSON.stringify(defaultOgImageUrl)};
        upsert("property", "og:image", image);
        upsert("name", "twitter:card", "summary_large_image");
        upsert("name", "twitter:title", meta.title);
        upsert("name", "twitter:description", meta.description);
        upsert("name", "twitter:image", image);
      })();
    </script>
    <!-- SEO_ROUTE_META_END -->`;
}

function faqBlock(faqs) {
  if (!faqs?.length) return "";
  const items = faqs
    .map(
      (f) => `        <h3>${escapeHtml(f.question)}</h3>
        <p>${escapeHtml(f.answer)}</p>`,
    )
    .join("\n");
  return `        <h2>Frequently asked questions</h2>
${items}`;
}

function bmwBlock(route) {
  const area = route.areaServed?.length
    ? `<p><strong>Area served:</strong> ${escapeHtml(route.areaServed.join(", "))}.</p>`
    : "";
  return `    <div data-crawlable-bmw-path="${escapeHtml(route.path)}" class="crawlable-legal-page" hidden>
      <main>
        <h1>${escapeHtml(route.h1)}</h1>
        <p>${escapeHtml(route.intro)}</p>
        ${area}
${faqBlock(route.faqs)}
        <h2>Enquire</h2>
        <p>
          Email: <a href="mailto:${escapeHtml(strings.header.mail)}">${escapeHtml(strings.header.mail)}</a> ·
          Phone: <a href="tel:${escapeHtml(strings.header.phone)}">${escapeHtml(strings.header.phoneDisplay)}</a>
        </p>
        <p>
          <a href="${escapeHtml(paths.bioMedicalWasteSolutions)}">Bio Medical Waste Solutions</a> ·
          <a href="${escapeHtml(paths.bioMedicalWasteBin)}">Bio Medical Waste Bin</a> ·
          <a href="${escapeHtml(paths.contact)}">Contact Us</a> ·
          <a href="${escapeHtml(paths.products)}">Products</a>
        </p>
      </main>
    </div>`;
}

function kitchenBlock(page) {
  const related = (page.relatedLinks || [])
    .slice(0, 4)
    .map((l) => `<a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a>`)
    .join(" · ");
  return `    <div data-crawlable-kitchen-path="${escapeHtml(page.path)}" class="crawlable-legal-page" hidden>
      <main>
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.heroIntro)}</p>
        <p>${escapeHtml(page.productsBody)}</p>
${faqBlock(page.faqs?.slice(0, 3))}
        <h2>Enquire</h2>
        <p>
          Email: <a href="mailto:${escapeHtml(strings.header.mail)}">${escapeHtml(strings.header.mail)}</a> ·
          Phone: <a href="tel:${escapeHtml(strings.header.phone)}">${escapeHtml(strings.header.phoneDisplay)}</a>
        </p>
        <p>
          <a href="${escapeHtml(paths.commercialKitchenSolutions)}">Commercial kitchen solutions</a> ·
          <a href="${escapeHtml(paths.contact)}">Contact / enquire</a>${related ? ` · ${related}` : ""}
        </p>
      </main>
    </div>`;
}

function entryBlock(page) {
  const products = page.productIds
    .map((id) => catalog.products.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (p) =>
        `          <li><a href="${escapeHtml(productUrl(p.id))}">${escapeHtml(p.name)}</a> — ${escapeHtml(formatProductPrice(p))}</li>`,
    )
    .join("\n");
  const guide = page.guide
    .map(
      (g) => `        <h3>${escapeHtml(g.title)}</h3>
        <p>${escapeHtml(g.description)}</p>`,
    )
    .join("\n");
  const related = page.relatedLinks
    .map((l) => `<a href="${escapeHtml(l.to)}">${escapeHtml(l.label)}</a>`)
    .join(" · ");
  return `    <div data-crawlable-entry-path="${escapeHtml(page.path)}" class="crawlable-legal-page" hidden>
      <main>
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.intro)}</p>
        <h2>${escapeHtml(page.productsTitle)}</h2>
        <ul>
${products}
        </ul>
        <h2>${escapeHtml(page.guideTitle)}</h2>
${guide}
${faqBlock(page.faqs)}
        <h2>Enquire</h2>
        <p>
          Email: <a href="mailto:${escapeHtml(strings.header.mail)}">${escapeHtml(strings.header.mail)}</a> ·
          Phone: <a href="tel:${escapeHtml(strings.header.phone)}">${escapeHtml(strings.header.phoneDisplay)}</a>
        </p>
        <p>
          ${related} ·
          <a href="${escapeHtml(paths.contact)}">Contact Us</a>
        </p>
      </main>
    </div>`;
}

const entryHtml = `<!-- CRAWLABLE_ENTRY_LANDERS_START -->
${entryHygieneLandingPageList.map(entryBlock).join("\n")}
<!-- CRAWLABLE_ENTRY_LANDERS_END -->`;

const bmwHtml = `<!-- CRAWLABLE_BMW_LANDERS_START -->
${bioMedicalSeoRoutes.map(bmwBlock).join("\n")}
<!-- CRAWLABLE_BMW_LANDERS_END -->`;

const kitchenHtml = `<!-- CRAWLABLE_KITCHEN_LANDERS_START -->
${kitchenLandingPageList.map(kitchenBlock).join("\n")}
<!-- CRAWLABLE_KITCHEN_LANDERS_END -->`;

let html = fs.readFileSync(indexPath, "utf8");

function replaceBetween(source, startMarker, endMarker, replacement) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker);
  if (start < 0 || end < 0) {
    throw new Error(`Markers not found: ${startMarker} / ${endMarker}`);
  }
  return source.slice(0, start) + replacement + source.slice(end + endMarker.length);
}

const orgJsonLdBlock = `<!-- ORG_JSONLD_START -->
    <script type="application/ld+json">
${JSON.stringify(buildOrganizationJsonLd(), null, 2)
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </script>
    <!-- ORG_JSONLD_END -->`;

if (!html.includes("<!-- ORG_JSONLD_START -->")) {
  throw new Error("ORG_JSONLD_START marker missing in index.html");
}
html = replaceBetween(
  html,
  "<!-- ORG_JSONLD_START -->",
  "<!-- ORG_JSONLD_END -->",
  orgJsonLdBlock,
);

// Ensure markers exist; if first run, insert them
if (!html.includes("<!-- SEO_ROUTE_META_START -->")) {
  const anchor = '<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />';
  if (!html.includes(anchor)) throw new Error("sitemap link anchor missing");
  html = html.replace(anchor, `${anchor}\n${buildHeadMetaScript()}`);
} else {
  html = replaceBetween(
    html,
    "<!-- SEO_ROUTE_META_START -->",
    "<!-- SEO_ROUTE_META_END -->",
    buildHeadMetaScript(),
  );
}

if (!html.includes("<!-- CRAWLABLE_BMW_LANDERS_START -->")) {
  const afterBmwHub =
    '    <div id="crawlable-commercial-kitchen-solutions-page" class="crawlable-legal-page" hidden>';
  if (!html.includes(afterBmwHub)) throw new Error("kitchen hub anchor missing");
  html = html.replace(afterBmwHub, `${bmwHtml}\n${afterBmwHub}`);
} else {
  html = replaceBetween(
    html,
    "<!-- CRAWLABLE_BMW_LANDERS_START -->",
    "<!-- CRAWLABLE_BMW_LANDERS_END -->",
    bmwHtml,
  );
}

if (!html.includes("<!-- CRAWLABLE_KITCHEN_LANDERS_START -->")) {
  // Replace existing thin kitchen lander divs through last kitchen lander before noscript
  const firstKitchen =
    '    <div data-crawlable-kitchen-path="/commercial-kitchen-equipment-supplier-bengaluru.html"';
  const noscript = "    <noscript>";
  const start = html.indexOf(firstKitchen);
  const end = html.indexOf(noscript);
  if (start < 0 || end < 0) throw new Error("kitchen lander / noscript anchors missing");
  html = html.slice(0, start) + `${kitchenHtml}\n` + html.slice(end);
} else {
  html = replaceBetween(
    html,
    "<!-- CRAWLABLE_KITCHEN_LANDERS_START -->",
    "<!-- CRAWLABLE_KITCHEN_LANDERS_END -->",
    kitchenHtml,
  );
}

if (!html.includes("<!-- CRAWLABLE_ENTRY_LANDERS_START -->")) {
  const kitchenEnd = "<!-- CRAWLABLE_KITCHEN_LANDERS_END -->";
  html = html.replace(kitchenEnd, `${kitchenEnd}\n${entryHtml}`);
} else {
  html = replaceBetween(
    html,
    "<!-- CRAWLABLE_ENTRY_LANDERS_START -->",
    "<!-- CRAWLABLE_ENTRY_LANDERS_END -->",
    entryHtml,
  );
}
if (!html.includes('querySelectorAll("[data-crawlable-entry-path]")')) {
  throw new Error("entry lander reveal script missing in index.html");
}

// Body reveal: ensure BMW landers are shown for matching paths
if (!html.includes('data-crawlable-bmw-path="/')) {
  throw new Error("BMW crawl blocks missing after inject");
}
if (!html.includes("var bmwLanders =")) {
  if (!html.includes('querySelectorAll("[data-crawlable-kitchen-path]")')) {
    throw new Error("kitchen lander reveal script missing");
  }
  html = html.replace(
    'var kitchenLanders = document.querySelectorAll("[data-crawlable-kitchen-path]");',
    `var kitchenLanders = document.querySelectorAll("[data-crawlable-kitchen-path]");
        var bmwLanders = document.querySelectorAll("[data-crawlable-bmw-path]");`,
  );
  html = html.replace(
    `kitchenLanders.forEach(function (el) {
          if (el.getAttribute("data-crawlable-kitchen-path") === path) el.hidden = false;
        });
      })();`,
    `kitchenLanders.forEach(function (el) {
          if (el.getAttribute("data-crawlable-kitchen-path") === path) el.hidden = false;
        });
        bmwLanders.forEach(function (el) {
          if (el.getAttribute("data-crawlable-bmw-path") === path) el.hidden = false;
        });
      })();`,
  );
}

// Expand noscript hub links for a few BMW landers
const noscriptBmwLinks = bioMedicalSeoRoutes
  .slice(0, 6)
  .map((r) => `          <li><a href="${escapeHtml(r.path)}">${escapeHtml(r.h1)}</a></li>`)
  .join("\n");
if (!html.includes("<!-- NOSCRIPT_BMW_LINKS_START -->")) {
  html = html.replace(
    `          <li><a href="/bio-medical-waste-solutions.html">Bio Medical Waste Solutions</a></li>
        </ul>`,
    `          <li><a href="/bio-medical-waste-solutions.html">Bio Medical Waste Solutions</a></li>
<!-- NOSCRIPT_BMW_LINKS_START -->
${noscriptBmwLinks}
<!-- NOSCRIPT_BMW_LINKS_END -->
        </ul>`,
  );
} else {
  html = replaceBetween(
    html,
    "<!-- NOSCRIPT_BMW_LINKS_START -->",
    "<!-- NOSCRIPT_BMW_LINKS_END -->",
    `<!-- NOSCRIPT_BMW_LINKS_START -->\n${noscriptBmwLinks}\n<!-- NOSCRIPT_BMW_LINKS_END -->`,
  );
}

// Add any catalogue category or product URL missing from the sitemap.
const sitemapPath = path.join(__dirname, "..", "public", "sitemap.xml");
let sitemap = fs.readFileSync(sitemapPath, "utf8");
const sitemapLocs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
const today = new Date().toISOString().slice(0, 10);
const sitemapAdditions = [];

function addSitemapUrl(routePath, priority) {
  const loc = `${siteUrl}${routePath}`;
  if (sitemapLocs.has(loc)) return;
  sitemapLocs.add(loc);
  sitemapAdditions.push(
    `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`,
  );
}

for (const category of catalog.categories) {
  addSitemapUrl(categoryUrl(category.id), "0.8");
}
for (const product of catalog.products) {
  addSitemapUrl(productUrl(product.id), "0.7");
}
if (sitemapAdditions.length) {
  sitemap = sitemap.replace("</urlset>", `${sitemapAdditions.join("\n")}\n</urlset>`);
  fs.writeFileSync(sitemapPath, sitemap);
}

fs.writeFileSync(indexPath, html);
console.log(`sitemap: ${sitemapAdditions.length} catalogue URLs added`);
console.log(
  `crawlable landers updated: ${bioMedicalSeoRoutes.length} BMW, ${kitchenLandingPageList.length} kitchen, ${entryHygieneLandingPageList.length} entry hygiene, ${Object.keys(seoMap).length} head meta routes`,
);
