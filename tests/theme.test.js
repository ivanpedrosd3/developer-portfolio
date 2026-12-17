import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../public/theme.js', import.meta.url), 'utf8');
const key = 'developer-portfolio-theme';

function simulate({saved=null,dark=false,blocked=false}={}) {
  const root = {dataset:{}};
  const listeners = {},buttonListeners={},windowListeners={},systemListeners={};
  const button={hidden:true,attributes:{},setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,fn){buttonListeners[k]=fn;}};
  const meta={setAttribute(k,v){this[k]=v;}};
  const media={matches:dark,addEventListener(k,fn){systemListeners[k]=fn;}};
  const storage={
    getItem(k){assert.equal(k,key);if(blocked)throw Error('Storage blocked');return saved;},
    setItem(k,v){assert.equal(k,key);if(blocked)throw Error('Storage blocked');saved=v;}
  };
  const document={documentElement:root,querySelector(selector){return selector==='.theme-toggle'?button:meta;},addEventListener(k,fn){listeners[k]=fn;}};
  const window={localStorage:storage,matchMedia(){return media;},addEventListener(k,fn){windowListeners[k]=fn;}};
  runInNewContext(source,{document,window});
  const initial=root.dataset.theme;
  listeners.DOMContentLoaded();
  return {root,button,meta,initial,click:()=>buttonListeners.click(),saved:()=>saved,system(value){media.matches=value;systemListeners.change();},storage(value){saved=value;windowListeners.storage({key,newValue:value});}};
}

test('theme follows operating system before first paint and responds to changes',()=>{
 const app=simulate({dark:true});
 assert.equal(app.initial,'dark');
 assert.equal(app.button.hidden,false);
 assert.equal(app.button.attributes['aria-pressed'],'true');
 assert.equal(app.meta.content,'#101b19');
 app.system(false);
 assert.equal(app.root.dataset.theme,'light');
 assert.equal(app.button.attributes['aria-pressed'],'false');
 assert.equal(app.meta.content,'#f6f5ef');
});
test('manual choice overrides system and is restored when loading another page',()=>{
 const app=simulate();
 app.click();
 assert.equal(app.root.dataset.theme,'dark');
 assert.equal(app.saved(),'dark');
 assert.equal(app.button.attributes['aria-pressed'],'true');
 app.system(false);
 assert.equal(app.root.dataset.theme,'dark');
 const next=simulate({saved:app.saved(),dark:false});
 assert.equal(next.initial,'dark');
 next.click();
 assert.equal(next.saved(),'light');
 assert.equal(next.root.dataset.theme,'light');
});
test('invalid preference and blocked storage are safe',()=>{
 const app=simulate({saved:'invalid',dark:true});
 assert.equal(app.initial,'dark');
 const blocked=simulate({blocked:true});
 blocked.click();
 assert.equal(blocked.root.dataset.theme,'dark');
 assert.equal(blocked.button.attributes['aria-pressed'],'true');
});
test('theme choice synchronizes across tabs and handles removal',()=>{
 const app=simulate({dark:false});
 app.storage('dark');
 assert.equal(app.root.dataset.theme,'dark');
 app.storage(null);
 assert.equal(app.root.dataset.theme,'light');
});
