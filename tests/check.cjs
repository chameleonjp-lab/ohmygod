'use strict';

const html=require('./load.cjs');
const src=html.split('<script>')[1].split('</script>')[0];
new Function(src);
const head=src.split('const root=document.getElementById')[0];
function checkEngine(api){
const {stroke,scenes,makeVoice}=api;
let n=0,count=0;const assert=(b,m)=>{if(!b)throw Error(m);n++};
let demos=[];
for(let width of [270,296,360,372,398,536]){
 const h=width*.48;
 let p=(duration,s,e,m=(e+s)/2,rev=false)=>stroke(Array.from({length:101},(_,j)=>{let u=j*.01;return {x:width*(rev?.8-.6*u:.2+.6*u),y:h*(1-(u<.5?s+(m-s)*2*u:m+(e-m)*2*(u-.5))),t:u*duration}}),width,h);
 assert(!stroke([{x:0,y:0,t:5},{x:5,y:0,t:11}],width,h),'tap');
 let fast=p(155,.2,.8),mid=p(500,.2,.8),slow=p(1140,.2,.8);
 assert(fast.dur<mid.dur&&mid.dur<slow.dur,'speed');assert(Math.abs(p(500,.2,.8,.5,true).dur-mid.dur)<.003,'reverse');
 assert(mid.curve[0]<mid.curve[95]&&p(600,.88,.2).curve[0]>.8,'pitch');assert(p(433,.11,.12,.9).curve[48]>.85,'upDown');
 if(width===372)demos=[fast.dur,mid.dur,slow.dur,mid.curve[0],mid.curve[96]];
}
for(let k=0;k<3;k++)for(let dur of [.185,.3,.42,.65,1,1.36])for(let curve of [[0,0],[.45,.36],[1,1],[0,1],[1,0],[.7,.15,.88],[1,.05,.93,.2,.95]]) {
 let b=makeVoice(k,{dur,curve}),mx=0,m=0;for(let a of b){mx=Math.max(mx,Math.abs(a));m+=a*a}
 assert(b.length===Math.round(dur*24000),'duration');assert(mx<.95&&m/b.length>.006,'gain');assert(b[0]===0&&b[b.length-1]===0,'click');count++;
}
for(let s of scenes){
 assert(s.speaker.length>0,'actor missing');assert(s.takes.length===4,'examples missing');
}
return {assertions:n,audios:count,ex:demos}}
const start=head.replace('(function(){','return (function(){');
const engine=new Function(start+'return {stroke,scenes,makeVoice,trackFor,CAST,toDemo};})();')();
const verify=require('node:assert/strict');
console.log(checkEngine(engine));
let count=0,originals=0;
for(const [j,scene] of engine.scenes.entries())for(const [version,take] of scene.takes.entries()){
 for(const [k,p] of engine.toDemo(take).entries()){
  const track=engine.trackFor(j,k,version),data=engine.makeVoice(k,p,j);
  verify.equal(track.actor,engine.CAST[j]);verify.equal(track.version,version);
  verify.equal(data.sync.source,version);verify(data.sync.untuned);
  verify(data.length>=track.x.length);
  // Interior samples must be exactly the source, with only the shared gain.
  for(let n=62;n<track.x.length-95;n++)verify.equal(data[n],Math.fround(track.x[n]*.86));
  verify(data.slice(track.x.length).every(x=>x===0));
  // A valid list of pitch marks can still select just the dying consonant.
  // Check every performance, including the fourth ranch take at maximum hold.
  if(k===2){
   const energy=x=>x.reduce((sum,s)=>sum+s*s,0);
   const vowel=track.x.subarray(track.marks[0],track.marks.at(-1));
   const label=scene.name+' / '+take.name+' / God';
   verify(energy(vowel)>.25*energy(track.x),label+' has too little voiced content to stretch');
   for(const dur of [.19,.78,1.36]){
    const word=engine.makeVoice(k,{...p,dur,energy:0,curve:[p.curve[0],p.curve[0]]},j);
    verify.equal(word.length,Math.round(dur*24000));
    verify.equal(word.sync.source,version);
    verify(energy(word)/word.length>.0005,label+' weak at '+dur);
    if(dur===1.36&&j===1&&version===3){
     const centre=word.subarray(word.length*.4,word.length*.75);
     verify(energy(centre)/centre.length>.005,label+' lost the vowel during the hold');
    }
   }
  }
  originals++
 }
}
verify.equal(originals,108);
for(let k=0;k<3;k++){
 for(let curve of [[0,0],[.5,.5],[1,1],[0,1],[1,0],[.15,.94,.04,.83]])for(let dur of [.185,.37,.81,1.36]){
  const b=engine.makeVoice(k,{curve,dur});
  if(b.some(t=>!Number.isFinite(t)||Math.abs(t)>1)||b.length!==Math.round(dur*24000)||b.reduce((sum,n)=>sum+n*n,0)/b.length<.005)throw Error('Bad voice');
  count++;
 }
}
console.log({resynthesized:count,originals});
function advanced(api){
 const {stroke,scenes}=api;
 const must=(v,name)=>{if(!v)throw Error(name)};
 let n=0,full=0;
 for(let width of [275,296,360,372,398,536]){
  const h=width*.5;
  for(let rate of [15,30,60,90,120,144,240]){
   for(let reverse of [false,true])for(let shape of [0,1,2,3]){
    let prev=0;
    for(let duration of [105,370,760,1480]){
     const pts=[],m=Math.ceil(duration*rate/1000);
     for(let i=0;i<=m;i++){
      const t=i/m,y=[.2+.67*t,.8-.63*t,.14+.74*Math.sin(Math.PI*t),.5+.36*Math.sin(Math.PI*2*t)][shape];
      pts.push({t:t*duration,x:width*(reverse?.84-.68*t:.16+.68*t),y:(1-y)*h});
     }
     let p=stroke(pts,width,h);
     must(p&&p.dur>=prev&&p.curve.length===97,'speed monotonic');prev=p.dur;
     must(p.curve.every(v=>Number.isFinite(v)&&v>=0&&v<=1),'finite');
     if(shape===0)must(p.curve[95]-p.curve[1]>.57,'rise');
     if(shape===1)must(p.curve[1]-p.curve[95]>.55,'fall');
     if(shape===2&&m>3)must(p.curve[48]>.78,'peak');
     n++;
    }
   }
  }
  must(stroke(Array.from({length:90},(_,i)=>({t:i*10,x:100+3*Math.sin(i),y:100+3*Math.cos(i)})),width,h).dur===.89,'held voice with slight drift');
  must(stroke([{t:10,x:30,y:h},{t:10,x:200,y:3}],width,h).curve[96]>.9,'same timestamp');
  must(!stroke([],width,h)&&!stroke([{x:NaN,y:5,t:2}],width,h),'missing');
  for(let scene of scenes)for(let sample of scene.takes){
   const inputs=sample.words.map(([dur,a,b,c])=>{
    const x=width*.62,ms=dur*1000;
    return stroke([a,b,c].map((y,i)=>({x:.1*width+x*i*.5,y:(1-y)*h,t:ms*i*.5})),width,h)
   });
   must(inputs.every((v,k)=>Math.abs(v.dur-sample.words[k][0])<.003&&Math.abs(v.curve[48]-sample.words[k][2])<.018),'sample gesture '+scene.name);full++;
  }
 }
 return {gestures:n,sampleGestures:full}
}
console.log(advanced(engine));
