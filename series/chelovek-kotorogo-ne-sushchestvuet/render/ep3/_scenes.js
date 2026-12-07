// ---------- СЕРИЯ 3: «КВАРТИРА СВЕРХУ» ----------
const scenes=[];function S(a,b,fn){scenes.push({a,b,fn})}

function pressCard(x,y,s,rot){
 return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-300" y="-190" width="600" height="380" rx="26" fill="#F4F1E8" ${OL(8)}/><rect x="-300" y="-190" width="600" height="96" rx="26" fill="#B3261E"/><rect x="-300" y="-120" width="600" height="26" fill="#B3261E"/>`+
 txt(0,-128,'ПРЕСС-КАРТА',{size:48,weight:900})+
 `<rect x="-260" y="-60" width="170" height="210" rx="12" fill="#C2562A" ${OL(6)}/><circle cx="-175" cy="10" r="52" fill="${C.skin}" ${OL(5)}/><circle cx="-195" cy="5" r="17" fill="none" stroke="${K}" stroke-width="6"/><circle cx="-155" cy="5" r="17" fill="none" stroke="${K}" stroke-width="6"/><path d="M-235,150 Q-175,80 -115,150Z" fill="#4F6B3A"/>`+
 txt(-60,-20,'Громова София',{size:40,weight:800,fill:'#16223A',anchor:'start'})+txt(-60,30,'ОТДЕЛ',{size:34,weight:800,fill:'#B3261E',anchor:'start'})+txt(-60,70,'РАССЛЕДОВАНИЙ',{size:34,weight:800,fill:'#B3261E',anchor:'start'})+txt(-60,130,'«Городской вестник»',{size:28,weight:600,fill:'#5C6B85',anchor:'start'})+`</g>`;
}

function caseFile(t,mode){ // mode 'suspects' | 'list'
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#3A2A1E"/>`;
 s+=`<rect x="80" y="120" width="920" height="1680" fill="#C9A26A" ${OL(8)}/><rect x="110" y="150" width="860" height="1620" fill="#F4F1E8" ${OL(6)}/>`;
 s+=txt(540,250,'АРХИВНОЕ ДЕЛО',{size:58,weight:900,fill:'#16223A'})+txt(540,310,'11 детей · 2003–2006',{size:36,weight:700,fill:'#B3261E'});
 s+=`<path d="M150,350 L930,350" stroke="#16223A" stroke-width="5"/>`;
 const names=['Белова Анна','Кравцов Илья','Мусина Дина','Петров Егор','Ли Майя','Зуев Артём','Огнева Ксения','Сорокин Глеб','Тихонова Ева','Шахов Тимур'];
 if(mode==='list'){
  names.forEach((n,i)=>{const y=420+i*92;s+=txt(160,y,`${i+1}.`,{size:36,weight:700,fill:'#5C6B85',anchor:'start'})+txt(230,y,n,{size:36,weight:600,fill:'#2A3346',anchor:'start'})+`<path d="M230,${y-12} L${230+n.length*19},${y-12}" stroke="#2A3346" stroke-width="3" opacity=".5"/>`});
  const y=420+10*92+30;const k=prog(t,0.6,1.1);
  s+=`<rect x="140" y="${y-70}" width="800" height="230" rx="16" fill="#FFE9A8" opacity="${k}"/>`;
  s+=txt(160,y,'11.',{size:42,weight:900,fill:'#B3261E',anchor:'start'})+txt(230,y,'Ветров Лев Олегович',{size:44,weight:900,fill:'#16223A',anchor:'start'});
  s+=txt(230,y+56,'17.03.1998',{size:34,weight:600,fill:'#5C6B85',anchor:'start'});
  s+=`<g opacity="${prog(t,2.5,3.0)}">${txt(230,y+120,'→ новое имя: ИЛЬЯ САВИН',{size:40,weight:900,fill:'#B3261E',anchor:'start'})}</g>`;
  s+=`<ellipse cx="530" cy="${y-14}" rx="400" ry="70" fill="none" stroke="#C62828" stroke-width="9" stroke-dasharray="1700" stroke-dashoffset="${1700*(1-prog(t,1.0,1.8))}"/>`;
 } else {
  s+=txt(160,430,'Схема:',{size:40,weight:800,fill:'#16223A',anchor:'start'});
  ['запись о рождении переписывается,','ребёнок «исчезает» из документов,','его передают семье за деньги.'].forEach((l,i)=>s+=txt(160,500+i*60,l,{size:36,weight:500,fill:'#2A3346',anchor:'start'}));
  s+=txt(160,760,'Подозреваемые:',{size:40,weight:800,fill:'#16223A',anchor:'start'});
  const k=prog(t,1.2,1.8);
  s+=`<rect x="140" y="${800}" width="800" height="90" rx="12" fill="#FFE9A8" opacity="${k}"/>`;
  s+=txt(160,860,'Ветров О. О. — архивариус ЗАГС',{size:40,weight:700,fill:'#16223A',anchor:'start'});
  s+=txt(160,950,'Ветров Г. О. — майор милиции',{size:40,weight:700,fill:'#16223A',anchor:'start'});
  s+=`<g transform="translate(720,1250) rotate(6)"><rect x="-170" y="-210" width="340" height="420" fill="#fff" ${OL(6)}/><rect x="-140" y="-180" width="280" height="300" fill="#C9B99A"/>${`<g transform="translate(0,-40) scale(.55)"><circle r="150" fill="${C.skin}" ${OL(8)}/><circle cx="-60" cy="-10" r="40" fill="none" stroke="${K}" stroke-width="10"/><circle cx="60" cy="-10" r="40" fill="none" stroke="${K}" stroke-width="10"/><path d="M-60,80 Q0,70 60,80 M-90,40 Q0,30 90,40" fill="none" stroke="#5A3A26" stroke-width="16"/><path d="M-150,-40 C-150,-170 150,-170 150,-40 C120,-110 -120,-110 -150,-40Z" fill="#4A2E22"/></g>`}${txt(0,175,'О. Ветров, 2005',{size:30,weight:600,fill:'#2A3346',extra:'font-style="italic"'})}</g>`;
 }
 return s;
}

