const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('node:fs');
const base = process.env.BASE_URL || 'http://127.0.0.1:8781';
const out = process.env.OUTPUT_DIR || '/tmp/ark-performance-verification';
fs.mkdirSync(out, { recursive: true });
function cls(shifts) {
  let maximum=0,total=0,start=0,last=0;
  for(const s of shifts){
    if(total && s.time-last<1000 && s.time-start<5000)total+=s.value;
    else {total=s.value;start=s.time;}
    last=s.time;maximum=Math.max(maximum,total);
  }
  return maximum;
}
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  const results=[];
  try {
    for(const width of [390,1350]) for(const name of ['home','collection','nexus','evoke']) {
      const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:width===390?2:1});
      const requests=[],errors=[];
      page.on('request',r=>requests.push(r.url()));page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{window.layoutShifts=[];new PerformanceObserver(l=>l.getEntries().filter(e=>!e.hadRecentInput).forEach(e=>layoutShifts.push({time:e.startTime,value:e.value}))).observe({type:'layout-shift',buffered:true})});
      await page.goto(base+(name==='home'?'/':name==='collection'?'/collection':'/product-'+name),{waitUntil:'load'});
      await page.waitForTimeout(2000);
      assert.equal(requests.filter(x=>/fonts.googleapis|api.fontshare/.test(x)).length,0,'No blocking external font CSS');
      assert.equal(requests.filter(x=>/Nexus_video.*mp4|evoke\/(mobile\/(off|direct|indirect)|lighting\/)/.test(x)).length,0,'Below-fold media must not load initially');
      await page.screenshot({path:`${out}/${name}-${width}-top.png`});
      const result={name,width};
      if(name==='home') {
        const height=await page.evaluate(()=>document.documentElement.scrollHeight);
        for(let y=0;y<height;y+=450){await page.mouse.wheel(0,450);await page.waitForTimeout(250)}
        await page.waitForTimeout(1000);result.cls=cls(await page.evaluate(()=>layoutShifts));
        assert.ok(result.cls<=.1,`Scroll CLS ${result.cls}`);
        await page.locator('#product-highlight-scroll').evaluate(el=>scrollTo(0,el.offsetTop+100));
        await page.waitForTimeout(1000);
        const stage=await page.locator('.ph-container').boundingBox();
        assert.ok(Math.abs(stage.y)<2,'Product stage stays sticky');
        await page.screenshot({path:`${out}/home-${width}-highlight.png`});
        const visible=await page.locator('.ph-text-panel').evaluateAll(nodes=>nodes.filter(n=>getComputedStyle(n).visibility==='visible'&&Number(getComputedStyle(n).opacity)>.9).length);
        assert.ok(visible>0,'Animated product text remains visible');
      }
      if(name==='collection'){
        const first=page.locator('.product-card img').first();
        assert.equal(await first.getAttribute('loading'),'eager');assert.equal(await first.getAttribute('fetchpriority'),'high');
        if(width===1350) assert.ok((await first.getAttribute('src')) && /480w/.test(await first.evaluate(n=>n.currentSrc)),'Desktop card uses a suitably sized image');
      }
      if(name==='nexus'){
        await page.locator('#lang-fr').dispatchEvent('click');
        assert.equal(await page.locator('html').getAttribute('lang'),'fr');
        assert.equal(requests.filter(x=>/Nexus_video.*mp4/.test(x)).length,0,'Language change offscreen must not fetch video');
        await page.locator('#nexus-video').scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>document.getElementById('nexus-video').readyState>=2,{},{timeout:30000});
        assert.match(await page.locator('#nexus-video-src').getAttribute('src'),/_FR\.mp4$/);
        await page.locator('#lang-en').dispatchEvent('click');
        await page.waitForFunction(()=>document.getElementById('nexus-video').readyState>=2,{},{timeout:30000});
        assert.match(await page.locator('#nexus-video-src').getAttribute('src'),/_EN\.mp4$/);
        await page.screenshot({path:`${out}/nexus-${width}-video.png`});
      }
      if(name==='evoke'){
        await page.locator('#evoke-switch').scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>document.getElementById('evoke-switch').classList.contains('evoke-media-ready'));
        for(const state of ['off','direct','indirect']){
          await page.locator(`.evoke-state-btn[data-state="${state}"]`).click();await page.waitForTimeout(600);
          assert.equal(await page.locator(`.evoke-bg-${state}`).evaluate(n=>getComputedStyle(n).opacity),'1');
          await page.screenshot({path:`${out}/evoke-${width}-${state}.png`});
        }
        assert.ok(requests.some(x=>/evoke\/(mobile|lighting)\/.*\.webp/.test(x)));
        assert.ok(!requests.some(x=>/evoke\/mobile\/(off|direct|indirect)\.png/.test(x)),'Modern browser uses optimized backgrounds');
      }
      assert.deepEqual(errors,[],'No JavaScript exceptions');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No document overflow');
      results.push(result);console.log(JSON.stringify(result));await page.close();
    }
    fs.writeFileSync(out+'/results.json',JSON.stringify(results,null,2));
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exit(1)});
