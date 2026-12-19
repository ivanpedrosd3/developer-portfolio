import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {base,site,copy,links,languages} from '../src/content.js';
import {dashboardPreviews,previewCopy} from '../src/project-previews.js';
test('both languages cover the same published projects and contact channels',()=>{
 assert.deepEqual(languages,['en','pt']);assert.equal(copy.en.projects.length,7);
 for(const lang of languages){
 const c=copy[lang];assert.deepEqual(c.projects.map(p=>p.key),['whatsapp','pix','admin','lpr','n8n','marketplace','agent']);assert.deepEqual(c.projects.map(p=>p.url),[links.whatsapp,links.pix,links.admin,links.lpr,links.n8n,links.marketplace,links.agent]);assert.equal(c.projects.find(p=>p.key==='lpr').demoUrl,links.lprDemo);assert.equal(c.services.length,4);assert.equal(c.nav.length,4);assert.equal(c.skills.length,8);assert.ok(c.skills.some(([,technologies])=>technologies.includes("Android · iOS")));
 for(const p of c.projects){assert.ok(p.description.length>50);assert.ok(p.proof.length>10);}
 }
 assert.equal(copy.en.otherHref,base+'pt/');assert.equal(copy.pt.otherHref,base);
});
test('all destinations are explicit trusted public contact and HTTPS links',()=>{
 for(const [key,uri] of Object.entries(links)){const url=new URL(uri);if(key==='contactEmail'){assert.equal(uri,'mailto:ivanpedrosd3@gmail.com');continue;}assert.equal(url.protocol,'https:');assert.ok(['github.com','www.linkedin.com','ivanpedrosd3.github.io','wa.me'].includes(url.hostname));}
 assert.equal(links.contactWhatsApp,'https://wa.me/5575988377031');
});
test('two complete static documents include localized SEO, anchors and project links',()=>{
 for(const lang of languages){
 const path=lang==='en'?'dist/index.html':'dist/pt/index.html';
 const html=readFileSync(path,'utf8'),c=copy[lang];
 assert.match(html,/^<!doctype html>/);assert.ok(html.includes('<html lang="'+c.locale+'"'));
 assert.ok(html.includes('rel="canonical" href="'+(lang==='en'?site:site+'pt/')+'"'));
 for(const section of ['projects','services','about','contact']){assert.ok(html.includes('id="'+section+'"'));assert.ok(html.includes('href="#'+section+'"'));}
 for(const url of Object.values(links))assert.ok(html.includes(url));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.doesNotMatch(html,/<form\b|<iframe\b/);
 const assetUrl=filename=>base+filename+'?v='+createHash('sha256').update(readFileSync('dist/'+filename)).digest('hex').slice(0,12);
 assert.deepEqual([...html.matchAll(/<script\b[^>]*>/g)].map(m=>m[0]),['<script src="'+assetUrl('theme.js')+'">']);
 assert.ok(html.includes('class="theme-toggle"'));
 assert.ok(html.includes(c.contactEmail));assert.ok(html.includes(c.contactWhatsApp));
 assert.ok(html.includes('href="'+assetUrl('styles.css')+'"'));
 }
 assert.ok(existsSync('dist/theme.js'));assert.ok(existsSync('dist/.nojekyll'));assert.ok(existsSync('dist/styles.css'));assert.ok(existsSync('dist/licenses/react-family.txt'));
 const map=readFileSync('dist/sitemap.xml','utf8');assert.ok(map.includes(site+'pt/'));
});
test('no local demo URL or unfinished project advertised as a live service',()=>{
 for(const lang of languages){const html=readFileSync(lang==='en'?'dist/index.html':'dist/pt/index.html','utf8');assert.doesNotMatch(html,/localhost|127\.0\.0\.1|license-plate-recognition-demo/);assert.ok(html.includes(copy[lang].illustrative));}
});

