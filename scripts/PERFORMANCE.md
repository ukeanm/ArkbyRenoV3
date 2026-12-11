# Performance assets

After editing `assets/css/main.css`, run `npm ci` and `npm run build:styles`.
The committed `main.min.css` is delivered to browsers; the complete CSS cascade is retained.

After adding Bootstrap icon names to root HTML or `assets/js`, install
`scripts/requirements-assets.txt` in an isolated Python environment and run
`python scripts/build-icons.py`. It retains all referenced glyphs and the vendor license.
`npm test` checks that deployed CSS is current and all referenced icon rules exist.

`node scripts/build-evoke-backgrounds.mjs` regenerates the quality-90 mobile WebP
backgrounds and prints their content-hashed URLs. Update the image-set declarations
in `product-evoke.html` if the source photos change. Originals remain fallbacks.
The Nexus poster is a 1280px WebP frame captured at one second from the EN video.

For the browser checks, run a preview of the packaged site and set `BASE_URL`,
`NODE_PATH` to a Playwright installation if needed, and `CHROME_PATH` to Chrome.
Run `node tests/browser-performance.cjs` separately from the fast unit suite.
These checks exercise scrolling, media visibility, language switching and all three
Evoke lighting controls at mobile and desktop sizes.

SiteGround NGINX Direct Delivery serves existing `.html` files without Apache's
HTML cache headers. Its hosting control must be adjusted before `.htaccess` can
consistently govern those URLs. Keep asset caching long-lived and revalidate HTML;
verify real response headers after changing the hosting setting and purging the CDN.
