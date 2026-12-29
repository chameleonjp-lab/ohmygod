'use strict';
const fs=require('node:fs'),path=require('node:path');
const html=require('./load.cjs');
const three=require('../dist/vendor/three/three.min.js');
async function integration(html,width=402,height=874){
 let renders=0,initializations=0,cpu=0;
 const sources=[];let solos=0, autoRuns=0, cancelled=0;let raf=new Map(),next=0,clock=0,draws=0,clean=[],starts=[],byId=new Map(),ev={},mocks=[],failed=false,glitch=false,resizeCB;
 let assertions=0;const ok=(value,n)=>{assertions++;if(!value)throw Error(n+' @ '+width+' #'+assertions)};
 const noop=()=>{};
 class Path{
  constructor(s){if(s&&/NaN|undefined|Infinity/.test(s))throw Error('path')}
  ellipse(x,y,w,h){if(w<0||h<0)throw Error('ellipse')}rect(){}roundRect(){}
 }
 const ctx=()=>new Proxy({canvas:{width:1040,height:585},
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData(p){ok(p.data.some((v,i)=>!(i%4)&&v>0),'nonempty scene');cpu++},createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),fill(){draws++}},{get:(o,k)=>k in o?o[k]:noop});
 class Element{
  constructor(id){this.id=id;this.attrs={};this.listeners={};this.style={setProperty:noop};this.classList={toggle:noop,remove:noop};this.value='';this.hidden=false;this.disabled=false;this.children=[];this.paused=true;this.ended=false;this.duration=9;this.currentTime=0;this.videoWidth=400;this.clientWidth=Math.round(.924*width);this.clientHeight=Math.max(150,Math.min(214,width*.49));this.isConnected=true}
  append(...q){this.children.push(...q)}
  setAttribute(k,v){this.attrs[k]=v}
  getAttribute(k){return this.attrs[k]}
  removeAttribute(k){if(k==='src')this.src='';delete this.attrs[k]}
  getBoundingClientRect(){return {width:this.clientWidth,height:this.clientHeight,left:13,top:height*.44}}
  setPointerCapture(k){if(failed)throw Error('interrupted');this.ptr=k}hasPointerCapture(k){return k===this.ptr}releasePointerCapture(){this.ptr=null}
  getContext(){return ctx()}
  querySelector(key){if(key==='canvas')return new Element('c');let t=byId.get(key.slice(1));if(!t)throw Error(key);return t}
  addEventListener(k,f){this.listeners[k]=f}
  click(){if(this.disabled)return;if(this.onclick)this.onclick();if(this.listeners.click)this.listeners.click()}
  pause(){this.paused=true}
  play(){if(failed)return Promise.reject(Error('autoplay'));this.paused=false;return Promise.resolve()}
  load(){if(this.onloadedmetadata&&this.src){if(failed){this.onerror();return}this.onloadedmetadata()}}
 }
 const el=k=>byId.get(k),doc={hidden:false,createElement:k=>new Element(k),getElementById:el,addEventListener:(k,f)=>ev[k]=f};
 for(const m of html.matchAll(/<\w+[^>]*?\bid="([^"]+)"[^>]*>/g)){
  if(el(m[1]))throw Error(m[1]);let item=new Element(m[1]);item.hidden=m[0].includes(' hidden');item.disabled=m[0].includes(' disabled');item.value=m[0].match(/value="([^"]+)/)?.[1]||'';item.attrs['aria-label']=m[0].match(/aria-label="([^"]+)/)?.[1];byId.set(m[1],item);
 }
 class AC{
  constructor(){if(glitch)throw Error('audio lost');mocks.push(this);this.state='running';this.destination={}}
  get currentTime(){return clock}
  resume(){this.state='running';return Promise.resolve()}
  createBuffer(_,n,hz){const a=new Float32Array(n);return {data:a,duration:n/hz,getChannelData:()=>a}}
  createBufferSource(){const s={connect:noop,stop(){s.stopped=true},start(begin){starts.push(begin);s.end=begin+s.buffer.duration;sources.push(s)}};return s}
  createGain(){return {connect:noop,gain:{cancelScheduledValues:noop,setTargetAtTime:noop}}}
  close(){this.state='closed';return Promise.resolve()}
 }
 class Resize{constructor(fn){resizeCB=fn}observe(){}}
 const win={AudioContext:AC,ResizeObserver:Resize,devicePixelRatio:3,matchMedia:()=>({matches:width===320}),addEventListener:(k,f)=>ev[k]=f};
 let js=html.split('<script>')[1].split('</script>')[0].replace('(function(){','return (function(){').replace('firstVisit();','firstVisit();return ()=>({which,custom,drag,edit,parts,run,job,cache,ctx,picks,timeMovie,stage3,lastDraw});');
 doc.head={appendChild:tag=>{if(tag.src==="./vendor/three/three.min.js")tag.onerror();else{
   ok(tag.src.includes('three@0.160.0'),'pinned fallback');
   win.THREE={...three,WebGLRenderer:class{
    constructor(opts){initializations++;ok(opts.canvas.id==='cinema','target canvas')}
    setPixelRatio(){} setSize(){} dispose(){}
    render(scene,camera){renders++;ok(scene.isScene&&camera.isPerspectiveCamera,'scene & camera')}
    getContext(){return {isContextLost:()=>false}}
   }};tag.onload()
  }}};
 win.WebGL2RenderingContext=function(){};
 const state=new Function('document','window','performance','requestAnimationFrame','cancelAnimationFrame','Path2D','ResizeObserver','URL',js)(doc,win,{now:()=>clock*1000},f=>{raf.set(++next,f);return next},j=>raf.delete(j),Path,Resize,{createObjectURL:()=> 'blob:clip'+clock,revokeObjectURL:v=>clean.push(v)});
 const tick=d=>{clock+=d;for(let source of sources)if(!source.stopped&&source.end<=clock&&!source.ended){source.ended=true;source.onended?.()}if(!el('film').paused)el('film').currentTime+=d;let q=[...raf.values()];raf.clear();q.forEach(f=>f());ok(raf.size<=1,'duplicate raf')};
 const event=(name,x=.2,y=.25,t=0,opt={})=>{
  let r=el('pad').getBoundingClientRect();
  el('pad').listeners['pointer'+name]({button:0,isPrimary:true,pointerId:1,timeStamp:clock*1000+t,clientX:r.left+r.width*x,clientY:r.top+r.height*(1-y),preventDefault:noop,...opt})
 };
 function swipe(ms=380,a=.22,b=.87){
  event('down',.14,a);event('move',.48,.59,ms*.5,{getCoalescedEvents(){throw Error('not available')}});
  event('up',.85,b,ms);tick(.035)
 }
 function solo(k){
  const r=state().run;
  ok(r.kind==='one'&&!r.video&&r.notes.length===1&&r.notes[0].i===k,'solo '+k);
  const n=r.notes[0],data=n.source.buffer.data;ok(data.length===state().parts[k].data.length&&data.every((v,i)=>v===state().parts[k].data[i])&&data.some(v=>Math.abs(v)>.08),'correct audible sample');
  ok(el('cap').hidden,'no extra video caption');
  solos++;return r;
 }
 function finishPreview(k=2){
  const r=solo(k),n=r.notes[0],prior=starts.length;
  const f=state().timeMovie;ok(r.follow&&n.time===0&&n.source.end>clock,'ready for solo');
  tick(n.source.end-clock-.002);
  ok(r===state().run&&!r.video&&f===state().timeMovie&&!r.endedAt&&prior===starts.length,'no early start');
  tick(.004);ok(r===state().run&&n.source.ended&&r.endedAt!==undefined,'source ended before film');
  tick(.26);ok(r===state().run&&prior===starts.length&&state().timeMovie===f,'gap after word');
  tick(.03);ok(state().run.kind==='full'&&state().run.video,'full film after gap');autoRuns++
 }
 const flush=async()=>{for(let i=0;i<8;i++)await Promise.resolve()};

 const film=el('cinema');
 const gpu=()=>ok(!film.hidden&&el('movie').hidden&&el('format2d').hidden&&state().stage3?.id===state().which,'3D active');
 let cases=0;
 for(let j=0;j<9;j++){
  if(j)el('next').click();gpu();
  tick(1.03);swipe(480);tick(.82);swipe(248,.94,.03);tick(.55);
  const delay=[.173,.022,.285][j%3],ac=state().ctx;
  ac.outputLatency=delay;ac.getOutputTimestamp=()=>({contextTime:clock-delay-.01,performanceTime:clock*1000-10});
  swipe([96,565,1744][j%3],.089,.94);
  const solo=state().run,n=solo.notes[0];ok(n.i===2&&n.env.sync.role===j,'voice match');
  const cue=solo.begin+delay+n.dur*.44;
  tick(cue-clock);
  ok(state().lastDraw.r.word===2&&state().lastDraw.r.jaw>.31,'solo presentation');
  ok(Math.abs(state().lastDraw.r.phase-.44)<.0001,'delay compensated');
  let saved=state().stage3,cpuBefore=cpu;
  film.listeners.webglcontextlost({preventDefault:noop});ok(film.hidden&&!el('movie').hidden&&el('format2d').hidden&&el('cover').hidden&&state().stage3===saved&&cpu===cpuBefore+1,'same 3D scene during loss');
  tick(.029);film.listeners.webglcontextrestored();tick(.022);gpu();
  ok(state().stage3===saved,'restored same scene');
  tick(n.source.end+delay+.001-clock);
  ok(state().lastDraw.r.word===-1&&state().run===solo,'mouth now at rest');
  tick(.254);ok(state().run===solo,'no early automatic playback');
  tick(.31);ok(state().run.kind==='full','play after fully presented God');
  const r=state().run;
  for(let n of r.notes){
   tick(r.begin+delay+n.time+n.dur*.51-clock);
   ok(state().lastDraw.r.word===n.i&&state().lastDraw.r.jaw>.1,'lip on word');
   ok(state().lastDraw.r.phase>.509&&state().lastDraw.r.phase<.511,'audio position');
   ok(Math.abs(state().stage3.cavity.scale.y-.002-.141*state().lastDraw.r.jaw)<.00001,'actual jaw mesh');
  }
  tick(6);cases++;
 }
 ok(initializations===1&&cases===9,'single canvas');return {cases,assertions,initializations,renders,cpu}
}
if(require.main===module)integration(html).then(r=>console.log(r)).catch(e=>{console.error(e);process.exitCode=1});
