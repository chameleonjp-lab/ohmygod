'use strict';
const {open,choose,input,html}=require('./reproduce.cjs');
let words=0;
for(const mode of ['stall','hold','off','no-stall','reverse']){
 const ui=open(html,402,874,'#voices');
 for(let i=0;i<4;i++){
  const demo=choose(ui,i);
  for(let k=0;k<3;k++){input(ui,demo,k,mode);words++}
 }
}
console.log({words,conditions:5});
