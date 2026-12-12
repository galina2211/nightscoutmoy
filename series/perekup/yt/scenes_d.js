// ===== DEAL 3: Jeep =====
const JEEP={model:'wrangler',col:'#C9A23A',outline:1,dust:.75,rust:.2};
const JEEP_CLEAN={model:'wrangler',col:'#C9A23A',outline:1,dust:0,rust:.15,shine:1.2};
function bubble2(x,y,text,o){return bubble(x,y,text,o)}
function battery(x,y,s,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${R_(-110,-60,220,120,'#2A2E36',OL(8),12)}${R_(-80,-84,36,28,'#C62828',OL(5),4)}${R_(44,-84,36,28,'#16131b',OL(5),4)}${txt(0,18,'NEW',{size:44,weight:900,fill:'#FFD23F'})}</g>`}
function clockIcon(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="#fff" ${OL(9)}/>${[...Array(12)].map((_,i)=>`<path d="M0,-104 L0,-92" stroke="${K}" stroke-width="6" transform="rotate(${i*30})"/>`).join('')}<path d="M0,0 L0,-84" stroke="${K}" stroke-width="10" stroke-linecap="round" transform="rotate(${t*360})"/><path d="M0,0 L0,-56" stroke="${K}" stroke-width="12" stroke-linecap="round" transform="rotate(${t*30})"/><circle r="10" fill="${K}"/></g>`}
function laptop(x,y,s,inner){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-330,-210,660,400,'#2A2E36',OL(9),22)}${R_(-306,-186,612,350,'#F4F6FA','',10)}${inner}${R_(-390,190,780,36,'#8E929A',OL(8),14)}</g>`}
function checkBig(x,y,s,txtv,sub){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-330,-110,660,220,'#F6F1DC',OL(8),14)}${txt(0,-50,'CASHIER\'S CHECK',{size:34,weight:900,fill:'#3A5A98'})}${txt(0,34,txtv,{size:88,weight:900,fill:K,family:'Inter'})}${txt(0,84,sub,{size:26,weight:700,fill:'#555'})}</g>`}
const FARMBG=(dusk)=>bgFarm({});
grp([
[T.d3,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+phone(1180,540,1.5,`${R_(-154,-312,308,624,'#EEF2F8','',32)}${R_(-154,-312,308,70,'#2A6AD8','',0)}${txt(0,-266,'Betty',{size:32,weight:900})}`+[0,1,2].map(i=>{const k=easeOut((t-0.5-i*0.9)/0.4);return `<g opacity="${clamp(k*3)}">${R_(-130,-200+i*150,260,120,i==2?'#2A6AD8':'#fff',OL(3),20)}${wrap(['Old Jeep in the barn.','It was my husband\'s.','Please, just take it.'][i],18).map((l,j)=>txt(-110,-156+i*150+j*30,l,{size:24,weight:700,anchor:'start',fill:i==2?'#fff':K})).join('')}</g>`}).join(''),-3);
 s+=hero({x:520,y:GR_+40,s:1.35,pose:'phone',talk:tk('d3',g),t:g,look:[10,-4],mouth:'sad'});
 return {svg:s,cam:zoom(t,7,1,1.05),fixed:HUD(g)+chapter(t,0.2,'3','THE BARN FIND',4)}}],
[T.betty,(t,g)=>({svg:stage(g,t,{bg:bgFarm({}),car:JEEP,carS:.9,carX:1560,other:BETTY,ot:tk('betty',g),hp:'idle',hm:'smile',op:'hold',ox:830}),cam:zoom(t,8,1,1.06,960,600),fixed:HUD(g)+lower(t,0.2,'BETTY','Owner · "the mice moved in"')})],
[T.jeep,(t,g)=>{let s=bgFarm({})+carHD({x:960,y:GR_+10,s:1.0,...JEEP});
 const cards=[['1994 WRANGLER YJ','#FFD23F',K],['54,000 MILES','#5AE07A',K],['DUST: THICK','#9FB4D8',K],['MICE: 3','#FF5A4E','#fff']];
 cards.forEach((c,i)=>{const k=easeOut((t-0.8-i*1.5)/0.4);s+=`<g opacity="${clamp(k*3)}">${tag(360+(i%2)*1200,230+Math.floor(i/2)*110,c[0],c[1],-3+i*2,1,c[2],i==0?560:440,48)}</g>`});
 s+=mouseFig(1060,570+Math.sin(t*6)*3,1.1,t,-1);
 return {svg:s,cam:zoom(t,9,1,1.06,960,560),fixed:HUD(g)}}],
[T.mouse,(t,g)=>{let s=bgFarm({})+carHD({x:960,y:GR_+10,s:1.15,...JEEP})+hero({x:420,y:GR_+30,s:1.3,pose:'shrug',mouth:'shock',t:g,look:[16,0]});
 s+=mouseFig(1010,560,1.6,t,-1)+bubble(1180,380,'Rent is due.',{w:360,size:34,dir:1});
 return {svg:s,cam:zoom(t,4,1,1.08,1000,600),fixed:HUD(g)}}],
[T.offer,(t,g)=>({svg:stage(g,t,{bg:bgFarm({}),car:JEEP,carS:.9,carX:1560,other:BETTY,hp:'give',ht:tk('offer',g),op:'hold',ox:830})+(t<1.4?tag(900,240,'ASKING $2,800','#FFD23F',-3,1,K,560,52):tag(900,240,'OFFER $2,300','#5AE07A',-3,1,K,560,52)),cam:zoom(t,4,1,1.05,960,600),fixed:HUD(g)})],
[T.take,(t,g)=>{let s=stage(g,t,{bg:bgFarm({}),car:JEEP,carS:.9,carX:1560,other:BETTY,hp:'up',hm:'grin',ot:tk('take',g),op:'hold',ox:830});s+=sparkle(1500,560,50,t,1);
 return {svg:s,cam:zoom(t,4,1,1.05,960,600),fixed:HUD(g)+stamp(t,0.8,'SOLD!','#5AE07A',960,230,140,-4)}}],
[T.start,(t,g)=>{let s=bgFarm({})+carHD({x:1250,y:GR_+10,s:.95,...JEEP})+hero({x:560,y:GR_+30,s:1.3,pose:'hold',talk:tk('start',g),t:g,look:[12,0]});
 s+=battery(900+Math.sin(t*4)*8,560,1.1,-8);
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)+tag(960,190,'CASH LEFT: $550','#FFD23F',-2,1,K,640,54)}}],
[T.key,(t,g)=>({svg:bgFarm({})+carHD({x:1300,y:GR_+10,s:1.0,...JEEP})+hero({x:560,y:GR_+30,s:1.35,pose:'phone',mouth:'tense',t:g,look:[14,-3]})+`<g transform="translate(900,640)">${R_(-30,-8,60,16,'#E8C14E',OL(5),6)}</g>`,cam:zoom(t,3,1,1.1,1000,620),fixed:HUD(g)})],
[T.click,(t,g)=>{const j=Math.sin(t*50)*4;let s=bgFarm({})+`<g transform="translate(${j},0)">`+carHD({x:1300,y:GR_+10,s:1.0,...JEEP})+`</g>`+hero({x:560,y:GR_+30,s:1.35,pose:'hip',mouth:'sad',t:g,look:[14,3]});
 s+=`<g opacity="${Math.sin(t*9)>0?1:.2}">${txt(980,420,'CLICK',{size:110,weight:900,fill:'#FFD23F',stroke:'#000',sw:12})}</g><g opacity="${Math.sin(t*9)>0?.2:1}">${txt(1300,330,'CLICK',{size:84,weight:900,fill:'#FFD23F',stroke:'#000',sw:12})}</g>`;
 return {svg:s,cam:zoom(t,4,1,1.06,1000,600),fixed:HUD(g)}}],
