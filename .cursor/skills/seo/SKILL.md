---
name: seo
description: Audit existing Advaita Hygiene SEO pages and keywords, find issues, and recommend changes that help target pages rank higher. Use when the user types /seo, asks to review SEO pages or keywords, check ranking issues, or improve listings on Google for advaitahygiene.com.
disable-model-invocation: true
---

# Advaita Hygiene SEO

The user already has SEO pages and keywords. Check those pages and keywords for issues or better changes, then explain how to get the target pages onto top listings.

Default mode is **audit + ranking plan**. Change code only when the user asks to apply fixes.

Site: `https://advaitahygiene.com`. Business: wholesale hygiene, BMW, kitchen, and entry-hygiene supply from Bengaluru.

## Scope

If the user names a URL, product, or keyword, audit that cluster first. Otherwise audit the full published set.

Read live data. Do not invent ranking positions, search volume, or Search Console numbers.

## Inventory

Collect every public URL and its target keywords from:

| Source | What it owns |
| --- | --- |
| `src/routes/paths.ts` | Canonical paths. Ranking URL `/bio-medical-waste-solutions.html` must never change. |
| `src/seo/pageSeo.ts` | Title, description, keywords, canonical path |
| `src/seo/siteMeta.ts` | Site defaults, org JSON-LD, city keyword variants |
| `src/comms/seoRoutesData.ts` | BMW landers, including manufacturer/trader/supplier × city variants |
| `src/comms/kitchenLandingPages.ts` | Kitchen landers and `primaryKeyword` |
| `src/comms/entryHygieneLandingPages.ts` | PVC / air curtain / fly killer landers |
| `src/comms/outdoorLandingContent.ts` | Outdoor lander |
| `src/comms/catalog.json` | Category `seoTitle` / `seoDescription` / `keywords`; product copy |
| `src/comms/categoryFaqs.ts` | Category and entry-hygiene FAQs |
| `docs/seo-keywords-pvc-air-curtain.md` | Planned PVC / air / fly keyword map |
| `docs/gsc-indexing-tracker.md` | Indexing status and duplicate-merge follow-up |
| `public/sitemap.xml`, `public/robots.txt`, `public/_redirects` | Crawl and canonical redirects |
| `index.html` + `scripts/generate-crawlable-landers.mjs` | Pre-React crawlable HTML |

For each in-scope page record: path, primary keyword, title, H1, description, keywords, canonical, sitemap presence, JSON-LD type, crawlable block, internal links.

Full file map and ranking checklist: [reference.md](reference.md).

## Audit checks

Run these against the inventory. Cite file + field for every finding.

1. **One primary intent per URL.** Flag pages that chase the same query (category vs dedicated lander vs product page; Bangalore vs Bengaluru vs trader/supplier/manufacturer clones).
2. **Keyword fit.** Primary keyword should appear in title, H1, intro, and a natural FAQ. Title target ≤70 chars. Description target ≤160 chars. Entry-hygiene titles/descriptions are hard-validated; kitchen/BMW titles can still overflow.
3. **Unique copy.** BMW role/city landers in `makeBmwRoleCityRoute` share catalogue UI and templated intros. Treat near-duplicates as a ranking risk.
4. **Technical SEO.** Canonical, robots, sitemap `loc`, 301s in `public/_redirects`, crawlable HTML in `index.html`, JSON-LD matching visible content. SPA pages need the generated crawlable block; React-only text is weak for first crawl.
5. **Schema.** Organization / LocalBusiness / Product / FAQPage / BreadcrumbList. Product JSON-LD is emitted only when the product has a price and a catalogue image. Social `sameAs` stays aligned with `.cursor/rules/social-seo.mdc`.
6. **Internal links.** Money pages should receive links from home, category, related landers, and footer/nav. Do not send equity only to thin duplicates.
7. **Index status.** Use `docs/gsc-indexing-tracker.md`. If many Bangalore/Bengaluru or supplier/trader URLs stay unindexed, recommend merge/canonical rather than more clones.
8. **Live page.** Fetch the production URL when possible. Confirm title, H1, and that the crawlable copy matches the React page.

Also run `npm run validate-content`.

## Ranking plan

Google does not guarantee a #1 listing. Give the shortest path that can move the named pages up:

1. Pick the **one URL** that should rank for each target keyword. Other URLs support it or get merged.
2. Fix blockers first: not indexed, wrong canonical, duplicate intent, missing crawlable HTML, thin/duplicate copy.
3. Strengthen the chosen page: clearer title/H1, buyer-specific intro, specs/prices already on the site, FAQs that match real searches, internal links from related pages.
4. Keep Bangalore and Bengaluru as spelling variants of one market. Prefer one canonical page per intent; use keywords/copy for the other spelling.
5. After content ships: sitemap, crawlable regenerate, then Search Console inspect + request indexing (quota rules in the tracker).
6. Off-page only if asked: Google Business Profile, consistent NAP, real citations. Do not invent reviews or backlinks.

Do not recommend keyword stuffing, doorway pages, or new near-duplicate landers.

## Implement (only if asked)

1. Edit the content module that owns the page. Keep `pageSeo.ts`, crawlable generator, and sitemap in sync.
2. Never rename `/bio-medical-waste-solutions.html`.
3. Keep titles/descriptions inside the project limits.
4. Run `npm run validate-content` then `npm run generate-crawlable`.
5. If catalogue OG images changed, they are injected at `npm run build`.
6. Verify the affected routes in the browser after UI or copy changes.

## Report

Use this structure:

```markdown
# SEO audit — [scope]

## Pages and keywords checked
| URL | Primary keyword | Title | Status |
| --- | --- | --- | --- |

## Issues
- 🔴 Critical: [issue] — [file/field] — [why it hurts ranking]
- 🟡 Improve: ...
- 🟢 Keep: ...

## Keyword map
| Keyword | Intended URL | Competing URLs | Action |
| --- | --- | --- | --- |

## How to rank these pages higher
1. [Highest-impact change]
2. ...

## Next actions
- Code/content changes (wait for approval unless already asked)
- Search Console checks
```

Keep the report specific to this site. Quote the current title/H1/keyword when recommending a rewrite.
