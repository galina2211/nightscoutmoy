const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/nightscoutmoy/series/perekup/render/ep26/scene.html');await p.evaluate(()=>document.fonts.ready);
const tot=await p.evaluate(()=>window.TOTAL);let bad=0;
for(let t=0;t<tot;t+=0.25){const r=await p.evaluate(t=>{try{window.draw(t);return document.body.innerHTML.includes('NaN')?'NaN':'ok'}catch(e){return 'ERR '+e.message}},t);if(r!=='ok'){bad++;if(bad<6)console.log(t,r)}}
console.log('bad',bad,errs.slice(0,3));
const ts=[0.3,1,3,5,7,9.5,11,14,16,18,21,23,26,29,32,35,38,40];
for(const t of ts){await p.evaluate(t=>window.draw(t),t);await p.screenshot({path:`/tmp/claude-0/s/409969616839/scratchpad/p26/f${String(t).padStart(2,'0')}.jpg`,type:'jpeg',quality:60});}
await b.close()})();
