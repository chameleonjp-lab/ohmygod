'use strict';
// Real pad handlers, controllable clocks. Record a premature stop even if
// another source for the same word happens to start a moment later.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const shared=fs.readFileSync(path.join(__dirname,'output.cjs'),'utf8').split('(async()=>{')[0];
const {open,next,file,finish}=Function('require','__dirname',shared+'return {open,next,file,finish}')(require,__dirname);
function setup(media=false){
 const u=open(),AC=u.win.AudioContext;
 u.el('liveVoice').checked=true;
 u.seen=[];u.cuts=[];
 if(media)u.win.AudioContext=undefined;
 else u.win.AudioContext=class extends AC{
  createBufferSource(){
   const source=super.createBufferSource(),start=source.start,stop=source.stop;
   source.start=t=>{
    start(t);
    const r=u.state().run;
    u.seen.push({solo:r.solo,source,t})
   };
   source.stop=t=>{
    if(!source.ended&&(t??this.currentTime)<source.end-1e-6)u.cuts.push(source);
    stop(t)
   };
   return source
  }
 };
 return u
}
function flick(u,dt){
 u.event('down',.12,.39);
 if(dt){u.tick(.018);u.event('move',.38,.78);u.tick(.022)}
 u.event('up',.75,.55);
 if(dt)u.tick(.009)
}
let lines=0,words=0,movies=0;
async function runMatrix(media){
 const u=setup(media),{el,tick,state}=u;
 for(let j=0;j<9;j++){
  if(j){el('next').click();if(media){await file(u);finish(u)}else tick(10)}
  for(let k=0;k<4;k++){
   for(const live of [true,false])for(const dt of [true,false]){
    el('liveVoice').checked=live;
    if(el('lessons').hidden)el('hear').click();
    el('direct').checked=true;el('samples').children[k].click();
    const demo=media?await file(u):state().run;
    if(media)finish(u);else tick(6);
    el('traceSample').click();u.seen.length=0;u.cuts.length=0;
    for(let i=0;i<3;i++){
     assert.equal(state().edit,i);flick(u,dt);
     assert.equal(state().run.solo,0);
     assert.equal(state().run.queue.length,i)
    }
    assert.equal(state().edit,-1);
    assert.match(el('listen').textContent,/停止/);
    for(let i=0;i<3;i++){
     const r=media?await file(u):state().run;
     assert.equal(r.solo,i);assert.equal(r.follow,i===2);
     assert.equal(r.notes.length,1);
     const n=r.notes[0],wanted=live?demo.notes[i].data:state().parts[i].data;
     assert.equal(n.i,i);assert.equal(n.env.sync.role,j);assert.equal(n.env.sync.source,k);
     assert.deepEqual((media?n.data:n.source.buffer.data).slice(),wanted.slice());
     if(media){
      const src=u.media.src;
      u.media.currentTime=r.until;tick(.043);
      assert(state().run===r&&u.urls.has(src)&&!u.media.paused);
      u.media.ended=true;tick(.015)
     }else{
      tick(n.source.end-r.ac.currentTime-.001);
      assert(r===state().run&&!n.source.stopped);tick(.002);assert(n.source.ended)
     }
     words++
    }
    tick(.25);assert.equal(state().run.solo,2);
    tick(.045);const film=media?await file(u):state().run;
    assert(film.video&&film.kind==='full'&&!film.take);
    assert.deepEqual(film.notes.map(n=>n.i),[0,1,2]);
    for(const n of film.notes)assert.deepEqual(n.data.slice(),state().parts[n.i].data.slice());
    if(media)finish(u);
    else{
     tick(10);
     assert.deepEqual(u.seen.map(t=>t.solo),[0,1,2,-1,-1,-1]);
     assert(u.seen.every(s=>s.source.ended));
     assert.equal(u.cuts.length,0)
    }
    assert(!state().run&&!u.urls.size);
    lines++;movies++
   }
  }
 }
 u.ev.pagehide()
}
async function interruptions(){
 for(const media of [true,false]){
  for(const action of ['listen','screen','undo','redo','hide','next']){
   const u=setup(media);
   for(let i=0;i<3;i++)flick(u,true);
   if(action==='hide')u.ev.pagehide();else u.el(action).click();
   await next();
   if(action==='next'){
    const r=u.state().run;
    assert(r.video&&r.notes.every(n=>n.env.sync.role===1));
    if(media)finish(u);else u.tick(10)
   }
   u.tick(2);await next();assert(!u.state().run&&!u.urls.size);
   if(action==='undo')assert.equal(u.state().edit,2);
   u.ev.pagehide()
  }
 }
 // A cancelled or stray second stroke must not truncate the first.
 for(const kind of ['tap','cancel','lost','unrelated']){
  const u=setup();flick(u,true);const first=u.state().run;
  u.event('down');u.tick(.021);
  if(kind==='tap')u.event('up');
  else if(kind==='lost')u.el('pad').listeners.lostpointercapture({pointerId:1});
  else{
   if(kind==='unrelated')u.event('up',.9,.5,40,{pointerId:2});
   u.event('cancel')
  }
  assert(first===u.state().run&&!u.state().drag&&u.state().edit===1);
  u.tick(1);assert(!u.cuts.length&&!u.state().run&&u.seen.length===1)
 }
 // The next finger may remain on the pad while the earlier word ends.
 const h=setup();flick(h,true);h.event('down');h.tick(.25);h.tick(.6);h.tick(.1);
 assert(h.state().drag&&h.state().run?.solo===1);
 h.tick(1.5);h.event('up');h.tick(2);
 assert.deepEqual(h.seen.map(s=>s.solo),[0,1]);assert(!h.cuts.length);
 // A stalled first output may be replaced once. Keep the waiting words.
 const v=setup();for(let i=0;i<3;i++)flick(v,true);
 v.state().run.ac.state='interrupted';v.tick(1.3);
 for(let i=0;i<3;i++){
  const r=await file(v);assert.equal(r.solo,i);
  assert(r.notes[0].env.sync.untuned);
  v.media.ended=true;v.tick(.02)
 }
 v.tick(.35);assert((await file(v)).video);finish(v);
 // An old asynchronous start cannot resurrect the queue after undo.
 const w=setup(true);let release;
 w.media.play=()=>new Promise(resolve=>{w.media.paused=false;release=resolve});
 for(let i=0;i<3;i++)flick(w,true);
 w.el('undo').click();release();await next();w.tick(5);
 assert(!w.state().run&&!w.urls.size&&w.state().edit===2)
}
(async()=>{
 await interruptions();await runMatrix(false);await runMatrix(true);
 console.log({lines,words,movies,interruptions:19})
})().catch(e=>{console.error(e);process.exitCode=1});
