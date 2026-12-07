// «ПЕРЕКУП С НУЛЯ» — серия 2: «Гнилой Гольф»
const START=1500;
const EV=[[ln(4)+1.6,-1250],[ln(6)+1.0,-150],[ln(7)+0.6,-40],[ln(7)+2.4,-10],[ln(11)+0.4,2000]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const hero=(o)=>person({who:'hero',...o});
const GOLF={kind:'golf',col:'#C9CCD2'};
const stamp=(t,a,text,col='#FF5A4E',y=500)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:90,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
seq([
[0,(t)=>{ // голосование → Гольф
 let s=lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...GOLF,rust:1});
 const k=prog(t,0.1,0.6);
 return {svg:s,cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null};
}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+car({x:760,y:1450,s:0.65,...GOLF,rust:1,smoke:false})+person({x:380,y:1050,s:1.1,who:'seller2',look:[14,4],turn:0.4,mouth:tk(t),brow:4,id:'s1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/3.8),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,560,'1 400 €','#FF5A4E',6)}}],
[ln(3),(t)=>{ let s;
 if(t<1.8){s=lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...GOLF,rust:0.3});for(let i=0;i<3;i++){const k=(t*1.5+i/3)%1;s+=`<path d="M${0-k*60},${1250+i*10} q-40,-30 -80,0" stroke="#9AA3B5" stroke-width="8" fill="none" opacity="${1-k}"/>`}return {svg:s,cam:{s:1.05,fx:540+Math.sin(t*40)*3,fy:1150},fixed:W_(t+ln(3))+stamp(t,0.3,'МОТОР ✓','#5AE07A')}}
 s=rustClose(t,prog(t,1.8,3.2));
 return {svg:s,cam:{s:lerp(1.1,1.2,(t-1.8)/3.6),fx:540,fy:1150},fixed:W_(t+ln(3))+stamp(t,2.0,'ПОРОГИ ✗')+(t>3.4?stamp(t,3.4,'АРКИ ✗','#FF5A4E',620):'')};
}],
[ln(4),(t)=>{ const k=prog(t,0.6,1.4);let s=lot('#CFE3F2')+handshake(k).replace(/#6A5A44/g,'#4A5A3A');
 if(t<0.9)s+=person({x:540,y:600,s:0.75,who:'seller2',look:[0,10],mouth:tk(t),brow:-4,id:'s2'});
 const st=prog(t,1.5,1.8);
 return {svg:s,cam:{s:lerp(1,1.1,t/2.8),fx:540,fy:1050},fixed:W_(t+ln(4))+`<g opacity="${st}">${priceTag(540,520,'1 250 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`};
}],
[ln(5),(t)=>{ // дыра в полу
 const k=prog(t,0.4,1.6);
 return {svg:floorHole(t,k),cam:{s:lerp(1.0,1.25,prog(t,1.6,3.2)),fx:540,fy:lerp(1000,1050,k)},fixed:W_(t+ln(5))+stamp(t,1.7,'ДЫРА В ПОЛУ','#FF5A4E',360),flash:t>1.6&&t<1.75?['#fff',0.6]:null};
}],
[ln(6),(t)=>{ // сварка
 let s=welding(t);
 const day=t<2.6?1:2;
 return {svg:s,cam:{s:lerp(1.05,1.15,t/5.5),fx:520,fy:1200},fixed:W_(t+ln(6))+`<g transform="translate(900,330)"><rect x="-120" y="-120" width="240" height="250" fill="#F4F1E8" ${OL(7)}/><rect x="-120" y="-120" width="240" height="60" fill="#C62828" ${OL(7)}/>${txt(0,-78,'ДЕНЬ',{size:34,weight:900})}${txt(0,90,String(day),{size:130,weight:900,fill:'#16131b'})}</g>`};
}],
[ln(7),(t)=>{ // грунт, краска, дворники
 let s;
 if(t<2.6){s=garage()+`<g transform="translate(-300,0)">${car({x:540,y:1250,s:1.8,...GOLF,rust:lerp(1,0,prog(t,0.4,2.4))})}</g>`+sprayCan(820,1050,true,t)}
 else{s=garage()+car({x:540,y:1300,s:0.85,...GOLF});const w=Math.sin(t*6)*30;s+=`<g transform="translate(480,1155) rotate(${w})"><path d="M0,0 L200,-60" stroke="${K}" stroke-width="14" stroke-linecap="round"/></g>`}
 return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(7))};
}],
[ln(8),(t)=>{ // мойка → фото → объявление
 if(t<1.5){let s=garage()+car({x:540,y:1300,s:0.85,...GOLF,shine:prog(t,0,1.4)});for(let i=0;i<20;i++){const k=(t*1.2+rnd(i))%1;s+=`<circle cx="${100+rnd(i+3)*880}" cy="${700+k*700}" r="${10+rnd(i)*14}" fill="#E8F4FF" ${OL(3)} opacity="${1-k}"/>`}
  return {svg:s,cam:{s:1.05,fx:540,fy:1250},fixed:W_(t+ln(8))}}
 if(t<2.6){let s=sunset()+car({x:540,y:1300,s:0.85,...GOLF,shine:1,lights:true});return {svg:s,cam:{s:lerp(1.1,1,(t-1.5)/1.1),fx:540,fy:1150},fixed:W_(t+ln(8))+(t<1.65?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')}}
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#F2A05A"/><circle cx="0" cy="-70" r="50" fill="#FFD36B"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...GOLF,shine:1})}</g></g>${txt(-150,130,'VW Golf IV 1.9 TDI',{size:32,weight:800,anchor:'start'})}${txt(-150,210,'2 200 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'мотор как часы',{size:26,fill:'#9AA3B5',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-2.6)/1.7),fx:540,fy:900},fixed:W_(t+ln(8)),subY:1640};
}],
[ln(9),(t)=>{ let s=lot()+car({x:760,y:1450,s:0.6,...GOLF,shine:1})+person({x:400,y:1050,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<3.3),brow:12,id:'b1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/3.7),fx:480,fy:1100},fixed:W_(t+ln(9))+stamp(t,0.6,'380 000 км','#FF5A4E',480)}}],
[ln(10),(t)=>{ // заводишь: ровно, без дыма
 if(t<2.4){let s=lot()+car({x:540,y:1250,s:0.9,...GOLF,shine:1});const k=(t*2)%1;s+=`<circle cx="${0-k*80}" cy="${1290}" r="${10+k*30}" fill="#E8EEF8" opacity="${(1-k)*0.3}"/>`;
  return {svg:s,cam:{s:1.05,fx:540+Math.sin(t*50)*2,fy:1150},fixed:W_(t+ln(10))+stamp(t,0.6,'БЕЗ ДЫМА ✓','#5AE07A')}}
 let s=lot()+person({x:540,y:1100,s:1.4,who:'buyer2',look:[-20,0],open:0.4,mouth:'flat',brow:-4,arm:t>3.6?'phone':null,id:'b2'});
 if(t>3.6)s+=bills(560,1600,0.7,6,prog(t,3.6,4.3));
 return {svg:s,cam:{s:lerp(1,1.1,(t-2.4)/2),fx:540,fy:1100},fixed:W_(t+ln(10))};
}],
[ln(11),(t)=>{ const k=prog(t,0.1,0.8);let s=lot()+handshake(k).replace(/#6A5A44/g,'#8C2A2A');
 const st=prog(t,1.4,1.7);
 return {svg:s,cam:{s:lerp(1,1.1,t/5.5),fx:540,fy:1050},fixed:W_(t+ln(11))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+550 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','BMW 318 · бензин','1 900 €',['задний привод','любят и берут дорого'],['течёт масло','запчасти — как на космолёт'],'#4FA3FF'];
const CB=['Б','Тойота Королла','1 700 €',['не ломается вообще','+350 € остаётся на ремонт'],['битая: дверь и крыло','продаётся долго'],'#FF8A3A'];
const CARA={kind:'sedan',col:'#2A3E66',wheel:'#D8DEE6'},CARB={kind:'focus',col:'#E9ECF1'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:820,s:0.85,...CARA,shine:0.7});const k=(t*0.8)%1;s+=`<ellipse cx="${-150+k*0}" cy="${890+k*20}" rx="${30+k*60}" ry="${10+k*12}" fill="#1A1410" opacity="${t>6?0.85:0}"/>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:540,y:820,s:0.85,...CARB});s+=`<rect x="-120" y="-95" width="380" height="125" rx="10" transform="translate(540,820) scale(.85)" fill="#FFFFFF" stroke="#FF5A4E" stroke-width="8" stroke-dasharray="20 12" opacity="${t>6.5?0.95:0}"/>`;
  if(t>6.5)s+=txt(600,700,'крашено',{size:44,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:820,s:0.42,...CARA,shine:0.7})+car({x:790,y:820,s:0.42,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 3',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 2',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