[T.started,(t,g)=>{const j=Math.sin(t*60)*(t<3?6:2);let s=bgFarm({})+`<g transform="translate(${j},0)">`+carHD({x:1250,y:GR_+10,s:1.0,...JEEP,smoke:1})+`</g>`+smokeCol(740,760,t,10,80,'#2A2A32');
 s+=hero({x:460,y:GR_+30,s:1.35,pose:'up',mouth:'grin',t:g,look:[0,-6]})+mk(BETTY,{x:260,y:GR_+30,s:1.2,pose:'up',mouth:'grin',t:g,look:[6,-3]});
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)+stamp(t,0.2,'VROOOM!','#FFD23F',960,260,150,-4)+stamp(t,1.6,'26 YEARS ASLEEP','#fff',960,380,60,-2)}}],
[T.secret,(t,g)=>{const k=prog(t,1.0,4.0);let s=bgFarm({})+carHD({x:1200,y:GR_+10,s:1.0,...JEEP,dust:.75*(1-k),shine:k*1.2});
 s+=hero({x:520,y:GR_+30,s:1.3,pose:'give',talk:tk('secret',g),t:g,look:[12,0]});
 s+=`<g transform="translate(1250,300) rotate(-5)">${R_(-250,-70,500,140,'#0E1224',OL(8),24)}${txt(0,-8,'ORIGINAL PAINT',{size:50,weight:900,fill:'#5AE07A'})}${txt(0,42,'NOT RESTORED = MORE $$$',{size:30,weight:800})}</g>`;
 return {svg:s,cam:zoom(t,9,1,1.05),fixed:HUD(g)+(t>3?tag(500,200,'CLEANUP −$200','#FF5A4E',-3,1,'#fff',520,48):'')}}],
