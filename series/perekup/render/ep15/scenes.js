// «ПЕРЕКУП С НУЛЯ» — серия 15: «Гелик и молоток» (вставка-реклама на 17 с — накладывается при сборке)
const START=25015;
const EV=[[ln(2)+1.2,-21000],[ln(6)+3.0,-1600],[ln(8)+2.0,-900],[ln(10)+3.0,24800]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const GW={model:'gclass',col:'#1E1E22'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
seq([
[0,(t)=>{ if(t<2.6){const sh=t<0.25?Math.sin(t*120)*14:0;return {svg:`<g transform="translate(${sh},0)">${frameClose(t,1)}</g>`,cam:{s:1.05+t*0.02,fx:540,fy:1000},fixed:W_(t)+panel(420,'ГЕЛИК ЗА 21 000 €','#E8C14E','#16131b',76)+stamp(t,0,'МОЛОТОК НАСКВОЗЬ 😱','#FF5A4E',700,66)}}
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...GW,shine:1}),cam:{s:lerp(1.1,1.02,(t-2.6)/3.6),fx:540,fy:1150},fixed:W_(t)+panel(420,'ГЕЛИК ЗА 21 000 €','#E8C14E','#16131b',76)+stamp(t,2.8,'…А РАМА?! 🕳️','#FF5A4E',700,80)}}],
[ln(2),(t)=>{ const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,500) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...GW,shine:0.8}),cam:{s:lerp(1,1.05,t/4.2),fx:540,fy:1150},fixed:f}}],
[ln(3),(t)=>{ let f=W_(t+ln(3));
 if(t<4.7){let s=yard()+carHD({x:790,y:1560,s:0.48,...GW})+leather({x:320,y:1060,s:1.1,look:[14,4],turn:0.4,mouth:tk(t,t<4.4),brow:-6,id:'l1'});
  f+=(t<2.6?stamp(t,0.6,'«РАМА — ТАНК» 💪','#5AE07A',480,70):stamp(t,2.6,'ДЕД… НУ, КТО-ТО 🤔','#E8C14E',480,66));
  return {svg:s,cam:{s:lerp(1,1.07,t/4.7),fx:500,fy:1150},fixed:f}}
 if(t<5.9){const sw=Math.sin((t-4.7)*10);let s=garage()+carHD({x:760,y:1520,s:0.5,...GW})+mikh({x:300,y:1060,s:1.05,look:[16,6],turn:0.4,mouth:'tense',brow:-10,id:'m0'});
  s+=`<g transform="translate(560,1180) rotate(${-40+sw*40})"><rect x="-14" y="-260" width="28" height="240" rx="10" fill="#A8743A" ${OL(5)}/><rect x="-60" y="-300" width="120" height="60" rx="10" fill="#5A5E66" ${OL(6)}/></g>`;
  return {svg:s,cam:{s:lerp(1,1.08,(t-4.7)/1.2),fx:520,fy:1200},fixed:f+stamp(t,4.8,'ТУК-ТУК…','#F4F1E8',480,80)}}
 const sh=t<6.2?Math.sin(t*120)*16:0;
 return {svg:`<g transform="translate(${sh},0)">${frameClose(t,1)}</g>`,cam:{s:1.08,fx:540,fy:1000},fixed:f+stamp(t,5.9,'БУМ! 💥','#E8C14E',460,110)+stamp(t,6.1,'НАСКВОЗЬ 😱','#FF5A4E',700,90),noSubs:true}}],
[ln(4),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:10,id:'m1'})+`<g transform="translate(800,1500) scale(.45)"><rect x="-300" y="-60" width="600" height="120" fill="#6A4A30" ${OL(8)}/>${[...Array(9)].map((_,i)=>`<circle cx="${-250+i*62}" cy="${(i%2?-15:20)}" r="${14+(i%3)*8}" fill="#16131b"/>`).join('')}</g>`;
 let f=W_(t+ln(4));if(t>1.4&&t<3.4)f+=stamp(t,1.4,'КАК КРУЖЕВО 🕸️','#E8C14E',480,76);if(t>3.4)f+=priceTag(540,480,'новая: 9 000 €','#FF5A4E',-5,0.9);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.8),fx:500,fy:1150},fixed:f}}],
[ln(5),(t)=>{ let s=garage()+person({x:540,y:1150,s:1.15,who:'hero',look:[0,6],mouth:'tense',brow:-8,id:'h1'})+cat(820,1700,0.6,t);
 let f=W_(t+ln(5))+stamp(t,0.2,'9 000 € ❌','#FF5A4E',420,80);
 [['🔧 Михалыч',1.4],['🔥 сварка',2.2],['🐈 кот',3.0]].forEach(([l,a],i)=>{if(t>a)f+=`<g opacity="${prog(t,a,a+0.3)}">${txt(540,600+i*100,l,{size:66,weight:900,fill:'#5AE07A',stroke:'#000',sw:10})}</g>`});
 return {svg:s,cam:{s:lerp(1,1.06,t/4.2),fx:540,fy:1150},fixed:f}}],
[ln(6),(t)=>{ let s=welding(t);
 return {svg:s,cam:{s:lerp(1,1.06,t/6),fx:540,fy:1150},fixed:W_(t+ln(6))+(t>2.6?priceTag(540,480,'1 600 €','#FF5A4E',-5):'')+(t>4.2?stamp(t,4.2,'НЕДЕЛЯ БЕЗ ВЫХОДНЫХ 📅','#E8C14E',700,54):'')}}],
