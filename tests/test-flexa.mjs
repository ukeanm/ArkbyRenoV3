import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { parse } from 'parse5';
import { extractEnglish } from '../scripts/render-static-content.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=await fs.readFile(path.join(root,'product-flexa.html'),'utf8');
const js=await fs.readFile(path.join(root,'assets/js/flexa.js'),'utf8');
const translations=extractEnglish(js).translations;
function all(node){return [node,...(node.childNodes||[]).flatMap(all)];}
const nodes=all(parse(html));
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const keyed=k=>text(nodes.find(n=>attr(n,'data-key')===k));
test('Flexa preserves source-backed electrical limits and the conditional warranty',()=>{
 assert.equal(keyed('voltageValue'),'120–347V');
 assert.equal(keyed('criValue'),'90');
 assert.equal(keyed('dimmingValue'),'0–10V: all models. TRIAC / ELV: 120V only, R36241 and R36242.');
 assert.equal(keyed('lumensValue'),'Up to 5,134 lm');
 assert.equal(keyed('warrantyNote'),'R36243: Use of the 4-inch reflector at higher wattages may reduce product lifespan. A 5-year limited warranty applies under these conditions.');
 const rows=nodes.filter(n=>n.tagName==='tr').map(n=>(n.childNodes||[]).filter(c=>['th','td'].includes(c.tagName)).map(text));
 assert.deepEqual(rows.find(r=>r[0]==='R36241'),['R36241','RENO-ACDL18-MW-DV-MCCT-ADJ','8 / 11 / 18W','1,740 lm','38°–75°','4730194']);
 assert.deepEqual(rows.find(r=>r[0]==='R36242'),['R36242','RENO-ACDL36-MW-DV-MCCT-ADJ','20 / 25 / 36W','3,489 lm','40°–75°','4730214']);
 assert.deepEqual(rows.find(r=>r[0]==='R36243'),['R36243','RENO-ACDL56-MW-DV-MCCT-ADJ','35 / 45 / 56W','5,134 lm','40°–75°','4730174']);
 assert.ok(rows.some(r=>r.join('|')==='Wallwash|4″|Ø4.92″–Ø5.03″'));
 assert.ok(rows.some(r=>r.join('|')==='Round|4″|Ø4.72″–Ø5.03″'));
});
test('Flexa has exactly the three requested accessory families after specifications',()=>{
 const cards=nodes.filter(n=>attr(n,'class')?.split(/\s+/).includes('flexa-accessory-card'));
 assert.equal(cards.length,3);
 assert.deepEqual(cards.map(c=>text(all(c).find(n=>n.tagName==='h3'))),['Round','Square','Wallwash']);
 const sourceImages=cards.map(c=>attr(all(c).find(n=>n.tagName==='img'),'src'));
 assert.deepEqual(sourceImages,['/assets/img/flexa/flexa-round-r39240.png','/assets/img/flexa/flexa-square-r39248.png','/assets/img/flexa/flexa-wallwash-r39254.png']);
 assert.ok(html.indexOf('id="flexa-accessories"')>html.indexOf('class="flexa-models'));
 for(const node of nodes.filter(n=>attr(n,'data-key'))){
  const expected=translations.get(attr(node,'data-key'));
  if(expected!==undefined)assert.equal(text(node),Array.isArray(expected)?expected.join(''):expected,attr(node,'data-key'));
 }
});
test('the collection links Flexa under Indoor and Recessed and the exact supplied PDF is downloadable',async()=>{
 const collection=all(parse(await fs.readFile(path.join(root,'collection.html'),'utf8')));
 const card=collection.find(n=>attr(n,'data-series')==='Flexa Series');
 assert.ok(card);
 assert.equal(attr(all(card).find(n=>n.tagName==='a'),'href'),'product-flexa');
 assert.deepEqual(all(card).filter(n=>attr(n,'class')==='product-filter').map(text),['Indoor','Recessed']);
 const pdf=await fs.readFile(path.join(root,'assets/documents/flexa/english/flexa-spec-sheet.pdf'));
 assert.equal(createHash('sha256').update(pdf).digest('hex'),'b0e00cabc0466e598be970079e0232146818aa87b73f9f11c4906b9e1f934b31');
 assert.ok(html.includes('href="/assets/documents/flexa/english/flexa-spec-sheet.pdf"'));
 const schema=JSON.parse(text(nodes.find(n=>attr(n,'id')==='static-product-jsonld')));
 assert.equal(schema.name,'Flexa');assert.equal(schema.url,'https://arkbyreno.com/product-flexa');
});
