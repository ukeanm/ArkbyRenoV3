# Aurel source and maintenance notes

Technical source: `aurel-spec-sheet.pdf` (3 pages). Brochure/image source: `aurel series _en_final (1).pdf` (13 pages). The user confirmed the spelling Aurel. Overview values retain the rounded headline maxima; the downloadable spec sheet retains exact finish/CCT values on page 2. Nightlight values: nickel 76.3 lm, black 65.7 lm.

## Existing site conventions

- Page: `product-aurel.html`
- Product translations and behavior: `assets/js/aurel.js`; `data-key` with `en` / `fr` values, persisted as `preferredLanguage`.
- Images: `assets/img/aurel/product/` and `application/` plus `sizes/`.
- Documents: `english/` and `french/`.
- Collection: `collection.html` and `assets/js/collection.js`.
- Resources: `window.RENO_RESOURCES` in `assets/js/resources.js`.

French web copy is translated from the English source. English and French spec/sell sheets, the English installation guide, and the supplied IES ZIP are linked in the existing Downloads area. No video or 3D model was supplied.

The overview, specifications and downloads use the existing template. Oscar is included below them in the standard Related Products section, copied from the existing Stiletto page as requested. The layout matches the existing Fusion overview/specifications template: three specification columns plus downloads, existing typography, finish swatches and certification icons. Model order references and detailed nightlight photometry remain in the spec sheet. The application-photo section uses HaloTube’s existing markup and slider behavior, with six supplied Aurel photos, directly above Related Products.

## Document links

| Type | English | French |
| --- | --- | --- |
| Spec sheet | `english/aurel-spec-sheet.pdf` | `french/aurel-spec-sheet-fr.pdf` |
| Sell sheet | `english/aurel-sell-sheet.pdf` | `french/aurel-sell-sheet-fr.pdf` |
| Installation guide | `english/aurel-installation-guide.pdf` | Same English file, labelled accordingly |
| IES files | `english/aurel-ies.zip` | Same language-independent ZIP |

The supplied IES archive contains Brushed Nickel (BN) photometric files for five CCTs. The original archive is preserved unchanged. The resource catalog uses the existing specSheets, sellSheets, and installGuides arrays; IES is linked on the product page without adding a resource section.
