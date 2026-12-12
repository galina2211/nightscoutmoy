// ===== DEAL 1: Civic =====
const CIV={model:'civic',col:'#B8BEC8',outline:1,shine:.8};
function stage(g,t,o){let s=o.bg||bgSuburb({});
 if(o.car)s+=carHD({x:o.carX??1440,y:GR_+10,s:o.carS??.9,...o.car});
 s+=hero({x:o.hx??380,y:GR_+30,s:1.25,pose:o.hp||'idle',talk:o.ht,mouth:o.hm,t:g,look:[12,0]});
 if(o.other)s+=mk(o.other,{x:o.ox??780,y:GR_+30,s:1.25,flip:1,pose:o.op||'idle',talk:o.ot,mouth:o.om,t:g,look:[-12,0]});
 return s}
function oilCap(x,y,s,clean,k){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="150" fill="#2A2E36" ${OL(8)}/><circle r="104" fill="#3A3E48" ${OL(6)}/><rect x="-56" y="-26" width="112" height="52" rx="14" fill="#E8C14E" ${OL(6)}/>${txt(0,12,'OIL',{size:34,weight:900,fill:K})}<g transform="translate(260,0)"><rect x="-90" y="-130" width="180" height="260" rx="20" fill="#B8BEC8" ${OL(7)}/><path d="M-70,0 H70" stroke="#6A6E78" stroke-width="6"/><rect x="-60" y="10" width="120" height="100" rx="10" fill="${clean?'#D9A43B':'#B89A74'}" ${OL(5)}/>${clean?'':`<ellipse cx="0" cy="12" rx="52" ry="14" fill="#E8DCC0" ${OL(4)}/>`}</g></g>`}
function titleDoc(x,y,s,k){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-210,-150,420,300,'#F6F1DC',OL(8),12)}${txt(0,-100,'CERTIFICATE OF TITLE',{size:28,weight:900,fill:'#3A5A98'})}${R_(-170,-62,200,18,'#C9C3A8')}${txt(-170,-6,'OWNER:',{size:24,weight:800,anchor:'start',fill:'#555'})}${txt(-60,-6,'DAVID MILLER',{size:30,weight:900,anchor:'start',fill:K})}${R_(-170,26,340,16,'#D8D2B8')}${R_(-170,56,260,16,'#D8D2B8')}<g transform="translate(150,96) rotate(-12)">${R_(-70,-30,140,60,'none',`stroke="#3E8E4A" stroke-width="6"`,10)}${txt(0,12,'CLEAN',{size:34,weight:900,fill:'#3E8E4A'})}</g></g>`}
function idCard(x,y,s,k){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-170,-100,340,200,'#E8F0FA',OL(7),14)}${R_(-150,-76,100,120,'#F2C9A5',OL(5),8)}${txt(-30,-40,'DRIVER LICENSE',{size:20,weight:800,anchor:'start',fill:'#3A5A98'})}${txt(-30,0,'DAVID MILLER',{size:26,weight:900,anchor:'start',fill:K})}${R_(-30,24,150,12,'#C9CED6')}</g>`}
function coldEngine(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-210,-130,420,260,'#4A4E58',OL(8),20)}${R_(-150,-80,300,160,'#8A9098',OL(6),14)}${[0,1,2,3].map(i=>`<circle cx="${-100+i*66}" cy="-12" r="22" fill="#5A606C" ${OL(5)}/>`).join('')}${[...Array(6)].map((_,i)=>{const k=((t*.8+i/6)%1);return `<text x="${-170+i*68}" y="${-170-k*30}" font-size="46" opacity="${1-k}" text-anchor="middle">❄</text>`}).join('')}<g transform="translate(260,-20)">${R_(-30,-90,60,180,'#fff',OL(6),30)}${R_(-14,-20,28,100,'#5AB4FF')}</g></g>`}
function obd(x,y,s,code,k){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-170,-130,340,260,'#2A2E36',OL(8),26)}${R_(-136,-100,272,120,'#0E3A2A',OL(5),10)}${txt(0,-40,code,{size:62,weight:900,fill:'#6FFFB0',family:'monospace'})}${txt(0,2,'CAT EFFICIENCY',{size:24,weight:800,fill:'#6FFFB0',family:'monospace'})}${[0,1,2].map(i=>`<circle cx="${-70+i*70}" cy="76" r="22" fill="${['#E04A3A','#FFD23F','#5AE07A'][i]}" ${OL(5)}/>`).join('')}</g>`}
function steering(x,y,s,shake){return `<g transform="translate(${x},${y}) rotate(${shake}) scale(${s})"><circle r="150" fill="none" stroke="#2A2E36" stroke-width="34"/><circle r="150" fill="none" stroke="${K}" stroke-width="42" opacity=".25"/><circle r="40" fill="#2A2E36" ${OL(6)}/><path d="M-150,0 H150 M0,40 V150" stroke="#2A2E36" stroke-width="26"/></g>`}
function o2sensor(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-24" y="-130" width="48" height="190" rx="10" fill="#9AA3B5" ${OL(6)}/><rect x="-36" y="50" width="72" height="30" fill="#6A6E78" ${OL(5)}/><rect x="-16" y="80" width="32" height="50" fill="#C9CED6" ${OL(5)}/><path d="M0,-130 q-40,-60 -90,-40" stroke="${K}" stroke-width="12" fill="none"/></g>`}
function notif(x,y,s,name,msg,k){const e=easeOut(k);return `<g opacity="${clamp(k*4)}" transform="translate(${x},${y+lerp(40,0,e)}) scale(${s})">${R_(-150,-34,300,68,'#fff',OL(4),16)}<circle cx="-118" cy="0" r="20" fill="#2A6AD8"/>${txt(-82,-4,name,{size:19,weight:900,anchor:'start',fill:K})}${txt(-82,22,msg,{size:17,weight:600,anchor:'start',fill:'#555'})}</g>`}
const lineBlock=(x,y,items,t0,g)=>items.map((it,i)=>{const k=easeOut((g-t0-i*0.9)/0.35);return `<g opacity="${clamp(k*3)}" transform="translate(${x+lerp(-60,0,k)},${y+i*104})">${R_(0,-44,640,88,'#0E1224',OL(5),22)}${txt(24,12,it[0],{size:40,weight:900,anchor:'start'})}${checkMark(590,0,.5,clamp((g-t0-i*0.9-.3)/0.3))}</g>`}).join('');
grp([
[T.d1,(t,g)=>{let s=bgSuburb({});s+=carHD({x:1440,y:GR_+10,s:.9,...CIV});
 s+=hero({x:640,y:GR_+30,s:1.3,pose:'phone',talk:tk('d1',g),t:g,look:[8,-4],hold:`<g transform="rotate(-8)">${R_(-26,-70,52,100,'#16131b','',8)}${R_(-20,-62,40,84,'#9CC8F0','',4)}</g>`});
 s+=`<g opacity="${prog(t,0.3,0.8)}">`+phone(1080,420,1.1,listing('2006 Honda Civic','$2,000',['Clean title','Runs perfect','Cash only']),-4)+`</g>`;
 return {svg:s,cam:zoom(t,8,1,1.06,960,520),fixed:HUD(g)+chapter(t,0.2,'1','2006 HONDA CIVIC · $2,000',4.2)}}],
[T.dave,(t,g)=>({svg:stage(g,t,{car:CIV,other:DAVE,ot:tk('dave',g),hp:'idle',hm:'smile',op:'shrug'}),cam:zoom(t,6,1,1.07,960,600),fixed:HUD(g)+lower(t,0.2,'DAVE','Seller · "one and a half owners"')})],
[T.chkintro,(t,g)=>{let s=stage(g,t,{car:CIV,hp:'point',ht:tk('chkintro',g)});
 return {svg:s,cam:zoom(t,6,1,1.08,960,600),fixed:HUD(g)+lineBlock(1180,260,[['Oil cap'],['Title'],['Cold start'],['Scanner']],T.chk1-0.2,g).replace(/translate\((\d+),/,'translate(1000,')}}],
[T.chk1,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+oilCap(560,500,1.3,1,t)+stamp(t,0.6,'CLEAN ✓','#5AE07A',1300,760,120,-3),fixed:HUD(g)+chapter(t,0.0,'1','CHECK 1 · OIL CAP',1.1)})],
[T.chk2,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+titleDoc(600,520,1.7,1)+idCard(1380,520,1.5,1)+`<g opacity="${prog(t,.5,.9)}"><path d="M900,520 L1080,520" stroke="#5AE07A" stroke-width="16" stroke-linecap="round"/>${txt(990,480,'=',{size:90,weight:900,fill:'#5AE07A'})}</g>`+stamp(t,0.7,'NAMES MATCH','#5AE07A',960,860,90,-2),fixed:HUD(g)+chapter(t,0.0,'1','CHECK 2 · TITLE',1.0)})],
[T.chk3,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+coldEngine(960,500,2,t)+stamp(t,0.4,'COLD = HONEST','#7FD6FF',960,860,90,-2),fixed:HUD(g)+chapter(t,0.0,'1','CHECK 3 · COLD START',1.0)})],
[T.chk4,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+obd(960,500,2.2,t>0.8?'P0420':'----')+stamp(t,0.9,'$20 SCANNER','#FFD23F',960,860,90,-2),fixed:HUD(g)+chapter(t,0.0,'1','CHECK 4 · OBD SCANNER',1.0)})],
[T.testdrive,(t,g)=>{const sh=t>3?Math.sin(t*60)*6:0;let s=bgRoadScene(t,{sp:420})+carHD({x:960,y:GR_+40+(t>3?Math.sin(t*50)*3:0),s:.95,...CIV,spin:t*14});
 s+=`<g opacity=".95">${steering(1620,330,.9,sh)}</g>`;
 return {svg:s,cam:zoom(t,6,1,1.05),fixed:HUD(g)+(t>3?stamp(t,3.1,'BRAKES SHAKE!','#FF5A4E',960,260,100,-3)+stamp(t,4.4,'+$90 PROBLEM','#FFD23F',960,380,70,-2):'')}}],
