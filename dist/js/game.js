(function(){
"use strict";

const W=['Oh','My','God'],SR=24000,TAU=Math.PI*2;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,v){let u=lim((v-a)/(b-a));return u*u*(3-2*u)}
function at(a,u){const j=lim(u)*(a.length-1),i=Math.floor(j);return mix(a[i],a[Math.min(i+1,a.length-1)],j-i)}
const scenes=[
{"name":"ねことケーキ","mood":"顔にクリーム！","cue":1.58,"desc":"ケーキに手を伸ばしたねこ。いちごが飛び、クリームが顔に！焼きたてのケーキを見守るパティシエに声をつける。","takes":[{"name":"クリームが飛んだ","hint":"Oh を短く、God は低めに","words":[[0.2,0.7,0.71,0.77],[0.25,0.79,0.59,0.59],[0.43,0.32,0.13,0.19]],"lead":1.88,"source":0,"gaps":[0.006,0.006]},{"name":"うそ、私の顔に？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.2,0.56,0.64,0.74],[0.27,0.79,0.67,0.6],[0.46,0.41,0.43,0.88]],"lead":2.12,"source":1,"gaps":[0.006,0.006]},{"name":"ねこを見てため息","hint":"Oh のあとに間をあけ、My と God を続ける","words":[[0.46,0.83,0.53,0.29],[0.25,0.53,0.48,0.47],[0.42,0.36,0.14,0.23]],"lead":2.03,"source":2,"gaps":[0.32,0.006]},{"name":"何が起きたの","hint":"3語をひとつずつ区切る","words":[[0.37,0.73,0.46,0.27],[0.44,0.58,0.3,0.2],[0.4,0.56,0.25,0.19]],"lead":1.72,"source":3,"gaps":[0.23,0.32]}],"speaker":"パティシエ"},
{"name":"真夜中の牧場","mood":"牛が浮いてる！","cue":1.72,"desc":"牧場に宇宙船が現れ、光の中を牛が浮かび上がる。宇宙船を見上げる牧場主に声をつける。","takes":[{"name":"牛が浮いた！","hint":"Oh を短く、God は低めに","words":[[0.19,0.52,0.53,0.63],[0.27,0.65,0.51,0.49],[0.38,0.2,0.13,0.13]],"lead":1.72,"source":0,"gaps":[0.006,0.006]},{"name":"見間違い？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.53,0.48,0.54],[0.19,0.47,0.47,0.49],[0.39,0.41,0.43,0.88]],"lead":1.95,"source":1,"gaps":[0.006,0.006]},{"name":"目で追いかける","hint":"Oh を低く始め、My と God を高めに","words":[[0.35,0.4,0.59,0.87],[0.33,0.87,0.87,0.87],[0.48,0.77,0.79,0.87]],"lead":1.79,"source":2,"gaps":[0.006,0.006]},{"name":"ゆっくり二度見","hint":"3語をひとつずつ区切る","words":[[0.38,0.42,0.3,0.36],[0.48,0.87,0.5,0.15],[0.43,0.3,0.23,0.17]],"lead":1.87,"source":3,"gaps":[0.32,0.32]}],"speaker":"牧場主"},
{"name":"最後のひとくち","mood":"カニに取られた！","cue":1.55,"desc":"ビーチでアイスがコーンから落ち、カニが持っていく。アイスを持っていた海辺の旅行者に声をつける。","takes":[{"name":"アイスが落ちた","hint":"Oh を短く、God は低めに","words":[[0.22,0.79,0.83,0.87],[0.31,0.87,0.81,0.87],[0.53,0.49,0.22,0.13]],"lead":1.54,"source":0,"gaps":[0.006,0.006]},{"name":"持っていくの？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.64,0.73,0.74],[0.25,0.71,0.52,0.49],[0.46,0.41,0.43,0.88]],"lead":1.82,"source":1,"gaps":[0.006,0.006]},{"name":"最後のひとくちが…","hint":"Oh の高さを上げ、God で少し下げる","words":[[0.39,0.73,0.81,0.87],[0.37,0.67,0.5,0.71],[0.56,0.39,0.53,0.4]],"lead":1.68,"source":2,"gaps":[0.006,0.006]},{"name":"カニを見送る","hint":"3語をひとつずつ区切る","words":[[0.47,0.65,0.35,0.26],[0.55,0.59,0.35,0.2],[0.49,0.52,0.28,0.19]],"lead":1.59,"source":3,"gaps":[0.21,0.17]}],"speaker":"海辺の旅行者"},
{"name":"波の向こう","mood":"すぐ横にクジラ！","cue":1.5,"desc":"小さなヨットの横で、巨大なクジラが海面から飛び出す。船からクジラを見つけた船長に声をつける。","takes":[{"name":"すぐ横にクジラ","hint":"Oh を短く、God は低めに","words":[[0.19,0.43,0.47,0.52],[0.26,0.59,0.61,0.63],[0.39,0.35,0.27,0.13]],"lead":1.5,"source":0,"gaps":[0.006,0.006]},{"name":"まだ大きくなる？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.2,0.43,0.45,0.49],[0.28,0.66,0.68,0.73],[0.44,0.41,0.43,0.88]],"lead":1.64,"source":1,"gaps":[0.006,0.006]},{"name":"波に揺られて","hint":"Oh を上げ、God で一気に下げる","words":[[0.42,0.36,0.48,0.69],[0.32,0.52,0.43,0.59],[0.43,0.87,0.17,0.15]],"lead":1.97,"source":2,"gaps":[0.006,0.006]},{"name":"大きさに絶句","hint":"3語をひとつずつ区切る","words":[[0.33,0.86,0.87,0.87],[0.38,0.41,0.41,0.52],[0.36,0.87,0.87,0.87]],"lead":1.68,"source":3,"gaps":[0.32,0.3]}],"speaker":"船長"},
{"name":"帽子の中には","mood":"まだ出てくる？","cue":1.6,"desc":"シルクハットから、大きなウサギと小さな仲間が飛び出す。自分の手品に驚くマジシャンに声をつける。","takes":[{"name":"ウサギが出た！","hint":"Oh を短く、God は低めに","words":[[0.2,0.8,0.87,0.87],[0.34,0.72,0.55,0.44],[0.54,0.22,0.13,0.13]],"lead":1.62,"source":0,"gaps":[0.006,0.006]},{"name":"まだ増えるの？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.68,0.62,0.66],[0.22,0.71,0.59,0.49],[0.52,0.41,0.43,0.88]],"lead":2.24,"source":1,"gaps":[0.006,0.006]},{"name":"手品師もびっくり","hint":"Oh の真ん中で上げ、God は低めに","words":[[0.35,0.71,0.87,0.53],[0.27,0.36,0.36,0.39],[0.55,0.26,0.13,0.13]],"lead":1.79,"source":2,"gaps":[0.006,0.006]},{"name":"一匹ずつ数える","hint":"3語をひとつずつ区切る","words":[[0.51,0.61,0.36,0.17],[0.59,0.41,0.26,0.13],[0.49,0.4,0.17,0.13]],"lead":1.88,"source":3,"gaps":[0.32,0.32]}],"speaker":"マジシャン"},
{"name":"逃げるおすし","mood":"おすしが走った！","cue":1.45,"desc":"お箸が近づくと、サーモンのおすしが足を出して逃げる。逃げるおすしを見送るお客さんに声をつける。","takes":[{"name":"走り出した！","hint":"Oh を短く、God は低めに","words":[[0.19,0.8,0.79,0.83],[0.24,0.77,0.67,0.62],[0.4,0.49,0.35,0.3]],"lead":1.45,"source":0,"gaps":[0.006,0.02]},{"name":"おすしが走るの？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.67,0.68,0.7],[0.23,0.67,0.58,0.56],[0.36,0.41,0.43,0.88]],"lead":1.69,"source":1,"gaps":[0.006,0.01]},{"name":"箸が止まる","hint":"Oh を下げ、少し待って My へ","words":[[0.37,0.66,0.53,0.37],[0.33,0.59,0.5,0.44],[0.39,0.55,0.42,0.37]],"lead":1.72,"source":2,"gaps":[0.15,0.03]},{"name":"目で追いかける","hint":"3語をひとつずつ区切る","words":[[0.35,0.66,0.45,0.32],[0.44,0.59,0.38,0.29],[0.36,0.68,0.5,0.35]],"lead":1.49,"source":3,"gaps":[0.18,0.3]}],"speaker":"お客さん"},
{"name":"屋根裏の気配","mood":"何かいる…","cue":1.69,"desc":"古い屋敷の扉が開き、おばけが勢いよくこちらに飛んでくる。おばけと目が合う屋根裏の住人に声をつける。","takes":[{"name":"目が合った！","hint":"Oh を短く、God は低めに","words":[[0.19,0.85,0.87,0.87],[0.29,0.87,0.78,0.53],[0.44,0.53,0.47,0.13]],"lead":1.67,"source":0,"gaps":[0.006,0.006]},{"name":"今、笑った？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.67,0.64,0.65],[0.24,0.56,0.43,0.33],[0.43,0.41,0.43,0.88]],"lead":2.47,"source":1,"gaps":[0.006,0.02]},{"name":"ほっとひと息","hint":"Oh を下げて間をあけ、God も低めに","words":[[0.31,0.67,0.41,0.22],[0.26,0.58,0.52,0.37],[0.44,0.39,0.22,0.13]],"lead":2.26,"source":2,"gaps":[0.32,0.006]},{"name":"おそるおそる","hint":"3語をひとつずつ区切る","words":[[0.29,0.76,0.55,0.25],[0.39,0.53,0.39,0.13],[0.35,0.71,0.39,0.13]],"lead":1.84,"source":3,"gaps":[0.31,0.32]}],"speaker":"屋根裏の住人"},
{"name":"たまごのヒビ","mood":"殻から小さな顔","cue":1.62,"desc":"ジャングルの巣で、たまごから小さな恐竜が生まれる。恐竜の誕生を見守る探検家に声をつける。","takes":[{"name":"生まれた！","hint":"Oh を短く、God は低めに","words":[[0.21,0.74,0.81,0.81],[0.26,0.64,0.5,0.43],[0.38,0.36,0.27,0.23]],"lead":1.67,"source":0,"gaps":[0.006,0.02]},{"name":"恐竜の赤ちゃん？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.23,0.66,0.75,0.78],[0.24,0.65,0.43,0.36],[0.35,0.41,0.43,0.88]],"lead":1.88,"source":1,"gaps":[0.006,0.03]},{"name":"声をひそめる","hint":"Oh のあとに間をあけ、God は下げる","words":[[0.44,0.71,0.47,0.27],[0.26,0.5,0.47,0.4],[0.39,0.58,0.42,0.28]],"lead":1.93,"source":2,"gaps":[0.32,0.02]},{"name":"殻からひょっこり","hint":"3語をひとつずつ区切る","words":[[0.37,0.83,0.52,0.3],[0.43,0.66,0.4,0.23],[0.35,0.69,0.44,0.3]],"lead":1.51,"source":3,"gaps":[0.32,0.32]}],"speaker":"探検家"},
{"name":"直撃シュート","mood":"こっちに来る！","cue":1.45,"desc":"スタジアムでボールがカメラへ直撃し、レンズにヒビが走る。ボールを目で追う実況アナウンサーに声をつける。","takes":[{"name":"直撃の瞬間","hint":"Oh を短く、God は低めに","words":[[0.19,0.52,0.66,0.78],[0.25,0.72,0.6,0.59],[0.41,0.33,0.17,0.14]],"lead":1.47,"source":0,"gaps":[0.006,0.006]},{"name":"割れたの？","hint":"ひと息で続け、God の語尾を上げる","words":[[0.19,0.54,0.64,0.75],[0.23,0.77,0.73,0.73],[0.42,0.41,0.43,0.88]],"lead":1.79,"source":1,"gaps":[0.006,0.006]},{"name":"修理代が浮かんだ","hint":"Oh のあとで待ち、My を上げる","words":[[0.33,0.57,0.52,0.13],[0.25,0.35,0.47,0.59],[0.43,0.4,0.4,0.13]],"lead":1.84,"source":2,"gaps":[0.32,0.006]},{"name":"ヒビを見つめる","hint":"3語をひとつずつ区切る","words":[[0.34,0.73,0.69,0.19],[0.41,0.49,0.42,0.13],[0.38,0.53,0.32,0.15]],"lead":1.66,"source":3,"gaps":[0.26,0.28]}],"speaker":"実況アナウンサー"}
];
// Peak motion in pad widths and heights per second. Pass the full stroke on
// release, or a recent slice with a stationary point at "now" for live feedback.
function swipeEnergy(points,width,height){
 if(!Array.isArray(points)||!Number.isFinite(width)||!Number.isFinite(height)||!Number.isFinite(width+height)||width<1||height<1)return 0;
 const a=[];
 for(const p of points){
  if(!p||p.synthetic||!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.t))continue;
  if(a.length&&p.t<a[a.length-1].t)continue;
  const x=Math.min(1,Math.max(0,p.x/width)),y=Math.min(1,Math.max(0,p.y/height));
  const prev=a[a.length-1];
  if(prev&&p.t===prev.t&&x===prev.x&&y===prev.y)continue;
  a.push({x,y,t:p.t})
 }
 if(a.length<2||!Number.isFinite(a[a.length-1].t-a[0].t))return 0;
 // A single bad point that snaps back within 28 ms is not a deliberate flick.
 for(let i=1;i<a.length-1;i++){
  const p=a[i-1],q=a[i],r=a[i+1];
  if(r.t-p.t>0&&r.t-p.t<28&&Math.hypot(r.x-p.x,r.y-p.y)<.033&&Math.hypot(q.x-p.x,q.y-p.y)>.12){
   q.x=(p.x+r.x)/2;q.y=(p.y+r.y)/2
  }
 }
 // Several coalesced samples can share a timestamp. Distribute them over
 // the preceding gap, retaining the initial touch and the last position.
 for(let i=1,j;i<a.length;i=j){
  j=i+1;
  while(j<a.length&&a[j].t===a[i].t)j++;
  const start=a[i-1].t,span=a[i].t-start;
  for(let k=i;k<j-1;k++)a[k].t=start+span*(k-i+1)/(j-i)
 }
 let peak=0;
 // Measure net displacement over elapsed time, never the accumulated length
 // of a noisy line. The shorter window catches a flick followed by a hold.
 for(const ms of [108,58]){
  const gate=ms===108?.046:.074;
  let j=0;
  for(let i=1;i<a.length;i++){
   const end=a[i],target=end.t-ms;
   while(j+1<i&&a[j+1].t<=target)j++;
   const p=a[j],q=a[j+1],dt=q.t-p.t;
   const u=target<=p.t||dt<=0?0:Math.min(1,(target-p.t)/dt);
   const d=Math.hypot(end.x-p.x-(q.x-p.x)*u,end.y-p.y-(q.y-p.y)*u);
   if(d<=gate)continue;
   const trust=Math.min(1,(d-gate)/(ms===108?.005:.035));
   peak=Math.max(peak,1000*d*trust/ms)
  }
 }
 return 1-Math.exp(-((peak/2.32)**1.3))
}

// Treat pitch and emphasis as separate controls. Measure deliberate horizontal
// travel from the start or the last turn. A flick and hold retains the peak.
// Widths stay reachable even for long vowels. The guide uses the same scale.
function powerSpan(ms){return .30+.92*ms/(ms+550)}
function horizontalPower(pts,w){
 if(!pts?.length||!(w>0))return 0;
 let start=null,low,high,peak=0,prev=null;
 for(let i=0;i<pts.length;i++){
  const p=pts[i];if(p?.synthetic||!Number.isFinite(p?.x)||!Number.isFinite(p?.t)||prev&&p.t<prev.t)continue;
  if(!start){start=low=high=prev=p;continue}
  const next=pts[i+1];
  if(next&&!next.synthetic&&next.t>prev.t&&next.t-prev.t<30&&Math.abs(next.x-prev.x)<.035*w&&Math.abs(p.x-prev.x)>.125*w)continue;
  for(const a of [start,low,high]){
   const dx=Math.abs(p.x-a.x)/w;
   if(dx>.035)peak=Math.max(peak,(dx-.035)/powerSpan(p.t-a.t))
  }
  if(peak>=1)return 1;
  if(p.x<=low.x)low=p;
  if(p.x>=high.x)high=p;
  prev=p
 }
 return peak
}

// Finger height is pitch. Contact time alone sets duration, even with no moves.
const minVoiceMs=190,maxVoiceMs=1360;
function travelThreshold(w,h){return lim(Math.min(w,h)*.065,9,16)}
function voiceSeconds(ms){return Math.round(lim(ms,minVoiceMs,maxVoiceMs)/10)/100}
function stroke(points,width,height,horizontal=false){
 if(!Array.isArray(points)||!Number.isFinite(width)||!Number.isFinite(height)||!Number.isFinite(width+height)||width<1||height<1)return null;
 let raw=[];
 for(const p of points){
  if(!p||!Number.isFinite(p.t)||!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;
  if(raw.length&&p.t<raw.at(-1).t)continue;
  raw.push({x:lim(p.x,0,width),y:lim(p.y,0,height),t:p.t})
 }
 if(raw.length<2)return null;
 const first=raw[0],ms=raw.at(-1).t-first.t;
 if(!Number.isFinite(ms))return null;
 const moved=raw.some(p=>Math.hypot(p.x-first.x,p.y-first.y)>=travelThreshold(width,height));
 if(ms<minVoiceMs&&!moved)return null;
 const dur=voiceSeconds(ms),clean=[first];
 // Ignore small vertical jitter without dropping time spent at the same height.
 const tolerance=height*(horizontal?.003:.012);
 for(let i=1;i<raw.length;i++){
  const p=raw[i],last=clean.at(-1);
  if(Math.abs(p.y-last.y)<tolerance)p.y=last.y;
  if(i>1&&last.y===p.y&&clean.at(-2).y===p.y)clean.pop();
  clean.push(p)
 }
 if(ms<2)clean.forEach((p,i)=>p.t=i/(clean.length-1));
 const span=ms<2?1:ms;
 let j=1,curve=[];
 for(let i=0;i<=96;i++){
   const t=clean[0].t+span*i/96;
   while(j<clean.length-1&&clean[j].t<t)j++;
   const p=clean[j-1],q=clean[j],s=lim((t-p.t)/Math.max(.001,q.t-p.t));
   curve.push(lim(1-mix(p.y,q.y,s)/height));
 }
 curve=curve.map((v,i,a)=>i<2||i>94?v:(a[i-2]+2*a[i-1]+3*v+2*a[i+1]+a[i+2])/9);
 return {dur,curve,energy:horizontal?Math.round(100*horizontalPower(points,width))/100:swipeEnergy(points,width,height)};
}
const gaps=[.048,.062,0];
const special=j=>j===0||j===3||j===6;
function delivery(p,j){
 const a=p.curve,first=at(a,.075),last=at(a,.93),rise=last-first;
 let total=0,peak=0,dist=0,prior=first;
 for(let k=0;k<16;k++){const q=at(a,k/15);total+=q;peak=Math.max(peak,q);dist+=Math.abs(q-prior);prior=q}
 const mean=total/16,fast=1-smooth(.20,.83,p.dur),tremor=lim((dist-1)*.47),high=lim((peak-.23)*1.32);
 const power=lim(.11+.20*fast+.33*mean+.326*high+.115*Math.max(0,rise)+.1*tremor);
 return {power,fast,mean,high,rise,tremor,soft:1-smooth(.235,.75,power)}
}
function planLine(j,line,take){
 const scene=scenes[j];
 if(!line)return {lead:scene?.cue||0,gaps};
 const chosen=take||line.find(p=>p?.model)?.model;
 const template=scene?.takes.includes(chosen)?chosen:null;
 const first=line[0],style=first?delivery(first,j):null;
 const lead=template?template.lead:(scene?.cue||0)+(scene&&style?(.17+.12*(j===6))*(1.18-1.38*style.fast-.53*style.high)+.081*style.soft:0);
 const waits=[0,1].map(i=>{
  const before=line[i],after=line[i+1];
  if(!before||!after)return .02;
  if(after.gap!=null)return lim(after.gap,0,.50);
  const s=delivery(before,j);
  return lim(.006+.034*(1-s.fast)+.055*s.soft,.006,.12);
 });
 return {lead,gaps:waits,weight:1}
}
function performanceAt(notes,t){
 let attack=0,stress=0,tilt=0,waver=0,release=0,relief=0,breath=0,drive=0,settle=0;
 for(const n of notes){
  const s=n.env?.sync?.style;if(!s)continue;
  const a=t-n.time,b=a-n.dur;
  const accent=smooth(-.114,.055,a)*(1-smooth(.045,.44,a));
  const hold=smooth(-.065,.07,a)*(1-smooth(-.033,.29,b));
  const finish=smooth(-.162,.094,b)*(1-smooth(.053,.568,b));
  attack+=accent*s.power;stress+=hold*s.power;
  tilt+=hold*(s.mean-.48)+finish*s.rise*.62;
  waver+=hold*s.tremor;release+=finish*Math.max(0,-s.rise);
  breath+=smooth(-.198,-.079,a)*(1-smooth(-.067,.012,a))*(.39+.61*s.power);
  if(n.i===2){
   drive=s.power*smooth(-.103,.123,a)*(1-smooth(.086,.788,b));
   relief=(s.soft+.51*Math.max(0,-s.rise))*smooth(-.211,.47,b);settle=smooth(.07,.64,b)
  }
 }
 return {attack:lim(attack),stress:lim(stress),tilt:lim(tilt,-1,1),waver:lim(waver),release:lim(release),breath:lim(breath),drive,relief:lim(relief),settle}
}
const toDemo=t=>t.words.map((g,i)=>({dur:g[0],curve:g.slice(1),source:t.source,model:t,gap:i?t.gaps?.[i-1]:undefined}));
// Sample the actual rendered word so a held vowel stays open until its release.
function lipTrack(data){
 const n=Math.ceil(data.length/(SR*.005))+1,env=new Float32Array(n);let peak=.0001;
 for(let i=0;i<n;i++){
  const mid=Math.round((data.length-1)*i/(n-1)),start=Math.max(0,mid-156),end=Math.min(mid+156,data.length);
  let e=0;for(let j=start;j<end;j++)e+=data[j]*data[j];
  peak=Math.max(peak,env[i]=Math.sqrt(e/(end-start)));
 }
 for(let i=0;i<n;i++)env[i]/=peak;
 env.sync=data.sync;return env
}
function voicePose(notes,now){
 const p={word:-1,phase:0,jaw:0,round:0,wide:0,lip:0,pitch:.5,punch:0};
 for(const n of notes){
  const t=now-n.time,d=n.dur;if(t<0||t>=d)continue;
  const i=n.i,f=lim(t/d),sync=n.env.sync;
  const a=sync?sync.start:i===2?.039:i===1?lim(.22*d,.064,.11):0;
  const b=sync?sync.release:i===2?d-lim(d*.19,.048,.092):d;
  const mid=sync?sync.glide:mix(a,b,.45),u=lim((t-a)/(b-a));
  const pitch=at(sync?sync.curve:n.curve,u),amp=at(n.env,f);
  const gate=smooth(.007,.084,amp),on=smooth(0,Math.min(.025,d*.11),t)*(1-smooth(d-Math.min(.035,d*.13),d,t));
  const energy=gate*lim(.68+.19*Math.sqrt(amp)+.19*pitch);
  p.word=i;p.phase=f;p.pitch=mix(.5,pitch,on);
  if(i===0){
   const close=smooth(mid-(mid-a)*.32,b,t);
   p.round=on*(.81+.19*close);p.jaw=on*energy*(.79-.38*close);
  }else if(i===1){
   const open=smooth(a-.01,a+Math.min(.047,(b-a)*.22),t);
   const close=smooth(mid-(mid-a)*.16,b,t);
   p.lip=on*(1-open);p.wide=on*open*(.31+.67*close);
   p.jaw=on*open*energy*(.94-.58*close);
  }else{
   const open=smooth(.01,a+.008,t)*(1-smooth(b-Math.max(.016,.118*d),b+.015,t));
   p.wide=on*.5;p.jaw=on*energy*(.11+.98*open);
  }
  p.jaw=lim(p.jaw);p.punch=on*gate*(.17+pitch*.41+.42*p.jaw);return p
 }
 return p;
}
function heardTime(ac,r,ms){
 const audio=ac.currentTime;
 let delay=Number.isFinite(ac.outputLatency)&&ac.outputLatency>0?lim(ac.outputLatency,0,.6):0;
 let pos=audio-delay;
 try{
  const ts=ac.getOutputTimestamp?.();
  if(ts&&Number.isFinite(ts.contextTime)&&ts.contextTime>0&&Number.isFinite(ts.performanceTime)){
   const age=(ms-ts.performanceTime)/1000,out=ts.contextTime+age;
   if(age>=-.012&&age<.125&&out<=audio+.004&&out>=audio-.6){
    pos=Math.min(audio,out);r.observed=audio-pos;r.when=ms;
   }
  }
 }catch(_){}
 if(ms-r.when<400)pos=audio-r.observed;
 r.presented=Math.max(r.presented??-1,Math.min(audio,pos));return r.presented
}
function hz(y){return 103*Math.pow(2,1.52*lim(y))}
function phrasing(part){
 const inCurve=part.curve,sigma=lim(.014/part.dur,.013,.069),v=[];
 for(let j=0;j<=96;j++){
  let a=0,b=0;
  for(let i=-6;i<=6;i++){
   const w=Math.exp(-i*i/6);a+=w*at(inCurve,j/96+i*sigma*.52);b+=w;
  }
  v.push(a/b);
 }
 const jump=.046+part.dur*.076;
 for(let j=1;j<=96;j++)v[j]=lim(v[j],v[j-1]-jump,v[j-1]+jump);
 return v;
}
const ink='#2b1d37',cream='#fff5df',white='#fffefa',gold='#ffb234',coral='#ff6056',shade='#dc5728';
function buildSet(T,id,reduced=false){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,16/9,.12,42);
 const S=Math.sin,C=Math.cos,P=Math.PI,H=2*P,side=[1,-1,1,1,-1,1,-1,1,-1][id],dusk=[1,4,6,8].includes(id);
 const actor=CAST[id],woman=actor.sex==='F',keys=new Map(),geos=new Set(),mats=new Set(),moves=[],night=[1,6].includes(id);
 let seed=701+17*id;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const v=(x,y,z)=>new T.Vector3(x,y,z);
 const bg=[0x82c3d7,0x0c1935,0x6ec6ea,0xffaf88,0x280f2b,0x604037,0x13203e,0x496f6d,0x101d3b][id];
 scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,11.8,23);
 const sky=[0xfff4dc,0xa3e6ff,0xfff6e6,0xffead4,0xf4d1ff,0xffefce,0xc0d9ff,0xeeffd4,0xdbf6ff][id];
 camera.position.set(0,0,10);
 const hemi=new T.HemisphereLight(sky,night?0x755262:0xab858b,night?1.36:1.53);scene.add(hemi);
 function sun(color,p,x,y,z){let a=new T.DirectionalLight(color,p);a.position.set(x,y,z);scene.add(a);return a}
 const key=sun([0xffefdb,0xcbebff,0xffefda,0xffdeb9,0xffdfd4,0xffe8ce,0xd1e6ff,0xfff5dc,0xfff4eb][id],night?1.971:2.319,4*side,5,6);
 const rimLight=sun([0xffdb96,0x90ffed,0xffefac,0xffad68,0xff8088,0xffcf75,0x7edaff,0xeaff9f,0xa2ccff][id],night?2.35:2.939,-side*3,4,-5);
 const white=0xfffaf2,black=0x20171e,gold=0xd59938,red=0xcd3731,teal=0x197e85,blue=0x244375;
 function at3(o,p,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,...q)=>at3(new T.Group(),p,...q);
 function geom(g){geos.add(g);return g}
 const ballG=geom(new T.SphereGeometry(1,16,12)),tinyG=geom(new T.SphereGeometry(1,9,6)),boxG=geom(new T.BoxGeometry(1,1,1));
 const dull=new T.MeshStandardMaterial({vertexColors:true,roughness:.76});mats.add(dull);
 function mat(c,mode=''){
  const k=String(c)+mode;if(keys.has(k))return keys.get(k);
  let m=mode==='glow'?new T.MeshBasicMaterial({color:c}):mode==='mist'||mode==='ao'?new T.MeshBasicMaterial({color:c,transparent:true,opacity:mode==='ao'?.19:.185,depthWrite:false,side:T.DoubleSide}):new T.MeshStandardMaterial({color:c,roughness:mode==='wet'?.25:.76,metalness:mode==='metal'?.49:0});
  mats.add(m);keys.set(k,m);return m
 }
 function mesh(parent,shape,color,x=0,y=0,z=0,mode=''){
  const m=at3(new T.Mesh(shape,mat(color,mode)),parent,x,y,z);m.userData.pack=mode==='glow'?'glow':!mode;return m
 }
 function egg(p,x,y,z,a,b,c,color,mode=''){
  const m=mesh(p,Math.max(a,b,c)<.165?tinyG:ballG,color,x,y,z,mode);m.scale.set(a,b,c);return m
 }
 function box(p,x,y,z,a,b,c,color,mode=''){
  let m=mesh(p,boxG,color,x,y,z,mode);m.scale.set(a,b,c);return m
 }
 function cyl(p,x,y,z,a,b,h,c,n=24,mode=''){return mesh(p,geom(new T.CylinderGeometry(a,b,h,n)),c,x,y,z,mode)}
 function ring(p,x,y,z,r,t,c,mode=''){return mesh(p,geom(new T.TorusGeometry(r,t,7,30)),c,x,y,z,mode)}
 function line(p,pts,w,c,mode='',n=0){
  const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)));return mesh(p,geom(new T.TubeGeometry(curve,n||Math.max(4,pts.length*2),w,6,false)),c,0,0,0,mode)
 }
 function loft(p,rows,c,fn=null,num=28,mode=''){
  let pts=[],tri=[];
  rows.forEach(([y,rx,rz,z=0],j)=>{
   for(let k=0;k<num;k++){
    const a=k*H/num,x=rx*S(a),q=rz*C(a)+z;
    pts.push(...(fn?fn(x,y,q,a,j):[x,y,q]));
    if(j){let h=j*num+k,l=j*num+(k+1)%num;tri.push(h-num,l-num,h,l-num,l,h)}
   }
  });
  const geo=geom(new T.BufferGeometry());geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(tri);geo.computeVertexNormals();
  return mesh(p,geo,c,0,0,0,mode)
 }
 function shadow(p,x,y,z,rx,rz){return egg(p,x,y,z,rx,.012,rz,0x200f20,'ao')}
 const emission=new T.MeshBasicMaterial({vertexColors:true});mats.add(emission);
 function pack(p,kind=true){
  const a=[],n=[],cl=[],ind=[];
  for(const child of p.children.slice()){
   if(child.isGroup){if(kind===true)pack(child);continue}
   if(child.userData.pack!==kind)continue;
   child.updateMatrix();
   const geo=child.geometry,col=child.material.color,po=geo.attributes.position,no=geo.attributes.normal;
   const offset=a.length/3,nm=new T.Matrix3().getNormalMatrix(child.matrix),q=v();
   for(let i=0;i<po.count;i++){
    q.fromBufferAttribute(po,i).applyMatrix4(child.matrix);a.push(q.x,q.y,q.z);
    q.fromBufferAttribute(no,i).applyNormalMatrix(nm);n.push(q.x,q.y,q.z);cl.push(col.r,col.g,col.b)
   }
   if(geo.index){for(const i of geo.index.array)ind.push(offset+i)}
   else for(let i=0;i<po.count;i++)ind.push(offset+i);
   p.remove(child);
  }
  if(kind===true)pack(p,'glow');
  if(!a.length)return;
  const g=geom(new T.BufferGeometry());for(let [k,x] of [['position',a],['normal',n],['color',cl]])g.setAttribute(k,new T.Float32BufferAttribute(x,3));
  g.setIndex(ind);p.add(new T.Mesh(g,kind===true?dull:emission))
 }
 const stage=group(scene),set=group(stage),star=group(stage,-side*2.34,.28,1.33),neck=group(star,0,-.65,0),head=group(neck,0,.65,0);
 if(id===0||id===5)star.position.z=.571;
 if(id===3)star.position.z=1.094;
 const [skin,hair,coat,accent,pupil]=[
 [0xe5ac87,0x49241c,0xfff9eb,0xba3245,0x74543b],
 [0xb4724e,0x36251d,0x265165,0xf2ae46,0x433a2b],
 [0xe7a27a,0x211c23,0xe04b56,0xffdf81,0x6d4535],
 [0xc48d6b,0xbdb9a9,0x1c314f,0xeebe50,0x437c92],
 [0x95523b,0x1d1417,0x452a71,0xe44664,0x492920],
 [0xf2ba97,0x20171b,0x14786b,0xf4bb5d,0x503221],
 [0xf5c1a3,0x863421,0x6b5f97,0xfcd675,0x518c80],
 [0x83472f,0x251920,0x586644,0xf2a660,0x35231d],
 [0xc8875e,0x282020,0x26476c,0xe6802a,0x422722]
 ][id];
 const shade=(color,s)=>new T.Color(color).multiplyScalar(s).getHex(),lip=woman?shade(0xb95051,id===4||id===7?.65:1):shade(skin,.49);
 const hairlight=shade(hair,1.41),dark=shade(skin,.49);
 const shape=[.982,1.103,.971,1.062,1.01,1.019,.965,1.001,1.053][id];
 // A continuous face surface. The jaw vertices move with the lower lip.
 const profile=[[-.989,.013,.02,.25],[-.953,.208,.245,.257],[-.896,.308,.423,.195],[-.807,.438,.51,.121],[-.67,woman?.529:.572,.592,.076],[-.49,.614,.673,.024],[-.27,.68,.731,-.011],[-.08,.707,.751,-.032],[.14,.715,.765,-.038],[.35,.709,.768,-.051],[.56,.666,.714,-.068],[.74,.56,.596,-.084],[.91,.386,.429,-.081],[.985,.196,.223,-.06],[1.014,.001,.001,-.05]];
 // Round the jaw and nape without shifting the mouth or eye landmarks.
 const rows=[];
 for(let i=1;i<profile.length;i++)for(let k=0;k<4;k++){
  const t=k/4;
  rows.push(profile[i-1].map((x,j)=>{
   const b=profile[i][j];if(!j||i>6)return mix(x,b,t);
   const v=(b-profile[Math.max(0,i-2)][j])*.5,w=(profile[i+1][j]-x)*.5;
   return x+t*(v+t*(3*(b-x)-2*v-w+t*(2*(x-b)+v+w)))
  }));
 }
 rows[0][1]=rows[0][2]=.0001;rows.push(profile.at(-1));
 const ga=(x,y,w,h)=>Math.exp(-(x*x/w/w+y*y/h/h));
 function face(x,y,z,a){
  const u=Math.abs(x),front=Math.max(0,C(a));
  const form=-.07*ga(u-.291,y-.038,.211,.115)+.04*ga(u-.298,y-.19,.23,.082)+
   .071*ga(u-.362,y+.207,.19,.195)+.131*ga(x,y+.049,.096,.25)+.19*ga(x,y+.207,.115,.087)+
   .051*ga(u-.106,y+.241,.068,.053)+.041*ga(x,y+.456,.27,.146)+.052*ga(x,y+.785,.225,.123);
  return [x*shape,y,z+front*form]
 }
 const skull=loft(head,rows,skin,face,68,'skin');
 const pos=skull.geometry.attributes.position,rest=pos.array.slice();skull.frustumCulled=false;
 const muscle=new Float32Array(pos.count*2);
 const vert=[];for(let i=0;i<pos.count;i++){const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];
  const edge=Math.abs(x);
  muscle[2*i]=smooth(.399,.83,-y)*smooth(-.66,.24,z);
  muscle[2*i+1]=ga(edge-.374,y+.273,.237,.134)*smooth(.23,.57,z);
  let c=new T.Color(skin);if(z>0){
   c.lerp(new T.Color(0xcf6551),.159*ga(x,y+.224,.141,.116));
   c.multiplyScalar(1-.128*ga(edge-.259,y-.146,.239,.085)-.104*ga(x,y+.36,.035,.086)-.113*ga(edge-.49,y+.5,.281,.32));
   if(!woman)c.lerp(new T.Color(0x39303a),.21*smooth(.39,.66,-y)*smooth(.3,.57,z));

   c.lerp(new T.Color(0xc16455),.31*ga(Math.abs(x)-.398,y+.226,.171,.126));
   c.multiplyScalar(1-.115*smooth(.15,.55,y)-.09*smooth(.39,.68,Math.abs(x))-.18*ga(Math.abs(x)-.27,y-.061,.268,.11)-.16*ga(x,y+.287,.12,.059)-.13*ga(x,y+.614,.26,.085));
  }vert.push(c.r,c.g,c.b)
 }
 skull.geometry.setAttribute('color',new T.Float32BufferAttribute(vert,3));skull.material=dull;
  // The iris retains its radius when the lids close.
 function makeEyes(e){
  const cols=34,rows=16,par=e.socket;
  const surface=geom(new T.BufferGeometry()),tri=[],coords=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   coords.push(0,0,0);
   if(i&&j){let k=j*(cols+1)+i;tri.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)}
  }
  const points=new T.Float32BufferAttribute(coords,3),inks=new T.Float32BufferAttribute(coords,3);
  surface.setIndex(tri);surface.setAttribute('position',points);surface.setAttribute('color',inks);
  const globe=at3(new T.Mesh(surface,dull),par);globe.frustumCulled=false;
  const iris=new T.Color(pupil),whiteEye=new T.Color(0xfff5ee),c=new T.Color(),rim=new T.Color(0x21141c),centre=new T.Color(0x0e0c13);
  const top=group(par),bottom=group(par);
  line(top,[[-.18,0,-.005],[-.089,.065,.04],[.012,.075,.047],[.104,.057,.035],[.179,.003,-.009]],woman?.012:.01,shade(hair,.29));
  line(bottom,[[-.166,0,0],[-.085,-.045,.04],[0,-.059,.048],[.1,-.041,.033],[.165,0,0]],.008,shade(skin,.49));
  if(woman)for(let k=0;k<5;k++){
   let u=.101+.0146*k;
   line(top,[[e.d*u,.06-.009*k,.036-k*.005],[e.d*(u+.025+.004*k),.091-.008*k,.048-k*.005]],.0045,shade(hair,.38))
  }
  const spark=group(par);egg(spark,.019,.023,0,.014,.014,.006,0xffffff,'glow');egg(spark,-.022,-.018,0,.006,.006,.004,0xe1efff,'glow');
  const last=[-1,0,0];
  e.refresh=()=>{
   if(!par.visible)return;
   const open=lim(1.129*par.scale.y,.1,1.39),xx=lim(e.look.position.x,-.065,.065),yy=lim(e.look.position.y,-.034,.034);
   par.scale.y=1;
   if(open===last[0]&&xx===last[1]&&yy===last[2])return;
   last[0]=open;last[1]=xx;last[2]=yy;
   const upper=.079*open,lower=.054*(.32+.68*open),radius=woman?.071:.066;
   top.scale.y=open;bottom.scale.y=.32+.68*open;
   spark.position.set(xx,yy,.065);spark.visible=open>.61&&yy+.019<upper;
   for(let i=0;i<=cols;i++){
    const n=(i*2-cols)/cols,x=.177*n,h=1-n*n,d=x-xx;
    for(let j=0;j<=rows;j++){
     const u=j/rows,y=h*mix(-lower,upper,u)+e.d*.004*n,z=.054*h-2.35*y*y;
     const q=y-yy,r=Math.sqrt(d*d+q*q)/radius,k=j*(cols+1)+i;
     points.setXYZ(k,x,y,.009+.83*z);
     if(r<1.067){
      c.copy(iris).multiplyScalar((1.096-q*6.89)*(.953+.079*S(957*d+440*q)));
      c.lerp(centre,1-smooth(.45,.54,r));c.lerp(rim,smooth(.81,.969,r));
      if(r>1)c.lerp(whiteEye,smooth(1,1.067,r))
     }else c.copy(whiteEye);
     c.multiplyScalar(1-.37*smooth(.683,1,u)-.21*n*n);
     inks.setXYZ(k,c.r,c.g,c.b)
    }
   }
   points.needsUpdate=true;inks.needsUpdate=true;surface.computeVertexNormals()
  };
  e.refresh()
 }
 const eyes=[],brows=[];
 for(let d of [-1,1]){
  egg(head,d*.087,-.222,.851,.051,.042,.039,shade(skin,.96));
  const ear=group(head,d*.691*shape,-.134,-.022);
  ear.rotation.y=d*.99;ear.rotation.z=-d*.125;
  egg(ear,0,-.01,0,.131,.208,.084,shade(skin,.923));
  egg(ear,0,.013,.064,.087,.135,.028,shade(skin,.663));
  line(ear,[[d*.043,-.154,.038],[d*.101,-.069,.04],[d*.118,.068,.037],[d*.084,.16,.043],[d*.014,.193,.024],[-d*.071,.154,.046],[-d*.104,.091,.051]],.024,skin,'',16);
  line(ear,[[d*.009,-.1,.073],[d*.05,-.019,.087],[d*.027,.055,.091],[-d*.031,.098,.082]],.015,shade(skin,.925));
  egg(ear,-d*.045,-.017,.088,.025,.052,.02,shade(skin,.5));
  egg(ear,-d*.078,-.037,.082,.032,.046,.023,skin);
  egg(ear,-d*.004,-.148,.016,.071,.082,.052,skin);
  egg(head,d*.076,-.261,.88,.034,.012,.018,shade(skin,.29)).rotation.z=d*-.18;
  if(woman&&id!==7){
   egg(ear,0,-.185,.072,.033,.033,.033,gold,'metal');
   egg(ear,0,-.23,.078,.038,.059,.037,id===2?accent:gold,'metal')
  }
  const socket=group(head,d*.285*shape,.033,.642);socket.rotation.y=d*.367;
  const look=group(socket);
  eyes.push({socket,look,d});makeEyes(eyes.at(-1));
  const brow=group(head,d*.293*shape,.196,.681);brow.rotation.y=d*.394;
  line(brow,[[-d*.17,0,.007],[-d*.06,.042,.041],[d*.07,.048,.032],[d*.192,.006,-.035]],woman?.023:.034,shade(hair,.82));brows.push(brow);
  if([5,8].includes(id)){const lens=ring(head,d*.29,.03,.751,.217,.016,id===5?black:0x413126);lens.scale.y=.822;lens.rotation.y=d*.24;line(head,[[d*.492,.076,.69],[d*.653,.068,.503],[d*.749,-.002,-.028]],.014,black)}
 }
 if([5,8].includes(id))line(head,[[-.085,.04,.807],[0,.064,.846],[.085,.04,.807]],.016,black);
 const mouth=group(head,0,-.464,.745);
 const cavity=egg(mouth,0,0,0,1,1,1,0x351420,'mouth');
 const teeth=egg(mouth,0,0,0,1,1,1,0xfff0d9,'mouth'),tongue=egg(mouth,0,0,0,1,1,1,0xa4444b,'wet');
 const rims=[-1,1].map(d=>{const obj=egg(mouth,0,0,0,1,1,1,d===1?shade(lip,.82):lip,'mouth');obj.geometry=geom(new T.SphereGeometry(1,28,10));obj.base=obj.geometry.attributes.position.array.slice();obj.frustumCulled=false;return obj});
 for(const d of [-1,1]){
  const s=.292*shape*d;
  line(head,[[s-.167*d,.056,.682],[s-.061*d,.146,.69],[s+.09*d,.139,.631],[s+.194*d,.057,.528]],.007,shade(skin,.57));
  if([0,2,6,7].includes(id))for(let k=0;k<8;k++){
   let x=.298+.161*rand(),y=-.149-.109*rand(),r=.006+.007*rand();
   let f=face(x,y,.731*Math.sqrt(1-(x/.685)**2)-.015,Math.asin(x/.685));
   egg(head,f[0]*d,y,f[2]+.004,r,r*.77,.008,shade(skin,.54))
  }

 }
 const whiskers=id===3?group(head):null;
 if(whiskers){
  // Follow the jaw from the underside of the chin to the sideburns.
  const chart=(a,j)=>{
   const x=S(a),u=x*x,z=C(a),b=Math.max(0,-z);
   const rows=[[.383,.234,.143,-.903,.391],[.479,.35,.15,-1.042,.421],[.542,.453,.167,-1.077,.462],
               [.585,.502,.169,-1.042,.488],[.63,.537,.177,-.96,.513],[.651,.547,.196,-.863,.542],
               [.659,.539,.195,-.772,.55],[.611,.501,.163,-.76,.539]];
   const [rx,rz,t,y,k]=rows[j];
   const curl=.008*C(63*a+j*.31);
   return [x*(rx-.186*b+curl),y+k*u+.156*b+curl,z*(rz-.284*b+curl)+t]
  };
  loft(whiskers,Array.from({length:8},(_,i)=>[i,1,1]),hair,(x,y,z,a,j)=>chart(a,j),98);
  for(let i=-23;i<=23;i++){
   const a=i*.063;
   line(whiskers,[6,5,4,3,2].map(j=>chart(a+.031*C(a*4+j*.71),j)),.006,shade(hair,.944+.149*S(i*4.533)),'',7)
  }
 }
 let last=-1,lastSmile=-1;
 function express(r,smile){
  if(whiskers)whiskers.position.set(0,-.111*r.jaw,-.026*r.jaw);
  const j=r.jaw,w=(woman?.199:.209)-.079*r.round+.044*r.wide+.021*smile,dy=.002+j*.141;
  if(last!==j||lastSmile!==smile){
   for(let i=0;i<pos.count;i++){
    const v=muscle[2*i],p=muscle[2*i+1]*smile;
    pos.setY(i,rest[3*i+1]-.122*v*j+.045*p);
    pos.setZ(i,rest[3*i+2]-.031*v*j+.027*p)
   }
   pos.needsUpdate=true;last=j;lastSmile=smile;skull.geometry.computeVertexNormals()
  }
  mouth.position.set(0,-.456-.049*j,.743+.024*r.round-.012*j);
  cavity.scale.set(w*1.014,dy,.048);cavity.position.z=-.008;
  teeth.visible=j>.165;teeth.position.set(0,dy*.68,.023);teeth.scale.set(w*.71,dy*(.153+.042*r.wide),.016);
  tongue.visible=j>.26;tongue.position.set(0,-dy*.541,.016);tongue.scale.set(w*.725,dy*.303,.023);
  rims.forEach((o,k)=>{
   const q=o.geometry.attributes.position,b=o.base,d=k===0?-1:1;
   for(let i=0;i<q.count;i++){
    let x=b[3*i],y=b[3*i+1],z=b[3*i+2],u=Math.sqrt(Math.max(0,1-x*x)),lipH=(k?.025:.033)*(1-.35*r.lip);
    let cupid=k?.009*Math.exp(-((Math.abs(x)-.26)**2)/.035):0;
    q.setXYZ(i,x*w*1.084,(dy-.001)*u*d+smile*x*x*.055+y*lipH+d*(.009*u+cupid),z*.032+.025-.05*x*x)
   }
   q.needsUpdate=true;o.geometry.computeVertexNormals();
  });
 }
 // Hairline, locks and character wardrobe.
 const collar=shade(coat,.6),formal=[3,4,8].includes(id);
 loft(star,[[-3.067,.001,.001],[-3.067,.996,.478],[-3,1.035,.51],[-2.433,1.012,.529],[-2.09,1.082,.54],[-1.619,1.137,.577],[-1.403,1.035,.514],[-1.203,.648,.418],[-1.131,.38,.35],[-1.12,.24,.236]],coat);
 cyl(star,0,-.986,0,.304,.307,.84,skin);
 cyl(star,0,-1.214,0,.391,.442,.16,formal?white:collar);
 if(formal){
  egg(star,0,-1.713,.505,.34,.534,.073,white);
  for(let d of [-1,1])box(star,d*.37,-1.679,.525,.262,1.026,.087,collar).rotation.z=-d*.469;
  if(id===4){for(let d of [-1,1])egg(star,d*.111,-1.374,.553,.134,.103,.06,accent).rotation.z=d*.24;egg(star,0,-1.36,.601,.064,.072,.052,accent)}
  else{box(star,0,-1.8,.613,.138,.81,.056,id===8?red:blue);egg(star,0,-1.356,.611,.097,.085,.064,accent)}
 }
 if(id===0){for(let d of [-1,1]){for(let j=0;j<4;j++)egg(star,.24*d,-1.457-j*.22,.567,.044,.044,.036,0x512b2a);line(star,[[d*.48,-1.185,.26],[d*.224,-1.3,.472],[-d*.055,-1.53,.56]],.027,accent)}}
 if(id===1||id===7){for(let d of [-1,1]){box(star,d*.59,-1.947,.486,.161,1.36,.098,0x5d3827).rotation.z=d*.152;box(star,d*.646,-1.647,.561,.213,.164,.062,gold)}}
 if(id===2||id===5||id===6){for(let d of [-1,1])line(star,[[d*.409,-1.18,.123],[d*.31,-1.287,.417],[d*.085,-1.432,.557],[d*.1,-1.7,.59]],.022,id===2?gold:white)}
 // One hair surface around the skull. Its bottom edge folds under at the
 // tips, with a full back panel on the longer styles. Tuck the crown inside hats.
 const full=woman&&id!==0,hatted=[0,1,2,3,7].includes(id);
 const countHair=104,nh=32,shades=[],silk=new T.Color(hair);
 const scalp=loft(head,Array.from({length:nh+1},(_,i)=>[i,1,1]),hair,(x,_,z,a,j)=>{
  const f=Math.max(0,z),rear=Math.max(0,-z),dry=j===0;
  const band=1-smooth(full?.026:.168,full?.461:.547,z);
  const edge=.468-.145*x*x+.043*S(3*a+.41*id)+.018*C(7*a)
     -(full?(id===6?1.304:id===4?1.496:1.424)+.098*rear+.039*C(8*a+id)+.035*S(16*a+id):.416+.496*rear**.65+.019*S(19*a))*band;
  const phi=lim((j-1)/(nh-1)),y=mix(edge,hatted?.874:1.153,phi);
  let k=1;
  while(k<profile.length-1&&y>profile[k][0])k++;
  const prev=profile[k-1],next=profile[k];
  const u=lim((y-prev[0])/(next[0]-prev[0]));
  const body=smooth(-.32,.222,y),long=full?1-body:0;
  const root=.115-.058*f,hi=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(y-.647)/.506),2)));
  const cap=hatted?smooth(.625,.854,y):0;
  const wa=a+.152*y+.033*S(5*y+3*a)+.159*x;
  const curl=.018*C(21*wa)+.008*S(41*wa)+long*.023*S(9*wa);
  const inset=(dry?.134:0)+.017*(1-smooth(.01,.157,phi));
  const taper=lim((1-cap)*hi);
  const radiusX=mix(mix(prev[1],next[1],u)*shape+root,.842+.038*S(5*y+id),long);
  const radiusZ=mix(mix(prev[2],next[2],u)+root,.925+.027*S(7*y),long);
  const width=mix(radiusX,.758,smooth(.594,.937,y));
  const deep=mix(radiusZ,.784,smooth(.594,.937,y));
  const horizon=full?.059*long*S(5*y+a*2):0;
  const mid=mix(mix(prev[3],next[3],u),-.066+horizon,long);
  const sheen=.88+.088*S(25*wa)+.065*C(14*wa)+.103*C(43*wa)+.286*ga(y-.138,0,.195,1)+.067*S(6*a+3*y);
  const light=lim(sheen,.55,1.54)*(dry?.544:1);
  shades.push(silk.r*light,silk.g*light,silk.b*light);
  return [x*(width+curl-inset)*taper,y+(dry?.035:0),mid+z*(deep+curl-inset)*taper]
 },countHair,'scalp');
 const silkMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.824,side:T.DoubleSide});mats.add(silkMat);
 scalp.material=silkMat;
 scalp.geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3));
 if(id===0){
  const bun=group(head,0,-.077,-.801);
  egg(bun,0,0,0,.389,.319,.268,hair);
  for(let i=0;i<9;i++){
   const a=i*H/9;
   line(bun,[[.322*C(a),.284*S(a),-.041],[.279*C(a+.45),.234*S(a+.45),-.167],[.148*C(a+.691),.131*S(a+.691),-.239],[.023*C(a),.022*S(a),-.261]],.018,shade(hair,.97+.34*S(a*4)))
  }
 }
 for(let d of [-1,1]){
  // Draw from the scene seed as before, keeping all prop variation stable.
  const n=woman?13:7;
  for(let i=0;i<n;i++){
   const g=rand(),u=i/(n-1),spread=.034+.024*g;
   if(i>=6)continue;
   const f=i/5,dx=.056*f,dy=.051*S(i*2);
   const points=[[d*(.243+dx),hatted?.581:.83,hatted?.598:.478],[d*(.477+dx),.488+f*.065,.523-.073*f],[d*(.619+dx),.347,.412-.063*f],[d*(.696*shape+dx*.5),.121,.279-.042*f]];
   if(full){
    points.push([d*(.743+.037*f),-.325+.04*f,.203-.064*f],[d*(.779+.031*S(i)),-.713,.143-.129*f],[d*(.753+.043*C(i)), (id===6?-.916:id===4?-1.109:-1.019)+dy,-.018+.105*f])
   }else points.push([d*(.686*shape+.022*f),-.116+.064*f,.218-.039*f]);
   line(head,points,spread*(1-.23*f),shade(hair,.861+.41*g),'',13)
  }
 }
 if(id===4||id===6)for(let k=0;k<9;k++){
   const f=k/8;line(head,[[-.423,.698+f*.171,.418],[.051,.655+.112*f,.663],[.5,.39+.189*f,.529],[.678,.181+.138*f,.32]],.032,k%3===0?hairlight:hair)
 }
 if(id===0){
  loft(head,[[.565,.66,.649,-.021],[.578,.769,.777,-.034],[.636,.784,.792,-.034],[.876,.762,.772,-.045],[.956,.671,.696,-.045]],white,null,48);
  for(let i=0;i<9;i++){
   const a=i*H/9;
   egg(head,C(a)*.508,1.088+.035*C(a*3),-.045+.477*S(a),.366,.369,.359,shade(white,.951+.039*S(a*4)));
   const s=group(head,0,.706,-.035);s.rotation.y=a;
   line(s,[[0,-.055,.789],[.022,.056,.778],[.037,.131,.773]],.007,0xeadfd4)
  }
  egg(head,0,1.274,0,.584,.244,.598,white)
 }
 if([1,2,3,7].includes(id)){
  const color=id===7?0xb69556:id===1?0x70442c:id===3?white:0xdca963,sea=id===3;
  const radius=sea?.843:id===2?1.137:1.029;
  const ripple=(x,y,z,a,j)=>[x,y+(sea?0:.051*C(2*a+.034)*Math.max(0,Math.hypot(x,z)-.707)*2.43),z];
  loft(head,[[.597,0,0],[.603,.795,.867,-.021],[.613,radius-.014,radius-.014,-.029],[.639,radius,radius,-.029],[.659,radius-.026,radius-.026,-.029],[.689,.793,.812,-.028],[.69,0,0]],color,ripple,54);
  const top=sea?.881:.709;
  loft(head,[[.622,.744,.762,-.031],[.669,.788,.812,-.032],[1.087,top,top+.028,-.042],[1.158,top-.021,top,-.042],[1.19,top-.112,top-.096,-.043],[1.204,0,0,-.042]],color,null,48);
  const trim=sea?blue:id===1?0xb88850:id===7?0x855236:accent;
  loft(head,[[.662,.778,.798,-.032],[.685,.809,.834,-.032],[.805,sea?.841:.787,sea?.864:.809,-.038],[.818,sea?.803:.747,sea?.826:.777,-.038]],trim,null,48);
  if(sea){
   egg(head,0,.61,.748,.701,.046,.47,0x171a29);
   ring(head,0,.961,.845,.124,.022,gold);
   line(head,[[-.663,.764,.461],[-.456,.718,.69],[0,.698,.838],[.456,.718,.69],[.663,.764,.461]],.015,gold)
  }
  if(id===2||id===7)for(let i=0;i<5;i++){
   const r=radius-.019-.034*i;
   const curve=Array.from({length:57},(_,i)=>ripple(r*S(i*H/56),.658+.004*i/56,r*C(i*H/56)-.028,i*H/56));
   line(head,curve,.009,shade(color,1.237),'',54)
  }
 }
 if(id===3||id===1){
  for(let d of [-1,1]){
   egg(head,d*.151,-.372,.767,.162,.06,.047,hair).rotation.z=-d*.269;
   if(id===3){
    egg(head,.588*d,-.537,.346,.069,.078,.069,hair);
    line(head,[[d*.728,.012,.199],[d*.696,-.204,.234],[d*.624,-.449,.304],[d*.588,-.537,.346]],.069,hair);
   }
  }
 }
 if(id===8){
  line(head,[[-.79,0,0],[-.808,.568,0],[0,1.191,0],[.808,.568,0],[.79,0,0]],.061,black);
  for(const d of [-1,1])egg(head,d*.805,-.085,0,.168,.268,.196,0x242635);
  line(head,[[.867,-.097,.1],[.78,-.458,.44],[.37,-.596,.84]],.026,black);egg(head,.363,-.591,.849,.117,.071,.07,black);
 }
 const arm=group(star,side*.906,-1.585,.033),hand=group(arm,0,.835,.163);
 loft(arm,[[.11,.174,.174,.079],[.23,.183,.168,.106],[.432,.153,.148,.135],[.696,.113,.096,.154],[.827,.108,.083,.158]],skin,null,18);
 cyl(arm,0,.237,.113,.19,.198,.09,shade(coat,.83));
 cyl(arm,0,.273,.114,.188,.193,.019,shade(coat,1.16));
  // Lap seams, piping and turnback cuffs follow the same physical joints.
 const cap=group(star,side*.908,-1.529,.017);
 const shoulderLine=group(star,side*.351,-1.226,.009);
 const clavicle=egg(shoulderLine,0,0,0,.214,.214,.236,coat);
 clavicle.userData.pack=false;
 const rollCollar=v(),seamVector=v(0,1,0);
 const seam=shade(coat,.67),thread=shade(coat,1.25);
 for(let d of [-1,1]){
  for(let k=0;k<2;k++){
   const q=k*.025;
   line(star,[[d*(.952+q),-1.485,.227],[d*(.898+q),-1.641,.351],[d*(.837+q),-1.846,.372],[d*(.788+q),-2.118,.368]],.008,k?thread:seam)
  }
 }
 if(id===1||id===7){
  // Work shirt under leather straps.
  for(let d of [-1,1]){
   line(star,[[d*.363,-1.109,.223],[d*.402,-1.363,.437],[d*.243,-1.281,.447],[d*.078,-1.396,.533]],.029,shade(coat,.62));
   line(star,[[d*.377,-1.157,.261],[d*.386,-1.302,.441],[d*.19,-1.246,.429]],.061,shade(coat,1.179));
   for(let k=0;k<8;k++)box(star,d*(.598-.013*k),-1.784-.081*k,.549,.011,.045,.016,0xc69467);
   for(let r of [-1,1])egg(star,d*.644+r*.062,-1.651,.601,.018,.019,.015,0xffe792)
  }
  line(star,[[0,-1.284,.447],[0,-1.613,.58],[0,-2.535,.525]],.021,seam);
  for(let j=0;j<4;j++)egg(star,0,-1.497-j*.258,.584-.007*j,.039,.039,.024,0xecca85);
  for(let k=0;k<3;k++)line(star,[[.17,-1.812+k*.022,.582],[.398,-1.812+k*.022,.543],[.514,-1.812+k*.022,.499]],.015,k===1?thread:seam);
 }else if(id===2){
  // A striped panel and a small sun patch.
  for(let d of [-1,1])for(let k=0;k<2;k++){
   const y=-1.983-.104*k;
   line(star,[[0,y,.564],[.346*d,y,.53],[.69*d,y,.445],[.871*d,y,.354],[1.068*d,y,.151]],k?.025:.067,k?white:accent)
  }
  egg(star,-.469,-1.635,.543,.101,.101,.013,accent);
  for(let k=0;k<8;k++){
   const x=S(k*P/4),y=C(k*P/4);
   line(star,[[-.469+.123*x,-1.635+.123*y,.556],[-.469+.157*x,-1.635+.157*y,.562]],.012,accent)
  }
 }else if(id===6){
  for(let d of [-1,1]){
   const eye=ring(star,d*.25,-1.333,.545,.041,.014,gold);
   line(star,[[d*.242,-1.323,.576],[d*.146,-1.579,.611],[d*.175,-1.941,.609]],.021,white);
   cyl(star,d*.175,-1.944,.612,.024,.024,.083,0x8897ad)
  }
 }
 const feature=special(id),still=performanceAt([],0),hooks={},fingers=[],locks=[];
 let a0=still,sleeveProfile;
 {
  for(const d of [-1,1]){
   const lock=group(head,d*.659*shape,.395,.325);locks.push(lock);
   for(let i=0;i<5;i++){
    const x=.017*i;
    line(lock,[[d*x,0,-x],[d*(x+.02),-.23,-x+.002],[d*(.027+x),-.381+.01*i,-.044-x],[d*(.027+x),full?-.68:-.483,-.096-x]],.014-i*.001,shade(hair,i===1?1.75:.89+i*.09))
   }
   for(let i=0;i<4;i++){
    const v=.027*i;
    line(star,[[d*(.39+v),-1.174-v,.28],[d*(.499+v),-1.227-v,.339],[d*(.81+v),-1.344-v,.214],[d*(.99+v),-1.493-v,.145]],.011,shade(coat,i%2?.81:1.08))
   }
   if(id===3){
    line(star,[[d*.423,-1.167,.282],[d*.698,-1.23,.33],[d*.995,-1.391,.248]],.047,0x142235);
    for(let k=0;k<3;k++)line(star,[[d*(.72+k*.061),-1.26-.027*k,.369],[d*(.762+k*.056),-1.278-.027*k,.006]],.023,gold);
    for(let i=0;i<6;i++){const yy=-.351-i*.009;line(head,[[d*.029,yy,.799],[d*.129,yy-.009,.833],[d*.303,yy-.06,.754]],.006,shade(hair,i%3?1.16:.59))}
   }else if(id===6){
    line(star,[[d*.282,-.934,-.32],[d*.65,-.945,-.083],[d*.596,-1.192,.27],[d*.156,-1.357,.485]],.119,shade(coat,.76));
    ring(star,d*.245,-1.346,.519,.058,.013,gold)
   }else if(id===0){
    line(head,[[d*.71,.617,.206],[d*.496,.595,.524],[0,.59,.688]],.019,0xccbfa9);
    line(star,[[d*.31,-1.101,.118],[d*.23,-1.19,.34],[0,-1.23,.407]],.069,accent)
   }
  }
  if(id===3){line(head,[[0,1.038,.889],[0,.899,.889]],.016,gold);line(head,[[-.083,.946,.889],[0,.894,.889],[.083,.946,.889]],.014,gold)}
  for(const e of eyes){
   e.lid=group(head,e.socket.position.x,.018,.668);e.lid.rotation.y=e.socket.rotation.y;
   line(e.lid,[[-.168,0,.003],[0,-.021,.041],[.162,.005,0]],.012,shade(hair,.43));
  }
 // A single sleeve runs from shoulder to turned cuff. Sweep a rounded
 // elbow between the two fixed-length bones instead of scaling two tubes.
 sleeveProfile=[[-1.173,.008],[-1.137,.135],[-1.054,.237],[-.957,.268],[-.873,.264],[-.751,.25],[-.57,.237],[-.456,.223],[-.368,.229],[-.312,.216],[-.267,.218],[-.215,.212],[-.156,.221],[-.095,.216],[0,.214],[.095,.216],[.156,.209],[.218,.222],[.258,.212],[.327,.208],[.428,.201],[.523,.189],[.583,.177]];
 hooks.elbow=loft(star,sleeveProfile.map(([s,r])=>[s,r,r]),coat,null,24,'arm');
  hooks.elbow.frustumCulled=false;
  hooks.dv=v();hooks.ey=v(0,1,0);
  const cuff=group(arm,0,.587,.157);
  for(let h=0;h<3;h++)cyl(cuff,0,h*.047,0,.169-h*.009,.175-h*.009,.052,h===1?accent:coat);
 }
 // Local frame +Y from wrist to fingers, +Z on palm. Flexible cross-sections
 // bridge the phalanges, including the fold on the inside of each joint.
 function makeGlove(parent,dir,mode,passive=false){
  const geometry=geom(new T.BufferGeometry()),skinMesh=at3(new T.Mesh(geometry,dull),parent);
  skinMesh.frustumCulled=false;
  const base=new T.Color(skin),blush=new T.Color(0xcb5843),nail=new T.Color(woman?0xe8afa1:0xd89c83).lerp(base,.42);
  const tipTone=new T.Color(0xffe3c8).lerp(base,.23),tint=new T.Color(),indices=[];
  const N=passive?16:24,M=passive?8:12;
  const parts=[],marks=[];
  let count=0;
  const seam=[],thumbLip=[];
  const col=dir===1?N-N/4:1,span=N/4-1,low=passive?5:4,high=low+N/4+1;
  function grid(w,h,closed,cut=false){
   const start=count;
   for(let y=1;y<h;y++)for(let x=0;x<w-(closed?0:1);x++){
    if(cut&&x>=col&&x<col+span&&y>low&&y<=high)continue;
    const a=start+w*(y-1)+x,b=start+w*(y-1)+(x+1)%w;
    indices.push(a,b,a+w,b,b+w,a+w)
   }
   count+=w*h;
   return start
  }
  const folds=mode==='wrap'?[]:Array.from({length:2},()=>grid(3,22,false));
  const wrap=mode==='wrap',palm=grid(N,15,true,!wrap),carpus=mode==='wrap'?grid(N,9,true):null,row=[
   [0,.96], [.09,1.03], [.22,.99], [.357,.938], [.424,.982], [.457,1.008],
   [.48,.989],[.504,.973],[.55,.953],[.634,.901],[.71,.863],[.761,.901],
   [.79,.883],[.821,.858],[.876,.847],[.935,.77],[.969,.599],[.992,.34],[1,.001]
  ];
  for(let k=0;k<5;k++){
   const p=grid(N,row.length,true),n=grid(M+1,10,false);
   const r=[.054,.056,.052,.045,.065][k]*(woman?.965:1.02);
   const knuckles=Array.from({length:4},()=>v());
   parts.push({p,n,r,knuckles});marks.push(knuckles)
  }
  // Join the first four finger loops to the last palm loop. The inward
  // fold between two fingers is a shared edge, including on the back.
  const shift=wrap?(dir===1?N/2:0):mode==='pinch'?15:dir===1?N/2+1:N/4-1;
  {
   // The thumb branches through a cutout in the thenar surface.
   if(wrap){
    // A continuous saddle from the opposing thumb through the palm.
    for(let i=0;i<N;i++)thumbLip.push(palm+(N-i)%N)
   }else{
    const rim=(x,y)=>palm+y*N+x;
    for(let x=col;x<col+span;x++)thumbLip.push(rim(x,low));
    for(let y=low;y<high;y++)thumbLip.push(rim(col+span,y));
    for(let x=col+span;x>col;x--)thumbLip.push(rim(x,high));
    for(let y=high;y>low;y--)thumbLip.push(rim(col,y));
   }
   const pic=j=>parts[4].p+(j+shift)%N;
   for(let j=0;j<N;j++){
    const a=thumbLip[j],b=thumbLip[(j+1)%N];
    indices.push(a,b,pic(j),b,pic(j+1),pic(j));
    seam.push(a,pic(j),pic(j)+N,pic(j)+N*2)
   }
   for(let l=0;l<5;l++)for(let j=0;j<N;j++){
    seam.push((l===4?palm+14*N:parts[l].p)+j);
    if(l<4&&mode==='pinch')seam.push(parts[l].p+j+N,parts[l].p+j+N*2)
   }
   const half=N/2,step=N/8;
   const border=j=>palm+14*N+(j-N/4+N)%N;
   for(let side=0;side<2;side++){
    let prev;
    for(let f=0;f<4;f++){
     const k=(side===0)===(!wrap&&dir===1)?f:3-f;
     const offset=side*half+step*f;
     const rotation=wrap?(dir===1?half:0):mode==='pinch'?-N/4:0;
     const sample=j=>parts[k].p+(j+side*half-N/4+N+rotation)%N;
     if(f)indices.push(border(offset),sample(0),prev);
     for(let j=0;j<half;j++){
      const pi=offset+Math.floor(j/4);
      if(j%4===2)indices.push(border(pi),border(pi+1),sample(j));
      indices.push(border(pi+(j%4>=2?1:0)),sample(j+1),sample(j))
     }
     prev=sample(half)
    }
   }
  }
  const neighbours=new Map(seam.map(n=>[n,[]]));
  for(let j=0;j<indices.length;j+=3)for(let d=0;d<3;d++){
   const edge=neighbours.get(indices[j+d]);
   if(edge)edge.push(indices[j+(d+1)%3],indices[j+(d+2)%3])
  }
  const shell=[...neighbours].map(([id,around])=>({id,around:[...new Set(around)],p:v()}));
  const xyz=new T.BufferAttribute(new Float32Array(count*3),3),cl=new T.BufferAttribute(new Float32Array(count*3),3);
  xyz.setUsage(T.DynamicDrawUsage);geometry.setIndex(indices);
  geometry.setAttribute('position',xyz);geometry.setAttribute('color',cl);
  const vec=v(),tangent=v(),across=v(),dorsal=v(),normal=v(),ct=v(),origin=v(),qtemp=new T.Quaternion();
  const d1=v(),d2=v(),d3=v(),bendAxis=v(),collar=v();
  const set=(n,point,c,b=1)=>{xyz.setXYZ(n,point.x,point.y,point.z);cl.setXYZ(n,c.r*b,c.g*b,c.b*b)};
  const knots=[0,.461,.771,1];
  function location(pts,u){
   let i=u<.461?0:u<.771?1:2;
   const f=lim((u-knots[i])/(knots[i+1]-knots[i]));
   ct.lerpVectors(pts[i],pts[i+1],f);
   tangent.subVectors(pts[i+1],pts[i]).normalize();
   for(let j=1;j<=2;j++){
    const half=j===1?.141:.117;
    if(Math.abs(u-knots[j])>=half)continue;
    const z=(u-knots[j]+half)*.5/half;
    d1.lerpVectors(pts[j],pts[j-1],half/(knots[j]-knots[j-1]));
    d2.lerpVectors(pts[j],pts[j+1],half/(knots[j+1]-knots[j]));
    d1.lerp(pts[j],z);d3.lerpVectors(pts[j],d2,z);
    ct.lerpVectors(d1,d3,z);tangent.subVectors(d3,d1).normalize()
   }
  }
  const middleRoll=v(-.736,-.61,.096),sectionAxis=v();
  function finger(k,axis,sign=1){
   // Turn the side of the middle fingertip into the upper chopstick.
   // Its nail then stays clear while the lower stick rests on the ring finger.
   const roll=mode==='pinch'&&k===1;
   const frame=u=>{
    sectionAxis.copy(axis);
    if(roll)sectionAxis.lerp(middleRoll,smooth(.12,.76,u));
    across.copy(sectionAxis).addScaledVector(tangent,-tangent.dot(sectionAxis)).normalize().multiplyScalar(sign);
    dorsal.crossVectors(across,tangent)
   };
   const {p,n,r,knuckles:pts}=parts[k];
   for(let j=0;j<row.length;j++){
    const [u,sz]=row[j];
    location(pts,u);
    frame(u);
    const full=r*sz*(mode==='open'&&k<4?(j===0?.72:j===1?1.063:1):(j===0?.62:1))*(k===4?1+.536*(1-smooth(.138,.553,u)):1);
    for(let i=0;i<N;i++){
     const a=i*H/N,x=S(a),z=C(a),pad=1+.076*Math.max(0,z)*smooth(.73,.89,u);
     vec.copy(ct).addScaledVector(across,full*x).addScaledVector(dorsal,full*(.887+.07*u)*z*pad);
     if(!wrap&&k<4&&j<3){
      // Blend the rounded metacarpals into each proximal phalanx.
      const shape=(mode==='pinch'?[1,.48,.06]:[1,.55,.13])[j],center=dir*[-.146,-.047,.052,.144][k];
      const h=[.047,.048,.047,.042][k];
      const ridge=.01*Math.abs(k-1.5);
      vec.x+=(center+h*(mode==='pinch'?z:x)-vec.x)*shape;
      const zc=mode==='pinch'?-x:z;
      vec.z+=(Math.sign(zc)*Math.abs(zc)**.52*.058+ridge-vec.z)*shape;
      if(j===0)vec.y=(mode==='pinch'?[.28,.273,.253,.236]:[.292,.306,.297,.272])[k]+.008*zc*zc;
      else if(j===1&&mode==='open')vec.y=Math.max(vec.y,[.292,.306,.297,.272][k]+.023);
     }
     const indent=(j===6||j===12)?(z>.45?.785:z<-.4?.905:.981):1;
     tint.copy(base).lerp(blush,(.046+.092*u+.074*(j===5||j===11))*Math.abs(z)*.8);
     set(p+j*N+i,vec,tint,indent*(.91+.09*smooth(0,.172,u)))
    }
   }
   // A curved nail plate seated into the distal skin rather than a separate ball.
   for(let j=0;j<10;j++){
    const f=j/9,scale=.64+.36*(1-Math.pow(Math.abs(f*2-1),5));
    const y=.796+f*.16;
    let seg=12;
    while(row[seg+1][0]<y)seg++;
    const [u0,w0]=row[seg],[u1,w1]=row[seg+1];
    const width=w0+(w1-w0)*(y-u0)/(u1-u0);
    location(pts,y);
    frame(y);
    for(let i=0;i<=M;i++){
     const a=(1-2*i/M)*scale,x=.726*a*width;
     const curve=Math.sqrt(Math.max(0,width*width-x*x));
     const depth=curve*(.887+.07*y)+.009+.015*(1-a*a)*S(f*P);
     vec.copy(ct).addScaledVector(across,x*r).addScaledVector(dorsal,-r*depth);
     tint.copy(nail).lerp(tipTone,j===9?.899:j===8?.393:j===1?.14:0);
     set(n+j*(M+1)+i,vec,tint,j===0||i===0||i===M?.849:1)
    }
   }
  }
  function palmShape(){
   for(let j=0;j<15;j++){
    const u=lim((j-1)/16),y=-.088+(mode==='pinch'?.378:.422)*u;
    const rx=.103+.089*smooth(.051,.596,u)+.009*S(P*u)-.009*smooth(.842,1,u);
    const rz=.084+.011*S(u*P)-.036*smooth(.39,1,u);
    for(let i=0;i<N;i++){
     const a=H*i/N,cos=C(a),sin=S(a),h=Math.sign(sin)*Math.abs(sin)**.797,w=Math.sign(cos)*Math.abs(cos)**.68;
     const x=h*rx,xx=dir*x;
     const thenar=ga(xx+.106,u-.458,.077,.27),pad=ga(xx-.115,u-.475,.069,.32);
     const dorsal=.007*C((xx+.049)*64)*smooth(.12,.67,u)*Math.max(0,-w);
     const front=Math.max(w,0);
     const z=rz*w+(.049*thenar+.027*pad-.018*ga(xx,u-.51,.078,.191))*front-dorsal+.016*h*h*u+
       .008*ga(xx-.12,u-.34,.08,.3)-.004*smooth(.66,.99,u)*Math.max(0,-w);
     const tendon=.5+.5*C((xx+.047)*65);
     const dy=(.011-.043*h*h-.012*h*dir+.009*tendon)*u**4;
     const cap=j===0?.001:1;
     const fold=front*(.014*ga(u-.708-.591*xx,0,.098,1)-.013*ga(u-.53+.357*xx,0,.099,1));
     const web=.009*(1-tendon)*smooth(.71,.985,u);

     vec.set(x*cap,y+(dy+fold-web)*cap,z*cap);
     tint.copy(base).lerp(blush,.093*(thenar+pad+.26)*front);
     const crease=(j===4?.939:j===12?.874:j===9&&xx<0?.889:1);
     set(palm+j*N+i,vec,tint,1-(1-crease)*front)
    }
   }
  }
  // Sample the same triangles that form the palm for the flexion folds.
  function palmFolds(){
   for(let k=0;k<2;k++)for(let j=0;j<22;j++){
    const f=j/21,depth=S(f*P),x=dir*(k===0?.741-1.176*f:-.692+1.252*f);
    const lat=k===0?.754-.058*f-.046*S(f*P):.676-.155*f;
    for(let col=0;col<3;col++){
     const V=(lat+(col-1)*.0069*depth)*16+1;
     const U=(N+Math.asin(x)*N/H)%N;
     const iy=Math.floor(V),ix=Math.floor(U),u=U-ix,l=V-iy;
     const ia=palm+N*iy+ix,ib=palm+N*iy+(ix+1)%N;
     if(u+l<=1){
      vec.fromBufferAttribute(xyz,ia).multiplyScalar(1-u-l)
       .addScaledVector(d1.fromBufferAttribute(xyz,ib),u).addScaledVector(d2.fromBufferAttribute(xyz,ia+N),l);
     }else{
      vec.fromBufferAttribute(xyz,ib+N).multiplyScalar(u+l-1)
       .addScaledVector(d1.fromBufferAttribute(xyz,ib),1-l).addScaledVector(d2.fromBufferAttribute(xyz,ia+N),1-u)
     }
     vec.z+=.00066;
     tint.copy(base).lerp(blush,.102*depth);
     set(folds[k]+3*j+((k===0?1:-1)*dir>0?col:2-col),vec,tint,1-depth*(col===1?.209:.024))
    }
   }
  }
  function seamBlend(){

   for(let i=0;i<N;i++){
    const k=parts[4].p+(i+shift)%N;
    vec.fromBufferAttribute(xyz,thumbLip[i]);
    normal.fromBufferAttribute(xyz,k+N*3);
    for(let j=0;j<3;j++){
     d1.lerpVectors(vec,normal,(j+1)/4);
     d2.fromBufferAttribute(xyz,k+N*j);
     d2.lerp(d1,[1,.98,.87][j]);
     set(k+N*j,d2,base)
    }
   }
   // Symmetric one-ring relaxation avoids gaps or hard lighting seams at the web spaces.
   for(let pass=0;pass<2;pass++){
    for(const {id,around,p} of shell){
     p.set(0,0,0);
     for(const n of around)p.add(vec.fromBufferAttribute(xyz,n));
     p.multiplyScalar(1/around.length).lerp(vec.fromBufferAttribute(xyz,id),.53)
    }
    for(const {id,p} of shell)set(id,p,base)
   }
  }
  function smoothRoots(){
   const normals=geometry.attributes.normal;
   for(const {id,around,p} of shell){
    p.set(0,0,0);
    for(const n of around)p.add(vec.fromBufferAttribute(normals,n));
    p.normalize().lerp(vec.fromBufferAttribute(normals,id),.27).normalize()
   }
   for(const {id,p} of shell)normals.setXYZ(id,p.x,p.y,p.z);
   normals.needsUpdate=true
  }
  const crossX=v(1,0,0);
  function open(t,attitude,drive){
   palmShape();
   for(let k=0;k<4;k++){
    const {knuckles:a}=parts[k],flatten=passive?lim(.386+.047*k+.164*drive+.038*S(3.13*t-.633*k)):lim(attitude[k],0,1);
    const flex=lim(flatten*(.933+.037*k)+(passive?.026:0),.01,1);
    const length=[.359,.405,.377,.302][k]*(woman?.991:1.014);
    const fan=dir*[-.22,-.052,.091,.302][k]*(.95-.629*flex+.145*drive);
    const spread=[-.143,-.047,.052,.142][k]*dir;
    a[0].set(spread,[.282,.301,.294,.263][k],-.006+.009*Math.abs(k-1.5));
    const curl=-.069+flex*.948,mid=curl+1.298*flex,tip=mid+.741*flex;
    for(let l=1;l<=3;l++){
     let q=[curl,mid,tip][l-1];
     vec.set(S(fan)*C(q),C(fan)*C(q),S(q));
     a[l].copy(a[l-1]).addScaledVector(vec,length*(knots[l]-knots[l-1]))
    }
    finger(k,crossX)
   }
   const a=parts[4].knuckles,close=passive?.519+.16*drive+.038*S(2.91*t):lim(.181+attitude[0]*.767+.047*S(t*3.34));
   a[0].set(-dir*.074,.048,.014);
   const d=.764-close*.273;
   a[1].copy(a[0]).addScaledVector(vec.set(-dir*d,.51,.427+.33*close).normalize(),.173);
   a[2].copy(a[1]).addScaledVector(vec.set(-dir*(.741-.54*close),.704,.281+.524*close).normalize(),.119);
   a[3].copy(a[2]).addScaledVector(vec.set(-dir*(.559-.778*close),.769,.452+.158*close).normalize(),.107);
   finger(4,bendAxis.set(.46,.19*dir,-dir*.875));seamBlend()
  }
  const localAxis=v(),radial=v(),edge=v(),inverse=new T.Quaternion();
  // Compress only the soft skin. The shaft's radius is measured at this vertex,
  // not at the wrist or fingertip. Leave a shallow impression at the contact.
  function seatPads(basePos,axis,radius,slope,limit){
   const x=axis.x,y=axis.y,z=axis.z;
   for(let j=0;j<xyz.count;j++){
    const a=xyz.getX(j)-basePos.x,b=xyz.getY(j)-basePos.y,c=xyz.getZ(j)-basePos.z;
    const axial=a*x+b*y+c*z,dx=a-x*axial,dy=b-y*axial,dz=c-z*axial;
    const rr=dx*dx+dy*dy+dz*dz;
    const cap=radius+slope*axial-limit;
    if(rr>=cap*cap||rr<1e-12)continue;
    const gain=cap/Math.sqrt(rr)-1;
    xyz.setXYZ(j,basePos.x+a+gain*dx,basePos.y+b+gain*dy,basePos.z+c+gain*dz)
   }
  }
  function cylinderGrip(t,prop,cone,close=1){
   prop.updateWorldMatrix(true,false);parent.updateWorldMatrix(true,false);
   parent.getWorldQuaternion(inverse).invert();
   origin.copy(prop.getWorldPosition(vec)).sub(parent.getWorldPosition(d1)).applyQuaternion(inverse);
   localAxis.set(0,1,0).applyQuaternion(prop.getWorldQuaternion(qtemp)).applyQuaternion(inverse);
   const offset=-origin.dot(localAxis);
   radial.copy(origin).addScaledVector(localAxis,offset).normalize();
   edge.crossVectors(localAxis,radial).normalize();
   const atGrip=(target,theta,y,r)=>target.copy(origin).addScaledVector(edge,r*C(theta)).addScaledVector(radial,r*S(theta)).addScaledVector(localAxis,y);
   const slope=cone?.237/.797:-.001/.645;
   const radius=(cone?.025:.087)+slope*(cone?.2305:.3035);
   const surface=y=>radius+slope*y;
   const handed=cone?1:-1;
   // Palm follows the taper, with a rounded knuckle ridge and broader thenar eminence.
   for(let j=0;j<15;j++){
    const u=j/14;
    for(let i=0;i<N;i++){
     const q=i*H/N,w=S(q),z=C(q);
     const a=-P*.5+handed*(-.177+1.278*u-.039*w*w*u**3);
     const y=.004+w*(.141+.067*S(P*u*.873))+.172*offset*(1-u);
     const thick=.091-.035*u+.014*S(u*P)+.008*w,h=surface(y)+thick+.006;
     atGrip(vec,a,y,h+z*thick*handed);
     tint.copy(base).lerp(blush,.065*Math.max(0,-z*handed));
     set(palm+j*N+i,vec,tint,.978+.022*C(u*P))
    }
   }
   // Short rounded transition from the forearm into the heel of the palm.
   collar.copy(origin).addScaledVector(radial,-(surface(offset)+.067)).addScaledVector(localAxis,offset);
   for(let j=0;j<9;j++){
    const u=j/8,cap=[.001,.788,.93,.983,1,.996,.944,.782,.001][j];
    for(let k=0;k<N;k++){
     const a=k*H/N;
     vec.copy(collar).multiplyScalar(u).addScaledVector(radial,.045*u*u)
      .addScaledVector(edge,cap*(.095+.046*u)*-S(a)).addScaledVector(localAxis,cap*(.084+.042*u)*C(a))
      .addScaledVector(radial,-.077*(1-u));
     set(carpus+N*j+k,vec,base,.966+.034*u)
    }
   }
   // Unroll along the tangent for the open/half-closed inspection poses.
   function curve(target,start,angle,y,r){
    if(close===1)return atGrip(target,start+angle,y,r);
    const amount=Math.max(close,.0001);
    atGrip(target,start,y,r);
    const bx=(C(start+angle*amount)-C(start))*r/amount;
    const bz=(S(start+angle*amount)-S(start))*r/amount;
    target.addScaledVector(edge,bx).addScaledVector(radial,bz);
   }
   for(let k=0;k<4;k++){
    const a=parts[k].knuckles,rad=parts[k].r;
    const y=[.147,.044,-.058,-.151][k];
    const end=cone?[1.76,2.304,2.514,2.399][k]-.042*(.45+k*.31)*smooth(1.32,1.92,t):[2.052,2.291,2.271,1.987][k];
    const tighten=cone?0:.086*windowAt(t,1.214+.025*k,1.751+.022*k,2.331,3.16);
    const start=-P*.5+handed*(P*.5-.298+.017*S(6.32*t+k)+tighten);
    for(let l=0;l<4;l++){
     const s=knots[l],dy=y+.007*s*(k-1.65);
     const pressure=cone?.006*smooth(1.32,1.83,t):0;
     const reach=surface(dy)+rad*[1.29,1.133,1.015,.585][l]+pressure*s*(k>1?.22:0);
     curve(a[l],start,handed*s*end,dy,reach)
    }
    finger(k,localAxis,-handed)
   }
   const a=parts[4].knuckles,angle=cone?2.432:2.087;
   for(let l=0;l<4;l++){
    const y=[-.01,.034,.102,.157][l];
    curve(a[l],-P*.5-handed*.214,-handed*[0,.735,1.537,angle-.214][l],y,surface(y)+[.103,.099,cone?.071:.064,cone?.043:.035][l])
   }
   finger(4,localAxis,handed);
   seamBlend();
   seatPads(origin,localAxis,radius,slope,.0018);
   skinMesh.userData.gripCenter=origin;skinMesh.userData.gripAxis=localAxis
  }
  function pinch(t,close=1){
   palmShape();
   const theta=hooks.aperture,acrossStick=x=>.26+Math.tan(theta)*(x-.06);
   // The ring finger supports the fixed lower stick. Index and middle fingers
   // straddle the moving stick. The thumb pad opposes them above its fixed base.
   const coords=[
    [[-.113,.292,.021],[-.034,.401,.077],[.104,acrossStick(.104)+.103,.14],[.166,acrossStick(.166)+.042,.17]],
    [[-.049,.298,.018],[.074,.291,.064],[.151,acrossStick(.151)-.05,.094],[.178,acrossStick(.178)-.041,.145]],
    [[.075,.28,.018],[.189,.244,.046],[.218,.102,.087],[.144,.077,.16]],
    [[.134,.253,.023],[.241,.199,.063],[.231,.099,.112],[.163,.025,.131]],
    [[-.08,.045,.028],[-.157,.091,.177],[-.136,.158,.255],[-.013,acrossStick(-.013)-.008,.225]]
   ];
   for(let k=0;k<5;k++){
    const a=parts[k].knuckles;
    for(let l=0;l<4;l++)a[l].set(...coords[k][l]);
    if(close<1){
     const release=1-close;
     // Retract each pad away from its own support. Keep the base of
     // the thumb seated under the lower stick during the demonstration.
     for(let l=1;l<4;l++){
      const move=release*knots[l],p=a[l];
      if(k===4){
       p.x-=release*[0,0,.009,.046][l];
       p.z+=release*[0,0,.012,.094][l]
      }else{
       p.x+=move*(k*.039-.114);
       p.y+=move*[.174,.055,-.014,-.034][k];
       p.z-=move*[.042,.073,.092,.076][k]
      }
     }
    }
    finger(k,k===4?bendAxis.set(0,-1,.18):bendAxis.set(.14,.06,-1),k===4?-1:1)
   }
   seamBlend();
   for(let i=0;i<2;i++){
    const angle=i?theta:0;
    seatPads(origin.set(.06,i?.26:.147,.169),localAxis.set(C(angle),S(angle),0),.038-.021*.59/2.16,-.021/2.16,.002)
   }
  }
  if(mode!=='wrap')egg(parent,0,-.014,0,.105,.093,.084,skin,'thenar');
  function deform(t,curl,drive,prop){
   if(mode==='wrap')cylinderGrip(t,prop,id===2);
   else if(mode==='pinch')pinch(t);
   else open(t,curl,drive);
   if(mode!=='wrap')palmFolds();
   xyz.needsUpdate=true;cl.needsUpdate=true;geometry.computeVertexNormals();
   smoothRoots()
  }
  // The preview unfolds the real rig. Gameplay and the closed pose share the exact solver.
  function demo(t,fraction,prop){
   const close=lim(fraction);
   if(mode==='wrap')cylinderGrip(t,prop||(id===2?hooks.cone:hooks.torch),id===2,close);
   else if(mode==='pinch'){pinch(t,close);palmFolds()}
   else {open(t,[.62*close,.7*close,.78*close,.89*close],.2);palmFolds()}
   xyz.needsUpdate=true;cl.needsUpdate=true;geometry.computeVertexNormals();
   smoothRoots()
  }
  const ranges=parts.map(({p,n},k)=>({start:p,count:N*row.length,padStart:p+12*N,thumb:k===4,nailStart:n,nailCount:(M+1)*10}));
  return {deform,demo,ranges,marks,skinMesh,mode}
 }
 const activePalm=makeGlove(hand,side,id===2||id===6?'wrap':id===5?'pinch':'open');
 // Opposite arm has independent shoulder, elbow and wrist pivots.
 const farShoulder=group(star,-side*.921,-1.52,.024),farFore=group(farShoulder,0,-.959,0);
 loft(farShoulder,[[-1.092,.108,.115],[-1.01,.206,.201],[-.919,.218,.218],[-.712,.225,.208],[-.519,.241,.232],[-.141,.261,.256],[.017,.249,.261],[.111,.211,.209],[.176,.138,.153],[.203,.01,.007]],coat);
 loft(farFore,[[-.628,.179,.165],[-.437,.196,.194],[-.218,.218,.214],[-.032,.213,.21],[.079,.18,.17],[.163,.022,.021]],coat);
 loft(farFore,[[-1.189,.098,.085],[-1.078,.111,.102],[-.913,.126,.124],[-.744,.16,.15],[-.579,.17,.158]],skin);
 for(let k=0;k<3;k++)cyl(farFore,0,-.549-.047*k,0,.192-.004*k,.194-.004*k,.05,k===1?shade(coat,1.16):shade(coat,.86),24);
 const farHand=group(farFore,0,-1.175,0);
 const farDigits=makeGlove(farHand,-side,'open',true);

 Object.assign(hooks,{otherDigits:farDigits,otherHand:farHand,otherShoulder:farShoulder,otherForearm:farFore});
 function followShoulder(t){
  const reach=smooth(scenes[id].cue-.21,scenes[id].cue+.15,t),relax=smooth(scenes[id].cue+.239,scenes[id].cue+1.365,t);
  const drawBack=id===4?windowAt(t,2.373,2.753,3.323,4.166):0;
  const lift=reach-.713*relax+.319*a0.attack+.164*a0.stress+.923*drawBack;
  farShoulder.position.set(-side*(.921-.038*drawBack),-1.536+shrug*(id===3?.08:.711)+.035*lift,.024-.119*drawBack+.029*lift);
  farShoulder.rotation.set(-.135-.124*lift+.034*S(t*3.3),side*.039,-side*(.246+.134*lift+.026*S(t*2.7)));
  farFore.rotation.set(-.463-.415*lift-.071*a0.drive,0,side*(.304+.278*lift));
  farDigits.deform(t,null,lift);
  farHand.rotation.set(-.081-.118*lift,-side*(1.276-.311*lift),P+.079*side,'XYZ');
 }
 const curlGuide=[0,0,0,0];
 for(let k=0;k<4;k++)fingers.push({p:{rotation:{}},joint:{rotation:{}},tip:{rotation:{}}});
 hooks.hand=hand;hooks.arm=arm;hooks.digits=activePalm;
 function poseDigits(t){
  for(let k=0;k<4;k++)curlGuide[k]=lim(-(fingers[k].joint.rotation.x||0)*.824+.031*k+.044*S(5.31*t-k*.747));
  if(reaching>0)for(let k=0;k<4;k++)curlGuide[k]=mix(curlGuide[k],actCurl[k],reaching);
  activePalm.deform(t,curlGuide,a0.stress,hooks.cone||hooks.torch)
 }

 function react(t,r,force,s,after,blink,surprised,happy){
  const a=a0,c=id===0,o=id===3,g=id===6;
  const impact=c?1.722:o?2.858:2.121;
  const u=t-impact,bump=u>=0?Math.exp(-5*u)*S(u*17):0;
  const duck=pulse(impact-.069,impact+.307,t),ease=smooth(impact+.285,impact+1.24,t);
  const shiver=a.waver*S(30*t)*.016+(g?.017*S(23*t)*s*(1-ease):0);
  const rock=o?.018*S(3.71*t)+.081*pulse(3.307,3.872,t)-.038*pulse(3.874,4.42,t):0;
  const heave=o?.049*S(3.71*t-.45)+.082*pulse(3.307,3.872,t):0;
  const flinch=c?duck:g?.76*duck:.3*duck;
  const expand=.062*a.breath+.043*a.attack+.027*a.stress;
  star.rotation.z=force*(rock+side*(.077*flinch+.044*a.attack-.025*a.release));
  star.position.y+=force*(expand-.086*flinch-.063*a.relief+heave);
  star.position.x-=force*side*(.135*flinch+.067*a.attack+.097*a.drive-.062*ease);
  const rise=o?pulse(.755,3.188,t):c?pulse(1.149,1.785,t):.68*pulse(1.19,2.71,t);
  const glance=c?.82*pulse(1.828,2.411,t)+.469*pulse(2.63,3.26,t):g?.59*ease:.37*ease;
  const vertical=(o?.136:c?.162:.071)-rise*(o?.447:c?.287:.152)+.166*glance;
  neck.rotation.x=vertical-.153*a.tilt-.089*a.attack+.073*a.release+.071*a.relief+force*(.178*bump+shiver+.02*C(t*3));
  neck.rotation.y=side*(.306+.202*rise-.321*glance+.046*a.tilt-.102*a.drive+.044*ease*S(2.97*t));
  neck.rotation.z+=side*(.151*flinch-.091*glance+.107*a.relief+.05*a.drive)+shiver-rock;
  const smile=lim(.057+(o?.81:c?.37:.44)*ease-.316*surprised+.31*a.relief+.34*(o?a.stress:0)-.223*flinch,-.41,.92);
  for(let j=0;j<2;j++){
   const e=eyes[j],d=e.d;
   const blink2=Math.max(1-blink,pulse(impact-.068,impact+.131,t),.75*pulse(impact+.317,impact+.463,t),pulse(5.242,5.401,t));
   const open=lim(.883+surprised*.269+.192*a.attack+.19*a.tilt-.253*smile-.196*a.relief-.105*d*a.release,.57,1.34);
   e.socket.scale.y=Math.max(.053,open*(1-blink2));
   e.socket.visible=blink2<.861;e.lid.visible=!e.socket.visible;
   e.look.position.x=side*(.048-.035*glance-.029*rise+.01*S(t*5.91))-.009*d;
   e.look.position.y=lim(-vertical*.113+.01*a.tilt,-.025,.029);
   brows[j].position.y+=.052*a.attack+.036*a.tilt-.055*flinch+.032*ease*d-a.relief*.031;
   brows[j].rotation.z+=d*(.16*smile-.137*a.drive-.08*a.breath)+.064*a.release;
   locks[j].rotation.x=force*(.232*bump+.04*S(t*4.31+j)+.091*a.attack)
  }
  const lift=smooth(c?1.295:o?.97:1.186,c?1.928:o?1.627:1.728,t);
  arm.position.y=-1.928-.208*(1-lift)+.633*lift+.177*a.attack+.128*a.drive-.241*ease-.096*a.settle;
  arm.rotation.z=-side*(.876-.602*lift+.18*ease-.149*a.stress+.102*a.relief+.108*bump);
  arm.rotation.x=.588-.27*lift+.138*ease-.106*a.attack;
  if(g){arm.rotation.z=.249+.153*ease-.059*a.attack;arm.position.y=-1.57+.319*lift+.059*a.attack;arm.rotation.x=.43}
  if(!g)arm.rotation.z-=side*.179;
  arm.position.z=.226+.254*lift;
  hand.rotation.y=-side*.212;hand.rotation.z=side*(.16+.35*a.stress-.44*a.relief-.217*ease);
  hand.rotation.x=-.026-.215*a.attack+.142*a.release;
  for(let i=0;i<4;i++){
   const {p,joint,tip}=fingers[i],curl=g?.92:lim(.52-.427*lift+.272*ease+.25*a.relief-.224*a.stress+.055*S(5*t+i));
   p.rotation.z=-side*(i-1.5)*(g?.029:.071+.101*a.stress+.043*lift);
   p.rotation.x=-.566*curl-.016*i;joint.rotation.x=-1.248*curl;tip.rotation.x=-.788*curl
  }
  express(r,smile)
 }
 // Absolute time preserves the acting beats on seeks and replays.
 const crest=(a,b,t)=>S(P*lim((t-a)/(b-a)))**2;
 function character(t,r,force,s,after,blink,surprised,happy){
  const a=a0,truck=id===1,beach=id===2,magic=id===4,food=id===5,hatch=id===7,goal=id===8;
  const beat=truck?1.23:magic?1.068:beach?1.045:food?1.09:hatch?1.144:1.421;
  const second=truck?2.522:magic?2.41:beach?1.829:food?2.444:hatch?2.05:1.788;
  const glance=smooth(beat-.447,beat-.126,t),see=smooth(beat-.093,beat+.213,t),catchUp=smooth(second-.12,second+.177,t);
  const relax=smooth(second+.148,second+1.19,t),peek=crest(second+.016,second+.757,t);
  const astonish=crest(beat-.031,beat+.621,t),echo=crest(second-.014,second+.68,t);
  const lean=crest(beat-.822,beat+.402,t),flinch=goal?crest(1.2,1.96,t):0;
  const offset=t-beat,shock=offset>0?S(offset*12.831)*Math.exp(-offset*5.1):0;
  const roll=truck?.092:beach?-.129:magic?.197:food?-.128:hatch?.16:.18;
  const surprise=lim(.822*astonish+.512*echo+.381*a.attack+.145*a.drive);
  let gaze=.113;
  if(truck)gaze=.153-.476*smooth(.883,2.85,t)-.067*crest(2.27,3.11,t)+.091*relax;
  if(beach)gaze=.097-.302*crest(.916,1.91,t)+.149*smooth(1.422,1.916,t)-.195*crest(2.77,3.621,t);
  if(magic)gaze=.161-.261*crest(.899,1.893,t)-.102*crest(2.035,2.782,t);
  if(food)gaze=.171+.061*glance-.137*crest(1.21,1.881,t)-.082*relax;
  if(hatch)gaze=.218-.16*see-.045*peek;
  if(goal)gaze=.093-.138*glance+.201*crest(1.526,2.652,t)-.101*relax;
  const swivel=food?.204*catchUp:beach?.137*catchUp:truck?.113*see-.202*relax:goal?-.324*glance+.067*peek:magic?.104*S((t-second)*5)*catchUp*(1-relax):.132*glance;
  const recoil=force*(.072*shock+.105*astonish+.081*a.attack+.152*flinch-.065*lean);
  star.rotation.z=force*side*(roll*.36*(see-.72*relax)+.537*recoil+.075*flinch-.028*peek);
  star.position.x=-side*(2.298+recoil-.11*(hatch?catchUp:0)-.071*relax);
  star.position.y=.258+force*(.019*S(2.91*t+id)+.043*a.breath+.064*surprise-.067*a.release-.071*a.relief-.123*flinch-.048*(beach?catchUp:0));
  neck.rotation.x=gaze-.141*a.tilt-.047*a.attack+.061*a.relief+force*(-.12*shock-.146*flinch+.02*C(t*3.16));
  neck.rotation.y=side*(.303+swivel+.055*glance-.052*peek-.087*a.drive+.023*force*C(t*3.717));
  neck.rotation.z=side*(.035+roll*(.8*see+.37*echo-.55*relax)+.069*a.relief-.032*a.attack+.03*force*S(4*t+id));
  const grin=lim(.121+happy*(magic?.801:1)+.234*a.relief-.299*surprise-.284*flinch-.361*(beach?catchUp:0),-.46,.98);
  for(let j=0;j<2;j++){
   const e=eyes[j],d=e.d;
   const close=Math.max(crest(.232+.039*id,.404+.039*id,t),crest(beat-.125,beat+.022,t),crest(second+.362,second+.529,t),crest(3.886-.041*id,4.044-.041*id,t),flinch*.984,crest(5.493,5.648,t));
   e.socket.scale.y=(.884+.129*see+.302*surprise-.144*grin-.107*a.relief)*(1-.941*close);
   e.socket.visible=close<.91;e.lid.visible=!e.socket.visible;
   e.look.position.x=side*(.038+.021*glance-.021*peek+.009*S(t*4.88)+.021*swivel-.041*(goal?see:0))-.005*d;
   e.look.position.y=lim(-gaze*.119+.004*a.tilt,-.026,.027);
   brows[j].position.y=.193+.064*surprise+.034*see+.022*a.tilt-.026*close+.039*peek*side*d-.029*relax;
   brows[j].rotation.z=d*(-.006-.152*surprise-.081*a.drive+.102*grin)+.053*side*peek;
   locks[j].rotation.x=force*(.133*shock+.039*S(t*4.18+j)+.083*a.attack-.143*flinch);
  }
  if(!beach&&!food){
   let lift=smooth(beat-.249,beat+.512,t)-.352*relax;
   if(magic)lift+=.274*echo;
   if(goal)lift+=.142*flinch;
   arm.position.y=-2.159+.945*lift+.092*a.attack-.152*a.relief;
   arm.position.z=.111+.415*lift;
   arm.rotation.x=.656-.309*lift+.083*a.attack+.158*flinch;
   arm.rotation.z=-side*(.641-.391*lift+.098*relax-.128*shock);
   hand.rotation.x=-.038-.173*a.attack-.21*peek;
   hand.rotation.y=-side*(.227+.31*peek);
   hand.rotation.z=side*(.144+.267*a.stress-.206*relax+.04*S(4*t));
   if(truck){hand.rotation.z+=.489*lift;arm.position.y+=.174*lift}
   if(magic){arm.rotation.z+=.294*lift;hand.rotation.z+=.326*lift;hand.rotation.x-=.18*lift}
   if(hatch){arm.rotation.z-=.358*lift;hand.rotation.z-=.536*lift;arm.position.y-=.089*lift}
   if(goal){arm.position.z+=.238*flinch;hand.rotation.z-=.146*flinch;arm.position.y+=.073*flinch}
   for(let k=0;k<4;k++){
    const {p,joint,tip}=fingers[k],curl=lim(.534-.392*lift+.197*relax-.181*a.stress+.045*S(4.56*t+k)+.107*peek+.196*(hatch&&k!==0?lift:0));
    p.rotation.z=-side*(k-1.5)*(.051+.111*surprise+.043*lift);
    p.rotation.x=-.55*curl-.014*k;joint.rotation.x=-1.25*curl;tip.rotation.x=-.8*curl
   }
  }
  express(r,grin)
 }
 // Keep the authored hand transform (and prop contacts). Solve both rigid bones
 // from its wrist target. A downward/outward pole avoids flipping at the face.
 const rawPos=v(),rawRot=new T.Quaternion(),rawWrist=new T.Quaternion();
 const socket=v(side*.908,-1.529,.017),wrist=v(),out=v(),bend=v(),A=v(),B=v();
 const localDown=v(0,-.338,.016),localWrist=hand.position.clone(),deltaQ=new T.Quaternion();
 const forearm=localWrist.distanceTo(localDown),humerus=.959;
 let armSolved=false;
 // All targets are sampled in the same frame as the prop. This keeps the
 // pose identical on a backward scrub and on a normal play-through.
 const targetEye=v(),targetHead=v(),cuePoint=v(),spare=v(),localTarget=v(),dabStart=v();
 const toBody=new T.Matrix4(),reachHand=v(),palmZ=v(),fingerY=v(),knuckleX=v(),handFrame=new T.Matrix4();
 const gestureQ=new T.Quaternion(),wristQ=new T.Quaternion(),palmQ=new T.Quaternion();
 const actCurl=[0,0,0,0];let reaching=0,shrug=0,weight=0;
 const worldMark=(obj,dest,x=0,y=0,z=0)=>dest.set(x,y,z).applyMatrix4((obj.updateWorldMatrix(true,false),obj.matrixWorld));
 const windowAt=(t,a,b,c,d)=>smooth(a,b,t)-smooth(c,d,t);
 Object.assign(hooks,{eyes,neck,socket,gaze:targetEye,headTarget:targetHead,shoulder:cap});
 // Keep the original speaking performance, but let the eyes lead short
 // switches of attention. The neck takes only part of the visual angle.
 function attention(t,force){
  const h=hooks;
  star.updateWorldMatrix(true,false);toBody.copy(star.matrixWorld).invert();
  const mark=(o,a=0,b=0,c=0)=>worldMark(o,targetEye,a,b,c);
  const next=(o,w,a=0,b=0,c=0)=>targetEye.lerp(worldMark(o,spare,a,b,c),w);
  let eyesOnly=0,headWeight=.49;
  if(id===0){
   worldMark(h.dab,dabStart);
   mark(h.pawEnd);next(h.dollop,smooth(1.22,1.39,t));next(h.dab,smooth(1.63,1.72,t));
   next(h.cat,smooth(2.88,3.38,t),0,.5,.3);headWeight*=1-.93*windowAt(t,1.35,1.69,2.95,3.39);
  }else if(id===1){
   mark(h.cow,0,.12,0);targetHead.copy(targetEye);
   eyesOnly=smooth(2.69,2.84,t);next(h.bell,eyesOnly);
   targetHead.lerp(targetEye,smooth(3.21,3.85,t)*.45);
  }else if(id===2){
   mark(h.scoop);next(h.crab,.41*smooth(1.85,2.29,t),0,.12,0);
  }else if(id===3){
   mark(h.whaleNose||h.beast);
   next(h.whaleTail||h.beast,smooth(2.12,2.73,t));next(h.boat,smooth(3.11,3.57,t));
   headWeight=.34;
  }else if(id===4){
   mark(h.hat,0,1.37,0);
   // Read arrival times from the same sequence that moves the ears and feet.
   const times=h.rabbitTimes||[1.048,1.685,2.322],order=h.rabbitOrder||[0,1,2];
   for(let k=0;k<3;k++){
    const j=order[k],a=times[j];
    next(h.rabbitFaces[j],smooth(a+.057,a+.281,t),0,.047,.236)
   }
   headWeight=.62;
  }else if(id===5)mark(h.fish,0,.14,0);
  else if(id===6){mark(h.target);next(h.spectre,smooth(1.11,1.72,t),0,.13,.12)}
  else if(id===7){mark(h.baseShell||h.lid,0,.37,0);next(h.muzzle||h.snout,smooth(1.43,2.09,t),0,.04,.11)}
  else {mark(h.ball);next(h.glass,smooth(1.51,1.735,t));headWeight=.39}
  if(id!==1)targetHead.copy(targetEye);
  const g=localTarget.copy(targetHead).applyMatrix4(toBody);
  const yaw=Math.atan2(g.x,Math.max(.64,g.z)),pitch=Math.atan2(-g.y,Math.max(.75,Math.hypot(g.x,g.z)));
  neck.rotation.y=mix(neck.rotation.y,lim(.414*yaw,-.565,.565),headWeight);
  neck.rotation.x=mix(neck.rotation.x,lim(.74*pitch,-.42,.375),headWeight);
  if(id===0)neck.rotation.y-=.201*force*crest(1.51,2.27,t);
  if(id===3)neck.rotation.x-=.092*force*windowAt(t,1.023,1.624,2.29,3.19);
  if(id===8)neck.rotation.y+=.195*force*crest(1.271,1.856,t);
  head.updateWorldMatrix(true,false);
  if(id===0&&h.dollop.visible){
   const u=lim((t-h.start)/(1.722-h.start));
   h.dollop.position.addScaledVector(worldMark(h.dab,spare).sub(dabStart),u*smooth(.59,1,u));
  }
  const focus=localTarget.copy(targetEye).applyMatrix4(handFrame.copy(head.matrixWorld).invert());
  const sideAngle=Math.atan2(focus.x,Math.max(.175,focus.z-.466));
  const upAngle=Math.atan2(focus.y-.033,Math.max(.24,Math.hypot(focus.x,focus.z-.466)));
  let close=id===1?.55*windowAt(t,.88,1.27,2.24,2.85):id===8?windowAt(t,1.32,1.443,1.61,1.804):0;
  for(const e of eyes){
   const glance=id===4?.016*lim((targetEye.x-h.hat.position.x)/.795,-1,1):0;
   e.look.position.x=lim((id===4?.048:.062)*Math.tanh(sideAngle*1.89)+glance-.005*e.d,-.065,.065);
   e.look.position.y=lim(.035*Math.tanh(upAngle*3.25)+.002*a0.tilt,-.034,.034);
   if(close>0){
    e.socket.scale.y*=1-.97*close;
    if(close>.892){e.socket.visible=false;e.lid.visible=true}
   }
  }
 }
 // World-space target -> palm basis. +Y follows the fingers, +Z the pads.
 // The hand travels with the forearm, keeping both links at their rest length.
 function gesture(t,force){
  const h=hooks;
  reaching=0;shrug=0;weight=0;
  const aim=(f,x,y,z,dx,dy,dz,nx,ny,nz,c0,c1,c2,c3)=>{
   reaching=f;reachHand.set(x,y,z);fingerY.set(dx,dy,dz).normalize();
   knuckleX.crossVectors(fingerY,palmZ.set(nx,ny,nz)).normalize();
   palmZ.crossVectors(knuckleX,fingerY);
   gestureQ.setFromRotationMatrix(handFrame.makeBasis(knuckleX,fingerY,palmZ));
   actCurl[0]=c0;actCurl[1]=c1;actCurl[2]=c2;actCurl[3]=c3
  };
  const g=localTarget.copy(targetEye).applyMatrix4(toBody);
  if(id===0){
   const f=windowAt(t,1.807,2.396,2.956,3.71);
   shrug=.168*crest(1.309,2.186,t);weight=.096*f;
   const d=worldMark(h.dab,cuePoint).applyMatrix4(toBody);
   aim(f,d.x+.441,d.y-.51,d.z+.395,-.622,.757,-.224,-.638,-.48,-.61,.078,.551,.659,.739)
  }else if(id===1){
   const s=windowAt(t,.902,1.49,2.558,3.153);
   const b=worldMark(h.ship,cuePoint).applyMatrix4(toBody);
   shrug=.101*s;weight=.083*s;
   aim(s,-1.213,-.303,1.082,.206,.924,.295,b.x+1.21,b.y+.3,b.z-1.08,.079,.041,.103,.172);
  }else if(id===3){
   const a=windowAt(t,.861,1.571,2.885,3.622);
   shrug=.086*a;weight=.047*a;
   aim(.71*a,1.402,-.746,.775,.124,.976,-.09,.83,.22,.51,.111,.221,.27,.35)
  }else if(id===4){
   const times=h.rabbitTimes||[1.048,1.685,2.322],order=h.rabbitOrder||[0,1,2];
   const halt=windowAt(t,times[order[1]],times[order[1]]+.189,times[order[2]],times[order[2]]+.178);
   const back=smooth(times[order[2]]+.039,times[order[2]]+.33,t)-.32*smooth(3.171,3.961,t);
   const p=windowAt(t,.38,1.113,3.397,4.15);
   const bias=lim((g.x+3.56)*.261,-.21,.21);
   shrug=.131*back;weight=.14*p-.08*back;
   aim(p,-1.914+.646*back+bias,-.94+.343*back+.172*halt,.901+.218*back,
     -.836+.43*back,.566+.377*back+.131*halt+.143*g.y,-.294-.081*halt,.094,1-.72*back,.303+.581*back,
     .071,.14+.168*halt,.192+.223*halt,.253+.189*halt)
  }else if(id===7){
   const guard=windowAt(t,.985,1.441,1.862,2.613),offer=smooth(1.862,2.613,t);
   const x=lim(g.x-1.17,1.92,2.255);
   shrug=.108*guard;weight=.189*offer;
   aim(guard+offer,mix(.855,x,offer),mix(-1.097,lim(g.y-.353,-.812,-.414),offer),mix(.876,.421,offer),
    mix(-.237,.925,offer),mix(.968,.312,offer),-.284,.42,offer-.061,1-.872*offer,
    .51-.398*offer,.574-.437*offer,.617-.413*offer,.683-.389*offer)
  }else if(id===8){
   const f=windowAt(t,1.029,1.446,2.184,2.98),peek=smooth(1.661,2.115,t);
   shrug=.149*windowAt(t,1.097,1.432,1.738,2.349);weight=.18*f;
   aim(f,-.969-.114*peek,-.499+.215*peek,1.164-.173*peek,.19-.136*peek,.966,.035,
    lim(g.x+1,-2,.1),.24,Math.max(1,g.z-1),.16-.13*peek,.13-.12*peek,.209,.303)
  }else{
   weight=.06+.087*crest(.542,2.139,t);
   shrug=.039+.07*crest(.91,1.928,t)+.034*a0.attack;
  }
  weight*=.66+.34*force;shrug*=force;
 }
 const upper=v(),lower=v(),acrossSleeve=v(),around=v(),tangent=v(),point=v(),ringCentre=v(),cuffOffset=v(),unscale=new T.Matrix4();
 function tailor(link){
  const attr=link.geometry.attributes.position;
  upper.subVectors(bend,socket).normalize();lower.subVectors(wrist,bend).normalize();
  acrossSleeve.crossVectors(upper,lower).normalize();
  const arc=lim((1-upper.dot(lower))*.5),span=.182+.164*arc;
  const cuff=cuffOffset.set(0,.239,.113).applyQuaternion(arm.quaternion).add(arm.position).sub(bend).addScaledVector(lower,-.577);
  link.updateMatrix();unscale.copy(link.matrix).invert();
  for(let j=0;j<sleeveProfile.length;j++){
   const [s,r]=sleeveProfile[j],u=lim((s+span)/(2*span)),w=smooth(.066,.574,s);
   tangent.copy(upper).lerp(lower,u).normalize();
   around.crossVectors(acrossSleeve,tangent);
   if(s<=-span)ringCentre.copy(bend).addScaledVector(upper,s);
   else if(s>=span)ringCentre.copy(bend).addScaledVector(lower,s);
   else ringCentre.copy(bend).addScaledVector(upper,-span*(1-u)*(1-u)).addScaledVector(lower,span*u*u);
   ringCentre.addScaledVector(cuff,w);
   for(let i=0;i<24;i++){
    const a=H*i/24,x=S(a),z=C(a),inside=Math.max(0,z);
    const taper=1-arc*inside*.574*Math.exp(-s*s/.049);
    const fold=.009*S(63*s+2.2*x)*Math.exp(-s*s/.198)*(.46+inside);
    point.copy(ringCentre).addScaledVector(acrossSleeve,x*(r+fold)).addScaledVector(around,z*(r*taper+fold));
    point.applyMatrix4(unscale);attr.setXYZ(j*24+i,point.x,point.y,point.z)
   }
  }
  attr.needsUpdate=true;link.geometry.computeVertexNormals();link.geometry.boundingSphere=null;link.geometry.boundingBox=null;
 }

 function restoreRig(){
  if(!armSolved)return;
  arm.position.copy(rawPos);arm.quaternion.copy(rawRot);hand.quaternion.copy(rawWrist)
 }
 function connectArm(t){
  rawPos.copy(arm.position);rawRot.copy(arm.quaternion);rawWrist.copy(hand.quaternion);armSolved=true;
  wrist.copy(localWrist).applyQuaternion(rawRot).add(rawPos);
  wristQ.multiplyQuaternions(rawRot,rawWrist);
  if(reaching>0){
   wrist.lerp(reachHand,reaching);
   wristQ.slerp(gestureQ,reaching);
  }
  const elevation=smooth(-1.972,-.341,wrist.y);
  socket.set(side*(.906+.045*elevation-.081*weight),-1.569+.113*elevation+shrug+.026*a0.breath,.014+.126*elevation+weight);
  cap.position.copy(socket);
  rollCollar.subVectors(socket,shoulderLine.position);
  clavicle.position.copy(rollCollar).multiplyScalar(.5);
  clavicle.scale.y=.5*rollCollar.length()+.141;
  clavicle.quaternion.setFromUnitVectors(seamVector,rollCollar.normalize());
  out.subVectors(wrist,socket);
  const dist=lim(out.length(),Math.abs(forearm-humerus)+.03,humerus+forearm-.018);
  out.normalize();wrist.copy(socket).addScaledVector(out,dist);
  const along=(humerus*humerus-forearm*forearm+dist*dist)/(2*dist);
  bend.set(side*(.438+.174*weight),-1,.128+weight-.26*shrug);
  if(id===2||id===4)bend.addScaledVector(A.set(0,1,0).applyQuaternion(wristQ),id===2?-.752:-.636*reaching);
  if(id===7)bend.z+=.437*smooth(1.841,2.627,t);
  if(id===6)bend.z+=.252*smooth(1.148,2.223,t);
  bend.addScaledVector(out,-bend.dot(out)).normalize().multiplyScalar(Math.sqrt(Math.max(0,humerus*humerus-along*along)));
  bend.addScaledVector(out,along).add(socket);
  A.subVectors(localWrist,localDown).applyQuaternion(rawRot).normalize();
  B.subVectors(wrist,bend).normalize();
  deltaQ.setFromUnitVectors(A,B);
  arm.quaternion.multiplyQuaternions(deltaQ,rawRot);
  arm.position.copy(wrist).sub(A.copy(localWrist).applyQuaternion(arm.quaternion));
  hand.quaternion.copy(arm.quaternion).invert().multiply(wristQ);
  // Limit radial deviation of an unencumbered wrist without shifting its pivot.
  if(activePalm.mode==='open'){
   A.subVectors(localWrist,localDown).normalize().applyQuaternion(deltaQ.copy(hand.quaternion).invert());
   const lateral=Math.atan2(A.x,A.y),limit=.368*Math.tanh(lateral/.368);
   hand.rotateZ((limit-lateral)*(1-reaching));
   // Share twist with the forearm. The elbow and wrist pivots stay fixed.
   const twist=lim(2*Math.atan2(hand.quaternion.y,hand.quaternion.w),-1.48,1.48);
   wristQ.multiplyQuaternions(arm.quaternion,hand.quaternion);
   arm.quaternion.premultiply(palmQ.setFromAxisAngle(B,twist*.68*reaching));
   arm.position.copy(wrist).sub(A.copy(localWrist).applyQuaternion(arm.quaternion));
   hand.quaternion.copy(arm.quaternion).invert().multiply(wristQ);
  }
  const link=hooks.elbow;
  link.position.copy(socket).lerp(bend,.5);link.scale.y=humerus*.5+.164;
  link.quaternion.setFromUnitVectors(hooks.ey,B.subVectors(bend,socket).normalize());
  tailor(link);
 }
 const cue=scenes[id].cue;
 function act(t,r,force){
  const s=smooth(cue-.16,cue+.19,t),after=smooth(cue+.71,cue+1.66,t),blink=1-Math.max(pulse(.29,.452,t),pulse(cue-.039,cue+.116,t),pulse(3.725,3.89,t));
  const surprised=s*(1-.573*after),happy=[.53,.07,.06,.88,.94,.13,.38,.96,.07][id]*after;
  const recoil=force*pulse(cue-.101,cue+.497,t),breath=.019*force*S(t*3.09+.2*id);
  star.position.y=.267+breath-.036*surprised+.063*recoil;star.position.x=-side*(2.33+.096*recoil-.058*after);
  neck.rotation.y=side*(.273+.132*surprised-.083*after+.034*force*S(t*1.69));
  const look=[.12-.22*pulse(1.59,2.47,t),-.15*s,.19,.07-.242*s,.08-.204*s,.178,.013,.12-.19*s,-.02][id];
  neck.rotation.x=look*.65-.122*recoil-.04*r.punch+.028*force*C(t*2.45);
  neck.rotation.z=side*(.052*surprised+.086*recoil-.042*r.jaw+.022*force*C(t*2.7));
  const openness=(.859+.34*surprised+.08*r.punch)*(.059+.941*blink);
  eyes.forEach(({socket,look:o,d},j)=>{socket.scale.y=openness;o.position.x=side*(.041-.011*s);o.position.y=-look*.131;
   brows[j].position.y=.192+.038*surprised+.036*r.punch+.025*(r.pitch-.5)+.038*recoil;
   brows[j].rotation.z=d*(-.013-.167*surprised+.092*happy)
  });
  arm.rotation.z=-side*(.726-.574*s+.072*after);arm.rotation.x=.777-.441*s;
  arm.position.y=-1.79+.549*s-.094*after;arm.position.z=.16+.312*s;
  if(id===2||id===5){arm.rotation.z=-side*.844;arm.position.y=-1.335;arm.rotation.x=.497;arm.position.z=.372}
  if(feature)react(t,r,force,s,after,blink,surprised,happy);else character(t,r,force,s,after,blink,surprised,happy)
 }
 function pulse(a,b,t){const f=lim((t-a)/(b-a));return 4*f*(1-f)}
 const hit=cue;
 const floor=(color,y=-1.33,z=0)=>box(set,0,y-1.49,z,19,2.98,12,color);
 function countertop(c){
  floor(0x563626,-2.638,-4);
  const edge=-.372,back=1.929;
  box(set,0,-1.338,(back+2.563)/2,13,.217,2.563-back,c);
  box(set,(6.5+edge)/2,-1.338,(back-.537)/2,6.5-edge,.217,back+.537,c);
  box(set,0,-2.202,2.201,13,1.523,.502,shade(c,.55));
  box(set,3.15,-2.202,.89,6.69,1.523,2.123,shade(c,.55));
  // Scalloped tiles below the pastry counter and tongue-and-groove walnut in the sushi bar.
  for(let k=-12;k<=12;k++){
   const a=k*.387,b=k*.773;
   if(id===0){
    box(set,a,-1.908,2.469,.374,.92,.04,(k%4+4)%4===2?0xc67159:0x994e3b);
    box(set,a+.175,-1.858,2.493,.02,.818,.015,0x793d32);
    if(!(k%2))egg(set,a,-1.656,2.496,.028,.028,.012,0xf3bd72)
   }else{
    box(set,b,-1.998,2.463,.763,1.063,.027,shade(c,k%2?.431:.46));
    for(let v=0;v<5;v++)box(set,b+.081*S(k*5+v),-1.576-v*.115,2.481,.48+.167*S(v*k),.009,.007,shade(c,v%2?.36:.55))
   }
  }
  box(set,0,-1.456,2.502,14,.044,.064,0x472519);
  box(set,0,-1.37,2.568,14,.019,.013,id?0xeab679:0xffdb8b);
  for(let z=-.24;z<2.596;z+=.41)box(set,z<back?2.566:0,-1.227,z,z<back?5.87:11,.009,.017,shade(c,.55));
  for(let i=0;i<59;i++){const x=rand()*10-5,z=rand()*2.74-.23;box(set,x,-1.223,x<.241?back+.208*(z+.24):z,.16+rand()*.97,.004,.006,shade(c,rand()>.5?1.12:.86))}
 }
 function skyline(){for(let i=0;i<13;i++){
  const x=i*1.67-10;
  egg(set,x,-1.92,-6+rand(),2.25,.71+rand()*1.04,1.353,[0x213756,0x192943,0x1e3453][i%3]);
 }}
 function ocean(tint){
  box(set,0,-2.27,-4.959,24,2.61,11.18,tint);
  if(id===3){
   box(set,0,-2.563,1.937,16,1.73,1.173,0x41302b);
   box(set,-2.861,-1.589,2.692,7.168,.104,.098,white);
   for(let i=0;i<8;i++)box(set,-4.245+i*.68,-1.931,1.813,.047,.575,.072,white)
  }
  for(let i=0;i<104;i++){
   const a=rand()*16-8,b=rand()*9-8.47,c=rand()*.8+.093;
   egg(set,a,-.948+rand()*.038,b,c,.021,.061,i%5?shade(tint,1.36):0xffdfb1);
  }
  for(let i=0;i<10;i++)egg(set,rand()*18-9,1.62+rand()*2.1,-6-rand()*2,1.644,.124+rand()*.222,.44,id===3?0xffcba6:white)
 }
 function splash(x,y,z,count,size,col,impact,end,rate=1){
  for(let i=0;i<count;i++){
   const a=i*2.4,g=group(stage),rad=size*(.51+rand()*.63),s=.3+rand()*.81,h=rate*(.74+rand()*1.12),lag=rand()*.11;
   egg(g,0,0,0,rad,rad*1.417,rad,col);
   moves.push((t)=>{let q=lim((t-impact-lag)/(end-impact));g.visible=q>0&&q<1;
    g.position.set(x+S(a)*q*s*2.04,y+q*(1-q)*h*4.77-q*.42,z+C(a)*q*s*1.456);
    g.rotation.z=a*q;g.scale.setScalar(1-.82*q)})
  }
 }
 function petEyes(p,w,y,z,r=.055){for(let d of [-1,1]){
  egg(p,d*w,y,z,.828*r,r,.58*r,0x1c1717);
  egg(p,d*w-.25*r,y+.31*r,z+.52*r,.204*r,.21*r,.143*r,white,'glow')
 }}
 function lamp(p,x,y,z,c){
  line(p,[[x,5,z],[x,y,z]],.02,black);cyl(p,x,y,z,.096,.39,.331,c);
  egg(p,x,y-.172,z,.23,.117,.227,0xffdf9d,'glow')
 }
 function frameBar(p,x,y,z,w,h,col){box(p,x,y,z,w,h,.14,col)}
 if(id===0){
  // Bakery window, copper pans, pastry counter.
  countertop(0xb57e55);box(set,0,0,-4,18,11,.19,0xd7ae89);
  frameBar(set,1.83,.621,-3.81,5.42,5.2,0xabdcf0);
  for(let i=0;i<8;i++){const x=rand()*4-.3;egg(set,x,-1.16,-3.66,rand()*1.07,.461+rand()*1.135,.14,i%2?0x84a55b:0x67915e)}
  for(let x of [-.87,1.83,4.54])frameBar(set,x,.69,-3.44,.164,5.84,white);
  for(let y of [-1.87,.83,3.26])frameBar(set,1.83,y,-3.43,5.63,.176,white);
  for(let y of [-.77,.712,2.095]){
   box(set,-3.54,y,-3.267,4.39,.131,.72,0x6c422e);
   for(let i=0;i<5;i++){const x=-5.2+i*.838;cyl(set,x,y+.391,-3.27,.307,.287,.645,i%2?teal:white);cyl(set,x,y+.756,-3.27,.326,.326,.091,0x855434)}
  }
  lamp(set,4.2,1.989,-1.85,0x94543c);lamp(set,-1.23,2.442,-1.75,0x94543c);
  const cake=group(stage,.31,-1.195,.96);
  shadow(set,.27,-1.216,.971,1.33,.946);cyl(stage,.31,-1.159,.96,1.13,.916,.109,white,40);
  cyl(cake,0,.452,0,.866,.861,.796,0xeab163,48);
  for(let a of [.296,.517,.799])cyl(cake,0,a,0,.871,.876,.115,a===.517?0xb93d46:0xffead0,42);
  cyl(cake,0,.862,0,.866,.902,.163,white,46);
  function berry(p,x,y,z){
   egg(p,x,y,z,.136,.184,.146,0xcf1c2b);
   for(let k=0;k<5;k++)egg(p,x+.062*S(k*1.257),y+.156,z+.069*C(k*1.257),.067,.021,.068,0x46642a);
   for(let j=0;j<4;j++)egg(p,x+(j%2-.5)*.092,y-.065+Math.floor(j/2)*.11,z+.129,.012,.021,.01,0xffda83)
  }
  for(let i=0;i<16;i++){let a=i*H/16;
   egg(cake,.811*C(a),.787,.811*S(a),.128,.126+(i%3)*.052,.123,white);
   egg(cake,.686*C(a),.958,.686*S(a),.146,.11,.136,white);
   if(i%4===0&&i!==0)berry(cake,.638*C(a),1.134,.638*S(a))
  }
  const cat=group(stage),facecat=group(cat,0,.662,.359),pawEnd=group(stage);
  const animal=[cat],catLegs=[],eyesCat=[],earsCat=[];
  hooks.animal=animal;hooks.animalFocus=cat;
  // Comb short guard hairs along each loft. Colours and markings continue over the back.
  let coatSeed=2016;
  const tuft=()=>(coatSeed=Math.imul(1664525,coatSeed)+1013904223>>>0)/4294967296;
  const marmalade=new T.Color(0xd17a32),chestnut=new T.Color(0x863617),ivory=new T.Color(0xffefd6);
  function pelt(parent,rows,head){
   const limb=head==='limb',n=limb?24:head?80:68,verts=[],tri=[],colors=[],c=new T.Color();
   const bones=new T.CatmullRomCurve3(rows.map(([y,rx,rz])=>v(rx,y,rz))),zs=new T.CatmullRomCurve3(rows.map(([y,x,z,mid])=>v(mid,y,0)));
   bones.curveType=zs.curveType='catmullrom';
   const count=limb?21:head?40:38;
   for(let j=0;j<=count;j++){
    const r=bones.getPoint(j/count),mid=zs.getPoint(j/count).x;
    for(let k=0;k<n;k++){
     const a=k*H/n,F=C(a),u=Math.abs(S(a)),m=.998+.004*tuft();
     const x=r.x*S(a)*m,y=r.y,z=mid+r.z*F*m;
     let stripe,bib;
     if(limb){
      stripe=.68*smooth(.214,.84,C(17*y+6*z+1.68*S(x*9)))*smooth(.34,.65,y);
      bib=0;
     }else if(head){
      const arc=y-.168*u+.011*S(9*a);
      const cheeks=smooth(.44,.78,u)*smooth(-.329,-.14,y)*(1-smooth(.105,.248,y))*smooth(.2,.94,C(42*arc+1.2));
      const crown=smooth(.151,.327,y)*smooth(-.224,.192,F)*smooth(.26,.92,C(40*x+.58*S(17*y)*S(21*x)));
      const nape=smooth(.081,.62,-F)*smooth(.21,.95,C(34*x+1.43*S(12*y)));
      stripe=Math.max(cheeks,crown,.91*nape);
      bib=smooth(.09,.73,F)*smooth(-.091,.004,-y-.432*u+.163);
     }else{
      stripe=smooth(-.546,-.044,y)*smooth(.19,.94,C(28*z+.853*S(8*y+1.5)+.71*S(9*z+6*x)));
      stripe=Math.max(stripe,smooth(.21,.77,-F)*(1-smooth(.024,.16,Math.abs(x))));
      bib=smooth(.56,.872,F)*(1-smooth(.37,.49,Math.abs(x)));
     }
     c.copy(marmalade).lerp(chestnut,stripe).lerp(ivory,bib).multiplyScalar(.88+.205*tuft());
     verts.push(x,y,z); colors.push(c.r,c.g,c.b);
     if(j){let h=j*n+k,l=j*n+(k+1)%n;tri.push(h-n,l-n,h,l-n,l,h)}
    }
   }
   const g=geom(new T.BufferGeometry());g.setIndex(tri.slice());
   g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals();
   const normals=Array.from(g.attributes.normal.array),q=v(),out=v(),tip=v(),across=v(),rootPos=v();
   for(let f=0;f<(limb?128:1450);f++){
    const h=n+Math.floor(tuft()*(count-2)*n),i=h*3;
    rootPos.fromArray(verts,i);out.fromArray(normals,i);
    const width=.003+.011*tuft(),len=.019+.039*tuft();
    q.set(rootPos.x*.87,-1,head?-.58:-.36).addScaledVector(out,-(rootPos.x*.87*out.x-out.y+(head?-.58:-.36)*out.z)).normalize();
    across.crossVectors(out,q).multiplyScalar(width);
    tip.copy(rootPos).addScaledVector(q,len).addScaledVector(out,.004+len*.24);
    c.fromArray(colors,i).multiplyScalar(.89+.183*tuft());
    const h0=verts.length/3;
    verts.push(...rootPos.clone().sub(across).toArray(),...rootPos.add(across).toArray(),...tip.toArray());
    tri.push(h0+1,h0,h0+2);
    for(let w=0;w<3;w++){normals.push(out.x,out.y,out.z);colors.push(c.r,c.g,c.b);if(w===1)c.multiplyScalar(1.29)}
   }
   g.setIndex(tri);
   for(let [key,buf] of [['position',verts],['normal',normals],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(buf,3));
   at3(new T.Mesh(g,dull),parent)
  }
  pelt(cat,[[-.623,0,0,-.158],[-.571,.252,.376,-.161],[-.423,.383,.535,-.125],[-.168,.429,.636,-.065],[.113,.387,.579,.017],[.292,.335,.438,.143],[.446,.311,.335,.252],[.611,.248,.226,.304],[.73,0,0,.342]],false);
  pelt(facecat,[[-.418,0,0,.119],[-.366,.23,.241,.123],[-.29,.398,.347,.057],[-.164,.538,.429,.023],[-.039,.566,.462,0],[.133,.526,.449,-.015],[.278,.44,.376,-.021],[.385,.298,.261,-.019],[.444,.157,.133,-.022],[.468,0,0,-.021]],true);
  const tongueCat=group(facecat,0,-.255,.491);
  egg(facecat,0,-.298,.372,.155,.088,.12,0xffedde);
  egg(tongueCat,0,-.065,.025,.068,.103,.032,0xf08792);
  line(tongueCat,[[0,-.032,.056],[0,-.074,.058],[0,-.117,.052]],.004,0xb65a6f);
  for(let d of [-1,1]){
   const ear=group(facecat,d*.338,.286,-.018);earsCat.push(ear);
   loft(ear,[[-.113,.187,.123],[-.017,.223,.143],[.073,.205,.12],[.212,.136,.077],[.349,.062,.043],[.402,.028,.023],[.419,0,0]],0xb35c24);
   loft(ear,[[.002,.176,.044,.089],[.065,.169,.039,.096],[.201,.102,.024,.069],[.344,.017,.014,.042],[.363,0,0,.035]],0xe78c80);
   for(let i of [-1,1])line(ear,[[i*.17,.022,.109],[i*.13,.161,.102],[i*.019,.364,.042]],.019,0xf6b271);
   for(let j=0;j<7;j++){
    const b=(j-3)*.042;
    line(ear,[[b,.021,.125],[b*.73,.096,.143],[b*.58,.117+.063*tuft(),.131]],.006,0xffebd2);
   }
   const socket=group(facecat,d*.222,.045,.384);socket.rotation.y=d*.453;
   const eye=group(socket),iris=group(eye);eyesCat.push({eye,iris});
   socket.rotation.z=d*.13;
   egg(eye,0,0,.002,.159,.132,.053,0x582c1f);
   egg(eye,0,0,.009,.145,.116,.059,0x556936);
   egg(eye,0,-.012,.013,.134,.101,.066,0xbaca74);
   egg(eye,0,-.015,.02,.108,.087,.066,0x829435);
   egg(iris,0,0,.064,.077,.109,.036,0x20181b);
   egg(iris,.023,.044,.099,.023,.023,.009,white,'glow');egg(iris,-.032,-.025,.098,.009,.009,.007,white,'glow');
   line(eye,[[-.134*d,.009,.031],[-.027*d,.113,.035],[.088*d,.086,.044],[.166*d,.036,.028]],.015,0x341e19);
   line(socket,[[-.119*d,.106,.018],[.014*d,.145,.005],[.128*d,.103,-.018]],.021,0xf8c798);
   egg(facecat,.114*d,-.166,.404,.166,.112,.126,0xffefd5);
   for(let j=0;j<4;j++){
    line(facecat,[[d*.147,-.162,.525],[d*.38,-.139+j*.029,.546],[d*(.697+j*.034),-.259+j*.088,.497]],.004,0xffedd9);
    egg(facecat,d*(.134+.036*(j%2)),-.195+.026*Math.floor(j/2),.525-.009*(j%2),.008,.009,.008,0x9c6a4c)
   }
   line(facecat,[[0,-.137,.518],[0,-.206,.526],[d*.055,-.243,.49],[d*.139,-.226,.51]],.008,0x66382a);
  }
  loft(facecat,[[-.157,0,0,.526],[-.128,.042,.031,.516],[-.087,.079,.041,.506],[-.067,.052,.031,.497],[-.063,0,0,.478]],0xa9534a);
  for(let d of [-1,1])egg(facecat,.044*d,-.109,.536,.014,.008,.007,0x502620);
  // Four independent chains. Fixed toe contacts, rear hocks and a mobile shoulder blade.
  const touchPads=[],upCat=v(0,1,0),legDelta=v(),catShadow=shadow(stage,0,-1.215,.66,.635,.457);
  function spanCat(o,a,b){
   legDelta.subVectors(a,b);
   o.position.copy(b);o.scale.y=Math.max(.001,legDelta.length());
   o.quaternion.setFromUnitVectors(upCat,legDelta.normalize())
  }
  for(let back of [false,true])for(let sign of [-1,1]){
   const swat=!back&&sign===-1,foot=swat?pawEnd:group(stage),thigh=group(stage),shin=group(stage);
   const padShadow=shadow(stage,0,-1.211,0,.196,.215);
   animal.push(foot,thigh,shin);
   const shoulder=swat?group(stage):null;
   if(swat){
    animal.push(shoulder);
    pelt(shoulder,[[-.19,0,0],[-.05,.127,.126],[.24,.169,.174],[.63,.18,.196],[1,.164,.172],[1.22,0,0]],'limb')
   }
   catLegs.push({foot,thigh,shin,padShadow,swat,back,sign,shoulder});
   egg(foot,0,-.031,.023,.162,.101,.16,0xffe5ba);
   egg(foot,0,-.117,-.006,.09,.022,.076,0xdd9484);
   for(let i of [-1.5,-.5,.5,1.5]){
    const off=.151-.023*Math.abs(i),x=i*.072;
    egg(foot,x,-.062,off,.058,.079,.094,0xfff4df);
    const pad=egg(foot,x,-.126,off,.033,.018,.041,0xdc8e79);
    if(swat){
     pad.updateMatrix();
     const a=pad.geometry.attributes.position;
     for(let j=0;j<a.count;j++)touchPads.push(v().fromBufferAttribute(a,j).applyMatrix4(pad.matrix))
    }
   }
   pelt(thigh,back?[[-.27,0,0],[-.16,.143,.138],[.062,.189,.19],[.51,.243,.249],[.882,.229,.225],[1.173,.177,.174],[1.38,0,0]]:
    [[-.21,0,0],[-.122,.082,.084],[.021,.129,.127],[.45,.144,.143],[.859,.168,.168],[1.118,.148,.147],[1.298,0,0]],'limb');
   loft(shin,[[-.106,0,0],[.046,.112,.113],[.386,.113,.111],[.76,.128,.126],[1.039,.136,.135],[1.17,.091,.09],[1.23,0,0]],0xd58136);
   loft(shin,[[-.076,.099,.096],[.034,.117,.121],[.195,.118,.117],[.326,.107,.105]],0xffedcf);
   for(let j=0;j<2;j++){
    const y=.476+j*.247,r=.12+.011*j;
    loft(shin,[[y-.072,r-.012,r-.012],[y-.043,r,r],[y+.028,r+.001,r+.001],[y+.073,r-.013,r-.013]],0x95431f,(x,y,z)=>[x,y+.188*z,z],14)
   }
  }
  // Soft taper and delayed waves running from the pelvis to the tail tip.
  const plume=group(cat,.015,-.118,-.493),locks=[];let lastLock=plume;
  for(let j=0;j<13;j++){
   const link=group(lastLock,0,j?.127:0,0);locks.push(link);lastLock=link;
   const r=.106-.002*j;
   loft(link,[[-.062,r*.62,r*.62],[-.022,r,r],[.081,r,r],[.139,r*.969,r*.969],[.187,r*.53,r*.53],[.202,0,0]],j>=11?0xffebc6:j%3===1?0x863a1a:0xcc712e,null,14)
  }
  const berryShadow=shadow(stage,0,-1.211,0,.161,.135);
  const fruit=group(stage);berry(fruit,0,0,0);
  const dab=group(head,.449,-.254,.59),drip=group(dab,-.025,-.042,.043);
  for(let j=0;j<13;j++){
   const h=j*2.399,b=.134*Math.sqrt(j/13);
   egg(dab,b*C(h),b*S(h),-.58*b*C(h),.065+.04*rand(),.075,.084,0xfff5df)
  }
  egg(drip,0,-.059,0,.048,.101,.043,white);egg(drip,0,-.156,.01,.045,.041,.046,white);
  const dollop=group(stage);
  const lobes=[];
  for(let i=0;i<6;i++)lobes.push(egg(dollop,.076*C(i),.053*S(i),.051*S(2*i),.134,.103,.114,white));
  for(let i=0;i<24;i++){
   let a=i*H/24;line(cake,[[.86*S(a),.824,.86*C(a)],[.89*S(a+.06),.906,.89*C(a+.06)],[.804*S(a+.13),.962,.804*C(a+.13)]],.055,0xfff2d7);
   let h=i*H/24;egg(cake,.44*S(h),.941,.44*C(h),.019,.017,.036,i%2?0xfa816f:gold).rotation.y=h
  }
  const windowLight=at3(new T.PointLight(0xffeab7,4.23,7.65),set,1.622,2.528,-.992);
  for(let i=0;i<6;i++){
   const x=.112+i*.686,y=-.143+.183*S(4.214*i);
   box(set,x,y,-3.704,.652,1.188,.065,i%2?0xfde0b6:0xffedbd);
   for(let d of [-1,1]){
    box(set,x+.15*d,y+.217,-3.625,.165,.303,.039,0x7c9da0);
    box(set,x+.184*d,y+.683,-3.639,.454,.112,.091,0xc86a4f).rotation.z=-d*.54
   }
  }
  for(let i=0;i<19;i++){
   let p=group(set,.114+i*.233,2.101+.047*S(i*2),-3.216);
   box(p,0,.556,0,.278,1.002,.067,i%2?0xffeddd:0xcc4c53);
   egg(p,0,.079,0,.148,.157,.042,i%2?0xffeddd:0xda5358)
  }
  for(let d of [-1,1]){
   const p=group(set,d*1.454+1.779,-1.066,-3.143);
   cyl(p,0,.228,0,.346,.25,.451,0xb95136);cyl(p,0,.485,0,.376,.368,.121,0xd47757);
   for(let i=0;i<11;i++){
    let h=.743+.414*rand(),u=rand()-.5;
    line(p,[[0,.41,0],[u*.55,h*.786,.002],[u,h,.037]],.013,0x467141);
    egg(p,u,h,.037,.088,.155,.059,i%3?0x608535:0xeea44f).rotation.z=-u*2.202
   }
  }
  for(let y of [-.77,.712,2.095])for(let i=0;i<5;i++){
   const x=-5.2+i*.838;
   box(set,x,y+.399,-2.978,.355,.263,.027,i%2?0xffedd0:0xcd8559);
   line(set,[[x-.102,y+.415,-2.953],[x+.1,y+.415,-2.953]],.015,0x874629);
   egg(set,x,y+.825,-3.27,.095,.063,.089,0x583b2d)
  }
  for(let i=0;i<181;i++){
   const a=i*H*.618,r=.86;
   const y=.186+.48*rand();
   egg(cake,r*C(a),y,r*S(a),.009,.011,.01,y>.45&&y<.572?0xec7a65:0xc38a50)
  }
  for(let i=0;i<9;i++){
   let x=rand()*1.659-.548,z=2.113+.214*rand(),s=.022+rand()*.019;
   egg(set,x,-1.213,z,s,s*.491,s*.852,0xefc472)
  }
  const bakerSteam=[];
  for(let i=0;i<4;i++){
   const g=group(set,.017+.155*i,-.051,.946);bakerSteam.push(g);
   line(g,[[0,0,0],[.027,.169,.012],[-.058,.344,0],[.051,.617,.026]],.011,0xf4e5d6,'mist')
  }
  moves.push(t=>{for(let j=0;j<4;j++){
   const g=bakerSteam[j],u=(.621*t+.258*j)%1;g.visible=t<1.23;
   g.position.y=-.064+u*.406;
   g.scale.y=pulse(0,1,u)*.664;g.rotation.z=.197*S(5*t+j)
  }})

  // Solve the first pad contact from the same pose used for playback and scrubbing.
  const icing=v(.949,-.046,1.31),land=1.722,target=v(),splats=[];
  function strike(t,paw,rot){
   const lift=smooth(.432,.957,t)-smooth(1.432,1.971,t);
   const reach=smooth(.846,1.295,t)-smooth(1.31,1.786,t);
   const curl=pulse(.749,1.253,t),pull=pulse(1.287,1.678,t),prep=pulse(.471,.908,t);
   paw.lerp(v(1.906+.057*prep,-.193+.087*prep,1.193),lift).lerp(v(1.251,.054,1.312),reach);
   paw.y+=.116*curl+.154*pull;
   rot.x+=.48*lift-.467*reach;rot.y-=.612*lift;rot.z+=.243*prep-.088*reach+.371*pull
  }
  function padGap(t){
   const paw=v(),rot=new T.Euler(0,-.793,0);
   strike(t,paw,rot);
   const p=v(),rotation=new T.Quaternion().setFromEuler(rot);
   for(const toe of touchPads){
    p.copy(toe).applyQuaternion(rotation).add(paw).sub(icing);
    for(const {position:c,scale:r} of lobes){
     if(((p.x-c.x)/r.x)**2+((p.y-c.y)/r.y)**2+((p.z-c.z)/r.z)**2<=1)return -1
    }
   }
   return 1
  }
  let low=1,high=1.28;
  for(let i=0;i<20;i++){
   const m=(low+high)*.5;
   if(padGap(m)>0)low=m;else high=m
  }
  if(padGap(high)>0)throw Error('The paw cannot reach the icing');
  const touch=high,start=touch+.036;
  const supportDir=v(),pivot=v(),joint=v(),basis=v(),armRoot=v();
  // The elbow bends backwards, the hind stifle forward. Preserve both bone
  // lengths: advance the shoulder blade instead of stretching the forearm.
  function foldCat(leg,a,paw,angle){
   const {thigh,shin,back,sign}=leg,l1=back?.331:.419,l2=back?.296:.461;
   supportDir.subVectors(paw,a);
   const request=supportDir.length(),d=lim(request,Math.abs(l1-l2)+.01,l1+l2-.005);
   supportDir.normalize();leg.slide=request-d;a.addScaledVector(supportDir,leg.slide);
   basis.set(C(angle),0,-S(angle));
   pivot.crossVectors(basis,supportDir).multiplyScalar(back?-1:1).addScaledVector(basis,sign*(back?.16:.12));
   pivot.addScaledVector(supportDir,-pivot.dot(supportDir)).normalize();
   const along=(l1*l1-l2*l2+d*d)/(2*d);
   joint.copy(a).addScaledVector(supportDir,along).addScaledVector(pivot,Math.sqrt(Math.max(0,l1*l1-along*along)));
   spanCat(thigh,a,joint);spanCat(shin,joint,paw)
  }
  for(let i=0;i<15;i++){
   const dot=group(stage),size=.021+.039*rand();
   egg(dot,0,0,0,size,size*1.33,size,i%5?white:0xe5a355);
   const x=.72-5.16*rand(),z=-.28+2.38*rand(),y=1.125+4.21*rand();
   // Keep the falling spray clear of the speaker's lips at the height of her face.
   const crossesMouth=y>4.5&&z>1&&x< -2.64&&x> -3.24;
   splats.push({dot,x:crossesMouth?-2.46:x,z,y,size})
  }
  Object.assign(hooks,{pawEnd,cake,fruit,dab,dollop,cat,catLegs,icing,touch,start});
  moves.push(t=>{
   const reach=smooth(.846,1.295,t)-smooth(1.31,1.786,t),lift=smooth(.432,.957,t)-smooth(1.432,1.971,t);
   const recoil=pulse(1.261,1.733,t),duck=pulse(2.893,3.321,t),kick=smooth(3.151,3.383,t),turn=smooth(2.804,3.566,t);
   const flight=lim((t-3.263)/.743),exit=lim((t-3.113)/1.05);
   const leap=1.281*flight*(1-flight),run=exit*exit*(6.626-2.44*exit);
   const height=.097*duck+.051*reach,angle=-.793+1.904*turn;
   const brace=smooth(.258,.625,t)-smooth(1.611,2.065,t);
   const extend=smooth(.652,1.207,t)-smooth(1.409,1.826,t);
   cat.position.set(2.772-.299*extend+.062*brace+.043*recoil+run,-.549-.39*height+.09*kick+leap,.693-.139*exit+.081*brace+.062*extend);
   cat.rotation.set(.074*reach-.19*kick,angle,.119*reach-.104*recoil-.128*duck-.159*leap);
   cat.scale.set(1+height*.352,1-height+.01*S(t*5.26)+.057*leap,1+.21*height);
   catShadow.position.x=cat.position.x;catShadow.scale.x=.658-.412*leap;
   cat.updateWorldMatrix(true,false);
   const prep=pulse(.471,.908,t);
   for(const leg of catLegs){
    const {foot,padShadow,swat,back,sign:d}=leg;
    // Replant the first hind paw before lifting the second, then push off.
    const shift=back?(d<0?2.902:3.153):2.862+.042*d;
    const duration=back?(d<0?.242:.307):.344;
    const step=smooth(shift,shift+duration,t),load=pulse(shift,shift+duration,t);
    const az=-.793+1.904*step,ax=(back?.335:.257)*d,az0=back?-.238:.605;
    const a=armRoot.set((back?.287:.23)*d,back?-.059:.066,back?-.299:.321).applyMatrix4(cat.matrixWorld);
    if(swat){a.x-=.195*extend;a.y+=.151*extend;a.z+=.089*extend}
    const paw=foot.position;
    const launch=smooth(3.263,3.455,t),drift=back?launch:1;
    paw.set(2.772+C(az)*ax+S(az)*az0+run*drift,-1.083+leap+.116*load+(back?.111*launch:.244*kick),.693-S(az)*ax+C(az)*az0-.139*exit*drift);
    foot.rotation.set(.06*(back?launch:kick)+.24*load,az,.014*d*load);
    if(swat)strike(t,paw,foot.rotation);
    foldCat(leg,a,paw,angle);
    if(swat){
     basis.set(-.163,.052,.246).applyMatrix4(cat.matrixWorld);
     spanCat(leg.shoulder,basis,a)
    }
    padShadow.visible=paw.y<-.589;padShadow.position.set(paw.x,-1.211,paw.z);
    padShadow.scale.x=.195-.11*lim((paw.y+1.078)/.541)
   }
   const focus=smooth(.126,.684,t),lookBack=pulse(1.428,2.109,t);
   facecat.rotation.set(.097*focus+.131*reach-.28*lookBack-.16*turn,.48-.347*focus-.263*reach-.204*lookBack+.352*pulse(2.086,3.09,t)-.439*turn+.367*pulse(2.636,3.334,t),.115-.219*reach-.307*lookBack+.156*pulse(2.298,3.24,t));
   facecat.position.y=.641+.115*lift+.038*prep-.028*duck+.019*S(t*4.785);
   for(let i=0;i<2;i++){
    const f=t-.032*i;
    earsCat[i].rotation.z=(i?1:-1)*(-.33-.443*recoil-.136*pulse(.58,.776,f)-.414*turn+.182*pulse(2.138,2.342,f));
    earsCat[i].rotation.x=.051+.127*S(5*f)+.184*lookBack;
    earsCat[i].rotation.y=(i?1:-1)*(.324-.09*S(f*5.912));
    const {eye,iris}=eyesCat[i];
    eye.scale.y=1-.961*Math.max(pulse(.337,.53,f),pulse(1.35,1.519,f),pulse(2.375,2.55,f));
    iris.position.set(-.021-.009*reach+.039*turn,.017*lookBack-.007*focus,0);
    iris.scale.x=.818+.29*recoil+.263*lookBack
   }
   plume.rotation.y=-.905+.118*S(t*4.1);
   for(let i=0;i<locks.length;i++){
    const z=t-i*.047;
    locks[i].rotation.x=(i===0?-1.677:i<5?.305:i<9?.126:.224)+.069*S(5.78*z)-.074*pulse(.778,1.305,z)+.081*pulse(1.537,2.192,z);
    locks[i].rotation.z=.056*C(4.712*z)+.043*smooth(2.804,3.566,z)+.088*pulse(3.226,3.747,z)
   }
   tongueCat.scale.y=.001+.998*pulse(2.338,3.276,t);tongueCat.rotation.x=-.28-.434*pulse(2.58,3.112,t);
   const shake=t-start,shock=shake>0?Math.exp(-6*shake)*S(25*shake):0;
   cake.scale.set(1+.019*shock,1-.062*Math.abs(shock),1+.023*shock);cake.rotation.z=.027*shock;
   const u=lim((t-start)/(land-start));dab.visible=t>=land;dab.scale.setScalar(.89+.365*pulse(land,land+.186,t));drip.scale.y=.1+1.47*smooth(land,land+1.892,t);
   dab.localToWorld(target.set(0,0,0));
   const compression=pulse(touch,start+.065,t);
   dollop.visible=t<land;
   dollop.scale.set(1+.125*compression,1-.32*compression,1+.142*compression);
   const lock=smooth(.59,1,u);
   dollop.position.set(mix(icing.x,mix(-1.74,target.x,lock),u),mix(icing.y-.022*compression,mix(.17,target.y,lock),u)+4.905*(land-start)**2*u*(1-u),mix(icing.z,mix(2.025,target.z,lock),u));
   dollop.rotation.z=-7.083*u;
   const h=Math.max(0,t-start),b=h-.946;
   fruit.position.set(1.012-Math.min(.946,h)*1.923-.226*(1-Math.exp(-Math.max(0,b)*3.601)),-1.045+(b<0?1.04+3.540274*h-4.905*h*h:b<.437?4.905*b*(.437-b):b<.598?4.905*(b-.437)*(.598-b):0),1.391+.874*lim(h/.946));
   fruit.rotation.z=7.341*Math.min(h,.946)+2.083*(1-Math.exp(-Math.max(0,b)*3.601));
   fruit.rotation.y=.546*smooth(0,.804,h);
   berryShadow.visible=h>.593;berryShadow.position.set(fruit.position.x,-1.21,fruit.position.z);
   berryShadow.scale.x=.158*(1-.62*lim(fruit.position.y+1.065));
   for(const p of splats){
    const y=-.102+p.y*h-4.905*h*h;p.dot.visible=t>=start&&y> -1.204;
    p.dot.position.set(.861+p.x*h,y,lim(1.144+p.z*h,.31,2.39));p.dot.rotation.z=5*h*p.x
   }
  })
 }else if(id===1){
  const field=geom(new T.PlaneGeometry(21,13,38,42).rotateX(-P/2)),fp=field.attributes.position;for(let k=0;k<fp.count;k++)fp.setY(k,-1.535-1.28*Math.max(0,fp.getZ(k)-.175-1.556*smooth(-.088,.91,-fp.getX(k))));field.computeVertexNormals();mesh(set,field,0x223e37);skyline();
  for(let i=0;i<60;i++)egg(set,rand()*19-9,rand()*5,-7,.012,.012,.012,0xeaffff,'glow');
  egg(set,1.74,2.811,-6,.593,.593,.593,0xf7f3db,'glow');
  for(let x=-6;x<7;x+=1.21)box(set,x,-.923,-2.519,.117,1.279,.113,0x967355);
  for(let y of [-.56,-1.026])box(set,0,y,-2.49,15,.087,.116,0x946d51);
  box(set,-4.742,-.691,-3.45,2.722,2.093,1.482,0x853731);
  for(let d of [-1,1])box(set,-4.742+d*.713,.712,-3.47,1.739,.18,1.858,black).rotation.z=-d*.557;
  frameBar(set,-4.742,-.445,-2.647,.943,1.031,0xec9948);
  for(let d of [-1,1]){
   line(set,[[-4.742-.449*d,-.93,-2.541],[-4.742+.449*d,.04,-2.541]],.038,0xffd6a3);
   box(set,-4.742+d*.508,-.445,-2.521,.065,1.16,.091,0xd5946e)
  }
  for(let j=0;j<9;j++){
   const x=-5.93+j*1.312,r=.192+rand()*.214;
   loft(set,[[-1.53,r,.283],[-1.135,r*.778,.263],[-.892,r*.471,.169],[-.581,.027,.017]],0x1e353d,(a,b,c)=>[a+x,b,c-4.634],9)
  }
  for(let i=0;i<58;i++){
   const x=rand()*9-4.5,z=rand()*3.3-2.1;
   if(x>-.15&&z>0||Math.abs(x+1.23)<1.365&&z>-.5)continue;
   for(let d of [-1,1])egg(set,x+.025*d,-1.48,z,.025,.071+.072*rand(),.031,i%2?0x44674d:0x527944).rotation.z=d*.54
  }
  const ship=group(stage),ray=group(stage),cow=group(stage),bell=group(stage);
  egg(ship,0,.083,0,.762,.388,.736,0x6394a8,'metal');
  egg(ship,0,0,0,1.424,.254,1.2,0x365268,'metal');
  for(let k=0;k<18;k++){
   const a=k*H/18;
   egg(ship,1.352*C(a),-.019,1.172*S(a),.085,.056,.074,k%3?0x78fff3:0xffdea3,'glow');
   line(ship,[[.231*C(a),.388,.231*S(a)],[.687*C(a),.229,.678*S(a)],[1.223*C(a),.129,1.123*S(a)]],.011,0x89a8af)
  }
  ring(ship,0,-.219,0,.461,.039,0x76fcee,'glow').rotation.x=P/2;
  cyl(ray,0,-.5,0,.352,1.258,1,0x72ffff,32,'mist').material.opacity=.116;
  const glow=at3(new T.PointLight(0x80fff2,0,5.984),ship,0,-.532,.311);
  const pool=egg(stage,-1.267,-1.514,0,1.258,.01,1.258,0x46ffc6,'mist');
  const flecks=Array.from({length:3},(_,j)=>{
   const g=group(stage);
   for(let k=0;k<14;k++){
    const a=k*2.399+j*.43;
    egg(g,C(a)*(.44+rand()*.72),.357*rand(),S(a)*(.49+rand()*.65),.012,.028,.011,k%3?0xdffffc:0x84ffaf,'glow')
   }return g
  });

  // Closed horizontal profiles. Each station encodes y, breadth, depth, and optional x,z offsets.
  const form=(p,rows,col,n=18,detail=2,paint=null,warp=null)=>{
   const points=[],values=[],coeff=new T.Color();
   for(let j=0;j<rows.length-1;j++)for(let i=0;i<detail;i++){
    const t=i/detail,arr=[];
    for(let k=0;k<5;k++){
     const b=rows[j][k]||0,c=rows[j+1][k]||0;
     const a=j?rows[j-1][k]||0:b,d=j+2<rows.length?rows[j+2][k]||0:c;
     arr.push(k===0?mix(b,c,t):b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))
    }
    arr[1]=Math.max(.0002,arr[1]);arr[2]=Math.max(.0002,arr[2]);points.push(arr)
   }
   points.push(rows.at(-1));
   const m=loft(p,points,col,(x,y,z,a,i)=>{
    const w=points[i];z-=w[3]||0;
    x+=w[3]||0;z+=w[4]||0;
    if(paint){coeff.setHex(col);paint(coeff,x,y,z,a);values.push(coeff.r,coeff.g,coeff.b)}
    return warp?warp(x,y,z,a):[x,y,z]
   },n,paint?'detail':'');
   if(paint){m.material=dull;m.geometry.setAttribute('color',new T.Float32BufferAttribute(values,3))}
   return m
  };
  const bump=(a,b)=>Math.exp(-a*a-b*b);

  const cowBlack=0x201f25,ivory=0xfff7e7,coatPatch=new T.Color(cowBlack);
  const hide=group(cow);
  const marbling=(c,x,y,z)=>{
   const u=x+.038*S(16*y+5*z)+.027*C(13*z+7*x),t=y+.051*S(21*x-6*y)+.013*C(33*x);
   const spot=Math.max(bump((u-.501)/.243,(t-.171)/.342),bump((u+.156+.066*S(z*6))/.247,(t+.045)/.221),bump((u+.572)/.169,(t-.224)/.21),bump((u-.022)/.243,(t-.389)/.132));
   c.lerp(coatPatch,smooth(.327,.448,spot)).multiplyScalar(.79+.22*smooth(-.247,.063,y))
  };
  form(hide,[[-.355,.003,.004,.095],[-.335,.269,.143,.093],[-.292,.482,.236,.045],[-.215,.631,.301,.011],[-.074,.722,.342,.024],[.071,.743,.341,.011],[.206,.704,.324,.009],[.303,.583,.246,-.022],[.364,.383,.148,-.021],[.39,.168,.073,-.133],[.398,0,0,-.218]],ivory,68,5,marbling,(x,y,z,a)=>[x,y+.065*C(7*x)*smooth(.039,.361,y),z*(.969-.093*C(x*9))]);
  form(hide,[[-.22,.05,.058,-.42],[-.134,.193,.23,-.498],[.039,.238,.285,-.531],[.213,.223,.235,-.621,.014],[.354,.215,.213,-.744,-.008],[.432,.135,.12,-.771,.037],[.445,0,0,-.791,.051]],ivory,28,3,(c,x,y,z)=>c.lerp(coatPatch,.91*smooth(.051,.131,z-.061*S(22*y))));
  const udder=group(cow,.325,-.257,.001);
  form(udder,[[-.22,0,0],[-.211,.107,.094],[-.174,.158,.137],[-.116,.21,.171],[-.009,.238,.196],[.063,.171,.131],[.092,0,0]],0xe2a392,22);
  const legs=[];
  for(const d of [-1,1])for(const s of [-1,1]){
   const teat=group(udder,.084*d,-.161,.066*s);
   form(teat,[[-.114,0,0],[-.108,.016,.017],[-.069,.018,.015],[-.031,.023,.023],[0,.051,.041]],0xc87a71,8);
   const upper=d<0?.322:.379,lower=.578-upper;
   const thigh=group(cow,d*.481,-.086,.199*s),calf=group(thigh,.044*d,-upper,0),hoof=group(calf,-.027*d,-lower,0);
   const upperCoat=form(thigh,[[-.396,.011,.02,.048*d],[-.376,.069,.063,.045*d],[-.313,.075,.072,.027*d],[-.226,.081,.076,-.018*d],[-.143,.125,.103,-.034*d],[-.006,d>0?.207:.168,.139,.004],[.157,.152,.127,.028*d],[.271,.102,.079],[.297,0,0]],ivory,19,2,(c,x,y,z)=>c.lerp(coatPatch,smooth(-.142,-.053,y+.069*S(16*x+3*s)+.045*S(17*z))));
   const lowerCoat=form(calf,[[-.248,.002,.002,-.024*d],[-.222,.056,.055,-.026*d],[-.19,.061,.058,-.025*d],[-.151,.047,.042,-.008*d],[-.071,.049,.047,.011*d],[-.027,.067,.058,.016*d],[.011,.068,.062,.008*d],[.048,.03,.038],[.064,0,0]],ivory,15);
   upperCoat.scale.y=upper/.359;lowerCoat.scale.y=lower/.219;
   for(const a of [-1,1]){
    const toe=group(hoof,-.023,0,.034*a);
    form(toe,[[-.081,0,0,-.011],[-.08,.086,.028,-.012],[-.064,.096,.036,-.016],[-.03,.082,.034,-.009],[.008,.061,.034,.013],[.03,.044,.024,.021],[.039,0,0,.021]],0x372b29,14);
    line(toe,[[-.084,-.079,0],[-.03,-.081,.011*a],[.054,-.08,0]],.005,0x6b584a);
    egg(hoof,.055,-.009,a*.033,.014,.023,.015,0x71544b)
   }
   legs.push({thigh,calf,hoof,d,s})
  }
  const moo=group(cow,-.818,.269,.082),tail=group(cow,.677,.219,0),cowEyes=[],ears=[];
  const hairSpot=(c,x,y,z,a)=>{
   const stripe=.046+.091*smooth(.049,.287,y)+.018*S(39*y);
   c.lerp(coatPatch,smooth(stripe-.019,stripe+.014,Math.abs(x)+.009*S(24*z)+.028*S(18*y))*smooth(-.263,-.119,y));
  };
  form(moo,[[-.324,.017,.012,0,.142],[-.298,.114,.126,0,.127],[-.191,.175,.18,0,.092],[-.091,.238,.213,0,.023],[.034,.274,.252,0,-.023],[.181,.257,.211,0,-.03],[.266,.202,.163,0,-.026],[.316,.101,.082,0,-.023],[.327,0,0]],ivory,48,5,hairSpot);
  const muzzle=group(moo,0,-.197,.221);
  form(muzzle,[[-.162,0,0,0,.014],[-.146,.119,.093,0,.006],[-.108,.173,.122],[-.066,.195,.143],[.002,.213,.154],[.061,.199,.122,0,-.007],[.098,.152,.096,0,-.025],[.112,0,0,0,-.046]],0xd99387,31,3,(c,x,y,z)=>c.multiplyScalar(.86+.176*smooth(-.11,-.028,y)));
  line(muzzle,[[-.14,-.072,.092],[-.067,-.086,.137],[0,-.086,.14],[.067,-.086,.137],[.14,-.072,.092]],.008,0x512c28);
  for(const d of [-1,1]){
   const nostril=group(muzzle,d*.101,.014,.132);nostril.rotation.set(-.036,d*.393,d*-.409);
   egg(nostril,0,0,0,.045,.026,.012,0xb26b61);
   egg(nostril,0,-.003,.006,.036,.02,.011,0x301c1b);
   for(let j=0;j<4;j++)egg(muzzle,d*(.017+.017*j),-.023-.015*(j%2),.151-.007*(j/3),.004,.004,.005,0x925650);
   const horn=group(moo,d*.165,.227,-.033);
   form(horn,[[-.022,.069,.076],[.045,.061,.058,.023*d,-.015],[.097,.04,.033,.071*d,-.021],[.152,.017,.017,.095*d,-.009],[.191,0,0,.093*d,.002]],0xe7c994,15);
   const ear=group(moo,d*.211,.156,-.04);ears.push(ear);
   ear.rotation.z=-d*1.46;
   form(ear,[[0,.029,.037],[.106,.067,.043],[.178,.098,.043],[.266,.079,.029],[.351,.037,.018],[.392,0,0]],cowBlack,26,3,(c,x,y,z,a)=>c.lerp(new T.Color(0xc3857e),smooth(.337,.708,C(a))*smooth(.068,.163,y)*(1-smooth(.305,.359,y))),(x,y,z,a)=>[x,y,z-.034*S(a+P/2)**4*S(8.019*y)]);
   const eye=group(moo,d*.177,.044,.166);eye.rotation.y=d*.763;cowEyes.push(eye);
   egg(eye,0,0,0,.078,.068,.029,0xc9a89c);
   egg(eye,0,0,.011,.074,.061,.028,0xefe1d0);
   egg(eye,0,.005,.028,.058,.058,.021,0x653d25);egg(eye,-d*.006,.006,.039,.043,.048,.016,0x151418);
   egg(eye,.017,.028,.052,.011,.011,.008,white,'glow');
   line(eye,[[-.072,0,.021],[-.033,.053,.026],[.033,.057,.025],[.075,.018,.015]],.009,0x372c27);
   for(let k=0;k<3;k++)line(eye,[[.046*d,.044-k*.009,.025],[(.079+.009*k)*d,.079-k*.018,.038]],.004,cowBlack)
  }
  for(let j=0;j<8;j++){
   const u=j/7;
   line(moo,[[-.06+.088*u,.288,-.127],[-.071+.154*u,.33,-.009],[-.056+.147*u,.274,.112],[-.002+.097*u,.202+.049*u,.168]],.014,j%3?ivory:0xe1d2bf)
  }
  const tailMid=group(tail,.139,-.264,0),tuft=group(tailMid,0,-.261,0);
  form(tail,[[-.304,.022,.021,.142],[-.2,.026,.026,.13],[-.061,.041,.04,.094],[0,.045,.038],[.021,0,0]],ivory,11);
  form(tailMid,[[-.298,.021,.021],[-.136,.023,.022,.009],[0,.023,.025],[.025,0,0]],ivory,11);
  form(tuft,[[-.2,0,0,.023],[-.146,.038,.04,.014],[-.075,.054,.049],[.008,.027,.024],[.032,0,0]],cowBlack,13);
  const collar=group(cow,-.611,.034,0);collar.rotation.z=.545;
  loft(collar,[[-.047,.252,.301],[.039,.251,.306]],red);
  line(cow,[[-.58,.126,.297],[-.56,-.17,.273],[-.545,-.295,.285]],.026,red);
  Object.assign(hooks,{animal:[cow],animalFocus:cow,cowLegs:legs,cowEars:ears});
  const hanger=group(cow,-.545,-.295,.285),clasp=group(hanger,0,-.065,0);
  const pasture=-1.535;
  // Contact is the lowest point of the trimmed hoof, including the sole line.
  for(const leg of legs){
   leg.hoof.updateWorldMatrix(true,true);leg.sole=new T.Box3().setFromObject(leg.hoof,true).min.y-leg.hoof.getWorldPosition(v()).y;
   leg.release=1.481+.018*leg.s+.014*leg.d;
  }
  ring(clasp,0,.044,0,.062,.014,gold);
  cyl(bell,0,0,0,.069,.142,.185,gold,15,'metal');
  ring(bell,0,-.083,0,.141,.012,0xffdf83).rotation.x=P/2;
  egg(bell,0,-.102,0,.048,.053,.042,black);
  const shadeCow=shadow(set,-1.228,-1.521,0,1.163,.457),shadeBell=shadow(set,0,-1.522,0,.143,.128);
  const release=2.69;
  function lift(t){
   const q=smooth(1.314,3.92,t),a=smooth(1.331,1.986,t),j=pulse(1.202,1.47,t),k=smooth(2.897,3.917,t);
   const drift=smooth(1.53,1.917,t);
   cow.position.set(-1.226+.142*S(t*4)*drift*(1-k),-.788+2.365*q+.024*a*S(6*t)-.028*j,0);
   cow.scale.setScalar(1-.977*k);cow.rotation.z=drift*(-.187*q+.115*S(t*4));cow.rotation.y=.708*q*drift;
   cow.visible=t<3.9;

   for(const {thigh,calf,hoof,d,s,sole,release} of legs){
    const w=8.3*t+3.34*d+1.14*s,loose=smooth(release,release+.224,t);
    // In the support phase the desired point is fixed in the pasture. The
    // knees and hocks fold in opposite directions; the toes uncurl last.
    const L=calf.position.length(),R=hoof.position.length();
    const x=calf.position.x+hoof.position.x;
    const y=pasture-sole-cow.position.y-thigh.position.y;
    const dist=Math.min(L+R-.000001,Math.hypot(x,y)),theta=Math.atan2(x,-y);
    const bend=d*Math.acos(lim((L*L+dist*dist-R*R)/(2*L*dist),-1,1));
    const lower=-d*Math.acos(lim((R*R+dist*dist-L*L)/(2*R*dist),-1,1));
    const upper=theta+bend-Math.atan2(calf.position.x,-calf.position.y);
    const under=theta+lower-Math.atan2(hoof.position.x,-hoof.position.y)-upper;
    thigh.rotation.z=mix(upper,.143*d+.304*S(w),loose);
    calf.rotation.z=mix(under,.364*d+.498*S(w-.851),loose);
    hoof.rotation.z=-thigh.rotation.z-calf.rotation.z+smooth(release+.088,release+.32,t)*(.286*S(w-1.35)-.252)
   }
   moo.rotation.y=-.802+.262*S(2.651*t)-.316*a;
   moo.rotation.z=-.081+.15*smooth(.861,1.353,t)-.173*smooth(1.829,2.061,t)+.061*S(5.569*t);
   moo.rotation.x=.04-.397*smooth(1.076,1.825,t)+.352*smooth(2.449,2.923,t);
   muzzle.rotation.x=.039*S(12*t)+.042*a;
   collar.rotation.z=.545+.34*moo.rotation.z;
   hanger.rotation.z=.43*moo.rotation.z+.19*S(6*t-.29)*a-.33*cow.rotation.z;
   tail.rotation.z=.165*S(5.887*t)+.38*a;tail.rotation.x=.203*S(4*t);
   tailMid.rotation.z=.309*S(5.887*t-.714)+.216*a;tailMid.rotation.x=.344*S(4*t-.614);
   tuft.rotation.z=.427*S(5.887*t-1.471);tuft.rotation.x=.394*S(4*t-1.25);
   hide.scale.z=1+.021*S(4.47*t);udder.rotation.z=.049*S(7*t)*a;
   cowEyes.forEach((o,i)=>{
    o.scale.y=1-.951*Math.max(pulse(.33,.492,t),pulse(1.357,1.491,t),pulse(2.651,2.788,t));
    ears[i].rotation.z=(i?-1:1)*(1.571+.168*S(5.1*t+i*3)+.252*a);
    ears[i].rotation.y=(i?-1:1)*(.317-.362*pulse(1.02,1.324,t)+.16*S(4.34*t+i*2))
   });
   shadeCow.scale.set(1.187-.66*q,.011,.464-.18*q);shadeCow.visible=q<.89
  }
  lift(release);const bellDetach=hanger.rotation.z+cow.rotation.z;
  const origin=clasp.localToWorld(v(0,-.129,0)),floorY=-1.387,land=Math.sqrt(2*(origin.y-floorY)/9.81);
  Object.assign(hooks,{ship,cow,bell,clasp,ray,pasture,release});
  moves.push(t=>{
   const depart=smooth(3.814,4.464,t),arrive=1-smooth(.016,1.114,t),charge=smooth(.999,1.364,t)*(1-smooth(3.666,3.986,t));
   ship.position.set(-1.226-5.96*arrive-3.2*depart,1.739+.05*S(t*4)+1.75*depart,0);
   ship.rotation.z=.209*arrive-.487*depart;ship.rotation.y=t*1.144;
   ray.position.set(ship.position.x,ship.position.y-.211,0);ray.visible=charge>0;
   ray.scale.set(.18+.82*charge,Math.max(.001,charge*(ray.position.y+1.531)),.18+.82*charge);
   pool.material.opacity=.236*charge;glow.intensity=7.18*charge;
   flecks.forEach((p,i)=>{
    const y=(.877*t+i/3)%1,sc=.97-.72*y;
    p.position.set(ship.position.x,-1.482+2.557*y,0);p.rotation.y=2.463*t;
    p.scale.setScalar(sc*charge*pulse(0,1,y));p.visible=charge>.04
   });
   lift(t);
   const u=t-release,z=u-land,bounce=z<.412?.412:z<.582?.17:0,w=z<.412?z:z-.412;
   if(u<=0)clasp.localToWorld(bell.position.set(0,-.129,0));
   else bell.position.set(origin.x-.63*Math.min(land,u)-.176*smooth(0,.574,z),
    z<0?origin.y-4.905*u*u:floorY+(bounce?4.905*w*(bounce-w):0),origin.z+.149*Math.min(u,land));
   bell.rotation.z=(u<=0?hanger.rotation.z+cow.rotation.z:bellDetach)+.102*S(6*Math.min(release,t))+H*smooth(0,land,u)+.929*smooth(0,.61,z)+.38*pulse(0,.37,z);
   shadeBell.position.set(bell.position.x,-1.521,bell.position.z);shadeBell.visible=z>-.26
  })
 }else if(id===2){
  const tint=0x258fa4;
  box(set,0,-2.27,-5.94,24,2.61,10.097,tint);
  for(let i=0;i<76;i++){
   const x=rand()*16-8,z=rand()*7.564-8.47,w=rand()*.72+.093;
   egg(set,x,-.945+rand()*.037,z,w,.02,.053,i%5?0x40aebe:0xffdfb1)
  }
  for(let i=0;i<9;i++)egg(set,rand()*18-9,2.17+rand()*2.1,-6-rand()*2,1.644,.124+rand()*.212,.424,white);
  const sand=geom(new T.PlaneGeometry(15,8.41,40,26).rotateX(-P/2)),sp=sand.attributes.position;
  const shore=(x,z)=>-.936-.243*smooth(-1.44,.643,z)-(.517+1.163*(1-smooth(-.7,.39,x)))*Math.max(0,z-.031-2.107*smooth(-.7,.39,x));
  for(let i=0;i<sp.count;i++)sp.setY(i,shore(sp.getX(i),sp.getZ(i)+2.78));
  sand.computeVertexNormals();mesh(set,sand,0xf1c782,0,0,2.78);
  const wash=group(stage);
  for(let i=0;i<30;i++){
   let x=i*.474-6.912;
   egg(wash,x,0,.214*S(x*3.57),.482,.018,.134,i%4?0xfff9da:0xcbf4e5)
  }
  for(let i=0;i<82;i++){
   const x=rand()*10-5,z=rand()*3;
   egg(set,x,shore(x,z),z,.032,.013,.024,i%3?0xd69656:white)
  }
  const shadeP=group(set,3.011,-1.087,-1.451);shadeP.rotation.z=-.161;
  cyl(shadeP,0,1.511,0,.035,.035,3.37,0x8c5b36);
  const canopy=group(shadeP,0,3.18,0);
  for(let j=0;j<14;j++){
   const a=j*H/14,slat=group(canopy);
   slat.rotation.y=a;
   const sliver=geom(new T.BufferGeometry()),verts=[],tri=[];
   for(let k=0;k<=6;k++)for(let i=0;i<=4;i++){
    const u=k/6,s=i/4,m=(s-.5)*H/14,r=1.59*u;
    verts.push(r*S(m),-.417*u*u-.069*u*S(s*P),r*C(m));
    if(i&&k){let l=k*5+i;tri.push(l-6,l-1,l,l-6,l,l-5)}
   }
   sliver.setAttribute('position',new T.Float32BufferAttribute(verts,3));sliver.setIndex(tri);sliver.computeVertexNormals();
   mesh(slat,sliver,j%2?0xe84e37:white,0,0,0,'canopy').material.side=T.DoubleSide;
   line(slat,[[0,0,0],[.193,-.119,.837],[.355,-.414,1.552]],.012,0xc08a60)
  }
  egg(canopy,0,.017,0,.076,.099,.076,0x844925);
  const cone=group(stage),scoop=group(stage),crab=group(stage),claws=group(crab,0,.516,.192);
  const coneToPalm=new T.Quaternion().setFromEuler(new T.Euler(.132,-.147,.063)),coneFrame=new T.Quaternion();
  cyl(cone,0,.168,0,.262,.025,.797,0xc87831);
  for(let j=0;j<10;j++)for(let d of [-1,1]){
   const q=[];
   for(let k=0;k<=7;k++){
    const u=k/7,r=.034+.232*u,a=H*j/10+1.516*u*d;
    q.push([r*S(a),-.204+u*.768,r*C(a)])
   }
   line(cone,q,.009,0xf6b861,'',9)
  }
  ring(cone,0,.549,0,.259,.027,0xf8be6d).rotation.x=P/2;
  egg(scoop,0,0,0,.374,.358,.361,0xf8a8af);
  for(let i=0;i<17;i++){
   const a=i*H/17,q=rand()*.83;
   const skirt=.291-.062*smooth(.77,.989,Math.abs(S(a)));
   egg(scoop,skirt*S(a),-.182,.285*C(a),.092,.083+.042*rand(),.092,0xffb3b9);
   egg(scoop,.371*C(q)*S(a),.358*S(q),.359*C(q)*C(a),.018,.031,.012,i%3?0x6a3424:0xd63438).rotation.set(.37,a,a)
  }

  // Closed horizontal profiles. Each station encodes y, breadth, depth, and optional x,z offsets.
  const form=(p,rows,col,n=18,detail=2,paint=null,warp=null)=>{
   const points=[],values=[],coeff=new T.Color();
   for(let j=0;j<rows.length-1;j++)for(let i=0;i<detail;i++){
    const t=i/detail,arr=[];
    for(let k=0;k<5;k++){
     const b=rows[j][k]||0,c=rows[j+1][k]||0;
     const a=j?rows[j-1][k]||0:b,d=j+2<rows.length?rows[j+2][k]||0:c;
     arr.push(k===0?mix(b,c,t):b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))
    }
    arr[1]=Math.max(.0002,arr[1]);arr[2]=Math.max(.0002,arr[2]);points.push(arr)
   }
   points.push(rows.at(-1));
   const m=loft(p,points,col,(x,y,z,a,i)=>{
    const w=points[i];z-=w[3]||0;
    x+=w[3]||0;z+=w[4]||0;
    if(paint){coeff.setHex(col);paint(coeff,x,y,z,a);values.push(coeff.r,coeff.g,coeff.b)}
    return warp?warp(x,y,z,a):[x,y,z]
   },n,paint?'detail':'');
   if(paint){m.material=dull;m.geometry.setAttribute('color',new T.Float32BufferAttribute(values,3))}
   return m
  };
  const bump=(a,b)=>Math.exp(-a*a-b*b);

  const legs=[],grip=[],crabEyes=[],palps=[],shell=group(crab),chest=group(crab);
  const rim=new T.Color(0xff9940),chine=new T.Color(0x971f19);
  form(shell,[[-.13,.016,.019],[-.098,.325,.225],[-.026,.447,.321],[.003,.484,.346],[.019,.475,.335],[.032,.494,.354],[.088,.461,.338],[.155,.374,.292],[.21,.235,.182],[.231,0,0]],0xe44019,54,4,(c,x,y,z,a)=>{
   const seat=.031+.011*S(12*a);
   c.lerp(chine,.39*(1-smooth(.02,.128,y))+.22*bump(x*12,z*7));
   c.lerp(rim,.82*bump((y-seat)/.012,0)+.24*smooth(.151,.228,y));
  },(x,y,z,a)=>[x*(1+.039*C(a*18)*bump((y-.024)/.059,0)),y+.028*C(4*a)*(1-smooth(.079,.195,y)),z]);
  for(let i=0;i<5;i++){
   const w=.171+.137*S(.83*i+.41),z=-.224+.105*i;
   form(chest,[[-.202,0,0],[-.194,w*.71,.054],[-.15,w,.091],[-.051,w*.99,.084],[-.04,0,0]],i===4?0xf88940:0xffaf68,16).position.set(0,.032*C(1.57*i+.27),z)
  }
  const jaw=group(crab,0,-.061,.311);
  form(jaw,[[-.104,0,0],[-.081,.154,.041],[-.018,.217,.062],[.049,.221,.051],[.076,0,0]],0xffc079,24);
  line(jaw,[[-.094,.023,.044],[-.038,-.005,.064],[0,-.011,.065],[.056,.001,.062],[.098,.031,.044]],.009,0x66241e);
  function segment(p,r,dip,c,tip=1){
   const g=group(p);
   form(g,[[-1,0,0,dip],[-.94,.53*r*tip,.58*r*tip,dip],[-.68,.74*r,.61*r,.8*dip],[-.41,r,.86*r,.54*dip],[-.22,r,.95*r,.32*dip],[-.1,.69*r,.71*r,.21*dip],[0,.24*r,.28*r],[.01,0,0]],c,11,2);
   egg(g,0,0,0,.74*r,.107,.77*r,0xa92b12);
   return g
  }
  const up=v(0,-1,0),aim=v();
  function linkPart(g,p,q){
   g.position.copy(p);aim.subVectors(q,p);g.scale.y=Math.max(.0001,aim.length());
   g.quaternion.setFromUnitVectors(up,aim.normalize())
  }
  for(let d of [-1,1]){
   for(let i=0;i<4;i++){
    const plane=(i-1.5)*.183,knee=v(),ankle=v(),start=v(d*(.294-.027*Math.abs(i-1.5)),-.068,plane*.82);
    const thigh=segment(crab,.059,0,0xe85019),shin=segment(crab,.046,0,0xe65319),toe=segment(crab,.031,0,0x98241c,.02);
    egg(thigh,0,-.923,0,.046,.15,.043,0xff8234);
    egg(shin,0,-.886,0,.031,.106,.029,0xffbf72);
    legs.push({thigh,shin,toe,knee,ankle,start,plane,i,d})
   }
   const claw=group(claws,d*.464,0,0),digits=[],elbow=v(),wrist=v(),start=v(d*.263,.003,.193);
   const bicep=segment(crab,.085,0,0xc92e0e),forearm=segment(crab,.081,0,0xf96e28);
   egg(bicep,0,-.945,0,.073,.172,.074,0xff7c29);
   grip.push({claw,d,digits,start,elbow,wrist,bicep,forearm});
   form(claw,[[-.152,0,0],[-.122,.092,.073],[-.046,.153,.121],[.033,.169,.13],[.092,.127,.109],[.136,.062,.061],[.148,0,0]],0xe7431d,23,2,(c,x,y,z)=>c.lerp(rim,.52*smooth(-.124,.057,y)*smooth(.011,.115,z)));
   for(let u of [-1,1]){
    const finger=group(claw,.078*u,.069,0);digits.push(finger);
    form(finger,[[-.052,0,0],[.01,.076,.083,.004*u],[.082,.081,.086,.021*u],[.159,.052,.064,.033*u],[.201,.041,.048,.021*u],[.231,.028,.036,-.003*u],[.268,0,0,-.051*u]],0xe63e11,18,3,(c,x,y,z)=>c.lerp(rim,smooth(.124,.217,y)));
    for(let k=0;k<3;k++)egg(finger,(-.053+.016*k)*u,.095+k*.051,0,.027-.003*k,.021,.038,0xffac57)
   }
   const stalk=group(crab,d*.143,.091,.206),eye=group(stalk,0,.175,.012);
   form(stalk,[[-.037,0,0],[.012,.084,.072],[.099,.047,.034],[.148,.057,.049],[.196,.029,.033],[.202,0,0]],0xe7591b,14);
   crabEyes.push({stalk,eye});
   egg(eye,0,0,0,.096,.105,.092,0xfffae4);
   egg(eye,0,.012,.068,.073,.081,.046,0x6f3828);
   egg(eye,0,.015,.081,.062,.069,.045,0x1e141e);
   egg(eye,-.016,.044,.124,.016,.017,.008,white,'glow');
   const pal=group(jaw,d*.081,-.052,.017);palps.push(pal);
   line(pal,[[0,0,0],[-d*.042,-.043,.039],[-d*.07,-.028,.052]],.017,0xe3562e);
   for(let k=0;k<5;k++){
    const a=k*.504+.535;
    egg(shell,d*.338*S(a),.171-.025*C(2*a),.273*C(a),.043,.021,.029,0xff822a);
    egg(shell,d*.271*S(a),.197-.015*C(2*a),.196*C(a),.019,.015,.017,0xffc066)
   }
  }
  Object.assign(hooks,{animal:[crab],animalFocus:crab,crabLegs:legs});
  const drop=1.01,catchAt=1.819,anchor=v(),target=v(),foot=v(),axis=v(0,-1,0);
  const ao=shadow(set,0,-1.156,1.36,.832,.29);
  Object.assign(hooks,{cone,scoop,crab,claws,grip,shore,catchAt});
  // Stance is fixed in sand coordinates, independent of the body's roll. Solve
  // the two proximal segments around a separate ankle and short pointed toe.
  const chord=v(),bendAxis=v(),tipWorld=v(),inCrab=new T.Matrix4();
  function plant(leg,travel,dir,travelled,steps){
   const {thigh,shin,toe,knee,ankle,start,plane,i,d}=leg;
   const side=((i+(d>0?1:0))%2)*.5,cycle=travel*steps+side;
   const frame=Math.floor(cycle),phase=cycle-frame,up=smooth(.5,1,phase);
   const anchor=k=>k<=0?0:k>=steps?1:(k-side+.25)/steps;
   const past=anchor(frame),next=anchor(frame+1);
   const x=1.439+(dir<0?travelled:0)+dir*travelled*mix(past,next,up)+d*(.789-.087*Math.abs(i-1.52));
   const z=1.455+plane*1.95;
   const raise=.108*S(P*up)*lim((next-past)*steps*1.14);
   tipWorld.set(x,shore(x,z)+raise,z);
   foot.copy(tipWorld).applyMatrix4(inCrab);
   const sweep=d*(.44+.24*S(H*up));
   ankle.copy(foot);ankle.x-=.149*S(sweep);ankle.y+=.149*C(sweep);
   const L=.318+.015*Math.abs(i-1.5),R=.342;
   chord.subVectors(ankle,start);
   const D=chord.length(),along=(L*L-R*R+D*D)/(2*D);
   chord.normalize();
   bendAxis.set(.07*d,1,plane*.45);
   bendAxis.addScaledVector(chord,-bendAxis.dot(chord)).normalize();
   knee.copy(start).addScaledVector(chord,along).addScaledVector(bendAxis,Math.sqrt(Math.max(0,L*L-along*along)));
   linkPart(thigh,start,knee);linkPart(shin,knee,ankle);linkPart(toe,ankle,foot)
  }
  // The inner moving jaw follows the scoop's changing cross-section. Sample
  // the curved digit, not the centre of the claw, during landing and flight.
  function seat(claw,d,digit,rX,rY,rZ){
   const p=digit.children[0].geometry.attributes.position;
   const a=claw.rotation.z,b=a+digit.rotation.z,c=C(b),s=S(b);
   const ox=C(a)*digit.position.x-S(a)*digit.position.y;
   const oy=S(a)*digit.position.x+C(a)*digit.position.y-.309;
   let support=0;
   for(let i=0;i<p.count;i++){
    const x=ox+c*p.getX(i)-s*p.getY(i),y=(oy+s*p.getX(i)+c*p.getY(i))/rY,z=p.getZ(i)/rZ;
    const w=1-y*y-z*z;
    if(w>0)support=Math.max(support,rX*Math.sqrt(w)-d*x)
   }
   return support-.005
  }
  moves.push(t=>{
   wash.position.set(.139*S(t*3),-.941,-.934+.142*S(t*4));
   canopy.rotation.z=.037*S(4.7*t)+.019*S(8.514*t);
   const wind=pulse(.147,.684,t),tip=smooth(.563,1.044,t)-smooth(1.156,1.866,t);
   arm.rotation.z=-.808-.128*tip+.086*wind-.132*pulse(2.002,2.794,t);
   arm.rotation.x=.398;arm.position.y=-1.281+.178*tip-.197*smooth(1.664,2.236,t);
   cone.rotation.z=-.095+.12*wind-.665*tip+.047*C(4.139*t);
   // Roll the wrist with the cone. Its local taper never slips through the fingers.
   arm.getWorldQuaternion(coneFrame).invert();
   hand.quaternion.copy(coneFrame).multiply(cone.quaternion).multiply(coneToPalm);
   hand.localToWorld(cone.position.set(.021,.071,.225));
   cone.localToWorld(anchor.set(0,.829,0));
   const approach=smooth(.117,1.496,t),run=smooth(2.125,4.128,t),land=pulse(catchAt,catchAt+.24,t);
   const x=1.439+3.167*(1-approach)+3.447*run;
   const stride=3.167*approach+3.447*run,speed=pulse(.117,1.496,t)+pulse(2.125,4.128,t);
   const bob=.031*speed*S(21*stride)-.098*land;
   crab.position.set(x,-.835+bob,1.455);
   crab.rotation.z=.047*S(11*stride)*speed;ao.position.x=x;

   crab.updateMatrix();inCrab.copy(crab.matrix).invert();
   for(const leg of legs){
    if(t<2.125)plant(leg,approach,-1,3.167,7);
    else plant(leg,run,1,3.447,8)
   }
   const open=smooth(.885,1.444,t)-smooth(1.705,catchAt+.068,t);
   const close=smooth(catchAt+.061,catchAt+.253,t);
   const receive=smooth(1.677,catchAt,t);
   claws.position.y=.523+.056*open-.046*land;
   scoop.scale.set(1+.147*land,1-.217*land,1+.091*land);
   for(const {claw,d,digits,start,elbow,wrist,bicep,forearm} of grip){
    claw.rotation.z=d*(.318-.477*open+.074*land+.072*close);
    digits.forEach((finger,i)=>{
     const inner=(i===0)===(d>0);
     finger.rotation.z=(i?-1:1)*((inner?.303:.52)*open+(inner?.099:.19)*(1-close)-.053*close+.12*S(t*17+d)*speed*(1-close))
    });
    const surface=receive?seat(claw,d,digits[d>0?0:1],.374*scoop.scale.x,.358*scoop.scale.y,.361*scoop.scale.z):0;
    claw.position.x=d*mix(.474+.22*open,surface,receive);
    elbow.set(d*(.614+.059*open),.169+.031*open-.04*land,.172);
    wrist.addVectors(claws.position,claw.position);wrist.y-=.066;
    linkPart(bicep,start,elbow);linkPart(forearm,elbow,wrist);
   }
   crabEyes.forEach(({stalk,eye},k)=>{
    stalk.rotation.z=(k?-1:1)*(.23+.114*S(11*t+k*2)*speed);
    eye.rotation.x=-.22-.69*open-.234*land;
    eye.rotation.y=.22*speed*(run?1:-1)+(k?-1:1)*.17;
    eye.scale.y=1-.961*Math.max(pulse(1.821,1.962,t),pulse(2.893,3.037,t));
    palps[k].rotation.z=(k?-1:1)*(.19*S(t*19)-.23*open)
   });
   const q=lim((t-drop)/(catchAt-drop)),lock=smooth(.683,1,q);
   claws.localToWorld(target.set(0,.309,0));
   scoop.position.set(mix(mix(anchor.x,-.098,smooth(0,.154,q)),mix(1.439,target.x,lock),smooth(0,.961,q)),
    mix(mix(anchor.y,.112,smooth(0,.221,q)),mix(-.003,target.y,lock),q)+4.905*(catchAt-drop)**2*q*(1-q),
    mix(mix(anchor.z,2.115,smooth(0,.153,q)),mix(1.647,target.z,lock),q));
   scoop.rotation.z=cone.rotation.z*(1-smooth(0,.183,q))-H*q+crab.rotation.z*q;
  })
 }else if(id===3){
  const skyG=geom(new T.PlaneGeometry(33,13,1,8)),colors=[];
  for(let i=0;i<9;i++){
   const col=new T.Color(0x416699).lerp(new T.Color(0xfe9367),smooth(0,5,i)).lerp(new T.Color(0xffdd9f),smooth(4,6,i));
   for(let j=0;j<2;j++)colors.push(col.r,col.g,col.b)
  }
  skyG.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const skyMesh=at3(new T.Mesh(skyG,emission),set,0,2.15,-10.9);scene.fog.near=15;scene.fog.far=34;
  egg(set,4.476,1.417,-7,1.29,1.29,.71,0xffefb9,'glow');
  for(let j=0;j<21;j++)egg(set,rand()*17-8.5,rand()*2.84+.41,-6-rand()*2,rand()*1.86+.543,.037+rand()*.113,.276,j%3?0xf4aa92:0xffdfb3);
  for(let i=0;i<13;i++)egg(set,i*1.677-10,-1.22,-9,1.944,.329+rand()*.492,1.574,0x6c697c);
  const seaG=geom(new T.PlaneGeometry(19,19.45,88,64).rotateX(-P/2)),seaP=seaG.attributes.position;
  const tint=new T.Float32BufferAttribute(new Float32Array(seaP.count*3),3);seaG.setAttribute('color',tint);
  // Open the sea mesh around the deck, leaving a dry cockpit at the waterline.
  const ci=seaG.index.array,cut=[];
  for(let i=0;i<ci.length;i+=3){
   const j=ci[i],z=seaP.getZ(j)-1.135,x=seaP.getX(j);
   if(z<.221||x>.222)cut.push(ci[i],ci[i+1],ci[i+2])
  }
  for(let i=0;i<seaP.count;i++){
   const z=seaP.getZ(i)-1.135,x=seaP.getX(i);
   if(z>.18&&x>-.01)seaP.setX(i,x-Math.min(.41,.036*z+.008*z*z)*Math.exp(-x))
  }
  seaG.setIndex(cut);
  const oceanMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.274,metalness:.067});mats.add(oceanMat);
  const water=at3(new T.Mesh(seaG,oceanMat),stage,0,0,-1.135);water.frustumCulled=false;
  // Solve each crossing against the water surface already disturbed by all
  // earlier crossings. Once solved, the wake is a pure function of time.
  const crossings=[];
  const displace=(x,z,t)=>{
   let y=-.975+.058*S(2.627*x+3.52*z-3.824*t)+.033*S(-3.718*x+4.115*z-4.66*t)+.017*S(8.441*z+3.8*t+x);
   for(let i=0;i<crossings.length;i++){
    const e=crossings[i],age=t-e.t;
    if(age<=0)continue;
    const dx=x-e.x,dz=z-e.z,rr=dx*dx+dz*dz;
    if(rr>=age*age*e.velocity*e.velocity)continue;
    const r=Math.sqrt(rr),u=age-r/e.velocity;
    y+=e.power*Math.exp(-2.04*u-e.loss*r)*S(e.hz*u)
   }
   return y
  };
  const rail=group(stage);
  box(rail,-3.52,-2.218,2.756,6.655,.956,.451,0x41302b);
  box(rail,-2.922,-1.589,2.692,6.754,.104,.098,white);
  for(let i=0;i<8;i++)cyl(rail,-4.357+i*.68,-1.919,2.692,.031,.034,.618,white,10);
  line(rail,[[-5,-1.691,2.79],[-2.663,-1.609,2.779],[-.474,-1.48,2.729],[.204,-1.249,1.526],[.211,-1.069,.57]],.059,0x93583a);
  for(let i=0;i<8;i++)box(rail,-1.433-.172*i,-1.671,3.005,.118,.038,.048,0xc99362);
  for(let i=0;i<7;i++){
   let x=.163-.916*i;
   cyl(rail,x,-1.352,.172,.027,.027,.693,0xddcdb1,8);egg(rail,x,-1.024,.172,.051,.048,.046,0xc37e48)
  }
  box(rail,-2.54,-1.036,.172,5.48,.071,.069,0x784733);
  box(rail,-2.54,-1.497,.165,5.48,.757,.031,0xf7e5c1);
  // Individual droplet trajectories share one draw call.
  const spray=[],drops=geom(new T.BufferGeometry()),faces=[],normals=[],sprayColors=[];
  const shape=geom(new T.SphereGeometry(1,6,4)),sphere=shape.attributes.position;
  for(let j=0;j<232;j++){
   const a=j*2.397,r=.026+.053*rand(),k=j<87,skew=.713+rand()*.669;
   const col=new T.Color(j%4?0xe6f8fc:0x8dccdd);
   let speed=(k?3.729:5.223)*(.478+.586*rand());
   const event=k?0:j<110?1:j<205?2:3;
   spray.push({a,event,r,b:rand()*.207,v:speed,dx:2.12*C(a)*skew,dz:1.949*S(a)*skew});
   for(const n of shape.index.array)faces.push(n+sphere.count*j);
   for(let l=0;l<sphere.count;l++)sprayColors.push(col.r,col.g,col.b);
   normals.push(...sphere.array)
  }
  const wetPos=new T.Float32BufferAttribute(new Float32Array(normals.length),3);
  drops.setIndex(faces);drops.setAttribute('position',wetPos);drops.setAttribute('normal',new T.Float32BufferAttribute(normals,3));drops.setAttribute('color',new T.Float32BufferAttribute(sprayColors,3));
  const cloud=at3(new T.Mesh(drops,dull),stage);cloud.frustumCulled=false;
  box(rail,.142,-1.714,1.641,.231,1.174,2.243,0x72412b).rotation.x=.221;
  box(rail,.141,-1.651,1.641,.246,.056,2.243,0xfad6a7).rotation.x=.221;
  box(rail,-.147,-1.887,2.261,.579,.765,.578,0x754738);
  const boat=group(set,-.284,-.938,-.688);
  loft(boat,[[0,.71,.189],[.242,1.093,.371],[.255,.01,.01]],0xf2e5d4);
  cyl(boat,.018,.815,0,.023,.027,1.506,0x673922);
  for(let i=0;i<3;i++){
   const bird=group(set),birdBack=0x6d484f;
   egg(bird,0,0,0,.126,.038,.042,birdBack);
   egg(bird,.1,.024,0,.048,.033,.035,birdBack);
   line(bird,[[.12,.023,0],[.162,.023,0],[.184,.011,0]],.009,0xc98136);
   const wings=[-1,1].map(d=>{
    const p=group(bird),tip=group(p,d*.192,.086,0);
    line(p,[[0,0,0],[d*.091,.061,.009],[d*.193,.086,0]],.022,birdBack);
    line(tip,[[0,0,0],[d*.113,.014,-.037],[d*.199,-.014,-.088]],.014,birdBack);
    return {p,tip,d}
   });
   bird.scale.setScalar(1-i*.137);
   moves.push(t=>{
    const flap=(7.218+i*.793)*t-i*1.79,glide=smooth(.48,.97,S(2.881*t+i*1.7));
    bird.position.set(-1.655+i*.782+t*(.844-.076*i),1.664+i*.252+.118*S(t*(2.7+.38*i)+i)+.085*glide,-4.87-.317*i);
    bird.rotation.y=.36+.123*S(t*1.45+i);
    for(const {p,tip,d} of wings){
     p.rotation.z=d*(.457*C(flap)*(1-glide)+.124*glide);
     tip.rotation.z=d*(.23*C(flap-.695)*(1-glide)-.047)
    }
   })
  }
  const cloth=[];
  for(let d of [-1,1]){
   const geo=geom(new T.BufferGeometry()),tri=[],pts=[];
   for(let k=0;k<=12;k++)for(let i=0;i<=7;i++){
    const u=i/7,h=k/12;
    pts.push(d*(.051+.791*h*u),1.553-1.206*h,.086*u*h+.186*h*S(P*u));
    if(k&&i){let j=k*8+i;tri.push(j-9,j-8,j,j-9,j,j-1)}
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(tri);
   mesh(boat,geo,d<0?white:0xde7442,0,0,0,'sail').material.side=T.DoubleSide;
   cloth.push({geo,pts,d})
  }
  moves.push(t=>{for(const {geo,pts,d} of cloth){
   const attr=geo.attributes.position;
   for(let i=0;i<attr.count;i++){
    const u=i%8/7,h=(i/8|0)/12;
    attr.setZ(i,pts[i*3+2]+h*(.043+.092*pulse(2.928,3.836,t))*S(u*P)*S(6.437*t+3*h+d))
   }
   attr.needsUpdate=true;geo.computeVertexNormals()
  }})
  line(stage,[[-5,-1.92,1.872],[-1.612,-1.736,1.465],[.783,-1.536,1.018]],.074,0x935338);
  const beast=group(stage),whale=group(beast);whale.rotation.z=-P*.5;

  // Body stations along the spine. The chin and rostrum are offset from its axis.
  const stations=[[-2.062,0,0,.024],[-2.017,.064,.11,.024],[-1.911,.119,.101,.023],[-1.775,.172,.114,.017],[-1.561,.226,.163,.009],[-1.261,.275,.208,-.02],[-.987,.334,.283,-.057],[-.703,.396,.369,-.076],[-.282,.511,.456,-.042],[.085,.569,.484,.012],[.403,.577,.473,.034],[.619,.533,.458,.054],[.776,.478,.43,.078],[.935,.419,.407,.095],[1.098,.358,.378,.104],[1.279,.288,.354,.111],[1.461,.195,.298,.111],[1.577,.147,.224,.109],[1.666,.093,.114,.098],[1.703,.016,.026,.091],[1.708,0,0,.094]];
  const detail=[];
  for(let j=0;j<stations.length-1;j++)for(let k=0;k<4;k++){
   const u=k*.25;
   detail.push(stations[j].map((a,i)=>{
    const b=stations[j+1][i],p=stations[Math.max(0,j-1)][i],q=stations[Math.min(stations.length-1,j+2)][i];
    return a+.5*u*((b-p)+u*(2*p-5*a+4*b-q+u*(3*(a-b)+q-p)))
   }))
  }
  detail.push(stations.at(-1));
  const station=y=>{
   let j=1;while(j<detail.length-1&&detail[j][0]<y)j++;
   const a=detail[j-1],b=detail[j];
   return a.map((x,i)=>mix(x,b[i],lim((y-a[0])/(b[0]-a[0]))))
  };
  const whPoint=(row,a,extra=0)=>{
   const [y,rx,rz,c]=row,X=S(a),Z=C(a),p=lim(X*1.74);
   const fold=.012*smooth(-.52,.123,y)*(1-smooth(1.301,1.655,y))*p*Math.pow(.5+.5*C(28*a),2);
   const chisel=smooth(.282,1.204,y);
   return [c+X*(rx*(1+.124*chisel*Z*Z)+extra-fold),y,Z*(rz*(1+.224*chisel*X*X)+extra-fold)]
  };
  const surface=(y,a,e=.002)=>whPoint(station(y),a,e);
  const pelage=new T.MeshStandardMaterial({vertexColors:true,roughness:.338,metalness:.046});mats.add(pelage);
  function colorWhale(o,n,f){
   const g=o.geometry,a=g.attributes.position,cols=[];
   for(let i=0;i<a.count;i++){
    const c=f(H*(i%n)/n,a.getY(i),Math.floor(i/n));cols.push(c.r,c.g,c.b)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(cols,3));o.material=pelage;o.frustumCulled=false;return o
  }
  const back=colorWhale(loft(whale,detail,0x193547,(x,y,z,a,j)=>whPoint(detail[j],a),88,'wet'),88,(a,y)=>{
   const w=S(a),p=w-.068*S(21*a+9*y)-.056*S(41*y+3*a);
   const base=new T.Color(0x102536).lerp(new T.Color(0x395568),smooth(-.9,.212,w));
   const throat=new T.Color(0xdce3d8).multiplyScalar(.788+.205*S(14*a)**2);
   const blotch=smooth(.619,.842,S(33*y+2*C(17*a))*S(17*a-1.3*S(13*y)))*smooth(-.45,.43,w);
   return base.lerp(throat,smooth(.341,.604,p)*smooth(-1.83,-.182,y)).lerp(new T.Color(0x9bbccc),blotch*.46)
  });
  const verts=back.geometry.attributes.position,neutral=verts.array.slice();
  const flukes=group(whale,0,-1.956,0);
  for(const d of [-1,1]){
   const angle=a=>d===1?a:P-a;
   const blade=[[-.02,0,0,.048],[0,.062,.129,.048],[.071,.087,.23,-.034],[.192,.099,.264,-.042],[.326,.088,.25,-.043],[.49,.081,.233,-.014],[.668,.073,.179,.03],[.856,.055,.121,.119],[1.016,.032,.067,.249],[1.146,.013,.027,.385],[1.179,0,0,.435]];
   const wing=colorWhale(loft(flukes,blade,blue,(x,y,z,a,j)=>[x+.061*y*y+.021*C(a)*y,y,d*z+(1-d)*(z-blade[j][3])],26,'wet'),26,(a,y)=>new T.Color(0x213d4c).lerp(new T.Color(0xc3d4cf),smooth(.087,.327,S(a))*smooth(.213,.369,y)*(1-smooth(.91,1.107,y))*smooth(-.96,-.761,C(a))));
   wing.rotation.x=d*P/2;
   const flipper=group(whale,.205,.303,d*.392);hooks['fin'+d]=flipper;
   const paddle=[[-1.397,0,0,.25],[-1.331,.047,.033,.228],[-1.207,.088,.047,.198],[-1.063,.089,.052,.169],[-.871,.127,.068,.127],[-.734,.119,.069,.104],[-.638,.15,.084,.089],[-.509,.141,.076,.058],[-.381,.174,.082,.034],[-.248,.157,.097,.023],[-.129,.182,.097,0],[.022,.153,.092,-.032],[.113,.059,.063,-.066],[.133,0,0,-.084]];
   const fin=colorWhale(loft(flipper,paddle,0x214350,(x,y,z,a,j)=>[x-.17*y-.084*y*y,y,z+(d-1)*paddle[j][3]],24,'wet'),24,(a,y)=>new T.Color(0x1e3949).lerp(new T.Color(0xd7e6e3),lim(smooth(-.772,-.99,S(a))*.48+smooth(.19,.844,S(a))*.92+smooth(1.003,1.29,-y)*.82)));
   for(let i=0;i<7;i++){
    const j=2+i,[y,rx,rz,z]=paddle[j];
    egg(flipper,-rx-.17*y-.084*y*y,y,d*z,.021,.039,.025,0xb7c6be)
   }
   const sideCurve=(a,b,k,offset)=>Array.from({length:k},(_,i)=>{const u=i/(k-1);return surface(mix(a,b,u),angle(offset(u)),.003)});
   const mouth=u=>.186+.134*S(P*u)-.426*u;
   line(whale,sideCurve(.602,1.701,29,mouth),.013,0x091f2b,'',42);
   line(whale,sideCurve(.647,1.678,26,u=>mouth(u)+.056),.012,0x92aaac,'',32);
   const socket=group(whale,...surface(.617,angle(.018),.001));
   socket.rotation.y=d===1?0:P;
   egg(socket,0,0,0,.054,.074,.015,0x0e2432);
   egg(socket,0,.006,.014,.035,.039,.01,0x764e2e);
   egg(socket,0,.005,.023,.026,.031,.008,0x091417,'wet');
   egg(socket,-.012,.018,.031,.008,.009,.006,white,'glow');
   for(const b of [-1,1])line(socket,[[0,-.074,.003],[b*.039,-.027,.013],[b*.045,.015,.011],[0,.082,0]],.007,b===1?0x586e75:0x0e2735);
   for(let i=0;i<10;i++){
    const y=.831+i*.085;
    for(const a of [-.617,-1.033]){
     const p=surface(y,angle(a+.053*S(4.84*i)),-.007),r=.013+.014*S(i*2.48)**2;
     egg(whale,...p,r,r+.009,r,0x375261)
    }
   }
   const blow=group(whale,...surface(.819,angle(-1.424),.002));blow.rotation.z=-.314;
   egg(blow,0,0,0,.023,.085,.042,0x334a56);
   egg(blow,-.016,0,0,.013,.065,.018,0x0e1a23)
  }
  const hump=loft(whale,[[0,.215,.083,-.027],[.083,.182,.073,.041],[.151,.095,.048,.127],[.244,.043,.021,.184],[.285,.014,.013,.262],[.285,0,0,.29]],0x163343,(x,y,z,a,j)=>[x-(.078*j**1.45),y,z-[ -.027,.041,.127,.184,.262,.29][j]],22);
  hump.position.set(-.38,-.461,0);hump.rotation.z=P*.5;
  Object.assign(hooks,{animal:[beast],animalFocus:beast});
  for(let j=0;j<4;j++)egg(boat,.59-j*.365,.136,.299,.058,.055,.041,blue);
  line(boat,[[-.898,.251,0],[.016,1.552,0],[1.028,.243,.009]],.009,0x714a42);
  line(boat,[[-.912,.271,0],[.024,.269,.376],[.984,.272,.117]],.027,0xc16d34);
  const flag=group(boat,.019,1.502,.016);box(flag,-.178,0,0,.366,.139,.022,red);

  const whaleNose=group(whale,...whPoint(stations.at(-1),0)),whaleChest=group(whale,...whPoint(station(.403),P/2));
  // The bend reaches successive cross-sections later. Compute it once per
  // ring rather than per vertex. The flukes share the last ring's motion.
  const flex=(q,h)=>.192*S(q*H*1.45-.631-.885*h)-.086;
  function whalePose(t){
   const q=lim((t-.721)/2.746),arch=4*q*(1-q);
   beast.position.set(.861+1.947*q,-3.489+4.241*arch-.377*smooth(.811,1,q),-.665+.891*q);
   beast.rotation.z=1.351-2.622*q;beast.rotation.y=.179*S(H*q);beast.rotation.x=.278*S(P*q);
   beast.visible=q>0&&q<1;
   const bend=flex(q,1);
   flukes.position.x=.024+bend;flukes.rotation.order='ZXY';
   flukes.rotation.z=1.27*flex(q,1.19)+.084*S(H*q-.445);
   flukes.rotation.y=.505+.24*S(q*H-.952);flukes.rotation.x=.113*C(q*H*1.14);
   return q
  }
  const probe=v();
  function crossing(point,inward,power,velocity,loss,hz){
   let a=inward?2.09:.721,b=inward?3.467:2.09;
   function gap(t){
    whalePose(t);point.getWorldPosition(probe);
    return probe.y-displace(probe.x,probe.z,t)
   }
   for(let i=0;i<26;i++){
    const t=(a+b)*.5;
    if((gap(t)>0)===inward)a=t;else b=t
   }
   gap(b);
   crossings.push({point,t:b,x:probe.x,y:probe.y,z:probe.z,power,velocity,loss,hz})
  }
  crossing(whaleNose,false,.383,3.29,.37,8.64);
  crossing(whaleNose,true,.146,3.31,.49,13.04);
  crossing(whaleChest,true,.562,3.56,.234,10.56);
  crossing(flukes,true,.215,3.43,.42,11.02);
  for(const drop of spray){
   const e=crossings[drop.event],size=Math.sqrt(e.power/.562);
   drop.x=e.x+.427*C(drop.a)*size;drop.z=e.z+.531*S(drop.a)*size;
   drop.y=e.y;drop.b=e.t+drop.b*size;drop.v*=size;drop.r*=size
  }
  Object.assign(hooks,{boat,beast,water,displace,rail,whaleNose,whaleChest,whaleTail:flukes,crossings,spray});
  moves.push(t=>{
   const q=whalePose(t);
   for(let j=0;j<detail.length;j++){
    const h=lim((-detail[j][0]-.674)/1.28),shift=h*h*flex(q,h);
    if(!h)break;
    for(let i=j*88;i<(j+1)*88;i++)verts.setX(i,neutral[i*3]+shift)
   }
   verts.needsUpdate=true;back.geometry.computeVertexNormals();
   for(let d of [-1,1]){
    const fin=hooks['fin'+d];
    fin.rotation.order='XYZ';fin.rotation.x=-d*(.646+.412*S(q*H+.623)+.102*d);
    fin.rotation.z=.184+.214*S(H*q-1.16)+.079*d
   }
   boat.position.set(-.328,displace(-.328,-1.632,t)-.072,-1.632);
   boat.rotation.z=Math.atan2(displace(.213,-1.632,t)-displace(-.869,-1.632,t),1.082)+.074*S(4.19*t);
   boat.rotation.x=.082*S(3.518*t);flag.rotation.y=.213*S(t*16.7);
   rail.rotation.z=.015*S(t*3.71)+.054*pulse(3.307,3.872,t)-.035*pulse(3.874,4.42,t);
   rail.position.y=.043*S(t*3.71-.45)+.104*pulse(3.307,3.872,t);
   for(let i=0;i<seaP.count;i++){
    const x=seaP.getX(i),z=seaP.getZ(i)-1.135,y=displace(x,z,t),u=lim((y+1.046)*3.72);
    const path=Math.max(0,1-Math.abs(x-(10-z)*.261-.137*S(13*z+5.1*t))/.986);
    const light=path*path*(.314+.304*S(12*z+7*t+4*x))*(.462+u);
    seaP.setY(i,y);
    let foam=0;
    for(let j=0;j<crossings.length;j++){
     const e=crossings[j],age=t-e.t;
     if(age<=0||age>1.36)continue;
     const dx=x-e.x,dz=z-e.z,r=Math.sqrt(dx*dx+dz*dz);
     const edge=Math.abs(age-r/e.velocity-1.571/e.hz)*e.hz*.665;
     foam=Math.max(foam,lim(1-edge)*(1-smooth(0,1.36,age))*lim(e.power*2.63))
    }
    const froth=foam*(.38+.37*S(x*23+z*17-t*7.94));
    const r=lim(froth+Math.max(0,.28*S(2.71*x+9.731*z+3.95*t)-.204)*u*2);
    tint.setXYZ(i,.014+.046*u+.817*light+.733*r,.084+.188*u+.304*light+.588*r,.137+.249*u+.074*light+.52*r)
   }
   tint.needsUpdate=true;seaP.needsUpdate=true;seaG.computeVertexNormals();
   let offset=0;
   for(const {x,z,b,v,dx,dz,r,y:from} of spray){
    const h=t-b,y=from+v*h-4.905*h*h;
    if(h<=0||y< -1.23)continue;
    const a=r*lim(h*12)*lim((y+1.24)*3.763)*Math.exp(-h*.65),stretch=.847+.236*Math.abs(v-9.81*h);
    for(let i=0;i<sphere.count;i++)wetPos.setXYZ(offset++,x+dx*h+a*sphere.getX(i),y+a*stretch*sphere.getY(i),z+dz*h+a*sphere.getZ(i))
   }
   wetPos.needsUpdate=true;drops.setDrawRange(0,offset/sphere.count*shape.index.count);cloud.visible=offset>0;

  })
 }else if(id===4){
  floor(0x462b36,-2.832,-2.111);for(let i=-13;i<14;i++){let m=egg(set,i*.572,0,-3.919+.16*S(i*3.14),.435,6,.424,i%2?0x681836:0x7b1633)}
  for(let d of [-1,1]){const s=group(set,d*3,2.797,-1.5);s.rotation.z=-d*.372;cyl(s,0,-2.358,0,.093,1.565,5.635,0xffd3a6,18,'mist')}
  for(let k=0;k<19;k++)egg(set,(k-9)*.626,2.582+.287*C(k*.71),-2,.072,.072,.061,0xffd891,'glow');
  const table=group(set,-1.243,-1.253,.363);
  cyl(table,0,-.665,0,1.612,1.758,1.408,0x381a52,42);ring(table,0,-.092,0,1.641,.038,gold).rotation.x=P/2;
  const hat=group(stage,-1.242,-1.214,.427);
  for(let k=0;k<28;k++){
   const a=k*H/28;
   line(table,[[1.611*S(a),-.054,1.611*C(a)],[1.708*S(a),-.527,1.708*C(a)],[1.759*S(a),-1.23,1.759*C(a)]],.049,k%2?0x461b57:0x311849);
   if(k%2===0)egg(table,1.69*S(a),-.282,1.69*C(a),.041,.086,.041,gold)
  }
  for(let d of [-1,1]){
   const curtain=group(set,d*4.74,.363,-2.261);
   for(let j=0;j<6;j++){
    const x=j*.193*d;
    line(curtain,[[x-.937*d,3.426,0],[x-.367*d,1.736,0],[x*.28,-.41,0],[x-.534*d,-3.422,0]],.179,j%2?0x8d1436:0x520b28)
   }
   ring(curtain,d*.141,-.472,0,.353,.068,gold).rotation.x=P/2
  }
  // An open hat and ribbon let ears, then eyes and paws break the plane of the rim.
  loft(hat,[[0,.661,.661],[.834,.738,.738],[1.02,.781,.781],[1.051,1.058,1.058],[1.118,1.067,1.067],[1.134,.744,.744],[1.026,.692,.692],[.14,.604,.604],[.115,.001,.001]],0x281e30,null,48);
  loft(hat,[[.683,.736,.736],[.857,.762,.762],[.924,.772,.772]],accent,null,44);
  for(let y of [.678,.935])ring(hat,0,y,0,.675+.11*y,.017,gold).rotation.x=P/2;
  ring(hat,0,1.131,0,1.058,.023,gold).rotation.x=P/2;
  const rabbitOrder=[0,1,2],rabbitTimes=[],rabbitFaces=[],rabbitPaws=[];
  const rabbits=[],spot=at3(new T.PointLight(0xfebf8c,0,2.62),hat,0,1.32,.863);

  // Closed horizontal profiles. Each station encodes y, breadth, depth, and optional x,z offsets.
  const form=(p,rows,col,n=18,detail=2,paint=null,warp=null)=>{
   const points=[],values=[],coeff=new T.Color();
   for(let j=0;j<rows.length-1;j++)for(let i=0;i<detail;i++){
    const t=i/detail,arr=[];
    for(let k=0;k<5;k++){
     const b=rows[j][k]||0,c=rows[j+1][k]||0;
     const a=j?rows[j-1][k]||0:b,d=j+2<rows.length?rows[j+2][k]||0:c;
     arr.push(k===0?mix(b,c,t):b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))
    }
    arr[1]=Math.max(.0002,arr[1]);arr[2]=Math.max(.0002,arr[2]);points.push(arr)
   }
   points.push(rows.at(-1));
   const m=loft(p,points,col,(x,y,z,a,i)=>{
    const w=points[i];z-=w[3]||0;
    x+=w[3]||0;z+=w[4]||0;
    if(paint){coeff.setHex(col);paint(coeff,x,y,z,a);values.push(coeff.r,coeff.g,coeff.b)}
    return warp?warp(x,y,z,a):[x,y,z]
   },n,paint?'detail':'');
   if(paint){m.material=dull;m.geometry.setAttribute('color',new T.Float32BufferAttribute(values,3))}
   return m
  };
  const bump=(a,b)=>Math.exp(-a*a-b*b);

  for(let j=0;j<3;j++){
   const pet=group(hat),ears=[],paws=[],eyes=[],feet=[],face=group(pet),fur=[0xfff1dd,0xe9bc8a,0xcfb6a5][j];
   rabbits.push(pet);rabbitFaces.push(face);rabbitPaws.push(paws);
   if(!j)Object.assign(hooks,{animal:[pet],animalFocus:pet,bunnyEars:ears});
   const creamFur=new T.Color(0xfffdf9),pink=new T.Color(0xea939a),blush=new T.Color(0xeea592);
   const belly=group(pet),tail=group(pet,0,-.672,-.293);
   form(belly,[[-1.03,0,0],[-.975,.279,.236],[-.826,.375,.351],[-.563,.348,.306],[-.394,.309,.281],[-.193,.258,.266],[-.074,.155,.138],[0,0,0]],fur,32,3,(c,x,y,z,a)=>c.lerp(creamFur,smooth(.552,.773,C(a))).multiplyScalar(.93-.157*bump(y*4,0)));
   form(tail,[[-.134,0,0],[-.102,.112,.154],[-.012,.168,.177,0,-.046],[.085,.141,.141,0,-.086],[.163,.086,.098,0,-.072],[.208,0,0,0,-.045]],white,22,2,null,(x,y,z,a)=>[x,y+.009*S(8*a),z+.006*S(12*a)]);
   form(face,[[-.326,0,0,0,.093],[-.312,.152,.131,0,.092],[-.254,.297,.25,0,.072],[-.148,.416,.344,0,.021],[-.035,.438,.389,0,-.005],[.092,.408,.376,0,-.017],[.245,.365,.302,0,-.023],[.347,.259,.22,0,-.021],[.41,.126,.101],[.427,0,0]],fur,44,4,(c,x,y,z,a)=>{
    c.lerp(creamFur,smooth(.67,.87,C(a))*smooth(-.12,.039,-y));
    c.lerp(blush,.69*bump((Math.abs(x)-.293)/.078,(y+.088)/.049)*smooth(0,.17,z))
   });
   const nose=group(face,0,-.051,.445);
   form(nose,[[-.037,0,0],[-.021,.029,.021],[.009,.055,.033],[.028,.043,.024],[.034,0,0]],0xb05958,19);
   line(face,[[0,-.061,.454],[0,-.127,.45]],.007,0x7f4b42);
   for(let d of [-1,1]){
    const ear=group(face,.152*d,.265,-.059);ears.push(ear);
    form(ear,[[-.034,0,0],[.025,.071,.08],[.158,.101,.072],[.343,.142,.063],[.519,.137,.052],[.688,.089,.044],[.769,.046,.027],[.789,0,0]],fur,30,4,(c,x,y,z,a)=>c.lerp(pink,smooth(.517,.804,C(a))*smooth(.046,.163,y)*(1-smooth(.619,.738,y))),(x,y,z,a)=>[x,y,z-.067*C(a)**2*S(y*3.978)-.081*S(y*6.884)]);
    const eye=group(face,d*.237,.066,.298);eyes.push(eye);
    eye.rotation.y=d*.603;
    egg(eye,0,0,0,.083,.106,.049,0xb3896f);
    egg(eye,0,.006,.01,.076,.098,.047,0x522c2a);
    egg(eye,0,.017,.023,.065,.081,.043,0x20151b);
    egg(eye,-.022,.056,.061,.019,.019,.011,white,'glow');
    egg(eye,.027,.008,.063,.009,.009,.008,white);
    line(eye,[[-.067,.028,.027],[0,.106,.019],[.076,.034,.018]],.009,0x542c25);
    const cheek=group(face,d*.099,-.108,.354);cheek.rotation.y=.161*d;
    form(cheek,[[-.09,0,0],[-.076,.076,.067],[-.014,.123,.088],[.045,.118,.078],[.082,.075,.031],[.09,0,0]],white,18);
    for(let k=-1;k<=1;k++){
     line(cheek,[[d*.017,.019*k,.084],[d*.218,.049*k,.117],[d*.459,.118*k-.037,.109]],.0034,0x8f6f62);
     egg(cheek,.058*d,k*.021,.079,.006,.006,.006,0xc0a390)
    }
    line(face,[[0,-.125,.452],[d*.049,-.161,.436],[d*.105,-.157,.42]],.007,0x93514c);
    const paw=group(pet,d*.251,-.316,.153),handPaw=group(paw,0,-.157,.149);
    const fore=j?null:group(pet);
    paws.push({paw,handPaw,fore});
    if(!j){
     pet.add(handPaw);
     // Two fixed lengths from shoulder to wrist, with fur covering each joint.
     for(const bone of [paw,fore])form(bone,[[-.035,0,0],[.004,.093,.094],[.098,.116,.112],[.207,.087,.09],[.243,.074,.077],[.276,0,0]],fur,19);
    }else form(paw,[[-.199,0,0,0,.133],[-.141,.101,.093,0,.131],[-.027,.103,.122,0,.026],[.042,.078,.079],[.064,0,0]],fur,17);
    form(handPaw,[[-.126,0,0,0,.051],[-.079,.102,.104,0,.043],[.014,.118,.106,0,.025],[.076,.068,.077],[.093,0,0]],fur,17);
    const hip=group(pet,.287*d,-.723,-.041),foot=group(hip,.018*d,-.229,.159);
    feet.push({hip,foot});
    form(hip,[[-.272,0,0],[-.213,.139,.167],[0,.189,.229],[.176,.127,.141],[.204,0,0]],fur,17);
    form(foot,[[-.105,0,0,0,.12],[-.098,.104,.207,0,.111],[-.047,.149,.262,0,.127],[.05,.134,.205,0,.079],[.109,.072,.083],[.118,0,0]],fur,17);
    for(let k=-1;k<=1;k++){
     egg(handPaw,.058*k,-.073,.102-.011*k*k,.044,.055,.057,white);
     egg(foot,.075*k,-.038,.334-.027*k*k,.058,.061,.08,white);
     egg(foot,.075*k,-.09,.306-.019*k*k,.03,.009,.044,0xe6c9bd)
    }
   }
   const sz=j?.521:.985,d=j===1?-1:j===2?1:0;
   moves.push(t=>{
    const a=rabbitTimes[j]=1.048+.637*rabbitOrder.indexOf(j);
    const u=t-a,rise=smooth(.02,.412,u),drop=smooth(.412,.684,u),jump=pulse(.187,.684,u);
    const lag=u>.404?Math.exp(-5.213*(u-.404))*S(12.117*(u-.404)):0;
    const sq=pulse(.621,.778,u),perch=smooth(.209,.432,u);
    const breath=.013*S(3.91*t+j),settle=smooth(.492,.694,u);
    pet.visible=u>-.068;
    const grow=j?smooth(.255,.571,u):smooth(.053,.376,u);
    pet.scale.set(sz*(.563+.437*grow+.06*sq),sz*(.415+.585*grow-.069*sq),sz*(.584+.416*grow));
    // The two kits enter behind the adult. Their heels clear the inside rim
    // before they separate and place their hind feet on top of the brim.
    const y=.699+rise*(j?1.235:1.201)+jump*.126;
    pet.position.set(d*(.327+.45*perch),mix(y,j?1.132+1.054*pet.scale.y:1.699+breath-.046*sq,settle),j?-.374+.639*smooth(.459,.66,u):.006+.032*rise);
    pet.rotation.y=j?-.244*d*perch:0;
    face.rotation.y=.172*S(t*3.91+j)*rise+(j===1?-.135*pulse(-.035,.332,u):0);
    face.rotation.z=-.163*d*drop+.053*S(5*t+j)+.121*lag;
    face.rotation.x=.097*C(4.498*t+j)+.157*lag;

    ears.forEach((o,b)=>{
     const sign=b?1:-1;
     o.rotation.z=-sign*(.075+.248*rise+.171*lag+.128*S(t*9+j+b)*drop);
     o.rotation.y=.159*sign+.106*S(6*t+b);
     o.rotation.x=-.354*jump+.319*lag+.102*S(5*t+b)-.374*pulse(1.37+b*.109,1.737+b*.109,u);
     const {paw,handPaw}=paws[b],{hip,foot}=feet[b];
     if(j){
      paw.rotation.z=sign*(.766*jump-.4*sq+.142*drop*C(9*t+j+b));
      paw.rotation.x=-.146-.481*jump+.102*S(6*t+j+b)
     }
     handPaw.rotation.x=.26*lag+.105*S(9*t+b);
     if(!j){
      const {fore}=paws[b],plant=smooth(.429,.654,u);
      const wristY=mix(-.466+.145*jump,(1.13-pet.position.y)/pet.scale.y+.128,plant);
      const wristZ=mix(.345+.136*jump,(.731-pet.position.z)/pet.scale.z,smooth(.335,.503,u));
      paw.position.set(sign*.265,-.31,.245);
      handPaw.position.set(paw.position.x,wristY,wristZ);
      handPaw.rotation.x*=1-plant;
      const y=wristY-paw.position.y,z=wristZ-paw.position.z,r=Math.hypot(y,z),s=Math.sqrt(Math.max(0,.24**2-r*r*.25))/r;
      const elbowY=.5*y-s*z,elbowZ=.5*z+s*y;
      paw.rotation.set(Math.atan2(elbowZ,elbowY),0,0);
      fore.position.set(paw.position.x,paw.position.y+elbowY,paw.position.z+elbowZ);
      fore.rotation.x=Math.atan2(z-elbowZ,y-elbowY)
     }
     hip.rotation.z=sign*(j?(.15+.381*jump-.14*sq)*(1-settle):-.255+.095*jump);
     foot.rotation.x=j?(.18-.618*jump+.331*lag+.115*S(4*t+b))*(1-settle):.258*rise+.059*lag;
     eyes[b].scale.y=1-.979*Math.max(pulse(.838,1.006,u),pulse(2.182,2.355,u))
    });
    nose.position.y=-.051+.009*S(22*t+j);tail.rotation.x=.148*S(t*11+j)+.294*lag;
    belly.scale.z=1+.032*S(t*5.4+j);
   })
  }
  Object.assign(hooks,{hat,rabbits,rabbitOrder,rabbitTimes,rabbitFaces,rabbitPaws});
  const sparks=[];
  for(let j=0;j<17;j++){
   const g=group(hat),r=rand()*.024+.017;
   for(let i=0;i<2;i++)egg(g,0,0,0,r*.392,r*1.82,r*.381,i?0xffde78:0xffefbf,'glow').rotation.z=i*P*.5;
   sparks.push({g,x:rand()*4.757-2.377,y:2.667+2.879*rand(),z:rand()*2.423-1.271,lag:rand()*.104})
  }
  moves.push(t=>{
   let current=rabbitOrder[0];
   for(const j of rabbitOrder)if(t>=rabbitTimes[j]+.082)current=j;
   hooks.rabbitFocus=rabbitFaces[current];hooks.rabbitIndex=current;
   const hit=t-1.118,wave=hit>0?Math.exp(-4.608*hit)*S(hit*16):0;
   hat.rotation.z=.029*S(25*t)*smooth(.65,1,t)*(1-smooth(1.175,1.466,t))+.041*wave;
   spot.intensity=.362*pulse(.921,1.791,t)+.211*pulse(1.743,2.271,t)+.212*pulse(2.415,2.997,t);
   for(const {g,x,y,z,lag} of sparks){
    const u=hit-lag;
    g.visible=u>0&&u<1.111;g.position.set(x*u,1.123+y*u-4.905*u*u,z*u);
    g.scale.setScalar(1.622*pulse(0,1.111,u));g.rotation.z=7.518*u+x
   }
  })
 }else if(id===5){
  countertop(0xc5884e);frameBar(set,0,0,-4,17,9,0x8e5439);
  for(let i=-8;i<=8;i++)frameBar(set,i*.809,0,-3.662,.724,7.6,i%2?0xa0633c:0x995631);
  for(let i=-2;i<=2;i++){
   let x=i*2.251;box(set,x,1.855,-2.929,2.192,2.346,.078,0x143542);
   ring(set,x,1.272,-2.828,.31,.036,white);
   for(let k=-1;k<2;k++)egg(set,x+k*.13,1.279,-2.798,.042,.182,.034,white).rotation.z=-.34;
  }
  lamp(set,-3.918,2.325,-1.647,red);lamp(set,3.219,2.117,-1.962,red);
  const platter=group(stage,.399,-1.179,1.199);
  cyl(platter,0,0,0,1.206,.937,.128,0x31475c,42);
  ring(platter,0,.071,0,1.144,.028,gold).rotation.x=P/2;
  cyl(set,3.375,-.719,.228,.368,.268,1.009,0x7c9c89);cyl(set,3.375,-.201,.228,.318,.32,.028,0x404623);
  const fish=group(stage),salmon=group(fish),legs=[];
  egg(fish,0,-.071,0,.637,.231,.322,white);
  for(let j=0;j<53;j++){let x=rand()*1.21-.605;egg(fish,x,-.178+rand()*.236,.285*Math.sqrt(1-x*x/.398),.087,.042,.061,j%2?white:0xe2d8cd).rotation.z=rand()*.933}
  // Match the texture under the topping and on the back of the rice.
  for(let k=0;k<82;k++){
   const a=k*2.399963,y=(k+.5)/41-1,w=Math.sqrt(1-y*y);
   if(C(a)>.6&&y>-.52)continue;
   const grain=egg(fish,.614*S(a)*w,-.073+.204*y,.31*C(a)*w,.077,.039,.045,k%3?white:0xf1e4d7);
   grain.rotation.set(.31*S(k),a,.57*C(7*k))
  }
  egg(salmon,0,.153,0,.814,.194,.437,0xe36538,'wet');
  for(let j=0;j<6;j++){
   let x=-.54+.186*j;line(salmon,[[x-.061,.182,.407*Math.sqrt(1-x*x/.677)],[x,.262,.315*Math.sqrt(1-x*x/.677)],[x+.056,.33-.11*x*x,.116]],.023,0xffbc88)
  }

  const sticks=[],up=v(0,1,0),pivot=v(),target=v(),run=group(stage),start=.365;
  const cast=shadow(stage,start,-1.101,1.256,.55,.246);
  // Cache the vertex actually touching the plate before lift-off. The
  // individual underside grains protrude slightly beyond the rice core.
  let riceBottom=0;
  for(const d of [-1,1]){
   const g=group(stage);sticks.push(g);
   cyl(g,0,.49,0,.017,.038,2.16,0x3d1918,10);
   cyl(g,0,1.387,0,.018,.022,.385,0xeec28d,10);
   for(const y of [-.533,-.486,-.261])cyl(g,0,y,0,.039,.039,.019,gold,10);
   const leg=group(run,d*.17,0,.104*d),thigh=group(leg),shin=group(leg),shoe=group(leg);
   for(const limb of [thigh,shin])cyl(limb,0,.5,0,.036,.038,1,0x251830,9);
   egg(shin,0,0,0,.044,.044,.044,black);
   egg(shoe,.038,0,0,.132,.071,.088,0xce3035);
   egg(shoe,.045,-.052,0,.142,.023,.088,0xffede1);
   line(shoe,[[-.032,.054,.055],[.011,.071,.028],[.027,.054,.057]],.009,white);
   legs.push({leg,thigh,shin,shoe,d})
  }
  const cup=group(set,3.375,-.177,.228),sauce=group(set,2.295,-1.195,.426);
  for(const y of [-.804,-.751,-.137,-.098])ring(cup,0,y,0,.364+.104*y,.015,0xe2d8b5).rotation.x=P*.5;
  shadow(set,3.375,-1.21,.228,.403,.357);
  cyl(sauce,0,.089,0,.574,.356,.18,0x3b5561);
  cyl(sauce,0,.183,0,.501,.479,.018,0x3c1916,32,'wet');
  ring(sauce,0,.186,0,.543,.022,white).rotation.x=P*.5;
  for(let k=0;k<5;k++)egg(platter,-.853+.039*k,.174,k*.075-.414,.17,.055,.096,k%2?0xf99580:0xffc1ac).rotation.z=k*.24;
  for(let k=0;k<7;k++)egg(platter,.71+.053*k,.151,-.514+.042*k,.054,.082,.123,0x9dbe50).rotation.z=.92;
  for(let i=-2;i<=2;i++){
   const x=i*2.251;
   box(set,x,-.343,-2.361,2.228,.112,.938,0x512e24);
   for(let k=0;k<4;k++){
    const p=group(set,x-.767+.446*k,-.303,-2.395),glaze=[0xf0dfc2,0x724431,0x446e6d,0xe6c497][k];
    loft(p,[[0,.146,.146],[.193,.166,.166],[.286,.117,.117],[.349,.063,.063],[.465,.067,.067]],glaze,null,12);
    cyl(p,0,.481,0,.088,.086,.042,shade(glaze,.55),12);
    cyl(p,0,.155,0,.172,.166,.072,0xe3b37d,14)
   }
  }
  const curls=[];
  for(let i=0;i<3;i++){
   const g=group(cup);curls.push(g);
   line(g,[[0,0,0],[.057,.165,0],[-.046,.39,0],[.058,.594,0]],.012,0xfff6df,'mist')
  }
  const deck=x=>x<1.605?-1.115:-1.221;
  Object.assign(hooks,{sticks,fish,legs,deck,run,platter,salmon});
  moves.push(t=>{
   const reach=smooth(.164,.984,t),pinch=smooth(.827,1.203,t),flinch=smooth(1.149,1.562,t),relax=smooth(2.219,3.874,t);
   const rise=smooth(.974,1.417,t),h=Math.max(0,t-1.43),travel=2.562*h*h/(h+.417),x=start+travel;
   const bounce=pulse(.646,1.019,t),air=pulse(1.095,1.395,travel),step=.56,rhythm=travel/step;
   const length=.259,hip=-.198,land=pulse(1.395,1.657,travel);
   // Cross the plate rim with both soles off the ground. The staggered
   // stance targets remain fixed in world space for the full support phase.
   if(!riceBottom)for(const part of fish.children){
    if(!part.isMesh)continue;
    const a=part.geometry.attributes.position;
    for(let k=0;k<a.count;k++)riceBottom=Math.max(riceBottom,-a.getY(k))
   }
   const squash=1-.104*bounce+.078*pulse(.994,1.421,t)-.087*land;
   let torso=deck(x)+mix(riceBottom*squash,.664,rise)+.060*rise*(1-C(2*H*rhythm))+.133*air-.043*land;
   torso+=.106*((x>=1.605?1:0)-smooth(1.136,1.403,travel));
   run.visible=fish.visible=cast.visible=x<5.512;
   for(const legData of legs){
    const {leg,d,shoe}=legData;
    leg.visible=rise>.008;
    const cycle=rhythm+(d===1?0:.5),phase=cycle-Math.floor(cycle);
    const swing=lim((phase-.5)*2),sweep=smooth(0,1,swing);
    const dx=step*(.25-phase+sweep)*rise;
    const from=x+leg.position.x+step*(.25-phase),to=from+step;
    // The forward swing clears the gold bead before dropping to the wood.
    const y=mix(deck(from),deck(to),smooth(.7,.976,swing))+.075+.186*S(P*swing)**2+.144*air;
    shoe.position.set(dx,y,0);
    legData.planted=phase<=.5&&air===0&&rise===1;
    torso=Math.min(torso,y-hip+Math.sqrt((length*2-.003)**2-dx*dx))
   }
   run.position.set(x,torso,1.256);fish.position.copy(run.position);
   fish.rotation.z=-.121*rise+.068*rise*S(H*rhythm)+.078*air;
   fish.scale.set(1+.041*bounce+.052*land,squash,1);
   salmon.position.x=.035*rise*S(H*rhythm-.29)+.069*land-.048*air;
   salmon.position.y=.027*air-.024*land;
   cast.position.set(x,deck(x)+.013,1.256);cast.scale.x=.623-.24*rise-.111*air;
   for(const {leg,thigh,shin,shoe,d} of legs){
    shoe.position.y-=torso;
    const {x:dx,y:dy}=shoe.position;
    const distance=Math.hypot(dx,dy-hip)||1,bend=Math.sqrt(Math.max(0,length**2-.25*distance**2));
    const kx=.5*dx-(dy-hip)*bend/distance,ky=.5*(hip+dy)+dx*bend/distance;
    thigh.position.y=hip;thigh.rotation.z=Math.atan2(-kx,ky-hip);thigh.scale.y=length;
    shin.position.set(kx,ky,0);shin.rotation.z=Math.atan2(kx-dx,dy-ky);shin.scale.y=length
   }
   arm.rotation.z=-.633-.211*reach+.326*flinch-.056*relax;
   arm.position.y=-1.118-.232*reach+.228*flinch-.293*relax;
   arm.rotation.x=.453+.044*reach+.172*flinch;
   const pitch=.177-.486*reach+.699*flinch-.367*relax;
   hand.rotation.set(-.08,-.132,pitch-arm.rotation.z,'ZXY');
   hand.updateWorldMatrix(true,false);
   hooks.aperture=.129-.171*pinch+.082*flinch;
   for(let i=0;i<2;i++){
    const g=sticks[i];
    pivot.set(.06,i?.26:.147,.169).applyMatrix4(hand.matrixWorld);
    const a=i?hooks.aperture:0;
    target.set(C(a),S(a),0).transformDirection(hand.matrixWorld);
    g.position.copy(pivot);g.quaternion.setFromUnitVectors(up,target)
   }
   const follow=smooth(1.428,3.46,t);
   neck.rotation.y+=.157*follow;neck.rotation.x+=.051*reach-.14*flinch+.088*relax;
   for(let e of eyes){e.look.position.x+=.027*follow;e.look.position.y+=.022*rise-.01*bounce}
   curls.forEach((g,i)=>{const n=(i/3+t*.521)%1;g.position.set(.1*i-.11,.023+n*.375,0);g.scale.setScalar(.008+.634*pulse(0,1,n));g.rotation.z=.242*S(4*t+i)})
  })
 }else if(id===6){
  const boards=group(stage,0,-1.467,-3.343);boards.rotation.x=.352;box(boards,0,-.065,1.88,18,.125,8.14,0x30242c);
  frameBar(set,0,.214,-4,20,10,0x363143);
  for(let j=-9;j<=9;j++)frameBar(set,j*.814,0,-3.882,.047,9,0x251d26);
  for(let i=-5;i<6;i++)box(boards,i*1.21,.009,1.88,.041,.015,8.14,black);
  frameBar(set,-1.47,.511,-3.706,3.21,4.099,0x15132b);
  for(let d of [-1,1])frameBar(set,-1.47+1.734*d,.515,-3.457,.232,4.357,0x68423c);
  frameBar(set,-1.47,2.683,-3.449,3.736,.183,0x68423c);
  const door=group(set,-3.078,.476,-3.412);
  frameBar(door,1.583,0,0,3.194,4.041,0x6d4837);
  for(let x of [.839,2.337])for(let y of [-.951,1.001]){frameBar(door,x,y,.123,1.234,1.681,0x493025);frameBar(door,x,y,.195,1.092,1.539,0x613929)}
  egg(door,2.83,-.247,.282,.137,.137,.131,gold,'metal');
  for(let d of [1,-1])box(set,d*3.488,2.664,-2.34,6.81,.267,.233,0x30212a).rotation.z=-d*.531;
  const spectre=group(stage),lamp=at3(new T.PointLight(0x76efff,3.1,4.5),spectre,0,0,.863);
  for(let i=0;i<28;i++){
   const x=rand()*2.92+.151;
   line(door,[[x,-1.965,.103],[x-.022,-.651,.112],[x+.017,.89,.105],[x,1.928,.099]],.007,0x553126)
  }
  for(let d of [-1,1]){
   cyl(door,.054,d*1.261,.134,.064,.064,.384,0xa47244,10);
   box(door,.176,d*1.261,.116,.279,.183,.029,0x895229)
  }
  const latch=group(door,2.856,-.238,.338);
  line(latch,[[0,0,0],[0,0,.119],[-.321,0,.133]],.041,gold);
  for(let k=0;k<4;k++){
   const x=k%2?4.881:-4.628,y=k<2?-.91:.14;
   box(set,x,y,-2.969,1.674,1.021,1.135,0x483337);
   for(let d of [-1,1])box(set,x+d*.647,y,-2.386,.105,1.016,.064,0x6a4841);
   box(set,x,y,-2.343,1.957,.108,.062,0x653f36).rotation.z=.47
  }
  for(let i=0;i<13;i++){
   const x=1.21*(i-6)+.057;
   for(let k=0;k<5;k++){
    const off=rand()*.994;
    line(boards,[[x+off,.003,-1],[x+off+.041,.005,.548],[x+off-.018,.007,1.803],[x+off+.032,.006,4.16]],.008,0x49313c)
   }
   for(let y=0;y<3;y++){
    box(boards,x+.534,.006,y*1.771+(i%2)*.851,1.148,.013,.036,black);
    egg(boards,x+.069,.013,y*1.771+(i%2)*.851+.074,.017,.011,.023,0x66524b)
   }
  }
  for(let d of [-1,1]){
   const origin=group(set,d*3.983,2.472,-1.765);origin.scale.x=-d;
   for(let i=0;i<7;i++){
    const u=i/6*P*.5;
    line(origin,[[0,0,0],[1.316*S(u),-1.348*C(u),0]],.005,0x675f6d)
   }
   for(let j=1;j<6;j++){
    const q=[];
    for(let i=0;i<=12;i++){let u=i/12*P*.5,r=.223*j*(i%2?.922:1);q.push([r*S(u),-r*C(u),0])}
    line(origin,q,.004,0x746475)
   }
  }
  const trunk=group(stage,-3.513,-2.069,1.016);trunk.rotation.y=.306;
  box(trunk,0,.134,0,1.838,.756,.896,0x5b3d37);box(trunk,0,.369,.453,1.877,.056,.031,0x231c20);
  for(let x of [-.657,.657]){
   box(trunk,x,.142,.456,.134,.749,.046,0x8c693d);box(trunk,x,.512,0,.136,.035,.973,0x805331);
   for(let k=0;k<4;k++)egg(trunk,x,k*.171-.064,.497,.03,.033,.016,gold)
  }
  box(trunk,0,.322,.471,.183,.169,.041,gold);egg(trunk,0,.335,.504,.03,.051,.011,black);
  const contact=shadow(boards,0,.026,3.088,.823,.43);
  moves.push(t=>{
   contact.position.x=-1.291+.16*S(2.124*t);
   contact.position.z=.163+3.83*smooth(1.257,2.075,t)-1.191*smooth(2.435,3.354,t);
   contact.scale.x=.281+.672*smooth(1.152,2.122,t)
  })
  const lantern=group(stage,-3.946,3.05,-1.403);
  line(lantern,[[0,0,0],[0,-1.333,0]],.018,black);
  cyl(lantern,0,-1.26,0,.152,.334,.289,0x774739);
  egg(lantern,0,-1.497,0,.156,.227,.148,0xffbf60,'glow');
  const fire=at3(new T.PointLight(0xff9b46,1.68,4.8),lantern,0,-1.577,.15);
  const torch=group(hand,-.021,.216,-.054);
  const bore=v(-.455,-.063,-.888).normalize(),neutral=new T.Quaternion().setFromEuler(new T.Euler(.126,.096,-.062));
  const wristPoint=v(),restRay=v(),toArm=new T.Quaternion();
  torch.quaternion.setFromUnitVectors(v(0,1,0),bore);
  cyl(torch,0,.019,0,.086,.087,.645,0x182232);
  cyl(torch,0,.297,0,.181,.092,.207,0x9b6a33);
  cyl(torch,0,.411,0,.167,.167,.031,0xfff6c7,22,'glow');
  const target=group(stage,-1.17,.051,-3.23);
  const beam=at3(new T.SpotLight(0xffedce,30,8,.273,.71,1.47),torch,0,.436,0);beam.target=target;
  const cone=mesh(stage,geom(new T.CylinderGeometry(.072,1,1,24,1,true)),0xffedc5,0,0,0,'mist');
  cone.material.opacity=.034;
  const from=v(),diff=v(),down=v(0,-1,0),up=v(0,1,0),aim=v(),rotor=new T.Quaternion();
  for(let i=0;i<6;i++)cyl(torch,0,.108-i*.061,0,.093,.093,.019,0x384350,12);
  cyl(torch,0,.383,0,.19,.19,.022,0x19283b);
  const switchSeat=group(torch,0,.185,0);switchSeat.rotation.y=.654;
  egg(switchSeat,0,0,.085,.039,.027,.008,0x3a4652);
  egg(switchSeat,0,0,.092,.027,.018,.006,0xf2b535);
  const hem=loft(spectre,[[-.971,.662,.509],[-.891,.666,.498],[-.772,.612,.473]],0x78b3c7,null,44,'lining');
  const hp=hem.geometry.attributes.position,h0=hp.array.slice();
  hem.material.side=T.DoubleSide;hem.frustumCulled=false;
  const veil=loft(spectre,[[-.922,.729,.571],[-.824,.728,.566],[-.648,.686,.536],[-.507,.665,.504],[-.309,.609,.482],[-.149,.646,.501],[.097,.637,.496],[.273,.609,.482],[.443,.58,.462],[.63,.517,.421],[.784,.397,.329],[.879,.241,.18],[.936,.001,.001]],0xbce3e8,null,44,'cloth');
  veil.material.side=T.DoubleSide;veil.material.roughness=.621;veil.frustumCulled=false;
  const vp=veil.geometry.attributes.position,baseline=vp.array.slice(),wisps=[],slits=[],cheeks=[];
  // Interpolate a point on the *rendered triangle*, not the undeformed oval.
  // a is longitude and y is the signed height before the cloth is displaced.
  const va=v(),vb=v(),vc=v();
  function onSheet(out,a,y){
   const col=(a/H+1)*44,k=Math.floor(col),u=col-k;
   let row=0;
   while(row<11&&baseline[(row+1)*132+1]<y)row++;
   const left=row*44+k%44,right=row*44+(k+1)%44;
   const h=baseline[row*132+1],w=lim((y-h)/(baseline[(row+1)*132+1]-h));
   if(u+w<1){
    va.fromBufferAttribute(vp,left);vb.fromBufferAttribute(vp,right);vc.fromBufferAttribute(vp,left+44);
    return out.copy(va).multiplyScalar(1-u-w).addScaledVector(vb,u).addScaledVector(vc,w)
   }
   va.fromBufferAttribute(vp,right+44);vb.fromBufferAttribute(vp,left+44);vc.fromBufferAttribute(vp,right);
   return out.copy(va).multiplyScalar(u+w-1).addScaledVector(vb,1-u).addScaledVector(vc,1-w)
  }
  const patchPoint=v();
  function facePatch(color,height,mode='embroidery'){
   const meshObj=mesh(spectre,geom(new T.SphereGeometry(1,24,14)),color,0,0,0,mode);
   const attr=meshObj.geometry.attributes.position,points=attr.array.slice();
   meshObj.frustumCulled=false;
   function shape(a,y,w,h,r=0,depth=-.003){
    const ca=C(r),sa=S(r);
    for(let i=0;i<attr.count;i++){
     const x=points[3*i]*w,k=points[3*i+1]*h;
     onSheet(patchPoint,a+ca*x-sa*k/.633,y+ca*k+.633*sa*x);
     attr.setXYZ(i,patchPoint.x,patchPoint.y,patchPoint.z+depth+points[3*i+2]*height)
    }
    attr.needsUpdate=true;meshObj.geometry.computeVertexNormals()
   }
   return {shape,meshObj}
  }
  for(let d of [-1,1]){
   slits.push({eye:facePatch(0x172032,.042),gleam:facePatch(0xc5ffff,.009,'shine')});
   cheeks.push(facePatch(0xd996a3,.016));
   const p=group(spectre,d*.543,.069,0);wisps.push(p);
   egg(p,d*.245,0,0,.427,.157,.198,0xa6d6e0)
  }
  const lips=facePatch(0x342236,.032),silly=group(spectre);
  const tongue=loft(silly,[[-.331,0,0,.148],[-.315,.074,.046,.149],[-.269,.119,.062,.138],[-.183,.131,.068,.116],[-.094,.137,.058,.076],[-.038,.124,.045,.046],[.012,.088,.032,.016],[.022,0,0,.012]],0xe76875,null,24,'tongue');
  const tonguePos=tongue.geometry.attributes.position,restTongue=tonguePos.array.slice();
  const groove=group(silly);
  line(groove,[[0,-.037,.093],[0,-.103,.142],[0,-.179,.184]],.006,0x9a404f);
  const dust=[];
  for(let j=0;j<3;j++){
   let g=group(set);dust.push(g);
   for(let i=0;i<23;i++){let r=rand()*.011+.004;egg(g,-4.322+rand()*6.37,rand()*3.757-1.33,rand()*2.733-2.681,r,r,r,j===1?0xefce93:0xa9bcce)}
  }
  Object.assign(hooks,{door,veil,spectre,lantern,beam,silly,torch,target,lips:lips.meshObj,tongue,slits,cheeks});
  moves.push(t=>{
   const q=smooth(1.257,2.075,t),l=smooth(2.434,3.351,t),u=t-1.309,jolt=u>0?S(9.321*u)*Math.exp(-2.157*u):0;
   latch.rotation.z=.572*pulse(.187,.629,t);
   door.rotation.y=-1.451*smooth(.394,1.309,t)-.295*jolt+.211*smooth(2.369,4.39,t);
   lantern.rotation.z=.033*S(2.925*t)+(u>0?.386*S(3.921*u)*Math.exp(-.532*u):0);
   fire.intensity=1.529+.066*S(22*t)-1.298*pulse(1.621,2.652,t);
   const appear=smooth(1.028,1.298,t),lean=pulse(1.308,1.97,t),brake=pulse(1.966,2.282,t),breath=pulse(2.362,2.62,t);

   spectre.visible=t>1.028;
   spectre.position.set(-1.166-.141*q+.157*S(t*2.124)-.232*lean,-.144+.432*q+.093*S(t*4.44)+.177*lean-.092*brake,-3.257+5.786*q+.245*brake-1.55*l);
   spectre.rotation.set(.195*jolt-.119*brake+.086*lean,.186*S(t*2.68)+.118*l,.109*S(t*5.143)+.234*l+.149*jolt);
   const scale=appear*(.47+.769*q-.136*l+.031*a0.attack);
   spectre.scale.set(scale*(1+.124*brake-.071*lean),scale*(1-.118*brake+.094*lean+.064*breath),scale);
   lamp.intensity=appear*(.112+q*1.484);
   for(let i=0;i<hp.count;i++){
    const a=i%44*H/44;
    hp.setXYZ(i,h0[3*i]*(1+.076*C(7*a-1.16))+.057*S(4.811*t+2.79)+.124*lean,h0[3*i+1]+.125*C(6*a+t*4.895+1.26)+.06*S(4*t+2*a)+.114*brake,h0[3*i+2]-.348*lean+.171*brake+.084*S(6*t-2.75))
   }
   hp.needsUpdate=true;hem.geometry.computeVertexNormals();
   silly.visible=t>2.402;
   const tease=smooth(2.392,2.628,t);
   const mouthY=-.154+.019*tease;
   silly.scale.y=.005+tease*(1+.087*S(t*12.53));silly.rotation.z=.036+.106*S(t*5.161);
   for(let j=0;j<2;j++){
    const stagger=t-j*.132;
    wisps[j].rotation.z=(j?1:-1)*(-.852+1.315*q+.329*S(7.681*stagger)+.228*a0.attack+.265*brake);
    wisps[j].rotation.y=(j?1:-1)*(.221+.617*lean-.611*brake-.342*tease);
    wisps[j].scale.x=.811+.223*q+.131*brake;
   }
   for(let i=0;i<vp.count;i++){
    const x=baseline[i*3],y=baseline[i*3+1],z=baseline[i*3+2],a=i%44*H/44;
    const mask=smooth(.43,.71,C(a))*smooth(-.632,-.306,y)*(1-smooth(.406,.713,y));
    const h=lim(-y+.245)*(1-.83*mask);
    const r=1+h*(.078*C(7*a+1.52*y+.316*S(t*6))+.045*S(4*a+t*4.689)+.082*brake-.061*lean);
    vp.setXYZ(i,x*r+h*.073*S(4.811*t-3*y)+.136*h*lean,y+.139*h*h*C(6*a+t*4.895-1.51*y)+.064*h*S(4*t+2*a)+.101*h*h*brake,z*r-.355*h*lean+.159*h*brake+h*.103*S(6*t+y*3))
   }
   vp.needsUpdate=true;veil.geometry.computeVertexNormals();
   lips.shape(0,mouthY,.232+.125*tease,.161-.064*tease);
   for(let j=0;j<2;j++){
    const d=j?1:-1,tilt=d*(-.197*lean+.235*tease);
    const open=1-.98*pulse(2.289,2.443,t)-(j?.866:0)*pulse(3.145,3.532,t);
    slits[j].eye.shape(d*.354,.226,.151,.153*open,tilt);
    slits[j].gleam.shape(d*.381-.062*open*S(tilt),.226+.042*open,.031,.028*open,tilt,.038);
    cheeks[j].shape(d*.553,-.019,.155,.042)
   }
   onSheet(silly.position,0,mouthY-.028);silly.position.z+=.013;
   // The base follows the mouth. Only the free tip curls, with a slight delay.
   const curl=.096*S(9.21*t)*tease;
   for(let i=0;i<tonguePos.count;i++){
    const k=i*3,y=restTongue[k+1],f=smooth(.132,.331,-y);
    tonguePos.setXYZ(i,restTongue[k]+.027*f*S(7.33*t),y+curl*f*.276,restTongue[k+2]+curl*f)
   }
   tonguePos.needsUpdate=true;tongue.geometry.computeVertexNormals();
   dust.forEach((p,i)=>p.position.set(.22*S(t+i)+.432*q,.136*C(t*1.678+i)+.361*q,.396*S(t*.671-i)+.31*q));
   target.position.set(-2.442+1.66*smooth(0,1.58,t)+.26*S(5.27*t),-.54+.935*smooth(.201,1.613,t)+.335*S(2.853*t)+.332*a0.attack,-3.175+3.961*q-1.158*l);
   // After the search, the spot follows the near side of the actual cloth.
   const found=smooth(1.14,1.595,t);
   target.position.lerp(worldMark(spectre,diff,.255,.107,.187),found);
   beam.intensity=mix(30,4.15,found*smooth(1.26,1.99,t))+.48*a0.attack;
   // Solve the off-centre handle as a rigid extension of the palm.
   // Find a point on the local beam with the same distance to the wrist
   // as the target. Align that ray first, then solve the arm from the wrist.
   hand.getWorldPosition(wristPoint);
   aim.subVectors(target.position,wristPoint);
   const dot=torch.position.dot(bore);
   const along=-dot+Math.sqrt(Math.max(0,dot*dot+aim.lengthSq()-torch.position.lengthSq()));
   restRay.copy(torch.position).addScaledVector(bore,along).applyQuaternion(neutral).normalize();
   rotor.setFromUnitVectors(restRay,aim.normalize()).multiply(neutral);
   hand.quaternion.copy(arm.getWorldQuaternion(toArm)).invert().multiply(rotor);
   beam.getWorldPosition(from);diff.copy(target.position).sub(from);
   cone.position.copy(from).addScaledVector(diff,.5);
   const length=diff.length(),w=length*.172;cone.scale.set(w,length,w);
   cone.quaternion.setFromUnitVectors(down,diff.normalize())
  })
 }else if(id===7){
  box(set,0,-2.47,-3.51,19,2,10.42,0x514d29);box(set,0,-2.832,3.61,19,1.27,4.51,0x3b4624).rotation.x=.313;for(let i=0;i<14;i++){
   const root=group(set,rand()*16-8,-.282,-2.558-rand()*5.2);root.rotation.z=rand()*.52-.27;
   cyl(root,0,.953,0,.144,.326,7,0x4a422f,10);
   for(let j=0;j<5;j++){let x=rand()*2-1;egg(root,x,.273+rand()*2.956,.399,.812,.226,.569,j%2?0x375838:0x568848).rotation.z=x*.792}
  }
  for(let i=0;i<21;i++){const x=rand()*11-5;egg(set,x,-1.25,-.219+rand()*.324,.324,.817,.285,i%2?0x4f862e:0x366839).rotation.z=x%1*1.45}
  const nest=group(stage,1.26,-1.094,.669);
  for(let i=0;i<24;i++){
   let a=i*H/24;const log=egg(nest,1.113*C(a),rand()*.166-.075,.654*S(a),.097,.123,.524,i%2?0x86582f:0x614028);log.rotation.y=-a;log.rotation.z=rand()*.413;
  }
  const shellX=.889,shellZ=.827,shellTop=1.167,shellBottom=.891;
  function shell(up){
   let o=group(nest,0,.707,0),m=up?1:-1,seq=[];
   for(let j=0;j<14;j++){const a=j*P/26;seq.push([m*(up?shellTop:shellBottom)*S(a),shellX*C(a),shellZ*C(a)])}
   if(!up)seq.reverse();
   const g=loft(o,seq,0xe9d6a1,(x,y,z,a)=>[x,y+(Math.abs(y)<.002?.071*C(12*a):0),z],48,'shell');g.material.side=T.DoubleSide;
   for(let i=0;i<22;i++){let a=rand()*P-.5*P,h=rand()*1.207+.201;
    const mark=egg(o,(shellX+.003)*C(h)*S(a),m*(up?shellTop:shellBottom)*S(h),(shellZ+.003)*C(h)*C(a),.042+rand()*.052,.056,.014,0xaf8150);
    mark.rotation.order='YXZ';mark.rotation.set(-h*m,a,0)
   }
   return o
  }

  const base=shell(false),lid=shell(true),baby=group(nest),snout=group(baby),paws=[],cracks=[],chips=[];
  loft(nest,[[-.379,.836,.51],[-.225,1.048,.624],[-.046,1.095,.787],[.113,.798,.563]],0x583418);
  const shadeLid=shadow(stage,1.26,-1.451,.669,.61,.46);
  shadow(stage,1.26,-1.45,.669,1.37,.91);
  for(let i=0;i<14;i++){
   const a=H*i/14;
   const twig=group(nest);
   line(twig,Array.from({length:6},(_,k)=>[1.078*C(a+.16*k),.056+.071*S(k*1.83+i),.73*S(a+.16*k)]),.039,i%2?0xba8841:0xc5a05c)
  }
  for(let j=0;j<3;j++){
   const crack=group(base);cracks.push(crack);
   let a=.313*j-.31,q=[];
   for(let k=0;k<6;k++){let h=k*.073;let f=a+(k%2?.117:0);q.push([(shellX+.005)*C(h)*S(f),-shellBottom*S(h),(shellZ+.008)*C(h)*C(f)])}
   line(crack,q,.009,0x785338)
  }
  // Split outward along the upper shell from the crest's first pressure
  // point. A separate fracture on the lower half remains after release.
  const capCracks=[];
  for(let j=0;j<3;j++){
   const poly=[];
   for(let k=0;k<14;k++){
    const a=(j-1)*.313*lim(k/9)+(k%2?.081:-.016),b=P*.5-k*P/26;
    poly.push([(shellX+.004)*C(b)*S(a),(shellTop+.005)*S(b)+(k===13?.071*C(a*12):0),(shellZ+.004)*C(b)*C(a)])
   }
   const split=line(lid,poly,.009,0x694128,'split',52);
   capCracks.push(split)
  }
  for(let j=0;j<10;j++){
   const g=group(nest);cyl(g,0,0,0,.034,.071,.029,0xffdfaf,3);
   chips.push({g,u:j*2.398,s:.83+rand()*1.11,h:1.441+rand()*1.397})
  }
  for(let j=0;j<25;j++){
   const bush=group(stage,-4.17+j*.347,-1.974,2.254+.131*S(j));
   const ang=.89*S(4*j);
   bush.rotation.z=ang;
   egg(bush,0,.23,0,.237,.612,.071,j%2?0x244628:0x2e5e32);
   line(bush,[[0,-.263,.042],[0,.398,.075],[0,.801,.018]],.01,0x6b8d3a);
   moves.push(t=>{bush.rotation.z=ang+.037*S(2.41*t+j*.66)})
  }

  const jade=0x578d4e,backtone=0x305e49,stomach=0xe7cf87,coral=0xf5a35e;
  const hide=new T.MeshStandardMaterial({vertexColors:true,roughness:.62});mats.add(hide);
  function scales(p,rows,n,f,modify){
   const obj=loft(p,rows,jade,modify,n,'reptile'),c=[];
   for(let i=0;i<rows.length;i++)for(let j=0;j<n;j++){
    const a=j*H/n,color=f(a,rows[i][0],i);
    color.multiplyScalar(.963+.037*C(a*25+i*3.5));c.push(color.r,color.g,color.b)
   }
   obj.material=hide;obj.geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));return obj
  }
  // Compact hips and breast, cupped neck and lighter segmented ventral area.
  const core=group(baby);
  const chest=scales(core,[[-1.027,0,0,-.023],[-.987,.188,.144,-.036],[-.915,.265,.211,-.061],[-.828,.318,.269,-.07],[-.741,.344,.302,-.076],[-.63,.344,.319,-.061],[-.527,.317,.299,-.044],[-.444,.294,.278,-.024],[-.351,.263,.236,.008],[-.297,.218,.21,.012],[-.169,.187,.184,.017],[-.118,.149,.141,0],[-.071,0,0,0]],36,(a,y,i)=>{
   const color=new T.Color(backtone).lerp(new T.Color(0x83af53),smooth(-.88,.71,C(a)));
   return color.lerp(new T.Color(stomach),smooth(.66,.738,C(a)-.051*S(14*y))*(i%2?.92:.81))
  },(x,y,z,a,i)=>[x,y,z+.007*(i%2)*lim(C(a))]);
  const tail=group(core,0,-.79,-.206);
  const tailSkin=scales(tail,[[-.995,0,0],[-.926,.023,.026],[-.842,.042,.045],[-.754,.058,.073],[-.633,.084,.096],[-.529,.096,.111],[-.417,.122,.133],[-.309,.147,.148],[-.227,.166,.179],[-.114,.183,.192],[.021,.193,.199],[.115,.089,.121],[.132,0,0]],26,(a,y,i)=>new T.Color(i%3?jade:backtone).lerp(new T.Color(0x9daf65),smooth(-.065,.841,C(a))), (x,y,z)=>{
   // Curl the tail around the tucked hind feet inside the lower shell.
   const a=-4.71*y;
   return [.267*(1-C(a))+x*C(a),-.066*S(.5*a)+z,-.234*S(a)+x*S(a)]
  });
  tail.rotation.x=.097;
  const skull=scales(snout,[[-.291,0,0,.063],[-.285,.084,.121,.063],[-.254,.227,.221,.06],[-.188,.343,.327,.072],[-.128,.415,.393,.04],[-.063,.457,.416,.028],[.016,.478,.389,-.003],[.081,.469,.37,-.022],[.167,.468,.38,-.044],[.24,.442,.362,-.063],[.307,.403,.324,-.077],[.393,.348,.283,-.078],[.458,.243,.195,-.068],[.493,.129,.118,-.097],[.505,0,0,-.095]],50,(a,y)=>{
   const w=smooth(-.92,.492,C(a)),t=smooth(.091,.388,y);
   const c=new T.Color(0x34634b).lerp(new T.Color(0x98be51),w);
   return c.lerp(new T.Color(0x3e784b),t*.59).lerp(new T.Color(0xeab16a),.413*Math.exp(-(((Math.abs(S(a))-.71)/.217)**2+((y+.038)/.076)**2)))
  },(x,y,z,a)=>{
   const u=Math.abs(x),f=lim(C(a));
   return [x,y,z+f*(.068*Math.exp(-(((u-.246)/.143)**2+((y-.265)/.094)**2))-.072*Math.exp(-(((u-.248)/.141)**2+((y-.112)/.09)**2))+.044*Math.exp(-(u*u/.026)))]
  });
  // Broad upper muzzle and a small articulated lower jaw.
  const muzzle=group(snout,0,-.076,.271),jaw=group(snout,0,-.193,.194);
  muzzle.rotation.x=P/2;
  scales(muzzle,[[-.227,0,0,.008],[-.215,.178,.115,.008],[-.092,.288,.158,.016],[.006,.312,.166,.011],[.123,.328,.159,.02],[.214,.317,.155,.024],[.284,.277,.146,.024],[.337,.21,.117,.025],[.368,.113,.079,.026],[.381,0,0,.024]],40,(a,h)=>new T.Color(0xa4bf60).lerp(new T.Color(0xe9ce80),smooth(.396,.887,C(a))), (x,y,z,a)=>[x,y,z-.027*lim(C(a))-.019*S(a)**2]);
  const lower=group(jaw,0,-.024,.105);lower.rotation.x=P/2;
  loft(lower,[[-.179,0,0],[-.161,.127,.061],[-.088,.227,.084],[.064,.291,.101],[.163,.293,.091],[.248,.271,.092],[.299,.201,.077],[.339,.114,.058],[.347,0,0]],stomach,null,34);
  egg(jaw,0,.034,.265,.291,.051,.198,0x492222);egg(jaw,0,.067,.302,.211,.039,.131,0xd47c68);
  line(jaw,[[-.266,.066,.11],[-.271,.023,.28],[-.21,.012,.396],[0,.016,.458],[.21,.012,.396],[.271,.023,.28],[.266,.066,.11]],.011,0x4b3725);
  const lids=[],shanks=[],irises=[],dinoFeet=[],wrists=[],forearms=[];
  for(const d of [-1,1]){
   const nostril=group(snout,d*.142,-.021,.588);nostril.rotation.y=d*.496;nostril.rotation.x=-.504;
   egg(nostril,0,0,0,.05,.033,.027,0x78974a);egg(nostril,.002,.001,.014,.033,.019,.016,0x253b27);
   const orbit=group(snout,d*.271,.127,.255);orbit.rotation.y=d*.67;
   const lid=group(orbit),iris=group(lid,0,0,.047);lids.push(lid);irises.push(iris);
   egg(orbit,0,-.013,-.024,.18,.18,.08,0x477037);
   egg(lid,0,0,.002,.145,.158,.086,0xf4ebcb);
   egg(iris,-d*.008,0,0,.112,.13,.052,0x282117);
   egg(iris,-d*.008,0,.012,.101,.121,.053,0xaf6124);
   egg(iris,-d*.008,.014,.032,.082,.103,.049,0x191019,'wet');
   egg(iris,-.034,.065,.075,.025,.026,.01,white,'glow');
   egg(iris,.037,-.019,.077,.011,.01,.008,white,'glow');
   line(orbit,[[-.137*d,.074,.005],[-.068*d,.155,.009],[.066*d,.173,-.009],[.157*d,.083,-.024]],.037,0x6c9942);
   for(let i=0;i<4;i++){
    const a=d*(.965+.135*i);
    egg(snout,.457*S(a),-.046+.025*S(5*i),.419*C(a)+.027,.018,.016,.018,0xeabd67)
   }
   // Folded hind legs with an ankle joint, padded toes and tapered claws.
   const leg=group(core,.233*d,-.672,.009),foot=group(leg,.056*d,-.454,.007);shanks.push(leg);dinoFeet.push(foot);
   loft(leg,[[-.456,.097,.092,.011],[-.334,.079,.096,-.024],[-.278,.109,.123,.042],[-.213,.151,.137,.143],[-.143,.159,.181,.129],[-.051,.151,.167,.055],[.034,.124,.12,-.036],[.091,.064,.078,-.037],[.103,.005,.013,-.036]],jade,(x,y,z)=>[x+.043*d*lim(-4*y),y,z],20);
   loft(foot,[[-.079,0,0,.091],[-.074,.041,.061,.091],[-.057,.137,.17,.079],[-.007,.146,.184,.061],[.048,.106,.114,.011],[.087,.061,.069,.007],[.105,0,0,.007]],0x84a345,null,19);
   for(let k=-1;k<=1;k++){
    const toe=group(foot,k*.083,-.019,.122);toe.rotation.y=k*.295;toe.rotation.x=P*.5;
    loft(toe,[[-.038,.036,.042],[.028,.059,.052],[.134-.024*k*k,.051,.05],[.175-.024*k*k,.02,.023]],0x98ac4a,null,11);
    loft(toe,[[.124-.024*k*k,.038,.036],[.166-.024*k*k,.032,.035],[.211-.026*k*k,0,0,.034]],0xe8d4a6,null,10)
   }
   const shoulder=group(core,.235*d,-.416,.036);paws.push(shoulder);
   loft(shoulder,[[-.242,.061,.092,.109],[-.196,.077,.092,.033],[-.135,.076,.073,-.02],[-.083,.091,.098,.008],[.018,.085,.083,.014],[.064,.041,.044,0],[.078,0,0,0]],0x739740,(x,y,z)=>[x+d*.077*lim(.37-5*y),y,z],17);
   const fore=group(core),wrist=group(core);
   wrists.push(wrist);forearms.push(fore);
   loft(fore,[[-.066,0,0],[-.044,.068,.067],[.008,.078,.087],[.099,.082,.077],[.207,.064,.064],[.288,.057,.06],[.325,0,0]],0x7f9f47,null,17);
   loft(wrist,[[-.057,.064,.051],[.069,.059,.071],[.139,.082,.049],[.169,.066,.033],[.182,0,0]],0x92ab4a,null,15);
   for(let j=-1;j<=1;j++){
    const digit=group(wrist,j*.046,.131,0);digit.rotation.z=-j*.273;
    loft(digit,[[0,.028,.032],[.064,.023,.03],[.093,.016,.019,.024]],0x98b94a,null,9);
    loft(digit,[[.063,.023,.024,.006],[.091,.016,.017,.019],[.113,.001,.001,.054]],0xe3c190,null,9)
   }
  }
  for(let i=0;i<5;i++){
   const scale=group(snout,0,[.406,.454,.379,.266,.103][i],.059-i*.117);
   scale.rotation.x=-.06-i*.333;
   const crest=loft(scale,[[0,.038,.081],[.081,.063,.09,-.014],[.145,.049,.063,-.021],[.204,.018,.021,-.057],[.216,0,0,-.068]],i%2?0xd37a3c:coral,null,15);crest.scale.y=.66+.303*S(i*.986)
  }
  for(let i=0;i<5;i++){
   const stripe=group(core,0,-.373-i*.097,-.206-.162*S(i*.391));stripe.rotation.x=-1.275;
   loft(stripe,[[0,.031,.065],[.048,.043,.058],[.112,.028,.03,-.03],[.128,0,0,-.053]],coral,null,12)
  }
  Object.assign(hooks,{baby,lid,baseShell:base,nest,snout,muzzle,animal:[baby],animalFocus:baby,jaw,tail,cracks,
   shellX,shellZ,shellTop,shellBottom,paws,wrists,core,forearms});
  // The closed lid is a polygonal ellipsoid. Solve the first contact against
  // its actual 48 meridians and 13 rings once in the tucked head pose.
  const wobbleAxis=v(0,0,1),axisY=v(0,1,0),reachDir=v(),pole=v(),joint=v(),tip=v(),armRest=v(),handFrame=new T.Euler();
  const braceAngle=-P/3;
  function bracePaw(j,t,q,rootY,call){
   const d=j?1:-1,arm=paws[j],wrist=wrists[j],fore=forearms[j];
   const plant=j?0:smooth(1.778,2.075,t)*(1-smooth(2.496,2.853,t));
   const wave=pulse(1.732,2.548,t);
   arm.position.set(d*(.235+.067*plant),-.416,.036+.094*plant);
   const bob=.04*S(6*t+j);
   // Drive the palm inside the egg at rest, then solve two rigid bones to
   // place its pads on a selected crest of the broken edge.
   tip.set(d*(.372+.116*q+.071*wave),-.605+(.098+bob+.131*wave+.051*call)*q,.317+.068*q);
   if(plant){
    tip.x=mix(tip.x,shellX*S(braceAngle)-.139*S(braceAngle),plant);
    tip.z=mix(tip.z,shellZ*C(braceAngle)-.139*C(braceAngle),plant);
    tip.y=mix(tip.y,(.707+.071-rootY)/core.scale.y+.049,plant)+.057*S(plant*P)
   }
   const upper=armRest.set(.078*d,-.204,.086).length(),lower=.292;
   const dist=reachDir.copy(tip).sub(arm.position).length();
   reachDir.normalize();
   const along=(upper*upper-lower*lower+dist*dist)/(2*dist);
   const depth=Math.sqrt(Math.max(0,upper*upper-along*along));
   pole.set(.426*d,-.527,-.738).projectOnPlane(reachDir).normalize();
   joint.copy(arm.position).addScaledVector(reachDir,along).addScaledVector(pole,depth);
   arm.quaternion.setFromUnitVectors(armRest.normalize(),pole.copy(joint).sub(arm.position).normalize());
   fore.position.copy(joint);fore.quaternion.setFromUnitVectors(axisY,pole.copy(tip).sub(joint).normalize());
   wrist.position.copy(tip);
   wrist.rotation.copy(handFrame.set(P/2-.176*(1-q)-.285*wave*(1-plant),mix(.343*d,braceAngle,plant),0,'YXZ'))
  }
  let contactHeight;
  function crownLimit(){
   snout.updateMatrixWorld(true);
   let height=Infinity;
   const point=v(),localMatrix=new T.Matrix4(),angle=H/48;
   snout.traverse(o=>{
    if(!o.isMesh)return;
    const a=o.geometry.attributes.position;
    localMatrix.copy(baby.matrixWorld).invert().multiply(o.matrixWorld);
    for(let i=0;i<a.count;i++){
     point.fromBufferAttribute(a,i).applyMatrix4(localMatrix);
     if(point.y<.35)continue;
     const x=point.x/shellX,z=point.z/shellZ;
     const r=Math.hypot(x,z)*C((Math.atan2(x,z)+H)%angle-angle/2)/C(angle/2);
     let k=1;while(k<13&&C(k*P/26)>r)k++;
     const l=(k-1)*P/26,u=k*P/26;
     height=Math.min(height,.707+shellTop*mix(S(l),S(u),(r-C(l))/(C(u)-C(l)))-point.y)
    }
   });
   return height
  }
  moves.push(t=>{
   const h=Math.max(0,t-1.427),q=smooth(1.464,2.084,t),b=pulse(1.639,2.289,t);
   const wobble=pulse(.236,.537,t)+1.46*pulse(.791,1.082,t)+1.67*pulse(1.108,1.422,t);
   base.rotation.z=.083*S(21.55*t)*wobble;lid.rotation.z=base.rotation.z;
   capCracks.forEach((s,i)=>{
    const begin=[1.002,.834,1.144][i],progress=smooth(begin,begin+.215,t);
    s.visible=progress>0;s.geometry.setDrawRange(0,36*Math.ceil(52*progress))
   });
   cracks.forEach((g,i)=>g.visible=t>[1.217,1.049,1.359][i]);
   const fly=Math.min(h,.84),late=h-fly,thud=late>0?S(late*14.82)*Math.exp(-4.356*late):0;
   const y=.707+(.811-.707)*fly/.84+6.87*fly*(.84-fly)+.191*pulse(0,.278,late)+.031*pulse(.278,.39,late);
   lid.position.set(2.204*fly*(.4+.6*smooth(0,.504,fly))+.164*(1-Math.exp(-4.221*late)),y,.236*fly);
   lid.rotation.z+=-P*smooth(.237,.84,fly)-.497*thud;
   shadeLid.position.x=1.26+lid.position.x;shadeLid.scale.x=.533+.188*lim(1-y);
   // The hatchling is present from frame zero. The crest meets the shell
   // under the first crack, then presses a second time before the cap lifts.
   const press=Math.max(pulse(.674,.994,t),.82*pulse(.999,1.229,t),smooth(1.248,1.375,t));
   const unfold=smooth(1.428,2.069,t);
   snout.rotation.y=-.119-.107*q-.411*smooth(2.198,2.79,t)+.331*smooth(3.012,3.612,t);
   snout.rotation.z=.213*pulse(2.412,3.211,t)-.115*pulse(3.212,4.312,t);
   snout.rotation.x=.339*(1-unfold)-.119*b+.048*S(6.115*t)*unfold;
   if(contactHeight===undefined)contactHeight=crownLimit();
   const rootY=mix(contactHeight-.117*(1-press),1.404+.019*S(t*4.76),q)+.145*b;
   baby.position.set(0,rootY-.707,0).applyAxisAngle(wobbleAxis,base.rotation.z);
   baby.position.y+=.707;
   baby.rotation.z=base.rotation.z;
   snout.position.y=.095*unfold+.032*b;
   core.rotation.x=.061*(1-unfold);
   hooks.crownContact=contactHeight;
   const blink=Math.max(pulse(2.211,2.406,t),pulse(3.682,3.84,t));
   const call=pulse(2.547,3.113,t)+.66*pulse(3.197,3.517,t);
   jaw.rotation.x=.067+.328*call+.047*b;
   core.scale.y=1+(.019*S(5.31*t)+.027*call)*q;
   for(let j=0;j<2;j++){
    const d=j?1:-1;
    lids[j].scale.y=1-.97*blink;irises[j].position.x=-.027*d-.019*smooth(2.08,2.341,t)+.018*smooth(3.019,3.241,t);
    bracePaw(j,t,q,rootY,call);
    shanks[j].rotation.x=mix(.704,.126*S(6*t+j)*b+.048*S(2*t+j),q);
    dinoFeet[j].rotation.x=-.749*(1-q)
   }
   tail.rotation.y=-.103+.252*S(4.76*t)*q;tail.rotation.z=-.085*S(4.155*t)*q;
   for(const {g,u,s,h:lift} of chips){
    const duration=(lift+Math.sqrt(lift*lift+19.62*.992))/9.81,a=Math.min(h,duration);
    g.visible=h>0;g.position.set(S(u)*(shellX+a*s),.707+lift*a-4.905*a*a,C(u)*(shellZ+a*s*.652));g.rotation.set(a*9,u,a*7)
   }
   neck.rotation.x+=.074-.229*q+.056*pulse(2.323,3.024,t)
  })
 }else{
  box(set,0,-2.469,-.62,19,2,13,0x19673a);
  for(let j=-4;j<=3;j++)box(set,j*2.46,-1.429,-2,1.23,.022,13,0x277745);
  frameBar(set,0,.525,-5.389,22,4.653,0x263345);
  for(let i=0;i<6;i++)frameBar(set,0,-1.017+i*.612,-5.184,23,.106,0x55647a);
  for(let i=0;i<278;i++)box(set,rand()*15.04-7.5,rand()*3.267-.969,-5.068,.125,.148,.078,[0xfcc351,0xe46344,white,blue][i%4]);
  for(let d of [-1,1])for(let i=0;i<12;i++)egg(set,d*(2.96+i%6*.247),2.45+Math.floor(i/6)*.277,-3.349,.096,.079,.103,white,'glow');
  for(let d of [-1,1])box(set,-1.736+d*2.146,-.052,-3.569,.109,2.824,.094,white);
  box(set,-1.736,1.355,-3.569,4.401,.099,.094,white);
  for(let x=-3.794;x<.415;x+=.229)box(set,x,-.052,-3.631,.014,2.784,.014,0xb3c4ce);
  for(let y=-1.4;y<1.327;y+=.217)box(set,-1.735,y,-3.63,4.244,.014,.014,0xb3c4ce);

  // Broadcasters' desk in front of the near touchline.
  const desk=group(set,2.134,-.993,4.947);
  box(desk,0,-.465,0,3.459,1.034,.446,0x112334);
  box(desk,0,.062,0,3.526,.086,.537,0x415269);
  box(desk,0,-.083,.23,3.451,.042,.018,0x4deaff,'glow');
  for(let k=0;k<13;k++)box(desk,k*.164-1.26,-.288,.248,.08,.066+.127*S(k*5)**2,.028,k%4?0x27839b:red);
  for(let d of [-1,1])box(set,-1.74+2.677*d,-1.394,-1.766,.046,.017,3.687,white);
  box(set,-1.74,-1.394,.072,5.376,.016,.053,white);
  const crowds=[];
  for(let j=0;j<4;j++)for(let section=0;section<4;section++){
   const crowd=group(set);crowds.push(crowd);
   for(let i=section*5;i<Math.min(19,section*5+5);i++){
    const x=i*.81+j*.196-7.88,y=.12+.517*j;
    box(crowd,x,y,-4.81,.118,.172,.083,[0xd82451,0x1a8cb1,0xfcd672,white][i%4]);
    egg(crowd,x,y+.129,-4.81,.049,.056,.049,i%2?0xd99765:0x6e3525);
    for(let d of [-1,1])box(crowd,x+d*.075,y+.042,-4.81,.031,.165,.027,0xb9835a).rotation.z=-d*.435
   }
   const delay=j*.067+section*.095,pace=4.58+.459*section+.397*j;
   moves.push(t=>crowd.position.y=.021*S(t*pace+j+section*4.1)+.106*pulse(.575+delay,1.422+delay,t)+.098*pulse(1.534+delay,1.945+delay,t))
  }
  const ball=group(stage),glass=group(stage),cast=shadow(stage,-1.84,-1.381,-3.12,.48,.39);
  mesh(ball,geom(new T.SphereGeometry(.489,44,30)),0xfff7e8);
  const ico=geom(new T.IcosahedronGeometry(1,0)).attributes.position,axes=[];
  for(let i=0;i<ico.count;i++){
   const n=v().fromBufferAttribute(ico,i).normalize();
   if(!axes.some(q=>q.distanceTo(n)<.01))axes.push(n)
  }
  for(let n of axes){
   let ref=axes.find(k=>k!==n&&k.dot(n)>.4);
   const ex=ref.clone().projectOnPlane(n).normalize(),ey=n.clone().cross(ex);
   const neighbors=axes.filter(q=>q!==n&&q.dot(n)>.4).sort((a,b)=>Math.atan2(a.dot(ey),a.dot(ex))-Math.atan2(b.dot(ey),b.dot(ex)));
   const panel=neighbors.map(q=>n.clone().lerp(q,1/3).normalize());
   for(let j=0;j<5;j++){
    const q=neighbors[j],a=panel[j],b=panel[(j+1)%5],end=q.clone().lerp(n,1/3).normalize();
    const pts=[],pos=[],indices=[];
    for(let k=0;k<=6;k++){
     const knot=a.clone().lerp(b,k/6).normalize();
     pts.push(knot.clone().multiplyScalar(.493).toArray());
     for(let h=0;h<=6;h++){
      pos.push(...n.clone().lerp(knot,h/6).normalize().multiplyScalar(.494).toArray());
      const c=k*7+h;
      if(h&&k)indices.push(c-8,c-7,c,c-8,c,c-1)
     }
    }
    const tile=geom(new T.BufferGeometry());
    tile.setAttribute('position',new T.Float32BufferAttribute(pos,3));tile.setIndex(indices);tile.computeVertexNormals();mesh(ball,tile,0x132033);
    line(ball,pts,.009,0x111929,'',6);
    if(axes.indexOf(n)<axes.indexOf(q))line(ball,[a.clone().multiplyScalar(.489).toArray(),a.clone().lerp(end,.5).normalize().multiplyScalar(.49).toArray(),end.multiplyScalar(.489).toArray()],.004,0x5f6871,'',7)
   }
  }
  const fractures=[];
  for(let k=0;k<12;k++){
   const ray=group(glass);fractures.push(ray);
   let a=H*k/12+rand()*.17,xx=0,yy=0,pts=[[0,0,0]];
   for(let n=0;n<7;n++){
    a+=rand()*.65-.321;xx+=C(a)*.094;yy+=S(a)*.094;
    if(xx>.431)break;
    pts.push([xx,yy,0]);
    if(n===1||n===3)line(ray,[[xx,yy,0],[xx+C(a+.759)*.056,yy+S(a+.759)*.056,0],[xx+C(a+.482)*.127,yy+S(a+.482)*.127,0]],.00131,0xb3d2de,'glow')
   }
   line(ray,pts,.00203,white,'glow');
   line(ray,pts.map(([x,y,z])=>[x+.003,y-.003,z-.001]),.00142,0x364355)
  }
  ring(glass,0,0,.001,.033,.0021,0xe6fcff,'glow');
  const patch=group(stage,-1.87,-1.392,-2.936);
  for(let j=0;j<14;j++)box(patch,rand()-.5,rand()*.414,rand()-.5,.013,.065,.013,j%2?0x98ae5a:0x468838).rotation.z=j;
  const impact=v(.101-.183,-.103+.048,10-1.584),netZ=-3.623;
  cast.material=cast.material.clone();mats.add(cast.material);
  Object.assign(hooks,{ball,glass,cast,impact,netZ,crowds});
  moves.push(t=>{
   const h=Math.max(0,t-1.49),q=lim((t-.419)/1.071),p=Math.min(h,.52);
   const settle=1-Math.exp(-1.633*Math.max(0,h-.52)),rebound=pulse(0,.072,h),kick=pulse(.419,.733,t);
   const jitter=reduced?0:Math.exp(-10.73*h)*S(62*h)*.065;
   // Ease to a known framing at impact. The glass stays on the camera,
   // but voice, reduced motion and shake never affect the ball trajectory.
   const frame=smooth(.975,1.49,t)*(1-smooth(1.49,2.019,t));
   camera.position.x=mix(camera.position.x,.101,frame);
   camera.position.y=mix(camera.position.y,-.103,frame)+jitter;
   camera.position.z=mix(camera.position.z,10,frame);
   glass.position.copy(camera.position);glass.position.x-=.183;glass.position.y+=.048;glass.position.z-=1.584;
   glass.visible=t>=1.49;
   fractures.forEach((ray,i)=>ray.scale.setScalar(.011+.989*smooth(i*.004,.067+i*.007,h)));
   const z=impact.z-.502-5.736*p-1.226*settle;
   const x=impact.x-2.685*p-2.812*settle,y=impact.y;
   const floorY=-.911;
   ball.position.set(mix(-1.843,x,q)-.535*S(P*q),mix(floorY,y,q)+1.285*4*q*(1-q)+(floorY-y)*p/.52+4.905*p*(.52-p)+.221*pulse(.52,.946,h)+.048*pulse(.946,1.144,h),mix(-2.933,z,q));
   ball.scale.set(1+.055*rebound,1+.055*rebound-.041*pulse(.504,.557,h),1-.109*rebound);
   ball.rotation.set(q*7.68+4.03*p+3*settle,q*3.968-4.21*p,q*1.361+5.193*settle);ball.visible=x>-3.72;
   cast.position.set(ball.position.x,-1.385,ball.position.z);cast.visible=ball.visible;
   cast.material.opacity=.202*(1-smooth(4.826,5.892,cast.position.z))/(1+Math.max(0,ball.position.y-floorY)*.472);
   cast.scale.x=.473+.18*S(q*P);
   patch.visible=kick>0;patch.scale.setScalar(kick);patch.position.y=-1.392+.24*kick;
   neck.rotation.x-=.193*S(P*q)-.159*pulse(1.578,2.33,t);
   neck.rotation.y+=.226*q-.161*smooth(1.602,2.73,t);
   for(let e of eyes)e.look.position.y+=.023*S(P*q)-.022*pulse(1.58,2.332,t)
  })

 }
 pack(scene);
 function step(t,r=null){
  const force=reduced?0:1,q=feature?Math.max(0,t):Math.min(4.4,t),s=force*pulse(hit,hit+.729,t);
  restoreRig();a0=r?.acting||still;
  act(t,r||{pitch:.5,jaw:0,punch:0,round:0,wide:0,lip:0},force);
  if(id===0||id===5)star.position.x-=.188;
  star.rotation.x=force*(id===3?-.082*windowAt(t,.733,1.398,2.575,3.38):id===7?.138*windowAt(t,1.886,2.646,3.55,4.38):0);
  star.rotation.y=force*(id===4?-.127*windowAt(t,.548,1.281,2.332,2.83):id===7?.101*windowAt(t,1.858,2.684,3.34,4.34):0);
  const watch=smooth(.05,cue+.82,q),response=smooth(cue+.69,cue+2.2,q);
  const focus=a0.drive*.153+a0.attack*.041;
  const push=[.27,.29,.192,.188,.278,.328,.365,.366,.126][id];
  camera.position.z=10-force*(push*watch+.089*s+.081*response+focus);
  camera.position.x=(id===0?-.108:id===8?.101:0)+force*side*(.054*watch-.129*response-.052*a0.drive);
  camera.position.y=-.103+force*((id===8?.067:.013)*s*S(48*t)+.055*(id===3||id===1?watch:0)-.051*response);
  rimLight.intensity=(night?2.35:2.94)+(id===1?1.55*crest(.31,3.911,q):id===6?.76*crest(1.61,3.4,q):.24*s);
  for(const fn of moves)fn(q);
  attention(q,force);gesture(q,force);
  connectArm(q);followShoulder(t);poseDigits(t);for(const e of eyes)e.refresh();
  scene.updateMatrixWorld();camera.updateMatrixWorld()
 }
 function dispose(){geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());scene.clear()}
 step(0);return {scene,camera,step,dispose,head,mouth,star,cavity,actor,id,hooks}
}

// Nine original actors are loaded locally. No model or voice API is needed at play time.
/* Speech credits. Modified clips, not original utterances. Trimmed, resampled, amplitude-normalized, quantized and pitch/time adjusted.
Female: Rhasspy dataset-voice-kathleen (CC0 1.0), https://github.com/rhasspy/dataset-voice-kathleen
Male: CMU ARCTIC AWB 0.90, https://github.com/NearLinHere/voxforge_cmu_us_awb_arctic

This voice is free for use for any purpose (commercial or otherwise)
subject to the pretty light restrictions detailed below.

############################################################################
###                                                                       ##
###                     Carnegie Mellon University                        ##
###                         Copyright (c) 2003                            ##
###                        All Rights Reserved.                           ##
###                                                                       ##
###  Permission to use, copy, modify,  and licence this software and its  ##
###  documentation for any purpose, is hereby granted without fee,        ##
###  subject to the following conditions:                                 ##
###   1. The code must retain the above copyright notice, this list of    ##
###      conditions and the following disclaimer.                         ##
###   2. Any modifications must be clearly marked as such.                ##
###   3. Original authors' names are not deleted.                         ##
###                                                                       ##
###  THE AUTHORS OF THIS WORK DISCLAIM ALL WARRANTIES WITH REGARD TO      ##
###  THIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY   ##
###  AND FITNESS, IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY         ##
###  SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES            ##
###  WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN   ##
###  AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,          ##
###  ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF       ##
###  THIS SOFTWARE.                                                       ##
###                                                                       ##
############################################################################
###                                                                       ##
###  See http://www.festvox.org/cmu_arctic/ for more details              ##
###                                                                       ##
############################################################################


*/
const bakedVoice = [OhMyGodActor1,OhMyGodActor2,OhMyGodActor3,OhMyGodActor4,OhMyGodActor5,OhMyGodActor6,OhMyGodActor7,OhMyGodActor8,OhMyGodActor9];
function analyze(x,k){
 let peak=0;
 for(let v of x)peak=Math.max(peak,Math.abs(v));
 if(!Number.isFinite(peak)||peak<.005||x.length<2800||x.length>SR*2)throw Error('Bad word');
 const N=x.length;
 let pitch=[],corr=new Float32Array(355);
 for(let p=360;p+670<N;p+=160){
  let energy=0;for(let i=-312;i<=312;i+=3)energy+=x[p+i]*x[p+i];
  if(energy<peak*peak*.095){pitch.push(0);continue}
  let max=0,where=0;
  for(let j=55;j<=343;j++){
   let ab=0,bb=0;for(let i=-312;i<=312;i+=3){let y=x[p+i+j];ab+=x[p+i]*y;bb+=y*y}
   let r=corr[j]=ab/Math.sqrt(energy*bb+1e-12);
   if(r>max){max=r;where=j}
  }
  for(let j=57;j<where;j++)if(corr[j]>.91*max&&corr[j]>.54&&corr[j]>=corr[j-1]&&corr[j]>=corr[j+1]){where=j;break}
  pitch.push(max>.53?where:0);
 }
 let best=0,start=0,finish=0;
 for(let a=0;a<pitch.length;a++){
  if(!pitch[a])continue;
  let b=a;
  while(b+1<pitch.length&&pitch[b+1])b++;
  if(b-a>best){best=b-a;start=a;finish=b}
  a=b;
 }
 if(best<7)throw Error('Unvoiced word');
 const lag=q=>pitch[lim(Math.round((q-360)/160),start,finish)];
 let low=360+start*160,high=360+finish*160,
  first=Math.max(low,k===2?1020:k===1?1160:0),last=Math.min(high,N-(k===2?1130:420));
 if(last-first<1150)throw Error('Short vowel');
 let mid=Math.round((first+last)/2),peakAt=mid;
 for(let j=mid-150;j<mid+150;j++)if(Math.abs(x[j])>Math.abs(x[peakAt]))peakAt=j;
 let marks=[peakAt];
 for(let sign of [-1,1]){
  let src=peakAt;
  while(true){
   const L=lag(src),base=src+sign*L;if(base<first||base>last)break;
   let next=base,mx=-2;
   for(let delta=-Math.floor(.21*L);delta<=.21*L;delta++){
    let wh=base+delta,a=0,b=0,c=0;
    for(let m=-72;m<=72;m+=2){let y=x[src+m],z=x[wh+m];a+=y*y;b+=z*z;c+=y*z}
    const score=c/Math.sqrt(a*b+1e-15)-.18*Math.abs(delta/L);
    if(score>mx){mx=score;next=wh}
   }
   if(sign<0)marks.unshift(next);else marks.push(next);
   src=next;
  }
 }
 if(marks.length<6)throw Error('Pitch not found');
 return markedWord(x,k,marks)
}
function markedWord(x,k,marks){
 const med=a=>a.slice().sort((a,b)=>a-b)[a.length>>1];
 let periods=marks.slice(1).map((m,i)=>m-marks[i]);const period=med(periods);
 if(!Number.isFinite(period)||period<55||period>360)throw Error('Pitch outside speech range');
 const natural=periods.map((d,i)=>lim(Math.log2(period/med(periods.slice(Math.max(0,i-3),i+4))),-.22,.22));
 return {x,marks,period,natural,k};
}
const CAST=[{"sex":"F","name":"Zoey","id":"NbpkqMVS3CJeq2j8","hz":218,"color":1.018,"span":1.01},{"sex":"M","name":"Russell","id":"_6Aslh2DxfmnRLmP","hz":128,"color":0.987,"span":0.99},{"sex":"F","name":"Juniper","id":"NIWIOv5vTi5eRMj8","hz":236,"color":1.05,"span":1.09},{"sex":"M","name":"Preston","id":"qIxlZ7Ei8KvWlyQH","hz":102,"color":0.949,"span":0.88},{"sex":"F","name":"Harper","id":"4SZHfMpw-p46Ywgs","hz":199,"color":0.97,"span":0.98},{"sex":"M","name":"Reuben","id":"CF0NgaMwHMMrHZn0","hz":125,"color":1.035,"span":1.15},{"sex":"F","name":"Pippa","id":"uem82D50GRv2Dwma","hz":227,"color":1.036,"span":1.2},{"sex":"F","name":"Freya","id":"GgfEkEJtxZR7gnpy","hz":207,"color":0.99,"span":0.93},{"sex":"M","name":"Easton","id":"LMDIYE0Oa377Qh6Z","hz":139,"color":1.005,"span":1.08}];
const fieldTakes=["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"];
const pitchMarks=[[[420,94,87,90,98,97,97,99,99,100,100,100,100,101,101,101,101,101,101,101,100,101,100,100,101,101,101,101,101,101,101,102,102,102,102,102,102,103,103,103,103,103,103,103,103,103,103,103,103,103,103,103,103,102,102,102,102,101,101,102],[1189,123,122,122,122,121,121,121,121,120,120,120,120,120,120,120,120,120,117,118,121,121,121,121,120,120,120,120,120,119,120,119,119,118,116,116,114,114,113,112,111,110,109,109,108,107,107,106,106,107,107,108,109,111,112,115,116,118,120,120,122,124,126,127,128,130,130,132,133,133,135,136,136,137,137,137,137,135,136,135,134,134,134,135,134,134,133,133,132,131,132,131,133,133,131,140,144],[1149,128,126,136,137,146,149,151,152,152,154,156,158,159,161,164,167,168,170,171,176,181,183,188,187,183,186,187,186,187,185,183,182,182,182,181,181,183,181,180,178,181,205,182,188]],[[582,153,168,164,166,166,163,161,161,160,160,160,162,163,165,166,168,170,172,175,178,182,186,192,196,201,206,210,215,221],[1301,174,174,174,173,172,171,168,165,142,165,161,159,159,160,160,158,158,158,157,158,158,158,158,157,157,157,157,157,157,157,156,158,158,157,158,157,158,158,158,159],[1401,134,168,166,169,180,178,179,180,179,180,182,186,188,191,196,202,205,212,218,223,228,231,233,236,238,238,243,247,251,256]],[[405,91,84,87,95,94,94,96,96,97,97,97,97,98,98,98,98,98,98,98,98,98,97,97,98,98,98,98,98,98,98,99,99,99,99,99,99,99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,99,99,99,99,98,98,98,197],[1274,119,118,118,118,117,117,117,117,116,116,116,116,116,116,116,117,113,114,117,118,117,117,117,117,116,116,116,116,116,115,115,114,113,112,111,110,109,108,108,107,106,106,105,104,104,103,103,104,104,105,106,108,109,112,113,115,116,117,119,120,122,123,124,126,126,128,129,129,131,131,132,133,133,132,133,131,132,131,130,130,130,131,129,129,129,129,128,127,128,127,129,129,127,136],[1114,125,122,132,133,141,144,146,147,148,150,151,153,154,156,159,162,163,164,166,171,176,177,182,181,177,180,181,180,181,180,178,176,176,176,176,176,177,176,174,173,176,199,176,183]],[[608,159,175,170,172,172,170,167,167,166,167,167,168,169,171,173,175,177,179,182,185,189,193,199,204,209,214,218,223,230],[1176,179,181,181,181,180,179,178,175,171,148,171,167,165,165,166,166,165,164,164,164,164,164,164,165,163,163,163,163,163,163,163,162,164,164,163,164,163,164,164,165,165],[1457,139,175,173,176,187,185,187,187,186,187,189,193,196,199,204,210,213,221,227,232,237,240,243,246,247,248,253,257,261]],[[440,99,90,94,103,102,102,104,104,105,105,105,105,106,106,106,106,106,106,106,106,106,105,105,106,106,106,106,106,106,106,107,107,107,107,108,108,108,108,108,108,108,108,108,108,108,108,108,108,108,108,108,108,107,107,107,107,106,106,107],[1253,129,128,128,128,127,127,127,126,126,126,126,126,126,126,126,126,126,122,123,127,127,127,127,126,126,126,126,126,125,126,124,124,123,122,121,120,120,118,117,117,115,115,115,113,112,112,112,111,112,112,113,114,116,117,120,122,124,126,126,128,130,133,133,134,136,136,138,139,140,141,142,142,144,143,143,144,142,142,142,141,141,140,142,140,140,140,140,139,138,138,137,140,139,138,147,152],[1063,145,135,132,143,144,153,156,158,159,160,162,163,165,167,169,172,175,176,178,180,185,190,192,197,196,192,195,196,195,196,194,192,191,191,191,190,190,192,190,189,187,190,216,191,198]],[[558,146,160,156,158,158,156,153,153,152,153,153,154,155,157,158,160,162,164,167,170,173,177,183,187,191,196,200,205,210],[1242,166,166,166,165,164,163,160,157,136,157,153,151,152,152,152,151,151,151,150,150,151,150,151,150,149,150,150,150,150,149,149,151,150,149,151,150,150,151,151],[1463,161,158,161,171,170,171,171,171,172,174,177,180,182,187,192,196,203,208,213,217,221,223,225,227,227,232,236,239,244]],[[414,92,86,88,96,96,95,97,98,98,98,99,99,99,100,99,99,99,99,99,99,99,99,98,99,99,99,99,99,100,100,100,100,100,101,101,101,101,101,101,101,101,101,101,101,101,101,101,101,101,101,101,101,100,100,100,100,100,99,100,207],[1173,121,120,120,119,119,119,119,118,118,118,118,118,118,118,118,118,118,115,116,119,119,119,119,118,118,118,118,118,117,118,116,116,115,114,113,112,112,111,110,109,108,107,107,106,105,105,105,104,105,105,106,107,109,110,113,114,116,118,118,120,122,124,125,126,127,128,130,130,131,132,133,133,134,134,134,135,133,133,133,132,132,131,133,131,131,131,131,130,129,129,129,131,130,129,138],[1129,126,124,134,135,143,146,148,149,150,152,153,155,156,158,161,164,165,167,169,173,178,180,184,184,180,183,184,182,183,182,180,179,179,179,178,178,180,178,177,175,178,201,179,185]],[[432,97,89,92,101,100,100,102,102,103,103,103,103,103,104,104,104,104,104,104,103,103,103,103,103,104,103,104,104,104,104,105,105,105,105,105,105,105,106,106,106,106,106,106,106,106,106,106,106,106,106,106,105,105,105,105,104,104,104,104],[1228,127,126,125,125,125,124,124,124,124,123,123,123,123,123,123,123,123,120,121,124,125,124,125,124,124,123,124,123,122,123,122,122,121,119,119,118,117,116,115,114,113,113,112,111,110,110,109,109,110,110,111,112,114,115,118,120,121,123,124,126,128,130,131,132,134,134,135,137,137,139,139,140,141,140,140,141,139,139,139,138,138,137,139,137,137,137,137,136,135,135,135,137,137,135,144],[1041,142,132,130,140,141,150,153,155,156,157,159,160,162,163,166,168,172,172,174,176,181,186,188,193,192,188,191,192,191,192,190,188,187,187,187,186,186,188,186,185,184,186,212,187,194]],[[571,151,165,161,163,163,160,158,158,157,157,158,159,160,162,163,165,167,169,172,175,179,183,188,193,197,202,206,211,217],[1277,171,171,171,170,169,168,165,162,140,162,158,156,156,157,157,155,155,155,155,155,155,155,156,154,154,154,154,154,154,154,153,155,155,154,155,154,155,155,155],[1375,132,165,163,166,176,175,176,176,176,177,179,182,185,188,193,198,202,209,214,219,224,227,229,232,233,234,239,243,246,251]]];
const voiceCache=new Map();
function decode64(s){
 const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',b=new Uint8Array(s.length*3/4);let j=0,num=0,bits=0;
 for(let i=0;i<s.length&&s[i]!=='=';i++){const k=chars.indexOf(s[i]);if(k<0)throw Error('voice format');num=num<<6|k;bits+=6;if(bits>=8){bits-=8;b[j++]=(num>>bits)&255}}
 return b.subarray(0,j)
}
function rawField(d){
 let p=0,v=0,b=0;
 function read(n){
  while(b<n){if(p===d.length)throw Error('short word');v|=d[p++]<<b;b+=8}
  const x=v&((1<<n)-1);v>>>=n;b-=n;return x
 }
 const out=new Int16Array(read(16));
 for(let j=0;j<out.length;j+=32){
  const code=read(6),k=code&15,m=code>>4;
  for(let i=j;i<j+32&&i<out.length;i++){
   let r=0;while(!read(1))r++;
   const u=r<<k|read(k),x=out[i-1]||0,y=out[i-2]||0;
   out[i]=(m===0?0:m===1?x:m===2?2*x-y:(3*x-y)>>1)+((u>>>1)^-(u&1))
  }
 }
 return out
}
function studioVoice(index,color){
 const a=Float32Array.from(rawField(decode64(fieldTakes[index])),q=>{let v=q/2046;return v*Math.abs(v)*.88});
 const x=new Float32Array(Math.round(a.length*1.5/color));
 for(let i=0;i<x.length;i++){const p=i*color/1.5,k=Math.floor(p),u=p-k,v0=a[k-1]||0,v1=a[k]||0,v2=a[k+1]||0,v3=a[k+2]||0;
 x[i]=v1+.5*u*(v2-v0+u*(2*v0-5*v1+4*v2-v3+u*(-v0+3*v1-3*v2+v3)))}
 return x;
}
function unpack(s){const b=decode64(s),x=new Float32Array(b.length/2);
 for(let i=0;i<x.length;i++)x[i]=(((b[2*i]|(b[2*i+1]<<8))<<16)>>16)/32768;
 return x;
}
function trackFor(role,k,version=0){
 const actor=CAST[role];if(!actor||k<0||k>2)throw Error('role');
 const key=(role*3+k)*4+version;if(voiceCache.has(key))return voiceCache.get(key);
 const selected=bakedVoice?.length===9&&bakedVoice.filter(Boolean).length===3;
 const m=actor.sex==='M',take=bakedVoice&&bakedVoice[role],j=(m?3:0)+k;
 if(bakedVoice&&(bakedVoice.length!==9||Boolean(take)!==(!selected||special(role))||take&&(take.id!==actor.id||take.sex!==actor.sex||take.words.length!==3)))throw Error('voice identity');
 const clip=version?take?.versions?.[version-1]:take;
 if(version&&!clip)throw Error('missing phrase');
 const x=!clip?studioVoice(j,actor.color):clip.codec==='rice16'?Float32Array.from(rawField(decode64(clip.words[k])),z=>z/32768):unpack(clip.words[k]);
 let u=0;
 const indices=clip?clip.marks?.[k]:pitchMarks[role][k];
 const t=indices?markedWord(x,k,indices.map(n=>u+=n)):analyze(x,k);
 if(t.marks.length<6||t.marks[0]<0||t.marks.at(-1)>=x.length||!t.marks.every((v,i,a)=>Number.isInteger(v)&&(!i||v>a[i-1])))throw Error('voice analysis');
 t.actor=actor;t.role=role;t.isPhonon=!!clip;t.version=version;t.quality=!clip?.weak?.includes(k);
 t.shape=clip?.shapes?.[k]||[.5,.5,.5];
 voiceCache.set(key,t);return t;
}
// Never swap words between performances to match an individual duration.
// Keep the phrase chosen by the player or the practice reference. In free
// play the same source follows the line from touch-down to movie playback.
function chooseTrack(role,k,p){
 const take=p.source??p.lineSource??p.model?.source??0;
 const versions=bakedVoice?.[role]?.versions?.length??0;
 return trackFor(role,k,Number.isInteger(take)&&take>=0&&take<=versions?take:0)
}
function repitch(track,p){
 const {x,marks,k,role,actor}=track,N=x.length,n=Math.round(p.dur*SR),guide=phrasing(p);
 const style=delivery(p,role),first=marks[0],last=marks.at(-1);
 const shape=track.shape||[.5,.5,.5];
 // Retain the original glides, breath and the final closure when the user
 // stretches a note. Only compress the margins when they cannot fit.
 const left=Math.min(first,Math.floor(n*(k===1?.31:.26)));
 const right=Math.min(N-last,Math.floor(n*(k===2?.51:.27)));
 const end=n-right;
 // Compare the input before smoothing. A matching gesture and its example
 // both retain the recorded pitch. Pad a word shorter than the touch minimum
 // with silence instead of stretching the vowel.
 const naturalLength=Math.max(N,Math.round(minVoiceMs*SR/1000));
 const close=(n===N||n===naturalLength)&&p.curve.every((v,i)=>
  Math.abs(v-at(shape,i/Math.max(1,p.curve.length-1)))<.035);
 let y;
 if(close){y=new Float32Array(n);y.set(x)}
 else {
  y=new Float32Array(n);
  const weight=new Float32Array(n);
  const sample=t=>{t=lim(t,0,N-1.001);const i=t|0;return mix(x[i],x[i+1],t-i)};
  const fade=Math.min(125,Math.floor(left*.58),Math.floor(right*.58));
  // Copy the margins at their recorded speed when possible. When shortening
  // 'God', keep the attack and the first part of the D before trimming silence.
  const trail=Math.min(N-last,right+Math.max(0,Math.min((N-last)-right,SR*.030)));
  for(let i=0;i<left+fade;i++){
   const w=1-smooth(left-fade,left+fade,i);
   weight[i]=w;y[i]=sample(i*first/left)*w;
  }
  for(let i=end-fade;i<n;i++){
   const w=smooth(end-fade,end+fade,i);
   weight[i]=w;y[i]=sample(last+(i-end)*trail/right)*w
  }
  let cursor=0;
  // A monotone time map reduces repetition in the release of long vowels.
  const edge=lim((n-N)/Math.max(n,N),0,.85),span=end-left;
  for(let pos=left;pos<=end+400;){
   const u=lim((pos-left)/span);
   const target=first+(last-first)*(u+edge*.077*Math.sin(2*Math.PI*u));
   while(cursor<marks.length-1&&target>(marks[cursor]+marks[cursor+1])*.5)cursor++;
   const src=marks[cursor],l=marks[cursor]-marks[cursor-1]||marks[1]-marks[0],
    r=marks[cursor+1]-marks[cursor]||l;
   const blend=smooth(0,.11,u)*(1-smooth(.87,1,u));
   const tone=at(guide,u)-.5,base=at(shape,u)-.5;
   // Keep natural pitch detail. More pronounced gestures should still take
   // precedence over the broad pitch contour of the source performance.
   const corr=lim((tone-base)*.84,-.505,.535);
   const vibrato=edge*.014*Math.sin(25*pos/SR+role+2*k);
   const step=r*2**(-blend*(corr+vibrato));
   const radius=Math.round(lim((l+r)*.51,step*.88,step*1.3));
   const center=Math.round(pos);
   for(let d=-radius;d<=radius;d++){
    const z=center+d;if(z<0||z>=n||src+d<0||src+d>=N)continue;
    const w=(.5+.5*Math.cos(Math.PI*d/radius))*smooth(left-fade,left+fade,z)*(1-smooth(end-fade,end+fade,z));
    weight[z]+=w;y[z]+=w*x[src+d]
   }
   pos+=step;
  }
  for(let i=0;i<n;i++)y[i]/=Math.max(.36,weight[i])
 }
 // Preserve speaker dynamics. Limit peaks smoothly, never add synthetic hiss.
 let rms=0;
 for(const sample of y)rms+=sample*sample;
 rms=Math.sqrt(rms/y.length);
 const gain=lim(.152/(rms+.00001),.68,1.88)*(.83+.29*style.power)*(k===1?.90:1);
 for(let i=0;i<n;i++){
  // Keep the original balance across the three words at natural pitch.
  if(close){y[i]*=.86*smooth(0,62,i)*(1-smooth(N-95,N-1,i));continue}
  const u=i/(n-1),a=at(guide,u)-style.mean;
  const v=y[i]*gain*(1+.16*a)*(1-.12*style.soft*smooth(.56,1,u));
  const q=Math.abs(v)<.77?v:Math.sign(v)*(.77+.15*Math.tanh((Math.abs(v)-.77)/.15));
  y[i]=q*smooth(0,62,i)*(1-smooth(n-95,n-1,i))
 }
 const start=k===1?lim(.081,.19*p.dur,.31*p.dur):k===2?lim(left/SR,.026,p.dur*.225):.009;
 const release=k===2?lim(end/SR,p.dur*.60,p.dur-.028):p.dur-.013;
 y.sync={style,start,glide:mix(start,release,k===1?.53:.59),release,role,curve:guide,source:track.version,sourceLength:N,untuned:close};
 return y
}
// Only the optional intake is a separate sound. Speech always comes from trackFor.
const breaths=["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"];
const breathCache=[];
const voiceLevel=p=>Number.isFinite(p.energy)?lim(p.energy):.52;
function inhale(role,p){
 if(!p||!(p.fx&1))return null;
 const n=CAST[role].sex==='M'?1:0;
 return breathCache[n]??=Float32Array.from(rawField(decode64(breaths[n])),v=>v/32768)
}
function monitorTrack(role,k,source=0){return trackFor(role,k,source)}
// Stretch a voice without needing regular pitch periods (gasps and whispers).
// Keep the onset/release, align neighboring 20 ms grains by cross-correlation,
// then resample along a continuous pitch path. No re-encoding on each edit.
function stretchWord(x,len,k){
 const N=x.length,hop=480;
 if(len===N)return x;
 const z=new Float32Array(len),ring=new Float32Array(hop);
 const first=Math.min(.23*len,.23*N,k===0?740:1750),last=Math.min(.28*len,.28*N,k===2?2150:930);
 const map=i=>i<first?i:i>=len-last?N-(len-i):first+(i-first)*(N-first-last)/(len-first-last);
 for(let i=0;i<len;i+=hop){
  const n=Math.min(hop,len-i);
  let center=Math.round(map(i)),src=lim(center,0,N-n);
  if(i>0&&len-i>2*hop){
   const low=Math.max(0,center-224),high=Math.min(N-2*hop,center+224);
   let best=-Infinity;
   const score=pos=>{
    let aa=0,bb=0,ab=0;
    for(let j=0;j<hop;j+=5){const a=ring[j],b=x[pos+j];aa+=a*a;bb+=b*b;ab+=a*b}
    const quality=2*ab/(aa+bb+1e-9)-.09*((pos-center)/224)**2;
    if(quality>best){best=quality;src=pos}
   };
   for(let a=low;a<=high;a+=4)score(a);
   const at=src;
   for(let a=Math.max(low,at-3);a<=Math.min(high,at+3);a++)score(a);
  }else if(i>0)src=Math.max(0,N-len+i);
  for(let j=0;j<n;j++){
   // A final block with one sample has no interval to crossfade.
   const w=!i||n===1?1:smooth(0,n-1,j);
   z[i+j]=mix(ring[j],x[src+j],w);
   ring[j]=x[src+j+hop]||0
  }
 }
 return z
}
function shapeActorWord(k,p,role,base){
 const energy=voiceLevel(p),fx=p.fx||0,n=base.length,x=base;
 const {curve:guide,style}=base.sync;
 const marked=energy>.72,flip=(fx&2)!==0,shake=(fx&4)!==0,rough=(fx&8)!==0;
 const shift=new Float64Array(n);
 let phase=0;
 const ft=k===2?.60:k===1?.51:.41;
 for(let j=0;j<n;j++){
  const u=j/(n-1),s=j/SR;
  const inside=smooth(.04,.21,u)*(1-smooth(.76,.95,u));
  let pitch=(energy-.52)*.13*(1.4-u);
  if(flip)pitch+=((k===1?.07:.13)+.125*energy)*Math.exp(-((u-ft)**2)/.0038)-.048*Math.exp(-((u-ft-.075)**2)/.0017);
  if(shake)pitch+=(.037+.013*energy)*Math.sin(37*s+1.2*Math.sin(7*s+k));
  if(rough)pitch+=.009*Math.sin(147*s+2*Math.sin(43*s));
  shift[j]=phase;phase+=2**(inside*pitch)
 }
 const y=new Float32Array(n),z=stretchWord(x,Math.max(2,Math.round(phase)),k);
 const gain=1+.67*(energy-.52);
 let prev=0;
 for(let j=0;j<n;j++){
  const u=j/(n-1),t=j/SR,h=lim(shift[j],0,z.length-1.001),i=h|0;
  const raw=mix(z[i],z[i+1],h-i),band=raw-prev;prev=raw;
  const vowel=smooth(.06,.24,u)*(1-smooth(.72,.96,u));
  const accent=1+.23*(energy-.52)*(1-smooth(.04,.59,u));
  let v=gain*accent*(raw+.54*(energy-.52)*band);
  if(flip)v*=1-.27*Math.exp(-((u-ft-.052)**2)/.001);
  if(shake)v*=1+vowel*.157*Math.sin(37*t+1.2*Math.sin(7*t+k));
  if(rough){
   const flutter=.53*Math.sin(247*t+1.3*Math.sin(111*t))+.47*Math.sin(339*t+3*Math.sin(65*t));
   v+=vowel*(.20*flutter*v+.20*(Math.tanh(3.7*v)*.34-v))
  }
  if(marked)v=mix(v,.56*Math.tanh(2.16*v),.56*smooth(.72,1,energy));
  if(Math.abs(v)>.73)v=Math.sign(v)*(.73+.18*Math.tanh((Math.abs(v)-.73)/.18));
  y[j]=v*smooth(0,52,j)*(1-smooth(n-93,n-1,j))
 }
 style.power=lim(style.power*.38+.62*energy);style.soft=1-smooth(.19,.72,style.power);
 if(shake)style.tremor=Math.max(style.tremor,.68);
 y.sync={...base.sync,role,curve:guide,style,energy,fx};
 return y
}
function makeVoice(i,p,role=0){
 const x=repitch(chooseTrack(role,i,p),p);
 // A traced line can round one point either side of neutral on a small screen.
 if(!p.fx&&(voiceLevel(p)===.52||x.sync.untuned&&Math.abs(voiceLevel(p)-.52)<=.011))return x;
 return shapeActorWord(i,p,role,x)
}

const say=makeVoice;
// Validate all sources during the offline build, and decode a role only on demand in the game.
const bank=bakedVoice&&typeof document==='undefined'?CAST.map((a,j)=>[0,1,2].map(k=>trackFor(j,k))):null;

// The isolation view shares geometry, materials and per-frame transforms with the game.
function modelPreview(T,id){
 const live=buildSet(T,id),h=live.hooks;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.004,120),group=new T.Group();
 const center=new T.Vector3(),span=new T.Vector3(),dir=new T.Vector3(),box=new T.Box3();
 scene.add(group);scene.background=new T.Color(0x293143);
 scene.add(new T.HemisphereLight(0xfff6ff,0xc3bed8,1.67));
 for(const [x,y,z,s,c] of [[-4,5,4,2.22,0xffe8d4],[4,3,-3,2.53,0xb7d7ff],[2,.7,1,.84,0xfff2df]]){
  const l=new T.DirectionalLight(c,s);l.position.set(x,y,z);scene.add(l)
 }
 const take=scenes[id].takes[0],line=toDemo(take),plan=planLine(id,line,take);
 let cue=plan.lead;
 const notes=line.map((q,i)=>{
  const words=makeVoice(i,q,id),dur=words.length/24000,env=lipTrack(words);
  const note={time:cue,dur,i,curve:q.curve,env};
  cue+=dur+(plan.gaps[i]||0);return note
 });
 const vertex=new T.Vector3();let minimum=0;
 let pairs=[],reference,part,secondary,prop,frameSize,stamped=-1;
 // The green markers are evaluated on the actual tapered, faceted shaft
 // and on the loaded pad of each finger. No attachment points are assumed.
 const pinG=new T.SphereGeometry(.0145,12,8),pinM=new T.MeshBasicMaterial({color:0x73ffd5,depthWrite:false,depthTest:false,transparent:true});
 const probe=new T.Vector3(),inverse=new T.Matrix4(),contacts=[],translucent=new Map();
 function supports(root,n,fingers,base=false){
  const body=root.children.find(m=>m.isMesh&&m.material.isMeshStandardMaterial&&m.geometry.attributes.color);
  const xyz=body.geometry.attributes.position,planes=[];
  for(let i=0;i<n;i++){
   const a=new T.Vector3().fromBufferAttribute(xyz,i),b=new T.Vector3().fromBufferAttribute(xyz,i+1),c=new T.Vector3().fromBufferAttribute(xyz,i+1+n);
   const plane=new T.Plane().setFromCoplanarPoints(a,b,c);
   if(plane.normal.x*a.x+plane.normal.z*a.z<0)plane.negate();
   planes.push(plane)
  }
  for(const k of fingers){
   const {start,count,padStart}=h.digits.ranges[k],rootPad=k===4&&base;
   const pin=new T.Mesh(pinG,pinM);
   pin.renderOrder=6;pin.frustumCulled=false;pin.visible=false;
   contacts.push({planes,body,top:xyz.getY(0),bottom:xyz.getY(n+1),pin,lo:rootPad?start:padStart,hi:rootPad?start+(padStart-start)*7/12:start+count})
  }
 }
 if(id===2||id===6)supports(h.cone||h.torch,24,[0,1,2,3,4]);
 if(id===5){supports(h.sticks[0],10,[2,4],true);supports(h.sticks[1],10,[0,1,4])}
 let fraction=1,pins=false,context=false;
 function updatePins(){
  const m=h.digits.skinMesh,a=m.geometry.attributes.position;
  for(const {pin,planes,body,top,bottom,lo,hi} of contacts){
   pin.visible=false;
   if(!pins||part!==0||secondary)continue;
   let gap=Infinity,best=-1;
   inverse.copy(body.matrixWorld).invert().multiply(m.matrixWorld);
   for(let i=lo;i<hi;i++){
    probe.fromBufferAttribute(a,i).applyMatrix4(inverse);
    const j=Math.floor(planes.length*(1+Math.atan2(probe.x,probe.z)/(2*Math.PI)))%planes.length;
    const d=Math.max(bottom-probe.y,probe.y-top,planes[j].distanceToPoint(probe));
    if(d<gap){gap=d;best=i}
   }
   if(gap<=.0001&&best>=0){
    pin.visible=true;pin.position.fromBufferAttribute(a,best).applyMatrix4(m.matrixWorld)
   }
  }
 }
 function study(grip,mark){fraction=lim(grip);pins=mark;stamped=-1}
 function shellTint(material){
  if(!translucent.has(material)){
   const layer=material.clone();layer.transparent=true;layer.opacity=.24;layer.depthWrite=false;
   translucent.set(material,layer)
  }
  return translucent.get(material)
 }
 function subjects(){
  if(id===4)return context?[h.hat]:h.rabbits.slice();
  if(id===5)return context?[h.run,h.fish,h.platter]:[h.run,h.fish];
  if(id===6)return [h.spectre];
  if(id===8)return [h.ball];
  const roots=h.animal.slice();
  if(context){
   if(id===0)roots.push(h.cake,h.fruit,h.dollop);
   if(id===1)roots.push(h.bell);
   if(id===2)roots.push(h.scoop);
   if(id===7)roots.push(h.baseShell,h.lid)
  }
  return roots
 }
 function select(k,opp,show,withContext=false){
  context=withContext;
  part=k;secondary=opp&&k<2;prop=show&&!secondary&&k<3;
  const hand=secondary?h.otherHand:h.hand;
  reference=k===0?hand:k===3?null:k===4?live.head:live.star;
  const roots=k===0?[hand]:k===1?secondary?[h.otherShoulder]:[h.elbow,h.arm]:k===2?[live.star]:k===4?[live.head]:subjects();
  if(prop)roots.push(...(h.sticks||[h.cone]).filter(Boolean));
  group.clear();pairs=[];stamped=-1;frameSize=0;
  if(k===0&&!secondary)for(const {pin} of contacts)group.add(pin);
  for(const o of roots)o.traverse(child=>{
   if(!child.isMesh)return;
   let held=false;
   for(let p=child;p;p=p.parent)if(p===h.torch||p===h.cone||h.sticks?.includes(p))held=true;
   if(held&&!prop)return;
   const tinted=k===3&&context&&id===7&&(o===h.lid||o===h.baseShell);
   const m=new T.Mesh(child.geometry,tinted?shellTint(child.material):child.material);
   m.matrixAutoUpdate=false;m.frustumCulled=false;
   group.add(m);pairs.push({child,m,held,o})
  });
 }
 function pose(t){
  if(stamped===t)return;
  stamped=t;
  const expr=voicePose(notes,t);expr.acting=performanceAt(notes,t);
  live.step(t,expr);
  if(part===0&&!secondary&&contacts.length&&fraction<1)h.digits.demo(t,fraction,h.cone||h.torch);
  updatePins();
  if(reference)reference.getWorldQuaternion(group.quaternion).invert();else group.quaternion.identity();
  for(const {child,m,o} of pairs){
   m.matrix.copy(child.matrixWorld);m.visible=true;
   for(let p=child;p;p=p.parent){
    if(!p.visible){m.visible=false;break}
    if(p===o)break
   }
  }
  scene.updateMatrixWorld(true);box.makeEmpty();
  for(const {m,held} of pairs){
   if(!m.visible||held&&id===5&&part===0)continue;
   box.expandByObject(m,true)
  }
  if(box.isEmpty())throw Error('モデルが表示されていません');
  box.getCenter(center);box.getSize(span);
  if(!frameSize)minimum=Math.max(span.x,span.y,span.z)*.59;
  // Evaluate the rotation envelope in 3D. A highly bent elbow changes the
  // longest diagonal, even when a straight-on bounding box still fits.
  let radius2=0;
  for(const {m,held} of pairs){
   if(!m.visible||held&&id===5&&part===0)continue;
   const attr=m.geometry.attributes.position;
   for(let j=0;j<attr.count;j+=3){
    vertex.fromBufferAttribute(attr,j).applyMatrix4(m.matrixWorld);
    radius2=Math.max(radius2,vertex.distanceToSquared(center))
   }
  }
  // Keep the very first small apparition readable in isolation.
  frameSize=Math.max(part===3&&id===6?0:minimum,Math.sqrt(radius2)*1.087);
  if(part===0&&id===5&&prop)frameSize=.485;
 }
 function orbit(yaw,pitch,zoom){
  const sd=Math.sin(yaw),cd=Math.cos(yaw),sh=Math.sin(pitch),ch=Math.cos(pitch);
  const r=frameSize/Math.sin(12*Math.PI/180)/zoom;
  camera.position.copy(center).addScaledVector(dir.set(sd*ch,sh,cd*ch),r);
  camera.lookAt(center);camera.updateMatrixWorld()
 }
 function dispose(){
  group.clear();pairs=[];pinG.dispose();pinM.dispose();translucent.forEach(m=>m.dispose());live.dispose();scene.clear()
 }
 return {scene,camera,select,pose,orbit,dispose,study,contactCount:()=>contacts.filter(c=>c.pin.visible).length}
}

const root=document.getElementById('omgplay'),$=id=>root.querySelector('#'+id),nodes=[0,1,2].map(i=>$('w'+i));
const colors=['#d5fc55','#ad99ff','#ff9478'],pad=$('pad'),pen=pad.getContext('2d'),mov=$('movie'),film=$('film'),cue=$('cue');
let which=0,custom=null,prevScene=0,parts=[null,null,null],saved=[],edit=0,drag=null,ctx=null,job=0,nodesOn=[],run=null,animFrame=0,timeMovie=0,loadId=0;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cache=new Map(),picks=[];
const examples=[],exampleBox=$('lessons');
let demoScene=-1,selectedTake=null,cinemaRequested=false;
let study=null;
const switches=['breathing','breaking','trembling','raspy'];
const allTakes=()=>scenes[which]?.takes||[];
const titleOf=t=>t?.name||'';
function readEffects(){
 return switches.reduce((mask,id,i)=>mask|($(id).checked?1<<i:0),0)
}
function loadVoiceControls(i){
 const p=i<0?parts[0]:parts[i];
 const fx=p?.fx??0;
 switches.forEach((id,j)=>$(id).checked=!!(fx&(1<<j)));
 $('inhalation').hidden=i!==0;
 $('force').value=String(Math.round(100*(p?.energy??.52)));
 $('force').oninput()
}
$('force').oninput=()=>{
 const value=+$('force').value;
 $('forceValue').textContent=(value>=74?'強め':value<32?'弱め':'普通')+' '+value;
};
$('liveVoice').onchange=()=>{if(drag)cancelDraw()};
function sampleRows(){
 $('exampleSpeaker').textContent=scenes[which].speaker+'の声';
 function populate(box,items,takes){
  for(const [i,take] of takes.entries()){
   let item=items[i];
   if(!item){
    const b=document.createElement('button'),mark=document.createElement('strong'),name=document.createElement('span'),fig=document.createElement('canvas'),info=document.createElement('small');
    b.type='button';fig.width=270;fig.height=56;fig.setAttribute('aria-hidden','true');mark.setAttribute('aria-hidden','true');
    b.append(mark,name,fig,info);box.append(b);item=items[i]={b,mark,name,fig,info}
   }
   const {b,mark,name,fig,info}=item;
   item.take=take;b.hidden=!take;
   if(!take){b.onclick=null;continue}
   name.textContent=titleOf(take);info.textContent=take.hint;
   const g=fig.getContext('2d');g.clearRect(0,0,270,56);
   let left=3;const scale=243/take.words.reduce((total,w)=>total+w[0],0);
   for(const [k,p] of toDemo(take).entries()){
    const width=p.dur*scale;trace(g,p.curve,left,5,width,46,colors[k],6);left+=width+10
   }
   b.onclick=()=>{
    if(which<0||exampleBox.hidden||!allTakes().includes(take))return;
    if(run?.take===take){
     endRun();show();$('demoInfo').textContent='声の例を止めました';return
    }
    selectTake(take);play('demo',-1,take);
    $('traceSample').scrollIntoView?.({block:'nearest'})
   };
  }
 }
 populate($('samples'),examples,allTakes());
 demoScene=which
}
function demoState(scene){
 if(exampleBox.hidden||!scene)return;
 for(const {b,mark,take} of examples){
  if(!take)continue;
  const active=!!run&&run.take===take;
  b.setAttribute('aria-pressed',String(active));mark.textContent=active?'Ⅱ':'▶';
  b.classList.toggle('selected',selectedTake===take);
  b.setAttribute('aria-label',(active?'止める、':'声の例を再生、')+titleOf(take)+'。'+take.words.map((g,k)=>W[k]+' '+g[0]+'秒').join('、'))
 }
}
// Compare the actual gesture with the requested voice without replacing any input.
function practiceHint(){
 if(!study||edit!==-1||!parts.every(Boolean))return '';
 const hints=[];
 parts.forEach((p,i)=>{
  const [d,...shape]=study.words[i],dt=p.dur-d,de=p.energy-.52;
  const diff=p.curve.map((y,j)=>y-at(shape,j/(p.curve.length-1)));
  const err=Math.sqrt(diff.reduce((a,y)=>a+y*y,0)/diff.length);
  if(Math.abs(dt)>.02001)hints.push([Math.abs(dt)/.04,i,'見本より '+Math.abs(dt).toFixed(2)+'秒'+(dt>0?'長め':'短め')]);
  if(Math.abs(de)>.055)hints.push([Math.abs(de)/.11,i,'強さは '+Math.round(p.energy*100)+'。見本は '+52]);
  if(err>.035)hints.push([err/.07,i,'上下の動きを点線に合わせよう'])
 });
 if(!hints.length)return '3語の発声がそろいました。見本と自分の声を聞き比べよう。';
 const [,i,hint]=hints.sort((a,b)=>b[0]-a[0])[0];
 return W[i]+'　'+hint+'。単語を押してやり直せます。'
}
function showStudy(){
 $('traceTools').hidden=!study;
 if(!study)return;
 $('target').textContent=titleOf(study);
 const hint=practiceHint();$('practiceHint').textContent=hint;$('practiceHint').hidden=!hint;
 $('halfLabel').hidden=edit<0;$('alignLabel').hidden=edit<0;
 $('myTrace').hidden=edit>=0;
 $('traceReady').hidden=edit<0;
 $('traceReady').textContent=edit<0?'':W[edit]+'　'+(study.words[edit][0]*($('halfTime').checked?2:1)).toFixed(2)+'秒 ・ 強さ '+52;
}
function startStudy(){
 const t=selectedTake;
 if(!t||custom||!allTakes().includes(t)||exampleBox.hidden)return;
 cancelDraw();endRun();
 if(!fileSelected())unlock();
 saved.push({line:parts.slice(),i:edit,study});if(saved.length>24)saved.shift();
 // Start empty. Use only the actor, the take and its pauses. The gesture
 // supplies pitch, duration and strength for each word.
 study=t;parts=[null,null,null];setWord(0);
 examplesOpen(false);planGuide();msg('丸から右へ、光る点に合わせてなぞります。強さは右の数字が見本です。');
 $('plot').scrollIntoView?.({block:'nearest'})
}
$('traceSample').onclick=startStudy;
$('alignLength').onchange=()=>{
 cancelDraw();show();msg($('alignLength').checked?'近い長さを補正します。表示が止まった場合は、終点までの指の動きから長さを推定します。':'指を離した時間をそのまま使います。')
};
$('halfTime').onchange=()=>{cancelDraw();show();msg($('halfTime').checked?'2倍の時間をかけて入力できます。':'通常の速さで入力します。')};
$('hideTrace').onclick=()=>{cancelDraw();endRun();study=null;if(edit>=0&&!parts[edit])setWord(edit);show();msg('描いた声はそのままです。')};
$('refTrace').onclick=()=>{
 if(!study)return;
 if(run?.kind==='part'&&run.take===study){endRun();show();return}
 play('part',edit,study);msg('見本の'+(edit<0?'3語':W[edit])+'を再生します。')
};
$('myTrace').onclick=()=>{
 if(!study||!parts.every(Boolean))return;
 if(run?.kind==='part'&&!run.take){endRun();show();return}
 play('part');msg('なぞって作った3語を再生します。')
};
function drawPath(w,h,tint,elapsed){
 const [dur,...curve]=study.words[edit],dx=.035+.52*powerSpan(dur*1000);
 const x=u=>(.064+dx*u)*w,y=u=>(1-at(curve,u))*h;
 const dot=(u,size,c)=>{pen.beginPath();pen.arc(x(u),y(u),size,0,TAU);pen.fillStyle=c;pen.fill()};
 pen.save();pen.lineWidth=4;pen.strokeStyle=tint;pen.setLineDash([4,6]);pen.beginPath();
 pen.moveTo(x(0),y(0));pen.lineTo(x(.5),y(.5));pen.lineTo(x(1),y(1));pen.stroke();pen.restore();
 dot(0,11,tint);dot(0,6,'#1a1c2d');dot(1,7,tint);
 if(drag){
  const u=lim(elapsed/(1000*dur));dot(u,14,'#ffffff55');dot(u,7,'white')
 }else{
  pen.font='600 13px sans-serif';pen.fillStyle='#ececf8';
  pen.fillText('開始',Math.max(1,x(0)-13),y(0)>40?y(0)-18:y(0)+27);
  pen.fillText('離す',Math.min(w-30,x(1)-13),y(1)>38?y(1)-15:y(1)+26)
 }
}

function requestCinema(){
 if(cinemaRequested)return;
 cinemaRequested=true;enableCinema()
}
$('direct').onchange=()=>{
 endRun();show();
 $('demoInfo').textContent=$('direct').checked?'選んだ声がすぐに流れます':'映像に合わせて声が流れます';
};
function selectTake(take){
 selectedTake=take;
 $('sampleTitle').textContent=titleOf(take);
 $('traceSample').hidden=!take;
 $('useSample').hidden=!take;
}
function examplesOpen(open){
 open=!!open&&which>=0;
 cancelDraw();endRun();warn();
 if(open){
  if(!$('guide').hidden)help(false);
  if(!$('playlist').hidden)choose(false);
 }
 exampleBox.hidden=!open;$('playArea').hidden=open;$('assist').hidden=open;
 $('hear').setAttribute('aria-expanded',String(open));$('hear').textContent=open?'戻る':'声の例';
 if(open){
  if(!cinemaRequested)stillForSample();
  $('demoInfo').textContent='再生しても作った声は残ります';
  if(demoScene!==which)sampleRows();
 }else {
  msg(edit<0?'単語をタップすると、その声だけ直せます。':W[edit]+' をなぞるか、長押ししてください。');
  if(!cinemaRequested)requestCinema()
 }
 show();
}
$('hear').onclick=()=>{
 if(exampleBox.hidden&&!fileSelected())unlock();
 examplesOpen(exampleBox.hidden)
};
$('practice').onclick=()=>examplesOpen(false);
$('useSample').onclick=()=>{
 if(exampleBox.hidden||custom||!selectedTake||!allTakes().includes(selectedTake))return;
 // Audition is read-only. Only this explicit action replaces the line, as a single undo step.
 const next=toDemo(selectedTake);
 try{
  for(const [i,p] of next.entries())p.data=makeVoice(i,p,roleIndex());
 }catch(e){warn('この例を読み込めませんでした。別の例を選んでください。');return}
 saved.push({line:parts.slice(),i:edit,study});study=null;if(saved.length>24)saved.shift();
 parts=next;setWord(-1);examplesOpen(false);
 msg('変えたい単語をタップ。「1つ戻す」で元の声に戻れます。');
 $('listen').focus?.({preventScroll:true});
};
function remember(){
 if(which<0)return;
 cache.set(which,{parts:parts.slice(),edit,saved:saved.slice(),study});
}
function choose(open){
 if(open&&!exampleBox.hidden)examplesOpen(false);
 cancelDraw();endRun();
 $('guide').hidden=true;$('how').setAttribute('aria-expanded','false');
 $('playlist').hidden=!open;$('library').setAttribute('aria-expanded',String(open));
 $('library').textContent=open?'閉じる':'お題一覧';
 if(open&&!picks.length){
  scenes.forEach((scene,j)=>{
   const item=document.createElement('button'),thumb=document.createElement('canvas'),label=document.createElement('span');
   item.type='button';thumb.width=288;thumb.height=162;label.textContent=scene.name;
   thumb.setAttribute('aria-hidden','true');item.append(thumb,label);$('cards').append(item);
   picks.push(item);
   if(typeof Image==='function'){
    const still=new Image();
    still.onload=()=>thumb.getContext('2d').drawImage(still,0,0,thumb.width,thumb.height);
    still.src='./assets/scenes/start-'+j+'.webp'
   }
   item.onclick=()=>{choose(false);if(which===j){playScene()}else change(j)};
  })
 }
 picks.forEach((item,j)=>item.setAttribute('aria-pressed',String(which===j)));
 show()
}
$('library').onclick=()=>choose($('playlist').hidden);
function msg(m){$('line').textContent=m}
function warn(m=''){$('alert').textContent=m;$('alert').hidden=!m}
let warmToken=0;
let nextGuide=null,guideTimer=0;
function clearGuide(){
 if(guideTimer){clearTimeout(guideTimer);guideTimer=0}
 if(nextGuide){stopFile(nextGuide);nextGuide=null}
}
function prepareGuide(role,word,version){
 const player=voicePlayer;
 if(word<0||!player?.canPlayType||!('preload' in player)||run||document.hidden||!$('liveVoice').checked)return;
 if(nextGuide?.role===role&&nextGuide.word===word&&nextGuide.version===version)return;
 clearGuide();
 const m={role,word,version};
 try{
  m.url=URL.createObjectURL(vowelFile(m,{version},2.72));
  nextGuide=m;
  player.preload='auto';player.src=m.url;player.load()
 }catch{clearGuide()}
}
function planGuide(){
 if(!fileSelected()||run||drag||edit<0||guideTimer||document.hidden||!exampleBox.hidden)return;
 guideTimer=setTimeout(()=>{
  guideTimer=0;
  if(fileSelected()&&!drag&&!run&&edit>=0&&exampleBox.hidden)prepareGuide(roleIndex(),edit,inputSource())
 },30)
}
function warmWord(i){
 planGuide();
 const token=++warmToken;
 if(i<0)return;
 const role=roleIndex(),version=inputSource();
 const idle=window.requestIdleCallback?.bind(window);
 (idle||((fn)=>setTimeout(()=>fn(null),60)))(deadline=>{
  if(token!==warmToken||document.hidden||drag||deadline&&deadline.timeRemaining()<5||roleIndex()!==role)return;
  try{readyLoop(monitorTrack(role,i,version))}catch{}
 })
}
function setWord(i){
 edit=i;loadVoiceControls(i);
 $('assist').classList.toggle('idle',i<0);$('chooseWord').hidden=i>=0;
 if(i>=0){
  const cur=parts[i];
  $('baseTake').value=String(cur?.source??study?.source??-1);warmWord(i);
  $('gapField').hidden=i===0;
  const gap=i>0?(cur?.gap??study?.gaps?.[i-1]??planLine(which,parts).gaps[i-1]):0;
  $('pauseTime').value=String(gap);if($('pauseTime').dataset)$('pauseTime').dataset.edited='0';
  $('pauseValue').textContent=gap.toFixed(2)+'秒';
  [0,1,2].forEach(j=>$('p'+j).value=cur?Math.round(100*at(cur.curve,j*.5)):[35,50,76][j]);
  $('pd').value=cur?cur.dur.toFixed(2):'.45';$('ds').textContent=(+$('pd').value).toFixed(2)+'秒';
 }
}
function trace(g,a,x,y,w,h,color,thick,f=1){
 let last=lim(f);g.beginPath();g.lineJoin=g.lineCap='round';
 for(let j=0;j<=96;j++){let u=Math.min(last,j/96);g[j?'lineTo':'moveTo'](x+u*w,y+(1-at(a,u))*h);if(u===last)break}
 g.strokeStyle=color;g.lineWidth=thick;g.stroke();
}
function pitchBoard(active=-1,frac=0){
 if(!exampleBox.hidden)return;
 const w=pad.clientWidth||300,h=pad.clientHeight||155,d=Math.min(3,window.devicePixelRatio||1);
 if(pad.width!==Math.round(w*d)||pad.height!==Math.round(h*d)){pad.width=Math.round(w*d);pad.height=Math.round(h*d)}
 pen.setTransform(d,0,0,d,0,0);pen.clearRect(0,0,w,h);
 pen.fillStyle='#ffffff20';
 for(let x=w/2-Math.floor(w/40)*20;x<w;x+=20)for(let y=h/2-Math.floor(h/40)*20;y<h;y+=20) if(x>4&&y>4)pen.fillRect(x,y,1.6,1.6);
 const tint=colors[edit<0?0:edit];
 $('tip').hidden=!!drag||edit<0||active>=0||!!study;$('now').hidden=!drag;
 $('sequence').hidden=edit!==-1||!!drag;
 if(study&&edit>=0&&active<0){
  const time=drag?Math.max(drag.pts.at(-1)?.t||0,(performance.now()-drag.started)*drag.rate):0;
  drawPath(w,h,tint,time);
  if(!drag)return
 }
 if(drag){
  const pts=drag.pts,last=pts[pts.length-1];
  pen.lineCap=pen.lineJoin='round';pen.beginPath();pen.moveTo(pts[0].x,pts[0].y);
  for(let i=1;i<pts.length;i++)pen.lineTo(pts[i].x,pts[i].y);
  pen.strokeStyle=tint+'36';pen.lineWidth=14;pen.stroke();pen.strokeStyle=tint;pen.lineWidth=5;pen.stroke();
  pen.beginPath();pen.arc(last.x,last.y,8,0,TAU);pen.fillStyle=tint;pen.fill();
  drawMeter(drag);return;
 }
 if(edit===-1||active>=0){
  let all=edit===-1||!!(run&&run.kind==='full');
  for(let i=0;i<3;i++){
   let part=parts[i];if(!part||(!all&&i!==active))continue;
   const sw=all?(w-40)/3:w-30,l=all?20+i*sw:15,ww=sw-(all?7:0);
   trace(pen,part.curve,l,18,ww,h-(all?54:36),colors[i]+(active>=0?'66':'eb'),4);
   if(i===active){
    trace(pen,part.curve,l,18,ww,h-(all?54:36),colors[i],5,frac);
    pen.beginPath();pen.arc(l+frac*ww,18+(1-at(part.curve,frac))*(h-(all?54:36)),6,0,TAU);pen.fillStyle=colors[i];pen.fill();
   }
  }
  return;
 }
 if(parts[edit]){trace(pen,parts[edit].curve,17,18,w-34,h-36,tint+'48',4);return}
 pen.beginPath();pen.moveTo(w*.15,h*.77);pen.bezierCurveTo(w*.30,h*.63,w*.26,h*.14,w*.41,h*.20);pen.bezierCurveTo(w*.63,h*.29,w*.61,h*.77,w*.85,h*.18);
 pen.strokeStyle=tint+'57';pen.lineWidth=3;pen.setLineDash([6,7]);pen.stroke();pen.setLineDash([]);
 pen.beginPath();pen.arc(w*.15,h*.77,6,0,TAU);pen.fillStyle=tint;pen.fill();
 pen.beginPath();pen.arc(w*.85,h*.18,5,0,TAU);pen.strokeStyle=tint;pen.lineWidth=2;pen.stroke();
}
function roleIndex(){return custom?custom.role:which}
$('castChoice').onclick=()=>{
 if(!custom)return;
 cancelDraw();endRun();custom.role=CAST[custom.role].sex==='F'?1:0;
 for(const p of new Set([...parts,...saved.map(v=>v.part)]))if(p){const idx=parts.indexOf(p),i=idx<0?saved.find(v=>v.part===p).i:idx;p.data=makeVoice(i,p,custom.role)}
 show();msg('描いた線はそのままで、声を切り替えました。');
};
function show(){
 const scene=scenes[which],count=parts.filter(Boolean).length,ready=count===3;
 if(custom)$('format2d').hidden=true;
 $('round').textContent=custom?'＋':String(which+1).padStart(2,'0');
 if(!custom){const total=document.createElement('small');total.textContent='/ '+scenes.length;$('round').append(total)}
 $('title').textContent=custom?custom.name:scene.name;
 const person=CAST[roleIndex()].sex==='F'?'女性':'男性';
 $('mood').textContent=custom?'元動画は消音':scene.speaker+'・'+person;
 $('castChoice').hidden=!custom;$('castChoice').textContent=person+'の声 ⇄';$('castChoice').setAttribute('aria-label','現在は'+person+'の声。声を切り替える');
 $('cueRow').hidden=!custom;$('next').hidden=!!custom;
 $('undo').disabled=!saved.length;$('redo').disabled=count===0;root.style.setProperty('--accent',colors[edit<0?0:edit]);
 $('fill').disabled=edit<0;
 nodes.forEach((el,i)=>{
  el.style.setProperty('--tint',colors[i]);el.classList.toggle('done',!!parts[i]);
  el.setAttribute('aria-pressed',String(edit===i));el.disabled=!parts[i]&&i!==parts.indexOf(null);
  el.setAttribute('aria-label',W[i]+(parts[i]?'、'+parts[i].dur.toFixed(2)+'秒、押して描き直す':'、'+(i+1)+'語目'));
  const g=el.querySelector('canvas').getContext('2d');g.clearRect(0,0,150,50);
  if(parts[i])trace(g,parts[i].curve,6,5,138,40,edit===i?'#181824':colors[i],6);
 });
 if(edit>=0){
  $('tipmain').textContent=W[edit]+(parts[edit]?' を描き直す':' をなぞるか長押し');
  $('tipsub').textContent=['横に速く払うと強く、長押しで長く','途中で上下に曲げてみよう','God を聞いてから映像がスタート'][edit];
 }
 $('hear').hidden=!!custom;demoState(scene);showStudy();
 $('cap').classList.toggle('right',!custom&&[1,4,6,8].includes(which));
 $('cap').classList.toggle('local',!!custom);
 $('plot').classList.toggle('overview',edit===-1);
 for(let i=0;i<3;i++)$('tag'+i).textContent=parts[i]?W[i]+' '+parts[i].dur.toFixed(2)+'s':'';
 $('pad').setAttribute('aria-label',edit<0?'作った3語の声の高さ。単語を選ぶと描き直せます。':W[edit]+' をなぞるか長押し。上は高い声、下は低い声。長く触れると声が伸びます。止めたままでも作れます。速く払うと強い声に変わります。');
 $('listen').textContent=run&&(run.kind!=='one'||run.follow)?'Ⅱ　停止':ready?'▶　通して聞く':count?'▶　声を聞く':'▶ 見本を聞く';
 const playing=run&&(run.video||run.follow);
 $('screen').textContent=playing?'Ⅱ 停止':'▶ 声つき';
 $('screen').setAttribute('aria-label',playing?'映像を止める':'声つきで映像を再生');
 $('soundRoute').hidden=!canPlayFile();
 $('soundRoute').setAttribute('aria-pressed',String(preferMedia));
 $('soundRoute').textContent=preferMedia?'標準に戻す':'音が出ない？';
 $('soundRoute').setAttribute('aria-label',preferMedia?'標準に戻して声を再生':'音が出ないとき、別の方法で声を再生');
 pitchBoard();
}
// A quiet live guide uses the chosen speaker's vowel. The full, edited word
// is rendered independently on release, so a preview cannot alter a recording.
function monitorLoop(track){
 const x=track?.x,m=track?.marks;
 if(!x?.length||!m||m.length<6||m[0]<0||m.at(-1)>=x.length)return null;
 const left=m[0],span=m.at(-1)-left;
 // A strong correlation between two quiet edges can leave half the loop
 // silent. Compare candidate boundaries against the audible body of the word.
 let onset=0;
 while(onset<x.length&&Math.abs(x[onset])<.025)onset++;
 if(onset===x.length)return null;
 let chosen=null,score=-Infinity;
 // Join matching pitch marks inside the vowel. A short overlap at the end
 // converges to the samples immediately before the loop's entry point.
 for(let i=1;i<m.length-2;i++){
  const lo=m[i],u=(lo-left)/span;
  if(u<.08||u>.78||lo<onset)continue;
  for(let j=i+2;j<m.length;j++){
   const hi=m[j],len=hi-lo;
   if(len>SR*.155)break;
   if(len<Math.min(.31*span,SR*.048))continue;
   const fade=Math.floor(Math.min(lo,SR*.016,len*.55,2.8*(lo-m[i-1])));
   if(fade<18||lo-fade<onset)continue;
   let aa=0,bb=0,ab=0;
   for(let k=1;k<=fade;k+=3){
    const a=x[lo-k],b=x[hi-k];
    aa+=a*a;bb+=b*b;ab+=a*b
   }
   const strength=Math.sqrt((aa+bb)*1.5/fade);
   if(strength<.007)continue;
   const quality=2*ab/(aa+bb)+.17*Math.min(1,strength/.19)
     -.18*Math.abs((hi+lo-2*left)/(2*span)-.5)-.09*Math.abs(len/(.095*SR)-1);
   if(quality>score){score=quality;chosen={lo,hi,fade}}
  }
 }
 if(!chosen)return null;
 const {lo,hi,fade}=chosen,out=x.slice(0,hi);
 for(let i=0;i<fade;i++){
  const k=hi-fade+i;
  out[k]=mix(x[k],x[lo-fade+i],smooth(0,fade-1,i))
 }
 let power=0,peak=0;
 for(let i=0;i<hi;i++){
  if(i>=lo)power+=out[i]*out[i];
  peak=Math.max(peak,Math.abs(out[i]))
 }
 const rms=Math.sqrt(power/(hi-lo));
 if(!(rms>.005&&Number.isFinite(peak)))return null;
 return {out,lo,hi,scale:Math.min(.78/peak,.155/rms),offset:Math.max(0,onset-.004*SR,left-.095*SR)}
}
// The immutable vowel buffer is shared by successive gestures. Avoid
// measuring the same two loops each time the finger begins moving.
function inputSource(){
 const chosen=+$('baseTake').value;
 if(Number.isInteger(chosen)&&chosen>=0&&chosen<4)return chosen;
 const anchor=parts.find((p,i)=>i!==edit&&p?.data?.sync)??parts[edit];
 return anchor?.data?.sync?.source??study?.source??0
}
const preparedLoops=new WeakMap();
function readyLoop(track){
 if(!track?.x)return null;
 const found=preparedLoops.get(track.x);if(found)return found;
 const loop=monitorLoop(track);if(loop)preparedLoops.set(track.x,loop);
 return loop
}
// The same actor and vowel loop feed the tap-to-recover player. Give it a
// finite source, even if the OS stops sending pointer events or frames.
function hasMediaRoute(){return typeof canPlayFile==='function'&&canPlayFile()}
function fileSelected(){return typeof preferMedia!=='undefined'&&preferMedia&&hasMediaRoute()}
function vowelFile(m,a,remaining){
 const track=monitorTrack(m.role,m.word,a.version),loop=readyLoop(track);
 if(!loop)throw Error('No voiced interval');
 const len=Math.ceil((remaining*1.39+.065)*SR);
 const samples=new Float32Array(len);
 let pos=loop.offset;
 for(let i=0;i<len;i++){
  if(pos>=loop.hi)pos=loop.lo;
  samples[i]=loop.out[pos++]*loop.scale*smooth(0,.006*SR,i)*smooth(0,.012*SR,len-i)
 }
 m.base=track.shape?.[1]??.5;
 return voiceWave({notes:[{time:0,data:samples}],until:len/SR,volume:.69})
}
function routeGesture(a,time){
 const m=a.monitor;
 if(!m||m.media||!hasMediaRoute()||document.hidden||drag!==a)return false;
 if(m.source)stopMonitor(a);
 a.monitor={media:true,word:edit,role:roleIndex(),ac:ctx,started:time};
 return true
}
function fileGesture(a,m,last,remaining,waiting=false){
 const fail=()=>{
  if(drag!==a||a.monitor!==m)return;
  a.monitorBlocked=true;stopMonitor(a)
 };
 try{
  if(!m.url){
   playbackSession();
   if(nextGuide&&nextGuide.role===m.role&&nextGuide.word===m.word&&nextGuide.version===a.version&&voicePlayer.src===nextGuide.url){
    m.url=nextGuide.url;m.base=nextGuide.base;nextGuide=null
   }else{
    clearGuide();
    m.url=URL.createObjectURL(vowelFile(m,a,remaining));
    voicePlayer.src=m.url
   }
   voicePlayer.muted=waiting;voicePlayer.loop=false;
   if('preservesPitch' in voicePlayer)voicePlayer.preservesPitch=false;
   if('webkitPreservesPitch' in voicePlayer)voicePlayer.webkitPreservesPitch=false;
   voicePlayer.onerror=()=>{if(voicePlayer.error&&voicePlayer.src===m.url)fail()};
   m.timer=setTimeout(failSafe,Math.ceil(remaining*1000));
  }
  function failSafe(){if(drag===a&&a.monitor===m)stopMonitor(a)}
  const lift=lim(1-last.y/a.h),energy=lim(a.energy||0);
  const rate=2**lim(.77*(lift-m.base)+.055*energy,-.39,.43);
  const gain=.48+.52*energy;
  // Begin preparing on contact, still muted. Only movement or a
  // confirmed hold can make this source audible. Don't seek the decoder
  // by changing rate repeatedly while its first samples are loading.
  m.target=rate;
  const express=()=>{
   if(!m.active||!m.ready||drag!==a||a.monitor!==m||voicePlayer.src!==m.url)return;
   if(!m.speed||Math.abs(m.target-m.speed)>.025){
    try{voicePlayer.playbackRate=m.target}catch{}
    m.speed=m.target
   }
   if(!voicePlayer.paused){m.playing=true;a.fileWorked=true}
  };
  if(!waiting){
   if(gain!==m.volume){
    try{voicePlayer.volume=gain}catch{}
    m.volume=gain
   }
   if(!m.active){
    m.active=true;voicePlayer.muted=false;
    if(m.ready&&voicePlayer.paused){m.pending=false;m.ready=false}
   }
   express()
  }
  if(!m.pending){
   m.pending=true;
   Promise.resolve(voicePlayer.play()).then(()=>{
    if(drag!==a||a.monitor!==m||voicePlayer.src!==m.url)return;
    m.ready=true;express()
   }).catch(fail)
  }
 }catch{fail()}
}
function startMonitor(a){
 if(!a?.live)return;
 stopMonitor(a);
 if(fileSelected()||!ctx&&hasMediaRoute())prepareGuide(roleIndex(),edit,a.version);
 a.monitor={ac:ctx,word:edit,role:roleIndex(),media:fileSelected()||!ctx&&hasMediaRoute()};
 // While the display is busy a stationary touch may not get another frame.
 // Reserve a silent source on the audio clock. A tap never opens its gain.
 updateMonitor(a,a.monitor.media||!!ctx?.sampleRate&&ctx.state==='running')
}
function updateMonitor(a,armHold=false){
 const m=a?.monitor;
 if(!m)return;
 const ac=m.ac,last=a.pts.at(-1);
 const rate=a.rate||1,elapsed=Math.max((performance.now()-a.started)*rate,last?.t||0);
 if(!a.live||drag!==a||edit!==m.word||document.hidden||elapsed>=1360||
    !m.media&&ac!==ctx){stopMonitor(a);return}
 const waiting=!a.moved&&elapsed<190;
 if(!last||waiting&&!armHold)return;
 const remaining=(1360-elapsed)/(rate*1000);
 if(m.media){fileGesture(a,m,last,remaining,waiting);return}
 if(ac&&ac.state==='running'){
  if(m.clock!==ac.currentTime){m.clock=ac.currentTime;m.movedAt=elapsed}
 }
 const frozen=hasMediaRoute()&&m.movedAt!==undefined&&elapsed-m.movedAt>150*rate;
 if(!ac||ac.state!=='running'||frozen){
  // Allow a newly opened context a short time to resume on the first contact.
  if(ac?.state==='suspended'&&!m.source&&elapsed<70*rate)return;
  if(routeGesture(a,elapsed)){fileGesture(a,a.monitor,last,remaining);return}
  if(!ac||ac.state==='closed'||m.source)stopMonitor(a);
  return
 }
 try{
  if(!m.source){
   const s=ac.createBufferSource();
   if(!s.playbackRate?.setTargetAtTime)throw Error('No live rate control');
   const track=monitorTrack(m.role,m.word,a.version),loop=readyLoop(track);
   if(!loop){stopMonitor(a);return}
   const gate=ac.createGain();
   function layer(source,l){
    if(!l.buffers)l.buffers=new WeakMap();
    let buf=l.buffers.get(ac);
    if(!buf){
     buf=ac.createBuffer(1,l.hi,SR);
     buf.getChannelData(0).set(l.out);l.buffers.set(ac,buf)
    }
    source.buffer=buf;
    source.loop=true;source.loopStart=l.lo/SR;source.loopEnd=l.hi/SR;
    const gain=ac.createGain();gain.gain.value=0;source.connect(gain);gain.connect(gate);
    return {source,gain,scale:l.scale,offset:l.offset}
   }
   Object.assign(m,layer(s,loop));m.gate=gate;m.base=track.shape?.[1]??.5;
   const now=ac.currentTime;
   m.until=now+Math.max(.03,(1360-elapsed)/(1000*rate));
   gate.gain.value=1;
   // A second gain stage makes the release independent of pointer updates.
   gate.gain.setTargetAtTime(0,m.until-.023,.0036);
   gate.connect(ac.destination);
   m.state=()=>{
    if(a.monitor!==m)return;
    const t=(performance.now()-a.started)*rate;
    if(t>=1360||document.hidden){stopMonitor(a);return}
    if(ac.state!=='running'){
     if(routeGesture(a,t))updateMonitor(a);
     else stopMonitor(a)
    }
   };
   ac.addEventListener?.('statechange',m.state);
   m.clean=()=>{
    ac.removeEventListener?.('statechange',m.state);
    if(a.monitor===m)a.monitor=null;
    s.onended=null;
    for(const node of [s,m.gain,gate])try{node?.disconnect()}catch{}
   };
   s.onended=m.clean;
   s.start(now,loop.offset/SR);s.stop(m.until);
  }
  const now=ac.currentTime;
  if(now>=m.until-.023){stopMonitor(a);return}
  const lift=lim(1-last.y/a.h),energy=lim(Number.isFinite(a.energy)?a.energy:0);
  const speed=2**lim(.77*(lift-m.base)+.055*energy,-.39,.43);
  const volume=.36+.47*energy;
  if(m.speed===undefined)m.source.playbackRate.value=speed;
  if(speed!==m.speed)m.source.playbackRate.setTargetAtTime(speed,now,.013);
  const level=m.scale*volume;
  if(waiting){
   m.holdAt=now+(190-elapsed)/(1000*rate);
   m.gain.gain.setTargetAtTime(level,m.holdAt,.008)
  }else if(m.holdAt!==undefined){
   if(now<m.holdAt)m.gain.gain.cancelScheduledValues(now);
   m.gain.gain.setTargetAtTime(level,now,.008);
   delete m.holdAt
  }else if(level!==m.level)m.gain.gain.setTargetAtTime(level,now,.008);
  m.level=level;
  m.speed=speed;m.volume=volume
 }catch{
  if(routeGesture(a,elapsed)){
   if(!waiting)fileGesture(a,a.monitor,last,remaining)
  }else stopMonitor(a)
 }
}
function stopMonitor(a){
 const m=a?.monitor;
 if(!m)return;
 a.monitor=null;
 if(m.media){clearTimeout(m.timer);stopFile(m);return}
 if(!m.source)return;
 try{
  const ac=m.ac,t=ac.currentTime;
  ac.removeEventListener?.('statechange',m.state);
  if(ac.state!=='running'||document.hidden||!m.clean){
   m.source.stop();m.clean?.();return
  }
  if(m.holdAt!==undefined&&t<m.holdAt){
   m.gain.gain.cancelScheduledValues(t);
   m.source.stop();m.clean();return
  }
  m.gate.gain.cancelScheduledValues(t);
  m.gate.gain.setTargetAtTime(0,t,.0025);
  const end=Math.min(t+.016,m.until);m.source.stop(end)
 }catch{m.clean?.()}
}

function cancelDraw(){
 if(!drag)return;const id=drag.id;stopMonitor(drag);cancelAnimationFrame(drag.raf);drag=null;try{if(pad.hasPointerCapture(id))pad.releasePointerCapture(id)}catch(e){}pitchBoard();
}
function endRun(keepFrame=false){
 const prior=run;job++;stopFile(prior);
 if(animFrame)cancelAnimationFrame(animFrame);animFrame=0;
 for(const item of nodesOn){
  item.s.onended=null;
  try{let t=ctx.currentTime;item.g.gain.cancelScheduledValues(t);item.g.gain.setTargetAtTime(0,t,.004);item.s.stop(t+.022)}catch(e){}
 }
 nodesOn=[];run=null;if(!film.paused)film.pause();
 $('sampleWord').hidden=true;
 if(!keepFrame&&prior&&!prior.direct&&prior.speech&&!custom&&which>=0&&(prior.last>=0||G3&&!renderer)&&!document.hidden)drawMovie(timeMovie);
 $('cap').hidden=true;nodes.forEach(n=>n.classList.remove('saying'));
 $('screen').textContent='▶ 声つき';$('screen').setAttribute('aria-label','声つきで映像を再生');
}
function timed(fn,ms){
 let id;
 return Promise.race([Promise.resolve(fn),new Promise((_,reject)=>{id=setTimeout(()=>reject(new Error('timeout')),ms)})]).finally(()=>clearTimeout(id))
}
// Start the audio route in the same user gesture, before any scene load or await.
let preferMedia=false,priorSession;
const voicePlayer=$('voicePlayer');
function playbackSession(){
 try{
  const session=window.navigator?.audioSession;
  if(session&&session.type!=='playback'){
   if(priorSession===undefined)priorSession=session.type;
   session.type='playback'
  }
 }catch{}
}
function closeSound(restore=false){
 const old=ctx;
 ctx=null;
 if(old?.close&&old.state!=='closed')try{Promise.resolve(old.close()).catch(()=>{})}catch{}
 if(restore&&priorSession!==undefined){
  try{
   const session=window.navigator?.audioSession;
   if(session?.type==='playback')session.type=priorSession
  }catch{}
  priorSession=undefined
 }
}
function unlock(){
 playbackSession();
 try{
  if(!ctx||ctx.state==='closed'){
   const AC=window.AudioContext||window.webkitAudioContext;
   try{ctx=new AC({latencyHint:'interactive'})}catch(_){ctx=new AC()}
  }
  if(ctx.state!=='running')Promise.resolve(ctx.resume()).catch(()=>{});
  return ctx;
 }catch(e){return null}
}
function canPlayFile(){
 return typeof voicePlayer?.canPlayType==='function'&&typeof Blob==='function'&&typeof URL.createObjectURL==='function'
}
function stopFile(r){
 if(!r?.url)return;
 voicePlayer.onerror=null;
 voicePlayer.pause();
 try{voicePlayer.volume=1;voicePlayer.playbackRate=1}catch{}
 if('preservesPitch' in voicePlayer)voicePlayer.preservesPitch=true;
 if('webkitPreservesPitch' in voicePlayer)voicePlayer.webkitPreservesPitch=true;
 voicePlayer.removeAttribute('src');voicePlayer.load();
 URL.revokeObjectURL(r.url);r.url=null
}
// The second route uses native media playback. It receives the very same
// generated words, delays and optional breath in a single local PCM file.
function voiceWave(r){
 const count=Math.ceil(SR*r.until);
 if(!Number.isSafeInteger(count)||count<1||count>SR*15)throw Error('Unexpected phrase duration');
 const bytes=new ArrayBuffer(44+2*count),h=new DataView(bytes);
 const tag=(i,t)=>{for(const ch of t)h.setUint8(i++,ch.charCodeAt(0))};
 const u16=(i,x)=>h.setUint16(i,x,true),u32=(i,x)=>h.setUint32(i,x,true);
 tag(0,'RIFF');u32(4,36+count*2);tag(8,'WAVEfmt ');u32(16,16);
 u16(20,1);u16(22,1);u32(24,SR);u32(28,2*SR);u16(32,2);u16(34,16);
 tag(36,'data');u32(40,count*2);
 function insert(samples,time,volume,offset=0){
  const first=Math.round(offset*SR);
  let n=Math.round(time*SR);
  for(let i=first;i<samples.length&&n<count;i++,n++){
   const fade=offset?Math.min(1,(i-first)/(.008*SR)):1;
   if(n>=0)h.setInt16(44+2*n,Math.round(32767*lim(samples[i]*volume*fade,-1,1)),true)
  }
 }
 if(r.inhale)insert(r.inhale.data,r.inhale.when,r.inhale.gain,r.inhale.offset);
 for(const note of r.notes)insert(note.data,note.time,r.volume);
 return new Blob([bytes],{type:'audio/wav'})
}
function audioFailure(r){
 if(!r||r!==run||job!==r.token)return;
 const retry=!r.retried&&canPlayFile()&&!document.hidden;
 const next=r.media?'web':'file';
 endRun(true);closeSound();
 if(retry){
  play(r.kind,r.solo,r.take,r.follow,next,true);
  return
 }
 show();
 if(canPlayFile()){
  warn('声を再生できませんでした。「音を再試行」をタップしてください。');
  $('soundRoute').textContent='音を再試行';
  $('soundRoute').setAttribute('aria-label','音を再試行');
 }else warn('声を再生できませんでした。もう一度再生ボタンを押してください。');
 if(!exampleBox.hidden)$('demoInfo').textContent='再生できませんでした。声の例をもう一度押してください。';
 else msg('音声が止まりました。再生ボタンをタップしてください。')
}
function startWeb(r,ac){
 const node=(data,volume)=>{
  const buf=ac.createBuffer(1,data.length,SR);
  buf.getChannelData(0).set(data);
  const s=ac.createBufferSource(),g=ac.createGain();
  s.buffer=buf;g.gain.value=volume;s.connect(g);g.connect(ac.destination);
  nodesOn.push({s,g});return {s,g}
 };
 for(const n of r.notes){
  n.source=node(n.data,r.volume).s;
  if(r.follow)n.source.onended=()=>{
   if(run===r&&job===r.token&&r.endedAt===undefined)r.endedAt=ac.currentTime
  }
 }
 const breath=r.inhale?node(r.inhale.data,r.inhale.gain):null;
 // A heavy 3D update can consume one render quantum on an overloaded device.
 // Queue video lines a little earlier relative to their shared animation clock.
 r.begin=ac.currentTime+(r.video&&!custom&&drawCost>75?.08:.024);
 if(breath){
  const {when,offset}=r.inhale;
  if(offset>0){
   breath.g.gain.setValueAtTime?.(0,r.begin+when);
   breath.g.gain.linearRampToValueAtTime?.(r.inhale.gain,r.begin+when+.008)
  }
  breath.s.start(r.begin+when,offset)
 }
 for(const n of r.notes)n.source.start(r.begin+n.time)
}
function startFile(r){
 clearGuide();
 r.begin=0;
 r.url=URL.createObjectURL(voiceWave(r));
 voicePlayer.muted=false;
 voicePlayer.src=r.url;
 voicePlayer.onerror=()=>{if(voicePlayer.error&&voicePlayer.src===r.url)audioFailure(r)};
 return voicePlayer.play()
}
// Fallback for disabled WebGL. Same live geometry, voice clock and lens as the GPU.
function cpuRenderer(T,panel,w=480,h=270){
 const a=w*h,ctx=panel.getContext('2d',{alpha:false});
 const pixels=ctx.createImageData(w,h),out=pixels.data,linear=new Float32Array(a*3);
 const buffer=new Float32Array(a),lut=new Uint8ClampedArray(4096);
 for(let n=0;n<4096;n++){let z=n/4095;lut[n]=255*(z>.0031308?1.055*z**(1/2.4)-.055:z*12.92)}
 panel.width=w;panel.height=h;
 let v=new Float32Array(16384);
 return {render(scene,camera){
 const data=linear,z=buffer,c=scene.background;
 for(let i=0;i<a;i++){data[3*i]=c.r;data[3*i+1]=c.g;data[3*i+2]=c.b}
 z.fill(2);
 const view=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
const light=[],meshes=[],u=new T.Vector3(),f=new T.Vector3(),n=new T.Vector3();
scene.traverseVisible(o=>{
 if(o.isLight){const pos=o.getWorldPosition(new T.Vector3()),dir=o.isSpotLight?o.target.getWorldPosition(new T.Vector3()).sub(pos).normalize():null;light.push({p:pos,l:o,j:o.intensity/Math.PI,c:o.color,d:dir});if(o.isDirectionalLight)pos.normalize()}
 if(o.isMesh)meshes.push(o)
});
meshes.sort((a,b)=>+a.material.transparent- +b.material.transparent);
for(const o of meshes){
const m=o.material,g=o.geometry,pt=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,i=g.index?.array;
if(v.length<pt.count*6)v=new Float32Array(pt.count*6);
const nm=new T.Matrix3().getNormalMatrix(o.matrixWorld);
for(let j=0;j<pt.count;j++){
 const k=j*6;u.fromBufferAttribute(pt,j).applyMatrix4(o.matrixWorld);
 if(N)n.fromBufferAttribute(N,j).applyNormalMatrix(nm);
 let r=0,b=0,g0=0;
 if(m.isMeshBasicMaterial){r=b=g0=1}
 else for(let {l,p,c,j,d} of light){
 let val=0;if(l.isDirectionalLight)val=j*Math.max(0,n.dot(p));
 else if(l.isHemisphereLight){let g=l.groundColor;val=.5*j*(n.y+1);r+=g.r*(j-val);b+=g.b*(j-val);g0+=g.g*(j-val)}
 else{f.subVectors(p,u);let d2=f.lengthSq();f.normalize();val=j*Math.max(0,n.dot(f))/Math.max(.005,d2**(l.decay*.5))*Math.max(0,1-(d2/(l.distance*l.distance))**2)**2;
 if(d)val*=Math.min(1,Math.max(0,(-f.dot(d)-Math.cos(l.angle))*31))}
 r+=c.r*val;g0+=c.g*val;b+=c.b*val
 }
 u.applyMatrix4(view);
 v[k]=(u.x+1)*.5*w;v[k+1]=(1-u.y)*.5*h;v[k+2]=u.z;
 v[k+3]=r*m.color.r*(C?C.getX(j):1);v[k+4]=g0*m.color.g*(C?C.getY(j):1);v[k+5]=b*m.color.b*(C?C.getZ(j):1)
}
for(let j=g.drawRange.start,len=Math.min(j+g.drawRange.count,i?.length||pt.count);j<len;j+=3){
 let a=(i?i[j]:j)*6,b=(i?i[j+1]:j+1)*6,c=(i?i[j+2]:j+2)*6;
 let x=v[a],y=v[a+1],x1=v[b],y1=v[b+1],x2=v[c],y2=v[c+1],p=x1-x,q=x2-x,r=y1-y,s=y2-y,D=p*s-q*r;
 if(x<0&&x1<0&&x2<0||y<0&&y1<0&&y2<0||x>w&&x1>w&&x2>w||y>h&&y1>h&&y2>h||Math.abs(D)<1e-5||D>0&&m.side===T.FrontSide||D<0&&m.side===T.BackSide)continue;
 let xlo=Math.max(0,Math.floor(Math.min(x,x1,x2))),xhi=Math.min(w,Math.ceil(Math.max(x,x1,x2))),ylo=Math.max(0,Math.floor(Math.min(y,y1,y2))),yhi=Math.min(h,Math.ceil(Math.max(y,y1,y2)));
 for(let iy=ylo;iy<yhi;iy++)for(let ix=xlo;ix<xhi;ix++){
  const dx=ix+.5-x,dy=iy+.5-y,B=(s*dx-q*dy)/D,F=(p*dy-r*dx)/D,A=1-B-F;
  if(A<0||B<0||F<0)continue;let pix=iy*w+ix,Z=A*v[a+2]+B*v[b+2]+F*v[c+2];if((m.depthTest&&Z>z[pix])||Z<0||Z>1)continue;
  if(m.depthWrite)z[pix]=Z;let alpha=m.opacity;
  for(let k=0;k<3;k++){let h=pix*3+k;data[h]=data[h]*(1-alpha)+alpha*(v[a+3+k]*A+v[b+3+k]*B+v[c+3+k]*F)}
 }
}
}

 for(let i=0,j=0;i<a*3;i+=3,j+=4){
  out[j]=lut[Math.min(4095,data[i]*4095)|0];
  out[j+1]=lut[Math.min(4095,data[i+1]*4095)|0];
  out[j+2]=lut[Math.min(4095,data[i+2]*4095)|0];out[j+3]=255
 }
 ctx.putImageData(pixels,0,0)
 },getContext:()=>({isContextLost:()=>false}),dispose:()=>{}}
}
const cinema=$('cinema'),poster=$('cover');
let G3=null,renderer=null,stage3=null,lost=false,lastDraw=null,backup=null;
let drawCost=0;
let posterScene=-1,posterEpoch=0,awaitingStage=null,stageReady=null,stageFailed=false;
function releaseScene(){
 if(stage3)stage3.dispose();stage3=null;
 renderer?.renderLists?.dispose()
}
function dismissPoster(){
 posterEpoch++;posterScene=-1;poster.hidden=true;$('format2d').hidden=true
}
function stillForSample(){
 if(custom||which<0)return;
 mov.hidden=true;cinema.hidden=true;
 if(posterScene===which)return;
 dismissPoster();
 const id=posterScene=which,epoch=posterEpoch;
 const badge=$('format2d');
 badge.textContent=stageFailed?'映像を読み込めません':'準備中';badge.hidden=false;
 if(typeof Image!=='function')return;
 const still=new Image();
 const current=()=>epoch===posterEpoch&&which===id&&!custom;
 still.onload=()=>{
  if(!current())return;
  poster.getContext('2d').drawImage(still,0,0,poster.width,poster.height);
  poster.hidden=false;badge.hidden=!stageFailed
 };
 still.onerror=()=>{if(current())badge.textContent='映像を準備中'};
 still.src='./assets/scenes/start-'+id+'.webp'
}
function fallbackFrame(t,r){
 // Draw the same meshes, pose and camera on a separate canvas during GPU loss.
 if(!G3||stage3?.id!==which){stillForSample();return}
 try{
  if(!backup)backup=cpuRenderer(G3,mov);
  stage3.step(t,r);backup.render(stage3.scene,stage3.camera);
  mov.setAttribute('aria-label',scenes[which].desc);
  dismissPoster();cinema.hidden=true;mov.hidden=false
 }catch{stillForSample()}
}
function drawMovie(t,r=null){
 if(custom||which<0)return;
 lastDraw={t,r,id:which};
 if(!G3){stillForSample();return}
 try{
  if(stage3?.id!==which){
   releaseScene();stage3=buildSet(G3,which,reduced);
   cinema.setAttribute('aria-label',scenes[which].desc)
  }
  if(lost){fallbackFrame(t,r);return}
  if(!renderer){
   const opts={antialias:true,alpha:false,powerPreference:'default',preserveDrawingBuffer:false};
   let context;
   if(cinema.ownerDocument){
    try{context=cinema.getContext('webgl2',opts)||cinema.getContext('webgl',opts)}catch{context=null}
   }
   if(context===null)renderer=cpuRenderer(G3,cinema);
   else{
    renderer=new G3.WebGLRenderer({...opts,canvas:cinema,context});
    renderer.setPixelRatio(1);renderer.outputColorSpace=G3.SRGBColorSpace;
    renderer.setSize(896,504,false);
    cinema.addEventListener('webglcontextlost',e=>{
     e.preventDefault();lost=true;
     if(!custom&&lastDraw?.id===which)fallbackFrame(lastDraw.t,lastDraw.r)
    });
    cinema.addEventListener('webglcontextrestored',()=>{
     lost=false;if(!custom&&lastDraw?.id===which)drawMovie(lastDraw.t,lastDraw.r)
    })
   }
  }
  const beforeDraw=performance.now();
  stage3.step(t,r);renderer.render(stage3.scene,stage3.camera);
  drawCost=performance.now()-beforeDraw;
  if(renderer.getContext().isContextLost()){lost=true;fallbackFrame(t,r);return}
  dismissPoster();cinema.hidden=false;mov.hidden=true
 }catch(err){
  console.warn('3D playback',err);lost=true;fallbackFrame(t,r)
 }
}
function enableCinema(){
 if(!document.head)return;
 awaitingStage=new Promise(resolve=>stageReady=resolve);
 const failed=()=>{
  if(G3||stageFailed)return;
  stageFailed=true;stageReady(false);
  if(!custom){$('format2d').textContent='映像を読み込めません';$('format2d').hidden=false}
 };
 function ready(){
  if(window.THREE?.REVISION!=='160'){failed();return}
  G3=window.THREE;stageFailed=false;
  if(root.isConnected&&!custom&&lastDraw?.id===which)drawMovie(lastDraw.t,lastDraw.r);
  stageReady(true)
 }
 if(window.THREE?.REVISION==='160'){ready();return}
 const tag=document.createElement('script');
 tag.src='./vendor/three/three.min.js';
 tag.async=true;tag.onload=ready;
 tag.onerror=()=>{if(!root.isConnected||G3){failed();return}
  const other=document.createElement('script');other.src='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';other.crossOrigin='anonymous';other.onload=ready;other.onerror=failed;other.async=true;document.head.appendChild(other)
 };
 document.head.appendChild(tag)
}

function frame(t,pose=null){
 timeMovie=t;if(!custom)drawMovie(t,pose);
 let f=custom?t/Math.max(.01,custom.dur):t/Math.max(4.4,run?.until||0);
 $('bar').style.transform='scaleX('+lim(f)+')';
}
function tick(){
 if(!run)return;if(root.isConnected===false||document.hidden){endRun();return}
 const r=run;
 if(r.wait)return;
 const now=performance.now(),clock=r.media?voicePlayer:r.ac;
 // A slow display should not queue new 3D frames ahead of input and sound.
 const frameDelay=now-(r.lastTick??now);r.lastTick=now;
 if(frameDelay>100||drawCost>75)r.busyUntil=now+480;
 const busy=now<r.busyUntil;
 const finished=r.media&&voicePlayer.ended;
 if(r.speech&&!finished){
  if(!r.media&&clock.state!=='running'&&now-r.start>850){audioFailure(r);return}
  if(clock.currentTime===r.audioLast&&now-r.moved>1150){audioFailure(r);return}
  if(clock.currentTime!==r.audioLast){r.audioLast=clock.currentTime;r.moved=now}
 }
 const t=r.media?(finished?r.until:voicePlayer.currentTime):r.speech?heardTime(clock,r,now)-r.begin:(now-r.start)/1000;
 const pose=voicePose(r.notes,t);if(which>=0&&r.video&&r.speech)pose.acting=performanceAt(r.notes,t);
 const index=pose.word,frac=pose.phase,tm=Math.max(0,t);
 if(r.video){
  if(custom)frame(film.currentTime);
  else if(tm>0&&t<r.until&&(index!==r.last||Math.abs(timeMovie-tm)>(busy?.05:.014)))frame(tm,pose);
 }else if(r.direct){
  if(index!==r.last){
   $('sampleWord').hidden=index<0;
   if(index>=0){$('sampleWord').textContent=W[index]+(index===2?'!':'');$('sampleWord').style.color=colors[index]}
  }
 }else if(!custom&&(index>=0||r.last>=0)&&(r.last!==index||index>=0&&Math.abs(t-r.drawn)>.014)){
  // A word preview moves just the speaker's mouth on the current still.
  if(!busy||r.last!==index||Math.abs(t-r.drawn)>.1){
   drawMovie(timeMovie,pose);r.drawn=t
  }
 }
 if(index!==r.last){
  r.last=index;nodes.forEach((node,i)=>node.classList.toggle('saying',index===i));
  $('cap').hidden=!r.video||index<0;
  if(index>=0){$('cap').textContent=W[index]+(index===2?'!':'');$('cap').style.color=colors[index]}
  pitchBoard(index,frac);
 }else if(index>=0)pitchBoard(index,frac);
 // The media clock can reach the duration before buffered audio has left the device.
 // Wait for the end event so short syllables are not cut off by clearing src.
 const complete=r.media?finished:t>=r.until;
 if(r.follow&&complete){
  if(!r.media&&clock.state!=='running'){audioFailure(r);return}
  if(r.media&&r.endedAt===undefined)r.endedAt=now/1000;
  const afterWord=r.media?now/1000-r.endedAt:Math.min(t-r.until,clock.currentTime-r.endedAt);
  if(r.endedAt!==undefined&&afterWord>=.28){
   if(run===r&&r.token===job&&!document.hidden&&edit===-1&&parts.every(Boolean)){
    play('full');return
   }
   endRun();show();return
  }
  if(r.endedAt===undefined&&t>r.until+1.15){
   endRun();show();msg('「通して聞く」で、映像と一緒に再生できます。');return
  }
  animFrame=requestAnimationFrame(tick);return
 }
 if(complete||(!r.speech&&custom&&film.ended)){
  if(r.video&&!custom)frame(Math.max(4.4,r.until),pose);
  endRun();show();planGuide();
  if((r.kind==='scene'||r.kind==='example')&&exampleBox.hidden)msg('上下で高さを変え、左右に速く払うと強い声に。');
  if(r.take&&!exampleBox.hidden)$('demoInfo').textContent=titleOf(r.take)+'　もう一度押すと聞き直せます';
  if(r.kind==='full'&&r.take)msg('パネルをなぞって、1語ずつ声を作れます。');
  else if(r.kind==='full'&&study)msg('「見本」と「自分」で聞き比べ。単語を押すと描き直せます。');
  else if(r.kind==='full')msg(custom?'声の入りをずらして、もう一度聞けます。':'単語をタップすると、その声だけ直せます。');
  return;
 }
 animFrame=requestAnimationFrame(tick);
}
async function play(kind,solo=-1,take=null,follow=false,route='auto',retried=false){
 cancelDraw();endRun();warn();
 let direct=kind==='example'||(kind==='demo'&&$('direct').checked);
 const token=job,speech=kind!=='watch';
 let video=kind==='full'||kind==='scene'||kind==='watch'||(kind==='demo'&&!direct);
 const media=speech&&canPlayFile()&&(route==='file'||route==='auto'&&preferMedia);
 if(media)playbackSession();
 const ac=speech&&!media?unlock():null;
 const r=run={kind,take,solo,follow,token,speech,video,direct,media,ac,retried,wait:true,last:-2,notes:[],until:0,drawn:-1};
 if(speech&&!media&&!ac){audioFailure(r);return}
 if(video)requestCinema();
 if(direct&&!cinemaRequested)stillForSample();
 const line=take?toDemo(take):parts;
 // Tracing changes the actual recorded words. Its cue still belongs to the
 // example, so the reaction and the edit begin on the same frame.
 const cueTake=kind==='full'&&!custom&&!take&&study?study:take;
 const plan=planLine(which,line,cueTake);
 let lead=video&&speech?(custom?Math.min(.65,+cue.value):plan.lead):0;
 const filmFrom=custom&&kind==='full'?Math.max(0,+cue.value-lead):0;
 show();
 if(take&&!exampleBox.hidden)$('demoInfo').textContent='再生中　'+titleOf(take);
 if(video&&!custom){
  // On a scene switch change() has already painted this exact first frame.
  if(!lastDraw||lastDraw.id!==which||lastDraw.t!==0||lastDraw.r||timeMovie!==0||lost)frame(0);
  if(!G3&&awaitingStage){
   if(!stageFailed)try{await timed(awaitingStage,1800)}catch{}
   if(token!==job)return;
   if(!G3){
    if(!speech){endRun();show();warn('映像を準備できませんでした。');return}
    // A missing 3D scene must not prevent an audition.
    video=r.video=false;direct=r.direct=true;lead=0;
    warn('映像を準備できないため、声だけ再生します。');show()
   }
  }
 }
 if(video&&custom){
  $('format2d').hidden=true;film.muted=true;film.playsInline=true;
  try{
   if(Math.abs(film.currentTime-filmFrom)>.003){shieldFilm(filmFrom);film.currentTime=filmFrom}
   await timed(film.play(),5000);
  }catch(e){if(token===job){endRun();show();warn('動画の再生に失敗しました。別の動画を選ぶか「お題へ」で戻ってください。')}return}
  if(token!==job){if(!run||!run.video)film.pause();return}
 }
 if(ac&&ac.state!=='running'){
  try{await timed(ac.resume(),1050)}catch{}
  if(token!==job)return;
  if(ac.state!=='running'){audioFailure(r);return}
 }
 try{
  const intake=speech&&solo===-1?inhale(roleIndex(),line[0]):null;
  const before=intake?intake.length/SR+.035:0;
  let cur=video?lead:before;
  r.volume=.79*(plan.weight||1);
  if(speech)for(let i=0;i<3;i++)if(line[i]&&(solo===-1||solo===i)){
   const p=line[i],data=p.data?.sync?.role!==roleIndex()?makeVoice(i,p,roleIndex()):p.data;
   const dur=data.length/SR;
   r.notes.push({i,time:cur,dur,data,curve:p.curve,env:lipTrack(data)});cur+=dur+(solo<0&&i<2?plan.gaps[i]:0)
  }
  if(speech&&!r.notes.length)throw Error('No voice');
  if(custom&&video&&speech){
   const lag=lim(film.currentTime-filmFrom,0,lead);
   for(const note of r.notes)note.time-=lag;cur-=lag
  }
  if(intake&&r.notes[0]?.i===0){
   const offset=Math.max(0,before-r.notes[0].time);
   if(offset<before-.103)r.inhale={data:intake,when:Math.max(0,r.notes[0].time-before),offset,gain:offset?.54:.79*(.52+.35*voiceLevel(line[0]))}
  }
  r.until=Math.max(cur+(speech&&video&&which>=0?.56:0),video?(custom?Math.max(.03,custom.dur-filmFrom):4.4):0);
  if(kind==='full'&&custom)r.until=Math.max(cur,Math.min(r.until,cur+.6));
  if(speech){
   if(media){
    await timed(startFile(r),2200);
    if(token!==job)return;
   }else startWeb(r,ac);
   preferMedia=media;
  }
  r.start=r.moved=performance.now();r.wait=false;
  if(kind==='full')msg(take?'映像に合わせて見本の声を再生中':'映像に合わせて作った声を再生中');
  else if(kind==='scene')msg('見本の声が映像に合わせて流れます。');
  else if(kind==='example')msg('見本の声を再生中');
  show();tick()
 }catch(e){if(token===job)audioFailure(r)}
}
function commitPart(p){
 if(edit<0||!p)return;
 endRun();warn();
 const i=edit;
 saved.push({i,part:parts[i]});if(saved.length>24)saved.shift();
 p.fx=readEffects();
 if(!Number.isFinite(p.energy))p.energy=+$('force').value/100;
 p.data=makeVoice(i,p,roleIndex());parts[i]=p;
 setWord(parts.indexOf(null));show();
 if(edit<0){msg(W[i]+' を試聴中　このあと映像と一緒に再生');play('one',i,null,true);return}
 msg(W[i]+'　'+p.dur.toFixed(2)+'秒'+(study?' ・ 強さ '+Math.round(100*p.energy):'')+'　次は「'+W[edit]+'」');
 play('one',i);
}
function fresh(){
 cancelDraw();endRun();parts=[null,null,null];saved=[];study=null;setWord(0);warn();show();msg('上下で高さを変え、左右に速く払うと強い声に。');
}
// Maintain the timer independently of pointermove, including a stationary press.
// Instantaneous feedback follows the most recent movement. The final word
// retains the strongest deliberate movement, even when the finger rests later.
function monitorMotion(a,ms){
 const pts=a.pts,last=pts.at(-1);
 if(!last||drag!==a)return;
 const age=Math.max(0,ms-last.t);
 if(age>180)a.energy=0;
 else{
  if(a.lastRead!==last||a.countRead!==pts.length){
   a.currentPeak=horizontalPower(pts,a.w);a.lastRead=last;a.countRead=pts.length
  }
  a.energy=a.currentPeak*(1-smooth(22,180,age))
 }
 updateMonitor(a)
}
function drawMeter(a){
 const last=a.pts.at(-1),ms=Math.max(last.t,(performance.now()-a.started)*a.rate);
 monitorMotion(a,ms);
 const meter=$('now'),level=last.y/a.h;
 const levelNow=a.currentPeak??0;
 const force=a.energy>.73?'強め':a.energy>.31?'普通':'弱め';
 const goal=typeof study!=='undefined'&&study?.words?.[edit]?.[0];
 const pitch=level<.33?'高め':level>.67?'低め':'中間';
 const label=ms<minVoiceMs&&!a.moved?'長押し中':ms>=maxVoiceMs?'最長 1.36秒':voiceSeconds(ms).toFixed(2)+'秒';
 meter.textContent=goal?(ms>=1000*goal?'離す':((goal-ms/1000)/a.rate).toFixed(2)+'秒')+'・強さ '+Math.round(100*levelNow)+' / '+52:W[edit]+' '+pitch+'・'+force+' '+label;
 meter.style.setProperty('--progress',lim(ms/(goal?goal*1000:maxVoiceMs)));
 return ms;
}
function correctDelayedLift(a){
 if(!a.frameGap||a.pts.length<4)return;
 const pts=a.pts.filter(p=>!p.synthetic),last=pts.at(-1),prev=pts.at(-2),first=pts[0];
 if(pts.length<4||!last.interrupted||last.t-prev.t<44*a.rate)return;
 const [dur,...ys]=study.words[edit],goal=dur*1000;
 if(!(prev.t<goal&&goal<last.t&&last.t-goal<=420*a.rate))return;
 const width=last.x-first.x,dx=prev.x-first.x;
 // The finger must have been moving steadily toward the end of the path
 // before the stalled frame. A hold, reversal or missed target is left alone.
 if(width<.09*a.w||dx<.12*width||prev.t<.13*goal||width-dx<.008*a.w)return;
 if(Math.abs(width/a.w-(.035+.52*powerSpan(goal)))>.075||
    Math.abs(1-last.y/a.h-ys[2])>.09)return;
 const estimate=prev.t*width/dx;
 if(Math.abs(estimate-goal)>16+.06*goal||estimate<=prev.t)return;
 for(let i=1;i<pts.length-1;i++){
  const p=pts[i];
  if(Math.abs((p.x-first.x)/width-p.t/estimate)>.11||p.x<pts[i-1].x-.018*a.w)return
 }
 const trail=pts.filter(p=>p.t>=prev.t-110&&p!==last);
 if(trail.length>1&&prev.t-trail[0].t>48&&(prev.x-trail[0].x)<.02*width)return;
 pts[pts.length-1]={...last,t:estimate};
 a.freeMs=last.t;a.pts=pts
}
function scheduleDraw(a){
 if(a.raf)return;
 a.raf=requestAnimationFrame(()=>{
  a.raf=0;
  if(drag!==a)return;
  if(document.hidden||root.isConnected===false){cancelDraw();return}
  const frameTime=performance.now();
  if(frameTime-(a.frameAt??a.started)>46){a.frameGap=true;a.gapEnded=frameTime}
  a.frameAt=frameTime;
  if(a.dirty||typeof study!=='undefined'&&study&&drag&&a.pts.at(-1).t<maxVoiceMs&&(performance.now()-a.started)*a.rate<maxVoiceMs){a.dirty=false;pitchBoard()}
  else if(drawMeter(a)>=maxVoiceMs)return;
  scheduleDraw(a)
 });
}
function point(e){
 const a=drag,r=a.rect,l=a.pts.at(-1);
 if(!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return false;
 const delta=e.timeStamp-a.stamp,elapsed=(Number.isFinite(delta)&&delta>0?delta:performance.now()-a.started)*a.rate;
 const p={x:lim(e.clientX-r.left,0,r.width),y:lim(e.clientY-r.top,0,r.height),t:l?Math.max(l.t,elapsed):0};
 // Keep a held note steady until motion resumes, even when no events were sent.
 if(l&&p.t-l.t>42*a.rate){
  const now=performance.now();
  if(now-(a.frameAt??a.started)>46||now-(a.gapEnded??-Infinity)<32){
   p.interrupted=true;a.frameGap=true
  }
 }
 if(l&&p.t-l.t>80&&p.y!==l.y&&!p.interrupted)a.pts.push({...l,t:p.t-32,synthetic:true});
 if(!l||p.x!==l.x||p.y!==l.y||p.t>l.t)a.pts.push(p);
 const first=a.pts[0];
 if(Math.hypot(p.x-first.x,p.y-first.y)>=travelThreshold(a.w,a.h))a.moved=true;
 return true;
}
pad.addEventListener('pointerdown',e=>{
 if(!exampleBox.hidden||drag||e.isPrimary===false||e.button>0||edit<0||document.hidden)return;
 if(!pad.clientWidth||!pad.clientHeight||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;
 const started=performance.now();
 e.preventDefault();endRun(true);
 if(!fileSelected())unlock();
 else playbackSession();
 show();warn();
 const r=pad.getBoundingClientRect();
 if(r.width<1||r.height<1)return;

 drag={id:e.pointerId,pts:[],rect:r,w:r.width,h:r.height,started,stamp:e.timeStamp,raf:0,moved:false,
       rate:typeof study!=='undefined'&&study&&$('halfTime').checked?.5:1,energy:0,version:inputSource(),sourceChosen:+$('baseTake').value>=0,live:!!$('liveVoice').checked};
 try{pad.setPointerCapture(e.pointerId)}catch(err){}
 point(e);startMonitor(drag);$('now').classList.toggle('below',drag.pts[0].y<r.height*.4);
 pitchBoard();scheduleDraw(drag);
});
pad.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.pts.length>1900)drag.pts=drag.pts.filter((p,i)=>i===drag.pts.length-1||i%2===0);
 if(typeof e.getCoalescedEvents==='function'){try{for(const q of e.getCoalescedEvents()||[])point(q)}catch(_){}}
 point(e);monitorMotion(drag,drag.pts.at(-1).t);drag.dirty=true;scheduleDraw(drag);
});
pad.addEventListener('pointerleave',e=>{
 if(drag&&drag.id===e.pointerId&&!pad.hasPointerCapture?.(e.pointerId))cancelDraw()
});
pad.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(document.hidden||!point(e)){cancelDraw();return}
 const a=drag;stopMonitor(a);drag=null;cancelAnimationFrame(a.raf);
 if(a.fileWorked&&!fileSelected()){preferMedia=true;closeSound()}
 if(!fileSelected())unlock();
 if(typeof study!=='undefined'&&study&&$('alignLength').checked)correctDelayedLift(a);
 const p=stroke(a.pts,a.w,a.h,true);
 if(p){
  const old=parts[edit];p.model=old?.model;p.gap=edit&&$('pauseTime').dataset?.edited==='1'?+$('pauseTime').value:old?.gap??(edit?study?.gaps?.[edit-1]:undefined);
  if(a.sourceChosen)p.source=a.version;else p.lineSource=a.version;
  // Timing assistance uses the selected actor's example without importing its waveform.
  if(typeof study!=='undefined'&&study&&$('alignLength').checked){
   const original=study.words[edit][0];
   if(Math.abs(p.dur-original)<=.016+.06*original){p.freeDur=a.freeMs?voiceSeconds(a.freeMs):p.dur;p.dur=original}
  }
  commitPart(p)
 }
 else {msg('少しなぞるか、0.19秒以上押してください。');pitchBoard()}
});
for(const ev of ['pointercancel','lostpointercapture'])pad.addEventListener(ev,e=>{if(drag&&drag.id===e.pointerId){cancelDraw();msg('操作を中断しました。同じ単語から続けられます。')}});
nodes.forEach((el,i)=>el.addEventListener('click',()=>{
 if(el.disabled)return;
 cancelDraw();endRun();setWord(i);show();msg('「'+W[i]+'」を'+(parts[i]?'描き直せます。':'なぞるか、長押ししてください。'));
 if(parts[i])play('one',i);
}));
$('undo').onclick=()=>{
 if(!saved.length)return;cancelDraw();endRun();warn();const q=saved.pop();
 if(q.line)parts=q.line.slice();else parts[q.i]=q.part;
 if('study' in q)study=q.study;

 setWord(q.i);show();msg('1つ前の声に戻しました。');
};
$('redo').onclick=fresh;
function currentTake(){
 const takes=scenes[roleIndex()].takes;
 return !exampleBox.hidden&&takes.includes(selectedTake)?selectedTake:study&&takes.includes(study)?study:takes[0]
}
function playScene(){
 if(!exampleBox.hidden){
  const take=currentTake();selectTake(take);play('scene',-1,take);return
 }
 if(parts.some(Boolean)){play('full');return}
 play(custom?'full':'scene',-1,currentTake())
}
function quickVoice(route='auto'){
 const mine=exampleBox.hidden&&parts.some(Boolean);
 play(mine?'part':'example',-1,mine?null:currentTake(),false,route)
}
$('soundRoute').onclick=()=>{
 const useFile=!preferMedia;
 cancelDraw();endRun(true);clearGuide();closeSound();
 preferMedia=useFile;
 quickVoice(useFile?'file':'web');
};
$('listen').onclick=()=>{
 if(run&&(run.kind!=='one'||run.follow)){endRun();show();msg('再生を止めました。');return}
 if(parts.every(Boolean)){setWord(-1);play('full')}else quickVoice();
};
$('screen').onclick=()=>{
 if(run&&(run.video||run.follow)){
  endRun();show();msg('再生を止めました。');
  if(!exampleBox.hidden)$('demoInfo').textContent='声の例を選ぶと再生します'
 }else playScene()
};
function help(open){
 if(open&&!exampleBox.hidden)examplesOpen(false);
 if(open&&!$('playlist').hidden)choose(false);
 cancelDraw();endRun();$('guide').hidden=!open;$('how').setAttribute('aria-expanded',String(open));show();
}
$('how').onclick=()=>help($('guide').hidden);
$('closeHelp').onclick=()=>help(false);
$('pd').oninput=()=>{$('ds').textContent=(+$('pd').value).toFixed(2)+'秒'};
$('pauseTime').oninput=()=>{if($('pauseTime').dataset)$('pauseTime').dataset.edited='1';$('pauseValue').textContent=(+$('pauseTime').value).toFixed(2)+'秒'};
$('fill').onclick=()=>{
 cancelDraw();if(edit<0)return;
 const prior=parts[edit],levels=[0,1,2].map(j=>+$('p'+j).value);
 const samePitch=prior&&levels.every((v,j)=>v===Math.round(100*at(prior.curve,j*.5)));
 const curve=samePitch?prior.curve.slice():levels.map(v=>v/100);
 const source=+$('baseTake').value;
 commitPart({dur:+$('pd').value,curve,source:source<0?undefined:source,lineSource:inputSource(),gap:edit?+$('pauseTime').value:undefined,model:prior?.model})
};
// Keep the last decoded frame of an earlier seek or a different file off screen.
let filmEpoch=0;
function shieldFilm(target){
 const epoch=++filmEpoch,owner=custom;
 if(!owner)return;
 film.style.opacity='0';
 const valid=()=>epoch===filmEpoch&&custom===owner&&film.src===owner.url&&(!film.currentSrc||film.currentSrc===owner.url);
 const showFrame=()=>{
  if(!valid()||film.seeking||film.readyState<2||film.paused&&Math.abs(film.currentTime-target)>.22&&!film.ended)return;
  film.style.opacity='1';film.onloadeddata=film.onseeked=film.onplaying=null;
 };
 const submit=()=>{
  if(!valid()||film.seeking||film.readyState<2)return;
  if(typeof film.requestVideoFrameCallback!=='function'||film.paused){showFrame();return}
  film.requestVideoFrameCallback((_,meta)=>{
   if(!valid())return;
   if(Math.abs(meta.mediaTime-film.currentTime)<.22||Math.abs(meta.mediaTime-target)<.12)showFrame();
   else if(!film.paused)submit()
  });
 };
 film.onloadeddata=film.onseeked=film.onplaying=submit;
}
function detachVideo(){
 filmEpoch++;film.onloadeddata=film.onseeked=film.onplaying=null;film.style.opacity='0';film.onloadedmetadata=null;film.onerror=null;film.pause();film.removeAttribute('src');film.load();
 if(custom)URL.revokeObjectURL(custom.url);
 custom=null;film.hidden=true;mov.hidden=true;
}
function change(i,auto=true){
 clearGuide();selectTake(null);
 if(!exampleBox.hidden)examplesOpen(false);
 if(!$('playlist').hidden)choose(false);
 if(mov.getAttribute('aria-label')!=='お題のアニメ')remember();
 loadId++;cancelDraw();endRun();if(custom)detachVideo();
 which=i;prevScene=i;mov.setAttribute('aria-label',scenes[i].desc);
 const restore=cache.get(i);fresh();
 if(restore){parts=restore.parts.slice();saved=restore.saved.slice();study=restore.study||null;setWord(restore.edit);show();if(parts.some(Boolean))msg('このお題の声を残してあります。')}
 frame(0);if(auto)playScene();
}
$('next').onclick=()=>{
 const direct=!exampleBox.hidden&&$('direct').checked;
 if(direct)exampleBox.hidden=true;
 change((which+1)%scenes.length,!direct);
 if(direct)examplesOpen(true)
};
$('back').onclick=()=>change(prevScene);
$('pick').onclick=()=>{if(!exampleBox.hidden)examplesOpen(false);if(!$('playlist').hidden)choose(false);cancelDraw();endRun();show();loadId++;$('file').value='';$('file').click()};
$('file').onchange=()=>{
 const file=$('file').files[0];if(!file)return;if(!file.size&&file.size===0){warn('空の動画は開けません。別の動画を選んでください。');return}
 const id=++loadId,probe=document.createElement('video'),url=URL.createObjectURL(file);
 probe.muted=true;probe.playsInline=true;probe.preload='metadata';warn();msg('動画を端末で開いています…');
 let done=false;
 const finish=ok=>{
  if(done)return;done=true;clearTimeout(timeout);probe.onloadedmetadata=null;probe.onerror=null;probe.removeAttribute('src');probe.load();
  if(id!==loadId||!ok){URL.revokeObjectURL(url);if(id===loadId){warn('この動画を開けません。別の動画を選んでください。');msg('今の声は残っています。')}return}
  if(!exampleBox.hidden)examplesOpen(false);remember();cancelDraw();endRun();if(custom)detachVideo();which=-1;custom={name:file.name,dur:duration,url,role:prevScene};
  cue.max=String(Math.max(0,duration-.05));cue.value=String(Math.min(1.5,duration*.32));cueText();
  dismissPoster();cinema.hidden=true;mov.hidden=true;shieldFilm(0);film.hidden=false;releaseScene();film.muted=true;film.playsInline=true;
  film.onerror=()=>{if(!custom||custom.url!==url)return;endRun();show();warn('この動画は再生できません。「お題へ」で戻れます。')};
  film.onloadedmetadata=()=>{if(!custom||custom.url!==url)return;frame(0);play('watch')};
  fresh();film.src=url;film.load();
 };
 let duration=0;const timeout=setTimeout(()=>finish(false),16000);
 probe.onloadedmetadata=()=>{duration=probe.duration;finish(Number.isFinite(duration)&&duration>.05&&probe.videoWidth>0)};
 probe.onerror=()=>finish(false);probe.src=url;probe.load();
};
function cueText(){$('cueOut').textContent=(+cue.value).toFixed(2)+'秒'}
cue.oninput=()=>{
 if(!custom)return;cancelDraw();endRun();cueText();show();
 try{if(Math.abs(film.currentTime-(+cue.value))>.003){shieldFilm(+cue.value);film.currentTime=+cue.value}frame(+cue.value)}catch(e){}
 msg('この場面で「Oh」が始まります。');
};
function out(){const interrupted=run&&run.follow;cancelDraw();endRun();clearGuide();closeSound(true);show();if(interrupted)msg('「通して聞く」で映像を再生できます。');if(!exampleBox.hidden)$('demoInfo').textContent='声の例を選ぶと再生します';else if(!interrupted)msg('再生ボタンかスワイプで声を聞けます。')}
window.addEventListener('blur',()=>{if(run&&run.follow)out();else cancelDraw()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)out();else if(!custom&&!run)drawMovie(timeMovie)});
window.addEventListener('pagehide',out);window.addEventListener('pageshow',()=>{if(!custom&&!run)drawMovie(timeMovie)});
if(window.ResizeObserver){const observer=new ResizeObserver(()=>{
 if(drag){
  const r=pad.getBoundingClientRect();
  if(Math.abs(r.width-drag.w)>.5||Math.abs(r.height-drag.h)>.5)cancelDraw()
 }
 pitchBoard()
});observer.observe(pad)}
else window.addEventListener('resize',()=>{cancelDraw();pitchBoard()});
function firstVisit(){
 const hash=window.location?.hash||'';
 if(['#voices','#emotions'].includes(hash)||/^#practice-[FM][1-4][ab]$/.test(hash)){
  $('direct').checked=true;change(0,false);examplesOpen(true);
 }else{
  requestCinema();change(0,false);
 }
}
firstVisit();
if(root.ownerDocument)document.getElementById('boot')?.remove();
if(root.ownerDocument){
 const panel=$('studio'),shell=$('gameShell'),state=$('studioState'),canvas=$('orbitCanvas'),select=$('modelChoice'),clock=$('studioTime'),zoom=$('magnify');
 const animals=[0,1,2,3,4,5,6,7,8],animalNames=['猫','牛','カニ','クジラ','ウサギ3匹','走るおすし','おばけ','恐竜の赤ちゃん','サッカーボール'];
 const companions=['ケーキ','ベル','アイス','','帽子','皿','','殻',''];
 let withContext=false,fraction=1,pins=false;
 const people=['パティシエ','牧場主','アイスを持つ旅行者','船長','マジシャン','箸を持つお客さん','懐中電灯を持つ住人','探検家','実況アナウンサー'];
 const notes=['前脚の肩、肘、手首と肉球。ケーキを表示すると、触れる瞬間を確認できます。','踏ん張る間の4本のひづめと、浮いてからの脚の動き。','アイスを受ける左右のハサミと、交互に地面を押す8本の脚。','背中から尾に伝わる曲がり方。下から見ると、左右の尾びれが見えます。','3匹が出てくる順番と、つばに前足を置く位置。','皿を走り抜けるときの膝と、靴底の前後に注目してください。','斜め下から口と布の境目を確認できます。','「殻を表示」で卵の中が透けます。割れる前の姿勢と、頭を出す順番を確認できます。','直撃する1.49秒前後の回転と、ぶつかった後の形の変化。'];
 let view=null,painter=null,T=null,tab=0,id=0,other=false,props=true,yaw=0,pitch=0,speed=.25,raf=0,running=false,t=0,prev=0,waiting=0;
 const points=new Map();
 const pressed=(el,on)=>$(el).setAttribute('aria-pressed',String(on));
 function stop(){running=false;$('modelPlay').textContent='再生'}
 function render(now){
  raf=0;
  if(panel.hidden||!view||document.hidden)return;
  if(running){
   t+=Math.max(0,Math.min(.125,(now-prev)*.001))*speed;prev=now;
   if(t>=+clock.max){t=+clock.max;stop()}
  }
  try{
   view.pose(t);view.orbit(yaw,pitch,+zoom.value);
   painter.render(view.scene,view.camera);
   clock.value=t;$('modelSec').textContent=t.toFixed(2)+'秒';state.hidden=true;
   if(running)request()
  }catch(e){stop();state.hidden=false;state.textContent='表示できませんでした。別のモデルをお試しください。';console.warn(e)}
 }
 function request(){if(!raf&&!panel.hidden)raf=requestAnimationFrame(render)}
 function reset(){
  yaw=tab===0?(other?-.3:id===5?.56:id===6?.92:id===2?.28:-.36):tab===3?[.16,-.21,0,.52,.26,-.21,.29,.32,.18][id]:.21;
  pitch=tab===0?.137:tab===3?.098:.038;
  zoom.value=1;request()
 }
 function rebuild(restart){
  if(!T||panel.hidden)return;
  stop();points.clear();
  const animal=tab===3;
  const list=animal?animals:people.map((_,i)=>i);
  if(!list.includes(id))id=0;
  const arr=list.map(j=>new Option(('0'+(j+1)).slice(-2)+'　'+(animal?animalNames[j]:people[j]),String(j)));
  select.replaceChildren(...arr);select.value=id;
  for(let i=0;i<5;i++)pressed('part'+i,i===tab);
  const tool=[2,5,6].includes(id)&&!other;
  if(restart){fraction=1;pins=false;withContext=false}
  $('held').hidden=animal?!companions[id]:tab>=3||!tool;
  $('modelStudy').hidden=tab!==0||!tool;
  $('held').textContent=animal?companions[id]+(withContext?'を隠す':'を表示'):props?'小物あり':'小物なし';pressed('held',animal?withContext:props);
  $('otherSide').hidden=tab>1;pressed('otherSide',other);
  $('otherSide').textContent=other?'元の手へ':'反対の手';
  $('modelNote').textContent=animal?notes[id]:tab===4?'目元と唇、あごの動きを確認できます。横や後ろに回すと耳や髪の生え際も見られます。':tab===2?'肩、肘、手首の動きと、声の例に合わせた口の形を無音で確認できます。':tab===1?'肘を曲げた時の袖と、手首から指先までの向きを確認できます。':other?'反対側の手です。腕の動きは「腕・肩」で確認できます。':id===2?'コーンの傾きと太さに合わせた握り方。小物を隠すと指の内側も見えます。':id===5?'下の箸を薬指で支え、上の箸を人差し指と中指で動かします。':id===6?'懐中電灯の柄を包む指と、その反対側から支える親指。':'手を開いた時の指の間隔と、指を曲げた時の節や爪の向き。';
  if(!view||restart){
   const bounds=animal?[[0,4.4,1.23],[.2,2.91,1.317],[0,4.4,1.92],[.73,3.46,2.04],[1.06,4.37,3.1],[0,3.68,2.267],[1.045,4.4,2.94],[0,2.38,1.49]][id]:null;
   const [start,end,still]=bounds||[0,4.4,[2.51,1.98,1.117,1.97,1.53,1.15,1.033,2.76,1.49][id]];
   clock.min=start;clock.max=end;t=still;clock.value=t;$('modelSec').textContent=t.toFixed(2)+'秒';
   view?.dispose();view=modelPreview(T,id)
  }
  if(tab!==0||!tool){fraction=1;pins=false}
  view.select(tab,other,props,withContext);syncStudy();reset()
 }
 function syncStudy(){
  if(!view)return;
  ['unfold','midGrip','fullGrip'].forEach((key,i)=>pressed(key,fraction===i*.5));
  pressed('pins',pins);view.study(fraction,pins);
  if(!$('modelStudy').hidden)$('modelNote').textContent=pins?
   '緑の点は、指が道具を支える位置です。小物を隠しても確認できます。':
   '握りを3段階で比べられます。「握る」がゲーム中の姿勢です。「接点」で指の支え方を確認できます。';
  request()
 }
 ['unfold','midGrip','fullGrip'].forEach((key,i)=>$(key).onclick=()=>{fraction=.5*i;syncStudy()});
 $('pins').onclick=()=>{pins=!pins;syncStudy()};
 function openStudio(){
  requestCinema();
  if(!panel.hidden)return;
  cancelDraw();endRun();stop();shell.hidden=true;panel.hidden=false;state.hidden=false;
  state.textContent='モデルを準備しています';
  id=Math.max(0,which);tab=0;props=true;other=false;
  window.scrollTo(0,0);$('exitStudio').focus({preventScroll:true});
  let retries=0;
  function ready(){
   if(panel.hidden)return;
   if(!G3){
    if(++retries<120){waiting=setTimeout(ready,100);return}
    state.textContent='3Dの読み込みに失敗しました。ページを再読み込みしてください。';return
   }
   T=G3;
   if(!painter){
    const opts={alpha:false,antialias:true,powerPreference:'low-power'};
    const gl=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts);
    if(gl){
     painter=new T.WebGLRenderer({...opts,canvas,context:gl});painter.setSize(896,896,false);
    }else painter=cpuRenderer(T,canvas,592,592)
   }
   rebuild(true)
  }
  ready()
 }
 function closeStudio(){
  if(panel.hidden)return;stop();clearTimeout(waiting);cancelAnimationFrame(raf);raf=0;
  points.clear();panel.hidden=true;view?.dispose();view=null;painter?.renderLists?.dispose();
  shell.hidden=false;show();pitchBoard();if(!custom)drawMovie(timeMovie);
  if(location.hash==='#models'){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
  $('models').focus({preventScroll:true});window.scrollTo(0,0)
 }
 $('models').onclick=openStudio;$('exitStudio').onclick=closeStudio;
 for(let i=0;i<5;i++)$('part'+i).onclick=()=>{
  const restart=(tab===3)!==(i===3);
  other=other&&i<2;tab=i;rebuild(restart)
 };
 for(let i=0;i<5;i++)$('orbit'+i).onclick=()=>{
  if(i===4)return reset();
  yaw=[0,Math.PI/2,Math.PI,0][i];pitch=i===3?-1.552:0;request()
 };
 $('held').onclick=()=>{if(tab===3)withContext=!withContext;else props=!props;rebuild(false)};
 $('otherSide').onclick=()=>{other=!other;rebuild(false)};
 select.onchange=()=>{id=+select.value;rebuild(true)};
 for(const side of [-1,1])$(side<0?'modelPrev':'modelNext').onclick=()=>{
  const n=select.options.length;if(!n)return;
  select.selectedIndex=(select.selectedIndex+side+n)%n;select.onchange()
 };
 $('motionSpeed').onclick=()=>{speed=speed===.25?.5:speed===.5?1:.25;$('motionSpeed').textContent=speed+'×'};
 $('modelPlay').onclick=()=>{
  if(!view)return;
  if(running){stop();return}
  if(t>=+clock.max-.002)t=+clock.min;
  prev=performance.now();running=true;$('modelPlay').textContent='停止';request()
 };
 clock.oninput=()=>{stop();t=+clock.value;request()};zoom.oninput=request;
 const dist=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)};
 canvas.onpointerdown=e=>{
  if(points.size>=2)return;
  canvas.setPointerCapture(e.pointerId);
  points.set(e.pointerId,{x:e.clientX,y:e.clientY})
 };
 canvas.onpointermove=e=>{
  const p=points.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,dual=points.size===2,old=dual?dist():1;
  p.x=e.clientX;p.y=e.clientY;
  if(dual)zoom.value=lim(+zoom.value*dist()/Math.max(old,1),.6,3.5);
  else{const scale=5.1/Math.max(80,canvas.clientWidth);yaw-=dx*scale;pitch=lim(pitch+dy*scale,-1.565,1.565)}
  request()
 };
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>points.delete(e.pointerId);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();state.textContent='3Dの復帰を待っています';state.hidden=false});
 canvas.addEventListener('webglcontextrestored',request);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){points.clear();stop()}else request()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeStudio()});
 window.addEventListener('hashchange',()=>{
  if(location.hash==='#models')openStudio();
  else{closeStudio();if(['#voices','#emotions'].includes(location.hash)&&!custom){$('direct').checked=true;examplesOpen(true)}}
 });
 if(location.hash==='#models')openStudio()
}

})();
