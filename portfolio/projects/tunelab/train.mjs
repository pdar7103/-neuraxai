export function experiment(rows){
const labels=['Billing','Technical','Sales','Account'], tokens=s=>s.toLowerCase().match(/[a-z0-9]+/g)||[];
const vocab=[...new Set(rows.filter(r=>r.split!=='test').flatMap(r=>tokens(r.text)))].sort();
const n=vocab.length,H=12;let seed=42;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let A=Array.from({length:H},()=>Array.from({length:n},()=> (rnd()-.5)*.2)), B=Array.from({length:4},()=>Array.from({length:H},()=> (rnd()-.5)*.2)), a=Array(H).fill(0),b=Array(4).fill(0);
const features=s=>{let ts=new Set(tokens(s));return vocab.map(w=>+ts.has(w))};
function forward(s,m){let x=features(s),h=m.A.map((r,i)=>Math.tanh(r.reduce((z,w,j)=>z+w*x[j],m.a[i]))),z=m.B.map((r,i)=>r.reduce((v,w,j)=>v+w*h[j],m.b[i])),max=Math.max(...z),p=z.map(v=>Math.exp(v-max)),sum=p.reduce((a,b)=>a+b);return{x,h,p:p.map(v=>v/sum)}}
const model=()=>({A,B,a,b}),snapshot=()=>JSON.parse(JSON.stringify(model()));
function fit(rs,epochs,lr){let curve=[];for(let ep=0;ep<epochs;ep++){let loss=0;for(let r of rs){let {x,h,p}=forward(r.text,model()),dz=p.map((v,i)=>v-(i===r.y?1:0)),dh=h.map((v,j)=>(1-v*v)*dz.reduce((s,d,i)=>s+d*B[i][j],0));loss-=Math.log(Math.max(p[r.y],1e-12));for(let i=0;i<4;i++){b[i]-=lr*dz[i];for(let j=0;j<H;j++)B[i][j]-=lr*dz[i]*h[j]}for(let j=0;j<H;j++){a[j]-=lr*dh[j];for(let k=0;k<n;k++)A[j][k]-=lr*dh[j]*x[k]}}if(ep%10===0||ep===epochs-1)curve.push({epoch:ep+1,loss:loss/rs.length})}return curve}
const baseCurve=fit(rows.filter(r=>r.split==='base'),80,.08),base=snapshot();
const adaptCurve=fit(rows.filter(r=>r.split==='adapt'),60,.04),tuned=snapshot();
function evaluate(m,split){let predictions=rows.filter(r=>r.split===split).map(r=>{let p=forward(r.text,m).p,idx=p.indexOf(Math.max(...p));return{text:r.text,expected:r.label,predicted:labels[idx],correct:idx===r.y}});return{correct:predictions.filter(r=>r.correct).length,total:predictions.length,predictions}}
return{labels,vocab,base,tuned,baseCurve,adaptCurve,metrics:{before:evaluate(base,'test'),after:evaluate(tuned,'test'),baseBefore:evaluate(base,'base'),baseAfter:evaluate(tuned,'base')},parameters:H*n+H+4*H+4,seed:42}}

import {readFileSync,writeFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('./dataset.json',import.meta.url),'utf8'));const result=experiment(rows);writeFileSync(new URL('./model.json',import.meta.url),JSON.stringify(result,null,2));console.log(result.metrics.before.correct,result.metrics.after.correct);
