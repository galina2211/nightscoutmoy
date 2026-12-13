// «ПЕРЕКУП С НУЛЯ» — серия 18: «Катафалк»
const START=40015;
const EV=[[ln(3)+3.0,-3500],[ln(4)+3.0,-4000],[ln(7)+0.8,-800],[ln(10)+2.0,8500]];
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
function hearse(x,y,s,t=0,st=0){let c=carHD({x,y,s,model:'sprinter',col:'#16131b',shine:1});
 c+=`<g transform="translate(${x},${y}) scale(${s})">`;
 if(st>=1)c+=`<rect x="-380" y="-380" width="420" height="150" rx="10" fill="#3A3A44" ${OL(7)}/><path d="M-340,-360 L0,-360 L0,-250 L-340,-250Z" fill="#6A4A30" ${OL(5)}/>`;
 if(st>=2)c+=`<path d="M-560,-400 L-420,-400" stroke="#E8C14E" stroke-width="14"/>${[0,1,2].map(i=>`<circle cx="${-520+i*70}" cy="-440" r="16" fill="${['#FF5A8A','#4FA3FF','#5AE07A'][(i+Math.floor(t*6))%3]}"/>`).join('')}`;
 return c+`</g>`}
const coffin=(x,y,s,t,knock)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(${knock?Math.sin(t*40)*3:0})"><path d="M-260,-30 L-200,-110 L200,-110 L260,-30 L200,70 L-200,70Z" fill="#6A4A30" ${OL(9)}/><path d="M-200,-60 L200,-60" stroke="#3A2A18" stroke-width="8"/></g>`;
const dust=(t)=>[0,1,2,3].map(i=>{const k=(t*0.6+i*0.25)%1;return `<circle cx="${700+i*60}" cy="${1250-k*200}" r="${20+k*40}" fill="#9A9AA2" opacity="${(1-k)*0.4}"/>`}).join('');
seq([
[0,(t)=>{ if(t<3.3){const sh=Math.sin(t*90)*(t<0.3?16:2.5);return {svg:`<g transform="translate(${sh},0)">${lot('#CFE3F2')+hearse(540,1330,0.85,t,0)}</g>`,cam:{s:1.05+t*0.02,fx:540,fy:1100},fixed:W_(t)+panel(420,'КАТАФАЛК ЗА 3 500 €','#E8C14E','#16131b',70)+stamp(t,0.4,'КТО СТУЧИТ В ГРОБУ? 😱','#FF5A4E',700,62)}}
 const k=prog(t,3.3,3.7);return {svg:`<rect x="-500" y="-100" width="2100" height="2300" fill="#1A1A20"/>${coffin(540,1250,1.5,t,true)}<rect x="-500" y="-100" width="2100" height="2300" fill="#000" opacity="${0.45*(1-k)}"/>`,cam:{s:lerp(1.2,1.05,(t-3.3)/4),fx:540,fy:1250},fixed:W_(t)+stamp(t,3.6,'ТУК-ТУК… 👻','#E8C14E',700,80)+stamp(t,5.2,'УЗНАЕШЬ В КОНЦЕ 👀','#FF5A4E',860,62)}}],
[ln(2),(t)=>{ const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,500) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`;if(t>2.8)f+=stamp(t,2.8,'ВЫ ПРОСИЛИ МИНУС 📉','#FF5A4E',700,62);
 return {svg:lot('#CFE3F2')+hearse(540,1330,0.85,t,0),cam:{s:lerp(1,1.05,t/4.5),fx:540,fy:1150},fixed:f}}],
[ln(3),(t)=>{ let s=yard()+hearse(790,1560,0.5,t,0)+seller({x:320,y:1060,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 let f=W_(t+ln(3));if(t>0.6&&t<3.8)f+=stamp(t,0.6,'«КАК НОВЫЙ» ✨','#5AE07A',480,66);if(t>3.8)f+=stamp(t,3.8,'ПРИЗРАКИ В КОМПЛЕКТЕ 👻','#FF5A4E',480,56);
 return {svg:s,cam:{s:lerp(1,1.07,t/6.8),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>{ const st=Math.floor(clamp((t-2.4)/1.2,0,2));let s=garage()+hearse(790,1520,0.5,t,st)+mikh({x:300,y:1060,s:1.05,look:[16,6],turn:0.4,mouth:tk(t),brow:-10,id:'m1'});
 let f=W_(t+ln(4));if(t<2.2)f+=stamp(t,0.4,'ЛИМУЗИН ИЗ КАТАФАЛКА? 🚘','#E8C14E',480,56);
 [['✅ растянуть кузов',2.2],['✅ диван',3.2],['✅ цветомузыка',4.2]].forEach(([l,a],i)=>{if(t>a)f+=`<g opacity="${prog(t,a,a+0.3)}">${txt(540,560+i*92,l,{size:58,weight:900,fill:'#5AE07A',stroke:'#000',sw:9})}</g>`});
 if(t>5.2)f+=priceTag(800,420,'ремонт 4 000 €','#FF5A4E',-5,0.8);
 return {svg:s,cam:{s:lerp(1,1.06,t/6.3),fx:500,fy:1150},fixed:f}}],
[ln(5),(t)=>{ const dx=prog(t,0.3,3.0)*500;let s=road(t,120)+hearse(300+dx,1480,0.7,t,2);
 s+=person({x:880,y:1180,s:0.7,who:'old',look:[-10,2],turn:-0.3,mouth:'flat',id:'w0'});
 let f=W_(t+ln(5));if(t<2.6)f+=stamp(t,0.3,'ПЕРВЫЙ ВЫЕЗД: СВАДЬБА 💒','#E8C14E',480,56);else f+=stamp(t,2.8,'НЕВЕСТА ВИДИТ… 😳','#FF5A4E',480,66);
 return {svg:s,cam:{s:lerp(1,1.04,t/5.8),fx:540,fy:1250},fixed:f}}],
[ln(6),(t)=>{ let s=lot('#CFE3F2')+hearse(790,1560,0.5,t,2)+lady({x:320,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:10,id:'l1'});
 let f=W_(t+ln(6))+stamp(t,0.3,'Я ПЕРЕДУМАЛА! 😱','#FF5A4E',480,70);
 return {svg:s,cam:{s:lerp(1,1.08,t/3.2),fx:500,fy:1100},fixed:f}}],
[ln(7),(t)=>{ const gx=300+prog(t,0.6,3.6)*1000;let s=lot('#CFE3F2')+hearse(560,1450,0.6,t,2)+lady({x:gx,y:1300,s:0.6,look:[18,0],turn:0.5,mouth:'open',id:'l2',rot:Math.sin(t*14)*5});
 let f=W_(t+ln(7));if(t<2.2)f+=stamp(t,0.3,'НЕВЕСТА СБЕЖАЛА 🏃‍♀️💨','#E8C14E',480,56);else f+=stamp(t,2.2,'АВАНС НАЗАД 800 € ❌','#FF5A4E',480,56);
 return {svg:s,cam:{s:1.02,fx:540,fy:1200},fixed:f}}],
[ln(8),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m2'})+hearse(800,1560,0.45,t,2);
 let f=W_(t+ln(8));if(t>2.4)f+=stamp(t,2.4,'НОЧНОЙ КЛУБ ИЩЕТ 🎉','#5AE07A',480,62);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.6),fx:500,fy:1150},fixed:f}}],
[ln(9),(t)=>{ let s=BG('#1A1030')+stars()+hearse(540,1450,0.8,t,2);const c=['#FF5A8A','#4FA3FF','#5AE07A'];for(let i=0;i<4;i++)s+=`<rect x="${100+i*260}" y="0" width="60" height="1500" fill="${c[(i+Math.floor(t*4))%3]}" opacity="0.12" transform="rotate(${i%2?12:-12} ${130+i*260} 0)"/>`;s+=dust(t);
 let f=W_(t+ln(9))+stamp(t,0.3,'ДИДЖЕЙ · ДЫМ · ГРОБ-БАР 🎧','#E8C14E',480,52);
 return {svg:s,cam:{s:lerp(1,1.05,t/5),fx:540,fy:1250},fixed:f}}],
[ln(10),(t)=>{ let s=BG('#1A1030')+hearse(790,1580,0.5,t,2)+rich({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'r1'});
 let f=W_(t+ln(10));if(t>0.6)f+=priceTag(540,480,'8 500 € ✅','#5AE07A',-5,0.9);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.4),fx:500,fy:1150},fixed:f}}],
[ln(11),(t)=>{ const lid=prog(t,0.8,1.6);let s=BG('#1A1030')+coffin(540,1300,1.4,t,t<0.8)+`<g opacity="${lid}">${mikh({x:540,y:1150,s:0.55,look:[0,0],turn:0,mouth:'smile',id:'mm'})}</g>`;
 return {svg:s,cam:{s:lerp(1.1,1.03,t/6),fx:540,fy:1200},fixed:W_(t+ln(11))+stamp(t,0.4,'ЭТО МИХАЛЫЧ! 😴','#E8C14E',480,76)+(t>3?stamp(t,3.0,'КЛУБ КУПИЛ ЕГО ТОЖЕ 🤝','#5AE07A',700,54):'')}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'flat',brow:6,id:'h3'})+bills(540,1600,0.8,6,1.2)+cat(840,1720,0.5,t);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#E8C14E" ${OL(10)}/>${txt(0,30,'+200 € · ПОЧТИ В НОЛЬ',{size:52,weight:900,fill:'#16131b'})}</g>`}}],