function hoodie(o){ // фигура в горчичном худи с капюшоном, лица не видно
 let s=`<g transform="translate(${o.x},${o.y}) scale(${o.s||1})">`;
 s+=`<path d="M-345,760 C-350,430 -272,288 -130,246 L130,246 C272,288 350,430 345,760Z" fill="${C.mustard}" ${OL()}/>`;
 s+=`<path d="M-190,240 C-230,40 -170,-230 0,-236 C170,-230 230,40 190,240 C120,290 -120,290 -190,240Z" fill="${C.mustardD}" ${OL()}/>`;
 s+=`<ellipse cx="${o.turn?20:0}" cy="10" rx="118" ry="150" fill="#090C16" ${OL(6)}/>`;
 if(o.eyes)s+=`<circle cx="-30" cy="0" r="6" fill="#DDE6F5" opacity=".8"/><circle cx="50" cy="0" r="6" fill="#DDE6F5" opacity=".8"/>`;
 if(o.wave!==undefined){const a=Math.sin(o.wave*9)*14;
  s+=`<g transform="rotate(${a} 300 360)">`+limb(290,420,420,200,360,-40,C.mustard,92)+`<g transform="translate(360,-90)"><ellipse rx="56" ry="66" fill="${C.skin}" ${OL()}/>${[-36,-12,12,36].map(x=>`<rect x="${x-11}" y="-130" width="22" height="70" rx="11" fill="${C.skin}" ${OL(5)}/>`).join('')}</g></g>`;
 }
 if(o.pet)s+=limb(-285,420,-420,460,-360+Math.sin(o.pet*5)*30,340,C.mustard,92);
 s+=`</g>`;return s;
}

