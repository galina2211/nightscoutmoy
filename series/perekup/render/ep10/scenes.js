// «ПЕРЕКУП С НУЛЯ» — серия 10: «Бабушка и RS6» (с юмором)
const START=11945;
const EV=[[ln(5)+2.0,-10200],[ln(6)+5.2,-40],[ln(9)+3.4,-380],[ln(13)+3.4,14000]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const RS={model:'rs6',col:'#3A3E46'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const seedl=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-60" width="400" height="60" fill="#A87A4A" ${OL(5)}/>${[...Array(8)].map((_,i)=>`<path d="M${-170+i*48},-60 q-14,-40 0,-70 q14,30 0,70 M${-170+i*48},-100 q20,-14 34,-4" fill="#5AC05A" stroke="#2E7A3A" stroke-width="4"/>`).join('')}</g>`;
const D=(t,s,o)=>txt(0,0,t,{fill:'#16131b',...o});
function track(t){let s=BG('#9ED0F0')+`<rect x="-500" y="520" width="2100" height="300" fill="#8A8A90" ${OL(6)}/>`;for(let r=0;r<4;r++)for(let i=0;i<30;i++)s+=`<circle cx="${-400+i*70+(r%2)*35}" cy="${560+r*60}" r="16" fill="${['#FF5A4E','#4FA3FF','#E8C14E','#F4F1E8'][(i+r)%4]}"/>`;
 s+=`<rect x="-500" y="820" width="2100" height="60" fill="#5A8A4A"/><rect x="-500" y="880" width="2100" height="1700" fill="#4A4E58"/>`;
 for(let i=0;i<24;i++)s+=`<rect x="${-500+i*90}" y="880" width="90" height="34" fill="${i%2?'#FF5A4E':'#F4F1E8'}"/>`;
 s+=`<path d="M-500,1700 L1600,1700" stroke="#F4F1E8" stroke-width="10" stroke-dasharray="60 40"/>`;return s}
function vinScreen(t){let s=garage()+overlay('#000',0.35)+`<g transform="translate(540,1000)"><rect x="-420" y="-330" width="840" height="560" rx="24" fill="#2A2E36" ${OL(9)}/><rect x="-390" y="-300" width="780" height="500" fill="#0F2347"/>`;
 s+=txt(-360,-240,'VIN: WVWZZZ1KZ6W•••••',{size:34,weight:800,anchor:'start',fill:'#9AF6FF',family:'JetBrains Mono'});
 const rows=[['2019 · ТО','201 300 км','#E9ECF1'],['2021 · ТО','289 400 км','#FF5A4E'],['2024 · продажа','140 000 км','#E8C14E']];
 rows.forEach((r,i)=>{const op=prog(t,0.4+i*0.6,0.7+i*0.6);s+=`<g opacity="${op}">${txt(-360,-150+i*90,r[0],{size:38,weight:700,anchor:'start'})}${txt(360,-150+i*90,r[1],{size:42,weight:900,anchor:'end',fill:r[2],family:'JetBrains Mono'})}</g>`});
 if(t>2.4)s+=`<g opacity="${prog(t,2.4,2.7)}">${txt(0,140,'⚠ ПРОБЕГ СКРУЧЕН',{size:52,weight:900,fill:'#FF5A4E'})}</g>`;
 return s+`</g>`}
function embank(t){let s=BG('#141A36');for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+50)*500}" r="${1+rnd(i+9)*2.5}" fill="#fff" opacity="${0.4+0.4*Math.sin(t*2+i)}"/>`;
 for(let i=0;i<7;i++){const x=-200+i*210,h=300+rnd(i+3)*420;s+=`<rect x="${x}" y="${900-h}" width="170" height="${h}" fill="#232A4A" ${OL(5)}/>`;for(let r=0;r<Math.floor(h/70);r++)for(let c=0;c<3;c++)if(rnd(i*31+r*7+c)>0.45)s+=`<rect x="${x+18+c*50}" y="${930-h+r*70}" width="30" height="36" fill="#FFD36B" opacity=".85"/>`}
 s+=`<rect x="-500" y="900" width="2100" height="230" fill="#0E1430"/>`;for(let i=0;i<14;i++)s+=`<path d="M${rnd(i)*1080},${930+rnd(i+5)*180} l${40+rnd(i+2)*80},0" stroke="#FFD36B" stroke-width="5" opacity="${0.3+0.3*Math.sin(t*3+i)}"/>`;
 s+=`<rect x="-500" y="1120" width="2100" height="30" fill="#5A6078"/><rect x="-500" y="1150" width="2100" height="1400" fill="#3A3E50"/>`;
 for(let i=0;i<5;i++){const x=40+i*250;s+=`<rect x="${x}" y="880" width="12" height="270" fill="#2A2E40"/><circle cx="${x+6}" cy="880" r="22" fill="#FFE9A8"/><circle cx="${x+6}" cy="880" r="90" fill="#FFE9A8" opacity=".15"/>`}
 return s}
