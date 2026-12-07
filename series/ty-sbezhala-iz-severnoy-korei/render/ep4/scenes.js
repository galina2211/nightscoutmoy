// СЕРИЯ 4 — «ПОЕЗД»
const ms={mod:{coat:'#3D4A5C',coatD:'#2E3846',quilt:false}};
seq([
[0,(t)=>{ if(t<2.6){let s=cell()+person({x:540,y:1150,s:1.4,who:'mom',look:[0,10],mouth:'sad',open:0.7,id:'a1'})+bars()+overlay('#0A1430',0.35);
  return {svg:s,cam:{s:(1+0.1*(1-prog(t,0,0.2)))*1.05,fx:540,fy:1050},grain:true,sepia:true,flash:t<0.1?['#fff',0.6]:null}}
 let s=basement(t)+person({x:330,y:1150,s:1.0,who:'minso',...ms,look:[-20,0],turn:-0.5,mouth:'tense',tears:true,brow:-6,id:'a2'})+person({x:800,y:1150,s:1.0,who:'hr',look:[-24,0],turn:-0.5,mouth:'tense',arm:'point',flip:false,id:'a3'});
 return {svg:s,cam:{s:lerp(1.05,1.15,(t-2.6)/3.5),fx:540,fy:1150}}}],
[ln(2),(t)=>({svg:basement(t)+person({x:540,y:1120,s:1.6,who:'hr',look:[0,4],mouth:tk(t),brow:8,id:'b1'}),cam:{s:lerp(1,1.15,t/4.1),fx:540,fy:1060}})],
[ln(3),(t)=>{ let s=trainInside(t);
 s+=person({x:240,y:1250,s:0.7,who:'hr',look:[0,10],mouth:'flat',id:'c1'})+person({x:540,y:1240,s:0.72,who:'minso',...ms,look:[0,10],mouth:'tense',id:'c2'})+person({x:830,y:1270,s:0.62,who:'boy',look:[0,10],mouth:'flat',id:'c3'});
 s+=`<rect x="-500" y="1700" width="2100" height="900" fill="#5A3A2A" ${OL()}/>`;
 const R=['НЕ ГОВОРИ','НЕ СПИ','НЕ СМОТРИ В ГЛАЗА'];let f='';R.forEach((r,i)=>f+=`<g opacity="${prog(t,2.2+i*1.1,2.5+i*1.1)}" transform="translate(540,${250+i*110}) rotate(${-2+i*2})"><rect x="-330" y="-60" width="660" height="90" rx="14" fill="#C62828" ${OL(6)}/>${txt(0,8,r,{size:56,weight:900})}</g>`);
 return {svg:s,cam:{s:lerp(1,1.08,t/6.6),fx:540,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=trainInside(t)+overlay('#0A1430',0.3)+passport(540,1000,1.7,'ЛИ МЭЙ',-3);
 return {svg:s,cam:{s:lerp(1,1.15,t/4.4),fx:540,fy:1000},fixed:`<g opacity=".9">${[0,1,2].map(i=>txt(540+(i-1)*40,1600+i*-60,'Ли Мэй… Ли Мэй…',{size:44,weight:700,fill:'#E8EEF8',extra:`opacity="${prog(t,0.6+i*0.8,1+i*0.8)}"`})).join('')}</g>`}}],
[ln(5),(t)=>({svg:trainInside(t)+cop({x:540,y:1080,s:1.35,mod:{coat:'#2E4A78',coatD:'#233A60',cap:'#1F3050'},look:[0,10],mouth:tk(t),id:'e1'}),cam:{s:lerp(1.0,1.15,t/2),fx:540,fy:1000},flash:t<0.1?['#fff',0.5]:null})],
[ln(6),(t)=>{ let s=trainInside(t)+overlay('#0A1430',0.4)+person({x:540,y:1250,s:1.5,who:'minso',...ms,look:[0,-10],mouth:'tense',browUp:6,id:'f1'});
 s+=`<g transform="translate(540,420)">${passport(0,0,0.9,'ЛИ МЭЙ',4)}</g>`;
 return {svg:s,cam:{s:lerp(1,1.12,t/3.2),fx:540,fy:900},fixed:`<g transform="translate(900,1700)"><circle r="70" fill="#F4F1E8" ${OL(7)}/><path d="M0,0 L${Math.sin(t*6)*50},${-Math.cos(t*6)*50}" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g>`}}],
[ln(7),(t)=>{ let s=trainInside(t)+person({x:540,y:1150,s:1.45,who:'boy',open:0.15,mouth:'shout',tears:true,brow:-14,id:'g1'});
 s+=`<g opacity="${prog(t,0.3,0.6)}">${txt(540,420,'엄마!',{size:140,weight:900,fill:'#FF5A4E',stroke:'#000',sw:12})}</g>`;
 return {svg:s,cam:{s:lerp(1.1,1.2,t/3.7),fx:540+SH(t,0.3,0.6,10),fy:1050}}}],
[ln(8),(t)=>{ let s=station()+`<rect x="-500" y="-500" width="2100" height="3100" fill="#C62828" opacity="${0.1+0.08*Math.sin(t*12)}"/>`;
 [[0,'minso',ms.mod],[180,'hr'],[-180,'boy']].forEach(([dx,w,md],i)=>s+=`<g transform="translate(${540+dx+t*60},${1550+Math.abs(Math.sin(t*9+i))*-30})">${back({x:0,y:0,s:0.4,who:w})}</g>`);
 return {svg:s,cam:{s:1.1,fx:540+t*40,fy:1300}}}],
[ln(9),(t)=>{ let s=station()+person({x:540,y:1350,s:0.9,who:'minso',...ms,look:[Math.sin(t*1.5)*30,0],mouth:'tense',browUp:10,id:'i1'});
 const k=prog(t,3.6,4.4);
 return {svg:s,cam:{s:lerp(1.0,1.15,t/5.7),fx:540,fy:1050},fixed:`<g opacity="${k}" transform="translate(540,1650) rotate(-4)"><rect x="-260" y="-80" width="520" height="130" rx="20" fill="#C62828" ${OL(8)}/>${txt(0,22,'¥ 0',{size:90,weight:900})}</g>`}}],
[ln(10),(t)=>({svg:titleCard(t,'СЕРИЯ 4','Проводник их предал? Версии — в комменты','Серия 5 — завтра'),cam:{s:lerp(1,1.04,t/6),fx:540,fy:960},noSubs:true})]
]);