function kitchenFeed(t,wave){
 let s=`<rect x="-200" y="-200" width="1500" height="2400" fill="#3E5A5A"/>`;
 s+=`<rect x="60" y="120" width="420" height="420" fill="#0C1430" ${OL()}/><path d="M270,120 L270,540 M60,330 L480,330" stroke="${K}" stroke-width="9"/>`;
 s+=`<rect x="560" y="100" width="480" height="300" fill="#6B8A84" ${OL()}/><path d="M800,100 L800,400" stroke="${K}" stroke-width="7"/>`;
 s+=`<rect x="-200" y="1250" width="1500" height="900" fill="#5A4636" ${OL()}/>`;
 s+=`<g transform="translate(860,1210)"><rect x="-40" y="-90" width="80" height="90" rx="10" fill="#F4F1E8" ${OL(6)}/><path d="M40,-70 Q75,-45 40,-20" fill="none" ${OL(7)}/></g>`;
 s+=hoodie({x:540,y:1000,s:0.7,wave:wave?t:undefined,pet:wave?undefined:t,eyes:false});
 s+=cat({x:250,y:1124,s:0.6,look:0.8,hiss:wave?1:0.4,tail:Math.sin(t*8)*0.5,id:'kf'});
 return s;
}
function feedFX(t,label){
 let s=`<rect width="1080" height="1920" fill="#1A5C5C" opacity=".35" style="mix-blend-mode:color"/>`;
 s+=`<g opacity=".18">${[...Array(64)].map((_,i)=>`<rect x="0" y="${i*30+(FRAME%3)*10}" width="1080" height="6" fill="#000"/>`).join('')}</g>`;
 s+=`<rect x="20" y="20" width="1040" height="1880" fill="none" stroke="#BFF5EC" stroke-width="4" opacity=".6"/>`;
 const sec=String(7+Math.floor(t)).padStart(2,'0');
 s+=`<circle cx="80" cy="100" r="18" fill="#FF3B30" opacity="${FRAME%24<14?1:0.2}"/>`+txt(115,114,`REC · ${label}`,{size:40,weight:800,fill:'#DFFFF8',anchor:'start',family:'JetBrains Mono'})+txt(1040,1860,`23:41:${sec}`,{size:40,weight:700,fill:'#DFFFF8',anchor:'end',family:'JetBrains Mono'});
 return s;
}

function photoWall(){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#1A1F2A"/>`;
 const pos=[];for(let r=0;r<7;r++)for(let c=0;c<5;c++)pos.push([-120+c*290+(r%2)*60+rnd(r*5+c)*30,120+r*260+rnd(r+c*3)*30,-8+rnd(r*7+c)*16]);
 for(let i=1;i<pos.length;i+=2){const a=pos[i],b=pos[(i*7)%pos.length];s+=`<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="#C62828" stroke-width="4" opacity=".8"/>`}
 pos.forEach((p,i)=>{const v=i%4;s+=`<g transform="translate(${p[0]},${p[1]}) rotate(${p[2]})"><rect x="-110" y="-120" width="220" height="230" fill="#F4F1E8" ${OL(5)}/><clipPath id="pw${i}"><rect x="-96" y="-106" width="192" height="170"/></clipPath><g clip-path="url(#pw${i})"><rect x="-96" y="-106" width="192" height="170" fill="${['#2A3B63','#55658A','#6B4A30','#3E5A5A'][v]}"/><g transform="translate(0,${v===1?-10:10}) scale(.3)">${mark({x:0,y:0,s:1,open:v===1?0.03:0.9,look:[v*4-6,0],id:'pw'+i})}</g></g><circle cx="0" cy="-118" r="9" fill="#C62828" ${OL(3)}/>${txt(0,96,['сон 03:17','завтрак','выход 8:40','архив'][v],{size:24,weight:600,fill:'#333',family:'Inter'})}</g>`});
 return s;
}
function monitors(){
 let s='';
 [[120,1500],[560,1500]].forEach(([x,y],i)=>{s+=`<rect x="${x}" y="${y}" width="400" height="260" rx="14" fill="#0B1A1E" ${OL(8)}/><rect x="${x+18}" y="${y+18}" width="364" height="224" fill="#2A6C6A"/>`+txt(x+30,y+56,i?'кв.44 · спальня':'кв.44 · кухня',{size:24,weight:700,fill:'#DFFFF8',anchor:'start',family:'JetBrains Mono'})+`<rect x="${x+170}" y="${y+260}" width="60" height="70" fill="#222" ${OL(5)}/>`});
 s+=`<rect x="-400" y="1820" width="1900" height="400" fill="#3A2A20" ${OL()}/>`;
 return s;
}
function notebook(t){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#1A1F2A"/>`;
 s+=`<g transform="rotate(-4 540 960)"><rect x="140" y="180" width="800" height="1560" rx="18" fill="#F7F3E6" ${OL(8)}/>`;
 for(let i=0;i<24;i++)s+=`<path d="M180,${420+i*56} L900,${420+i*56}" stroke="#9FB6D6" stroke-width="3"/>`;
 s+=`<path d="M240,180 L240,1740" stroke="#E07A7A" stroke-width="4"/>`;
 s+=txt(540,320,'КАК БЫТЬ МАРКОМ',{size:66,weight:900,fill:'#1E2A5A',extra:'font-style="italic" transform="rotate(-2 540 320)"'});
 const lines=['• кофе — 2 ложки сахара','• часы — на ЛЕВОЙ руке','• говорит «короче»','• шрам — подбородок, слева','• спит крепко (таблетки?)','• кот: Пиксель — не любит чужих','• мама: трёт кольцо, когда врёт'];
 lines.forEach((l,i)=>{const k=prog(t,0.3+i*0.75,0.7+i*0.75);s+=`<g opacity="${k}">${txt(270,470+i*112,l,{size:38,weight:600,fill:'#1E2A5A',anchor:'start',extra:'font-style="italic"'})}</g>`});
 s+=`</g>`;
 return s;
}

