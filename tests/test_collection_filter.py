"""Browser regression for combining collection search and category filters."""
import os
from pathlib import Path
import shutil
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]

class CollectionFilterTests(unittest.TestCase):
    def test_search_is_retained_when_category_changes(self):
        if not shutil.which('node') or subprocess.run(
            ['node', '-e', "require.resolve('playwright')"], capture_output=True
        ).returncode:
            self.skipTest('Install Playwright or set NODE_PATH for the browser test')
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
(async () => {
 const browser = await chromium.launch({headless:true,
   ...(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {})});
 try {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const html=fs.readFileSync('collection.html','utf8');
  await page.route('**/*',route=>{
   const pathname=new URL(route.request().url()).pathname;
   if(pathname==='/')return route.fulfill({contentType:'text/html',body:html});
   if(pathname.startsWith('/assets/js/'))return route.fulfill({contentType:'text/javascript',body:fs.readFileSync('.'+pathname)});
   if(pathname==='/footer.html')return route.fulfill({contentType:'text/html',body:fs.readFileSync('footer.html')});
   return route.abort();
  });
  // Animation vendors are unrelated to the collection filtering under test.
  await page.addInitScript(()=>{
    window.Swiper=function(){this.autoplay={stop(){},start(){}};this.on=()=>{};};
    window.GLightbox=()=>({});window.PureCounter=function(){};
  });
  await page.goto('http://collection.test/',{waitUntil:'domcontentloaded'});
  const visible=()=>page.locator('.product-card:visible').count();
  const flexa=page.locator('[data-series="Flexa Series"]');
  await page.locator('#product-search-input').fill('Flexa');
  assert.equal(await visible(),1);assert.ok(await flexa.isVisible());
  for(const filter of ['Indoor','Recessed','all']){
   await page.locator(`[data-filter="${filter}"]`).click();
   assert.equal(await visible(),1,`Search must remain active with ${filter}`);
   assert.ok(await flexa.isVisible());
  }
  await page.locator('[data-filter="Outdoor"]').click();assert.equal(await visible(),0);
  await page.locator('#product-search-input').fill('');assert.ok(await visible()>0);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
"""
        result=subprocess.run(['node','-e',script],cwd=ROOT,capture_output=True,text=True,env=os.environ)
        self.assertEqual(result.returncode,0,result.stdout+result.stderr)
