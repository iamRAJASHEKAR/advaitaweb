# Advaita Hygiene SEO reference

Read this when auditing or changing SEO. Keep `SKILL.md` as the workflow.

## Architecture

This is a React SPA on Netlify. `public/_redirects` sends unknown paths to `index.html`. Google’s first fetch therefore depends on path-aware head tags and crawlable body HTML generated into `index.html`.

`src/App.tsx` applies `getRouteSeo()` through `usePageSeo()`. JSON-LD is added by route-specific hooks after React mounts.

Build pipeline:

```bash
npm run validate-content
npm run generate-crawlable
npm run build
```

`prebuild` already runs validate + crawlable generation. `scripts/generate-crawlable-landers.mjs` also appends missing catalogue URLs to `public/sitemap.xml`. `scripts/inject-catalog-og-images.mjs` fills product/category share images after the Vite build.

## URL policy

- Canonical product URL: `productUrl(id)` → `/product/:id`, except dedicated `/bio-medical-waste-bin.html`.
- Canonical category URL: `categoryUrl(id)` → `/category/:id`, except dedicated BMW and kitchen solution `.html` pages.
- `?product=` on a category page is UI state, not an index target.
- Existing ranking page: `/bio-medical-waste-solutions.html` (`BIO_MEDICAL_RANKING_PATH`). Do not rename.

Dedicated landers:

- Entry hygiene: `/pvc-strip-curtain.html`, `/air-curtain.html`, `/fly-killer.html`
- Outdoor: `/outdoor-waste-segregation-bins.html`
- Kitchen hub: `/commercial-kitchen-solutions.html` plus the kitchen lander list in `paths.ts`
- BMW core landers plus generated role/city slugs from `seoRoutesData.ts`

## Keyword sources

- Category keywords: `catalog.json` → `categories[].keywords`
- Product keywords: `productKeywords()` in `siteMeta.ts` (`name`, `name Bangalore`, `name supplier Bengaluru`)
- Kitchen / BMW / outdoor / entry: each lander’s `keywords` and usually `primaryKeyword`
- City misspelling: `withCitySpellingVariants()` adds `Banglore` at render/generate time. Do not hand-copy that misspelling into every source string unless the page needs it in visible copy.
- PVC / air / fly planned terms: `docs/seo-keywords-pvc-air-curtain.md`

`/category/pvc-curtains` currently targets a wide cluster (PVC, air curtains, fly killers, shoe covers). Dedicated landers should own the tighter commercial queries; the category page should stay the hub.

## Known ranking risks to verify

- BMW `makeBmwRoleCityRoute` pages: same catalogue, templated title/H1/intro/FAQ, split across manufacturer/trader/supplier and Bangalore/Bengaluru. `docs/gsc-indexing-tracker.md` already notes a merge if those URLs stay unindexed.
- Hub vs lander overlap: kitchen hub vs kitchen landers; outdoor category vs outdoor lander; PVC category vs three entry landers vs `/product/...` pages.
- Kitchen lander titles can exceed 70 characters; only entry-hygiene pages are length-checked in `validate-content.ts`.
- Category schema title/description max lengths apply in `catalogSchema.ts` (`seoTitle` 70, `seoDescription` 160).
- Product JSON-LD is skipped without both price and catalogue image (`hasCatalogueImage`).
- Crawlable HTML must stay aligned with the React lander after copy edits. Regenerate; do not hand-edit generated blocks unless repairing a generator bug.

## On-page ranking checklist

For the URL chosen to rank:

- Title starts with the primary keyword and stays readable under ~70 characters
- One H1 that matches the same intent
- Intro states product + city + buyer type in the first sentences
- Visible specs, sizes, and prices already used on the site (no invented claims)
- FAQ answers in 2–3 sentences; reuse on-page FAQs in FAQPage JSON-LD
- Unique body copy versus sibling landers
- Internal links from hub, related products, and sibling pages using descriptive anchors
- Canonical equals the sitemap URL
- Indexable (`noindex` only on 404 / coming soon)

## Local / B2B signals already on the site

- NAP, geo, hours, GST, sameAs: `buildOrganizationJsonLd()` in `siteMeta.ts`, mirrored in `index.html`
- Service area language: Bengaluru, Bangalore, Karnataka, India
- Contact and About pages support trust; they are not a substitute for unique product landers

## Search Console

Tracker: `docs/gsc-indexing-tracker.md`.

Request indexing: URL Inspection → Test live URL → Request indexing. One request per URL. Stop for the day on quota errors.

Follow-up dates in the tracker are historical notes. Re-check live GSC instead of assuming those dates still apply.
