// «ПЕРЕКУП С НУЛЯ» — серия 3: «БМВ с характером»
const START=2050;
const EV=[[ln(4)+1.6,-1750],[ln(5)+1.4,-110],[ln(8)+1.2,-45],[ln(11)+2.6,2700]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const BMW={kind:'sedan',col:'#2A3E66',wheel:'#D8DEE6'};
const stamp=(t,a,text,col='#FF5A4E',y=500)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:90,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const dayCard=(n,lbl='ВЕЧЕР')=>`<g transform="translate(900,330)"><rect x="-120" y="-120" width="240" height="250" fill="#F4F1E8" ${OL(7)}/><rect x="-120" y="-120" width="240" height="60" fill="#C62828" ${OL(7)}/>${txt(0,-78,lbl,{size:34,weight:900})}${txt(0,90,String(n),{size:130,weight:900,fill:'#16131b'})}</g>`;
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...BMW,shine:0.5}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5.9),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+car({x:760,y:1450,s:0.65,...BMW})+seller({x:380,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/4),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,560,'1 900 €','#FF5A4E',6)}}],
[ln(3),(t)=>{ // лужа масла
 if(t<3.0){let s=lot('#CFE3F2')+oilPuddle(540,1390,1.6,t)+car({x:540,y:1250,s:0.9,...BMW});return {svg:s,cam:{s:lerp(1.0,1.5,prog(t,0.3,2.0)),fx:540,fy:lerp(1150,1380,prog(t,0.3,2.0))},fixed:W_(t+ln(3))+stamp(t,1.2,'ЛУЖА МАСЛА','#FF5A4E',420)}}
 return {svg:engineTop(t,{oil:true}),cam:{s:lerp(1.05,1.15,(t-3)/3.5),fx:540,fy:950},fixed:W_(t+ln(3))+stamp(t,3.3,'ТЕЧЁТ ПРОКЛАДКА','#FF5A4E',360)}}],