[ln(13),(t)=>choice(t,'A',ln(13))],
[ln(14),(t)=>choice(t,'B',ln(14))],
[ln(15),(t)=>choice(t,'AB',ln(15))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:50,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','Бентли с аукциона','9 000 €',['бренд — деньги','31 215 € в запасе'],['ключи у приставов 🔑','тест-драйва нет'],'#4FA3FF'];
const CB=['Б','Тесла Model S','14 000 €',['без бензина, модно','продаётся быстро'],['батарея 70% 🔋','новая — как 3 Гольфа'],'#FF8A3A'];
function schoolBus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-480" y="-340" width="960" height="270" rx="40" fill="#F2B21E" ${OL(10)}/><rect x="-480" y="-130" width="960" height="40" fill="#16131b"/>${[0,1,2,3,4].map(i=>`<rect x="${-420+i*150}" y="-300" width="110" height="90" rx="10" fill="#6FA8D8" ${OL(5)}/>`).join('')}<rect x="360" y="-300" width="90" height="170" rx="10" fill="#6FA8D8" ${OL(5)}/>${[-260,260].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#9AA3B5"/>`).join('')}${txt(-100,-170,'SCHOOL BUS',{size:50,weight:900,fill:'#16131b'})}</g>`}
function volga(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-480,-80 L-480,-210 Q-470,-250 -420,-250 L-250,-262 L-150,-390 L190,-390 L300,-262 L440,-250 Q490,-240 490,-200 L490,-80Z" fill="#101014" ${OL(10)}/><path d="M-130,-368 L-100,-270 L-260,-262 L-160,-368Z M-70,-368 L170,-368 L260,-270 L-50,-270Z" fill="#6FA8D8" ${OL(5)}/>${[-300,300].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#C8CCD4"/>`).join('')}<rect x="470" y="-200" width="30" height="26" fill="#F4F1E8"/><rect x="-495" y="-200" width="26" height="26" fill="#D8322C"/></g>`}
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:1000,s:0.85,model:'bentley',col:'#2A4A3A',shine:1});if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${txt(540,330,'🔑 КЛЮЧИ У ПРИСТАВОВ',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=carHD({x:540,y:1000,s:0.85,model:'tesla',col:'#C62828',shine:1});if(t>3.8)s+=`<g opacity="${prog(t,3.8,4.1)}">${txt(540,330,'🔋 БАТАРЕЯ 70%',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,model:'bentley',col:'#2A4A3A'})+carHD({x:800,y:900,s:0.4,model:'tesla',col:'#C62828'});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 19',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 18',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
