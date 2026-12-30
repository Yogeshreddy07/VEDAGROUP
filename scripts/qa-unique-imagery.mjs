import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const origin=process.env.QA_URL||'http://127.0.0.1:3847';
const routes=['/','/about','/contact','/services','/services/international-market-entry','/services/international-representation','/services/strategic-partnerships','/services/growth-corporate-advisory','/who-we-help','/industries','/our-approach','/careers','/events','/privacy','/cookies','/terms','/insights'];
const browser=await chromium.launch();
const context=await browser.newContext({reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[];
const assignments=new Map();
const report=[];
page.on('pageerror',error=>errors.push(error.message));
await fs.mkdir('test-results/unique-imagery',{recursive:true});
try{
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:1000});
  for(const route of routes){
   console.log('Checking',width,route);
   assert.equal((await page.goto(origin+route,{waitUntil:'domcontentloaded'})).status(),200,route);
   await page.locator('h1').waitFor();
   assert.equal(await page.locator('.cta2').count(),route==='/contact'?0:1,route+' conversation banner count');
   if(route!=='/contact'){
    assert.equal(await page.locator('main > .cta2:last-child').count(),1,route+' banner must close the main content');
    assert.equal(await page.locator('.cta2 .button').getAttribute('href'),'/contact',route+' enquiry destination');
    assert.equal(await page.locator('.cta2 .cta2-link').getAttribute('href'),'/services',route+' services destination');
   }
   await page.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(resolve=>setTimeout(resolve,20000))]);});
   const broken=await page.locator('main img').evaluateAll(images=>images.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src')));
   assert.deepEqual(broken,[],route+' broken images');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+' overflow at '+width);
   const photos=await page.locator('main img').evaluateAll(images=>[...new Set(images.map(i=>new URL(i.currentSrc||i.src,location.origin).pathname).filter(src=>src.startsWith('/images/')))]);
   if(width===1440)for(const photo of photos){
    const digest=createHash('sha256').update(await fs.readFile('public'+photo)).digest('hex');
    const previous=assignments.get(digest);
    assert.ok(!previous,photo+' repeats '+JSON.stringify(previous)+' on '+route);
    assignments.set(digest,{route,photo});
   }
   if(['/privacy','/cookies'].includes(route)){
    const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    assert.deepEqual(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],route+' accessibility');
    assert.equal(await page.getByText(/notice preparation|review draft|owner review required/i).count(),0);
   }
   if(['/contact','/services','/services/strategic-partnerships','/who-we-help','/our-approach','/careers','/events','/privacy'].includes(route)){
    await page.screenshot({path:'test-results/unique-imagery/'+(route.replaceAll('/','-')||'home')+'-'+width+'.png',fullPage:true});
   }
   report.push({route,width,photos:photos.length,broken:broken.length});
   console.log(width,route,photos.length+' unique photos');
  }
 }
 assert.deepEqual(errors,[],'browser runtime errors');
 // Exercise the shared layout during client navigation, including back navigation.
 await page.goto(origin+'/our-approach',{waitUntil:'domcontentloaded'});
 await page.locator('.cta2 .button').click();
 await page.waitForURL('**/contact');
 assert.equal(await page.locator('.cta2').count(),0,'contact must hide the banner after client navigation');
 await page.goBack();
 await page.waitForURL('**/our-approach');
 assert.equal(await page.locator('.cta2').count(),1,'back navigation restores one banner');
 const noJs=await browser.newContext({javaScriptEnabled:false});
 const staticPage=await noJs.newPage();
 for(const route of ['/our-approach','/careers','/events','/services','/contact']){
  await staticPage.goto(origin+route,{waitUntil:'domcontentloaded'});
  assert.equal(await staticPage.locator('.cta2').count(),route==='/contact'?0:1,route+' server-rendered banner');
 }
 await noJs.close();
 assert.deepEqual(errors,[],'client navigation runtime errors');
 await fs.writeFile('test-results/unique-imagery/report.json',JSON.stringify({checks:report,assignments:[...assignments.values()],runtimeErrors:errors,clientNavigation:true,noJavaScript:true},null,2));
 console.log('Passed: 17 routes, desktop/mobile images and banners, unique photos, overflow, privacy/cookie accessibility, client/back navigation and no-JavaScript banner rendering.');
}finally{await browser.close();}
