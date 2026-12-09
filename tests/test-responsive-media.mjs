import test from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { candidateWidths, loadSharp, localImagePath, optimizeMedia, referencedImages } from '../scripts/optimize-media.mjs';

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

test('local img extraction preserves spaces/entities, ignores commented markup and remote sources', () => {
  assert.deepEqual(referencedImages(`<!-- <img src="ignored.png"> --><img class="x" src="/assets/img/a &amp; b.png"><img SRC='assets/img/hero.jpg'><source src="wrong.webp">`), ['/assets/img/a & b.png', 'assets/img/hero.jpg']);
  assert.equal(localImagePath('/assets/img/a%20b.png?version=2'), 'assets/img/a b.png');
  for (const value of ['https://example.com/a.jpg', '//example.com/a.jpg', 'data:image/png;base64,x', '/assets/img/../../../secret.png', '/assets/img/responsive/x.webp']) assert.equal(localImagePath(value), null);
});

test('candidate widths are bounded, unique and never upscale', () => {
  assert.deepEqual(candidateWidths(320), [320]);
  assert.deepEqual(candidateWidths(960), [480, 960]);
  assert.deepEqual(candidateWidths(8000), [480, 960, 1600]);
  assert.deepEqual(candidateWidths(8000, true), [640, 1280, 1920]);
});

test('optimizer preserves transparency and originals, produces smaller valid images, and reruns deterministically', async () => {
  const sharp = loadSharp();
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'ark-responsive-test-'));
  try {
    await fs.mkdir(path.join(root, 'assets/img/home/hero'), { recursive: true });
    const width = 2100;
    const height = 1200;
    const pixels = Buffer.alloc(width * height * 4);
    let random = 7;
    for (let i = 0; i < pixels.length; i += 4) {
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      pixels[i] = random & 255;
      pixels[i + 1] = (random >>> 8) & 255;
      pixels[i + 2] = (random >>> 16) & 255;
      pixels[i + 3] = i < width * 4 * 100 ? 0 : 255;
    }
    const original = await sharp(pixels, { raw: { width, height, channels: 4 } }).png().toBuffer();
    const sourcePath = path.join(root, 'assets/img/home/hero/fixture.png');
    await fs.writeFile(sourcePath, original);
    await sharp({ create: { width: 20, height: 10, channels: 3, background: '#123456' } }).png().toFile(path.join(root, 'assets/img/small.png'));
    await fs.writeFile(path.join(root, 'assets/img/icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24"><rect width="32" height="24"/></svg>');
    await fs.writeFile(path.join(root, 'index.html'), '<img src="/assets/img/home/hero/fixture.png"><img src="/assets/img/small.png"><img src="/assets/img/icon.svg"><img src="/assets/img/missing.jpg">');
    const first = await optimizeMedia({ root, sharpImpl: sharp });
    const image = first.images['/assets/img/home/hero/fixture.png'];
    assert.deepEqual([image.width, image.height], [width, height]);
    assert.equal(image.sourceDigest, sha256(original));
    assert.deepEqual(image.webp.map(item => item.width), [640, 1280, 1920]);
    for (const candidate of image.webp) {
      const bytes = await fs.readFile(path.join(root, candidate.url));
      const metadata = await sharp(bytes).metadata();
      assert.equal(metadata.format, 'webp');
      assert.equal(metadata.hasAlpha, true);
      assert.equal(metadata.width, candidate.width);
      assert.equal(metadata.height, Math.round(candidate.width * height / width));
      assert.equal(bytes.length, candidate.bytes);
      assert.equal(sha256(bytes), candidate.digest);
      assert.ok(bytes.length < original.length);
      assert.ok(candidate.url.includes(candidate.digest.slice(0, 16)));
      const { data, info } = await sharp(bytes).raw().toBuffer({ resolveWithObject: true });
      assert.equal(data[3], 0, 'transparent first pixel survives encoding');
      assert.equal(data[(info.width * info.height - 1) * info.channels + 3], 255);
    }
    assert.equal(sha256(await fs.readFile(sourcePath)), sha256(original));
    assert.deepEqual(first.images['/assets/img/small.png'].webp, []);
    assert.deepEqual([first.images['/assets/img/icon.svg'].width, first.images['/assets/img/icon.svg'].height], [32, 24]);
    assert.equal(first.summary.missingSourceCount, 1);
    const manifestPath = path.join(root, 'assets/data/responsive-images.json');
    const manifestBytes = await fs.readFile(manifestPath);
    assert.deepEqual(await optimizeMedia({ root, sharpImpl: sharp }), first);
    assert.deepEqual(await fs.readFile(manifestPath), manifestBytes);
    await fs.writeFile(path.join(root, image.webp[0].url), 'damaged');
    assert.deepEqual(await optimizeMedia({ root, sharpImpl: sharp }), first, 'corrupt cached files are regenerated');
    assert.equal(sha256(await fs.readFile(path.join(root, image.webp[0].url))), image.webp[0].digest);
    await fs.writeFile(path.join(root, 'index.html'), '<img src="/assets/img/small.png">');
    await optimizeMedia({ root, sharpImpl: sharp });
    assert.deepEqual(await fs.readdir(path.join(root, 'assets/img/responsive')), [], 'unreferenced generated outputs are removed');
    assert.equal(sha256(await fs.readFile(sourcePath)), sha256(original));
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test('checked-in media manifest matches original and generated file bytes and intrinsic dimensions', async t => {
  const root = path.resolve(import.meta.dirname, '..');
  let manifest;
  try { manifest = JSON.parse(await fs.readFile(path.join(root, 'assets/data/responsive-images.json'), 'utf8')); }
  catch (error) {
    if (error.code === 'ENOENT') { t.skip('Run the optimizer to produce the repository media manifest first.'); return; }
    throw error;
  }
  const sharp = loadSharp();
  const checked = new Set();
  let generatedBytes = 0;
  for (const [url, item] of Object.entries(manifest.images)) {
    const source = await fs.readFile(path.join(root, localImagePath(url)));
    assert.equal(source.length, item.sourceBytes, url);
    assert.equal(sha256(source), item.sourceDigest, url);
    assert.ok(item.width > 0 && item.height > 0, url);
    if (item.webp.length) assert.equal(item.webp.at(-1).width, candidateWidths(item.width, localImagePath(url).includes('/home/hero/')).at(-1), url);
    for (const candidate of item.webp) {
      if (checked.has(candidate.url)) continue;
      checked.add(candidate.url);
      const bytes = await fs.readFile(path.join(root, candidate.url));
      const metadata = await sharp(bytes).metadata();
      assert.equal(bytes.length, candidate.bytes, candidate.url);
      assert.equal(sha256(bytes), candidate.digest, candidate.url);
      assert.equal(metadata.format, 'webp', candidate.url);
      assert.equal(metadata.width, candidate.width, candidate.url);
      assert.equal(metadata.height, candidate.height, candidate.url);
      assert.ok(candidate.width <= item.width, candidate.url);
      assert.ok(Math.abs(candidate.height - candidate.width * item.height / item.width) <= 1, candidate.url);
      assert.ok(bytes.length < item.sourceBytes, candidate.url);
      generatedBytes += bytes.length;
    }
  }
  assert.equal(checked.size, manifest.summary.generatedFileCount);
  assert.equal(generatedBytes, manifest.summary.generatedBytes);
});