function receipt(x,y,s,lines,total){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-3)"><path d="M-220,-300 L220,-300 L220,300 ${[...Array(11)].map((_,i)=>`L${220-i*40-20},${i%2?300:320}`).join(' ')} L-220,300Z" fill="#F4F1E8" ${OL(7)}/>${txt(0,-240,'ЧЕК',{size:46,weight:900,fill:'#16131b'})}${lines.map((l,i)=>txt(-190,-160+i*60,l[0],{size:30,weight:700,anchor:'start',fill:'#16131b'})+txt(190,-160+i*60,l[1],{size:30,weight:800,anchor:'end',fill:'#16131b'})).join('')}<path d="M-190,${-160+lines.length*60-20} L190,${-160+lines.length*60-20}" stroke="#16131b" stroke-width="3" stroke-dasharray="8 6"/>${txt(0,-160+lines.length*60+40,total,{size:44,weight:900,fill:'#16131b'})}</g>`}
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);let f=W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`;
 if(t>2.4)f+=`<g opacity="${prog(t,2.4,2.7)}">${[...Array(10)].map((_,i)=>`<text x="${80+i*100+Math.sin(t*12+i)*6}" y="${1650+Math.abs(Math.sin(t*10+i))*-30}" font-size="80">🐎</text>`).join('')}</g>`+stamp(t,2.6,'500 ЛОШАДЕЙ','#E8C14E',1520,70);
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...RS,shine:0.6}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/7.8),fx:540,fy:1150},fixed:f,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>{ let s=yard()+carHD({x:800,y:1560,s:0.5,...RS})+seller({x:340,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 let f=W_(t+ln(2))+priceTag(800,520,'11 000 €','#FF5A4E',6);
 if(t>1.6)f+=errIcon(820,1240,0.45,Math.sin(t*8)>0,'')+`<g transform="translate(940,1130) rotate(${Math.sin(t*10)*20})"><text font-size="90" text-anchor="middle">👋</text></g>`;
 if(t>2.2)f+=stamp(t,2.2,'«он так здоровается»','#E8C14E',1520,56);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.2),fx:480,fy:1150},fixed:f}}],
[ln(3),(t)=>{ const sh=Math.floor(t*6)%3===0?1:0;let s=yard()+`<g transform="translate(${sh*14},${sh*-8}) rotate(${sh*0.8} 540 1350)">${carHD({x:540,y:1350,s:0.9,...RS,smoke:sh})}</g>`;
 let f=W_(t+ln(3))+`<g transform="translate(540,480)">${txt(0,0,'V10',{size:150,weight:900,fill:'#E9ECF1',stroke:'#000',sw:12})}${t>1.6?`<path d="M-160,-70 L160,30" stroke="#FF5A4E" stroke-width="18"/>`:''}</g>`;
 if(t>2.2)f+=stamp(t,2.2,'V9½','#FF5A4E',720,120);
 return {svg:s,cam:{s:1.05,fx:540+sh*10,fy:1200},fixed:f}}],
[ln(4),(t)=>({svg:yard()+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<3.3),brow:-12,id:'h1'})+seller({x:800,y:1100,s:1.0,look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'s2'}),cam:{s:lerp(1,1.08,t/3.7),fx:540,fy:1150},fixed:W_(t+ln(4))+(t<2.2?stamp(t,0.5,'ПОРШНЕВАЯ?! 😱','#FF5A4E',480,70):priceTag(540,520,'10 000 €?','#E8C14E',-4))})],
[ln(5),(t)=>{ const k=prog(t,0.5,1.2);let s=yard()+handshake(k);
 if(t<0.8)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s3'});
 const st=prog(t,1.6,1.9);let f=W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'10 200 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`;
 if(t>2.6)f+=stamp(t,2.6,'ПОКА, ЧЕК 👋','#E8C14E',1500,66);
 return {svg:s,cam:{s:lerp(1,1.1,t/3.9),fx:540,fy:1050},fixed:f}}],
