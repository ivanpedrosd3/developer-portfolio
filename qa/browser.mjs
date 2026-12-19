import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {base,links} from '../src/content.js';
import {dashboardPreviews,previewCopy} from '../src/project-previews.js';
assert.equal(process.env.GITHUB_ACTIONS,'true','Browser checks run in isolated GitHub Actions; do not open local Chrome without the shared lock.');
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:3003';
const axeSource=await readFile(new URL('../node_modules/axe-core/axe.min.js',import.meta.url),'utf8');
const browser=await chromium.launch({headless:true});
await mkdir('artifacts',{recursive:true});
try{
 const context=await browser.newContext({viewport:{width:1440,height:1050},javaScriptEnabled:true,colorScheme:'light'});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const lang of ['en','pt']){
  const route=base+(lang==='pt'?'pt/':'');
  await page.setViewportSize({width:1440,height:1050});
  const response=await page.goto(origin+route);assert.equal(response.status(),200);
  assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'en':'pt-BR');
  assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.project-card').count(),7);
  assert.deepEqual(await page.locator('.contact-actions a').evaluateAll(elements=>elements.map(e=>e.getAttribute('href'))),[links.contactWhatsApp,links.contactEmail,links.linkedin,links.github]);
  assert.deepEqual(await page.locator('.project-link').evaluateAll(elements=>elements.map(e=>e.href)),[links.whatsapp,links.pix,links.admin,links.lpr,links.n8n,links.marketplace,links.agent]);
  assert.equal(await page.locator('.demo-link').count(),1);
  assert.equal(await page.locator('.demo-link').getAttribute('href'),links.lprDemo);
  const verifyPreviews=async(locale)=>{
   assert.equal(await page.locator('.localized-cover').count(),3);
   for(const [kind,locales] of Object.entries(dashboardPreviews)){
    const cover=page.locator('.localized-cover.'+kind),d=locales[locale];
    assert.equal(await cover.locator('.preview-title').textContent(),d.title);
    assert.deepEqual(await cover.locator('.preview-metric span').allTextContents(),d.metrics.map(([label])=>label));
    const currency=new Intl.NumberFormat(locale==='pt'?'pt-BR':'en-US',{style:'currency',currency:'BRL'});
    assert.deepEqual(await cover.locator('.preview-metric strong').allTextContents(),d.metrics.map(([,value])=>typeof value==='number'?currency.format(value):value));
    assert.equal(await cover.locator('.preview-badge').textContent(),previewCopy[locale].badge);
    assert.equal(await cover.locator('.art-caption').textContent(),previewCopy[locale].caption);
    assert.deepEqual(await cover.locator('.preview-sections>div').allTextContents(),d.sections);
   }
  };
  await verifyPreviews(lang);
  const photo=page.locator('.lpr-photo');
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate(img=>img.decode());
  assert.equal(await photo.evaluate(img=>img.naturalWidth),639);
  assert.equal(await page.locator('.lpr-result strong').textContent(),'RIO2A19');
  const toggle=page.locator('.theme-toggle');
  await toggle.waitFor({state:'visible'});
  const verifyThemeControl=async()=>{
   const box=await toggle.boundingBox();
   const icon=await page.locator('.theme-icon').boundingBox();
   assert.ok(box&&box.width>=44&&box.height>=44,'Theme toggle is visible and touch-sized');
   assert.ok(icon&&icon.width>=12&&icon.height>=12,'Theme icon is visible');
   const dark=await toggle.getAttribute('aria-pressed')==='true';
   assert.equal(await page.locator('.theme-moon').isVisible(),!dark,'Moon indicates dark mode action');
   assert.equal(await page.locator('.theme-sun').isVisible(),dark,'Sun indicates light mode action');
   const langs=await page.locator('.lang-switch').boundingBox();
   assert.ok(langs&&Math.abs(langs.y+langs.height/2-box.y-box.height/2)<1,'Theme toggle aligns with language switch');
  };
  await verifyThemeControl();
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  await page.emulateMedia({colorScheme:'dark'});
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await toggle.focus();
  await page.keyboard.press('Space');
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  await toggle.click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.reload();
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor),'rgb(16, 27, 25)');
  await page.goto(origin+base+(lang==='pt'?'':'pt/'));
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','Theme persists across languages');
  await page.goto(origin+route);
  for(const theme of ['dark','light']){
  if(await page.locator('html').getAttribute('data-theme')!==theme) await toggle.click();
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate(img=>img.decode());
  await page.evaluate(axeSource);
  const check=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
  console.log('AXE '+lang+' '+theme+' '+JSON.stringify({violations:check.violations.map(x=>({id:x.id,targets:x.nodes.map(n=>n.target)})),incomplete:check.incomplete.map(x=>({id:x.id,targets:x.nodes.map(n=>n.target)})),passes:check.passes.length}));
  assert.equal(check.violations.length,0,'Axe violations');assert.equal(check.incomplete.length,0,'Axe incomplete findings');
  for(const width of [320,390,768,1160,1440]){
   await page.setViewportSize({width,height:900});
   await verifyThemeControl();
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
   const previews=await page.locator('.localized-preview').evaluateAll(nodes=>nodes.map(el=>({fits:el.scrollWidth<=el.clientWidth+1&&el.scrollHeight<=el.clientHeight+1,contained:[...el.querySelectorAll('.preview-metric,.preview-title,.preview-sections>div')].every(child=>{const r=child.getBoundingClientRect(),p=el.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1&&r.top>=p.top-1&&r.bottom<=p.bottom+1;})})));
   assert.ok(previews.every(p=>p.fits&&p.contained),'Localized preview overflow '+lang+' '+width);
   console.log('PASS: '+lang+' reflow and plate photo geometry '+width);
   if([390,1440].includes(width))await page.screenshot({path:'artifacts/'+lang+'-'+theme+'-'+width+'.png',fullPage:true});
  }
  }
  await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false,'200% text resize');
  await page.evaluate(()=>{document.documentElement.style.removeProperty('font-size');});
  await page.addStyleTag({content:'*{line-height:1.5 !important;letter-spacing:.12em !important;word-spacing:.16em !important} p{margin-bottom:2em !important}'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth),false,'WCAG spacing overflow');
  await page.reload();await page.keyboard.press('Tab');assert.ok(await page.locator('.skip-link').evaluate(e=>e===document.activeElement),'Skip link not focused');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement?.id),'content');
  await page.locator('nav a[href="#projects"]').click();assert.equal(new URL(page.url()).hash,'#projects');
  await page.locator('.lang-switch a[lang="'+(lang==='en'?'pt-BR':'en')+'"]').click();assert.equal(await page.locator('html').getAttribute('lang'),lang==='en'?'pt-BR':'en');
  await verifyPreviews(lang==='en'?'pt':'en');
  console.log('PASS: '+lang+' language, links, keyboard skip, text resize and spacing');
  await page.evaluate(()=>window.localStorage.removeItem('developer-portfolio-theme'));
  await page.emulateMedia({colorScheme:'light'});
 }
 const noScript=await browser.newContext({javaScriptEnabled:false,colorScheme:'dark',viewport:{width:390,height:900}});
 const noScriptPage=await noScript.newPage();
 await noScriptPage.goto(origin+base+'pt/');
 assert.equal(await noScriptPage.locator('.theme-toggle').isVisible(),false);
 assert.equal(await noScriptPage.locator('html').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(16, 27, 25)');
 await noScript.close();
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
