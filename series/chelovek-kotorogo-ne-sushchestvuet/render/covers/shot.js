const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'scene.html'));await p.evaluate(()=>document.fonts.ready);
for(const n of [2,3,4,5]){await p.evaluate(t=>window.draw(t),n+0.5);await p.screenshot({path:path.join(process.argv[2],`oblozhka_seriya_${n}.png`)});}
if(errs.length)console.log(errs);await b.close();})();