[T.code,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+obd(700,520,2.2,'P0420')+tag(1400,500,'$400 FIX','#FF5A4E',-4,1.2,'#fff',420,64)+`<g transform="translate(1400,720)">${txt(0,0,'...now Dave\'s problem',{size:44,weight:800})}</g>`,cam:zoom(t,5,1,1.05,960,540),fixed:HUD(g)})],
[T.neg1,(t,g)=>({svg:stage(g,t,{car:CIV,other:DAVE,ht:tk('neg1',g),hp:'point',hm:undefined})+tag(960,300,'$1,500 CASH','#5AE07A',-3,1,K,520,60),cam:zoom(t,3.5,1,1.06,960,600),fixed:HUD(g)})],
[T.neg2,(t,g)=>({svg:stage(g,t,{car:CIV,other:DAVE,ot:tk('neg2',g),hp:'hip',om:'shock',op:'up'})+bubble(780,430,'I just changed the oil!',{w:440,size:36,dir:1}),cam:zoom(t,3,1,1.07,960,600),fixed:HUD(g)})],
[T.neg3,(t,g)=>({svg:stage(g,t,{car:CIV,other:DAVE,ht:tk('neg3',g),hp:'give',om:'sad'})+tag(960,300,'TODAY','#FFD23F',-3,1,K,360,64),cam:zoom(t,3.5,1,1.05,960,600),fixed:HUD(g)})],
[T.sold1,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+`<g transform="translate(0,0)">${handShake(960,500,1.6,prog(t,0,.8))}</g>`+bills(960,860,1.6,5,1.4);
 return {svg:s,cam:zoom(t,3.6,1,1.04),fixed:HUD(g)+stamp(t,0.9,'SOLD!','#5AE07A',960,230,150,-4)}}],
