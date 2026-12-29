'use strict';
// Exercise the real pad handlers and real recording buffers with a controllable
// audio clock. A live word may span pointerup, but must never begin twice.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const shared=fs.readFileSync(path.join(__dirname,'output.cjs'),'utf8').split('(async()=>{')[0];
const {open,next}=Function('require','__dirname',shared+'return {open,next}')(require,__dirname);
function ready(){
 const u=open();
 u.el('liveVoice').checked=true;
 const AC=u.win.AudioContext;
 u.win.AudioContext=class extends AC{
  createBufferSource(){
   const s=super.createBufferSource();
   s.playbackRate={changes:[],setTargetAtTime(rate){this.changes.push(rate)}};
   return s
  }
 };
 return u
}
async function exercise(){
 const u=ready(),{el,event,state,tick,starts}=u;
 let words=0,movies=0;
 for(let j=0;j<9;j++){
  if(j){el('next').click();tick(10)}
  for(let take=0;take<4;take++){
   if(el('lessons').hidden)el('hear').click();
   el('direct').checked=true;el('samples').children[take].click();
   const demo=state().run;
   tick(4);el('traceSample').click();
   for(let i=0;i<3;i++){
    const before=starts.length;
    event('down',.14,.35);assert.equal(starts.length,before);
    event('move',.39,.79,52);
    const r=state().run,n=r.notes[0],s=n.source;
    assert(r.live&&state().drag.preview===r&&!r.media);assert(!s.loop);
    assert.equal(n.i,i);assert.equal(n.data.sync.role,j);assert.equal(n.data.sync.source,take);
    assert.deepEqual(s.buffer.data,demo.notes[i].source.buffer.data);
    event('move',.7,.21,115);
    const change=s.playbackRate.changes;
    assert(change[0]>change.at(-1)&&change.every(v=>v>.93&&v<1.07));
    const slow=(j+take+i)%2===0;
    tick(slow?.92:.09);
    assert.equal(Boolean(s.ended),slow);
    event('up',.76,.43);assert.equal(starts.length,before+1,'replayed on lift');
    if(!slow)assert(!s.stopped&&state().run===r,'lost the tail');
    if(i<2){tick(2);assert(!state().run);assert.equal(starts.length,before+1)}
    else{
     if(!s.ended)tick(1);
     tick(.31);
     const full=state().run;
     assert(full?.kind==='full'&&full.video);
     assert.equal(starts.length,before+4);
     for(const [k,note] of full.notes.entries()){
      assert.equal(note.data.sync.source,take);assert.equal(note.data.sync.role,j);
      assert.deepEqual(note.source.buffer.data,state().parts[k].data.slice())
     }
     movies++;tick(7)
    }
    words++
   }
  }
 }
 for(const reason of ['cancel','hidden','off','blur','stale']){
  const v=ready();
  v.event('down');v.tick(.189);assert.equal(v.starts.length,0);
  v.tick(.003);const n=v.state().run.notes[0];
  if(reason==='cancel'||reason==='stale')v.event('cancel');
  if(reason==='hidden'){v.doc.hidden=true;v.ev.visibilitychange()}
  if(reason==='off')v.el('liveVoice').onchange();
  if(reason==='blur')v.ev.blur();
  assert(!v.state().run&&!v.state().drag&&n.source.stopped);
  if(reason==='stale'){
   v.event('down');v.event('move',.45,.54,100);
   assert.notEqual(v.state().run.notes[0],n);assert.equal(n.source.onended,null)
  }
  v.ev.pagehide()
 }
 const fast=ready();
 fast.event('down');fast.event('up',.2,.25,32);assert.equal(fast.starts.length,0);
 fast.event('down');fast.event('up',.76,.44,33);assert.equal(fast.starts.length,1);
 assert(!fast.state().run.live);fast.tick(1);
 // A browser can keep resume pending until the first real lift.
 const first=ready(),Base=first.win.AudioContext;
 let lifted=false;const pending=[];
 first.win.AudioContext=class extends Base{
  constructor(){super();this.state='suspended'}
  resume(){
   if(!lifted)return new Promise(ok=>pending.push(ok));
   this.state='running';for(const ok of pending)ok();return Promise.resolve()
  }
 };
 first.event('down');first.event('move',.6,.44,74);assert.equal(first.starts.length,0);
 lifted=true;first.event('up',.83,.71,141);await next();
 assert.equal(first.starts.length,1);assert(first.state().run.notes[0].source);
 first.tick(1);assert(!first.state().run);
 console.log({words,movies,stops:5,tap:true,fast:true,resumeOnLift:true})
}
exercise().catch(e=>{console.error(e);process.exitCode=1});
