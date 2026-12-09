#!/usr/bin/env node
/**
 * Generate responsive WebP files for local images referenced by root HTML pages.
 * Install sharp locally (npm install --no-save sharp), or set SHARP_MODULE to
 * its absolute module directory. Run: node scripts/optimize-media.mjs [--root DIR]
 *
 * The manifest is the HTML transform contract. Keep img.src as the original;
 * use image.webp for a picture/source srcset, and width/height on the img.
 * Reruns reuse verified output and remove obsolete files from our output folder.
 */
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { promises as fs } from 'node:fs';

const require = createRequire(import.meta.url);
const RECIPE = 'webp-v1-q84-alpha100-effort5-auto-orient';
const OUTPUT = 'assets/img/responsive';
const MANIFEST = 'assets/data/responsive-images.json';
const MIN_BYTES = 30 * 1024;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

export function loadSharp() {
  try { return require(process.env.SHARP_MODULE || 'sharp'); }
  catch { throw new Error('sharp is required. Install it locally or set SHARP_MODULE to its absolute module directory.'); }
}

export function decodeHtml(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, entity => {
    const named = { '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>' };
    if (named[entity.toLowerCase()]) return named[entity.toLowerCase()];
    return String.fromCodePoint(entity[2].toLowerCase() === 'x' ? parseInt(entity.slice(3), 16) : parseInt(entity.slice(2), 10));
  });
}

export function referencedImages(html) {
  const result = [];
  // Ignore examples in comments; generated picture sources do not change img.src.
  for (const match of html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<img\b[^>]*>/gi)) {
    const src = match[0].match(/(?:\s)src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (src) result.push(decodeHtml(src[1] ?? src[2] ?? src[3]));
  }
  return result;
}

