import { transform } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
// Keep the full cascade and dynamic selectors; minify without removing rules.
const result = await transform(await readFile('assets/css/main.css', 'utf8'), {
  loader: 'css', minify: true, target: ['chrome100', 'safari15.4', 'firefox100'],
});
await writeFile('assets/css/main.min.css', result.code);
for (const warning of result.warnings) console.warn(warning.text);