[ln(6),(t)=>{ const v=Math.max(0.08,0.85-t*0.14);let s=road(t,1100)+carHD({x:540,y:1350,s:0.9,...RS,spin:-t*12});
 s+=`<g transform="translate(${1100-((t*300)%1600)},960)"><rect x="-8" y="0" width="16" height="140" fill="#9AA3B5"/><rect x="-90" y="-80" width="180" height="90" rx="10" fill="#2E7A3A" ${OL(5)}/>${txt(0,-20,'СЕРВИС 5 км',{size:26,weight:900})}</g>`;
 return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(6))+fuelGauge(820,480,0.9,v)+(t>4.6?stamp(t,4.6,'ДЫРА? НЕТ, V10','#E8C14E',780,58):'')}}],
[ln(7),(t)=>{ let s=garage()+person({x:330,y:1100,s:1.1,who:'welder',look:[12,4],turn:0.3,mouth:tk(t),brow:-6,id:'m1'});
 let g=`<g transform="translate(780,820)"><rect x="-230" y="-170" width="460" height="340" rx="30" fill="#2A2E36" ${OL(8)}/>`;
 for(let i=0;i<10;i++){const cx=-160+(i%5)*80,cy=(i<5?-60:60),bad=i===9;g+=`<circle cx="${cx}" cy="${cy}" r="30" fill="${bad&&t>2.2&&Math.sin(t*10)>0?'#FF5A4E':'#5AE07A'}" ${OL(4)}/>`}
 g+=`</g>`;if(t>3)g+=`<g transform="translate(900,600) rotate(10)">${txt(0,0,'ну конечно 🙄',{size:40,weight:900,fill:'#E8C14E',stroke:'#000',sw:7})}</g>`;
 return {svg:s+g,cam:{s:lerp(1,1.06,t/5.2),fx:540,fy:1050},fixed:W_(t+ln(7))}}],