export function localImagePath(url) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)) return null;
  let decoded;
  try { decoded = decodeURIComponent(url.split(/[?#]/)[0]); } catch { return null; }
  const normalized = path.posix.normalize(decoded.replace(/^\/+/, ''));
  if (!normalized.startsWith('assets/img/') || normalized.startsWith(`${OUTPUT}/`)) return null;
  return normalized;
}

export function candidateWidths(width, hero = false) {
  const steps = hero ? [640, 1280, 1920] : [480, 960, 1600];
  return [...new Set(steps.map(step => Math.min(step, width)))].sort((a, b) => a - b);
}

async function existingJson(filename) {
  try { return JSON.parse(await fs.readFile(filename, 'utf8')); } catch { return null; }
}

async function cachedOutputsValid(root, item) {
  return (await Promise.all(item.webp.map(async candidate => {
    try {
      const bytes = await fs.readFile(path.join(root, candidate.url.slice(1)));
      return bytes.length === candidate.bytes && digest(bytes) === candidate.digest;
    } catch { return false; }
  }))).every(Boolean);
}

export async function optimizeMedia({ root, sharpImpl = loadSharp(), progress = () => {} }) {
  const pages = (await fs.readdir(root)).filter(name => name.endsWith('.html')).sort();
  const sources = new Map();
  for (const page of pages) {
    for (const url of referencedImages(await fs.readFile(path.join(root, page), 'utf8'))) {
      const filename = localImagePath(url);
      if (!filename) continue;
      if (!sources.has(url)) sources.set(url, { filename, pages: [] });
      if (!sources.get(url).pages.includes(page)) sources.get(url).pages.push(page);
    }
  }
  await fs.mkdir(path.join(root, OUTPUT), { recursive: true });
  await fs.mkdir(path.join(root, path.dirname(MANIFEST)), { recursive: true });
  const previous = await existingJson(path.join(root, MANIFEST));
  const images = {};
  const missing = [];
  const byFile = new Map();
  for (const [url, reference] of [...sources].sort(([a], [b]) => a.localeCompare(b, 'en'))) {
    const { filename, pages: usedOn } = reference;
    if (byFile.has(filename)) {
      images[url] = { ...byFile.get(filename), pages: usedOn };
      continue;
    }
    let source;
    try { source = await fs.readFile(path.join(root, filename)); }
    catch (error) {
      if (error.code !== 'ENOENT') throw error;
      missing.push({ url, pages: usedOn, reason: 'Local source file is absent' });
      continue;
    }
    const sourceDigest = digest(source);
    const hero = filename.includes('/home/hero/');
    const recipe = `${RECIPE}:${hero ? 'hero' : 'standard'}:sharp${sharpImpl.versions.sharp}:webp${sharpImpl.versions.webp}:vips${sharpImpl.versions.vips}`;
    const cached = previous?.images?.[url];
    if (cached?.sourceDigest === sourceDigest && cached?.recipe === recipe && (!cached.webp.length || cached.webp.at(-1).width === candidateWidths(cached.width, hero).at(-1)) && await cachedOutputsValid(root, cached)) {
      images[url] = { ...cached, pages: usedOn };
      byFile.set(filename, images[url]);
      continue;
    }
    let metadata;
    try { metadata = await sharpImpl(source).metadata(); }
    catch (error) { throw new Error(`Cannot read image ${filename}: ${error.message}`); }
    const oriented = metadata.autoOrient || metadata;
    const item = {
      width: oriented.width, height: oriented.height,
      sourceBytes: source.length, sourceDigest, format: metadata.format,
      hasAlpha: Boolean(metadata.hasAlpha), recipe, webp: [], pages: usedOn,
    };
    if (!item.width || !item.height) throw new Error(`Missing intrinsic size: ${filename}`);
    if (/\.(?:png|jpe?g)$/i.test(filename) && source.length >= MIN_BYTES && (metadata.pages || 1) === 1) {
      for (const width of candidateWidths(item.width, hero)) {
        const { data, info } = await sharpImpl(source).autoOrient().resize({ width, withoutEnlargement: true })
          .webp({ quality: 84, alphaQuality: 100, effort: 5 }).toBuffer({ resolveWithObject: true });
        if (data.length >= source.length) continue;
        const outputDigest = digest(data);
        const basename = path.basename(filename, path.extname(filename)).toLowerCase()
          .replace(/[^a-z\d]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'image';
        const output = `${OUTPUT}/${basename}-${info.width}w-${outputDigest.slice(0, 16)}.webp`;
        await fs.writeFile(path.join(root, output), data);
        item.webp.push({ url: `/${output}`, width: info.width, height: info.height, bytes: data.length, digest: outputDigest });
      }
    }
    // A WebP source must retain the largest intended resolution. Otherwise
    // browsers could choose a smaller WebP instead of the sharper original.
    if (item.webp.length && item.webp.at(-1).width !== candidateWidths(item.width, hero).at(-1)) item.webp = [];
    images[url] = item;
    byFile.set(filename, item);
    progress({ url, sourceBytes: source.length, candidates: item.webp.length });
  }
  const files = new Map(Object.values(images).flatMap(item => item.webp.map(candidate => [candidate.url, candidate.bytes])));
  const unique = [...byFile.values()];
  const optimized = unique.filter(item => item.webp.length);
  const manifest = {
    version: 1,
    settings: { quality: 84, alphaQuality: 100, minSourceBytes: MIN_BYTES, widths: [480, 960, 1600], heroWidths: [640, 1280, 1920] },
    summary: {
      pageCount: pages.length, uniqueSourceCount: unique.length, optimizedSourceCount: optimized.length,
      sourceBytes: unique.reduce((sum, item) => sum + item.sourceBytes, 0),
      optimizedSourceBytes: optimized.reduce((sum, item) => sum + item.sourceBytes, 0),
      largestCandidateBytes: optimized.reduce((sum, item) => sum + item.webp.at(-1).bytes, 0),
      generatedFileCount: files.size, generatedBytes: [...files.values()].reduce((a, b) => a + b, 0),
      missingSourceCount: missing.length,
    },
    images, missing,
  };
  await fs.writeFile(path.join(root, MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`);
  const keep = new Set([...files.keys()].map(url => path.basename(url)));
  // Only delete files with our generated name shape, and only after a successful run.
  for (const name of await fs.readdir(path.join(root, OUTPUT))) {
    if (/^.+-\d+w-[a-f\d]{16}\.webp$/.test(name) && !keep.has(name)) await fs.unlink(path.join(root, OUTPUT, name));
  }
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length && (args[0] !== '--root' || args.length !== 2)) throw new Error('Usage: node scripts/optimize-media.mjs [--root DIR]');
  const root = path.resolve(args[1] || fileURLToPath(new URL('..', import.meta.url)));
  const manifest = await optimizeMedia({ root, progress: ({ url, candidates }) => { if (candidates) process.stderr.write(`${candidates} variants: ${url}\n`); } });
  console.log(JSON.stringify(manifest.summary, null, 2));
  if (manifest.missing.length) console.error(`${manifest.missing.length} absent local sources are listed in ${MANIFEST}; originals remain unchanged.`);
}
