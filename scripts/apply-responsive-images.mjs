import { parse } from 'parse5';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const attrs = node => Object.fromEntries((node.attrs || []).map(a => [a.name,a.value]));
function ancestors(node) {const nodes=[];for(let p=node.parentNode;p;p=p.parentNode)nodes.push(p);return nodes;}
function hasClass(node, name) {return (attrs(node).class || '').split(/\s+/).includes(name);}
function findNode(node, predicate) {
  if(predicate(node))return node;
  for(const child of node.childNodes||[]){const found=findNode(child,predicate);if(found)return found;}
}
function nodeText(node) {return node?.nodeName==='#text'?node.value:(node?.childNodes||[]).map(nodeText).join('').trim();}
function sizesFor(parents,item) {
  if(item?.homepageLossless){
    const ratio=item.width/item.height;
    if(parents.some(n=>hasClass(n,'hero-slider')))return `max(100vw, ${Math.ceil(100*ratio)}vh)`;
    if(parents.some(n=>hasClass(n,'gallery-swiper')))return `(min-width: 768px) max(50vw, ${Math.ceil(100*ratio)}vh), 50vw`;
    if(parents.some(n=>hasClass(n,'ph-img-panel')))return '(min-width: 992px) 40vw, 80vw';
    if(parents.some(n=>hasClass(n,'contact-us-section')))return `max(100vw, ${Math.ceil(100*ratio)}vh)`;
    if(parents.some(n=>hasClass(n,'clients-section')))return '(min-width: 992px) 25vw, 50vw';
    return '180px';
  }
  if(parents.some(n=>hasClass(n,'products-grid')))
    return '(max-width: 480px) calc(100vw - 40px), calc((100vw - 60px) / 3)';
  // The hero uses object-fit:cover: portrait screens crop a much wider image.
  if(parents.some(n=>hasClass(n,'hero-slider'))){
    const ratio=(item?.width||1)/(item?.height||1);
    return `(max-width: 767.98px) ${Math.ceil(1000*ratio)}px, max(100vw, ${Math.ceil(100*ratio)}vh)`;
  }
  if(parents.some(n=>hasClass(n,'product-image-swiper')))return '(min-width: 992px) 50vw, 100vw';
  if(parents.some(n=>hasClass(n,'col-lg-3')))return '(min-width: 992px) 25vw, 100vw';
  if(parents.some(n=>hasClass(n,'col-md-3')))return '(min-width: 768px) 25vw, 100vw';
  if(parents.some(n=>hasClass(n,'col-md-4')))return '(min-width: 768px) 33vw, 100vw';
  if(parents.some(n=>hasClass(n,'col-md-6')))return '(min-width: 768px) 50vw, 100vw';
  return '(min-width: 1200px) 1140px, 100vw';
}

