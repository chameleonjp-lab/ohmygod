const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const src=require('./load.cjs');
const section=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i,a);return src.slice(i,j)};
new vm.Script(section('(function(){\n"use strict";','</script>'));
const mock=Object.create(null),handlers={},timers=new Map();
let now=0,frames=0,drawing=0,pointer=null,calls=[],msgText='';
const $=id=>mock[id]??=( {classList:{toggle(){}},style:{setProperty(k,v){this[k]=v}}});
const pad={clientWidth:350,clientHeight:175,getBoundingClientRect(){return {width:350,height:175,left:10,top:20}},addEventListener(n,f){handlers[n]=f},setPointerCapture(id){pointer=id},hasPointerCapture(id){return id===pointer},releasePointerCapture(){pointer=null}};
const sources=[],active=new Set();
class Param{
 constructor(){this.values=[]}
 setTargetAtTime(v,t,a){assert([v,t,a].every(Number.isFinite));this.values.push(v)}
 cancelScheduledValues(){}
}
const ctx={state:'running',get currentTime(){return now/1000},
 createBuffer(c,n,r){const data=new Float32Array(n);return {getChannelData:()=>data}},
 createBufferSource(){const s={playbackRate:new Param(),stops:[],connect(){},disconnect(){active.delete(s)},start(){active.add(s)},stop(t){this.stops.push(t)}};sources.push(s);return s},
 createGain(){return {gain:new Param(),connect(){},disconnect(){}}}
};
const tone={marks:Array.from({length:40},(_,i)=>240+i*120),shape:[.4,.5,.6],x:Float32Array.from({length:6000},(_,i)=>.19*Math.sin(i*Math.PI/60))};
const context={ctx,study:null,roleIndex:()=>0,monitorTrack:(r,k,m)=>tone,document:{hidden:false},root:{isConnected:true},exampleBox:{hidden:true},edit:0,which:0,drag:null,lastStroke:null,parts:[null,null,null],pad,$,performance:{now:()=>now},requestAnimationFrame:f=>{timers.set(++frames,f);return frames},cancelAnimationFrame:k=>timers.delete(k),pitchBoard(){drawing++;if(context.drag)context.drawMeter(context.drag)},endRun(){},show(){},unlock(){},warn(){},msg(s){msgText=s},commitPart(p){calls.push(p)}};
vm.createContext(context);
vm.runInContext(section("const W=['Oh'","const scenes=")+section('function swipeEnergy(','const gaps=')+section('function monitorLoop(','function endRun(')+section('// Maintain the timer','nodes.forEach((el,i)=>el.addEventListener')+section("$('fill').onclick=",'function detachVideo(){'),context);
const event=(name,dt,x=80,y=100,id=1,extra={})=>{now+=dt;handlers['pointer'+name]({timeStamp:now+12345,clientX:x,clientY:y,pointerId:id,preventDefault(){},...extra})};
const frame=ms=>{now+=ms;const fs=[...timers.values()];timers.clear();fs.forEach(f=>f())};
const press=()=>event('down',0);
press();event('up',80,81,102);assert.equal(calls.length,0);assert.match(msgText,/0.19/);assert.equal(timers.size,0);
press();frame(428);assert.match($('now').textContent,/0.43秒/);event('up',0);assert.equal(calls.at(-1).dur,.43);assert.equal(new Set(calls.at(-1).curve).size,1);assert.equal(timers.size,0);
press();frame(1550);assert.match($('now').textContent,/最長/);assert.equal(timers.size,0);event('move',100,80,22);frame(16);assert.match($('now').textContent,/高め/);event('up',16,80,22);assert.equal(calls.at(-1).dur,1.36);assert(calls.at(-1).curve.at(-1)>.95);
press();event('move',20,80,98,2);event('up',20,180,98,2);assert(context.drag);event('up',20,180,98);assert.equal(calls.at(-1).dur,.19);
let count=calls.length;
press();event('cancel',500);event('up',100);assert.equal(calls.length,count);assert.equal(timers.size,0);
press();handlers.lostpointercapture({pointerId:1});event('up',500);assert.equal(calls.length,count);assert.equal(timers.size,0);
press();context.document.hidden=true;frame(100);context.document.hidden=false;event('up',100);assert.equal(calls.length,count);
press();event('move',220,100,33);frame(16);event('up',264,160,140);assert.equal(calls.at(-1).dur,.5);
assert.equal(sources.length,0,'monitor disabled');
$('liveVoice').checked=true;
press();assert.equal(context.drag.version,0);assert(context.drag.live);
event('up',80);assert.equal(sources.length,0,'quick tap is silent');
press();event('move',80,315,104);frame(5);
assert.equal(sources.length,1);assert.equal(active.size,1);
const voice=sources.at(-1),strong=context.drag.energy;
assert(strong>.8&&voice.loop&&voice.loopEnd>voice.loopStart);
assert.match($('now').textContent,/強め/);
event('move',20,314,22);frame(6);assert(voice.playbackRate.values.at(-1)>voice.playbackRate.values[0]);
frame(242);assert.equal(context.drag.energy,0);assert.match($('now').textContent,/弱め/);
event('up',0,314,22);assert(calls.at(-1).energy>=strong);
const stops=voice.stops.length;assert.equal(stops,2,'one scheduled timeout and one release');
handlers.lostpointercapture({pointerId:1});event('cancel',0);assert.equal(voice.stops.length,stops);
voice.onended();assert.equal(active.size,0);assert.equal(timers.size,0);
press();frame(210);assert.equal(active.size,1);const held=sources.at(-1);assert.equal(context.drag.energy,0);
handlers.lostpointercapture({pointerId:1});assert.equal(held.stops.length,2);held.onended();assert.equal(active.size,0);
press();event('move',50,239,123);const interrupted=sources.at(-1);context.document.hidden=true;frame(16);context.document.hidden=false;
assert.equal(active.size,0);assert.equal(context.drag,null);assert.equal(interrupted.onended,null);
press();frame(290);const waiting=sources.at(-1);event('cancel',1);press();frame(205);const resuming=sources.at(-1);
waiting.onended();assert.equal(context.drag.monitor.source,resuming,'stale ended ignored');frame(1400);
assert.equal(context.drag.monitor,null);assert.equal(timers.size,0);resuming.onended();event('up',1);
assert.equal(active.size,0);assert.equal(calls.at(-1).energy,0);
$('liveVoice').checked=false;
press();event('move',220,100,33);frame(16);event('up',264,160,140);
const prior=context.parts[0]={...calls.at(-1),gap:.123};
context.edit=1; context.parts[1]=prior; $('pauseTime').value='.123'; $('baseTake').value='-1'; [0,1,2].forEach(j=>$('p'+j).value=Math.round(prior.curve[j*48]*100));$('pd').value='1.01';$('fill').onclick();assert.deepEqual(calls.at(-1).curve,prior.curve);assert.equal(calls.at(-1).gap,.123);assert.equal(calls.at(-1).dur,1.01);
$('p1').value=0;$('fill').onclick();assert.equal(calls.at(-1).curve[1],0);
let n=0;
for(const [w,h] of [[295,156],[360,191],[371,197],[397,211],[540,214]])for(const fps of [30,60,120,240])for(const x of [.1,.45,.9])for(const duration of [190,330,450,570,870,1360,2000]){
 const points=[],m=Math.round(fps*duration/1000);
 for(let i=0;i<=m;i++)points.push({x:w*(.1+(x-.1)*i/m),y:h*(.85-.7*Math.sin(Math.PI*i/m)),t:duration*i/m});
 const p=context.stroke(points,w,h,true);
 assert.equal(p.dur,Math.min(duration,1360)/1000);
 assert.equal(p.energy,Math.round(context.horizontalPower(points,w)*100)/100);
 assert(Number.isFinite(p.energy)&&p.energy>=0&&p.energy<=1);
 assert(p.curve[0]<.2&&p.curve[48]>.8&&p.curve[96]<.2);
 assert(p.curve.every(v=>v>=0&&v<=1));n++;
}
console.log('Passed',n,'timing/shape combinations + timer, release, interruptions, multi-touch, tap, hold, slider re-edit. HTML script parses.');
