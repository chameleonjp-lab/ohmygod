'use strict';
// Read the same ordered scripts as the page, including all nine voice banks.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../dist',f),'utf8');
const html=read('index.html');
const scripts=Array.from(html.matchAll(/<script defer src="\.\/(.+?)"><\/script>/g),m=>m[1]);
assert.equal(scripts.length,10);
assert.equal(scripts.pop(),'js/game.js');
const bank=scripts.map((p,k)=>{
 assert.equal(p,'assets/audio/actor-'+(k+1)+'.js');
 const data=read(p);new Function(data);return data
}).join('\n');
const source=read('js/game.js');
new Function(source);
assert(html.includes('href="https://chameleonjp.com/ohmygod/"'));
assert(html.includes('href="./css/game.css"')&&read('css/game.css').includes('#omgplay'));
assert(html.includes('<title>Oh My God</title>'));
module.exports=html.slice(html.indexOf('<body>'))+'\n<script>\n'+source.replace('"use strict";','"use strict";\n'+bank)+'\n</script>';
