import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const root = process.env.QA_URL || 'http://127.0.0.1:3849';
const browser = await chromium.launch();
const results=[];
await fs.mkdir('outputs/media-qa',{recursive:true});
try {
  for (const scenario of ['fast-mobile','3g','2g','blocked-media','blocked-js','no-js','autoplay-denied']) {
    const context = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,javaScriptEnabled:scenario!=='no-js'});
    await context.addInitScript(({scenario})=>{
      Object.defineProperty(navigator,'webdriver',{get:()=>false});
      Object.defineProperty(navigator,'connection',{value:{effectiveType:scenario==='3g'?'3g':scenario==='2g'?'2g':'4g',downlink:scenario==='3g'?0.7:10,saveData:false}});
      if(scenario==='autoplay-denied') HTMLMediaElement.prototype.play=function(){return Promise.reject(new DOMException('Blocked','NotAllowedError'));};
    },{scenario});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    if(scenario==='blocked-js') await page.route('**/*.js*',route=>route.abort());
    if(scenario==='blocked-media') await page.route('**/*',route=> /\/_next\/image|\/images\/|\.mp4|poster.*\.jpg/.test(route.request().url())?route.abort():route.continue());
    if(scenario==='3g') {
      const cdp=await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:300,downloadThroughput:750000/8,uploadThroughput:250000/8});
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    }
    const started=Date.now();
    await page.goto(root,{waitUntil:'domcontentloaded',timeout:90000});
    await page.waitForFunction(()=>!document.documentElement.classList.contains('booting'),{},{timeout:150000});
    await page.locator('.page-loader').waitFor({state:'hidden',timeout:150000});
    const loaderReleased=Date.now()-started;
    if(!['no-js','blocked-js','blocked-media'].includes(scenario)) await page.waitForFunction(()=>!!document.querySelector('.hero-video')?.src || !!document.querySelector('.hero-play') || matchMedia('(prefers-reduced-motion: reduce)').matches,{},{timeout:45000});
    if(scenario==='fast-mobile' || scenario==='3g') await page.waitForFunction(()=>document.querySelector('.hero-video')?.currentTime>0.3,{},{timeout:150000});
    if(scenario==='autoplay-denied') await page.locator('.hero-play').waitFor({state:'visible'});
    await page.locator('.about-strip-image').scrollIntoViewIfNeeded();
    await page.waitForTimeout(scenario==='blocked-media'?1000:300);
    const state=await page.evaluate(()=>{
      const image=document.querySelector('.about-strip-image img');
      const frame=document.querySelector('.about-strip-image');
      const video=document.querySelector('.hero-video');
      return {loaderHidden:getComputedStyle(document.querySelector('.page-loader')).visibility==='hidden',clip:getComputedStyle(frame).clipPath,opacity:getComputedStyle(frame.parentElement).opacity,preview:getComputedStyle(image).backgroundImage.startsWith('url("data:image/webp'),videoSrc:video.getAttribute('src'),videoTime:video.currentTime,overflow:document.documentElement.scrollWidth>innerWidth+1};
    });
    assert.equal(state.loaderHidden,true,scenario+' loader');
    assert.equal(state.clip,'none',scenario+' hidden image');
    assert.equal(state.opacity,'1',scenario+' hidden image parent');
    assert.equal(state.preview,true,scenario+' missing preview');
    assert.equal(state.overflow,false,scenario+' overflow');
    if(scenario==='3g') assert.match(state.videoSrc,/1080/);
    if(scenario==='2g') assert.match(state.videoSrc,/1080/);
    assert.deepEqual(errors,[],scenario+' runtime errors');
    await page.screenshot({path:`outputs/media-qa/${scenario}.png`});
    results.push({scenario,loaderReleased,...state});
    console.log(scenario+' passed');
    await context.close();
  }
  const response=await fetch(root+'/videos/tower-bridge-1080.mp4',{headers:{Range:'bytes=0-1023'}});
  assert.equal(response.status,206,'video range support');
  assert.match(response.headers.get('content-range'),/^bytes 0-1023\//);
  results.push({scenario:'video-byte-range',status:response.status});
} finally {await browser.close();await fs.writeFile('outputs/media-qa/results.json',JSON.stringify(results,null,2));}
