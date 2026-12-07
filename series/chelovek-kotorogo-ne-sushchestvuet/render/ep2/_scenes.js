// ---------- СЕРИЯ 2: «ЗАПИСЕЙ НЕ НАЙДЕНО» ----------
const talking=(t,a,b)=>t>=a&&t<b&&Math.sin(t*22)>-0.2;

function sonya(o){
 const lk=o.look||[0,0],T=(o.turn||0)*30,id=o.id||'so';
 let s=`<g transform="translate(${o.x},${o.y}) rotate(${o.rot||0}) scale(${o.s||1})">`;
 s+=`<path d="M-290,760 C-296,430 -232,282 -106,240 L106,240 C232,282 296,430 290,760Z" fill="#4F6B3A" ${OL()}/>`;
 s+=`<path d="M-106,240 C-120,300 -80,340 -40,330 M106,240 C120,300 80,340 40,330" fill="none" ${OL(7)}/>`;
 s+=`<rect x="-44" y="110" width="88" height="120" rx="20" fill="${C.skinD}" ${OL()}/>`;
 s+=`<path d="M-74,250 C-60,300 60,300 74,250 L66,170 L-66,170Z" fill="#1B1B21" ${OL()}/><path d="M-60,200 L60,200 M-62,225 L62,225" stroke="#33333C" stroke-width="6"/>`;
 s+=`<path d="M-200,290 L180,760" stroke="${K}" stroke-width="42" stroke-linecap="round"/><path d="M-200,290 L180,760" stroke="#8A5A2B" stroke-width="26" stroke-linecap="round"/>`;
 // пучок и карандаш
 s+=`<path d="M-70,-250 L60,-170" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M-70,-250 L60,-170" stroke="#F2C443" stroke-width="13" stroke-linecap="round"/><path d="M-70,-250 L-90,-262" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`;
 s+=`<circle cx="0" cy="-205" r="74" fill="#C2562A" ${OL()}/><path d="M-40,-230 Q0,-260 40,-220 M-50,-190 Q0,-170 50,-200" fill="none" stroke="#8E3A18" stroke-width="7" stroke-linecap="round"/>`;
 // голова
 s+=`<path d="M-122,-40 C-126,-150 -60,-172 0,-172 C60,-172 126,-150 122,-40 C118,62 70,140 0,152 C-70,140 -118,62 -122,-40Z" fill="${C.skin}" ${OL()}/>`;
 s+=`<ellipse cx="-122" cy="0" rx="20" ry="34" fill="${C.skin}" ${OL()}/><ellipse cx="122" cy="0" rx="20" ry="34" fill="${C.skin}" ${OL()}/>`;
 s+=`<g transform="translate(${T},0)">`;
 for(const sx of [-1,1]){
  s+=`<ellipse cx="${sx*50}" cy="-14" rx="24" ry="${Math.max(2,20*(o.open??1))}" fill="#fff" ${OL(5)}/>`;
  if((o.open??1)>0.3)s+=`<circle cx="${sx*50+lk[0]}" cy="${-14+lk[1]}" r="11" fill="#3F6E3A"/><circle cx="${sx*50+lk[0]+4}" cy="${-18+lk[1]}" r="4" fill="#fff"/>`;
  s+=`<circle cx="${sx*50}" cy="-14" r="48" fill="#fff" fill-opacity=".12" stroke="${K}" stroke-width="11"/>`;
  s+=`<path d="M${sx*50-30},${-80-(o.browUp||0)} Q${sx*50},${-96-(o.browUp||0)} ${sx*50+30},${-80-(o.browUp||0)}" fill="none" stroke="#9A4422" stroke-width="9" stroke-linecap="round"/>`;
  for(let i=0;i<6;i++)s+=`<circle cx="${sx*(55+rnd(i)*30)}" cy="${40+rnd(i+20)*25}" r="3.5" fill="#B8653E" opacity=".7"/>`;
 }
 s+=`<path d="M-2,-14 L2,-14" stroke="${K}" stroke-width="10"/><path d="M-12,30 Q0,44 12,30" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 if(o.mouth==='open')s+=`<ellipse cx="4" cy="90" rx="20" ry="15" fill="#5A2A2A" ${OL(6)}/>`;
 else s+=`<path d="M-28,88 Q6,104 34,80" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 s+=`</g>`;
 s+=`<path d="M-130,-30 C-150,-150 -60,-192 0,-186 C70,-192 150,-150 130,-30 C112,-110 60,-138 0,-136 C-60,-138 -112,-110 -130,-30Z" fill="#C2562A" ${OL()}/>`;
 s+=`<path d="M-118,-40 Q-142,40 -112,96" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-118,-40 Q-142,40 -112,96" fill="none" stroke="#C2562A" stroke-width="9" stroke-linecap="round"/>`;
 if(o.arm==='photo'){
  s+=limb(200,420,150,250,40,120,'#4F6B3A',86);
  s+=`<g transform="translate(20,60) rotate(-6)"><rect x="-70" y="-120" width="140" height="240" rx="22" fill="#24262E" ${OL()}/><circle cx="-34" cy="-86" r="12" fill="#555" ${OL(4)}/><circle cx="-34" cy="-52" r="9" fill="#FFE9A8"/></g>`;
  s+=`<ellipse cx="40" cy="150" rx="46" ry="40" fill="${C.skin}" ${OL()}/>`;
 }
 if(o.arm==='lean'){s+=limb(240,420,330,560,300,700,'#4F6B3A',86)}
 s+=`</g>`;return s;
}

