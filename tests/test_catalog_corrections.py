"""Catalog regressions: document routes and the rendered bilingual Clair page.

The browser check requires Node, Playwright, and Chromium. Set NODE_PATH when
Playwright is installed outside this checkout, and CHROME_PATH for local Chrome.
"""
from html.parser import HTMLParser
import os
from pathlib import Path
import shutil
import subprocess
import unittest
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class DownloadLinks(HTMLParser):
    def __init__(self, markup):
        super().__init__()
        self.paths = []
        self.feed(markup)

    def handle_starttag(self, tag, attrs):
        href = dict(attrs).get('href', '')
        if tag == 'a' and href.startswith('/assets/documents/'):
            self.paths.append(unquote(urlsplit(href).path).lstrip('/'))


class CatalogDownloadTests(unittest.TestCase):
    def test_technical_downloads_resolve_to_tracked_product_assets(self):
        tracked = set(subprocess.check_output(
            ['git', 'ls-files', '-z', 'assets/documents'], cwd=ROOT,
        ).decode().split('\0'))
        for product in ('aim', 'aura-mini', 'clair', 'evoke', 'nexus'):
            links = DownloadLinks((ROOT / f'product-{product}.html').read_text()).paths
            self.assertTrue(links, product)
            for path in links:
                with self.subTest(product=product, path=path):
                    self.assertTrue(path in tracked, f'Missing or incorrectly cased download: {path}')
                    self.assertEqual(Path(path).parts[2], product,
                                     'Download belongs to another product')


class ClairTranslationTests(unittest.TestCase):
    def test_language_toggle_renders_source_backed_dimensions_and_cri(self):
        if not shutil.which('node'):
            self.skipTest('Node is required for the browser integration test')
        available = subprocess.run(['node', '-e', "require.resolve('playwright')"],
                                   capture_output=True)
        if available.returncode:
            self.skipTest('Install Playwright or set NODE_PATH to run browser integration')
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({headless: true,
    ...(process.env.CHROME_PATH ? {executablePath: process.env.CHROME_PATH} : {})});
  try {
    const page = await browser.newPage();
    const markup = fs.readFileSync('product-clair.html', 'utf8')
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')
      .replace('</body>', '<script src="/swiper.js"></script><script src="/clair.js"></script></body>');
    const swiper = execFileSync('git', ['show', 'HEAD:assets/vendor/swiper/swiper-bundle.min.js']);
    await page.route('**/*', route => {
      const path = new URL(route.request().url()).pathname;
      const content = {
        '/': ['text/html', markup],
        '/clair.js': ['text/javascript', fs.readFileSync('assets/js/clair.js')],
        '/swiper.js': ['text/javascript', swiper],
        '/footer.html': ['text/html', fs.readFileSync('footer.html')],
      }[path];
      return content ? route.fulfill({contentType: content[0], body: content[1]}) : route.abort();
    });
    await page.goto('http://catalog.test/');
    const text = key => page.locator(`[data-key="${key}"]`).first().textContent();
    assert.equal(await text('criValue'), '80');
    assert.match(await text('model3W'), /144\s*mm/);
    await page.locator('#lang-fr').dispatchEvent('click');
    assert.equal(await page.locator('html').getAttribute('lang'), 'fr');
    assert.equal(await text('criValue'), '80');
    assert.match(await text('model3W'), /144\s*mm/);
    for (const [key, mm] of [['model1D',100],['model2D',104],['model3D',139],['model4D',109]]) {
      assert.equal(await text(key), `Profondeur : ${mm} mm`);
    }
    assert.equal(await page.locator('#downloads-fr').evaluate(el => el.style.display), 'block');
    await page.locator('#lang-en').dispatchEvent('click');
    assert.match(await text('model1D'), /^Depth:/);
    assert.equal(await text('criValue'), '80');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
"""
        result = subprocess.run(['node', '-e', script], cwd=ROOT,
                                capture_output=True, text=True, env=os.environ)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == '__main__':
    unittest.main()
