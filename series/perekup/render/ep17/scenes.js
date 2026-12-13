// «ПЕРЕКУП С НУЛЯ» — серия 17: «Школьный автобус»
const START=33315;
const EV=[[ln(3)+3.0,-4000],[ln(4)+3.0,-3000],[ln(7)+0.8,-300],[ln(12)+3.0,14000]];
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

function foodBus(x,y,s,st=3,t=0){let b=schoolBus(x,y,s);
 b+=`<g transform="translate(${x},${y}) scale(${s})">`;
 if(st>=1)b+=`<rect x="-300" y="-300" width="420" height="100" rx="10" fill="#16131b" ${OL(6)}/>`;
 if(st>=2)b+=`<path d="M-330,-300 L150,-300 L180,-250 L-360,-250Z" fill="#D8322C" ${OL(7)}/><path d="M-250,-300 L-230,-250 M-150,-300 L-130,-250 M-50,-300 L-30,-250 M50,-300 L70,-250" stroke="#fff" stroke-width="16"/>`;
 if(st>=3)b+=`${txt(-100,-330,'БОРЩ',{size:70,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}<rect x="-40" y="-480" width="46" height="150" fill="#5A5E66" ${OL(5)}/>${[0,1,2].map(i=>{const k=(t*0.5+i*0.33)%1;return `<circle cx="${-17+Math.sin(k*8)*20}" cy="${-500-k*160}" r="${20+k*40}" fill="#fff" opacity="${(1-k)*0.5}"/>`}).join('')}`;
 return b+`</g>`}

