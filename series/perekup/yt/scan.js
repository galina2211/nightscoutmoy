const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve(__dirname,'scene.html'));await p.evaluate(()=>document.fonts.ready);
const total=await p.evaluate(()=>window.TOTAL);let bad=[];
for(let t=0;t<total;t+=0.25){const r=await p.evaluate(t=>{try{window.draw(t);return document.getElementById('root').innerHTML.includes('NaN')?'NaN':null}catch(e){return 'ERR '+e.message}},t);if(r)bad.push([t,r])}
console.log('bad',bad.length,JSON.stringify(bad.slice(0,15)));await b.close();})();
