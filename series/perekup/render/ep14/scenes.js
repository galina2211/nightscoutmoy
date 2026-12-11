// «ПЕРЕКУП С НУЛЯ» — серия 14: «Пять машин вслепую»
const START=18765;
const EV=[[ln(2)+1.4,-15000],[ln(3)+2.4,300],[ln(6)+1.0,3500],[ln(6)+3.0,4200],[ln(10)+0.2,-250],[ln(10)+2.6,13500]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const FI={model:'golfr',col:'#B8B040',badge:'PUNTO'},MI={model:'mini',col:'#B82828'},AU={model:'a4',col:'#B8BEC8'},SL={model:'sl',col:'#9A1E24'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
const callCard=(y,name,sub,col)=>`<g transform="translate(540,${y})"><rect x="-400" y="-90" width="800" height="180" rx="40" fill="#16131b" opacity=".92" ${OL(7)}/><circle cx="-300" cy="0" r="56" fill="${col}" ${OL(5)}/><text x="-300" y="22" font-size="60" text-anchor="middle">📞</text>${txt(-210,-10,name,{size:52,weight:900,anchor:'start'})}${txt(-210,56,sub,{size:36,weight:700,anchor:'start',fill:'#FF8A7A'})}</g>`;
function rays(cx,cy,t,op=1){let s='';for(let i=0;i<12;i++){const a=-180+i*15+Math.sin(t*2+i)*3;s+=`<path d="M${cx},${cy} L${cx+Math.cos(a*Math.PI/180)*1600},${cy+Math.sin(a*Math.PI/180)*1600} L${cx+Math.cos((a+6)*Math.PI/180)*1600},${cy+Math.sin((a+6)*Math.PI/180)*1600}Z" fill="#FFE39A" opacity="${0.2*op}"/>`}return s+`<circle cx="${cx}" cy="${cy}" r="${160+Math.sin(t*6)*10}" fill="#FFE39A" opacity="${0.4*op}"/>`}
const lift=(t,a,x,y,s)=>{const k=ease(prog(t,a,a+0.5));return k>=1?'':`<g opacity="${1-k}" transform="translate(${k*60},${-k*500})">${tarp(x,y,s,0)}</g>`};
function reveal(t,a,car,x=540,y=1300,s=0.85){return carHD({x,y,s,...car})+lift(t,a,x,y,s*1.02)}
seq([
[0,(t)=>{ let s=lot('#2A3048')+rays(540,1500,t);const P5=[[230,1050],[540,1000],[850,1050],[330,1330],[760,1330]];
 P5.forEach(([x,y],i)=>s+=tarp(x,y,0.26,1));s+=tarp(540,1640,0.46,1);
 let f=W_(t)+panel(420,'5 МАШИН ВСЛЕПУЮ 🎰','#E8C14E','#16131b',70)+`<g transform="translate(540,650)">${txt(0,0,'ЧТО ПОД БРЕЗЕНТОМ?!',{size:74,weight:900,fill:'#FF5A4E',stroke:'#000',sw:12})}</g>`;
 if(t>3.6)f+=stamp(t,3.6,'МИХАЛЫЧ ПЕРЕКРЕСТИЛСЯ 🙏','#5AE07A',830,50);
 return {svg:s,cam:{s:1.02+t*0.01,fx:540,fy:1150},fixed:f,subY:1800}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2');[[230,1000],[540,950],[850,1000],[330,1280],[760,1280]].forEach(([x,y])=>s+=tarp(x,y,0.26,1));
 const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,440) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 if(t>3.8)f+=stamp(t,3.8,'СРЫВАЕМ! 🔥','#E8C14E',1700,90);
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,subY:1540}}],
[ln(3),(t)=>{ const B=t<4.4;let s=lot('#CFE3F2')+(B?reveal(t,0.2,{...FI,rust:1}):reveal(t,4.6,{...PR,dirt:0.6}));
 if(!B&&t>5.1)s+=taxiSign(530,1300-0.85*370,1.2);
 let f=W_(t+ln(3))+txt(540,330,B?'№1':'№2',{size:110,weight:900,fill:'#E8C14E',stroke:'#000',sw:12});
 if(B){if(t>1.0)f+=stamp(t,1.0,'БЕЗ МОТОРА 🤡','#FF5A4E',560,80);if(t>2.4)f+=priceTag(540,760,'+300 € лом','#5AE07A',4)}
 else{if(t>5.8)f+=stamp(t,5.8,'600 000 КМ 😵','#FF5A4E',560,84);if(t>7.4)f+=stamp(t,7.4,'НО ЕДЕТ ✓','#5AE07A',1640,84)}
 return {svg:s,cam:{s:1.02,fx:540,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=lot('#CFE3F2'),f=W_(t+ln(4));
 if(t<3.4){s+=reveal(t,0.1,MI);if(t>1.2)s+=`<g opacity="${prog(t,1.2,1.5)}">${cat(560,1640,0.9,t)}</g>`;f+=txt(540,330,'№3',{size:110,weight:900,fill:'#E8C14E',stroke:'#000',sw:12});if(t>1.3)f+=stamp(t,1.3,'ЖИВОЙ КОТ 🐈','#E8C14E',560,90)}
 else if(t<5.6){s+=reveal(t,3.5,AU);f+=txt(540,330,'№4',{size:110,weight:900,fill:'#E8C14E',stroke:'#000',sw:12});if(t>4.3)f+=stamp(t,4.3,'АУДИ A4 · ВРОДЕ ЦЕЛАЯ ✓','#5AE07A',560,62)}
 else{s=lot('#2A3048')+rays(540,1300,t,prog(t,5.6,6.2))+tarp(540,1360,0.9,1);f+=txt(540,330,'№5',{size:110,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})+stamp(t,6.4,'САМАЯ ПЫЛЬНАЯ…','#F4F1E8',560,76)}
 return {svg:s,cam:{s:1.02,fx:540,fy:1150},fixed:f}}],
[ln(5),(t)=>{ let f=W_(t+ln(5));
 if(t<1.8)return {svg:lot('#2A3048')+rays(540,1500,t)+mikh({x:540,y:1100,s:1.2,look:[0,6],mouth:tk(t),brow:16,id:'m1',pupil:0.8}),cam:{s:lerp(1,1.08,t/1.8),fx:540,fy:1100},fixed:f+stamp(t,0.4,'🙏','#fff',520,140)};
 let s=lot('#2A3048')+rays(540,1250,t)+carHD({x:540,y:1350,s:0.85,...SL,dust:1-prog(t,3.2,4.2)*0.6})+lift(t,1.8,540,1350,0.87);
 f+=stamp(t,2.2,'MERCEDES SL · 1995 😱','#E8C14E',480,66);if(t>3.6)f+=stamp(t,3.6,'80 000 КМ!','#5AE07A',700,96);
 return {svg:s,cam:{s:1.02,fx:540,fy:1150},fixed:f}}],
[ln(6),(t)=>{ let s=mountains(),f=W_(t+ln(6));
 if(t<2.2){s+=carHD({x:540,y:1350,s:0.85,...PR,shine:0.5})+taxiSign(530,1350-0.85*370,1.2);f+=priceTag(540,520,'3 500 €','#5AE07A',-5)}
 else{s+=carHD({x:540,y:1350,s:0.85,...MI,shine:0.8});f+=priceTag(540,520,'4 200 €','#5AE07A',-5);if(t>3.6)f+=`<g opacity="${prog(t,3.6,3.9)}">${cat(800,1700,0.55,t)}</g>`+stamp(t,3.6,'БЕЗ КОТА 🐈','#E8C14E',760,80)}
 return {svg:s,cam:{s:1.02,fx:540,fy:1200},fixed:f}}],
[ln(7),(t)=>{ let s=garage()+person({x:540,y:1150,s:1.2,who:'hero',look:[0,-4],mouth:'open',brow:14,id:'h1',arm:'ear',pupil:0.8});
 return {svg:s,cam:{s:lerp(1.05,1.15,t/2.3),fx:540,fy:1100},fixed:W_(t+ln(7))+`<rect width="1080" height="1920" fill="#0A0A30" opacity="${0.2+0.15*Math.sin(t*12)}"/><g transform="translate(${Math.sin(t*40)*5},0)">${callCard(470,'ПОЛИЦИЯ 🚔','входящий…','#4FA3FF')}</g>`}}],
[ln(8),(t)=>{ let s=yard()+carHD({x:780,y:1560,s:0.48,...AU})+person({x:320,y:1060,s:1.05,who:'police',look:[14,4],turn:0.4,mouth:tk(t),brow:10,id:'c1'});
 if(t>3.8)s+=`<g transform="translate(780,1400)"><text font-size="130" text-anchor="middle">🔒</text></g>`;
 const fl=Math.floor(t*6)%2;let f=W_(t+ln(8))+`<rect width="1080" height="1920" fill="${fl?'#FF3030':'#3060FF'}" opacity=".12"/>`;
 f+=`<g transform="translate(780,1180)">${txt(0,0,'АУДИ №4',{size:56,weight:900,fill:'#F4F1E8',stroke:'#000',sw:9})}</g>`;if(t>1.2)f+=stamp(t,1.2,'АУДИ — В ЗАЛОГЕ 🏦','#FF5A4E',480,66);if(t>3.8)f+=stamp(t,3.8,'АУДИ ИЗЫМАЮТ 🚔','#E8C14E',700,80);
 return {svg:s,cam:{s:lerp(1,1.07,t/6.2),fx:500,fy:1150},fixed:f}}],
[ln(9),(t)=>{ let s=office()+person({x:540,y:1150,s:1.15,who:'hero',look:[0,8],mouth:'sad',brow:16,id:'h2'});
 return {svg:s,cam:{s:lerp(1,1.07,t/4.1),fx:540,fy:1150},fixed:W_(t+ln(9))+stamp(t,0.2,'АУДИ: −3 000 € 💸','#FF5A4E',480,80)+(t>1.8?stamp(t,1.8,'СУД… КОГДА-НИБУДЬ ⏳','#F4F1E8',700,58):'')}}],
[ln(10),(t)=>{ let s=mountains()+carHD({x:760,y:1580,s:0.5,...SL,shine:1})+rich({x:310,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-4,id:'r1'});
 let f=W_(t+ln(10));if(t<2.4)f+=stamp(t,0.2,'мойка + АКБ −250 €','#F4F1E8',480,50);else f+=priceTag(540,480,'13 500 €','#5AE07A',-5);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.3),fx:500,fy:1150},fixed:f}}],
[ln(11),(t)=>{ let s=garage()+person({x:540,y:1150,s:1.2,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+cat(560,1700,0.75,t);
 for(let i=0;i<24;i++){const k=(t*0.5+rnd(i))%1;s+=`<rect x="${rnd(i+3)*1080}" y="${-100+k*2000}" width="22" height="34" fill="${['#E8C14E','#5AE07A','#4FA3FF','#FF8FB8'][i%4]}" transform="rotate(${t*200+i*40} ${rnd(i+3)*1080} ${-100+k*2000})"/>`}
 const st=prog(t,0.2,0.5),st2=prog(t,2.6,2.9);
 return {svg:s,cam:{s:lerp(1,1.06,t/5.6),fx:540,fy:1200},fixed:W_(t+ln(11))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+6 250 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,760) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'…И КОТ 🐈',{size:90,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`}}],
[ln(12),(t)=>choice(t,'A',ln(12))],
[ln(13),(t)=>choice(t,'B',ln(13))],
[ln(14),(t)=>choice(t,'AB',ln(14))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:50,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','3 Приуса из такси','9 000 €',['деньги каждую неделю','16 015 € в запасе'],['таксисты бьют машины','помнишь Даню? 🦌'],'#4FA3FF'];
const CB=['Б','Гелендваген дизель','21 000 €',['держит цену','продаётся за неделю'],['рама — как у кабана','на ремонт 4 015 €'],'#FF8A3A'];
const PR={model:'prius',col:'#EDEDF0'},GW={model:'gclass',col:'#2E3A30'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){for(let i=0;i<3;i++){const k=prog(t,0.2+i*0.3,0.5+i*0.3),x=300+i*240,y=780+i*120;s+=`<g opacity="${k}">${carHD({x,y,s:0.4,...PR,dirt:0.4})}${taxiSign(x-10,y-0.4*370,0.6)}</g>`}
  if(t>5.6)s+=`<g transform="translate(860,600)"><text font-size="120" text-anchor="middle">🦌</text></g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/8),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=carHD({x:540,y:960,s:0.78,...GW,rust:t>3.4?1:0.2});if(t>3.4){const k=prog(t,3.4,3.7);s+=`<g opacity="${k}" transform="translate(540,560)"><rect x="-330" y="-70" width="660" height="110" rx="20" fill="#1A1E28" ${OL(7)}/>${txt(0,10,'РАМА 🧀 (опять)',{size:56,weight:900,fill:'#FF5A4E'})}</g>`}
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 for(let i=0;i<3;i++)s+=carHD({x:180+i*90,y:820+i*60,s:0.2,...PR});s+=carHD({x:795,y:900,s:0.4,...GW,rust:0.6});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 15',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 14',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