const bell=(t)=>`<g transform="translate(540,420) rotate(${Math.sin(t*30)*18})"><path d="M-70,40 Q-70,-70 0,-80 Q70,-70 70,40Z" fill="#E8C14E" ${OL(7)}/><circle cx="0" cy="56" r="16" fill="#9A7A20" ${OL(4)}/></g>`;
const crate=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-120" width="400" height="220" rx="12" fill="#A8743A" ${OL(8)}/><path d="M-200,-40 L200,-40 M-200,40 L200,40" stroke="#6A4A20" stroke-width="10"/>${[0,1,2].map(i=>`<rect x="${-150+i*110}" y="-190" width="90" height="130" rx="6" fill="${['#4FA3FF','#E8744A','#5AE07A'][i]}" ${OL(5)} transform="rotate(${-8+i*8} ${-105+i*110} -60)"/>`).join('')}</g>`;
seq([
[0,(t)=>{ if(t<3.3){const sh=Math.sin(t*90)*(t<0.3?16:2.5);return {svg:`<g transform="translate(${sh},0)">${lot('#CFE3F2')+schoolBus(540,1300,0.95)}</g>`,cam:{s:1.05+t*0.02,fx:540,fy:1100},fixed:W_(t)+panel(420,'ШКОЛЬНЫЙ АВТОБУС ЗА 4 000 €','#E8C14E','#16131b',58)+stamp(t,0.4,'ЧЬИ ДНЕВНИКИ В ЯЩИКЕ? 😱','#FF5A4E',700,58)}}
 const k=prog(t,3.3,3.7);return {svg:`<rect x="-500" y="-100" width="2100" height="2300" fill="#2A2420"/>${crate(540,1250,1.5)}<rect x="-500" y="-100" width="2100" height="2300" fill="#000" opacity="${0.45*(1-k)}"/>`,cam:{s:lerp(1.2,1.05,(t-3.3)/4),fx:540,fy:1250},fixed:W_(t)+stamp(t,3.6,'ЧЬИ?.. 📒','#E8C14E',700,80)+stamp(t,5.4,'УЗНАЕШЬ В КОНЦЕ 👀','#FF5A4E',860,62)}}],
[ln(2),(t)=>{ const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,500) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`;
 return {svg:lot('#CFE3F2')+schoolBus(540,1330,0.95),cam:{s:lerp(1,1.05,t/4.5),fx:540,fy:1150},fixed:f}}],
[ln(3),(t)=>{ let s=yard()+schoolBus(790,1560,0.5)+seller({x:320,y:1060,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 let f=W_(t+ln(3));if(t>0.6&&t<2.8)f+=stamp(t,0.6,'«СПИСАН ИЗ ШКОЛЫ» 🏫','#5AE07A',480,60);
 if(t>2.8){s+=bell(t);f+=stamp(t,2.8,'ЗВОНОК САМ ЗВЕНИТ 🔔','#FF5A4E',700,70)}
 return {svg:s,cam:{s:lerp(1,1.07,t/5.6),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>{ const st=Math.floor(clamp((t-2.4)/1.0,0,3));let s=garage()+foodBus(790,1520,0.5,st,t)+mikh({x:300,y:1060,s:1.05,look:[16,6],turn:0.4,mouth:tk(t),brow:-10,id:'m1'});
 let f=W_(t+ln(4));if(t<2.2)f+=stamp(t,0.4,'ФУДТРАК ИЗ АВТОБУСА? 🚌🍲','#E8C14E',480,52);
 [['❌ сиденья',2.2],['✅ плита',3.0],['✅ вытяжка',3.8],['✅ прилавок',4.6]].forEach(([l,a],i)=>{if(t>a)f+=`<g opacity="${prog(t,a,a+0.3)}">${txt(540,560+i*92,l,{size:60,weight:900,fill:l[0]==='❌'?'#FF5A4E':'#5AE07A',stroke:'#000',sw:9})}</g>`});
 if(t>5.2)f+=priceTag(800,420,'ремонт 3 000 €','#FF5A4E',-5,0.8);
 return {svg:s,cam:{s:lerp(1,1.06,t/6.3),fx:500,fy:1150},fixed:f}}],
[ln(5),(t)=>{ let s=road(t,200)+foodBus(540,1480,0.7,3,t);
 const up=prog(t,3.0,3.6);for(let i=0;i<5;i++){s+=person({x:140+i*200,y:1250-up*0+ (1-up)*160,s:0.4,who:i%2?'boy':'minso',look:[0,0],mouth:'open',id:'k'+i})}
 if(t>2.6)s+=bell(t);
 let f=W_(t+ln(5));if(t<2.6)f+=stamp(t,0.3,'РЫНОК. ЗВОНОК! 🔔','#E8C14E',480,72);else f+=stamp(t,2.8,'ВСЕ ВСКАКИВАЮТ НА УРОК 🙋','#FF5A4E',560,52);
 return {svg:s,cam:{s:lerp(1,1.04,t/6),fx:540,fy:1250},fixed:f}}],
[ln(6),(t)=>{ let s=lot('#CFE3F2')+foodBus(790,1520,0.52,3,t)+cop({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'c1'});
 let f=W_(t+ln(6));if(t<2.4)f+=stamp(t,0.3,'САНИНСПЕКЦИЯ! 🥼','#4FA3FF',480,66);else f+=stamp(t,2.2,'ГДЕ СПРАВКА НА БОРЩ? 📄','#E8C14E',480,58);
 return {svg:s,cam:{s:lerp(1,1.07,t/4),fx:500,fy:1150},fixed:f}}],
[ln(7),(t)=>{ let s=lot('#CFE3F2')+foodBus(540,1480,0.7,3,t);for(let i=0;i<6;i++)s+=person({x:80+i*180,y:1270+(i%2)*20,s:0.34,who:['minso','boy','mom'][i%3],look:[0,0],mouth:'flat',id:'q'+i});
 let f=W_(t+ln(7));if(t<1.6)f+=stamp(t,0.2,'СПРАВКА 300 € 📄','#FF5A4E',480,78);else f+=stamp(t,1.8,'ОЧЕРЕДЬ РАСТЁТ 👥','#5AE07A',480,72);
 return {svg:s,cam:{s:1.02,fx:540,fy:1250},fixed:f}}],
[ln(8),(t)=>{ let s=lot('#CFE3F2')+person({x:380,y:1090,s:1.2,who:'old',look:[14,4],turn:0.3,mouth:tk(t),brow:-4,id:'g1'})+foodBus(790,1560,0.5,3,t);
 s+=`<g transform="translate(160,980) rotate(-12)"><rect x="-70" y="-60" width="140" height="90" rx="14" fill="#5A5E66" ${OL(6)}/><rect x="-85" y="-80" width="170" height="30" rx="10" fill="#9AA3B5" ${OL(5)}/></g>`;
 let f=W_(t+ln(8))+stamp(t,0.3,'БАБУШКА ВЕРНУЛАСЬ 👵','#E8C14E',480,72);if(t>2.8)f+=stamp(t,2.8,'БЕРЁМ В ДОЛЮ 🤝','#5AE07A',620,70);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.3),fx:540,fy:1100},fixed:f}}],
[ln(9),(t)=>{ let s=lot('#CFE3F2')+foodBus(540,1450,0.78,3,t);for(let i=0;i<8;i++)s+=person({x:60+i*140,y:1290+(i%2)*14,s:0.28,who:['minso','boy','mom','old'][i%4],look:[0,0],mouth:'smile',id:'z'+i});
 s+=cat(860,1760,0.4,t);
 let f=W_(t+ln(9))+stamp(t,0.3,'ОЧЕРЕДЬ ДО РЫНКА 🍲','#E8C14E',480,64);
 return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:1250},fixed:f}}],
[ln(10),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m3'})+bills(790,1560,0.9,22,1.2);
 let f=W_(t+ln(10));if(t>0.6)f+=priceTag(540,480,'выручка 1 200 €','#5AE07A',-5,0.9);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.3),fx:500,fy:1150},fixed:f}}],
[ln(11),(t)=>{ let s=lot('#CFE3F2')+foodBus(790,1560,0.5,3,t)+rich({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:'tense',brow:12,id:'r0'});
 s+=`<g transform="translate(300,1260)">${[0,1].map(i=>`<path d="M${-30+i*60},0 q8,40 0,70" stroke="#4FA3FF" stroke-width="12" fill="none" stroke-linecap="round" opacity="${0.6+0.4*Math.sin(t*6+i)}"/>`).join('')}</g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/3.1),fx:500,fy:1150},fixed:W_(t+ln(11))+stamp(t,0.2,'7-Й ДЕНЬ… 😢','#E8C14E',480,80)}}],