[ln(8),(t)=>{ const k=ease(prog(t,0.6,2.6)),CX=680;let s=garage();
 s+=`<g><rect x="${CX-10}" y="1228" width="200" height="128" rx="10" fill="#2A2E36" ${OL(6)}/>${[...Array(9)].map((_,i)=>`<path d="M${CX+10+i*20},1240 L${CX+10+i*20},1345" stroke="#5A606C" stroke-width="6"/>`).join('')}<rect x="${CX+60}" y="1250" width="34" height="60" rx="8" fill="#C62828" ${OL(4)}/></g>`;
 s+=`<defs><clipPath id="cutA"><rect x="-500" y="0" width="${CX+500}" height="2500"/></clipPath><clipPath id="cutB"><rect x="${CX}" y="0" width="1500" height="2500"/></clipPath></defs>`;
 s+=`<g clip-path="url(#cutA)">${carHD({x:380,y:1400,s:0.75,...RS})}</g><g transform="translate(${k*110},${k*50}) rotate(${k*8} ${CX} 1300)"><g clip-path="url(#cutB)">${carHD({x:380,y:1400,s:0.75,...RS})}</g></g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/4.6),fx:560,fy:1250},fixed:W_(t+ln(8))+(t>2.8?stamp(t,2.8,'БУКВАЛЬНО 😳','#E8C14E',460,80):'')}}],
[ln(9),(t)=>{ let s=garage()+person({x:400,y:1100,s:1.15,who:'welder',look:[10,4],turn:0.3,mouth:tk(t),brow:-6,id:'m2'});
 s+=`<g transform="translate(830,1420)">${[...Array(10)].map((_,i)=>`<g transform="translate(${(i%5)*44-88},${Math.floor(i/5)*80})"><rect x="-10" y="-50" width="20" height="60" fill="#F4F1E8" ${OL(3)}/><rect x="-6" y="10" width="12" height="16" fill="#9AA3B5"/></g>`).join('')}</g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/5.6),fx:540,fy:1150},fixed:W_(t+ln(9))+(t>2.6?priceTag(540,480,'380 €','#FF5A4E',-5):'')+(t>4.0?stamp(t,4.0,'МОРДА — БЕСПЛАТНО 😇','#5AE07A',700,52):'')}}],
[ln(10),(t)=>{ let s=yard()+overlay('#0A1430',0.55)+carHD({x:540,y:1380,s:0.85,...RS,smoke:true,lights:true});
 for(let i=0;i<4;i++){const k=(t*1.5+i/4)%1;s+=`<path d="M${-10-k*200},${1330-k*60} q-30,-50 0,-100 M${-40-k*200},${1350-k*40} q-50,-80 0,-160" stroke="#E8C14E" stroke-width="9" fill="none" opacity="${1-k}"/>`}
 let f=W_(t+ln(10));if(t>1.8){const fl=Math.floor(t*6)%2;f+=`<rect width="1080" height="1920" fill="${fl?'#FF3030':'#3060FF'}" opacity=".18"/>`;s+=person({x:860,y:1100,s:0.85,who:'police',look:[-16,4],turn:-0.4,mouth:'tense',brow:12,id:'p1'})}
 if(t>3)f+=stamp(t,3,'×2 🚓','#E8C14E',460,96);
 return {svg:s,cam:{s:1.03,fx:540,fy:1150},fixed:f}}],
