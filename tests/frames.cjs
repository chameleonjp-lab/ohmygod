'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=require('./load.cjs');
const mock=fs.readFileSync(path.join(__dirname,'simulate.cjs'),'utf8').split(' function swipe(')[0].split('async function simulate(html,width=402,height=874,direct=false){')[1];
assert(!/function art\s*\(|\bart\(thumb/.test(html));
const boot=Function('html','width','height','direct','images','scripts',mock
 .replace('ctx,picks,timeMovie','ctx,picks,timeMovie,posterEpoch,posterScene,lastDraw,stage3,stageFailed')
 .replace('const state=new Function',`win.MockImage=class{constructor(){images.push(this)}};
 doc.head={appendChild:e=>scripts.push(e)};
 js='const Image=window.MockImage;'+js;
 const state=new Function`)+
 'return {el,state,tick,win,ev,doc,starts}');
const settle=()=>new Promise(r=>setImmediate(r));
(async()=>{
 const images=[],scripts=[];
 const {el,state,tick,win,ev,starts}=boot(html,402,874,true,images,scripts);
 const cover=el('cover'),movie=el('movie'),cinema=el('cinema'),film=el('film');
 let revealed=[];
 cover.getContext=()=>({drawImage:img=>revealed.push(img.src)});
 for(let i=0;i<19;i++){
  const j=i%9;
  assert.equal(state().which,j);assert.equal(state().posterScene,j);
  assert.equal(images.at(-1).src,'./assets/scenes/start-'+j+'.webp');
  assert(fs.existsSync(path.join(__dirname,'../dist',images.at(-1).src)));
  assert(cover.hidden&&movie.hidden&&cinema.hidden);assert(!el('format2d').hidden);
  if(!i){images[0].onload();assert(!cover.hidden)}
  if(i<18)el('next').click()
 }
 for(const img of images.slice(0,-1).reverse()){img.onload();img.onerror()}
 assert(cover.hidden);assert.equal(revealed.length,1);
 images.at(-1).onload();assert(!cover.hidden);assert.equal(revealed.length,2);
 el('direct').checked=false;el('samples').children[0].click();
 assert(state().run?.wait);assert.equal(starts.length,0);
 el('next').click();assert.equal(state().which,1);assert(state().run?.wait);
 const old=images.at(-1);
 assert.equal(scripts.length,1);
 let renders=0;
 win.THREE={...require('../dist/vendor/three/three.min.js'),WebGLRenderer:class {
  setPixelRatio(){}setSize(){}render(){renders++}getContext(){return {isContextLost:()=>false}}
 }};
 scripts[0].onload();await settle();
 assert(renders>0);assert(!state().run.wait);assert.equal(state().run.kind,'scene');
 assert.equal(state().stage3.id,1);assert.equal(state().lastDraw.t,0);
 assert.equal(starts.length,3);assert(state().run.notes.every(n=>n.env.sync.role===1)); // only the new speaker
 old.onload();assert(cover.hidden&&!cinema.hidden&&movie.hidden);assert.equal(revealed.length,2);
 tick(.2);ev.pagehide();assert(!state().run);ev.pageshow();
 const calls=[];film.requestVideoFrameCallback=f=>calls.push(f);
 const select=name=>{el('file').files=[{size:111,name}];el('file').onchange()};
 select('first.mov');await settle();
 assert.equal(film.style.opacity,'0');assert(!film.hidden&&cover.hidden&&movie.hidden&&cinema.hidden);
 film.readyState=2;film.seeking=false;film.currentSrc=film.src;film.onloadeddata();
 assert.equal(calls.length,1);tick(.2);select('second.mov');await settle();
 assert.notEqual(film.currentSrc,film.src);
 film.onplaying();assert.equal(calls.length,1);
 calls[0](0,{mediaTime:0});assert.equal(film.style.opacity,'0');
 film.currentSrc=film.src;film.onloadeddata();
 assert.equal(calls.length,2);calls[1](0,{mediaTime:7});assert.equal(film.style.opacity,'0');
 calls[2](0,{mediaTime:film.currentTime});assert.equal(film.style.opacity,'1');
 const seek=t=>{el('cue').value=String(t);el('cue').oninput()};
 seek(4);const first=film.onseeked;seek(2);
 first();assert.equal(film.style.opacity,'0');
 film.seeking=true;film.onseeked();assert.equal(film.style.opacity,'0');
 film.seeking=false;film.onseeked();assert.equal(film.style.opacity,'1');
 seek(3);const stale=film.onseeked;el('back').click();stale();old.onload();
 assert(film.hidden&&!cinema.hidden&&cover.hidden&&movie.hidden);assert.equal(film.style.opacity,'0');
 assert.equal(state().stage3.id,1);
 const tags=[],img=[],error=boot(html,390,844,false,img,tags);
 tags[0].onerror();tags[1].onerror();await settle();
 assert(!error.state().run&&error.state().stageFailed);
 error.el('screen').click();await settle();
 assert(error.state().run.direct&&!error.el('alert').hidden&&error.el('movie').hidden);
 assert.equal(error.starts.length,3);
 error.el('hear').click();error.el('direct').checked=true;error.el('samples').children[0].click();
 assert.equal(error.starts.length,6);
 console.log({scenes:9,covers:images.length,stale:images.length-1,renders,videoSwitch:true,seek:true,loadFailure:true});
})().catch(e=>{console.error(e);process.exitCode=1});
