// «ПЕРЕКУП С НУЛЯ» — серия 3: «Битая Королла»
const START=2050;
const EV=[[ln(4)+1.6,-1600],[ln(5)+5.4,-120],[ln(6)+0.6,-30],[ln(11)+0.4,2300]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const COR={kind:'focus',col:'#E9ECF1'};
const stamp=(t,a,text,col='#FF5A4E',y=500)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:90,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const patch=(op)=>`<rect x="-120" y="-95" width="380" height="125" rx="10" transform="translate(540,1250) scale(.9)" fill="none" stroke="#FF5A4E" stroke-width="8" stroke-dasharray="20 12" opacity="${op}"/>`;
const dayCard=(n)=>`<g transform="translate(900,330)"><rect x="-120" y="-120" width="240" height="250" fill="#F4F1E8" ${OL(7)}/><rect x="-120" y="-120" width="240" height="60" fill="#C62828" ${OL(7)}/>${txt(0,-78,'ДЕНЬ',{size:34,weight:900})}${txt(0,90,String(n),{size:130,weight:900,fill:'#16131b'})}</g>`;
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...COR})+patch(prog(t,2.5,3)),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+car({x:760,y:1450,s:0.65,...COR})+seller({x:380,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:4,id:'s1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/3.9),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,560,'1 700 €','#FF5A4E',6)}}],
[ln(3),(t)=>{ // толщиномер
 const onFender=t>3.4;const v=t<1.2?0:onFender?Math.round(lerp(300,400,prog(t,3.4,4.2))):Math.round(lerp(0,300,prog(t,1.2,2.0)));
 let s=`<g transform="translate(${onFender?-260:120},0)">${car({x:540,y:1250,s:2.0,...COR})}</g>`;s=lot('#CFE3F2')+s;
 s+=gauge(lerp(540,onFender?700:420,prog(t,0,0.6)),900,v,v>=250?'#FF6A5A':'#7FE0A0');
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(3))+(t>5.2?stamp(t,5.2,'ЭТО УДАР','#FF5A4E',420):'')};
}],
[ln(4),(t)=>{ const k=prog(t,0.6,1.4);let s=lot('#CFE3F2')+handshake(k);
 if(t<0.9)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s2'});
 const st=prog(t,1.5,1.8);
 return {svg:s,cam:{s:lerp(1,1.1,t/3),fx:540,fy:1050},fixed:W_(t+ln(4))+`<g opacity="${st}">${priceTag(540,520,'1 600 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(5),(t)=>{ // щель → кузовщик
 if(t<2.6)return {svg:doorGap(t,1),cam:{s:lerp(1,1.15,t/2.6),fx:540,fy:960},fixed:W_(t+ln(5))+stamp(t,0.6,'ЩЕЛЬ','#FF5A4E',300)};
 const k=prog(t,2.8,4.6);let s=garage()+car({x:620,y:1300,s:0.8,...COR,shine:prog(t,4.6,6)})+person({x:220,y:1080,s:0.85,who:'welder',look:[20,8],turn:0.5,mouth:'flat',id:'w1'});
 s+=`<g transform="translate(${560+Math.sin(t*10)*80},${1240+Math.cos(t*10)*20})"><ellipse rx="80" ry="55" fill="#E8C14E" ${OL(6)}/></g>`;
 return {svg:s,cam:{s:1.05,fx:560,fy:1200},fixed:W_(t+ln(5))}}],
[ln(6),(t)=>({svg:garage()+overlay('#000',0.3)+report(540,980,1.2,prog(t,0,0.4)),cam:{s:lerp(1.05,1.12,t/4.6),fx:540,fy:960},fixed:W_(t+ln(6)),subY:1640})],
[ln(7),(t)=>{ // объявление, тишина
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#F2A05A"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...COR,shine:1})}</g></g>${txt(-150,130,'Toyota Corolla 2004',{size:32,weight:800,anchor:'start'})}${txt(-150,210,'2 500 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'звонков: '+(t<2.4?0:t<3.6?1:2),{size:30,fill:'#9AA3B5',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,t/4.6),fx:540,fy:900},fixed:W_(t+ln(7))+dayCard(1+Math.floor(prog(t,0.5,4)*6)),subY:1640}}],
[ln(8),(t)=>({svg:lot()+person({x:540,y:1080,s:1.35,who:'buyer',arm:'ear',look:[0,6],mouth:tk(t),brow:10,id:'b1'}),cam:{s:lerp(1,1.1,t/2.9),fx:540,fy:1050},fixed:W_(t+ln(8))+stamp(t,0.8,'1 800 €?','#FF5A4E',440)})],
[ln(9),(t)=>{ // снижаешь, честное объявление
 const price=t<1.8?'2 500 €':'2 300 €';
 const scr=`<g transform="translate(0,-170) scale(.42)">${report(0,0,1)}</g>${txt(-150,130,'Toyota Corolla 2004',{size:32,weight:800,anchor:'start'})}<g>${txt(-150,210,price,{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${t>1.2&&t<1.8?`<path d="M-155,190 L150,190" stroke="#FF5A4E" stroke-width="10"/>`:''}</g>${txt(-150,270,'отчёт + фото ремонта',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,t/5.9),fx:540,fy:900},fixed:W_(t+ln(9))+stamp(t,3.8,'ЧЕСТНО ✓','#5AE07A',1780),subY:1640}}],
[ln(10),(t)=>{ let s=lot()+car({x:820,y:1500,s:0.55,...COR,shine:1})+person({x:300,y:1120,s:0.9,who:'student',look:[16,4],turn:0.4,mouth:'smile',id:'st'})+person({x:640,y:1080,s:0.95,who:'dad',look:[-6,14],mouth:'flat',id:'dd'});
 s+=`<g transform="translate(640,${1400}) rotate(-6)">${report(0,0,0.35)}</g>`;
 const nod=t>2.8?Math.sin(t*10)*8:0;
 return {svg:s,cam:{s:lerp(1,1.08,t/4.7),fx:540,fy:1150+nod},fixed:W_(t+ln(10))}}],
[ln(11),(t)=>{ const k=prog(t,0.1,0.8);let s=lot()+handshake(k).replace(/#6A5A44/g,'#3A3E48');
 const st=prog(t,1.4,1.7);
 return {svg:s,cam:{s:lerp(1,1.1,t/5.3),fx:540,fy:1050},fixed:W_(t+ln(11))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+550 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Мерседес C-класс','2 400 €',['кожа, престиж','продаётся дорого'],['горит ошибка ESP','электрика — лотерея'],'#4FA3FF'];
const CB=['Б','2 × Пежо 206','2 × 1 200 €',['двойная прибыль','копеечные запчасти'],['работы вдвое больше','один не заводится'],'#FF8A3A'];
const CARA={kind:'sedan',col:'#B8BEC8',wheel:'#E9ECF1'},CARB1={kind:'hatch',col:'#E8C14E'},CARB2={kind:'hatch',col:'#4F7FC8'};
const espIcon=(x,y,on)=>`<g transform="translate(${x},${y})"><circle r="60" fill="${on?'#FF9A1A':'#3A3E48'}" ${OL(6)}/>${txt(0,16,'ESP',{size:40,weight:900,fill:'#16131b'})}</g>`;
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:820,s:0.85,...CARA,shine:0.7});if(t>6)s+=espIcon(860,560,Math.floor(t*3)%2===0);
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:270,y:840,s:0.4,...CARB1,shine:0.5})+car({x:810,y:840,s:0.4,...CARB2});
  if(t>7)s+=txt(810,660,'не заводится',{size:44,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8})+`<g transform="translate(810,560)"><rect x="-50" y="-30" width="100" height="60" fill="#3A3E48" ${OL(6)}/><rect x="-38" y="-46" width="18" height="16" fill="#3A3E48" ${OL(4)}/><rect x="20" y="-46" width="18" height="16" fill="#3A3E48" ${OL(4)}/>${txt(0,14,'0%',{size:30,weight:900,fill:'#FF5A4E'})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:820,s:0.42,...CARA,shine:0.7})+car({x:720,y:840,s:0.27,...CARB1})+car({x:900,y:840,s:0.27,...CARB2});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 4',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 3',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