[T.forum,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+laptop(960,520,1.5,`${R_(-306,-186,612,60,'#6A2A9A','',0)}${txt(0,-146,'CLASSIC 4X4 FORUM',{size:34,weight:900})}${R_(-280,-100,260,170,'#C9CED6','',10)}${txt(-10,-60,'1994 Jeep Wrangler YJ',{size:30,weight:900,anchor:'start',fill:K}).replace('x="-10"','x="-8"')}${txt(0,0,'',{})}${txt(-8,-20,'Original · 54k miles',{size:26,weight:700,anchor:'start',fill:'#555'})}`)+stamp(t,0.6,'NOT MARKETPLACE','#FFD23F',960,160,80,-2),cam:zoom(t,5,1,1.05),fixed:HUD(g)})],
[T.honest,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+`<g transform="translate(960,500)">${R_(-480,-300,960,600,'#F6F1DC',OL(10),30)}${txt(0,-220,'HONEST LISTING',{size:70,weight:900,fill:'#3A5A98'})}${['Mice (3)','Dents','Rust in the floor','Original everything'].map((l,i)=>{const k=clamp((t-0.5-i*1.2)/0.4);return `<g opacity="${k}">${txt(-380,-100+i*100,l,{size:54,weight:800,anchor:'start',fill:K})}${i<3?crossMark(380,-120+i*100,.5,1):checkMark(380,-120+i*100,.5,1)}</g>`}).join('')}</g>`;
 return {svg:s,cam:zoom(t,6,1,1.04),fixed:HUD(g)+stamp(t,3.5,'COLLECTORS TRUST HONEST','#FFD23F',960,160,70,-2)}}],
[T.ster1,(t,g)=>({svg:stage(g,t,{bg:bgFarm({}),car:JEEP_CLEAN,carS:.9,carX:1560,other:STER,ot:tk('ster1',g),hp:'idle',op:'hip',ox:830,hm:'smile'})+(t>3?tag(900,230,'OFFER $6,500','#FFD23F',-3,1,K,540,54):''),cam:zoom(t,8,1,1.06,960,600),fixed:HUD(g)+lower(t,0.2,'MR. STERLING','Collector · wallet: heavy')})],
[T.wait,(t,g)=>{let s=bgFarm({})+carHD({x:1500,y:GR_+10,s:.85,...JEEP_CLEAN})+hero({x:520,y:GR_+30,s:1.3,pose:'think',talk:tk('wait',g),t:g,look:[10,-4]});
 s+=clockIcon(1000,420,1.2,t*0.5)+`<g transform="translate(1000,640)">${txt(0,0,'WAIT FOR BID #2',{size:62,weight:900,fill:'#FFD23F',stroke:'#000',sw:10})}</g>`;
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)}}],
[T.second,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+phone(620,540,1.45,`${R_(-154,-312,308,624,'#EEF2F8','',32)}${txt(0,-262,'Messages',{size:34,weight:900,fill:K})}`+notif(0,-120,.95,'Collector #2','$7,000 for the Jeep',(t-.5)/.4)+notif(0,-30,.95,'Collector #2','Cash. Today.',(t-1.3)/.4),-3);
 s+=hero({x:1350,y:GR_+40,s:1.4,pose:'up',mouth:'grin',talk:tk('second',g),t:g,look:[-6,-6],flip:1});
 return {svg:s,cam:zoom(t,4,1,1.04),fixed:HUD(g)+stamp(t,0.9,'$7,000','#5AE07A',1250,260,130,-3)}}],
[T.ster2,(t,g)=>{let s=bgFarm({})+carHD({x:1560,y:GR_+10,s:.9,...JEEP_CLEAN,shine:1})+hero({x:520,y:GR_+30,s:1.3,pose:'give',mouth:'grin',t:g,look:[12,0]})+mk(STER,{x:830,y:GR_+30,s:1.3,flip:1,pose:'give',talk:tk('ster2',g),t:g,look:[-12,0]});
 return {svg:s,cam:zoom(t,3.5,1,1.05,960,600),fixed:HUD(g)+(t>1?stamp(t,1.2,'$7,200','#5AE07A',960,230,160,-3):'')}}],
[T.end3,(t,g)=>{let s=bgFarm({})+carHD({x:1300,y:GR_+10,s:.95,...JEEP_CLEAN,shine:1.4,lights:0});
 const jump=Math.abs(Math.sin(t*4.5))*80;s+=hero({x:520,y:GR_+30-jump,s:1.45,pose:'up',mouth:'grin',t:g,look:[0,-6]})+mk(BETTY,{x:780,y:GR_+30-jump*0.5,s:1.25,flip:1,pose:'up',mouth:'grin',t:g,look:[-6,-3]});
 s+=moneyRain(t,50)+confetti(t,60);
 const v=lerp(2850,7550,easeOut(clamp(t/4.5)));
 return {svg:s,cam:zoom(t,8,1,1.05),fixed:HUD(g)+stamp(t,0.2,'+$4,700','#5AE07A',960,230,200,-3)+stamp(t,1.2,'FROM A BARN','#FFD23F',960,330,70,-2)}}],
],T.total);
