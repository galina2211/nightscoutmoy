// ---------- «ТЫ СБЕЖАЛА ИЗ СЕВЕРНОЙ КОРЕИ»: персонажи и фоны ----------
const scenes=[];function S(a,b,fn){if(b>a)scenes.push({a,b,fn})}
const HK='#1B1A22';
const P={ // персонажи: волосы, одежда
 minso:{hair:HK,coat:'#6E7A4E',coatD:'#57613C',inner:'#B7463E',style:'bangs',quilt:true},
 minso2:{hair:HK,coat:'#3D4A5C',coatD:'#2E3846',inner:'#B7463E',style:'bangs'},
 mom:{hair:'#2A2228',coat:'#5D6E87',coatD:'#475670',inner:'#D8C3A0',style:'bun',age:1},
 li:{hair:'#3A2420',coat:'#7A2E5A',coatD:'#5E2246',inner:'#E8C14E',style:'perm',lips:'#C8323C'},
 old:{hair:'#C9C9CF',coat:'#4A3F3A',coatD:'#3A312D',inner:'#8E9C7A',style:'bun',age:2,glasses:true},
 hr:{hair:HK,coat:'#4B4F57',coatD:'#3A3D44',inner:'#2E5A8C',style:'bob',scarf:'#C8323C'},
 boy:{hair:HK,coat:'#3E6B8E',coatD:'#2F546F',inner:'#E8C14E',style:'boy'},
 police:{hair:HK,coat:'#55613F',coatD:'#434D31',inner:'#C9B98A',style:'short',cap:'#3F4A2E'},
 laopol:{hair:HK,coat:'#5A4A30',coatD:'#46391F',inner:'#C9B98A',style:'short',cap:'#3A2F1C'},
 guard:{hair:HK,coat:'#55613F',coatD:'#434D31',inner:'#C9B98A',style:'short',cap:'#3F4A2E',ushanka:true},
 pak:{hair:'#9A9AA2',coat:'#2B2F3A',coatD:'#1F222A',inner:'#E9ECF1',style:'short',glasses:true,tie:'#8C2A2A',age:1},
 farmer:{hair:HK,coat:'#7A6A4E',coatD:'#5E513A',inner:'#C9B98A',style:'short'}
};
const SK='#EEC9A4',SKD='#D8AC86';
function person(o){
 const p={...P[o.who||'minso'],...(o.mod||{})};const id=o.id||('p'+(o.who||'m'));
 const op=o.open??1,lk=o.look||[0,0],T=(o.turn||0)*30,br=o.brow||0,m=o.mouth||'flat';
 let s=`<g transform="translate(${o.x},${o.y}) rotate(${o.rot||0}) scale(${(o.flip?-1:1)*(o.s||1)},${o.s||1})">`;
 // волосы сзади
 if(p.style==='bangs')s+=`<path d="M-178,-10 C-200,-210 200,-210 178,-10 L184,190 Q120,215 90,170 L-90,170 Q-120,215 -184,190Z" fill="${p.hair}" ${OL()}/>`;
 if(p.style==='bob')s+=`<path d="M-176,-10 C-196,-205 196,-205 176,-10 L172,120 Q100,150 60,110 L-60,110 Q-100,150 -172,120Z" fill="${p.hair}" ${OL()}/>`;
 if(p.style==='bun')s+=`<circle cx="0" cy="-215" r="62" fill="${p.hair}" ${OL()}/>`;
 // тело
 if(!o.noBody){
  s+=`<path d="M-345,780 C-350,440 -272,292 -130,250 L130,250 C272,292 350,440 345,780Z" fill="${p.coat}" ${OL()}/>`;
  if(p.quilt)for(let i=0;i<4;i++)s+=`<path d="M${-330+i*6},${420+i*95} Q0,${450+i*95} ${330-i*6},${420+i*95}" fill="none" stroke="${p.coatD}" stroke-width="9"/>`;
  s+=`<path d="M-70,250 L0,${p.tie?420:340} L70,250Z" fill="${p.inner}" ${OL()}/>`;
  if(p.tie)s+=`<path d="M-14,262 L14,262 L22,400 L0,430 L-22,400Z" fill="${p.tie}" ${OL(5)}/>`;
  if(p.coat==='#2B2F3A'||p.cap)s+=`<path d="M-130,250 L-40,470 M130,250 L40,470" stroke="${K}" stroke-width="7"/>`;
  if(p.scarf)s+=`<path d="M-150,240 Q0,310 150,240 L150,290 Q0,360 -150,290Z" fill="${p.scarf}" ${OL()}/><path d="M60,300 L90,460 L30,460Z" fill="${p.scarf}" ${OL()}/>`;
 }
 s+=`<rect x="-48" y="120" width="96" height="140" rx="24" fill="${SKD}" ${OL()}/>`;
 s+=`<ellipse cx="-150" cy="14" rx="24" ry="40" fill="${SK}" ${OL()}/><ellipse cx="150" cy="14" rx="24" ry="40" fill="${SK}" ${OL()}/>`;
 s+=`<ellipse cx="0" cy="0" rx="152" ry="180" fill="${SK}" ${OL()}/>`;
 if(p.age===2)s+=`<path d="M-120,70 Q-100,90 -80,80 M120,70 Q100,90 80,80 M-40,-90 Q0,-100 40,-90" fill="none" stroke="#B08868" stroke-width="5" stroke-linecap="round"/>`;
 s+=`<g transform="translate(${T},0)">`;
 for(const sx of [-1,1]){
  const ry=Math.max(2,26*op);
  s+=`<ellipse cx="${sx*58}" cy="4" rx="38" ry="${ry}" fill="#fff" ${OL(6)}/>`;
  if(op>0.25)s+=`<clipPath id="e${sx}${id}"><ellipse cx="${sx*58}" cy="4" rx="36" ry="${ry-2}"/></clipPath><g clip-path="url(#e${sx}${id})"><circle cx="${sx*58+lk[0]}" cy="${4+lk[1]}" r="${17*(o.pupil??1)}" fill="#24160E"/><circle cx="${sx*58+lk[0]+6}" cy="${-3+lk[1]}" r="5" fill="#fff"/></g>`;
  else s+=`<path d="M${sx*58-34},4 Q${sx*58},16 ${sx*58+34},4" fill="none" ${OL(6)}/>`;
  s+=`<g transform="translate(${sx*60},${-52-(o.browUp||0)}) rotate(${sx*br})"><rect x="-40" y="-9" width="80" height="18" rx="9" fill="${p.age===2?'#9A9AA2':'#2A1A14'}"/></g>`;
  if(p.glasses)s+=`<circle cx="${sx*58}" cy="4" r="50" fill="none" ${OL(7)}/>`;
  if(o.tears){const k=(FRAME*0.04+(sx>0?0.5:0))%1;s+=`<path d="M${sx*58},${36+k*90} q-12,22 0,30 q12,-8 0,-30Z" fill="#8EC5FF" ${OL(4)} opacity="${1-k*0.6}"/><path d="M${sx*58-10},30 L${sx*58-14},${80}" stroke="#8EC5FF" stroke-width="8" stroke-linecap="round" opacity=".8"/>`}
 }
 if(p.glasses)s+=`<path d="M-8,4 L8,4" ${OL(7)}/>`;
 if(o.blush!==false&&!p.cap)s+=`<ellipse cx="-92" cy="62" rx="26" ry="12" fill="#F29A8E" opacity=".45"/><ellipse cx="92" cy="62" rx="26" ry="12" fill="#F29A8E" opacity=".45"/>`;
 s+=`<path d="M-2,44 Q12,62 -6,70" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 const lc=p.lips||K;
 if(m==='flat')s+=`<path d="M-28,108 Q0,114 28,106" fill="none" stroke="${lc}" stroke-width="${p.lips?10:7}" stroke-linecap="round"/>`;
 if(m==='tense')s+=`<path d="M-26,110 L26,104" fill="none" stroke="${lc}" stroke-width="7" stroke-linecap="round"/>`;
 if(m==='sad')s+=`<path d="M-28,114 Q0,98 28,114" fill="none" stroke="${lc}" stroke-width="7" stroke-linecap="round"/>`;
 if(m==='smile')s+=`<path d="M-34,100 Q0,132 34,100" fill="none" stroke="${lc}" stroke-width="${p.lips?10:7}" stroke-linecap="round"/>`;
 if(m==='smirk')s+=`<path d="M-30,110 Q10,116 34,96" fill="none" stroke="${lc}" stroke-width="10" stroke-linecap="round"/>`;
 if(m==='open')s+=`<ellipse cx="0" cy="110" rx="18" ry="16" fill="#5A2A2A" stroke="${lc}" stroke-width="6"/>`;
 if(m==='shout')s+=`<path d="M-34,96 Q0,90 34,96 Q30,150 0,150 Q-30,150 -34,96Z" fill="#5A2A2A" ${OL(6)}/>`;
 s+=`</g>`;
 // волосы спереди
 if(p.style==='bangs')s+=`<path d="M-158,-20 C-176,-260 176,-260 158,-20 Q150,-60 120,-70 L80,-50 L40,-72 L0,-52 L-40,-72 L-80,-50 L-120,-70 Q-150,-60 -158,-20Z" fill="${p.hair}" ${OL()}/>`;
 if(p.style==='bob')s+=`<path d="M-160,40 C-184,-262 176,-268 160,20 Q140,-70 40,-110 Q-60,-60 -130,-40 Q-150,-10 -160,40Z" fill="${p.hair}" ${OL()}/>`;
 if(p.style==='bun')s+=`<path d="M-158,0 C-176,-256 176,-256 158,0 C150,-80 100,-130 0,-128 C-100,-130 -150,-80 -158,0Z" fill="${p.hair}" ${OL()}/>`;
 if(p.style==='perm'){s+=`<path d="M-160,20 C-196,-262 196,-262 160,20 C150,-60 100,-110 0,-110 C-100,-110 -150,-60 -160,20Z" fill="${p.hair}" ${OL()}/>`;for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*0.1);s+=`<circle cx="${Math.cos(a)*165}" cy="${-20+Math.sin(a)*170}" r="42" fill="${p.hair}" ${OL(6)}/>`}}
 if(p.style==='short'||p.style==='boy')s+=`<path d="M-158,-10 C-178,-258 178,-258 158,-10 C148,-80 110,-118 30,-122 C-20,-100 -110,-90 -158,-10Z" fill="${p.hair}" ${OL()}/>`;
 if(p.cap&&!p.ushanka)s+=`<path d="M-170,-70 C-170,-230 170,-230 170,-70Z" fill="${p.cap}" ${OL()}/><path d="M-190,-70 Q0,-30 190,-70 L200,-40 Q0,0 -200,-40Z" fill="#22261A" ${OL(6)}/><circle cx="0" cy="-150" r="22" fill="#D4B03A" ${OL(5)}/>`;
 if(p.ushanka)s+=`<path d="M-180,-30 C-190,-240 190,-240 180,-30 L190,110 L130,110 L130,-40 L-130,-40 L-130,110 L-190,110Z" fill="${p.cap}" ${OL()}/><rect x="-140" y="-90" width="280" height="60" rx="20" fill="#6E5A40" ${OL()}/><circle cx="0" cy="-150" r="20" fill="#C8323C" ${OL(5)}/>`;
 if(o.capShadow)s+=`<path d="M-152,-40 Q0,-10 152,-40 L152,30 Q0,60 -152,30Z" fill="#000" opacity="${o.capShadow}"/>`;
 // руки
 const a=o.arm;
 if(a==='ear'){s+=limb(240,420,330,200,170,60,p.coat,100);s+=`<rect x="120" y="-40" width="70" height="130" rx="16" fill="#1C1F27" ${OL(6)} transform="rotate(-12 155 25)"/><ellipse cx="190" cy="70" rx="50" ry="44" fill="${SK}" ${OL()}/>`}
 if(a==='mouth'){s+=limb(-260,520,-200,300,-40,150,p.coat,100);s+=`<ellipse cx="-30" cy="130" rx="60" ry="52" fill="${SK}" ${OL()}/>`}
 if(a==='phone'){s+=limb(-260,520,-210,700,-40,560,p.coat,100);s+=`<g transform="translate(-20,450) rotate(-8)"><rect x="-64" y="-112" width="128" height="224" rx="22" fill="#1C1F27" ${OL()}/></g><ellipse cx="-30" cy="560" rx="54" ry="46" fill="${SK}" ${OL()}/>`}
 if(a==='flash'){s+=limb(260,520,360,420,250,250,p.coat,100);s+=`<rect x="200" y="150" width="70" height="150" rx="12" fill="#2A2A2A" ${OL(6)}/><ellipse cx="240" cy="270" rx="50" ry="44" fill="${SK}" ${OL()}/>`}
 if(a==='up'){for(const sx of [-1,1]){s+=limb(sx*240,400,sx*330,120,sx*200,-200,p.coat,100);s+=`<ellipse cx="${sx*200}" cy="-220" rx="50" ry="44" fill="${SK}" ${OL()}/>`}}
 if(a==='point'){s+=limb(240,420,420,330,560,250,p.coat,100);s+=`<ellipse cx="580" cy="245" rx="50" ry="40" fill="${SK}" ${OL()}/>`}
 return s+`</g>`;
}
// вид сзади (силуэт)
function back(o){const p=P[o.who||'minso'];return `<g transform="translate(${o.x},${o.y}) scale(${o.s||1})"><path d="M-345,780 C-350,440 -272,292 -130,250 L130,250 C272,292 350,440 345,780Z" fill="${p.coat}" ${OL()}/>${p.quilt?[0,1,2].map(i=>`<path d="M-330,${430+i*100} Q0,${460+i*100} 330,${430+i*100}" fill="none" stroke="${p.coatD}" stroke-width="9"/>`).join(''):''}<rect x="-48" y="150" width="96" height="120" rx="24" fill="${SKD}" ${OL()}/><ellipse cx="0" cy="0" rx="160" ry="185" fill="${p.hair}" ${OL()}/>${p.style==='bangs'?`<path d="M-178,-10 L-184,190 Q-120,215 -90,170 L90,170 Q120,215 184,190 L178,-10" fill="${p.hair}" ${OL()}/>`:''}${p.style==='bun'?`<circle cx="0" cy="-150" r="62" fill="${p.hair}" ${OL()}/>`:''}</g>`}

// ---------- ФОНЫ ----------
const BG=(c)=>`<rect x="-1500" y="-1500" width="4100" height="5000" fill="${c}"/>`;
function stars(n=50,h=900){let s='';for(let i=0;i<n;i++)s+=`<circle cx="${-300+rnd(i)*1700}" cy="${-300+rnd(i+50)*h}" r="${2+rnd(i+90)*3}" fill="#fff" opacity="${0.3+rnd(i+7)*0.6}"/>`;return s}
function snow(t,n=60){let s='';for(let i=0;i<n;i++){const y=((rnd(i)*2400+t*(80+rnd(i+3)*80))%2600)-400;const x=-300+rnd(i+20)*1700+Math.sin(t+i)*30;s+=`<circle cx="${x}" cy="${y}" r="${3+rnd(i+40)*5}" fill="#fff" opacity=".8"/>`}return s}
function river(t,o={}){ // замёрзшая река ночью
 let s=BG('#0B1328')+stars(60,800);
 s+=`<circle cx="820" cy="260" r="80" fill="#E8EEF8" opacity=".9"/>`;
 s+=`<path d="M-500,820 L1600,820 L1600,940 L-500,940Z" fill="#1A2238" ${OL(6)}/>`;
 for(let i=0;i<9;i++){const x=-200+i*180;s+=`<rect x="${x}" y="${760-rnd(i)*80}" width="${90+rnd(i+3)*60}" height="${80+rnd(i)*80}" fill="#22283A" ${OL(5)}/><rect x="${x+20}" y="${780-rnd(i)*80}" width="22" height="22" fill="#FFD36B" opacity=".9"/>`}
 s+=txt(540,700,'КИТАЙ',{size:40,weight:900,fill:'#FFD36B',extra:'opacity=".55" letter-spacing="12"'});
 s+=`<path d="M-500,940 L1600,940 L1600,1700 L-500,1700Z" fill="#9FB3CF" ${OL(6)}/>`;
 for(let i=0;i<14;i++)s+=`<path d="M${-300+rnd(i)*1600},${980+rnd(i+5)*680} l${80+rnd(i)*120},${-10+rnd(i+2)*20}" stroke="#C8D6EA" stroke-width="7" stroke-linecap="round"/>`;
 if(o.crack){const k=o.crack;s+=`<path d="M540,1400 L${540+80*k},${1360-40*k} L${540+160*k},${1390-90*k} M540,1400 L${540-90*k},${1440+30*k} L${540-200*k},${1420+60*k} M540,1400 L${560-20*k},${1480+60*k}" fill="none" stroke="#2A3A5A" stroke-width="7" stroke-linecap="round"/>`}
 s+=`<path d="M-500,1700 Q300,1650 1600,1720 L1600,2600 L-500,2600Z" fill="#DDE6F2" ${OL(6)}/>`;
 if(o.tower!==false)s+=`<g transform="translate(130,1500)"><path d="M-60,200 L-30,-260 L30,-260 L60,200" fill="none" stroke="#3A3226" stroke-width="16"/><path d="M-50,100 L50,0 M-50,0 L50,100" stroke="#3A3226" stroke-width="10"/><rect x="-80" y="-360" width="160" height="110" fill="#4A3F30" ${OL(7)}/><path d="M-100,-360 L0,-430 L100,-360Z" fill="#3A3226" ${OL(7)}/></g>`;
 s+=snow(t,50);
 return s;
}
function hyesanRoom(){ // тесная комната, одна лампочка
 let s=BG('#3A3630')+`<rect x="-500" y="1250" width="2100" height="1300" fill="#5A4636" ${OL()}/>`;
 s+=`<rect x="640" y="250" width="320" height="360" fill="#0C1430" ${OL(10)}/><path d="M800,250 L800,610 M640,430 L960,430" stroke="${K}" stroke-width="9"/>`;
 s+=`<rect x="80" y="230" width="300" height="200" fill="#C9B68A" ${OL(8)}/>${[0,1].map(i=>`<rect x="${120+i*120}" y="270" width="100" height="120" fill="#8A7A5A" ${OL(5)}/>`).join('')}`;
 s+=`<path d="M540,-400 L540,140" stroke="${K}" stroke-width="6"/><ellipse cx="540" cy="170" rx="40" ry="50" fill="#FFE9A8" ${OL(6)}/>`;
 return s;
}
function chinaRoom(){ // деревенский дом в Китае
 let s=BG('#8C5A3C')+`<rect x="-500" y="1300" width="2100" height="1300" fill="#5A3A28" ${OL()}/>`;
 for(let i=0;i<8;i++)s+=`<path d="M-500,${80+i*150} L1600,${80+i*150}" stroke="#7A4C32" stroke-width="6"/>`;
 s+=`<g transform="translate(860,330)"><path d="M0,-120 L0,-60" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="0" rx="90" ry="70" fill="#D8322C" ${OL()}/><path d="M-80,0 L80,0 M0,-70 L0,70" stroke="#A8221E" stroke-width="6"/><path d="M-10,70 L-14,140 M10,70 L14,140" stroke="#E8C14E" stroke-width="8"/></g>`;
 s+=`<rect x="80" y="250" width="300" height="420" fill="#1A1E2E" ${OL(10)}/><path d="M230,250 L230,670 M80,460 L380,460" stroke="${K}" stroke-width="9"/>`;
 return s;
}
function cornfield(t,bus){
 let s=BG('#0E1630')+stars(40,700)+`<circle cx="200" cy="300" r="60" fill="#E8EEF8" opacity=".85"/>`;
 s+=`<path d="M-500,1000 L1600,1000 L1600,2600 L-500,2600Z" fill="#1E2A1A"/>`;
 if(bus){const k=bus;s+=`<ellipse cx="${lerp(1400,900,k)}" cy="960" rx="${80+200*k}" ry="${30+50*k}" fill="#FFE9A8" opacity="${0.4+0.4*k}"/><circle cx="${lerp(1370,860,k)}" cy="960" r="${10+16*k}" fill="#FFF6D0"/><circle cx="${lerp(1430,960,k)}" cy="960" r="${10+16*k}" fill="#FFF6D0"/>`}
 for(let r=0;r<6;r++)for(let i=0;i<16;i++){const x=-400+i*120+(r%2)*60,y=1000+r*240,h=260+r*60,sw=Math.sin(t*2+i+r)*12;
  s+=`<path d="M${x},${y+h} Q${x+sw},${y+h/2} ${x+sw*2},${y}" stroke="#3E5A2A" stroke-width="${10+r*3}" fill="none"/><path d="M${x+sw},${y+h*0.5} q40,-30 70,-10 M${x+sw*1.4},${y+h*0.3} q-40,-30 -70,-10" stroke="#4E6E32" stroke-width="${8+r*2}" fill="none" stroke-linecap="round"/>`}
 return s;
}
function busInside(t){
 let s=BG('#1A1E28');
 for(let i=0;i<4;i++){const x=-300+i*420;s+=`<rect x="${x}" y="300" width="340" height="300" rx="30" fill="#0A0E1A" ${OL(8)}/>`;for(let j=0;j<3;j++)s+=`<circle cx="${x+((t*300+j*150+i*80)%340)}" cy="${400+j*60}" r="6" fill="#FFD36B" opacity=".6"/>`}
 s+=`<rect x="-500" y="620" width="2100" height="40" fill="#2A2F3C"/>`;
 s+=`<path d="M380,700 L700,700 L900,2600 L180,2600Z" fill="#3A3A44" ${OL(6)}/>`;
 return s;
}
function seatRow(x,y,s,col='#3B5A8C'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-260" width="400" height="300" rx="40" fill="${col}" ${OL()}/><rect x="-220" y="20" width="440" height="80" rx="30" fill="${col}" ${OL()}/><rect x="-170" y="-250" width="340" height="60" rx="20" fill="#E9ECF1" ${OL(5)}/></g>`}
function basement(t){
 let s=BG('#2A2420')+`<rect x="-500" y="1250" width="2100" height="1300" fill="#3A302A" ${OL()}/>`;
 for(let i=0;i<7;i++)for(let j=0;j<8;j++)s+=`<rect x="${-400+i*260+(j%2)*130}" y="${-200+j*180}" width="250" height="170" fill="none" stroke="#3A322C" stroke-width="6"/>`;
 s+=`<rect x="510" y="250" width="60" height="300" fill="#8A6A44" ${OL(7)}/><rect x="420" y="330" width="240" height="60" fill="#8A6A44" ${OL(7)}/>`;
 for(const [x,y] of [[200,1180],[880,1180]]){const f=Math.sin(t*9+x)*4;s+=`<rect x="${x-18}" y="${y-80}" width="36" height="80" fill="#F2E8D0" ${OL(5)}/><path d="M${x},${y-130+f} Q${x+18},${y-100} ${x},${y-84} Q${x-18},${y-100} ${x},${y-130+f}Z" fill="#FFB84A"/>`}
 s+=glow(540,700,700,700,'gWarm',0.55);
 return s;
}
function trainInside(t){
 let s=BG('#4A3A30');
 s+=`<rect x="-500" y="250" width="2100" height="520" fill="#1A1E2E" ${OL(8)}/>`;
 for(let i=0;i<12;i++){const x=((-t*900+i*260)%2400+2400)%2400-600;s+=`<path d="M${x},770 L${x+20},500 L${x+40},770" fill="#0E1220"/><circle cx="${x+120}" cy="${560+rnd(i)*120}" r="5" fill="#FFD36B" opacity=".7"/>`}
 for(let i=0;i<5;i++)s+=`<rect x="${-400+i*480}" y="250" width="40" height="520" fill="#5A4A3E" ${OL(6)}/>`;
 s+=`<rect x="-500" y="770" width="2100" height="60" fill="#6A5446" ${OL(6)}/>`;
 s+=`<rect x="-500" y="1500" width="2100" height="1100" fill="#3A2E26"/>`;
 return s;
}
function station(){
 let s=BG('#1E2230')+`<rect x="-500" y="1150" width="2100" height="1400" fill="#5A5E68" ${OL()}/><rect x="-500" y="1150" width="2100" height="30" fill="#E8C14E"/>`;
 for(let i=0;i<5;i++)s+=`<rect x="${-300+i*400}" y="-200" width="50" height="1350" fill="#2A2E3A" ${OL(6)}/>`;
 s+=`<g transform="translate(540,420)"><circle r="120" fill="#F4F1E8" ${OL(10)}/><path d="M0,0 L0,-80 M0,0 L60,30" stroke="${K}" stroke-width="12" stroke-linecap="round"/></g>`;
 s+=`<rect x="300" y="620" width="480" height="110" rx="10" fill="#1F4E8C" ${OL(7)}/>`+txt(540,697,'昆明 KUNMING',{size:54,weight:900});
 return s;
}
function jungle(t,dark=1){
 let s=BG('#081A14')+stars(25,500);
 for(let l=0;l<4;l++)for(let i=0;i<9;i++){const x=-400+i*220+l*70,y=300+l*380,sw=Math.sin(t*1.5+i+l)*10;const col=['#0E2E22','#123A2A','#184832','#1E5A3C'][l];
  s+=`<path d="M${x},${y+500} Q${x+sw},${y+200} ${x+20},${y}" stroke="#0A2018" stroke-width="${18+l*6}" fill="none"/>`;
  for(let k=0;k<5;k++){const a=-2.6+k*1.1;s+=`<path d="M${x+20},${y} q${Math.cos(a)*200},${Math.sin(a)*120-40} ${Math.cos(a)*320+sw},${Math.sin(a)*200+60}" stroke="${col}" stroke-width="${40+l*10}" fill="none" stroke-linecap="round"/>`}}
 s+=`<path d="M-500,1900 Q540,1800 1600,1900 L1600,2600 L-500,2600Z" fill="#3A2A1A" ${OL()}/>`;
 return s+overlay('#06100C',0.3*dark);
}
function cell(){
 let s=BG('#5A5E5A')+`<rect x="-500" y="1300" width="2100" height="1300" fill="#454844" ${OL()}/>`;
 for(let i=0;i<20;i++)s+=`<path d="M${-300+rnd(i)*1600},${rnd(i+9)*1200} l${20+rnd(i)*40},${10}" stroke="#4A4E4A" stroke-width="6"/>`;
 s+=`<rect x="700" y="200" width="200" height="140" fill="#9FC3E8" ${OL(8)}/>${[0,1,2].map(i=>`<path d="M${740+i*60},200 L${740+i*60},340" stroke="${K}" stroke-width="10"/>`).join('')}`;
 return s;
}
function bars(op=1){let s='';for(let i=0;i<9;i++)s+=`<rect x="${-380+i*190}" y="-400" width="34" height="3000" fill="#2A2C30" ${OL(6)} opacity="${op}"/>`;return s+`<rect x="-500" y="260" width="2100" height="34" fill="#2A2C30" ${OL(6)}/>`}
function clouds(t){
 let s=BG('#6FA8E8')+`<rect x="-500" y="1100" width="2100" height="1500" fill="#F4F6FA"/>`;
 for(let i=0;i<10;i++){const x=((i*260-t*80)%2000+2000)%2000-500;s+=`<g transform="translate(${x},${1080+(i%3)*90})">${[0,1,2].map(k=>`<circle cx="${k*90}" cy="${-k%2*40}" r="${90+k*10}" fill="#fff"/>`).join('')}</g>`}
 return s;
}
function planeWindow(inner){return `<rect x="-1500" y="-1500" width="4100" height="5000" fill="#D8DDE6"/><clipPath id="pw"><rect x="240" y="500" width="600" height="840" rx="280"/></clipPath><g clip-path="url(#pw)">${inner}</g><rect x="240" y="500" width="600" height="840" rx="280" fill="none" stroke="#B8BEC8" stroke-width="60"/><rect x="240" y="500" width="600" height="840" rx="280" fill="none" ${OL(10)}/>`}
function seoul(t){
 let s=BG('#0E1430')+stars(30,500)+`<path d="M-500,1500 L1600,1500 L1600,2600 L-500,2600Z" fill="#101830"/>`;
 for(let i=0;i<16;i++){const x=-400+i*120,h=400+rnd(i)*700,w=100+rnd(i+1)*40;s+=`<rect x="${x}" y="${1500-h}" width="${w}" height="${h}" fill="${['#1E2A50','#243460','#1A2446'][i%3]}" ${OL(5)}/>`;
  for(let r=0;r<h/60-1;r++)for(let c=0;c<3;c++)if(rnd(i*31+r*7+c)>0.35)s+=`<rect x="${x+12+c*(w-24)/3}" y="${1500-h+20+r*60}" width="${(w-24)/3-10}" height="34" fill="${rnd(i+r+c)>0.5?'#FFD36B':'#8EC5FF'}" opacity="${0.6+0.4*Math.sin(t*2+i+r)}"/>`}
 s+=`<g transform="translate(540,780)"><rect x="-14" y="0" width="28" height="300" fill="#2A3460" ${OL(5)}/><ellipse cx="0" cy="0" rx="60" ry="30" fill="#2A3460" ${OL(5)}/><path d="M0,-30 L0,-170" stroke="${K}" stroke-width="8"/><circle cx="0" cy="-170" r="10" fill="#FF5A4E"/></g>`;
 for(let i=0;i<14;i++)s+=`<path d="M${-400+i*150},${1640+(i%3)*30} l90,0" stroke="${i%2?'#FFD36B':'#FF7A5A'}" stroke-width="8" opacity=".6"/>`;
 return s;
}
// карта маршрута
const ROUTE=[[700,520,'Хесан'],[640,600,''],[600,700,'Китай'],[480,900,''],[400,1120,'Куньмин'],[420,1240,'Лаос'],[450,1370,'Таиланд']];
function routeMap(t,upto,o={}){
 let s=BG('#E8DCC0');
 s+=`<path d="M560,300 Q760,260 860,420 Q900,520 780,600 Q720,660 760,720 L700,760 Q640,700 660,620 Q600,540 640,470Z" fill="#C8B890" ${OL(7)}/>`;
 s+=`<path d="M-200,350 Q200,250 560,300 Q660,450 640,470 Q600,540 660,620 Q560,760 520,1000 Q380,1150 300,1200 Q200,1400 -200,1500Z" fill="#D6C9A6" ${OL(7)}/>`;
 s+=`<path d="M300,1200 Q420,1180 520,1300 Q470,1500 380,1600 Q240,1560 200,1420Z" fill="#CDBE98" ${OL(7)}/>`;
 s+=`<path d="M780,600 Q840,760 880,820 L920,960 L800,980 Q760,840 760,720Z" fill="#C8B890" ${OL(7)}/>`+txt(900,1030,'Сеул',{size:36,weight:900,fill:'#2A2A2A'});
 s+=`<circle cx="860" cy="900" r="14" fill="#2E5A8C" ${OL(5)}/>`;
 const pts=ROUTE.slice(0,Math.max(2,Math.ceil(upto)+1));let d=`M${ROUTE[0][0]},${ROUTE[0][1]}`;
 const n=upto;for(let i=1;i<ROUTE.length;i++){const f=clamp(n-(i-1));if(f<=0)break;const [x0,y0]=ROUTE[i-1],[x1,y1]=ROUTE[i];d+=` L${lerp(x0,x1,f)},${lerp(y0,y1,f)}`}
 s+=`<path d="${d}" fill="none" stroke="#C62828" stroke-width="12" stroke-dasharray="26 16" stroke-linecap="round"/>`;
 ROUTE.forEach(([x,y,l],i)=>{if(l&&i<=n+0.01){s+=`<circle cx="${x}" cy="${y}" r="16" fill="#C62828" ${OL(5)}/>`+txt(x-30,y+10,l,{size:38,weight:900,fill:'#2A2A2A',anchor:'end'})}});
 if(o.fly)s+=`<path d="M450,1370 Q800,1200 860,900" fill="none" stroke="#2E5A8C" stroke-width="10" stroke-dasharray="20 14" stroke-dashoffset="${-t*60}" opacity="${o.fly}"/>`;
 return s;
}
// крупные предметы
function passport(x,y,s,name,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-260" y="-180" width="520" height="360" rx="20" fill="#F2EAD8" ${OL(8)}/><rect x="-230" y="-140" width="170" height="220" fill="#C9D3DE" ${OL(6)}/><circle cx="-145" cy="-60" r="50" fill="${SK}" ${OL(5)}/><path d="M-200,-70 C-200,-140 -90,-140 -90,-70" fill="${HK}"/><path d="M-210,80 Q-145,10 -80,80" fill="#3D4A5C" ${OL(5)}/>${txt(110,-100,'中华人民共和国',{size:30,weight:800,fill:'#8C2A2A'})}${txt(-30,-20,'姓名',{size:26,fill:'#555',anchor:'start'})}${txt(-30,30,name,{size:44,weight:900,fill:'#1A1A1A',anchor:'start'})}${[0,1,2].map(i=>`<path d="M-30,${80+i*30} L220,${80+i*30}" stroke="#AAB" stroke-width="6"/>`).join('')}</g>`}
function phoneBig(x,y,s,screen,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-200" y="-380" width="400" height="760" rx="56" fill="#1C1F27" ${OL(10)}/><rect x="-176" y="-340" width="352" height="680" rx="30" fill="#0F2347"/>${screen}</g>`}
function lamp(x,y,on=1){return `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="26" ry="32" fill="${on?'#FFE9A8':'#555'}" ${OL(5)}/></g>`}

// ---------- ТИТР ----------
function titleCard(t,ep,cta,next){
 let s=BG('#050508')+snow(t,30);
 const rev=prog(t,0.1,1.4);
 const title=`<g font-family="Inter" font-weight="900" text-anchor="middle" fill="#F4F1E8" stroke="${K}" stroke-width="4"><text x="540" y="640" font-size="104" transform="rotate(-2 540 640)">ТЫ СБЕЖАЛА</text><text x="540" y="770" font-size="84" transform="rotate(1 540 770)">ИЗ СЕВЕРНОЙ</text><text x="540" y="890" font-size="104" transform="rotate(-1 540 890)">КОРЕИ</text></g>`;
 s+=`<clipPath id="rv"><rect x="0" y="500" width="${1080*rev}" height="450"/></clipPath><g clip-path="url(#rv)">${title}</g>`;
 s+=`<g opacity="${prog(t,1.2,1.7)}"><path d="M300,1020 Q540,990 780,1020" stroke="#C62828" stroke-width="10" stroke-dasharray="24 14" fill="none"/></g>`;
 s+=`<g opacity="${prog(t,1.5,2.0)}" transform="translate(540,1130) rotate(-3)"><rect x="-210" y="-70" width="420" height="110" rx="20" fill="${ep==='ФИНАЛ'?'#C62828':'#E8C14E'}" ${OL(8)}/>${txt(0,10,ep,{size:68,weight:900,fill:ep==='ФИНАЛ'?'#fff':'#16131b'})}</g>`;
 s+=`<g opacity="${prog(t,2.1,2.6)}">${txt(540,1330,cta,{size:44,weight:800})}${txt(540,1410,next,{size:40,weight:600,fill:'#9AA3B5'})}</g>`;
 return s;
}
const tk=(t,on=true)=>on&&Math.sin(t*15)>0?'open':'flat';
const SH=(t,a,d=0.6,amp=12)=>t>a&&t<a+d?Math.sin(t*90)*amp*(1-(t-a)/d):0;
function cop(o){return person({...o,who:o.who||'police',capShadow:o.capShadow??0.35})}
function hands(t,k){ // рука старушки берёт руку героини
 let s=`<g>${limb(-400,1500,0,1400,lerp(200,420,k),1250,'#4A3F3A',140)}<ellipse cx="${lerp(240,460,k)}" cy="1240" rx="110" ry="80" fill="${SK}" ${OL()}/><path d="M${lerp(200,420,k)},1210 q40,-30 80,0 M${lerp(210,430,k)},1260 q40,-30 80,0" fill="none" stroke="#B08868" stroke-width="5"/></g>`;
 s=`${limb(1500,1600,1000,1500,620,1300,'#6E7A4E',140)}<ellipse cx="600" cy="1290" rx="110" ry="84" fill="${SK}" ${OL()}/>`+s;
 return s;
}
