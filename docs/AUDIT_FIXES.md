# Website audit fixes — December 9, 2026

The website remains static HTML, Bootstrap 5 and JavaScript, served by SiteGround with PHP handling for HTML. Node dependencies are development tools only. Deployments continue to use the existing Python packager and SiteGround workflow.

## Included

- Stable content hashes for stylesheet URLs, matching existing JavaScript/document versioning.
- Homepage guards for absent editor/scroller integrations; removed the blocking homepage loader and requests for its nonexistent shared preload image. Homepage external scripts retain their order and use `defer`.
- Default English content, descriptive metadata, canonical URLs and Product JSON-LD in all 42 product pages. These reuse existing page facts without inventing prices, ratings, GTINs or specifications. Product rich-result eligibility may need additional real commercial data.
- Responsive WebP variants with original-format fallbacks, explicit image dimensions, priority for the first product/home hero, and lazy loading below the fold. Images whose IDs/data keys are used by controls retain their original source behavior. Only content-hashed WebP files get immutable caching.
- Guards for absent CCT controls on Aerolux, Evoke and Stratos; unused Google Maps requests removed from pages without a map; mobile menu expanded state kept in sync.
- Larger technical-download tap targets, corrected product heading levels, image descriptions, and the missing dark-logo source fallback.
- Six corrected document destinations and removal of three unavailable download buttons. Clair's French-folder installation guide is labeled as English instructions with French warnings. Aim's available IES download is identified as 1×4 only.
- Clair: source-backed certification text, CRI 80, French depth labels, round-cover width, and spelling corrections. Aim: unambiguous 1×4 length and UGR description corrected from the inspected sheet.

## Deliberately unchanged / unavailable

No PDF, IES data, or technical ZIP contents were modified. Aim's contradictory wattages and ambiguous body/driver-height labels, and Clair's inconsistent weight pair, need corrected official source documents. They were not guessed. Missing Aura Mini French guide/IES, Clair sell sheet, and Aim 2×2/2×4 photometry cannot be fabricated. Remaining archive SKU applicability requires manufacturer verification.

## Maintain generated assets and content

```sh
npm ci
npm run optimize:images
npm run render:images
npm run render:content
npm test
node scripts/render-static-content.mjs --check --report /tmp/static-content-report.json
```

`assets/data/responsive-images.json` records source/output hashes, dimensions and byte sizes. The optimizer preserves originals, does not upscale, and skips WebP where the largest required candidate would not beat the source. Its generated output is checked in so production does not need Node or image-processing libraries.

The static-content renderer fills empty translation targets only, preserving populated editorial HTML. When changing existing product translation text, update the corresponding initial English HTML too, then rerun the metadata renderer. Source-less copied template slots are reported but are never filled with invented product values. `--strict` treats those warnings as errors.

The browser regression test can use an installed Playwright/Chromium via `NODE_PATH` and `CHROME_PATH`. Otherwise it explicitly skips; the remaining unit and complete media-integrity tests still run. Before publishing, exercise real page navigation and language switching at phone and desktop widths, review image quality, and inspect the normal SiteGround deployment result.
