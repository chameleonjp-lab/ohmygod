'use strict';
const fs=require('node:fs'),path=require('node:path');
const html=require('./load.cjs');
async function simulate(html,width=402,height=874,direct=false){
 const sources=[];let solos=0, autoRuns=0, cancelled=0;let raf=new Map(),next=0,clock=0,draws=0,clean=[],starts=[],byId=new Map(),ev={},mocks=[],failed=false,glitch=false,resizeCB;
 let assertions=0;const ok=(value,n)=>{assertions++;if(!value)throw Error(n+' @ '+width+' #'+assertions)};
 const noop=()=>{};
 class Path{
  constructor(s){if(s&&/NaN|undefined|Infinity/.test(s))throw Error('path')}
  ellipse(x,y,w,h){if(w<0||h<0)throw Error('ellipse')}rect(){}roundRect(){}
 }
 const ctx=()=>new Proxy({canvas:{width:1040,height:585},createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),fill(){draws++}},{get:(o,k)=>k in o?o[k]:noop});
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
 const win={location:{hash:direct?"#voices":""},AudioContext:AC,ResizeObserver:Resize,devicePixelRatio:3,matchMedia:()=>({matches:width===320}),addEventListener:(k,f)=>ev[k]=f};
 let js=html.split('<script>')[1].split('</script>')[0].replace('(function(){','return (function(){').replace('firstVisit();','firstVisit();return ()=>({which,custom,drag,edit,parts,run,job,cache,ctx,picks,timeMovie});');
 const state=new Function('document','window','performance','requestAnimationFrame','cancelAnimationFrame','Path2D','ResizeObserver','URL',js)(doc,win,{now:()=>clock*1000},f=>{raf.set(++next,f);return next},j=>raf.delete(j),Path,Resize,{createObjectURL:()=> 'blob:clip'+clock,revokeObjectURL:v=>clean.push(v)});
 const tick=d=>{clock+=d;for(let source of sources)if(!source.stopped&&source.end<=clock&&!source.ended){source.ended=true;source.onended?.()}if(!el('film').paused)el('film').currentTime+=d;let q=[...raf.values()];raf.clear();q.forEach(f=>f());const st=state(),drawingOverWord=st.drag&&st.run?.queue&&st.run!==st.drag.preview;
  ok(raf.size<=(drawingOverWord?2:1)&&new Set(raf.values()).size===raf.size,'duplicate raf')};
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
  // A rapid gesture may complete before the previous preview. Keep the
  // previous word playing until its actual end, then advance in order.
  while(state().run?.queue?.length){
   const old=state().run,word=old.notes[0],next=old.queue[0].i;
   ok(word.i<next&&!word.source.stopped,'prior word was cut');
   tick(Math.max(0,word.source.end-clock)+.005);
   ok(word.source.ended&&state().run.solo===next,'queued word order');
  }
  const r=solo(k),n=r.notes[0],prior=starts.length;
  const f=state().timeMovie;ok(r.follow&&n.time===0&&n.source.end>clock,'ready for solo');
  tick(n.source.end-clock-.002);
  ok(r===state().run&&!r.video&&f===state().timeMovie&&!r.endedAt&&prior===starts.length,'no early start');
  tick(.004);ok(r===state().run&&n.source.ended&&r.endedAt!==undefined,'source ended before film');
  tick(.26);ok(r===state().run&&prior===starts.length&&state().timeMovie===f,'gap after word');
  tick(.03);ok(state().run.kind==='full'&&state().run.video,'full film after gap');autoRuns++
 }
 function trySample(index){
  el('hear').click();
  const before=state().parts.slice(),prevEdit=state().edit;
  if(!before.some(Boolean))ok(el('useSample').hidden,'no selection carried over');
  el('samples').children[index].click();
  const preview=state().run;
  ok(!el('useSample').hidden&&el('sampleTitle').textContent===el('samples').children[index].children[1].textContent&&el('sampleTitle').textContent.startsWith(preview.take.name),'picked voice name');
  el('useSample').click();
  const editable=state().parts.slice();
  ok(!state().run&&state().edit===-1&&editable.every(Boolean)&&el('lessons').hidden,'editable example available');
  el('listen').click();
  for(const [i,n] of state().run.notes.entries()){
   const orig=preview.notes[i],a=orig.source.buffer.data,b=n.source.buffer.data;
   ok(n.time===orig.time&&a.length===b.length&&a.every((v,j)=>v===b[j]),'audition and imported voice must match');
  }
  el('w1').click();swipe(556,.1,.8);
  ok(state().parts[1]!==editable[1]&&state().parts[0]===editable[0]&&state().parts[2]===editable[2],'only selected word replaced');
  el('undo').click();ok(editable.every((v,k)=>v===state().parts[k]),'undo single edit');
  el('undo').click();ok(before.every((v,k)=>v===state().parts[k])&&state().edit===prevEdit,'undo complete example restores original selection');
 }
 const flush=async()=>{for(let i=0;i<8;i++)await Promise.resolve()};
 if(direct){
  for(let j=0;j<9;j++){
   ok(el('direct').checked&&!el('lessons').hidden&&state().which===j,'audio first start');
   ok(!el('emotionSamples')&&!el('joy')&&!el('femaleTakes')&&!el('classic'),'no voice selectors');
   ok(el('useSample').hidden&&el('samples').children.length===4,'four actor examples');
   for(const b of el('samples').children){
    b.click();let r=state().run;
    ok(r.direct&&!r.video&&r.notes.length===3&&r.notes[0].time===0,'no film or lead');
    tick(.09);ok(!el('sampleWord').hidden&&el('sampleWord').textContent==='Oh','spoken word');
    tick(4);ok(!state().run&&el('sampleWord').hidden,'clear spoken word');
   }
   el('next').click()
  }
  el('direct').checked=false;el('direct').onchange();el('samples').children[2].click();
  ok(state().run.video&&state().run.notes[0].time>0,'film restored');
  el('useSample').click();el('w1').click();el('pauseTime').value='.352';el('pauseTime').oninput();el('fill').click();
  finishPreview(1);
  const ns=state().run.notes;
  ok(Math.abs(ns[1].time-ns[0].time-ns[0].dur-.352)<.0001,'exact pause');
  const original=state().parts.slice();el('w0').click();
  el('breaking').checked=true;el('breathing').checked=false;el('force').value='99';el('force').oninput();el('fill').click();
  ok(state().parts[0].fx===2&&state().parts[0].data.sync.energy===.99,'fine settings');
  ok(state().parts[0].data.sync.role===0&&state().parts[1]===original[1]&&state().parts[2]===original[2],'same speaker, selected word only');
  finishPreview(0);ok(!state().run.inhale,'inhale off');
  el('undo').click();ok(original.every((p,i)=>state().parts[i]===p),'restore original cast');
  return {directScenes:9,directTakes:36,actorDemos:36,assertions};
 }
 ok(!el('format2d').hidden,'fallback badge');ok(!state().run&&!state().ctx&&starts.length===0,'start on user gesture');tick(4.5);
 event('down');event('up',.21,.25,20);ok(!state().parts[0],'tap');
 for(let type of ['cancel','lost','blur','resize']){
  event('down');event('move',.6,.71,195);
  if(type==='cancel')event('cancel');if(type==='lost')el('pad').listeners.lostpointercapture({pointerId:1});if(type==='blur')ev.blur();if(type==='resize'){
   resizeCB();ok(state().drag,'unchanged dimensions keep input');
   el('pad').clientWidth-=6;resizeCB();el('pad').clientWidth+=6;
  }
  event('up',.8,.9,400);ok(!state().drag&&!state().parts[0],type)
 }
 event('down');event('down',.3,.4,0,{isPrimary:false,pointerId:2});event('up',.9,.8,80,{pointerId:2});ok(state().drag.id===1,'second touch ignored');event('cancel');
 el('library').click();ok(state().picks.length===9,'scenes');el('library').click();
 for(let j=0;j<9;j++){
  if(j>0)el('next').click();
  ok(state().which===j&&!state().parts.some(Boolean),'new scene');tick(1.65);
  trySample(0);
  swipe(145);let a=state().parts[0];ok(state().edit===1&&a.curve[0]<a.curve.at(-1),'first up');
  solo(0);
  trySample(1);
  swipe(521,.76,.26);let b=state().parts[1];ok(state().edit===2&&b.curve[0]>b.curve.at(-1),'second down');
  solo(1);
  swipe(1450);let c=state().parts[2];ok(state().edit===-1&&a.dur<b.dur&&b.dur<c.dur,'order');
  finishPreview();
  ok(state().run.notes.length===3&&state().run.kind==='full','all three');ok(state().run.notes.every(n=>n.env.sync.role===j),'role stayed through film');ok(el('castChoice').hidden,'built-in speaker locked');
  let last=-1;
  for(let n of state().run.notes){ok(n.time>last,'audio order');tick(n.time+state().run.begin+.05-clock);ok(el('cap').textContent.startsWith(['Oh','My','God'][n.i])&&!el('cap').hidden,'subtitle');last=n.time}
  tick(6);ok(!state().run&&!el('sequence').hidden&&el('tag2').textContent.startsWith('God'),'all tags');
  const snapshot=state().parts.slice(),marker=el('tag2').textContent;
  ok(!el('points')&&!el('verdict')&&!el('advice'),'no grading ui');
  el('hear').click();
  const options=el('samples').children;
  ok(state().which===j,'examples in same scene');ok(el('playArea').hidden&&!el('lessons').hidden&&options.length===4,'four examples');
  const labels=new Set();
  for(let j2=0;j2<4;j2++){
   const opt=options[j2];opt.click();const sample=state().run;
   ok(sample&&sample.kind==='demo'&&sample.video&&sample.notes.length===3&&opt.children[1].textContent.startsWith(sample.take.name),'sample title and notes');
   labels.add(sample.take.name);
   ok(options.filter(n=>n.getAttribute('aria-pressed')==='true').length===1&&opt.getAttribute('aria-pressed')==='true','one active demo');
   ok(sample.notes.every((n,i)=>Math.abs(n.dur-sample.take.words[i][0])<.0001),'sample durations');
   tick(sample.notes[0].time+.08);ok(!el('cap').hidden&&el('cap').textContent==='Oh','demo starts');
   tick(sample.notes[2].time-sample.notes[0].time);ok(!el('cap').hidden&&el('cap').textContent==='God!','demo ends');
   tick(6);ok(!state().run&&opt.getAttribute('aria-pressed')==='false','demo stops');
   ok(snapshot.every((v,k)=>v===state().parts[k])&&marker===el('tag2').textContent,'no auto fill');
  }
  ok(labels.size===4,'4 different titles');
  options[0].click();options[2].click();ok(options[2].children[1].textContent.startsWith(state().run.take.name)&&raf.size===1,'demo switch');
  options[2].click();ok(!state().run&&raf.size===0,'demo toggle');
  options[3].click();el('screen').click();ok(!state().run&&el('lessons').hidden===false,'screen stops example');
  options[0].click();doc.hidden=true;ev.visibilitychange();doc.hidden=false;ok(!state().run&&raf.size===0,'background demo stops');
  el('practice').click();ok(el('lessons').hidden&&!el('playArea').hidden&&!el('sequence').hidden,'exit demo with same result');
  ok(el('tag2').textContent===marker&&snapshot.every((v,k)=>v===state().parts[k]),'original result intact');
  trySample(2);trySample(3);
  el('w1').click();swipe(306);ok(state().parts[0]===a&&state().parts[2]===c&&state().parts[1]!==b,'redraw');
  const oldCallback=solo(1).notes[0].source.onended;el('undo').click();oldCallback();tick(2);ok(!state().run&&state().parts[1]===b,'undo edit');cancelled++
  ok(el('tag2').textContent===marker&&el('tag1').textContent.includes(b.dur.toFixed(2)),'undo restores durations');
  el('listen').click();el('listen').click();ok(!state().run,'tap twice');
 }
 el('next').click();ok(state().parts.every(Boolean)&&state().which===0,'cached scene');
 el('library').click();state().picks[7].click();ok(state().which===7&&el('playlist').hidden&&state().parts.every(Boolean),'direct pick');
 el('undo').click();ok(!state().parts[2]&&state().edit===2,'undo god');
 el('fill').click();ok(state().edit===-1,'non gesture');
 doc.hidden=true;ev.visibilitychange();ok(!state().run,'background');doc.hidden=false;
 ok(!state().ctx,'old context released');el('listen').click();await flush();ok(state().ctx.state==='running'&&!!state().run,'new context after background');el('listen').click();
 state().ctx.state='interrupted';el('listen').click();await flush();ok(state().ctx.state==='running'&&!!state().run,'resume');
 state().ctx.state='interrupted';tick(1.3);ok(!state().run&&!el('alert').hidden,'context interrupted');
 glitch=true;el('listen').click();ok(!state().run,'no audio');glitch=false;el('listen').click();ok(state().run&&state().ctx,'audio returns');
 el('redo').click();ok(!state().parts.some(Boolean)&&!state().run,'reset');
 swipe();const first=state().parts[0];el('pick').click();el('file').files=[{size:0,name:'empty'}];el('file').onchange();ok(state().parts[0]===first&&!el('alert').hidden,'empty');
 failed=true;el('file').files=[{size:100,name:'broken'}];el('file').onchange();ok(clean.length===1&&state().parts[0]===first,'bad media');
 failed=false;el('file').files=[{size:5000,name:'demo.mov'}];el('file').onchange();await flush();ok(state().custom&&state().which===-1&&el('format2d').hidden,'video open');
 ok(el('hear').hidden&&el('lessons').hidden,'no goal on user video');
 el('cue').value='3.20';el('cue').oninput();ok(el('film').currentTime===3.2,'scrub');swipe();swipe();swipe();ok(el('film').paused,'custom video paused during last solo');finishPreview();await flush();
 ok(Math.abs(el('film').currentTime-2.55)<.06&&state().run.notes.length===3,'custom sync');tick(6);ok(!el('sequence').hidden&&el('tag2').textContent.startsWith('God'),'video playback');
 const stored=state().parts.map(p=>p.curve),orig=state().custom.role;
 el('castChoice').click();const swapRole=state().custom.role;
 ok(!el('castChoice').hidden&&orig!==swapRole&&state().parts.every((p,k)=>p.data.sync.role===swapRole&&p.curve===stored[k]),'video recast all');
 el('listen').click();await flush();ok(state().run.notes.every(n=>n.env.sync.role===swapRole),'video has one voice');tick(8);
 el('castChoice').click();ok(state().parts.every(p=>p.data.sync.role===state().custom.role),'video recast back');
 failed=true;el('listen').click();await flush();ok(!state().run&&!el('alert').hidden,'failed play');failed=false;
 el('back').click();ok(clean.length===2&&state().which===7&&state().parts[0]===first,'video dispose and restore');
 el('hear').click();el('samples').children[2].click();el('next').click();
 ok(state().which===8&&state().run.kind==='full'&&state().run.notes.length===3&&el('lessons').hidden,'next during demo restores user voice');
 el('redo').click();el('hear').click();el('samples').children[1].click();el('library').click();
 ok(!state().run&&el('lessons').hidden&&!el('playlist').hidden&&!state().parts.some(Boolean),'switch to playlist mid example, no accidental fills');
 el('hear').click();ok(el('playlist').hidden&&!el('lessons').hidden,'exclusive menus');
 el('how').click();ok(!el('guide').hidden&&el('lessons').hidden,'exclusive help');el('closeHelp').click();
 el('hear').click();el('samples').children[0].click();el('pick').click();
 ok(!state().run&&el('lessons').hidden&&!state().parts.some(Boolean),'upload from demo cancels sample');
 for(let j=0;j<3;j++){el('pd').value='.48';el('p0').value='50';el('p1').value='50';el('p2').value='50';el('fill').click()}
 finishPreview();tick(7);ok(el('tag2').textContent.includes('0.48'),'custom duration');
 for(let d of [.19,.27,.56,1.36]){
  el('w2').click();el('pd').value=String(d);el('fill').click();
  finishPreview();ok(state().run.notes.map(t=>t.i).join('')==='012','replay order after solo');
  tick(2.25);tick(4.45);ok(!state().run,'replay ended');
 }
 const abort=action=>{
  el('w2').click();el('pd').value='.72';el('fill').click();
  const r=solo(2),callback=r.notes[0].source.onended;action();callback();tick(4);
  ok(!state().run&&raf.size===0,'cancelled solo never auto starts');cancelled++;
 };
 abort(()=>el('listen').click());abort(()=>el('screen').click());
 abort(()=>{doc.hidden=true;ev.visibilitychange();doc.hidden=false});
 abort(()=>ev.blur());abort(()=>el('how').click());el('closeHelp').click();
 abort(()=>el('library').click());el('library').click();
 abort(()=>el('hear').click());el('practice').click();
 el('w2').click();el('fill').click();const r=solo(2);r.notes[0].source.onended=null;
 tick(2.5);ok(!state().run&&el('line').textContent.includes('通して聞く'),'audio callback missing');
 el('listen').click();ok(state().run.kind==='full','manual recovery');el('listen').click();
 el('redo').click();ok(el('sequence').hidden&&!el('tag0').textContent&&!el('tag2').textContent,'clear');
 el('hear').click();el('samples').children[3].click();
 ev.pagehide();ok(!state().run&&raf.size===0,'page hide');
 return {width,height,assertions,solos,autoRuns,cancelled,starts:starts.length,scenes:state().picks.length,contexts:mocks.length};
}
(async()=>{console.log(await simulate(html,402,874,true));for(const [width,height] of [[320,568],[390,844],[402,874],[430,932]])console.log(await simulate(html,width,height))})().catch(e=>{console.error(e);process.exitCode=1});
