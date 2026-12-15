import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { referencedImages, localImagePath } from './optimize-media.mjs';
import { transformImages } from './apply-responsive-images.mjs';

const output = 'assets/img/home/quality';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

export async function buildHomeImages(root) {
  const filename = path.join(root, 'index.html');
  const markup = await fs.readFile(filename, 'utf8');
  const manifest = { version: 1, encoding: 'lossless-webp', images: {} };
  await fs.mkdir(path.join(root, output), { recursive: true });
  for (const url of new Set(referencedImages(markup))) {
    const local = localImagePath(url);
    if (!local || !/\.(png|jpe?g)$/i.test(local)) continue;
    const source = await fs.readFile(path.join(root, local));
    const metadata = await sharp(source).metadata();
    const { width, height } = metadata.autoOrient || metadata;
    const item = { width, height, sourceDigest: digest(source), sourceBytes: source.length, homepageLossless: true, webp: [] };
    // Always offer the original resolution; never manufacture detail by upscaling.
    const widths = [...new Set([480, 960, 1440, 1920, 2560, 3840, width].map(w => Math.min(w, width)))].sort((a, b) => a - b);
    for (const target of widths) {
      const { data, info } = await sharp(source).autoOrient()
        .resize({ width: target, withoutEnlargement: true })
        .webp({ lossless: true, effort: 6 }).toBuffer({ resolveWithObject: true });
      const hash = digest(data);
      const name = path.basename(local, path.extname(local)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const asset = `${output}/${name}-${info.width}w-${hash.slice(0, 16)}.webp`;
      await fs.writeFile(path.join(root, asset), data);
      item.webp.push({ url: `/${asset}`, width: info.width, height: info.height, bytes: data.length, digest: hash });
    }
    manifest.images[url] = item;
  }
  await fs.mkdir(path.join(root, 'assets/data'), { recursive: true });
  await fs.writeFile(path.join(root, 'assets/data/home-image-quality.json'), JSON.stringify(manifest, null, 2) + '\n');
  await fs.writeFile(filename, transformImages(markup, manifest));
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = await buildHomeImages(process.cwd());
  console.log(`Built lossless responsive images for ${Object.keys(manifest.images).length} homepage originals.`);
}