[ln(12),(t)=>{ let s=mountains()+foodBus(790,1580,0.5,3,t)+rich({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'r1'});
 if(t>1.6)s+=`<g opacity="${prog(t,1.6,2.0)}">${crate(560,1700,0.35)}</g>`;
 let f=W_(t+ln(12));if(t>0.4&&t<2.8)f+=stamp(t,0.4,'ЭТО МОЙ АВТОБУС! 🚌','#E8C14E',480,62);if(t>2.4)f+=priceTag(540,480,'14 000 € ✅','#5AE07A',-5,0.9);if(t>3.4)f+=stamp(t,3.4,'ДНЕВНИК С ДВОЙКОЙ 📒','#FF5A4E',700,62);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.8),fx:500,fy:1150},fixed:f}}],
[ln(13),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',brow:-4,id:'h3'})+bills(540,1600,1.3,30,1.3)+cat(840,1720,0.5,t);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/6.5),fx:540,fy:1200},fixed:W_(t+ln(13))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+6 700 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Катафалк → лимузин','3 500 €',['свадьбы — живые деньги','36 515 € в запасе'],['невесты бегут 🏃‍♀️','мрачный вид'],'#4FA3FF'];
const CB=['Б','Бентли с аукциона','9 000 €',['бренд — деньги','огромная наценка'],['ключи у приставов 🔑','тест-драйва нет'],'#FF8A3A'];
function schoolBus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-480" y="-340" width="960" height="270" rx="40" fill="#F2B21E" ${OL(10)}/><rect x="-480" y="-130" width="960" height="40" fill="#16131b"/>${[0,1,2,3,4].map(i=>`<rect x="${-420+i*150}" y="-300" width="110" height="90" rx="10" fill="#6FA8D8" ${OL(5)}/>`).join('')}<rect x="360" y="-300" width="90" height="170" rx="10" fill="#6FA8D8" ${OL(5)}/>${[-260,260].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#9AA3B5"/>`).join('')}${txt(-100,-170,'SCHOOL BUS',{size:50,weight:900,fill:'#16131b'})}</g>`}
function volga(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-480,-80 L-480,-210 Q-470,-250 -420,-250 L-250,-262 L-150,-390 L190,-390 L300,-262 L440,-250 Q490,-240 490,-200 L490,-80Z" fill="#101014" ${OL(10)}/><path d="M-130,-368 L-100,-270 L-260,-262 L-160,-368Z M-70,-368 L170,-368 L260,-270 L-50,-270Z" fill="#6FA8D8" ${OL(5)}/>${[-300,300].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#C8CCD4"/>`).join('')}<rect x="470" y="-200" width="30" height="26" fill="#F4F1E8"/><rect x="-495" y="-200" width="26" height="26" fill="#D8322C"/></g>`}
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:1000,s:0.85,model:'sprinter',col:'#16131b',shine:1});if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${txt(540,330,'💍 СВАДЕБНЫЙ ЛИМУЗИН',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=carHD({x:540,y:1000,s:0.85,model:'bentley',col:'#2A4A3A',shine:1});if(t>3.8)s+=`<g opacity="${prog(t,3.8,4.1)}">${txt(540,330,'🔑 КЛЮЧИ У ПРИСТАВОВ',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,model:'sprinter',col:'#16131b'})+carHD({x:800,y:900,s:0.4,model:'bentley',col:'#2A4A3A'});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 18',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 17',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