function nina(o){
 const lk=o.look||[0,0],id=o.id||'ni';
 let s=`<g transform="translate(${o.x},${o.y}) rotate(${o.rot||0}) scale(${o.s||1})">`;
 s+=`<path d="M-360,760 C-365,430 -290,290 -140,252 L140,252 C290,290 365,430 360,760Z" fill="#D8C3A0" ${OL()}/>`;
 s+=`<path d="M-80,252 L0,400 L80,252Z" fill="#7A2335" ${OL()}/>`;
 s+=`<path d="M-140,252 L-60,560 M140,252 L60,560" stroke="${K}" stroke-width="7"/>`;
 for(let i=0;i<4;i++)s+=`<circle cx="-62" cy="${430+i*50}" r="9" fill="#8A6B4A" ${OL(4)}/>`;
 s+=`<rect x="-52" y="118" width="104" height="140" rx="24" fill="${C.skinD}" ${OL()}/>`;
 s+=`<path d="M-50,230 Q0,420 50,230" fill="none" stroke="#C9A44A" stroke-width="4"/><g transform="translate(0,410)"><circle cx="-26" cy="0" r="22" fill="#E8F2FF" fill-opacity=".4" stroke="${K}" stroke-width="6"/><circle cx="26" cy="0" r="22" fill="#E8F2FF" fill-opacity=".4" stroke="${K}" stroke-width="6"/></g>`;
 s+=`<path d="M-180,-20 C-200,-160 -110,-215 0,-212 C110,-215 200,-160 180,-20 L186,150 L120,150 L120,40 L-120,40 L-120,150 L-186,150Z" fill="#B9B6B0" ${OL()}/>`;
 s+=`<ellipse cx="0" cy="0" rx="156" ry="152" fill="${C.skin}" ${OL()}/>`;
 for(const sx of [-1,1]){
  s+=`<ellipse cx="${sx*55}" cy="-6" rx="28" ry="${Math.max(2,20*(o.open??1))}" fill="#fff" ${OL(5)}/>`;
  if((o.open??1)>0.3)s+=`<circle cx="${sx*55+lk[0]}" cy="${-6+lk[1]}" r="12" fill="#5A3A2A"/><circle cx="${sx*55+lk[0]+4}" cy="${-10+lk[1]}" r="4" fill="#fff"/>`;
  s+=`<path d="M${sx*90},${-4} L${sx*108},${-14} M${sx*90},${6} L${sx*110},${8}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
  s+=`<path d="M${sx*55-32},-52 Q${sx*55},${-62+(o.sad?sx*-8:0)} ${sx*55+32},-52" fill="none" stroke="#8F8A84" stroke-width="9" stroke-linecap="round"/>`;
  s+=`<circle cx="${sx*80}" cy="55" r="22" fill="#E88C8C" opacity=".4"/>`;
 }
 s+=`<path d="M-6,20 Q10,50 -10,56" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 if(o.mouth==='open')s+=`<ellipse cx="0" cy="96" rx="18" ry="13" fill="#6A2A2A" ${OL(6)}/>`;
 else s+=`<path d="M-30,94 Q0,${o.sad?86:104} 30,94" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 s+=`<path d="M-160,-40 C-160,-150 -80,-190 0,-188 C80,-190 160,-150 160,-40 C130,-110 60,-120 0,-112 C-60,-120 -130,-110 -160,-40Z" fill="#B9B6B0" ${OL()}/>`;
 s+=`<path d="M-80,-150 Q-40,-120 -20,-150 M30,-160 Q70,-130 100,-150" fill="none" stroke="#8F8A84" stroke-width="6" stroke-linecap="round"/>`;
 s+=`<g transform="translate(110,-130) rotate(30)"><rect x="-40" y="-14" width="80" height="28" rx="10" fill="#B79AD6" ${OL(5)}/></g>`;
 if(o.arm==='ear'){
  s+=limb(300,420,380,220,210,60,'#D8C3A0',96);
  s+=`<g transform="translate(180,20) rotate(16)"><rect x="-40" y="-100" width="80" height="170" rx="16" fill="#C9C2B4" ${OL()}/></g>`;
  s+=`<ellipse cx="205" cy="76" rx="48" ry="44" fill="${C.skin}" ${OL()}/><circle cx="182" cy="96" r="8" fill="#E2B33C" ${OL(3)}/>`;
 }
 s+=`</g>`;return s;
}

function ringHands(t){ // крупно: руки, большой палец трёт кольцо
 const th=Math.sin(t*7)*26;
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#E8D7A8"/>`;
 for(let i=0;i<24;i++){const x=-200+(i%6)*240+((Math.floor(i/6)%2)*120),y=-200+Math.floor(i/6)*520;s+=`<g transform="translate(${x},${y}) rotate(${-20+rnd(i)*40})"><ellipse rx="70" ry="48" fill="#F7D13C" ${OL(6)}/><ellipse cx="66" cy="-40" rx="32" ry="14" fill="#6FA34A" ${OL(5)}/></g>`}
 s+=`<rect x="-400" y="1350" width="1900" height="1000" fill="#B5764A" ${OL()}/>`;
 s+=limb(-300,1500,0,1400,300,1150,'#D8C3A0',220);
 s+=limb(1400,1600,1000,1500,760,1180,'#D8C3A0',220);
 s+=`<path d="M300,1020 C300,900 480,880 520,980 L700,980 C760,980 790,1060 760,1120 L760,1300 C760,1380 640,1400 560,1380 L380,1340 C300,1320 280,1200 300,1020Z" fill="${C.skin}" ${OL()}/>`;
 for(let i=0;i<4;i++)s+=`<path d="M${420+i*80},1000 L${420+i*80},1100" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 s+=`<rect x="574" y="1040" width="70" height="40" rx="14" fill="#E2B33C" ${OL(7)}/><path d="M584,1050 L630,1050" stroke="#FFF2B8" stroke-width="6" stroke-linecap="round"/>`;
 s+=`<path d="M${780},1200 C${740},1160 ${650+th},1100 ${620+th},1060 C${600+th},1030 ${640+th},1000 ${670+th},1030 C${720},1090 ${800},1150 ${820},1180Z" fill="${C.skinD}" ${OL()}/>`;
 s+=`<ellipse cx="${626+th}" cy="1040" rx="18" ry="14" fill="#F4D2BC" ${OL(4)}/>`;
 return s;
}

function archiveBg(){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#2E3B2E"/>`;
 for(let k=0;k<3;k++){const x0=-300+k*480;s+=`<rect x="${x0}" y="80" width="420" height="1300" fill="#5A4030" ${OL()}/>`;
  for(let r=0;r<6;r++){const y=110+r*210;s+=`<rect x="${x0+18}" y="${y}" width="384" height="185" fill="#3C2A1E"/>`;let x=x0+24;for(let i=0;i<9;i++){const bw=34+rnd(k*50+r*9+i)*14;const cols=['#3E5A3E','#6B3A2A','#2E4A6B','#7A6A3A','#4A3A5A'];s+=`<rect x="${x}" y="${y+30+rnd(i+r)*20}" width="${bw}" height="${150-rnd(i+r)*20}" fill="${cols[(i+r+k)%5]}" ${OL(4)}/><rect x="${x+6}" y="${y+60}" width="${bw-12}" height="16" fill="#D9C79A" opacity=".7"/>`;x+=bw+4;if(x>x0+390)break}}}
 return s;
}
function desk(){
 let s=`<rect x="-400" y="1380" width="1900" height="1000" fill="#6A4630" ${OL()}/><path d="M-400,1380 L1500,1380" stroke="#8A6040" stroke-width="10"/>`;
 s+=`<g transform="translate(170,1170)"><path d="M-110,0 L110,0 L80,-80 L-80,-80Z" fill="#2F7A4A" ${OL()}/><rect x="-10" y="0" width="20" height="190" fill="#C9A44A" ${OL(5)}/><rect x="-80" y="190" width="160" height="30" rx="10" fill="#C9A44A" ${OL(5)}/></g>`;
 return s;
}
function openBook(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-420,0 L0,30 L420,0 L440,260 L0,290 L-440,260Z" fill="#EFE3C2" ${OL()}/><path d="M0,30 L0,290" stroke="${K}" stroke-width="7"/>${[0,1,2,3,4,5].map(i=>`<path d="M-380,${50+i*36} L-40,${70+i*36} M40,${70+i*36} L380,${50+i*36}" stroke="#8A9AB8" stroke-width="5"/>`).join('')}</g>`}

function bookPage(t){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#3A2A1E"/>`;
 s+=`<rect x="60" y="120" width="960" height="1700" fill="#E9DDB8" ${OL(8)}/>`;
 s+=`<rect x="60" y="120" width="960" height="1700" fill="url(#gPaper)" opacity=".5"/>`;
 s+=txt(540,220,'КНИГА РЕГИСТРАЦИИ АКТОВ О РОЖДЕНИИ · 1998',{size:30,weight:800,fill:'#5A4A3A'});
 s+=`<path d="M100,260 L980,260 M100,330 L980,330 M220,260 L220,1780 M780,260 L780,1780" stroke="#8A7A5E" stroke-width="5"/>`;
 s+=txt(160,310,'№',{size:34,weight:800,fill:'#5A4A3A'})+txt(500,310,'Ф. И. О.',{size:34,weight:800,fill:'#5A4A3A'})+txt(880,310,'Дата',{size:34,weight:800,fill:'#5A4A3A'});
 const rows=[['409','Соколова Анна Петровна','14.03','#4A5A8A'],['410','Ким Денис Андреевич','15.03','#4A5A8A'],['411','Орлова Вера Сергеевна','16.03','#4A5A8A'],['412','Ветров Марк Олегович','17.03','#1E3FB0'],['414','Лаптева Ольга Игоревна','19.03','#1E3FB0'],['415','Гусев Иван Петрович','19.03','#4A5A8A']];
 rows.forEach((r,i)=>{const y=470+i*220;s+=`<path d="M100,${y+80} L980,${y+80}" stroke="#B8A882" stroke-width="4"/>`;
  s+=txt(160,y,r[0],{size:44,weight:600,fill:r[3],extra:'font-style="italic"'})+txt(240,y,r[1],{size:42,weight:500,fill:r[3],anchor:'start',extra:'font-style="italic"'})+txt(880,y,r[2],{size:40,weight:500,fill:r[3],extra:'font-style="italic"'});});
 // свежая бумага у 412/414
 s+=`<rect x="64" y="1050" width="952" height="400" fill="#FFFDF3" opacity="${0.3*prog(t,0.6,1.4)}"/>`;
 const k=prog(t,0.4,1.4);
 s+=`<ellipse cx="160" cy="1335" rx="90" ry="62" fill="none" stroke="#C62828" stroke-width="10" stroke-dasharray="600" stroke-dashoffset="${600*(1-k)}" transform="rotate(-8 160 1335)"/>`;
 s+=`<g opacity="${prog(t,1.3,1.6)}">${txt(560,1262,'413 — ?',{size:58,weight:900,fill:'#C62828',anchor:'start',extra:'transform="rotate(-4 560 1262)"'})}<path d="M550,1245 L250,1300" stroke="#C62828" stroke-width="8" stroke-linecap="round"/></g>`;
 return s;
}
function spine(t){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#2A1E16"/>`;
 for(let i=0;i<22;i++){const y=160+i*72;const fresh=i>=9&&i<=12;s+=`<path d="M120,${y} L1000,${y+(i%2?6:-6)}" stroke="${fresh?'#FFFDF4':'#E2D3A8'}" stroke-width="64" stroke-linecap="round"/><path d="M120,${y+32} L1000,${y+32}" stroke="#A8956C" stroke-width="3"/>`}
 for(let i=0;i<22;i++){const y=160+i*72;const fresh=i>=9&&i<=12;const col=fresh?'#F4F4F4':'#7A3A24';s+=`<path d="M460,${y-20} L500,${y+20} M560,${y-20} L600,${y+20}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M460,${y-20} L500,${y+20} M560,${y-20} L600,${y+20}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>`}
 const k=prog(t,0.3,0.9);
 s+=`<rect x="380" y="${160+9*72-50}" width="320" height="${4*72+30}" rx="30" fill="none" stroke="#C62828" stroke-width="10" stroke-dasharray="1400" stroke-dashoffset="${1400*(1-k)}"/>`;
 return s;
}

function bedroom(){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#22325A"/>`;
 s+=`<rect x="700" y="160" width="300" height="420" fill="#0C1430" ${OL()}/><path d="M850,160 L850,580" stroke="${K}" stroke-width="9"/><path d="M670,140 Q700,380 680,620 L740,620 Q760,380 730,140Z" fill="#C46A2E" ${OL()}/>`;
 s+=`<rect x="-200" y="1250" width="1500" height="900" rx="40" fill="#55658A" ${OL()}/>`;
 return s;
}

S(0,3.0,t=>({svg:bookPage(t),cam:{s:lerp(1.3,1.15,ease(t/3)),fx:lerp(420,480,t/3),fy:lerp(1100,1380,ease(t/2))}}));

S(3.0,6.4,t=>{
 let s=archiveBg();
 s+=mark({x:560,y:1060,s:1.05,open:(t>1.8&&t<1.92)?0.05:0.9,look:[0,22],brow:6,id:'a'});
 s+=desk()+openBook(560,1440,0.95);
 s+=overlay('#0E1A12',0.45);
 s+=glow(170,1180,420,420,'gWarm',0.9)+glow(560,1450,500,260,'gWarm',0.35);
 return {svg:s,cam:{s:lerp(1.0,1.12,t/3.4),fx:540,fy:1100}};
});
S(6.4,9.8,t=>({svg:spine(t)+glow(540,960,700,900,'gWarm',0.2),cam:{s:lerp(1.1,1.25,t/3.4),fx:540,fy:900}}));

S(9.8,22.5,t=>{
 const G=t+9.8;
 let s=archiveBg();
 const sx=lerp(1350,780,prog(G,9.8,10.8));
 const markTurn=G>19.4?-prog(G,19.4,19.9):0;
 s+=mark({x:330,y:1080,s:0.9,open:0.9,look:G<16.9?[18,0]:[-10,0],turn:markTurn||(G>10.4&&G<19.4?0.6:0),mouth:talking(G,16.95,18.9)?'open':'flat',id:'m3'});
 const photo=G>19.6;
 s+=sonya({x:sx,y:1110,s:0.9,look:photo?[-10,16]:[-14,0],mouth:talking(G,9.97,11.9)||talking(G,12.22,16.55)?'open':'smirk',arm:photo?'photo':'lean',browUp:G>12.2&&G<16.6?8:0,id:'s3'});
 s+=desk()+openBook(470,1450,0.8);
 s+=overlay('#0E1A12',0.4);
 s+=glow(170,1180,420,420,'gWarm',0.9);
 if(G>20.8&&G<20.95)s+=`<rect x="-400" y="-400" width="1900" height="2800" fill="#fff" opacity=".5"/>`;
 const fx=G<19.4?lerp(700,560,prog(G,10.5,12)):lerp(560,720,prog(G,19.4,20.2));
 return {svg:s,cam:{s:G<19.4?1.05:lerp(1.05,1.25,prog(G,19.4,20.4)),fx,fy:lerp(1000,950,prog(G,19.4,20.4))}};
});

// звонок: сплит-экран
S(22.5,30.4,t=>{
 const G=t+22.5;
 let top=archiveBg()+mark({x:540,y:1000,s:1.0,arm:'ear',open:G>25.7&&G<26.0?0.05:0.9,look:[-6,8],brow:5,mouth:talking(G,22.75,24.6)?'open':'tense',id:'c1'})+overlay('#0A1430',0.5)+glow(540,1000,500,500,'gBlue',0.25);
 let kit=`<rect x="-400" y="-400" width="1900" height="2800" fill="#F3E3A2"/>`;
 for(let i=0;i<30;i++){const x=-300+(i%7)*220+((Math.floor(i/7)%2)*110),y=-300+Math.floor(i/7)*420;kit+=`<g transform="translate(${x},${y}) rotate(${-20+rnd(i)*40})"><ellipse rx="46" ry="32" fill="#F7D13C" ${OL(5)}/><ellipse cx="44" cy="-26" rx="22" ry="10" fill="#6FA34A" ${OL(4)}/></g>`}
 kit+=nina({x:540,y:1020,s:1.0,arm:'ear',look:[10,6],sad:G>27,mouth:talking(G,25.75,28.35)?'open':'flat',open:G>24.7&&G<24.82?0.05:1,id:'n1'})+overlay('#D79A55',0.12);
 const k=prog(t,0,0.4);
 let s=`<clipPath id="cTop"><rect x="0" y="0" width="1080" height="958"/></clipPath><clipPath id="cBot"><rect x="0" y="962" width="1080" height="958"/></clipPath>`;
 s+=`<g clip-path="url(#cTop)"><g transform="translate(${lerp(-1080,0,k)},0) translate(540,480) scale(.82) translate(-540,-960)">${top}</g></g>`;
 s+=`<g clip-path="url(#cBot)"><g transform="translate(${lerp(1080,0,k)},0) translate(540,1440) scale(.82) translate(-540,-960)">${kit}</g></g>`;
 s+=`<rect x="0" y="950" width="1080" height="20" fill="${K}"/>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},subY:960,fixed:popup('Она трёт кольцо, да? Она всегда трёт кольцо, когда врёт.',28.8,G)};
});
S(30.4,33.9,t=>({svg:ringHands(t)+overlay('#D79A55',0.1),cam:{s:lerp(1.0,1.2,ease(t/3.5)),fx:600,fy:1100},fixed:popup('Она трёт кольцо, да? Она всегда трёт кольцо, когда врёт.',28.8,t+30.4),grain:true}));
S(33.9,38.5,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#121C34"/>`+archiveBg();
 s+=mark({x:540,y:1100,s:2.0,arm:'ear',open:1.05,pupil:lerp(1,0.65,prog(t,0.3,0.8)),look:[0,6],browUp:8,mouth:'tense',id:'c2'});
 s+=overlay('#0A1430',0.6)+glow(540,1000,600,700,'gBlue',0.35);
 return {svg:s,cam:{s:lerp(1,1.2,ease(t/4.6)),fx:540,fy:1050}};
});

// щётка: утром выбросил — вечером снова в стакане
function brush(x,y,rot,col){return `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M0,0 L0,-260" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M0,0 L0,-260" stroke="${col}" stroke-width="17" stroke-linecap="round"/><rect x="-14" y="-300" width="28" height="50" rx="8" fill="#fff" ${OL(5)}/></g>`}
S(38.5,41.0,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#BFE0C4"/>`;
 for(let x=-400;x<1500;x+=90)s+=`<path d="M${x},-400 L${x},2400" stroke="#9CC6A4" stroke-width="5"/>`;
 for(let y=-400;y<2400;y+=90)s+=`<path d="M-400,${y} L1500,${y}" stroke="#9CC6A4" stroke-width="5"/>`;
 s+=`<path d="M340,1150 L740,1150 L700,1800 L380,1800Z" fill="#5E6E84" ${OL()}/><path d="M360,1300 L720,1300 M370,1450 L710,1450 M380,1600 L700,1600" stroke="#4A586C" stroke-width="8"/><g transform="translate(330,1120) rotate(-38)"><rect x="0" y="-60" width="440" height="60" rx="16" fill="#8E9DB0" ${OL()}/></g><rect x="480" y="1800" width="120" height="30" rx="8" fill="#3A4558" ${OL(5)}/><circle cx="460" cy="1140" r="40" fill="#F4F1E8" ${OL(5)}/><circle cx="640" cy="1150" r="34" fill="#F4F1E8" ${OL(5)}/>`;
 const fall=prog(t,0.6,1.3);
 s+=brush(lerp(560,540,fall),lerp(800,1300,fall),lerp(-20,70,fall),C.lev);
 if(t<0.9)s+=`<g transform="translate(${600},${720})">`+limb(300,-500,250,-200,0,0,C.mustard,100)+`<ellipse cx="0" cy="0" rx="70" ry="58" fill="${C.skin}" ${OL()}/></g>`;
 s+=glow(540,400,900,900,'gWarm',0.5);
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},flash:t<0.2?['#FFF6D8',(1-t/0.2)*0.7]:null};
});
S(41.0,44.2,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#A9CDB0"/>`;
 for(let x=-400;x<1500;x+=90)s+=`<path d="M${x},-400 L${x},2400" stroke="#86AE90" stroke-width="5"/>`;
 for(let y=-400;y<2400;y+=90)s+=`<path d="M-400,${y} L1500,${y}" stroke="#86AE90" stroke-width="5"/>`;
 s+=`<ellipse cx="540" cy="1500" rx="460" ry="120" fill="#F3F6F8" ${OL()}/>`;
 s+=overlay('#0A1430',0.35);
 s+=`<path d="M420,1060 L660,1060 L640,1440 L440,1440Z" fill="#DDEFFF" opacity=".35" ${OL(7)}/>`;
 s+=brush(500,1330,-6,'#F2C443')+brush(580,1330,8,C.lev);
 s+=glow(540,300,700,700,'gWarm',0.4)+glow(580,1150,220,260,'gBlue',0.5*prog(t,1.2,2.2));
 return {svg:s,cam:{s:lerp(1,1.45,ease(t/3.2)),fx:lerp(540,600,t/3.2),fy:lerp(1250,1100,t/3.2)}};
});

