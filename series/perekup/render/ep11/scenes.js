// «ПЕРЕКУП С НУЛЯ» — серия 11: «Бентли на брюхе» (гачок с первого кадра)
const START=15325;
const EV=[[ln(2)+1.6,-14000],[ln(8)+2.4,-260],[ln(11)+2.6,16500]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const BEN={model:'bentley',col:'#1E3A2E'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const ribbons=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-560,-200 L560,-330" stroke="#FFFFFF" stroke-width="26" ${OL(4)}/><path d="M-560,-150 L560,-280" stroke="#FF8FB8" stroke-width="18"/><g transform="translate(450,-250)"><path d="M0,0 L-80,-50 L-80,50Z M0,0 L80,-50 L80,50Z" fill="#FF8FB8" ${OL(5)}/><circle r="22" fill="#FFFFFF" ${OL(4)}/></g></g>`;
const hat=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-20" width="180" height="30" rx="8" fill="#16131b" ${OL(5)}/><rect x="-60" y="-170" width="120" height="160" rx="10" fill="#16131b" ${OL(5)}/><rect x="-60" y="-50" width="120" height="24" fill="#C62828"/></g>`;
function hose(t,cracked){let s=garage()+overlay('#000',0.3)+`<g transform="translate(540,980)"><path d="M-460,40 C-200,-120 100,160 460,-20" stroke="#1A1A1E" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M-460,40 C-200,-120 100,160 460,-20" stroke="#3A3A42" stroke-width="44" fill="none" stroke-linecap="round"/>`;
 if(cracked){s+=`<path d="M-30,10 l20,-26 l14,20 l18,-28" stroke="#FFD36B" stroke-width="7" fill="none"/>`;for(let i=0;i<8;i++){const k=(t*1.6+i/8)%1;s+=`<path d="M${-10+k*120*Math.cos(i)},${-20-k*220} q20,-20 0,-40" stroke="#E9F6FF" stroke-width="8" fill="none" opacity="${1-k}"/>`}}
 return s+`</g>`}
seq([
[0,(t)=>{ const dr=ease(prog(t,2.0,2.35)),sh=t>2.35&&t<2.7?Math.sin(t*90)*10:0;
 let s=lot('#CFE3F2')+`<g transform="translate(0,${sh})">${carHD({x:540,y:1330,s:0.85,...BEN,shine:1-dr,low:dr*95})}</g>`;
 let f=W_(t)+`<g transform="translate(540,470) rotate(-4)"><rect x="-430" y="-110" width="860" height="180" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,25,'БЕНТЛИ ЗА 14 000 €',{size:76,weight:900,fill:'#16131b'})}</g>`;
 if(t>2.0)f+=stamp(t,2.0,'РЕМОНТ 42 000 € 😱','#FF5A4E',720,72);
 return {svg:s,cam:{s:1.06+0.06*dr+t*0.01,fx:540,fy:1150},fixed:f}}],
[ln(2),(t)=>{ const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...BEN,shine:0.8}),cam:{s:lerp(1,1.06,t/4.7),fx:540,fy:1150},fixed:f}}],
[ln(3),(t)=>{ const dr=ease(prog(t,2.2,2.6));let s=yard()+carHD({x:780,y:1560,s:0.5,...BEN,low:dr*50})+seller({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 let f=W_(t+ln(3))+(t<2.2?stamp(t,0.6,'СТОИТ ИДЕАЛЬНО 👌','#5AE07A',500,62):stamp(t,2.3,'…СИДИТ 🙃','#E8C14E',500,80));
 return {svg:s,cam:{s:lerp(1,1.08,t/4.1),fx:480,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=lot('#FCE3C0')+carHD({x:540,y:1330,s:0.85,...BEN,low:110});
 s+=`<g transform="translate(540,1180)"><text font-size="${90+Math.sin(t*3)*4}" text-anchor="middle">💤</text></g>`;
 return {svg:s,cam:{s:lerp(1.12,1.02,t/3.1),fx:540,fy:1250},fixed:W_(t+ln(4))+(t>1.3?stamp(t,1.3,'КАК КОТ 🐈 НА БАТАРЕЕ','#E8C14E',520,58):'')}}],
[ln(5),(t)=>{ let s=office()+person({x:300,y:1100,s:1.05,who:'dad',look:[14,4],turn:0.4,mouth:tk(t),brow:-4,id:'d1'});
 for(let i=0;i<4;i++)s+=strut(690+i*100,1000,0.36,t,false);
 let f=W_(t+ln(5))+(t>1.2?priceTag(540,470,'42 000 €','#FF5A4E',-5):'');
 if(t>3.0){f+=`<g opacity="${prog(t,3,3.3)}">${[0,1,2].map(i=>`<g transform="translate(${230+i*310},760)">${carHD({x:0,y:0,s:0.26,...BEN})}</g>`).join('')}</g>`+stamp(t,3.0,'= 3 БЕНТЛИ 😵','#E8C14E',640,70)}
 return {svg:s,cam:{s:lerp(1,1.06,t/5),fx:540,fy:1150},fixed:f}}],
[ln(6),(t)=>{ let s=garage()+person({x:600,y:1100,s:1.15,who:'welder',look:[-10,4],turn:-0.2,mouth:'smile',brow:0,id:'m0'});
 s+=`<g transform="translate(860,${900+Math.sin(t*12)*10}) rotate(${Math.sin(t*10)*14})"><text font-size="120" text-anchor="middle">👋</text></g>`;
 return {svg:s,cam:{s:lerp(1.1,1,t/2.5),fx:560,fy:1100},fixed:W_(t+ln(6))+stamp(t,0.5,'МИХАЛЫЧ 🔧','#5AE07A',480,90)}}],
[ln(7),(t)=>{ if(t<2.6)return {svg:hose(t,true),cam:{s:lerp(1,1.12,t/2.6),fx:520,fy:980},fixed:W_(t+ln(7))+priceTag(540,520,'5 €','#E8C14E',-5)+stamp(t,0.6,'ПШШШ…','#E9F6FF',1500,80)};
 let s=garage()+person({x:330,y:1100,s:1.1,who:'welder',look:[12,4],turn:0.3,mouth:tk(t),brow:-6,id:'m1'})+compressor(860,1700,0.9,t,true);
 s+=`<g transform="translate(860,1560)" opacity="${prog(t,2.8,3.1)}"><text font-size="90" text-anchor="middle">😮‍💨</text></g>`;
 return {svg:s,cam:{s:lerp(1,1.06,(t-2.6)/2.5),fx:540,fy:1150},fixed:W_(t+ln(7))+(t>3?stamp(t,3,'УСТАЛ ПОДНИМАТЬ','#E8C14E',480,66):'')}}],
[ln(8),(t)=>{ let s=garage()+person({x:420,y:1100,s:1.15,who:'welder',look:[10,4],turn:0.3,mouth:tk(t),brow:-6,id:'m2'})+compressor(880,1720,0.8,t,false);
 let f=W_(t+ln(8))+(t>1.4?priceTag(540,470,'260 €','#5AE07A',-5):'');
 if(t>3.0)f+=stamp(t,3.0,'ДИЛЕРУ — НИ СЛОВА 🤫','#E8C14E',720,56);
 return {svg:s,cam:{s:lerp(1,1.08,t/5),fx:540,fy:1150},fixed:f}}],
[ln(9),(t)=>{ const up=ease(prog(t,0.3,3.0));let s=lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...BEN,low:110*(1-up),shine:up});
 if(t>2.4)s+=`<g opacity="${prog(t,2.4,2.7)}">${hat(560,1330-0.85*350-10*(1-prog(t,2.4,2.8)),0.9)}</g>`;
 return {svg:s,cam:{s:lerp(1.02,1.1,t/4.8),fx:540,fy:1200},fixed:W_(t+ln(9))+(t>2.6?stamp(t,2.6,'ЛОРД ВСТАЛ 🎩','#E8C14E',520,78):'')}}],
[ln(10),(t)=>{ const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7A8AA8"/><g transform="translate(0,40) scale(.24)">${carHD({x:0,y:0,...BEN,shine:1})}</g></g>${txt(-150,130,'Bentley Continental GT',{size:28,weight:800,anchor:'start'})}${txt(-150,210,'17 000 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'пневма новая ✓',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 const ring=t>2.0?Math.sin(t*40)*3:0;let f=W_(t+ln(10));
 if(t>2.0)for(let i=0;i<5;i++){const k=prog(t,2.0+i*0.25,2.2+i*0.25);f+=`<g opacity="${k}" transform="translate(${[180,900,140,930,540][i]},${[520,600,1500,1450,380][i]}) rotate(${(i%2?12:-12)})"><text font-size="90" text-anchor="middle">📞</text></g>`}
 if(t>3.6)f+=stamp(t,3.6,'РАССРОЧКА НА 40 ЛЕТ?','#FF5A4E',1660,54);
 return {svg:BG('#2A2E3A')+phoneBig(540+ring,900,1.45,scr,-3),cam:{s:lerp(1,1.06,t/6),fx:540,fy:900},fixed:f,subY:1640}}],
[ln(11),(t)=>{ let s=mountains()+carHD({x:720,y:1180,s:0.5,...BEN,shine:1})+ribbons(720,1180,0.5)+person({x:230,y:1080,s:0.95,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t),brow:-2,id:'b1'});
 let f=W_(t+ln(11))+(t>1.0?`<g transform="translate(760,830)" opacity="${prog(t,1,1.3)}"><text font-size="110" text-anchor="middle">💍</text></g>`:'')+(t>2.0?priceTag(540,470,'16 500 €','#5AE07A',-4):'');
 return {svg:s,cam:{s:lerp(1,1.06,t/4.7),fx:520,fy:1150},fixed:f}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.3,34,1.3);
 const st=prog(t,0.2,0.5);
 for(let i=0;i<24;i++){const k=(t*0.5+rnd(i))%1;s+=`<rect x="${rnd(i+3)*1080}" y="${-100+k*2000}" width="22" height="34" fill="${['#E8C14E','#5AE07A','#4FA3FF','#FF8FB8'][i%4]}" transform="rotate(${t*200+i*40} ${rnd(i+3)*1080} ${-100+k*2000})"/>`}
 return {svg:s,cam:{s:lerp(1,1.08,t/5.5),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-340" y="-90" width="680" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+2 240 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Гелендваген','16 000 €',['цену держит как скала','продаётся за день'],['рама гнилая','на ремонт 1 565 €'],'#4FA3FF'];
const CB=['Б','Три Гольфа оптом','15 000 €',['тройная прибыль','2 565 € на ремонт'],['три ремонта','в гараж влезает один'],'#FF8A3A'];
const CARA={model:'gclass',col:'#2E3A30'},GOLFS=['#C62828','#2E5A8C','#E8E8EC'];
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.78,...CARA,rust:t>5?1:0});if(t>4.5){const k=prog(t,4.5,4.8);s+=`<g opacity="${k}" transform="translate(540,560)"><rect x="-330" y="-70" width="660" height="110" rx="20" fill="#1A1E28" ${OL(7)}/>${txt(0,10,'РАМА 🧀',{size:60,weight:900,fill:'#FF5A4E'})}</g>`}
  return {svg:s,cam:{s:lerp(1,1.06,t/10),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){GOLFS.forEach((c,i)=>{s+=carHD({x:300+i*240,y:780+i*120,s:0.42,model:'golfr',col:c})});if(t>4)s+=`<g transform="translate(540,470)" opacity="${prog(t,4,4.3)}">${txt(0,0,'×3 🔧🔧🔧',{size:80,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/8),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...CARA});GOLFS.forEach((c,i)=>{s+=carHD({x:700+i*80,y:820+i*60,s:0.22,model:'golfr',col:c})});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${carHD({x:0,y:1600,s:0.24,...BEN})}${ribbons(0,1600,0.24)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 12',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 11',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
