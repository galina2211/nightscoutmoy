// «ПЕРЕКУП С НУЛЯ» — серия 16: «Скорая-кемпер»
const START=26315;
const EV=[[ln(3)+3.0,-6000],[ln(4)+3.0,-2000],[ln(7)+0.8,-500],[ln(12)+3.0,15500]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
// мигалка: красно-синий оверлей
const siren=(t,k=1)=>{const a=(Math.sin(t*14)>0);return `<rect x="-500" y="-100" width="2100" height="2300" fill="${a?'#FF2A2A':'#2A6AFF'}" opacity="${0.16*k}"/>`};
// кемпер: скорая + пристройки
function camper(x,y,s,st=3,t=0){let c=carHD({x,y,s,model:'sprinter',col:'#F4F4F0'});
 c+=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-600" y="-200" width="1180" height="46" fill="#2FA86A"/>`;
 if(st>=1)c+=`<rect x="-180" y="-460" width="340" height="40" rx="8" fill="#16131b" ${OL(6)}/><path d="M-160,-455 L-20,-455 M0,-455 L140,-455" stroke="#4FA3FF" stroke-width="6"/>`;
 if(st>=2)c+=`<path d="M-120,-330 L-60,-330 L-80,-250 L-140,-250Z M20,-330 L80,-330 L60,-250 L0,-250Z" fill="#E8C14E" ${OL(4)}/>`;
 if(st>=3)c+=`<path d="M60,-300 L330,-300 L360,-230 L30,-230Z" fill="#E8744A" ${OL(7)}/><path d="M60,-230 L60,-120 M330,-230 L330,-120" stroke="#5A5E66" stroke-width="8"/>`;
 if(st>=4)c+=`<g transform="translate(-560,-150)"><circle cx="0" cy="0" r="46" fill="none" stroke="#16131b" stroke-width="12"/><circle cx="110" cy="0" r="46" fill="none" stroke="#16131b" stroke-width="12"/><path d="M0,0 L55,-60 L110,0 M55,-60 L40,-60" stroke="#E8C14E" stroke-width="10" fill="none"/></g>`;
 return c+`</g>`}
function mannequin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="60" width="600" height="40" rx="14" fill="#8A8E98" ${OL(6)}/><rect x="-260" y="10" width="520" height="56" rx="24" fill="#E8D9B8" ${OL(6)}/><circle cx="-300" cy="-10" r="48" fill="#E8D9B8" ${OL(6)}/><path d="M-330,-30 L-270,-26" stroke="#16131b" stroke-width="8"/><circle cx="-312" cy="-14" r="6" fill="#16131b"/><circle cx="-288" cy="-14" r="6" fill="#16131b"/></g>`}
const monitor=(x,y,v,t)=>{let p='';for(let i=0;i<40;i++){const px=-150+i*7.5,ph=((i+t*14)%10);p+=(i?'L':'M')+px+','+(ph>8?-40:ph>7?30:0)}return `<g transform="translate(${x},${y})"><rect x="-190" y="-100" width="380" height="220" rx="24" fill="#16131b" ${OL(7)}/><path d="${p}" stroke="#5AE07A" stroke-width="6" fill="none"/>${txt(0,90,v+' ❤',{size:64,weight:900,fill:v>150?'#FF5A4E':'#5AE07A'})}</g>`};
seq([
// ---------- ХУК ----------
[0,(t)=>{ if(t<3.3){const sh=Math.sin(t*90)*(t<0.3?16:2.5);return {svg:`<g transform="translate(${sh},0)">${lot('#CFE3F2')+ambulance(540,1330,0.85)+siren(t,t<2.4?1:0.5)}</g>`,cam:{s:1.05+t*0.02,fx:540,fy:1100},fixed:W_(t)+panel(420,'СКОРАЯ ЗА 6 000 €','#E8C14E','#16131b',76)+stamp(t,0.4,'КТО НА НОСИЛКАХ? 😱','#FF5A4E',700,66)}}
 const k=prog(t,3.3,3.7);return {svg:`<rect x="-500" y="-100" width="2100" height="2300" fill="#1A1A1E"/><g transform="translate(540,1250) scale(${1.4})">${mannequin(0,0,1)}</g><rect x="-500" y="-100" width="2100" height="2300" fill="#000" opacity="${0.45*(1-k)}"/>`+siren(t,0.5),cam:{s:lerp(1.2,1.05,(t-3.3)/4),fx:540,fy:1250},fixed:W_(t)+stamp(t,3.6,'МАНЕКЕН?.. 🧍','#E8C14E',700,80)+stamp(t,5.6,'«НАВЕРНОЕ» 😬','#FF5A4E',860,70)}}],
// ---------- выбор ----------
[ln(2),(t)=>{ const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,500) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 return {svg:lot('#CFE3F2')+ambulance(540,1330,0.85)+siren(t,0.6),cam:{s:lerp(1,1.05,t/4.5),fx:540,fy:1150},fixed:f}}],
// ---------- продавец ----------
[ln(3),(t)=>{ let s=yard()+ambulance(790,1560,0.5)+seller({x:320,y:1060,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 let f=W_(t+ln(3));if(t>0.6&&t<2.6)f+=stamp(t,0.6,'«СПИСАНА ВЧЕРА» 📋','#5AE07A',480,66);
 if(t>2.6){s+=siren(t,0.7);f+=stamp(t,2.6,'СИРЕНА ЖИВЁТ СВОЕЙ ЖИЗНЬЮ 🚨','#FF5A4E',480,52)}
 return {svg:s,cam:{s:lerp(1,1.07,t/4.6),fx:500,fy:1150},fixed:f}}],
// ---------- Михалыч ----------
[ln(4),(t)=>{ let s=garage()+ambulance(790,1520,0.5)+mikh({x:300,y:1060,s:1.05,look:[16,6],turn:0.4,mouth:tk(t),brow:-10,id:'m1'});
 let f=W_(t+ln(4));if(t<2.4)f+=stamp(t,0.4,'ПАХНЕТ СТОМАТОЛОГИЕЙ 🦷','#E8C14E',480,56);
 [['❌ каталка',2.4],['✅ кровать',3.2],['✅ кухня',4.0],['✅ душ',4.8]].forEach(([l,a],i)=>{if(t>a)f+=`<g opacity="${prog(t,a,a+0.3)}">${txt(540,560+i*92,l,{size:60,weight:900,fill:l[0]==='❌'?'#FF5A4E':'#5AE07A',stroke:'#000',sw:9})}</g>`});
 if(t>5.4)f+=priceTag(800,420,'ремонт 2 000 €','#FF5A4E',-5,0.8);
 return {svg:s,cam:{s:lerp(1,1.06,t/6.4),fx:500,fy:1150},fixed:f}}],
// ---------- сирена на рынке (суета) ----------
[ln(5),(t)=>{ const dx=((t*500)%2400)-700;let s=road(t,300);
 [[1,0],[2,1]].forEach(([i,o])=>{const yy=1180+o*10,x=(900+i*480-t*60)%1700,pull=clamp(prog(t,0.8+i*0.25,1.8+i*0.25));s+=carHD({x:x-100,y:1230+pull*180,s:0.35,model:i%2?'prius':'mini',col:i%2?'#7A8AA8':'#E8744A',rot:0})});
 s+=ambulance(540,1480,0.6)+siren(t,0.8);
 let f=W_(t+ln(5));if(t<2.6)f+=stamp(t,0.3,'СИРЕНА САМА! 🚨','#FF5A4E',480,84);else f+=stamp(t,2.6,'РЫНОК СТОИТ ПО СТОЙКЕ 🙇','#E8C14E',480,56);
 return {svg:s,cam:{s:lerp(1,1.04,t/6),fx:540,fy:1250},fixed:f}}],
// ---------- полиция ----------
[ln(6),(t)=>{ let s=road(t*0.2,60)+ambulance(790,1520,0.52)+siren(t,0.5)+cop({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'c1'});
 if(t>3.2)s+=`<g opacity="${prog(t,3.2,3.5)}" transform="translate(790,1180)"><path d="M-160,0 Q0,70 160,0" stroke="#E8744A" stroke-width="12" fill="none"/><path d="M-160,0 L-190,-40 M160,0 L190,-40" stroke="#5A5E66" stroke-width="8"/></g>`;
 let f=W_(t+ln(6));if(t<2.6)f+=stamp(t,0.3,'ПРИЖМИТЕСЬ К ОБОЧИНЕ! 🚔','#4FA3FF',480,60);else f+=stamp(t,2.8,'ГДЕ ВРАЧ? ГАМАК?! 🤨','#E8C14E',480,66);
 return {svg:s,cam:{s:lerp(1,1.07,t/5),fx:500,fy:1150},fixed:f}}],
// ---------- штраф + бабушка бежит ----------
[ln(7),(t)=>{ const gx=1500-prog(t,2.8,4.6)*1000;let s=lot('#CFE3F2')+ambulance(380,1420,0.55)+person({x:gx,y:1280,s:0.8,who:'old',look:[-10,0],turn:-0.4,mouth:'tense',brow:6,id:'g0',rot:-6+Math.sin(t*14)*4});
 if(t>1.6&&t<2.8)s+=`<g transform="translate(540,1000) rotate(${Math.sin(t*20)*14})"><rect x="-60" y="-8" width="120" height="16" rx="8" fill="#9AA3B5" ${OL(4)}/><path d="M-60,0 L-110,-30 M60,0 L110,-30" stroke="#9AA3B5" stroke-width="8"/></g>`;
 let f=W_(t+ln(7));if(t<1.6)f+=stamp(t,0.2,'ШТРАФ 500 € 🧾','#FF5A4E',480,84);else if(t<2.8)f+=stamp(t,1.6,'✂️ СИРЕНА ОТРЕЗАНА','#E8C14E',480,66);else f+=stamp(t,3.0,'БАБУШКА ЛЕТИТ! 👵💨','#FF5A4E',480,70);
 return {svg:s,cam:{s:1,fx:540,fy:1150},fixed:f}}],
// ---------- бабушка ----------
[ln(8),(t)=>{ let s=lot('#CFE3F2')+person({x:360,y:1090,s:1.2,who:'old',look:[14,4],turn:0.3,mouth:tk(t),brow:8,id:'g1'})+monitor(790,1000,200+Math.round(Math.sin(t*9)*8),t)+ambulance(790,1560,0.45);
 let f=W_(t+ln(8))+stamp(t,0.3,'ДАВЛЕНИЕ 200! 🫀','#FF5A4E',480,80);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.6),fx:540,fy:1100},fixed:f}}],
// ---------- чай ----------
[ln(9),(t)=>{ let s=garage()+mikh({x:300,y:1060,s:1.05,look:[16,6],turn:0.4,mouth:tk(t),brow:-4,id:'m2'})+person({x:760,y:1120,s:1.0,who:'old',look:[-12,2],turn:-0.3,mouth:'tense',brow:6,id:'g2'});
 s+=`<g transform="translate(540,1480)"><rect x="-70" y="-60" width="140" height="110" rx="20" fill="#F4F1E8" ${OL(6)}/><path d="M70,-30 q50,0 50,30 q0,30 -50,30" stroke="#16131b" stroke-width="10" fill="none"/><path d="M-30,-90 q-20,-30 0,-60 M20,-90 q-20,-30 0,-60" stroke="#fff" stroke-width="8" fill="none" opacity="${0.5+0.4*Math.sin(t*5)}"/></g>`;
 let f=W_(t+ln(9));if(t>2.6)f+=stamp(t,2.6,'МЫ ТЕПЕРЬ КЕМПЕР 🏕️','#5AE07A',480,66);
 return {svg:s,cam:{s:lerp(1,1.06,t/4.7),fx:540,fy:1150},fixed:f}}],
// ---------- бабушка здорова ----------
[ln(10),(t)=>{ const gx=520+prog(t,1.4,4.0)*900;let s=lot('#CFE3F2')+camper(620,1380,0.8,0)+person({x:gx,y:1480,s:0.7,who:'old',look:[16,0],turn:0.4,mouth:'smile',id:'g3'})+monitor(300,800,Math.round(lerp(200,118,prog(t,0.4,2.0))),t);
 let f=W_(t+ln(10))+stamp(t,0.4,'ДАВЛЕНИЕ 118 ✅','#5AE07A',420,76);if(t>2.6)f+=stamp(t,2.6,'ЛУЧШАЯ «СКОРАЯ» 🏆','#E8C14E',620,64);
 return {svg:s,cam:{s:1,fx:540,fy:1150},fixed:f}}],
// ---------- неделя суеты: превращение ----------
[ln(11),(t)=>{ const st=Math.floor(clamp((t-0.8)/1.3,0,4));let s=garage()+camper(540,1400,0.8,st,t);
 let f=W_(t+ln(11))+stamp(t,0.2,'НЕДЕЛЯ СУЕТЫ ⚡','#E8C14E',420,70);
 [['🛋️ диван',1.0],['🍳 кухня',2.3],['🚿 душ',3.6],['☀️ панель',4.9]].forEach(([l,a],i)=>{if(t>a)f+=`<g opacity="${prog(t,a,a+0.3)}">${txt(300,610+i*88,l,{size:54,weight:900,fill:'#5AE07A',stroke:'#000',sw:9,anchor:'start'})}</g>`});
 if(t>6.2)f+=priceTag(540,1760,'15 500 €','#5AE07A',-4,1);
 return {svg:s,cam:{s:lerp(1,1.05,t/8),fx:540,fy:1250},fixed:f}}],
// ---------- покупатель ----------
[ln(12),(t)=>{ let s=mountains()+camper(790,1580,0.5,4,t)+rich({x:320,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'r1'});
 if(t>2.4)s+=`<g opacity="${prog(t,2.4,2.8)}">${mannequin(780,1250,0.5)}</g>`;
 let f=W_(t+ln(12));if(t>0.6&&t<2.8)f+=priceTag(540,480,'15 500 € ✅','#5AE07A',-5,0.9);if(t>2.8)f+=stamp(t,2.8,'МАНЕКЕН В КОМПЛЕКТЕ 🧍','#E8C14E',480,56);if(t>4.4)f+=stamp(t,4.4,'+ СИРЕНА ВЕРНИ 🚨','#FF5A4E',620,60);
 return {svg:s,cam:{s:lerp(1,1.07,t/7.8),fx:500,fy:1150},fixed:f}}],
// ---------- итог ----------
[ln(13),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',brow:-4,id:'h3'})+bills(540,1600,1.3,30,1.3)+cat(840,1720,0.5,t);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/6.3),fx:540,fy:1200},fixed:W_(t+ln(13))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+7 000 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
[ln(14),(t)=>choice(t,'A',ln(14))],
[ln(15),(t)=>choice(t,'B',ln(15))],
[ln(16),(t)=>choice(t,'AB',ln(16))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:50,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','Школьный автобус','4 000 €',['огромный, под фудтрак','29 315 € в запасе'],['кто купит борщ из автобуса? 🍲','жрёт как танк'],'#4FA3FF'];
const CB=['Б','Волга ГАЗ-24','3 500 €',['ретро — модно','коллекционеры платят'],['продаёт за ящик коньяка 🥃','сначала надо договориться'],'#FF8A3A'];
function schoolBus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-480" y="-340" width="960" height="270" rx="40" fill="#F2B21E" ${OL(10)}/><rect x="-480" y="-130" width="960" height="40" fill="#16131b"/>${[0,1,2,3,4].map(i=>`<rect x="${-420+i*150}" y="-300" width="110" height="90" rx="10" fill="#6FA8D8" ${OL(5)}/>`).join('')}<rect x="360" y="-300" width="90" height="170" rx="10" fill="#6FA8D8" ${OL(5)}/>${[-260,260].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#9AA3B5"/>`).join('')}${txt(-100,-170,'SCHOOL BUS',{size:50,weight:900,fill:'#16131b'})}</g>`}
function volga(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-480,-80 L-480,-210 Q-470,-250 -420,-250 L-250,-262 L-150,-390 L190,-390 L300,-262 L440,-250 Q490,-240 490,-200 L490,-80Z" fill="#101014" ${OL(10)}/><path d="M-130,-368 L-100,-270 L-260,-262 L-160,-368Z M-70,-368 L170,-368 L260,-270 L-50,-270Z" fill="#6FA8D8" ${OL(5)}/>${[-300,300].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#C8CCD4"/>`).join('')}<rect x="470" y="-200" width="30" height="26" fill="#F4F1E8"/><rect x="-495" y="-200" width="26" height="26" fill="#D8322C"/></g>`}
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=schoolBus(540,1000,0.85);if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${txt(540,330,'🍲 БОРЩ ИЗ АВТОБУСА',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=volga(540,1000,0.85);if(t>3.8)s+=`<g opacity="${prog(t,3.8,4.1)}">${txt(540,330,'🥃 ЯЩИК КОНЬЯКА',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=schoolBus(285,900,0.32)+volga(800,900,0.32);
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 17',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 16',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
