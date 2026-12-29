const assert=require('node:assert/strict'),fs=require('fs');
const path=require('node:path');
const html=require('./load.cjs');
let source=html.split('<script>')[1].split('</script>')[0].split('const root=document.getElementById')[0].replace('(function(){','return (function(){');
const monitorStart=html.indexOf('function monitorLoop('),monitorEnd=html.indexOf('\n}',html.indexOf('function stopMonitor(a){',monitorStart));
const mod=source.includes('function monitorLoop(')?'':monitorStart>0?html.slice(monitorStart,monitorEnd+2):fs.readFileSync(path.join(__dirname,'monitor.js'),'utf8');
const mock=`
let drag,edit=0,ctx,perf=0;
var document={hidden:false},performance={now:()=>perf};
const roleIndex=()=>0;
${/function monitorTrack\s*\(|const monitorTrack\s*=/.test(source)?'':'const monitorTrack=trackFor;'}
return {monitorLoop,trackFor,startMonitor,updateMonitor,stopMonitor,set(a,c,t){drag=a;ctx=c;perf=t},hide(h){document.hidden=h}}
`;
const g=Function(source+mod+mock+'})();')();
let total=0,durations=[],lows=0,seam=0,peak=0;
for(let j=0;j<9;j++)for(let v=0;v<4;v++)for(let k=0;k<3;k++){
 const tr=g.trackFor(j,k,v),before=tr.x.slice(),r=g.monitorLoop(tr);
 if(!r){console.log('no loop',j,k,v);lows++;continue}
 assert(r.lo>=0&&r.lo<r.hi&&r.hi<=tr.x.length&&r.offset<=r.lo);
 assert.equal(r.out[r.hi-1],tr.x[r.lo-1]);
 assert.equal(r.out[r.lo],tr.x[r.lo]);
 assert.deepEqual(before,tr.x);
 for(let z of r.out)peak=Math.max(peak,Math.abs(z)*.83*r.scale);
 seam=Math.max(seam,Math.abs(r.out[r.hi-1]-r.out[r.lo])*r.scale);
 durations.push((r.hi-r.lo)/24);total++
}
assert.equal(lows,0);assert(peak<.70);
let ops=0,stops=0;
class Param{
 constructor(){this.points=[]}
 setTargetAtTime(x,t,c){assert([x,t,c].every(Number.isFinite)&& x>=0 && t>=0 && c>0);this.points.push(x);ops++}
 cancelScheduledValues(){}
}
class Node{
 constructor(){this.playbackRate=new Param();this.gain=new Param();this.startTimes=[];this.stopTimes=[]}
 start(time,offset){this.startTimes.push({time,offset})}
 stop(t=0){this.stopTimes.push(t);stops++}
 connect(){}
 disconnect(){this.off=true}
}
class Ctx{
 constructor(){this.currentTime=.5;this.state='running';this.sources=[];this.events=new Set()}
 createBufferSource(){let n=new Node();this.sources.push(n);return n}
 createBuffer(c,l,s){let u=new Float32Array(l);return {getChannelData:()=>u}}
 createGain(){return new Node()}
 addEventListener(e,fn){this.events.add(fn)}
 removeEventListener(e,fn){this.events.delete(fn)}
 change(v){this.state=v;for(let fn of this.events)fn()}
}
function make(){return {live:true,h:200,pts:[{y:190,t:0}],started:0,version:2,energy:0}}
for(const reason of ['touch','timeout','drag','page','suspend','close','context','ended','live']){
 const a=make(),c=new Ctx();g.set(a,c,0);g.startMonitor(a);assert.equal(c.sources.length,0);
 g.set(a,c,189);g.updateMonitor(a);assert.equal(c.sources.length,0);
 if(reason==='touch'){a.moved=true;g.set(a,c,22)}else g.set(a,c,190);
 g.updateMonitor(a);assert.equal(c.sources.length,1);
 let m=a.monitor,s=m.source;
 assert(s.loop&&s.loopStart<s.loopEnd&&s.startTimes.length===1&&s.stopTimes[0]<=1.86);
 assert(m.gate.gain.points.at(-1)===0);
 let s0=m.speed,v0=m.volume,l0=m.level;assert(m.level>0&&!m.loud);
 a.energy=1;a.pts.push({y:5,t:300});g.set(a,c,300);g.updateMonitor(a);
 assert(m.speed>s0&&m.volume>v0);assert(m.level>l0&&m.source===s);
 switch(reason){
  case 'touch':g.stopMonitor(a);break;
  case 'timeout':g.set(a,c,1361);g.updateMonitor(a);break;
  case 'drag':g.set(make(),c,310);g.updateMonitor(a);break;
  case 'page':g.hide(true);g.updateMonitor(a);g.hide(false);break;
  case 'suspend':c.change('suspended');break;
  case 'close':c.change('closed');break;
  case 'context':g.set(a,new Ctx(),310);g.updateMonitor(a);break;
  case 'ended':s.onended();break;
  case 'live':a.live=false;g.updateMonitor(a);break;
 }
 assert.equal(a.monitor,null);
 assert.equal(c.events.size,0);
 s.onended?.();assert(s.off);assert(m.gain.off&&m.gate.off);
 g.stopMonitor(a);g.updateMonitor(a);assert.equal(c.sources.length,1);
}
for(const state of ['suspended','interrupted','closed']){
 let c=new Ctx(),a=make();a.moved=true;c.state=state;g.set(a,c,100);
 g.startMonitor(a);g.stopMonitor(a);c.change('running');g.updateMonitor(a);assert.equal(c.sources.length,0)
}
console.log({total,peak,seam,short:Math.min(...durations),long:Math.max(...durations),ops,stops});
// Skip every animation callback. The audio clock must open the source at
// 190 ms, or at 380 ms in half-speed practice, even on a busy display.
for(const rate of [1,.5]){
 for(const action of ['hold','tap','move']){
  const c=new Ctx(),a=make();a.rate=rate;c.sampleRate=44100;
  g.set(a,c,0);g.startMonitor(a);
  const m=a.monitor;assert(m.source&&m.gain.gain.value===0);
  assert(Math.abs(m.holdAt-(.5+.19/rate))<1e-6);
  let cancelled=false;
  m.gain.gain.cancelScheduledValues=()=>cancelled=true;
  if(action==='hold')c.currentTime+=.35/rate;
  if(action==='tap'){
   c.currentTime+=.07;
   g.stopMonitor(a);assert(cancelled&&m.source.off);
  }else if(action==='move'){
   c.currentTime+=.045;g.set(a,c,45);a.moved=true;g.updateMonitor(a);
   assert(cancelled&&m.holdAt===undefined&&m.level>0)
  }
  g.stopMonitor(a);assert.equal(c.events.size,0);
 }
}