// фото спящего Марка
function sleepingPhoto(w,h){
 let s=`<rect width="${w}" height="${h}" fill="#1A2440"/>`;
 s+=`<rect x="40" y="60" width="${w-80}" height="${h-40}" rx="30" fill="#55658A" ${OL(6)}/>`;
 s+=`<ellipse cx="${w/2}" cy="140" rx="200" ry="80" fill="#8C9AB5" ${OL(6)}/>`;
 s+=`<g transform="translate(${w/2},200) scale(.42)">${mark({x:0,y:0,s:1,open:0.02,id:'sp'})}</g>`;
 s+=`<path d="M40,330 Q${w/2},300 ${w-40},330 L${w-40},${h} L40,${h}Z" fill="#707A8C" ${OL(6)}/>`;
 s+=`<rect width="${w}" height="${h}" fill="#0A1430" opacity=".45"/>`;
 s+=`<rect width="${w}" height="${h}" fill="url(#gVig)"/>`;
 return s;
}
S(44.2,47.0,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#121A2E"/>`;
 const items=[];
 const k=prog(t,0,0.3);
 items.push(`<g opacity="${k}" transform="translate(36,240)"><rect width="680" height="620" rx="34" fill="${C.blue}" ${OL(6)}/><clipPath id="ph"><rect x="20" y="20" width="640" height="520" rx="22"/></clipPath><g clip-path="url(#ph)"><g transform="translate(20,20)">${sleepingPhoto(640,520)}</g></g>${txt(40,590,'вчера, 03:17',{size:30,weight:600,fill:'#0C1A30',anchor:'start'})}</g>`);
 items.push(`<g opacity="${prog(t,0.15,0.4)}">${bubble(36,900,'Ты так спокойно спишь, брат.',{max:17,size:48}).svg}</g>`);
 s+=phoneFrame(chatScreen(820,1520,items),{x:540,y:930,rot:-1});
 s+=hand(860,1760,-20,true);
 return {svg:s,cam:{s:lerp(1,1.12,t/2.8),fx:470,fy:820},hideV:'M'};
});
S(47.0,53.4,t=>{
 let s=bedroom();
 s+=`<ellipse cx="330" cy="1240" rx="260" ry="110" fill="#8C9AB5" ${OL()}/>`;
 const look=prog(t,2.0,3.2);
 s+=mark({x:400,y:1080,s:1.1,arm:look<0.5?'phone':'phone',turn:look,look:[lerp(-6,26,look),lerp(14,20,look)],open:1.05,pupil:lerp(0.9,0.6,look),browUp:10*look,mouth:'tense',id:'b'});
 s+=`<path d="M-200,1560 Q400,1480 800,1560 Q1100,1620 1300,1560 L1300,2200 L-200,2200Z" fill="#707A8C" ${OL()}/>`;
 s+=`<rect x="1040" y="1300" width="60" height="700" fill="#6B4A30" ${OL()}/><rect x="990" y="1260" width="160" height="50" rx="14" fill="#7E5838" ${OL()}/>`;
 s+=`<path d="M760,1610 Q880,1540 1010,1600 Q960,1700 860,1700 Q780,1690 760,1610Z" fill="#3E4554" ${OL(5)}/><path d="M800,1620 Q880,1590 960,1620" fill="none" stroke="#2C313D" stroke-width="7"/>`;
 s+=overlay('#0A1430',0.6)+glow(360,1160,430,480,'gBlue',0.85);
 return {svg:s,cam:{s:t<3.5?lerp(1,1.08,t/3.5):lerp(1.08,1.6,ease((t-3.5)/2.9)),fx:t<3.5?520:lerp(520,880,ease((t-3.5)/2.9)),fy:t<3.5?1150:lerp(1150,1620,ease((t-3.5)/2.9))}};
});

