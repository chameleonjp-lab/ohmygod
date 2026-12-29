'use strict';
const html=require('./load.cjs');
const code=html.split('<script>')[1].split('</script>')[0].split('const root=document.getElementById')[0].replace('(function(){','return (function(){');
const {voicePose,heardTime,makeVoice,lipTrack,CAST,scenes,trackFor}=new Function(code+'return {voicePose,heardTime,makeVoice,lipTrack,CAST,scenes,trackFor};})();')();
let checks=0,words=0,poses=0,delays=0,dropouts=0,riseFall=0;
const check=(v,d)=>{checks++;if(!v)throw Error(d)};
const expected='FMFMFMFFM';
function pitch(x,where,sex){
 const lo=sex==='M'?98:64,hi=sex==='M'?316:184;
 let best=-2,at=-1,corr=[],pt=Math.round(where*24000);
 for(let lag=lo;lag<=hi;lag++){
  let aa=0,bb=0,ab=0;
  for(let j=-270;j<270;j+=3){let p=x[pt+j],q=x[pt+j+lag];aa+=p*p;bb+=q*q;ab+=p*q}
  let v=corr[lag]=ab/Math.sqrt(aa*bb+1e-13);if(v>best){at=lag;best=v}
 }
 for(let lag=lo+1;lag<at;lag++)if(corr[lag]>.84*best&&corr[lag]>corr[lag+1]&&corr[lag]>=corr[lag-1]){at=lag;break}
 return 24000/at
}
for(let j=0;j<9;j++){
 const sex=expected[j];check(CAST[j].sex===sex,'wrong actor '+j);
 for(let k=0;k<3;k++){
  check(trackFor(j,k).actor===CAST[j],'actor not consistent');check(trackFor(j,k).k===k,'word mismatch');
  for(let dur of [.185,.221,.405,.68,1,1.36]){
   for(let curve of [[0,0],[1,1],[0,1],[1,0],[.5,.5],[0,.97,.03,.95,0],[1,.1,1,.1,.98,.01]]){
    let x=makeVoice(k,{dur,curve},j),a=x.sync;words++;
    const desc=[j,k,dur,curve.join(' ')].join('/');
    check(a.role===j&&a.start>0&&a.start<a.glide&&a.glide<a.release&&a.release<=dur,'marks '+desc);
    check(x.length===Math.round(dur*24000)&&x.every(q=>Number.isFinite(q)&&Math.abs(q)<.999),'duration or gain '+desc);
    check(x[0]===0&&x.at(-1)===0,'boundary click');
    let n={i:k,curve,dur:x.length/24000,time:scenes[j].cue+2.84,env:lipTrack(x)};
    const get=t=>voicePose([n],n.time+t);
    check(get(-.002).jaw===0&&get(dur+.001).word===-1,'leak '+desc);
    if(k===1)check(get(a.start*.5).lip>.5&&get(a.start*.5).jaw<.03,'m '+desc);
    if(k===2)check(get(a.release+.026).jaw<.24,'final d '+desc);
    let open=0;
    for(let f=0;f<dur;f+=1/120){
     let p=get(f);check(p.word===k&&Number.isFinite(p.jaw)&&p.jaw>=0&&p.jaw<=1,'pose '+desc);
     open=Math.max(open,p.jaw);poses++;
    }
    check(open>.33,'silence '+desc);
    if(dur>=.405&&curve.length===2&&Math.abs(curve[1]-curve[0])>.7){
     const hz=u=>pitch(x,a.start+(a.release-a.start)*u,sex);
     const first=(hz(.16)+hz(.24)+hz(.28))/3,second=(hz(.67)+hz(.73)+hz(.8))/3;
     check((second-first)*(curve[1]-curve[0])>0,'intonation '+desc+' '+first+' '+second);riseFall++
    }
   }
  }
 }
}
for(let fps of [15,30,60,120])for(let latency of [0,.023,.06,.155,.265,.403])for(let mode of ['timestamp','latency','stale','error','zero']){
 let r={},prev=-1;
 for(let i=0;i<fps*7;i++){
  const now=2+i/fps,expected=now-latency;
  const ac={currentTime:now,outputLatency:latency};
  if(mode!=='latency')ac.getOutputTimestamp=()=>{
   if(mode==='error')throw Error('unavailable');
   if(mode==='zero')return {contextTime:0,performanceTime:0};
   if(mode==='stale')return {contextTime:1,performanceTime:500};
   return {contextTime:expected-.016,performanceTime:now*1000-16}
  };
  if(mode==='timestamp')ac.outputLatency=undefined;
  const t=heardTime(ac,r,now*1000);
  check(t>=prev&&t<=now+.000001&&Math.abs(t-expected)<.00001,'clock '+mode);prev=t;delays++
 }
}
for(let delay of [.015,.07,.154,.33]){const r={};let prev=-1;
 for(let j=0;j<240;j++){
  let now=1+j/60,ac={currentTime:now,getOutputTimestamp:()=>j%9>5?null:{contextTime:now-delay,performanceTime:now*1000}};
  const t=heardTime(ac,r,now*1000);
  check(t>=prev&&Math.abs(t-now+delay)<.00001,'timestamp drop');prev=t;dropouts++
 }}
console.log({checks,words,poses,riseFall,delays,dropouts});