// 1. Крючок: пресс-карта выпадает из сумки
S(0,2.3,t=>{
 let s=archiveBg()+desk();
 const k=prog(t,0,0.45);
 s+=`<g transform="translate(260,1380) rotate(-12)"><path d="M-170,-120 L170,-120 L190,130 L-190,130Z" fill="#8A5A2B" ${OL()}/><path d="M-170,-120 Q0,-200 170,-120" fill="none" stroke="${K}" stroke-width="10"/></g>`;
 s+=pressCard(lerp(330,600,k),lerp(1300,1560,k),0.95,lerp(-30,-6,k));
 s+=overlay('#0E1A12',0.35)+glow(560,1500,520,300,'gWarm',0.6);
 const punch=t>0.45?1+0.08*(1-prog(t,0.45,0.6)):1;
 return {svg:s,cam:{s:punch*lerp(1.25,1.35,t/2.3),fx:560,fy:1480}};
});
// 2. Соня серьёзна
S(2.3,10.0,t=>{
 const G=t+2.3;
 let s=archiveBg();
 s+=mark({x:300,y:1080,s:0.9,look:[20,0],turn:0.6,mouth:'tense',browUp:G>5?8:0,id:'m2'});
 s+=sonya({x:780,y:1110,s:0.95,look:[-14,0],mouth:talking(G,2.4,9.6)?'open':'flat',arm:'lean',id:'s2'});
 s+=desk()+pressCard(560,1600,0.5,-6);
 s+=overlay('#0E1A12',0.45)+glow(170,1180,420,420,'gWarm',0.8);
 return {svg:s,cam:{s:lerp(1.05,1.2,ease(t/7.7)),fx:lerp(560,700,ease(t/7.7)),fy:1020}};
});
// 3. Дело: подозреваемые
S(10.0,13.3,t=>({svg:caseFile(t,'suspects')+glow(540,900,700,900,'gWarm',0.2),subY:1480,cam:{s:lerp(1.05,1.2,t/3.3),fx:540,fy:lerp(800,980,ease(t/3.3))}}));
// 4. «Мой отец»
S(13.3,15.2,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#16264A"/>`+archiveBg();
 s+=mark({x:540,y:1100,s:2.1,open:1.1,pupil:lerp(1,0.6,prog(t,0.1,0.4)),look:[0,10],browUp:12,mouth:t>0.15&&t<1.1&&Math.sin(t*22)>0?'open':'tense',id:'m4'});
 s+=overlay('#0A1430',0.55)+glow(540,950,600,700,'gWarm',0.25);
 return {svg:s,cam:{s:lerp(1,1.1,t/1.9),fx:540,fy:1060}};
});
// 5. Список: № 11
S(15.2,20.5,t=>({svg:caseFile(t,'list')+glow(540,900,700,900,'gWarm',0.2),subY:1480,cam:{s:lerp(1.0,1.3,ease(t/5.3)),fx:540,fy:lerp(900,1380,ease(t/3))}}));
// 6. Фото Ильи Савина
S(20.5,23.9,t=>{
 let s=archiveBg()+desk()+overlay('#0E1A12',0.5);
 s+=`<g transform="translate(540,960) rotate(-3)"><rect x="-330" y="-430" width="660" height="820" fill="#fff" ${OL(8)}/><rect x="-290" y="-390" width="580" height="620" fill="#8FA7C9"/>`;
 s+=`<clipPath id="ph6"><rect x="-290" y="-390" width="580" height="620"/></clipPath><g clip-path="url(#ph6)">${mark({x:0,y:-60,s:1.2,lev:true,look:[0,0],mouth:'flat',id:'lv'})}</g>`;
 s+=txt(0,300,'Илья Савин · 2016',{size:42,weight:700,fill:'#2A3346',extra:'font-style="italic"'})+`</g>`;
 const k=prog(t,1.4,2.0);
 s+=`<ellipse cx="${540+70}" cy="${960-60+165}" rx="90" ry="60" fill="none" stroke="#C62828" stroke-width="10" stroke-dasharray="500" stroke-dashoffset="${500*(1-k)}"/>`;
 s+=`<g opacity="${prog(t,2.0,2.3)}">${txt(830,1010,'нет шрама',{size:50,weight:900,fill:'#FF5A4E',extra:'transform="rotate(-6 830 1010)"'})}</g>`;
 s+=hand(860,1650,-25,false);
 return {svg:s,cam:{s:lerp(1.1,1.25,t/3.4),fx:560,fy:1000}};
});
// 7. Адрес
S(23.9,28.4,t=>{
 const G=t+23.9;
 let s=archiveBg();
 s+=mark({x:300,y:1080,s:0.9,look:G>27.6?[0,-22]:[20,0],turn:G>27.6?0:0.6,browUp:G>27.6?16:6,mouth:'tense',id:'m7'});
 s+=sonya({x:780,y:1110,s:0.95,look:[-14,0],mouth:talking(G,23.95,27.9)?'open':'flat',arm:'lean',id:'s7'});
 s+=desk();
 s+=`<g transform="translate(560,1420) rotate(-4)"><rect x="-260" y="-110" width="520" height="220" rx="16" fill="#FFF8DC" ${OL(7)}/>${txt(0,-30,'ул. Лесная, д. 7',{size:44,weight:700,fill:'#16223A',extra:'font-style="italic"'})}${txt(0,50,'кв. 48',{size:64,weight:900,fill:'#B3261E',extra:'font-style="italic"'})}</g>`;
 s+=overlay('#0E1A12',0.45)+glow(170,1180,420,420,'gWarm',0.8);
 return {svg:s,cam:{s:G<27.6?lerp(1.05,1.2,prog(G,24,25.5)):lerp(1.2,1.05,prog(G,27.6,28.4)),fx:G<27.6?560:380,fy:G<27.6?lerp(1100,1350,prog(G,24,25.5)):lerp(1350,900,prog(G,27.6,28.4))}};
});
// 8. Лестница, дверь 48 приоткрыта
S(28.4,32.2,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#2A3346"/>`;
 for(let i=0;i<12;i++){const y=1900-i*90,x=-300+i*70;s+=`<path d="M${x},${y} L${x+700},${y} L${x+700},${y+90} L${x},${y+90}Z" fill="${i%2?'#4A4A5A':'#55556A'}" ${OL(5)}/>`}
 s+=`<path d="M-300,1900 L560,860" stroke="${K}" stroke-width="22"/><path d="M-300,1900 L560,860" stroke="#7A5A3A" stroke-width="12"/>`;
 s+=`<rect x="560" y="300" width="400" height="760" fill="#2B2E35" ${OL()}/>`;
 const op=prog(t,0.8,2.4);
 s+=`<rect x="600" y="340" width="320" height="720" fill="#0B1A1E"/><rect x="600" y="340" width="${lerp(10,120,op)}" height="720" fill="#2FA59A" opacity=".75"/>`;
 s+=`<path d="M600,340 L${600+lerp(10,120,op)},360 L${600+lerp(10,120,op)},1040 L600,1060Z" fill="#5A3A2C" ${OL(6)}/>`;
 s+=`<g transform="translate(${830},${300})"><rect x="-70" y="-90" width="140" height="70" rx="10" fill="#C9A44A" ${OL(5)}/>${txt(0,-38,'48',{size:52,weight:900,fill:'#16223A'})}</g>`;
 s+=overlay('#0A1430',0.5)+glow(660,700,260,520,'gTeal',0.9*op);
 return {svg:s,cam:{s:lerp(1.0,1.25,ease(t/3.8)),fx:lerp(400,700,ease(t/3.8)),fy:lerp(1300,700,ease(t/3.8))},flash:t<0.15?['#000',0.6]:null};
});
// 9. Стена с фотографиями
S(32.2,39.1,t=>{
 let s=photoWall()+monitors();
 s+=`<g transform="translate(${lerp(1250,900,prog(t,0,1.2))},1500) scale(1.1)"><path d="M-200,420 C-205,180 -150,70 -60,40 L60,40 C150,70 205,180 200,420Z" fill="${C.mustard}" ${OL()}/><ellipse cx="0" cy="-90" rx="130" ry="150" fill="#2A1A14" ${OL()}/></g>`;
 s+=overlay('#0A1430',0.55);
 const bx=lerp(200,900,(Math.sin(t*0.9)+1)/2),by=lerp(500,1100,(Math.cos(t*0.7)+1)/2);
 s+=`<circle cx="${bx}" cy="${by}" r="260" fill="url(#gWhite)" style="mix-blend-mode:screen"/>`+glow(520,1600,600,300,'gTeal',0.8);
 return {svg:s,cam:{s:lerp(1.2,1.0,ease(t/6.9)),fx:lerp(400,560,t/6.9),fy:lerp(700,1000,t/6.9)}};
});
// 10. Тетрадь
S(39.1,45.6,t=>({svg:notebook(t)+overlay('#0A1430',0.15)+glow(540,900,700,800,'gWhite',0.35),cam:{s:lerp(1.05,1.2,t/6.5),fx:540,fy:lerp(700,1150,ease(t/6.5))},hideV:'M'}));
// 11. Монитор: кухня, прямо сейчас
S(45.6,52.4,t=>{
 let s=`<g transform="translate(540,960) scale(${lerp(0.55,1,prog(t,0,1.2))}) translate(-540,-960)">${kitchenFeed(t,false)}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:feedFX(t,'КВ.44 · КУХНЯ')};
});
// 12. Машет левой рукой
S(52.4,55.6,t=>{
 let s='';
 if(t<1.9)s+=kitchenFeed(t+7,true);
 else{s+=photoWall()+overlay('#0A1430',0.6)+mark({x:540,y:1120,s:2.1,open:1.15,pupil:0.5,look:[0,0],browUp:16,mouth:'open',id:'m12'})+glow(540,1100,600,800,'gTeal',0.8);}
 return {svg:s,cam:t<1.9?{s:lerp(1,1.15,t/1.9),fx:560,fy:900}:{s:lerp(1.0,1.1,(t-1.9)/1.3),fx:540,fy:1060},fixed:t<1.9?feedFX(t+7,'КВ.44 · КУХНЯ'):''};
});
// 13. Титр
S(55.6,60.4,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#050508"/>`;
 const rev=prog(t,0.1,1.8);
 const title=`<g font-family="Inter" font-weight="900" font-size="100" fill="#F4F1E8" text-anchor="middle" stroke="${K}" stroke-width="4"><text x="540" y="600" transform="rotate(-2 540 600)">ЧЕЛОВЕК,</text><text x="540" y="740" transform="rotate(1 540 740)">КОТОРОГО</text><text x="540" y="880" transform="rotate(-1 540 880)">НЕ СУЩЕСТВУЕТ</text></g>`;
 s+=`<clipPath id="rv"><rect x="0" y="400" width="${1080*rev}" height="600"/></clipPath><g clip-path="url(#rv)">${title}</g>`;
 if(t>2.0&&t<2.18)s+=`<g transform="translate(16,-6)" opacity=".55">${title}</g>`;
 s+=`<g opacity="${prog(t,1.4,2.0)}">${stickBoy(470,1140,'#2B4FA0',1.1)}${stickBoy(610,1140,'#E9B526',1.1)}<path d="M430,1000 L520,1020 L430,1050 L520,1070 L430,1100 L515,1120" stroke="#2B4FA0" stroke-width="10" fill="none" opacity=".9"/></g>`;
 s+=`<g opacity="${prog(t,1.8,2.3)}">${txt(540,1300,'СЕРИЯ 3',{size:64,weight:900,fill:C.mustard})}</g>`;
 s+=`<g opacity="${prog(t,2.4,2.9)}">${txt(540,1430,'Кто в его худи? Версии — в комменты',{size:42,weight:700})}${txt(540,1500,'Серия 4 — завтра',{size:40,weight:600,fill:'#9AA3B5'})}</g>`;
 const fo=t>4.2?prog(t,4.2,4.8):0;
 return {svg:s+(fo?`<rect x="-400" y="-400" width="1900" height="2800" fill="#000" opacity="${fo}"/>`:''),cam:{s:lerp(1,1.05,t/4.8),fx:540,fy:960},noSubs:true};
});
window.TRANS=t=>(t>=2.25&&t<2.33?`<rect width="${W}" height="${H}" fill="#fff" opacity=".7"/>`:'')+(t>=54.25&&t<54.33?`<rect width="${W}" height="${H}" fill="#fff" opacity=".9"/>`:'');
