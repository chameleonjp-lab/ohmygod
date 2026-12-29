'use strict';
// Delayed paint on the initial down must not count as physical hold time.
// Use the actual listeners and preserve the finger's own timestamps.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const shared=fs.readFileSync(path.join(__dirname,'output.cjs'),'utf8').split('(async()=>{')[0];
const {open}=Function('require','__dirname',shared+'return {open}')(require,__dirname);
const u=open(),{el,tick,state,starts,event}=u;
const pad=el('pad'),capture=pad.setPointerCapture.bind(pad);
el('liveVoice').checked=true;
let delayed=0,taps=0,holds=0,moves=0;
pad.setPointerCapture=id=>{capture(id);tick(delayed)};
const point=(type,t,x=.16)=>event(type,x,.4,0,{timeStamp:10000+t});
for(let i=0;i<9;i++){
 if(i){el('next').click();tick(10)}
 el('hear').click();el('direct').checked=true;
 for(const opt of el('samples').children){
  if(el('lessons').hidden)el('hear').click();
  opt.click();tick(6);el('traceSample').click();
  for(const block of [.198,.251,.402,.672]){
   delayed=block;
   for(const kind of ['up','cancel']){
    const n=starts.length;
    point('down',0);
    assert.equal(starts.length,n,'voice started while processing touch down');
    tick(.006);
    point(kind,47);
    assert.equal(starts.length,n,'short tap or cancel leaked a syllable');
    assert(!state().drag&&!state().run&&!state().parts.some(Boolean));taps++
   }
   const n=starts.length;
   point('down',0);tick(.006);tick(.03);
   assert.equal(starts.length,n+1);point('cancel',block*1000+36);holds++;
   point('down',0);point('move',53,.8);
   assert.equal(starts.length,n+2);point('cancel',88);moves++
  }
  el('hear').click()
 }
 el('hear').click()
}
console.log({taps,holds,moves});
