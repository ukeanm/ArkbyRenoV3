import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { buildHomeImages } from '../scripts/build-home-images.mjs';
import { transformImages } from '../scripts/apply-responsive-images.mjs';
import { referencedImages } from '../scripts/optimize-media.mjs';

test('homepage delivery preserves original pixels and full native resolution', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'ark-home-quality-'));
  try {
    await fs.mkdir(path.join(root, 'assets/img'), { recursive: true });
    const width = 2000, height = 40;
    const pixels = Buffer.from(Array.from({ length: width * height * 3 }, (_, i) => (i * 31 + (i >> 4)) % 256));
    await sharp(pixels, { raw: { width, height, channels: 3 } }).png().toFile(path.join(root, 'assets/img/fixture.png'));
    await fs.writeFile(path.join(root, 'index.html'), '<div class="hero-slider"><img src="/assets/img/fixture.png" alt="Lighting"></div>');
    const manifest = await buildHomeImages(root);
    const item = manifest.images['/assets/img/fixture.png'];
    assert.equal(item.webp.at(-1).width, width, 'Do not cap the best source below its native width');
    const decoded = await sharp(path.join(root, item.webp.at(-1).url)).removeAlpha().raw().toBuffer();
    assert.deepEqual(decoded, pixels, 'Full-size delivery must not introduce lossy artifacts');
    const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
    assert.match(html, /srcset=/);
    assert.match(html, /fetchpriority="high"/);
    assert.match(html, /loading="eager"/);
    assert.match(html, /src="\/assets\/img\/fixture.png"/);
    assert.equal(transformImages(html, { images: { '/assets/img/fixture.png': { ...item, homepageLossless: false } } }), html,
      'The general optimizer must not replace homepage quality choices');
    await buildHomeImages(root);
    assert.equal(await fs.readFile(path.join(root, 'index.html'), 'utf8'), html, 'Rebuilding is stable');
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test('published homepage image candidates include a pixel-exact original-size version', async () => {
  const root = path.resolve(import.meta.dirname, '..');
  const manifest = JSON.parse(await fs.readFile(path.join(root, 'assets/data/home-image-quality.json'), 'utf8'));
  const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  for (const src of new Set(referencedImages(html))) {
    const item = manifest.images[src];
    assert.ok(item, `Missing quality recipe for ${src}`);
    const full = item.webp.at(-1);
    assert.equal(full.width, item.width, src);
    assert.ok(html.includes(full.url), `Original-size candidate must be offered: ${src}`);
    const original = await sharp(path.join(root, src)).autoOrient().ensureAlpha().raw().toBuffer();
    const delivered = await sharp(path.join(root, full.url)).ensureAlpha().raw().toBuffer();
    assert.equal(delivered.length, original.length, src);
    for (let i = 0; i < original.length; i += 4) {
      assert.equal(delivered[i + 3], original[i + 3], `Alpha changed: ${src}`);
      if (original[i + 3] !== 0) {
        assert.equal(delivered[i], original[i], `Red changed: ${src}`);
        assert.equal(delivered[i + 1], original[i + 1], `Green changed: ${src}`);
        assert.equal(delivered[i + 2], original[i + 2], `Blue changed: ${src}`);
      }
    }
  }
});