S(53.4,58.6,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#050508"/>`;
 const rev=prog(t,0.1,1.8);
 const title=`<g font-family="Inter" font-weight="900" font-size="100" fill="#F4F1E8" text-anchor="middle" stroke="${K}" stroke-width="4"><text x="540" y="600" transform="rotate(-2 540 600)">ЧЕЛОВЕК,</text><text x="540" y="740" transform="rotate(1 540 740)">КОТОРОГО</text><text x="540" y="880" transform="rotate(-1 540 880)">НЕ СУЩЕСТВУЕТ</text></g>`;
 s+=`<clipPath id="rv"><rect x="0" y="400" width="${1080*rev}" height="600"/></clipPath><g clip-path="url(#rv)">${title}</g>`;
 if(t>2.0&&t<2.18)s+=`<g transform="translate(16,-6)" opacity=".55">${title}</g>`;
 s+=`<g opacity="${prog(t,1.4,2.0)}">${stickBoy(470,1140,'#2B4FA0',1.1)}${stickBoy(610,1140,'#E9B526',1.1)}<path d="M430,1000 L520,1020 L430,1050 L520,1070 L430,1100 L515,1120" stroke="#2B4FA0" stroke-width="10" fill="none" opacity=".9"/></g>`;
 s+=`<g opacity="${prog(t,1.8,2.3)}">${txt(540,1300,'СЕРИЯ 2',{size:64,weight:900,fill:C.mustard})}</g>`;
 s+=`<g opacity="${prog(t,2.4,2.9)}">${txt(540,1430,'Кто стоял у кровати? Версии — в комменты',{size:40,weight:700})}${txt(540,1500,'Серия 3 — завтра',{size:40,weight:600,fill:'#9AA3B5'})}</g>`;
 const fo=t>4.6?prog(t,4.6,5.2):0;
 return {svg:s+(fo?`<rect x="-400" y="-400" width="1900" height="2800" fill="#000" opacity="${fo}"/>`:''),cam:{s:lerp(1,1.05,t/5.2),fx:540,fy:960},noSubs:true};
});
window.TRANS=t=>(t>=2.95&&t<3.03?`<rect width="${W}" height="${H}" fill="#fff" opacity=".8"/>`:'')+(t>=38.35&&t<38.5?`<rect width="${W}" height="${H}" fill="#000"/>`:'');
