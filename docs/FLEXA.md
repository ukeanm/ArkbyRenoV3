# Flexa product sources

Specifications and feature copy come from the user-supplied eight-page Flexa PDF. Its bytes are preserved in `assets/documents/flexa/english/flexa-spec-sheet.pdf`.

## Specification references

- Page 1: description, features, voltage, CCT, CRI, efficacy, dimming limits, operating temperature, life, general warranty and certification icons. CCT shorthand is expanded to full Kelvin values.
- Page 2: three exact engine order/model codes, wattage selections, maximum 6-inch-reflector lumen values and test conditions, ENERGY STAR IDs, and the R36243 4-inch-reflector warranty exception.
- Pages 3–5: Round, Square and Wallwash reflector families, nominal sizes and finishes. The three cards use the 4-inch haze/white-flange representative products.
- Pages 6–8: ceiling cut-outs, with a link to the source diagrams and compatibility tables rather than an inferred universal fit claim.

The English source PDF is labeled EN in both interface languages. No installation guide, IES file, IP rating, wet-location claim, price or unverified certification was invented.

## Interim Reno Lighting imagery

Original PNG images are stored under `assets/img/flexa/`; generated responsive WebP files preserve the original fallback. Source images are temporary as requested.

- R36241: [flexa-r36241](https://www.ca.renolighting.com/web/image/product.product/2833/image_1920/%5BR36241%5D%20RENO-ACDL18-MW-DV-MCCT-ADJ?unique=6c1f179)
- R36242: [flexa-r36242](https://www.ca.renolighting.com/web/image/product.product/2834/image_1920/%5BR36242%5D%20RENO-ACDL36-MW-DV-MCCT-ADJ?unique=f0e5d85)
- R36243: [flexa-r36243](https://www.ca.renolighting.com/web/image/product.product/2835/image_1920/%5BR36243%5D%20RENO-ACDL56-MW-DV-MCCT-ADJ?unique=85530d4)
- R39240: [flexa-round-r39240](https://www.ca.renolighting.com/web/image/product.product/2836/image_1920/%5BR39240%5D%20RENO-ACDL-HZWF-RD4?unique=2af898e)
- R39248: [flexa-square-r39248](https://www.ca.renolighting.com/web/image/product.product/2844/image_1920/%5BR39248%5D%20RENO-ACDL-HZWF-SQ4?unique=26ac01d)
- R39254: [flexa-wallwash-r39254](https://www.ca.renolighting.com/web/image/product.product/2850/image_1920/%5BR39254%5D%20RENO-ACDL-HZWF-WRD4?unique=3f51b5a)

## Integration and validation

Flexa is discoverable from the collection under Indoor and Recessed. A duplicated collection filter listener was removed because it overwrote active search results when a category button was clicked. The existing combined search/filter handler remains.

The page uses the existing Bootstrap 5/static HTML architecture and a dedicated small translation/gallery script. English content and Product JSON-LD are present in initial HTML. French language preference persists. The accessory section follows HaloTube’s black background and grey rounded cards.

Tests cover source-backed values, conditional dimming/warranty limits, representative accessory identities, cut-out differences, original PDF SHA-256, collection discovery, schema and search/filter combinations. Desktop, tablet and mobile checks exercise the gallery, bilingual text, persistent language, downloads and overflow.
