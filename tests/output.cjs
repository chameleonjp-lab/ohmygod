'use strict';
// Route the actual UI through both players. Compare the bytes of each word,
// not just whether play() was called. No microphone or audio device is needed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=require('./load.cjs');
const harness=fs.readFileSync(path.join(__dirname,'simulate.cjs'),'utf8').split(' function swipe(')[0].split('async function simulate(html,width=402,height=874,direct=false){')[1];
const boot=Function('html','width','height','direct','urls',harness.replace(/{createObjectURL:\(\)=> 'blob:clip'.*?\}/,'urls')+'return {el,win,doc,state,tick,starts,event,ev}');
const next=()=>new Promise(r=>setImmediate(r));
let files=0,words=0,examples=0,auto=0;
function open(){
 const urls=new Map();
 const u=boot(html,402,874,false,{
  createObjectURL:b=>{const key='blob:audio-'+(++files);urls.set(key,b);return key},
  revokeObjectURL:key=>assert(urls.delete(key))
 });
 const media=u.el('voicePlayer');
 media.canPlayType=()=> 'probably';
 media.play=async()=>{media.ended=false;media.paused=false;media.currentTime=0};
 u.win.navigator={audioSession:{type:'auto'}};
 return {...u,media,urls}
}
async function file(u,reference){
 await next();
 const r=u.state().run,player=u.media;
 assert(r?.media&&!r.wait&&r.speech);
 assert(!player.paused&&!player.muted);
 assert.equal(u.urls.size,1);
 const wav=Buffer.from(await u.urls.get(player.src).arrayBuffer());
 assert.equal(wav.toString('ascii',0,4),'RIFF');
 assert.equal(wav.toString('ascii',8,12),'WAVE');
 assert.equal(wav.readUInt32LE(24),24000);assert.equal(wav.length,wav.readUInt32LE(40)+44);
 assert.equal(r.notes.length,reference?.notes.length??r.notes.length);
 for(const [i,n] of r.notes.entries()){
  const other=reference?.notes[i]??n;
  assert.equal(n.time,other.time);
  const values=other.source?.buffer.data??other.data;
  const start=44+2*Math.round(24000*other.time);
  let peak=0;
  for(let k=0;k<values.length;k++){
   const x=wav.readInt16LE(start+k*2);
   peak=Math.max(peak,Math.abs(x));
   assert(Math.abs(x/32767-.79*values[k])<.00002)
  }
  assert(peak>1200);words++
 }
 return r
}
function finish(u){
 u.media.ended=true;u.tick(.035);assert(!u.state().run);assert(!u.urls.size)
}
(async()=>{
 const a=open(),b=open();
 for(let i=0;i<9;i++){
  if(i){
   a.el('next').click();b.el('next').click();
   assert(a.state().run.speech&&a.state().run.video);
   assert(a.state().run.notes.every(n=>n.env.sync.role===i));
   a.tick(9);b.tick(9)
  }
  a.el('listen').click();
  let sample=a.state().run;
  assert(sample.direct&&sample.notes.length===3&&sample.notes[0].time===0);
  a.tick(8);a.el('screen').click();
  const scene=a.state().run;
  assert(scene.video&&scene.notes.length===3&&scene.notes[0].time>0);
  assert(!a.state().parts.some(Boolean));a.tick(8);
  b.el('soundRoute').click();await file(b,sample);finish(b);
  b.el('screen').click();await file(b,scene);finish(b);
  for(const u of [a,b]){u.el('hear').click();u.el('direct').checked=true}
  for(let j=0;j<4;j++){
   for(const u of [a,b])u.el('samples').children[j].click();
   await file(b,a.state().run);examples++;
   a.tick(7);finish(b)
  }
  for(const u of [a,b])u.el('practice').click();
  b.el('soundRoute').click();b.tick(5)
 }
 assert.equal(examples,36);
 const u=open(),{el,state,ev,win,media,tick,event}=u;
 el('listen').click();
 assert.equal(win.navigator.audioSession.type,'playback');
 const first=state().ctx;
 Object.defineProperty(first,'currentTime',{value:0});
 tick(1.21);await file(u);assert.equal(first.state,'closed');finish(u);auto++;
 el('soundRoute').click();assert(!state().run.media);
 state().ctx.state='interrupted';tick(1);await file(u);finish(u);auto++;
 el('soundRoute').click();tick(6);ev.pagehide();
 assert.equal(win.navigator.audioSession.type,'auto');assert(!state().ctx);
 const saved=win.AudioContext;
 win.AudioContext=undefined;el('listen').click();await file(u);finish(u);auto++;
 // With no AudioContext, ensure a swipe still plays after release, and only
 // a completed phrase triggers the synchronized rerun.
 for(let i=0;i<3;i++){
  event('down',.18,.4);event('move',.3,.64,120);event('up',.75,.85,380);
  const r=await file(u);assert.equal(r.notes.length,1);assert.equal(r.notes[0].i,i);
  assert.deepEqual(r.notes[0].data,state().parts[i].data);
  if(i<2)finish(u);
  else{
   media.ended=true;tick(.02);tick(.305);await file(u);
   assert.equal(state().run.kind,'full');finish(u)
  }
 }
 win.AudioContext=saved;
 const playMedia=media.play;
 media.play=()=>Promise.reject(Error('blocked'));
 el('listen').click();await next();assert(!state().run.media&&state().run.notes.length===3);auto++;
 assert(!u.urls.size);tick(10);
 ev.pagehide();win.AudioContext=undefined;el('listen').click();await next();
 assert(!state().run&&!el('alert').hidden&&!u.urls.size);
 media.play=playMedia;
 el('soundRoute').click();await file(u);finish(u);
 // A late start from a cancelled playback must not replace a newer voice.
 let resume;
 media.play=()=>new Promise(ok=>resume=ok);
 el('listen').click();assert(state().run.wait);el('listen').click();assert(!state().run&&!u.urls.size);
 media.play=playMedia;el('listen').click();const latest=state().run;
 resume();await next();assert.equal(state().run,latest);finish(u);
 ev.pagehide();assert.equal(win.navigator.audioSession.type,'auto');
 console.log({scenes:9,examples,words,files,auto,stalePlayback:false})
})().catch(e=>{console.error(e);process.exitCode=1});
