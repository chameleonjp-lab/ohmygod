'use strict';
// Advance the voice clock without giving 3D another frame. Short words can
// start and finish within this interval on a busy display.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const shared=fs.readFileSync(path.join(__dirname,'output.cjs'),'utf8').split('(async()=>{')[0];
const {open,next}=Function('require','__dirname',shared+'return {open,next}')(require,__dirname);
async function check(media){
 const u=open(),{el,win,state,tick}=u;
 if(media)win.AudioContext=undefined;
 let t=0,id=0,shown=0,lines=0;
 const pending=new Map();
 win.setTimeout=(fn,ms)=>{
  assert(ms>=1&&Number.isFinite(ms));pending.set(++id,{at:t+ms,fn});assert.equal(pending.size,1);
  return id
 };
 win.clearTimeout=key=>pending.delete(key);
 const advance=ms=>{
  const end=t+ms;
  while(pending.size){
   const [key,task]=pending.entries().next().value;
   if(task.at>end)break;
   t=task.at;pending.delete(key);
   if(media)u.media.currentTime=t/1000;
   task.fn()
  }
  t=end;
  if(media)u.media.currentTime=t/1000
 };
 for(let scene=0;scene<9;scene++){
  if(scene){el('next').click();el('screen').click()}
  el('hear').click();el('direct').checked=false;
  for(const opt of el('samples').children){
   t=0;opt.click();await next();
   const r=state().run;
   assert(r.video&&r.speech&&!r.wait);
   if(!media)Object.defineProperty(r.ac,'currentTime',{configurable:true,get:()=>t/1000});
   for(const n of r.notes){
    advance((n.time+r.begin+n.dur*.45)*1000-t);
    assert(!el('cap').hidden,'caption missing without a rendering callback');
    assert.equal(el('cap').textContent,['Oh','My','God!'][n.i]);shown++
   }
   advance(2000);assert(el('cap').hidden);assert.equal(pending.size,0);
   el('screen').click();assert(!state().run);
   // A blocked main thread also delays setTimeout. Skip more than a
   // syllable, then check the whole phrase and immediate cancellation.
   t=0;opt.click();await next();
   const slow=state().run;
   if(!media)Object.defineProperty(slow.ac,'currentTime',{configurable:true,get:()=>t/1000});
   const first=slow.notes[0];
   // A long frame just before the first syllable can swallow the
   // entire line. A slow display should already have its transcript.
   t=(slow.begin+Math.max(0,first.time-.65))*1000;
   if(media)u.media.currentTime=t/1000;
   slow.lastTick=-1000;tick(.21);
   assert.equal(el('cap').textContent,'Oh My God!');
   assert(!el('cap').hidden&&slow.phrase);
   t=(slow.begin+first.time+first.dur+.04)*1000;
   if(media)u.media.currentTime=t/1000;
   slow.lastTick=-1000;
   tick(.21);
   assert.equal(el('cap').textContent,'Oh My God!');
   assert(!el('cap').hidden&&slow.phrase);lines++;
   el('screen').click();
   assert.equal(pending.size,0);assert(el('cap').hidden)
  }
  el('hear').click();
  el('screen').click();await next();
  const old=[...pending.values()][0];assert(old);
  el('screen').click();assert.equal(pending.size,0);
  old.fn();assert(el('cap').hidden);assert.equal(pending.size,0);
  tick(.005);
 }
 assert.equal(shown,108);
 assert.equal(lines,36);return {shown,lines}
}
(async()=>{console.log({web:await check(false),media:await check(true)})})().catch(e=>{console.error(e);process.exitCode=1});