[ln(4),(t)=>{ const k=prog(t,0.6,1.4);let s=lot('#CFE3F2')+handshake(k);
 if(t<0.9)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s2'});
 const st=prog(t,1.5,1.8);
 return {svg:s,cam:{s:lerp(1,1.1,t/3.4),fx:540,fy:1050},fixed:W_(t+ln(4))+`<g opacity="${st}">${priceTag(540,520,'1 750 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(5),(t)=>{ // прокладка по видео
 if(t<2.4){const scr=`<rect x="-176" y="-340" width="352" height="300" fill="#16131b"/><path d="M-30,-230 L40,-190 L-30,-150Z" fill="#FF3B30"/>${txt(0,-10,'Замена прокладки',{size:30,weight:800})}${txt(0,30,'клапанной крышки',{size:30,weight:800})}${txt(0,80,'BMW E46 · 12:41',{size:26,fill:'#9AA3B5'})}`;
  return {svg:garage()+phoneBig(540,950,1.4,scr,-4)+`<g transform="translate(820,1450) rotate(-8)"><rect x="-180" y="-60" width="360" height="120" rx="60" fill="none" stroke="#16131b" stroke-width="30"/><rect x="-180" y="-60" width="360" height="120" rx="60" fill="none" stroke="#2E9A4A" stroke-width="18"/></g>`,cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(5)),subY:1700}}
 return {svg:engineTop(t,{oil:false,newGasket:prog(t,3.4,4.4)>0.5}),cam:{s:lerp(1.1,1.0,(t-2.4)/3),fx:540,fy:950},fixed:W_(t+ln(5))+(t>4.4?stamp(t,4.4,'ГОТОВО ✓','#5AE07A',360):'')}}],
[ln(6),(t)=>({svg:BG('#22262E')+errIcon(540,980,1.7,Math.floor(t*4)%2===0,'VANOS'),cam:{s:lerp(1.0,1.15,t/3.4),fx:540+SH(t,1.8,0.5,12),fy:980},fixed:W_(t+ln(6)),flash:t>1.8&&t<1.95?['#FF9A1A',0.4]:null})],
[ln(7),(t)=>{ let s=garage()+person({x:300,y:1100,s:1.0,who:'welder',look:[16,4],turn:0.4,mouth:tk(t,t<1.6),id:'m1'})+person({x:800,y:1120,s:1.0,who:'hero',look:[-16,2],turn:-0.4,mouth:'tense',brow:10,id:'h1'});
 return {svg:s,cam:{s:lerp(1,1.08,t/3.3),fx:540,fy:1150},fixed:W_(t+ln(7))+stamp(t,0.4,'400 €','#FF5A4E',420)}}],
[ln(8),(t)=>{ // ремкомплект, три вечера
 if(t<2.2)return {svg:garage()+overlay('#000',0.3)+kit(540,1000,1.5),cam:{s:lerp(1.05,1.12,t/2.2),fx:540,fy:1000},fixed:W_(t+ln(8))};
 if(t<4.6){let s=engineTop(t,{newGasket:true})+limb(-200,1700,200,1300,430,920,'#2E3138',120)+`<ellipse cx="450" cy="900" rx="70" ry="56" fill="${SK}" ${OL()}/><g transform="translate(${470+Math.sin(t*8)*20},860) rotate(-40)"><rect x="-14" y="-140" width="28" height="160" fill="#9AA3B5" ${OL(5)}/></g>`;
  return {svg:s,cam:{s:1.1,fx:540,fy:950},fixed:W_(t+ln(8))+dayCard(1+Math.floor(prog(t,2.2,4.4)*2.99))}}
 return {svg:BG('#22262E')+errIcon(540,980,1.7,false,'VANOS'),cam:{s:1.05,fx:540,fy:980},fixed:W_(t+ln(8))+stamp(t,4.8,'ОШИБКА ПОГАСЛА ✓','#5AE07A',420)}}],
[ln(9),(t)=>{ if(t<1.5){let s=garage()+car({x:540,y:1300,s:0.85,...BMW,shine:prog(t,0,1.4)});for(let i=0;i<20;i++){const k=(t*1.2+rnd(i))%1;s+=`<circle cx="${100+rnd(i+3)*880}" cy="${700+k*700}" r="${10+rnd(i)*14}" fill="#E8F4FF" ${OL(3)} opacity="${1-k}"/>`}return {svg:s,cam:{s:1.05,fx:540,fy:1250},fixed:W_(t+ln(9))}}
 if(t<2.6)return {svg:sunset()+car({x:540,y:1300,s:0.85,...BMW,shine:1,lights:true}),cam:{s:lerp(1.1,1,(t-1.5)/1.1),fx:540,fy:1150},fixed:W_(t+ln(9))+(t<1.65?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#F2A05A"/><circle cx="0" cy="-70" r="50" fill="#FFD36B"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...BMW,shine:1})}</g></g>${txt(-150,130,'BMW 318i E46',{size:34,weight:800,anchor:'start'})}${txt(-150,210,'2 900 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'без вложений',{size:26,fill:'#9AA3B5',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-2.6)/2),fx:540,fy:900},fixed:W_(t+ln(9)),subY:1640}}],
[ln(10),(t)=>{ let s=lot()+car({x:780,y:1450,s:0.6,...BMW,shine:1})+person({x:400,y:1050,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<2.4),brow:-6,arm:'phone',id:'b1'})+bills(390,1530,0.6,5,1);
 return {svg:s,cam:{s:lerp(1,1.1,t/2.8),fx:480,fy:1100},fixed:W_(t+ln(10))+stamp(t,0.5,'2 500 €?','#FF5A4E',440)}}],
[ln(11),(t)=>{ if(t<1.8)return {svg:garage()+person({x:540,y:1150,s:1.35,who:'hero',look:[0,4],mouth:'smirk',brow:-10,id:'h2'}),cam:{s:lerp(1,1.1,t/1.8),fx:540,fy:1080},fixed:W_(t+ln(11))+stamp(t,0.4,'НЕТ','#FF5A4E',420)};
 const k=prog(t,1.9,2.6);let s=lot()+handshake(k).replace(/#6A5A44/g,'#3E6B8E');
 return {svg:s,cam:{s:lerp(1,1.08,(t-1.8)/3),fx:540,fy:1050},fixed:W_(t+ln(11))+dayCard(2,'ДЕНЬ')+`<g opacity="${prog(t,2.4,2.7)}">${priceTag(540,560,'2 700 €','#5AE07A',-6)}</g>`}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.1,18,1);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.9),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+795 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Ауди A4 универсал','2 700 €',['дизель, семьи берут влёт','дорогая продажа'],['пинается вариатор','на ремонт — всего 145 €'],'#4FA3FF'];
const CB=['Б','Мазда 3','2 200 €',['надёжная','+645 € на ремонт'],['ржавые арки','дороже 3 000 € не продать'],'#FF8A3A'];
const CARA={kind:'wagon',col:'#5A606C',wheel:'#D8DEE6'},CARB={kind:'focus',col:'#B8323C'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:820,s:0.85,...CARA,shine:0.6});if(t>6)s+=txt(540,600,'вариатор?!',{size:56,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540+(t>6&&t<9?Math.sin(t*25)*8:0),fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:540,y:820,s:0.85,...CARB,rust:t>5?1:0});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:820,s:0.42,...CARA,shine:0.7})+car({x:790,y:820,s:0.42,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 4',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 3',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
