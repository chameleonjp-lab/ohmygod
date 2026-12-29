'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.existsSync(path.join(__dirname,'load.cjs'))?require('./load.cjs'):fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const start=html.indexOf('let padDots='),end=html.indexOf('function pitchBoard(',start);
assert(start>0&&end>start);
const grid=Function('pen','Path2D',html.slice(start,end)+';return drawPadDots');
const paths=[],rects=[];
class Path{
 constructor(){this.points=[]}
 rect(...args){this.points.push(args)}
}
const pen={fill:path=>paths.push(path),fillRect:(...p)=>rects.push(p)};
const draw=grid(pen,Path),fallback=grid(pen,undefined);
let frames=0;
for(const [w,h] of [[371,197],[371,197],[289,150],[367,150],[367,194],[371,197]]){
 rects.length=0;fallback(w,h);
 const old=paths.at(-1);
 draw(w,h);const current=paths.at(-1);
 assert.deepEqual(current.points,rects);assert(rects.length>0);
 if(w===371&&h===197)assert.equal(rects.length,171);
 if(old)assert.equal(old===current,frames===1);
 for(let i=0;i<59;i++){draw(w,h);assert.equal(paths.at(-1),current)}
 frames++;
}
assert.equal(new Set(paths).size,5);
console.log({paints:paths.length,builds:new Set(paths).size,fallbacks:frames});