[T.cash1,(t,g)=>{let s=stage(g,t,{car:CIV,other:DAVE,hp:'up',hm:'grin',op:'shrug',om:'sad'});
 return {svg:s,cam:zoom(t,3,1,1.06,960,600),fixed:HUD(g)+tag(960,260,'$500 OFF · 30 SEC','#5AE07A',-3,1,K,640,56)}}],
[T.fixintro,(t,g)=>{let s=bgShop();s+=carHD({x:1300,y:GR_+10,s:.9,...CIV});
 s+=`<g transform="translate(480,430)">${R_(-250,-150,500,300,'#0E1224',OL(8),20)}${R_(-232,-132,464,200,'#222',OL(4),8)}<path d="M-60,-100 L90,-34 L-60,32Z" fill="#FF3A3A"/>${txt(0,110,'"FIX CAT CONVERTER"',{size:32,weight:800})}${txt(0,148,'10:04',{size:24,weight:700,fill:'#9FB4D8'})}</g>`;
 s+=hero({x:640,y:GR_+30,s:1.25,pose:'point',talk:tk(['fixintro'],g),t:g,look:[8,0]});
 return {svg:s,cam:zoom(t,8,1,1.05),fixed:HUD(g)+tag(1000,200,'SHOP QUOTE: $400','#FF5A4E',-3,1,'#fff',560,50)}}],
