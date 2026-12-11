import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { extractEnglish, fillEmptyTranslations, renderPage } from '../scripts/render-static-content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function descendants(node) {
  return [node, ...(node.childNodes || []).flatMap(descendants)];
}
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join('');

test('reads callback-scoped English literals without executing arbitrary expressions', () => {
  const source = `
    throw new Error('page scripts must never execute');
    document.addEventListener('DOMContentLoaded', () => {
      const translations = {
        heading: { en: 'English & <literal>', fr: 'Français' },
        list: { en: ['First', 'Second'], fr: ['Un', 'Deux'] },
        unsafe: { en: (() => { throw new Error('do not execute'); })() },
        template: { en: \`Static template\` },
      };
      const NAV_TRANSLATIONS = { navHome: { en: 'Home', fr: 'Accueil' } };
    });`;
  const result = extractEnglish(source);
  assert.equal(result.translations.get('heading'), 'English & <literal>');
  assert.deepEqual(result.translations.get('list'), ['First', 'Second']);
  assert.equal(result.translations.get('template'), 'Static template');
  assert.equal(result.translations.get('navHome'), 'Home');
  assert.equal(result.translations.has('unsafe'), false);
  assert.equal(result.unsupported[0].key, 'unsafe');
});

test('fills only empty targets, preserves PHP/script bytes, and emits semantic lists', () => {
  const html = `<script src="/assets/js/aura.js?v=<?php echo time(); ?>"></script>
<h1 data-key="name"> </h1><ul data-key="features"></ul><div data-key="features"></div>
<h5 data-key="related">Correct existing related product</h5>
<div data-key="wrapper"><span data-key="name"></span></div><p data-key="unknown"></p>`;
  const map = new Map([['name', 'Aura & <Mini>'], ['features', ['A', 'B']], ['related', 'Wrong copied fallback'], ['wrapper', 'Do not replace markup']]);
  const result = fillEmptyTranslations(html, map);
  assert.equal(result.filled, 4);
  assert.ok(result.html.includes('<ul data-key="features"><li>A</li><li>B</li></ul>'));
  assert.ok(result.html.includes('<div data-key="features">A, B</div>'));
  assert.ok(result.html.includes('Aura &amp; &lt;Mini&gt;'));
  assert.ok(result.html.includes('Correct existing related product'));
  assert.ok(result.html.startsWith(html.split('\n')[0]));
  assert.deepEqual(result.unresolved.map(item => item.key), ['unknown']);
  assert.equal(fillEmptyTranslations(result.html, map).html, result.html);
});

test('metadata contains only source facts, escapes script terminators, and is idempotent', async () => {
  const html = `<!doctype html><html lang="en"><head><title>Old</title><meta name="description" content=""></head><body><main>
<h1 data-key="productName">Aura</h1><p data-key="productSubheading">Regress Gimbals</p>
<p data-key="productDescription">Literal &lt;/script&gt; content from the page.</p>
<div class="product-image-swiper"><picture><source srcset="/small.webp"><img src="/assets/img/aura.png"></picture></div>
</main></body></html>`;
  const first = await renderPage(html, 'product-aura.html', root);
  const document = descendants(parse(first.html));
  const schema = document.find(node => attr(node, 'id') === 'static-product-jsonld');
  const json = JSON.parse(text(schema));
  assert.equal(json.name, 'Aura');
  assert.equal(json.description, 'Literal </script> content from the page.');
  assert.equal(json.url, 'https://arkbyreno.com/product-aura');
  assert.equal(json.image, 'https://arkbyreno.com/assets/img/aura.png');
  assert.deepEqual(Object.keys(json), ['@context', '@type', 'name', 'description', 'image', 'url', 'brand']);
  assert.ok(text(schema).includes('\\u003c/script>'));
  const second = await renderPage(first.html, 'product-aura.html', root);
  assert.equal(second.html, first.html);
});

test('all product pages render English content and one accurate Product schema', async () => {
  const files = (await fs.readdir(root)).filter(name => /^product-.*\.html$/.test(name));
  assert.equal(files.length, 43);
  for (const filename of files) {
    const source = await fs.readFile(path.join(root, filename), 'utf8');
    const result = await renderPage(source, filename, root);
    const document = descendants(parse(result.html));
    const schemas = document.filter(node => attr(node, 'id') === 'static-product-jsonld');
    assert.equal(schemas.length, 1, filename);
    const schema = JSON.parse(text(schemas[0]));
    const name = document.find(node => attr(node, 'data-key') === 'productName');
    const description = document.find(node => attr(node, 'data-key') === 'productDescription');
    assert.equal(schema.name, text(name).replace(/\s+/g, ' ').trim(), filename);
    assert.equal(schema.description, text(description).replace(/\s+/g, ' ').trim(), filename);
    assert.ok(schema.name.length && schema.description.length, filename);
    assert.equal(result.unresolved.some(item => ['productName', 'productDescription', 'productSubheading'].includes(item.key)), false, filename);
    assert.equal((await renderPage(result.html, filename, root)).html, result.html, `${filename}: second pass must be byte-identical`);
    const scripts = source.match(/<script\b[^>]*src=[^>]*>[\s\S]*?<\/script>/g) || [];
    for (const script of scripts) assert.ok(result.html.includes(script), `${filename}: script source preserved`);
  }
});

test('an unindexed draft can await images but a public product still requires its own image', async () => {
  const source = '<html><head><meta name="robots" content="noindex, nofollow"></head><body><main><h1 data-key="productName">Draft product</h1><p data-key="productDescription">Existing source description.</p></main></body></html>';
  const result = await renderPage(source, 'product-flexa.html', root);
  const schemaNode = descendants(parse(result.html)).find(node => attr(node, 'id') === 'static-product-jsonld');
  assert.equal(JSON.parse(text(schemaNode)).image, undefined);
  await assert.rejects(renderPage(source.replace('<meta name="robots" content="noindex, nofollow">', ''), 'product-flexa.html', root), /gallery image/);
});

test('general pages receive descriptions and canonical URLs without repeat-run drift', async () => {
  const files = (await fs.readdir(root)).filter(name => name.endsWith('.html') && name !== 'footer.html' && !name.startsWith('product-'));
  for (const filename of files) {
    const source = await fs.readFile(path.join(root, filename), 'utf8');
    const first = await renderPage(source, filename, root);
    const document = descendants(parse(first.html));
    assert.ok(attr(document.find(node => node.tagName === 'meta' && attr(node, 'name') === 'description'), 'content'), filename);
    assert.ok(attr(document.find(node => node.tagName === 'link' && attr(node, 'rel') === 'canonical'), 'href')?.startsWith('https://arkbyreno.com/'), filename);
    assert.equal((await renderPage(first.html, filename, root)).html, first.html, filename);
  }
});
