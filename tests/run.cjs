'use strict';
const {execFileSync}=require('node:child_process');
const path=require('node:path');
for(const test of ['check','frames','swipe','sync','render-path','monitor','simulate','reproduce','late-lift','output','gesture-audio','continuous','captions','slow-start','pad']){
 console.log('Testing',test);
 execFileSync(process.execPath,[path.join(__dirname,test+'.cjs')],{stdio:'inherit'})
}
