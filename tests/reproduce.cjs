'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=require('./load.cjs');
const harness=fs.readFileSync(path.join(__dirname,'simulate.cjs'),'utf8').split(' function swipe(')[0].split('async function simulate(html,width=402,height=874,direct=false){')[1];
const open=Function('html','width','height','direct',harness.replace('direct?"#voices":""','direct').replace('ctx,picks,timeMovie','ctx,picks,timeMovie,study')+'return {state,el,tick,event,advance:ms=>{clock+=ms/1000}}');
function choose(ui,i){
 const {el,state}=ui;
 if(el('lessons').hidden)el('hear').click();
 el('direct').checked=true;el('samples').children[i].click();
 const demo=state().run;assert(demo.direct&&!demo.inhale);
 // Check the actual rendered word against the requested performance.
 // Comparing a swipe only with the demo would miss the same bug in both.
 assert.equal(demo.take.source,i);
 for(const n of demo.notes){
  assert(n.env.sync.untuned);assert.equal(n.env.sync.source,i);assert.equal(n.env.sync.role,state().which)
 }
 el('traceSample').click();
 assert.equal(state().study,demo.take);assert(!state().parts.some(Boolean));
 return demo
}
function input(ui,demo,k,mode){
 const {el,event,advance,tick,state}=ui;
 const [d,a,b,c]=demo.take.words[k],ms=d*1000;
 const width=.035+.52*(.30+.92*ms/(ms+550));
 const r=el('pad').getBoundingClientRect();
 const speed=mode==='slow'?2:1,late=['stall','hold','off','no-stall','reverse'].includes(mode);
 el('alignLength').checked=late&&mode!=='off';el('halfTime').checked=mode==='slow';
 function move(t,u,name='move'){
  const x=.064+u*width,y=u<=.5?a+(b-a)*2*u:b+(c-b)*(2*u-1);
  event(name,Math.round(x*r.width)/r.width,Math.round(y*r.height)/r.height,t)
 }
 const n=late?15:Math.round(ms*speed*.06),end=late&&mode!=='hold'?.85:1;
 move(0,0,'down');assert.equal(state().drag.version,demo.take.source);
 for(let j=1;j<=(late?n:n-1);j++){
  const u=j*end/n;
  move(ms*u*speed,u*(mode==='reverse'?1.34:1))
 }
 if(late&&mode!=='no-stall'){advance(ms+180);move(0,1,'up')}
 else move(ms*speed+(late?180:0),1,'up');
 const p=state().parts[k],expected=demo.notes[k];
 assert(p&&!p.model&&!p.fx&&p.data.every(Number.isFinite));assert.equal(p.source,demo.take.source);
 assert.equal(p.data.sync.role,state().which);assert.equal(p.data.sync.source,demo.take.source);
 if(late&&mode!=='stall')assert.equal(p.dur,Math.min(1.36,(Math.round(ms)+180)/1000),mode);
 else{
  assert.equal(p.dur,d);
  if(!late){
   assert.equal(p.data.sync.source,expected.env.sync.source);
   assert(p.data.sync.untuned,[state().which,demo.take.source,k,p.energy,mode].join('/'));
   assert.deepEqual(p.data.slice(),expected.source.buffer.data);
   assert(Math.abs(p.energy-.52)<=.011);
   for(let j=0;j<p.curve.length;j++){
    const u=j/(p.curve.length-1),y=u<.5?a+(b-a)*2*u:b+(c-b)*(2*u-1);
    assert(Math.abs(p.curve[j]-y)<.05)
   }
  }
 }
 tick(2)
}
function freeInput(){
 const {el,state,event,tick}=open(html,402,874,'');
 let lines=0;
 for(let j=0;j<9;j++){
  if(j){el('next').click();tick(8)}
  assert.equal(state().which,j);
  for(const [first,durations] of [[-1,[400,400,400]],[-1,[190,1360,190]],[2,[1360,190,1360]]]){
   if(state().parts.some(Boolean))el('redo').click();
   el('baseTake').value=String(first);
   const take=Math.max(0,first);
   for(const [k,ms] of durations.entries()){
    if(k)assert.equal(el('baseTake').value,'-1');
    event('down',.1,.35);assert.equal(state().drag.version,take);
    event('move',.27,.5,ms/2);event('up',.6,.76,ms);
    const p=state().parts[k];
    assert.equal(p.data.sync.source,take);assert.equal(p.data.sync.role,j);
    assert(p.data.every(Number.isFinite)&&p.data.some(v=>Math.abs(v)>.08));
    tick(2)
   }
   tick(.31);
   const r=state().run;
   assert(r.video&&r.kind==='full'&&r.notes.length===3);
   assert(r.notes.every(n=>n.env.sync.source===take&&n.env.sync.role===j));lines++
  }
 }
 return lines
}
if(require.main===module){
 let words=0;
 for(const [w,h] of [[320,568],[390,844],[402,874],[430,932]]){
  const ui=open(html,w,h,'#voices');
  for(let j=0;j<9;j++){
   assert.equal(ui.state().which,j);
   for(let i=0;i<4;i++){
    const demo=choose(ui,i);
    for(let k=0;k<3;k++){input(ui,demo,k,w===320?'slow':'normal');words++}
    assert(ui.state().parts.every(Boolean));assert(!ui.el('myTrace').hidden);
    // After the third word, keep the reaction at the sample cue without
    // substituting the sample's audio for the three user gestures.
    ui.tick(.31);const movie=ui.state().run;
    assert(movie?.video&&movie.kind==='full'&&!movie.take);
    for(let k=0;k<3;k++){
     assert(Math.abs(movie.notes[k].time-demo.take.lead-demo.notes[k].time)<.00001);
     assert.deepEqual(movie.notes[k].source.buffer.data,ui.state().parts[k].data.slice())
    }
    ui.el('myTrace').click();const mine=ui.state().run;
    assert.equal(mine.kind,'part');assert(!mine.take);
    for(let k=0;k<3;k++){
     assert(Math.abs(mine.notes[k].time-demo.notes[k].time)<.00001);
     assert.deepEqual(mine.notes[k].source.buffer.data,ui.state().parts[k].data.slice());
    }
    ui.el('refTrace').click();assert.equal(ui.state().run.take,demo.take);
    ui.el('undo').click();assert.equal(ui.state().edit,2);
    ui.el('hideTrace').click();assert(!ui.state().study);
   }
   ui.el('hear').click();ui.el('next').click()
  }
 }
 for(const hash of ['#emotions','#practice-F1a','#practice-M2b']){
  const ui=open(html,402,874,hash);
  assert(!ui.el('lessons').hidden);assert.equal(ui.el('samples').children.length,4);assert(!ui.state().study)
 }
 console.log({screens:4,roles:9,examples:36,words,oldLinks:3,freeLines:freeInput()})
}
module.exports={open,choose,input,html}
