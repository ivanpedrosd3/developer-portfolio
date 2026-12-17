import {mkdir,writeFile,copyFile,cp,rm,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {renderDocument} from '../.build/render.js';
import {site} from '../src/content.js';
await rm('dist',{recursive:true,force:true});
await mkdir('dist/pt',{recursive:true});
await cp('public','dist',{recursive:true});
await copyFile('src/styles.css','dist/styles.css');
// Keep stable paths available for previously cached HTML, but give new pages
// content-specific URLs so the browser cannot reuse mismatched asset bytes.
const assets={};
for(const [key,filename] of [['css','styles.css'],['theme','theme.js']]){
  const contents=await readFile('dist/'+filename);
  const hash=createHash('sha256').update(contents).digest('hex').slice(0,12);
  assets[key]=filename+'?v='+hash;
}
await writeFile('dist/index.html',renderDocument('en',assets));
await writeFile('dist/pt/index.html',renderDocument('pt',assets));
await writeFile('dist/.nojekyll','');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n');
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+site+'</loc></url><url><loc>'+site+'pt/</loc></url></urlset>\n');
console.log('Rendered EN and PT-BR static pages with a standalone theme toggle.');