export function transformImages(markup, manifest) {
  const doc=parse(markup,{sourceCodeLocationInfo:true}), changes=[];
  const title=nodeText(findNode(doc,n=>n.tagName==='h1'&&attrs(n)['data-key']==='productName')) ||
    (markup.match(/<title>([^<]+)<\/title>/i)?.[1] || 'Ark by RENO').split(/ [–|] | - /)[0].replace(/ Series$/,'');
  let heroFound=false, view=0, collectionImage=0;
  function visit(node) {
    const a=attrs(node),loc=node.sourceCodeLocation;
    if(node.tagName==='link'&&a.rel==='preload'&&a.href?.includes('smt_led_grid_homepage.png')&&loc) {
      changes.push({start:loc.startOffset,end:loc.endOffset,text:''});
    }
    if(node.tagName==='img'&&loc){
      const parents=ancestors(node), item=manifest.images[a.src];
      // The homepage has an explicit quality-first recipe; generic image builds
      // must not silently replace its lossless sources with compressed copies.
      const homePicture=attrs(node.parentNode)['data-responsive']==='home-lossless';
      if(homePicture&&!item?.homepageLossless)return;
      const inCollection=parents.some(n=>hasClass(n,'products-grid'));
      const collectionIndex=inCollection?collectionImage++:-1;
      const inHero=parents.some(n=>hasClass(n,'hero-slider')||hasClass(n,'product-image-swiper'));
      const firstHero=inHero&&!heroFound;
      if(firstHero)heroFound=true;
      const small=Number(a.width)>0&&Number(a.width)<=100;
      if(item?.width&&item?.height){
        if(!a.width&&!a.height){a.width=String(item.width);a.height=String(item.height);}
        else if(!a.height&&Number(a.width))a.height=String(Math.max(1,Math.round(Number(a.width)*item.height/item.width)));
        else if(!a.width&&Number(a.height))a.width=String(Math.max(1,Math.round(Number(a.height)*item.width/item.height)));
      }
      if(firstHero){a.loading='eager';a.fetchpriority='high';}
      else if(inCollection){
        a.loading=collectionIndex<3?'eager':'lazy';
        if(collectionIndex===0)a.fetchpriority='high';
        else delete a.fetchpriority;
      }
      else if(!parents.some(n=>n.tagName==='header')&&!a.loading)a.loading='lazy';
      if(!small)a.decoding='async';
      if(a.alt==='Site Logo')a.alt='Ark by RENO';
      if(/(?:\/icon\/|\/icons?\b)/i.test(a.src||'')){
        if(/DLC/i.test(a.src))a.alt='DLC Premium certification';
        else if(/\/UL\./i.test(a.src))a.alt='UL certification';
        else if(/ETL/i.test(a.src))a.alt='ETL certification';
      }
      if(a.alt===undefined||/^(?:Product Image \d+|Model [A-Z] - Image \d+|Hero Slide \d+|Gallery Image \d+)$/.test(a.alt)||/ — (?:product view|lighting detail) \d+$/.test(a.alt)) {
        view++;
        const card=parents.find(n=>n.tagName==='a'&&/\bproduct-/.test(attrs(n).href||''));
        const relatedName=card&&nodeText(findNode(card,n=>hasClass(n,'zeta-models-product-name')));
        const imageTitle=relatedName||title;
        a.alt=inHero?`${imageTitle} — product view ${view}`:`${imageTitle} — lighting detail ${view}`;
        if(parents.some(n=>hasClass(n,'hero-slider')))a.alt='Architectural lighting by Ark by RENO';
      }
      const tag='<img '+Object.entries(a).map(([k,v])=>`${k}="${escape(v)}"`).join(' ')+'>';
      const generatedParent=node.parentNode?.tagName==='picture'&&(attrs(node.parentNode)['data-responsive']==='webp'||homePicture);
      // Dynamic image IDs/data keys can have src changed by product controls.
      const canWrap=item?.webp?.length&&!a.id&&!a['data-key']&&!small&&(!parents.some(n=>n.tagName==='picture')||generatedParent);
      let replacement=tag, target=loc;
      if(canWrap){
        const srcset=item.webp.map(v=>`${v.url} ${v.width}w`).join(', ');
        replacement=`<picture data-responsive="${item.homepageLossless?'home-lossless':'webp'}" style="display: contents"><source type="image/webp" srcset="${escape(srcset)}" sizes="${escape(sizesFor(parents,item))}">${tag}</picture>`;
        if(generatedParent)target=node.parentNode.sourceCodeLocation;
      }
      changes.push({start:target.startOffset,end:target.endOffset,text:replacement});
    }
    for(const child of node.childNodes||[])visit(child);
  }
  visit(doc);
  for(const c of changes.sort((a,b)=>b.start-a.start))markup=markup.slice(0,c.start)+c.text+markup.slice(c.end);
  return markup;
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){
  const root=process.cwd(), manifest=JSON.parse(await readFile(path.join(root,'assets/data/responsive-images.json'),'utf8'));
  let count=0;
  for(const filename of (await readdir(root)).filter(n=>n.endsWith('.html')).sort()){
    const original=await readFile(path.join(root,filename),'utf8'),next=transformImages(original,manifest);
    if(next!==original){await writeFile(path.join(root,filename),next);count++;}
  }
  console.log(`Updated responsive image markup in ${count} pages.`);
}