test('real Fiat photograph and matching plate appear in both locales',()=>{
 for(const lang of languages){
  const html=readFileSync(lang==='en'?'dist/index.html':'dist/pt/index.html','utf8');
  assert.ok(html.includes(base+'images/fiat-plate.jpg'));
  assert.ok(html.includes('RIO2A19'));
  assert.doesNotMatch(html,/TST1A34|lpr-car|lpr-bumper/);
 }
 const photo=readFileSync('dist/images/fiat-plate.jpg');
 assert.equal(photo.readUInt16BE(0),0xffd8);
});

test('social shares use a dedicated portfolio cover instead of a project photo',()=>{
 const cover=site+'images/portfolio-social-v1.png';
 for(const lang of languages){
  const html=readFileSync(lang==='en'?'dist/index.html':'dist/pt/index.html','utf8');
  assert.ok(html.includes('<meta property="og:image" content="'+cover+'"/>'));
  assert.ok(html.includes('<meta property="og:image:width" content="1200"/>'));
  assert.ok(html.includes('<meta property="og:image:height" content="630"/>'));
  assert.ok(html.includes('<meta name="twitter:image" content="'+cover+'"/>'));
  assert.doesNotMatch(html,/<meta[^>]*(?:og:image|twitter:image)[^>]*fiat-plate/);
 }
 const png=readFileSync('dist/images/portfolio-social-v1.png');
 assert.equal(png.subarray(1,4).toString(),'PNG');
 assert.equal(png.readUInt32BE(16),1200);
 assert.equal(png.readUInt32BE(20),630);
});

test('new dashboard previews render localized HTML and preserve original screenshot assets',()=>{
 for(const [kind,locales] of Object.entries(dashboardPreviews)){
  assert.ok(existsSync('dist/images/'+kind+'-dashboard.png'));
  const numericValues=d=>d.metrics.map(([,v])=>v).filter(v=>typeof v==='number'||/^\d+$/.test(v));
  assert.deepEqual(numericValues(locales.en),numericValues(locales.pt));
  for(const lang of languages){
   const html=readFileSync(lang==='en'?'dist/index.html':'dist/pt/index.html','utf8');
   const cover=html.split('class="project-art localized-cover '+kind+'"')[1].split('class="project-body"')[0];
   const local=locales[lang],other=locales[lang==='en'?'pt':'en'];
   for(const label of [local.title,local.brand,local.category,local.description,...local.metrics.map(([name])=>name),...local.metrics.map(([,value])=>typeof value==='number'?new Intl.NumberFormat(lang==='pt'?'pt-BR':'en-US',{style:'currency',currency:'BRL'}).format(value):value),...local.sections,previewCopy[lang].badge,previewCopy[lang].caption,...(local.action?[local.action]:[])]){
    assert.ok(cover.includes(label),kind+' '+lang+' missing '+label);
   }
   assert.ok(!cover.includes(other.title));
   assert.doesNotMatch(cover,/<img/);
  }
 }
});

test('technical focus covers eight aligned skill groups in both locales',()=>{
 assert.deepEqual(copy.en.skills.map(([name])=>name),['Backend','Web & Mobile','Databases','Integrations','Automation & Messaging','AI & Computer Vision','Infrastructure & DevOps','Software Quality']);
 assert.deepEqual(copy.pt.skills.map(([name])=>name),['Backend','Web e mobile','Bancos de dados','Integrações','Automação e mensageria','IA e visão computacional','Infraestrutura e DevOps','Qualidade de software']);
 for(const lang of languages){
  const focus=copy[lang].skills.flat().join(' ');
  for(const skill of ['Express.js','HTML','CSS','SQL','n8n','RabbitMQ','Playwright','axe-core','Docker Compose','GitHub Actions','CI/CD','VPS','PM2'])assert.ok(focus.includes(skill),lang+' missing '+skill);
  const html=readFileSync(lang==='en'?'dist/index.html':'dist/pt/index.html','utf8');
  const section=html.split('class="skills"')[1].split('</section>')[0];
  assert.equal((section.match(/<dt>/g)||[]).length,8);
 }
});
