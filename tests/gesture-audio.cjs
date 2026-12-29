'use strict';
// Test the media route without microphone, network, or device permissions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const shared=fs.readFileSync(path.join(__dirname,'output.cjs'),'utf8').split('(async()=>{')[0];
const {open,next,file,finish}=Function('require','__dirname',shared+'return {open,next,file,finish}')(require,__dirname);
function fallback(){
 const u=open();
 u.el('liveVoice').checked=true;
 u.media.preload='none';
 u.win.AudioContext=undefined;
 return u
}
async function start(u){
 u.event('down',.12,.34);
 assert(!u.state().drag.monitor.playing&&u.media.muted);
 u.event('move',.38,.72,80);
 await next();
 const a=u.state().drag;
 assert(a.monitor.media&&a.monitor.playing&&a.fileWorked);
 assert(!u.media.paused&&u.media.volume>0&&u.media.playbackRate>0);
 assert.equal(u.urls.size,1);
 const wav=Buffer.from(await u.urls.get(u.media.src).arrayBuffer());
 assert.equal(wav.toString('ascii',0,4),'RIFF');
 let peak=0;
 for(let i=44;i<Math.min(44+2*24000*.18,wav.length);i+=2)peak=Math.max(peak,Math.abs(wav.readInt16LE(i)));
 assert(peak>700,'nonzero vowel within first 180 ms');
 const speed=u.media.playbackRate;
 u.event('move',.53,.15,175);assert.notEqual(u.media.playbackRate,speed);
 return u.media.src
}
(async()=>{
 let gestures=0,films=0;
 const u=fallback(),{el,event,tick,state,media,ev}=u;
 for(let i=0;i<9;i++){
  assert.equal(state().which,i);
  for(let j=0;j<4;j++){
   if(el('lessons').hidden)el('hear').click();
   el('direct').checked=true;el('samples').children[j].click();
   const sample=await file(u);finish(u);el('traceSample').click();
   for(let k=0;k<3;k++){
    const old=await start(u);gestures++;
    assert.equal(state().drag.version,j);
    event('up',.74,.48,337);
    const r=await file(u);
    assert(!u.urls.has(old));assert.equal(media.volume,1);assert.equal(media.playbackRate,1);
    assert.equal(r.notes[0].i,k);assert.equal(r.notes[0].env.sync.role,i);
    assert.equal(r.notes[0].env.sync.source,j);
    // Some players report duration before finishing the device buffer.
    media.currentTime=r.until;tick(.035);assert.equal(state().run,r);
    if(k<2)finish(u);
    else{
     media.ended=true;tick(.02);tick(.24);assert.equal(state().run,r);
     tick(.08);const movie=await file(u);
     assert(movie.video&&movie.kind==='full'&&!movie.take);
     assert(movie.notes.every(n=>n.env.sync.source===j));
     assert.equal(movie.notes[0].time,sample.take.lead);films++;
     finish(u)
    }
   }
  }
  if(i<8){el('next').click();await file(u);finish(u)}
 }
 await next();ev.pagehide();assert.equal(u.urls.size,0);
 const tap=fallback();
 tap.event('down');await next();
 assert(tap.media.muted&&!tap.state().drag.monitor.playing);
 tap.event('up',.2,.25,65);await next();
 assert(tap.media.paused&&!tap.state().run&&!tap.urls.size);
 tap.ev.pagehide();
 for(const reason of ['cancel','hidden','stale','off']){
  const v=fallback();
  if(reason==='off'){
   v.el('liveVoice').checked=false;
   v.event('down');v.event('move',.6,.7,150);
   assert(!v.state().drag.monitor);assert.equal(v.urls.size,0);
   v.event('up',.68,.7,340);await file(v);finish(v)
  }else if(reason==='stale'){
   let release;
   const player=v.media.play;
   v.media.play=()=>new Promise(resolve=>release=resolve);
   v.event('down');v.event('move',.55,.4,87);
   v.event('cancel');v.media.play=player;
   const src=await start(v);release();await next();assert.equal(v.media.src,src);
   v.event('cancel')
  }else{
   await start(v);
   if(reason==='hidden'){v.doc.hidden=true;v.ev.visibilitychange()}
   else v.event('cancel')
  }
  v.ev.pagehide();await next();
  assert(v.media.paused&&!v.urls.size&&!v.state().drag&&!v.state().run)
 }
 console.log({gestures,films,regressions:5})
})().catch(e=>{console.error(e);process.exitCode=1});
