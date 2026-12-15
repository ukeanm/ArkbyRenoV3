import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parse } from 'parse5';

const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const hasClass = (node, name) => (attr(node, 'class') || '').split(/\s+/).includes(name);

test('every showcased product keeps its image and link inside the sticky stage', async () => {
  const nodes = descendants(parse(await readFile('index.html', 'utf8')));
  const section = nodes.find(node => attr(node, 'id') === 'product-highlight-scroll');
  const stage = descendants(section).find(node => hasClass(node, 'ph-container'));
  const stageNodes = new Set(descendants(stage));
  const texts = descendants(section).filter(node => hasClass(node, 'ph-text-panel'));
  const images = descendants(section).filter(node => hasClass(node, 'ph-img-panel'));
  assert.equal(texts.length, 5);
  assert.equal(images.length, texts.length);
  for (let i = 0; i < texts.length; i++) {
    assert.ok(stageNodes.has(texts[i]), `Product ${i + 1} text must stay in the stage`);
    assert.ok(stageNodes.has(images[i]), `Product ${i + 1} image must stay in the stage`);
    assert.ok(descendants(texts[i]).some(node => node.tagName === 'a' && attr(node, 'href')));
    assert.ok(descendants(images[i]).some(node => node.tagName === 'img' && attr(node, 'src')));
  }
});
