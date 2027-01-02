/**
 * Rewrites the SPA shell so the first HTML response for a route has that
 * route's title, canonical, and crawlable body — not the homepage.
 */
const SITE_URL = "https://advaitahygiene.com";

const CRAWLABLE_IDS = {
  "/privacy-policy": "crawlable-privacy-page",
  "/terms-and-conditions": "crawlable-terms-page",
  "/about": "crawlable-about-page",
  "/products": "crawlable-products-page",
  "/catalogue": "crawlable-catalogue-page",
  "/bio-medical-waste-bin.html": "crawlable-bio-medical-waste-bin-page",
  "/bio-medical-waste-solutions.html": "crawlable-bio-medical-waste-solutions-page",
  "/commercial-kitchen-solutions.html": "crawlable-commercial-kitchen-solutions-page",
};

export function normalizeRoutePath(rawPath) {
  if (!rawPath) return "/";
  const pathname = String(rawPath).split("?")[0].split("#")[0];
  if (pathname === "/index.html") return "/";
  return pathname.replace(/\/$/, "") || "/";
}

export function canonicalFor(routePath) {
  return routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readSeoMap(html) {
  const match = html.match(/window\.__ADV_SEO__ = (\{.*?\});\n/);
  if (!match) return null;
  return JSON.parse(match[1]);
}

function replaceTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
}

function replaceNamedMeta(html, attr, key, content) {
  const escaped = escapeHtml(content);
  const multiline = new RegExp(
    `<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*/>`,
  );
  if (multiline.test(html)) {
    return html.replace(
      multiline,
      `<meta\n      ${attr}="${key}"\n      content="${escaped}"\n    />`,
    );
  }
  const inline = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/>`);
  if (inline.test(html)) {
    return html.replace(inline, `<meta ${attr}="${key}" content="${escaped}" />`);
  }
  return html;
}

function replaceCanonical(html, href) {
  return html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(href)}" />`,
  );
}

function removeHomeSummary(html) {
  return html.replace(
    /\s*<div id="crawlable-home-summary"[\s\S]*?<\/div>\s*(?=<div id="crawlable-privacy-page")/,
    "\n    ",
  );
}

function unhideById(html, id) {
  const hidden = `id="${id}" class="crawlable-legal-page" hidden`;
  if (!html.includes(hidden)) return { html, revealed: false };
  return {
    html: html.replace(hidden, `id="${id}" class="crawlable-legal-page"`),
    revealed: true,
  };
}

function unhideByAttr(html, attr, routePath) {
  const hidden = `${attr}="${routePath}" class="crawlable-legal-page" hidden`;
  if (!html.includes(hidden)) return { html, revealed: false };
  return {
    html: html.replace(hidden, `${attr}="${routePath}" class="crawlable-legal-page"`),
    revealed: true,
  };
}

function stripHiddenCrawlablePages(html) {
  return html.replace(
    /\s*<div[^>]*class="crawlable-legal-page"[^>]*\shidden[^>]*>[\s\S]*?<\/div>/g,
    "",
  );
}

function revealCrawlableBody(html, routePath, meta) {
  let next = removeHomeSummary(html);
  let revealed = false;

  const id = CRAWLABLE_IDS[routePath];
  if (id) {
    const result = unhideById(next, id);
    next = result.html;
    revealed = result.revealed;
  }

  for (const attr of [
    "data-crawlable-kitchen-path",
    "data-crawlable-bmw-path",
    "data-crawlable-entry-path",
  ]) {
    const result = unhideByAttr(next, attr, routePath);
    next = result.html;
    revealed = revealed || result.revealed;
  }

  if (!revealed) {
    const fallback = `    <div data-crawlable-fallback-path="${escapeHtml(routePath)}" class="crawlable-legal-page">
      <main>
        <h1>${escapeHtml(meta.title.replace(/\s+\|\s+Advaita Hygiene.*$/, ""))}</h1>
        <p>${escapeHtml(meta.description)}</p>
        <p><a href="${escapeHtml(routePath)}">${escapeHtml(meta.title)}</a> · <a href="/contact">Contact Us</a></p>
      </main>
    </div>
`;
    next = next.replace("    <noscript>", `${fallback}    <noscript>`);
  }

  return stripHiddenCrawlablePages(next);
}

export function applyRouteHtml(html, rawPath) {
  const routePath = normalizeRoutePath(rawPath);
  if (routePath === "/") return html;

  const seoMap = readSeoMap(html);
  const meta = seoMap?.[routePath];
  if (!meta) return html;

  const canonical = canonicalFor(routePath);
  let next = html;
  next = replaceTitle(next, meta.title);
  next = replaceNamedMeta(next, "name", "description", meta.description);
  if (meta.keywords) {
    next = replaceNamedMeta(next, "name", "keywords", meta.keywords);
  }
  next = replaceCanonical(next, canonical);
  next = replaceNamedMeta(next, "property", "og:url", canonical);
  next = replaceNamedMeta(next, "property", "og:title", meta.title);
  next = replaceNamedMeta(next, "property", "og:description", meta.description);
  if (meta.imageUrl) {
    next = replaceNamedMeta(next, "property", "og:image", meta.imageUrl);
    next = replaceNamedMeta(next, "name", "twitter:image", meta.imageUrl);
  }
  next = replaceNamedMeta(next, "name", "twitter:title", meta.title);
  next = replaceNamedMeta(next, "name", "twitter:description", meta.description);
  next = revealCrawlableBody(next, routePath, meta);
  return next;
}

export function distFileForRoute(routePath) {
  if (routePath === "/") return "index.html";
  if (routePath.endsWith(".html")) return routePath.slice(1);
  return `${routePath.slice(1)}/index.html`;
}
