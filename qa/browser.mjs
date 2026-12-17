import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {base,links} from '../src/content.js';
assert.equal(process.env.GITHUB_ACTIONS,'true','Browser checks run in isolated GitHub Actions; do not open local Chrome without the shared lock.');
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:3003';
const axeSource=await readFile(new URL('../node_modules/axe-core/axe.min.js',import.meta.url),'utf8');
const browser=await chromium.launch({headless:true});
await mkdir('artifacts',{recursive:true});
try{
 const context=await browser.newContext({viewport:{width:1440,height:1050},javaScriptEnabled:true});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const lang of ['en','pt']){
  const route=base+(lang==='pt'?'pt/':'');
  const response=await page.goto(origin+route);assert.equal(response.status(),200);
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'en':'pt-BR');
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.project-card').count(),4);
  assert.deepEqual(await page.locator('.project-link').evaluateAll(elements=>elements.map(e=>e.href)),[links.whatsapp,links.pix,links.admin,links.lpr]);
  assert.equal(await page.locator('.demo-link').count(),1);
  assert.equal(await page.locator('.demo-link').getAttribute('href'),links.lprDemo);
  const photo=page.locator('.lpr-photo');
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate(img=>img.decode());
  assert.equal(await photo.evaluate(img=>img.naturalWidth),639);
  assert.equal(await page.locator('.lpr-result strong').textContent(),'RIO2A19');
  await page.evaluate(axeSource);
  const check=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
  console.log('AXE '+lang+' '+JSON.stringify({violations:check.violations.map(x=>({id:x.id,targets:x.nodes.map(n=>n.target)})),incomplete:check.incomplete.map(x=>({id:x.id,targets:x.nodes.map(n=>n.target)})),passes:check.passes.length}));
  assert.equal(check.violations.length,0,'Axe violations');assert.equal(check.incomplete.length,0,'Axe incomplete findings');
  for(const width of [320,390,768,1160,1440]){
   await page.setViewportSize({width,height:900});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
   assert.equal(overflow,false,'Horizontal overflow '+lang+' '+width);
   const layout=await page.evaluate(()=>{
    const bounds=selector=>document.querySelector(selector).getBoundingClientRect();
    const scene=bounds('.lpr-scene'),photo=bounds('.lpr-photo'),result=bounds('.lpr-result'),cover=bounds('.project-art.lpr'),admin=bounds('.project-art.admin');
    const contained=(inner,outer)=>inner.left>=outer.left-1&&inner.right<=outer.right+1&&inner.top>=outer.top-1&&inner.bottom<=outer.bottom+1;
    return {photoContained:contained(photo,scene)&&contained(photo,cover),resultContained:contained(result,cover),separated:photo.right<=result.left+1||photo.bottom<=result.top+1,photoHeight:photo.height,coverHeight:cover.height,coverHeightDifference:Math.abs(cover.height-admin.height),aspectRatio:photo.width/photo.height};
   });
   assert.ok(layout.photoContained&&layout.resultContained&&layout.separated,'Plate card art exceeds its allocated grid or overlaps '+lang+' '+width);
   assert.ok(layout.photoHeight>0&&layout.photoHeight<=185,'Plate photograph height '+lang+' '+width);
   assert.ok(Math.abs(layout.aspectRatio-639/478)<.025,'Plate photograph distorted '+lang+' '+width);
   if(width>680){assert.ok(layout.coverHeightDifference<1,'Adjacent covers are misaligned '+lang+' '+width);assert.ok(layout.coverHeight<320,'Desktop cover unexpectedly tall '+lang+' '+width);}
   console.log('PASS: '+lang+' reflow and plate photo geometry '+width);
   if([390,1440].includes(width))await page.screenshot({path:'artifacts/'+lang+'-'+width+'.png',fullPage:true});
  }
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false,'200% text resize');
  await page.evaluate(()=>{document.documentElement.style.removeProperty('font-size');});
  await page.addStyleTag({content:'*{line-height:1.5 !important;letter-spacing:.12em !important;word-spacing:.16em !important} p{margin-bottom:2em !important}'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false,'WCAG spacing overflow');
  await page.reload();await page.keyboard.press('Tab');assert.ok(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),'Skip link not focused');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement?.id),'content');
  await page.locator('nav a[href="#projects"]').click();assert.equal(new URL(page.url()).hash,'#projects');
  await page.locator('.lang-switch a[lang="'+(lang==='en'?'pt-BR':'en')+'"]').click();assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'pt-BR':'en');
  console.log('PASS: '+lang+' language, links, keyboard skip, text resize and spacing');
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