[ln(7),(t)=>{ const smk=t>3.0;let s=road(t,smk?500:900)+carHD({x:540,y:1350,s:0.85,...GW,shine:smk?0:1,spin:-t*8});if(smk)s+=bigSmoke(260,1260,t,10)+`<rect x="-500" y="0" width="2100" height="2600" fill="#1A1A1E" opacity="${0.25*prog(t,3,4)}"/>`;
 let f=W_(t+ln(7));if(t<3)f+=stamp(t,0.4,'КАК НОВЫЙ ✨','#5AE07A',480,80);else f+=stamp(t,3.0,'ПАРОВОЗ 🚂','#FF5A4E',480,100);
 return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:f}}],
[ln(8),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:t<5.8?tk(t):'smirk',brow:6,id:'m2'});
 s+=`<g transform="translate(800,1450) rotate(-20)"><rect x="-20" y="-160" width="40" height="240" rx="10" fill="#9AA3B5" ${OL(5)}/><rect x="-34" y="-200" width="68" height="60" rx="8" fill="#2A2A30" ${OL(5)}/><path d="M0,80 L0,130" stroke="#5A5E66" stroke-width="16"/></g>`;
 let f=W_(t+ln(8));if(t>0.8)f+=priceTag(540,480,'форсунки 900 €','#FF5A4E',-5,0.9);if(t>3.4)f+=stamp(t,3.4,'ОБРАЗ ЖИЗНИ 💸','#E8C14E',700,80);
 return {svg:s,cam:{s:lerp(1,1.07,t/6.3),fx:500,fy:1150},fixed:f}}],
[ln(9),(t)=>{ const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7A8AA8"/><g transform="translate(0,40) scale(.24)">${carHD({x:0,y:0,...GW,shine:1})}</g></g>${txt(-150,130,'Mercedes G 300 CDI',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'25 000 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'рама новая ✓',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,t/4.5),fx:540,fy:900},fixed:W_(t+ln(9)),subY:1640}}],
[ln(10),(t)=>{ let s=mountains()+carHD({x:790,y:1580,s:0.48,...GW,shine:1})+blogger({x:320,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'b1'});
 if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${cat(820,1250,0.5,t)}</g>`;
 let f=W_(t+ln(10));if(t>2.0)f+=priceTag(540,480,'24 800 €','#5AE07A',-5);if(t>3.8)f+=stamp(t,3.8,'КОТ НА МИЛЛИОН? 🐈','#E8C14E',700,66);
 return {svg:s,cam:{s:lerp(1,1.07,t/6.3),fx:500,fy:1150},fixed:f}}],
[ln(11),(t)=>{ const dx=prog(t,0.8,2.6)*1400;let s=mountains()+carHD({x:540+dx,y:1350,s:0.75,...GW,spin:-t*10})+person({x:300,y:1500,s:0.75,who:'hero',look:[18,0],turn:0.5,mouth:'smile',id:'h2'})+cat(560,1780,0.45,t);
 return {svg:s,cam:{s:1,fx:540,fy:1150},fixed:W_(t+ln(11))+stamp(t,0.2,'КОТ ОСТАЁТСЯ 🐈','#5AE07A',480,80)}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',brow:-4,id:'h3'})+bills(540,1600,1.3,30,1.3)+cat(840,1720,0.5,t);
 const st=prog(t,0.2,0.5),st2=prog(t,3.0,3.3);
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+1 300 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,760) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'НЕДЕЛЯ АДА 🔥',{size:84,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12})}</g>`}}],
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
const CA=['A','Тесла Model S','24 000 €',['без бензина, модно','продаётся быстро'],['батарея 70% 🔋','новая — как 3 Гольфа'],'#4FA3FF'];
const CB=['Б','Скорая → автодом','6 000 €',['дёшево, 20 315 € в запасе','автодома рвут с руками'],['долгая переделка','пахнет больницей 🏥'],'#FF8A3A'];
const TS={model:'tesla',col:'#C62828'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.8,...TS,shine:1});if(t>4.4){const k=prog(t,4.4,4.7),lv=0.7-0.05*Math.floor((t*2)%4);s+=`<g opacity="${k}" transform="translate(540,600)"><rect x="-200" y="-70" width="380" height="140" rx="20" fill="#16131b" ${OL(7)}/><rect x="180" y="-30" width="30" height="60" rx="8" fill="#16131b"/><rect x="-180" y="-50" width="${340*lv}" height="100" rx="10" fill="${lv>0.6?'#5AE07A':'#E8C14E'}"/>${txt(0,22,Math.round(lv*100)+'%',{size:60,weight:900,fill:'#fff',stroke:'#000',sw:8})}</g>`}
  return {svg:s,cam:{s:lerp(1,1.05,t/8),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=ambulance(540,960,0.7);if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${[0,1,2].map(i=>`<path d="M${380+i*120},${450-((t*60+i*40)%120)} q-25,-30 0,-60 q25,-30 0,-60" stroke="#7AA05A" stroke-width="10" fill="none"/>`).join('')}${txt(540,330,'🏥 АРОМАТ',{size:66,weight:900,fill:'#7AA05A',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...TS})+ambulance(800,900,0.36);
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 16',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 15',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