[T.fix,(t,g)=>{let s=bgShop();s+=carHD({x:1300,y:GR_+10,s:.9,...CIV});
 s+=hero({x:640,y:GR_+30,s:1.25,pose:'give',talk:tk('fix',g),t:g,look:[16,0]});
 s+=o2sensor(1000+Math.sin(t*3)*0,420+Math.sin(t*2)*6,1.4,20);
 return {svg:s,cam:zoom(t,6,1,1.06,960,560),fixed:HUD(g)+tag(1000,210,'O2 SENSOR  $45','#5AE07A',-3,1,K,560,52)}}],
[T.detail,(t,g)=>{const k=prog(t,1.0,4.0);let s=bgShop();s+=carHD({x:1300,y:GR_+10,s:.9,...CIV,shine:k});
 s+=`<g transform="translate(480,430)">${R_(-250,-170,500,340,'#0E1224',OL(8),20)}${['Headlight restore','Deep clean','Air freshener'].map((l,i)=>{const kk=clamp((t-0.8-i*1.1)/0.4);return `<g opacity="${kk}">${txt(-210,-70+i*90,l,{size:36,weight:800,anchor:'start'})}${checkMark(190,-80+i*90,.4,kk)}</g>`}).join('')}</g>`;
 s+=hero({x:760,y:GR_+30,s:1.2,pose:'hold',t:g,talk:tk('detail',g),look:[10,0]});
 return {svg:s,cam:zoom(t,8,1,1.06,960,560),fixed:HUD(g)+tag(1010,210,'−$205','#FF5A4E',-3,1,'#fff',300,64)}}],
[T.photo,(t,g)=>{let s=bgSuburb({dusk:1});s+=carHD({x:1250,y:GR_+10,s:.92,...CIV,shine:1.2});
 s+=hero({x:520,y:GR_+30,s:1.25,pose:'phone',talk:tk('photo',g),t:g,look:[10,-4]});
 s+=`<g opacity="${Math.max(0,1-((t*1.3)%1)*3)*0.5}"><rect width="1920" height="1080" fill="#fff"/></g>`;
 return {svg:s,cam:zoom(t,6,1,1.05,960,560),fixed:HUD(g)+tag(960,200,'GOLDEN HOUR = +$1,500','#FFD23F',-2,1,K,780,52)}}],
