// ---------- СЕРИЯ 2: «ЗАПИСЕЙ НЕ НАЙДЕНО» ----------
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