[ln(11),(t)=>{ if(t<1.8)return {svg:mountains()+carHD({x:540,y:1400,s:0.9,...RS,shine:1}),cam:{s:lerp(1.1,1,t/1.8),fx:540,fy:1200},fixed:W_(t+ln(11))+(t<0.15?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7A8AA8"/><g transform="translate(0,40) scale(.24)">${carHD({x:0,y:0,...RS,shine:1})}</g></g>${txt(-150,130,'Audi RS6 Avant V10',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'14 500 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'500 л.с. · свечи новые',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-1.8)/3.5),fx:540,fy:900},fixed:W_(t+ln(11)),subY:1640}}],
[ln(12),(t)=>{ let s=mountains()+carHD({x:830,y:1600,s:0.45,...RS,shine:1})+person({x:370,y:1080,s:1.1,who:'granny',look:[16,4],turn:0.4,mouth:tk(t,t<5.6),brow:-4,id:'g1'})+seedl(360,1650,0.9);
 let f=W_(t+ln(12));if(t>2.6)f+=`<g transform="translate(800,700) rotate(8)" opacity="${prog(t,2.6,2.9)}">${txt(0,0,'для РАССАДЫ 🌱',{size:52,weight:900,fill:'#5AE07A',stroke:'#000',sw:9})}</g>`;
 if(t>4.4)f+=priceTag(540,480,'14 000 €','#E8C14E',-4);
 if(t>2.6)f+=`<g transform="translate(160,520)" opacity="${prog(t,2.6,3)}"><text font-size="110" text-anchor="middle">😳</text></g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/6.5),fx:480,fy:1150},fixed:f}}],
[ln(13),(t)=>{ const fl=1-prog(t,0.6,3.6);let s=BG('#E8D8B8')+`<rect x="-500" y="1150" width="2100" height="1400" fill="#B88A5A" ${OL(6)}/>`+jar(250,1180,1.1,fl)+jar(540,1180,1.1,Math.min(1,fl*1.2))+jar(830,1180,1.1,Math.min(1,fl*1.4));
 s+=bills(540,1600,0.9,Math.round(prog(t,0.6,3.6)*30),1.1);
 const ang=t*720;s+=`<g transform="translate(860,500)"><circle r="120" fill="#F4F1E8" ${OL(8)}/><path d="M0,0 L0,-90" stroke="#16131b" stroke-width="10" transform="rotate(${ang})"/><path d="M0,0 L0,-60" stroke="#16131b" stroke-width="14" transform="rotate(${ang/12})"/><circle r="10" fill="#16131b"/></g>`;
 return {svg:s,cam:{s:1.02,fx:540,fy:1050},fixed:W_(t+ln(13))+(t>2.4?stamp(t,2.4,'2 ЧАСА 🥒','#5AE07A',420,80):'')}}],
[ln(14),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.3,40,1.4);
 const st=prog(t,0.2,0.5),st2=prog(t,2.0,2.3);
 for(let i=0;i<24;i++){const k=(t*0.5+rnd(i))%1;s+=`<rect x="${rnd(i+3)*1080}" y="${-100+k*2000}" width="22" height="34" fill="${['#E8C14E','#5AE07A','#4FA3FF','#FF5A4E'][i%4]}" transform="rotate(${t*200+i*40} ${rnd(i+3)*1080} ${-100+k*2000})" opacity="${t>2?1:0}"/>`}
 return {svg:s,cam:{s:lerp(1,1.08,t/6.7),fx:540,fy:1200},fixed:W_(t+ln(14))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-340" y="-90" width="680" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+3 380 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,780) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'РЕКОРД 🏆',{size:90,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`}}],
[ln(15),(t)=>choice(t,'A',ln(15))],
[ln(16),(t)=>choice(t,'B',ln(16))],
[ln(17),(t)=>choice(t,'AB',ln(17))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:50,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','Спринтер · автодом','13 000 €',['летом рвут с руками','2 325 € на ремонт'],['течёт крыша','пахнет фестивалем'],'#4FA3FF'];
const CB=['Б','Бентли Континентал','14 000 €',['роскошь за копейки','понты 100/10'],['ремонт = квартира','на ремонт всего 1 325 €'],'#FF8A3A'];
const CARA={model:'sprinter',col:'#F4F4F0'},CARB={model:'bentley',col:'#1E3A2E'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.78,...CARA});if(t>5.5){for(let i=0;i<4;i++){const k=(t*1.2+i/4)%1;s+=`<ellipse cx="${300+i*120}" cy="${520+k*200}" rx="10" ry="16" fill="#4FA3FF" opacity="${1-k}"/>`}
   for(let i=0;i<4;i++)s+=`<path d="M${280+i*150},${690} q-30,-40 0,-80 q30,-40 0,-80" stroke="#7AA05A" stroke-width="10" fill="none" opacity="${0.5+0.5*Math.sin(t*4+i)}"/>`;s+=txt(540,400,'АРОМАТ 🎪',{size:60,weight:900,fill:'#7AA05A',stroke:'#000',sw:10})}
  return {svg:s,cam:{s:lerp(1,1.06,t/10),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=carHD({x:540,y:960,s:0.8,...CARB,shine:1});if(t>6)s+=`<g transform="translate(540,560)"><rect x="-330" y="-70" width="660" height="110" rx="20" fill="#1A1E28" ${OL(7)}/>${txt(0,10,'РЕМОНТ = 🏠',{size:60,weight:900,fill:'#FF5A4E'})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...CARA})+carHD({x:800,y:900,s:0.4,...CARB});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${carHD({x:0,y:1600,s:0.24,...RS})}${seedl(0,1505,0.4)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 11',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 10',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
