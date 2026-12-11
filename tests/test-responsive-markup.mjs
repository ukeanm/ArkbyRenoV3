import test from 'node:test';
import assert from 'node:assert/strict';
import { transformImages } from '../scripts/apply-responsive-images.mjs';
import { parse } from 'parse5';

const manifest = {images:{'/assets/img/product.png': {width:1200,height:900,webp:[
  {url:'/assets/img/responsive/product-480.hash.webp',width:480},
  {url:'/assets/img/responsive/product-960.hash.webp',width:960}
]}}};
function elements(html,tag){const found=[];function visit(n){if(n.tagName===tag)found.push(Object.fromEntries(n.attrs.map(a=>[a.name,a.value])));for(const c of n.childNodes||[])visit(c)}visit(parse(html));return found;}
test('first product image reserves space, loads eagerly and offers WebP with the original fallback',()=>{
 const html='<title>Aim Series</title><div class="product-image-swiper"><div class="swiper-slide"><img src="/assets/img/product.png" loading="lazy" alt="Product Image 1"></div><div class="swiper-slide"><img src="/assets/img/product.png"></div></div>';
 const result=transformImages(html,manifest);
 const imgs=elements(result,'img'),sources=elements(result,'source');
 assert.equal(imgs[0].width,'1200');assert.equal(imgs[0].height,'900');assert.equal(imgs[0].loading,'eager');assert.equal(imgs[0].fetchpriority,'high');
 assert.equal(imgs[0].src,'/assets/img/product.png');assert.equal(imgs[1].loading,'lazy');
 assert.equal(sources[0].type,'image/webp');assert.match(sources[0].srcset,/480w.*960w/);assert.ok(sources[0].sizes);
 assert.equal(transformImages(result,manifest),result);
});
test('does not place a stale picture source over an image controlled by JavaScript',()=>{
 const result=transformImages('<img id="assMainImage" src="/assets/img/product.png">',manifest);
 assert.equal(elements(result,'source').length,0);assert.equal(elements(result,'img')[0].width,'1200');
});
test('preserves small fixed display dimensions and removes the nonexistent shared preload',()=>{
 const result=transformImages('<link rel="preload" as="image" href="/assets/img/smt_led_grid_homepage.png"><img src="/assets/img/product.png" width="40" height="40">',manifest);
 assert.equal(elements(result,'link').length,0);assert.equal(elements(result,'img')[0].width,'40');
});
test('related-product images use the card name and repair previously generated labels',()=>{
 const html='<title>Aim – Panel | Ark by RENO</title><h1 data-key="productName">Aim</h1><div class="col-md-3"><a href="product-prism"><img src="/assets/img/product.png" alt="Aim — lighting detail 7"><h5 class="zeta-models-product-name">Prism</h5></a></div>';
 const result=transformImages(html,manifest);
 assert.equal(elements(result,'img')[0].alt,'Prism — lighting detail 1');
 assert.equal(elements(result,'source')[0].sizes,'(min-width: 768px) 25vw, 100vw');
 assert.equal(transformImages(result,manifest),result);
});
test('cropped homepage hero requests enough pixels for its portrait cover height',()=>{
 const result=transformImages('<div class="hero-slider"><img src="/assets/img/product.png"></div>',manifest);
 assert.equal(elements(result,'source')[0].sizes,'(max-width: 767.98px) 1334px, max(100vw, 134vh)');
});
test('collection prioritizes its visible row and sizes images to three desktop columns',()=>{
 const card='<article class="product-card"><a><img src="/assets/img/product.png" loading="lazy"></a></article>';
 const result=transformImages('<section class="products-grid">'+card.repeat(5)+'</section>',manifest);
 const imgs=elements(result,'img'),sources=elements(result,'source');
 assert.equal(imgs[0].loading,'eager');assert.equal(imgs[0].fetchpriority,'high');
 assert.equal(imgs[2].loading,'eager');assert.equal(imgs[3].loading,'lazy');
 assert.equal(sources[0].sizes,'(max-width: 480px) calc(100vw - 40px), calc((100vw - 60px) / 3)');
 assert.equal(transformImages(result,manifest),result);
});