[T.ping,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+phone(960,560,1.45,`${R_(-154,-312,308,624,'#EEF2F8','',32)}${txt(0,-262,'Messages',{size:34,weight:900,fill:K})}`+[0,1,2,3,4].map(i=>notif(0,-150+i*100,.95,['Mike','Sandra','Luis','Kayla','Tom'][i],['Still available?','Is it clean title?','$2,500 cash today','Can you ship it?','Interested!!'][i],(t-i*.35)/.4)).join(''));
 return {svg:s,cam:zoom(t,3,1,1.04),fixed:HUD(g)+stamp(t,0.5,'40 MINUTES LATER','#FFD23F',960,160,80,-2)}}],
[T.mia,(t,g)=>({svg:stage(g,t,{car:CIV,other:MIA,ot:tk('mia',g),hp:'idle',hm:'smile',op:'hold',om:undefined})+tag(1000,260,'ASKING $3,300','#FFD23F',-3,1,K,520,56),cam:zoom(t,6,1,1.06,960,600),fixed:HUD(g)+lower(t,0.2,'MIA','Student · budget $2,800')})],
[T.nice,(t,g)=>({svg:stage(g,t,{car:CIV,other:MIA,ht:tk('nice',g),hp:'hip',hm:'tense',op:'hold',om:'sad'}),cam:zoom(t,4,1,1.09,960,640),fixed:HUD(g)})],
[T.mia2,(t,g)=>({svg:stage(g,t,{car:CIV,other:MIA,ht:tk('mia2',g),hp:'give',op:'hold'})+(t>1.4?tag(960,230,'$3,100 + FULL TANK','#5AE07A',-3,1,K,720,54):''),cam:zoom(t,5,1,1.05,960,600),fixed:HUD(g)})],
[T.mia3,(t,g)=>{let s=stage(g,t,{car:CIV,other:MIA,ot:tk('mia3',g),hp:'up',hm:'grin',op:'up',om:'grin'});s+=sparkle(1100,520,50,t,0)+sparkle(1400,700,40,t,2)+sparkle(1650,560,46,t,4);
 return {svg:s,cam:zoom(t,3.5,1,1.05,960,600),fixed:HUD(g)}}],
[T.end1,(t,g)=>{let s=R_(-100,-100,2200,1300,'#0F5A3A')+`<circle cx="960" cy="620" r="${340+Math.sin(t*5)*12}" fill="#FFD23F" opacity=".12"/>`+moneyRain(t,60)+hero({x:960,y:GR_+120+Math.abs(Math.sin(t*5))*-70,s:1.45,pose:'up',mouth:'grin',t:g,look:[0,-6]})+confetti(t,50);
 return {svg:s,cam:zoom(t,6,1.0,1.05),fixed:HUD(g)+stamp(t,0.3,'+$1,350','#5AE07A',960,230,190,-3)+stamp(t,1.2,'FIRST FLIP PROFIT','#FFD23F',960,330,64,-2)}}],
[T.humble,(t,g)=>{const fall=clamp((t-1.0)/0.9),ay=lerp(-300,500,easeOut(fall)*fall);let s=bgSuburb({})+hero({x:960,y:GR_+30,s:1.4,pose:'hip',mouth:t>1.6?'shock':'grin',t:g,look:[0,-4]});
 s+=`<g transform="translate(960,${ay})"><path d="M-90,-60 L90,-60 L60,0 L40,40 L40,70 L90,100 L-90,100 L-40,70 L-40,40 L-60,0Z" fill="#3A3E48" ${OL(8)}/>${txt(0,30,'16 TON',{size:30,weight:900,fill:'#fff'})}</g>`;
 return {svg:s,cam:zoom(t,3,1,1.05),fixed:HUD(g)+stamp(t,0.2,'GENIUS 😎','#FFD23F',960,260,90,-3)}}],
],T.d2);
