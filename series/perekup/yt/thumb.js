const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve(__dirname,'scene.html'));await p.evaluate(()=>document.fonts.ready);
await p.evaluate(()=>{
 FRAME=10;let s=`<defs><radialGradient id="rg" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#FFD23F"/><stop offset=".6" stop-color="#FF8A3A"/><stop offset="1" stop-color="#C62828"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#rg)"/>`;
 for(let i=0;i<24;i++){const a=i/24*Math.PI*2;s+=`<path d="M960,560 L${960+Math.cos(a)*1800},${560+Math.sin(a)*1800} L${960+Math.cos(a+.1)*1800},${560+Math.sin(a+.1)*1800}Z" fill="#fff" opacity=".12"/>`}
 s+=carHD({x:1400,y:960,s:.95,model:'f150',col:'#2A4A78',outline:1,smoke:1});
 s+=burst(1690,690,260,.7,'#FFD23F')+smokeCol(1700,740,0.6,9,90);
 s+=sparkPlug(1020,520,40,1.8);
 s+=bills(1750,470,1.5,4,2);
 s+=hero({x:380,y:1050,s:2.25,pose:'up',mouth:'shock',look:[10,-8],t:1,bob:0});
 s+=`<g transform="translate(1240,200)">${txt(0,0,'$2,000',{size:200,weight:900,fill:'#fff',stroke:'#000',sw:30})}</g><g transform="translate(1240,395)">${txt(0,0,'→ ???',{size:200,weight:900,fill:'#5AE07A',stroke:'#000',sw:30})}</g>`;
 s+=`<g transform="translate(1380,1010) rotate(-3)"><rect x="-340" y="-70" width="680" height="120" rx="20" fill="#E5262E" stroke="#000" stroke-width="10"/><text y="22" font-family="Inter" font-weight="900" font-size="72" fill="#fff" text-anchor="middle">19 DAYS FLIPPING</text></g>`;
 document.getElementById('root').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${DEFS}${s}</svg>`;
});
await p.screenshot({path:process.argv[2],type:'png'});await b.close();})();
