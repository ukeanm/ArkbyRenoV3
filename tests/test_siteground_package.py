import hashlib
import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch


spec = importlib.util.spec_from_file_location('siteground_package', Path(__file__).parents[1] / 'scripts/package-siteground.py')
packager = importlib.util.module_from_spec(spec)
spec.loader.exec_module(packager)


class BrowserCacheTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.source = Path(self.temp.name).resolve()
        self.script = self.source / 'assets/js/main.js'
        self.script.parent.mkdir(parents=True)
        self.script.write_bytes(b'console.log("updated");')
        self.pdf = self.source / 'assets/documents/French sheet.pdf'
        self.pdf.parent.mkdir(parents=True)
        self.pdf.write_bytes(b'%PDF-1.7\noriginal bytes')

    def render(self, text):
        return packager.version_asset_links(text, self.source, {})

    def test_replaces_literal_php_version_without_changing_markup(self):
        text = '<script src="/assets/js/main.js?v=<?php echo time(); ?>"></script>'
        digest = hashlib.sha256(self.script.read_bytes()).hexdigest()[:16]
        self.assertEqual(self.render(text), f'<script src="/assets/js/main.js?v={digest}"></script>')

    def test_new_content_gets_new_url_and_unchanged_content_is_stable(self):
        text = '<script src="assets/js/main.js?v=12345"></script>'
        first = self.render(text)
        self.assertEqual(first, self.render(text))
        self.assertEqual(first, self.render(first))
        self.script.write_bytes(b'console.log("next version");')
        self.assertNotEqual(first, self.render(text))

    def test_document_link_preserves_download_attribute_query_and_fragment(self):
        text = '<a class="btn" href="/assets/documents/French%20sheet.pdf?lang=fr&amp;v=old#page=2" download>Fiche</a>'
        digest = hashlib.sha256(self.pdf.read_bytes()).hexdigest()[:16]
        self.assertEqual(self.render(text), text.replace('v=old', 'v='+digest))

    def test_zip_downloads_are_versioned(self):
        archive = self.source / 'assets/documents/aura.zip'
        archive.write_bytes(b'PK\x03\x04original bundle')
        digest = hashlib.sha256(archive.read_bytes()).hexdigest()[:16]
        self.assertEqual(self.render("<a href='assets/documents/aura.zip'>ZIP</a>"), f"<a href='assets/documents/aura.zip?v={digest}'>ZIP</a>")

    def test_stylesheet_cache_url_is_stable_until_its_content_changes(self):
        stylesheet = self.source / 'assets/css/main.css'
        stylesheet.parent.mkdir(parents=True)
        stylesheet.write_bytes(b'body { color: black; }')
        markup = '<link href="/assets/css/main.css?v=<?php echo time(); ?>" rel="stylesheet">'
        digest = hashlib.sha256(stylesheet.read_bytes()).hexdigest()[:16]
        first = self.render(markup)
        self.assertEqual(first, f'<link href="/assets/css/main.css?v={digest}" rel="stylesheet">')
        self.assertEqual(first, self.render(markup))
        self.assertEqual(first, self.render(first))
        stylesheet.write_bytes(b'body { color: white; }')
        self.assertNotEqual(first, self.render(markup))

    def test_unrelated_external_and_missing_links_are_unchanged(self):
        text = '<a href="product-ceto">Ceto</a><img src="/assets/photo.png"><link href="/assets/style.css"><script src="https://example.com/asset.js"></script><a href="/assets/missing.pdf">Missing</a><script data-src="/assets/js/main.js"></script>'
        self.assertEqual(self.render(text), text)

    def test_does_not_follow_paths_outside_assets(self):
        (self.source/'private.pdf').write_bytes(b'private')
        text='<a href="/assets/../private.pdf">Link</a>'
        self.assertEqual(self.render(text),text)

    def test_packaging_changes_links_but_preserves_document_and_script_bytes(self):
        page='<a href="/assets/documents/French%20sheet.pdf" download>Fiche</a><script src="/assets/js/main.js"></script>'
        (self.source/'index.html').write_text(page)
        (self.source/'product-aurel.html').write_text(page)
        (self.source/'.htaccess').write_text('RewriteEngine On\n')
        names=['index.html','product-aurel.html','.htaccess','assets/js/main.js','assets/documents/French sheet.pdf']
        destination=self.source/'packaged'
        with patch.object(packager.subprocess,'check_output',return_value=('\0'.join(names)+'\0').encode()):
            packager.package(self.source,destination)
        self.assertEqual((destination/'index.html').read_text(),self.render(page))
        for relative in names[2:]:
            self.assertEqual((destination/relative).read_bytes(),(self.source/relative).read_bytes())


if __name__ == '__main__':
    unittest.main()
