// «ПЕРЕКУП С НУЛЯ» — серия 4: «Семейный универсал»
const START=2845;
const EV=[[ln(5)+1.6,-2400],[ln(7)+4.0,-180],[ln(9)+0.8,-60],[ln(11)+2.8,3400]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const AUDI={kind:'wagon',col:'#5A606C',wheel:'#D8DEE6'};
const stamp=(t,a,text,col='#FF5A4E',y=500)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:90,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...AUDI}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/6.9),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:lot('#CFE3F2')+car({x:760,y:1450,s:0.65,...AUDI})+person({x:380,y:1050,s:1.1,who:'seller2',look:[14,4],turn:0.4,mouth:tk(t),brow:4,id:'s1'}),cam:{s:lerp(1,1.1,t/4),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,560,'2 700 €','#FF5A4E',6)})],
[ln(3),(t)=>{ // тест-драйв, рывки
 const jerk=(Math.floor(t*1.6)%2===1&&(t*1.6%1)<0.25)?1:0;
 let s=road(t,900)+`<g transform="translate(${jerk*-40},${jerk*-10}) rotate(${jerk*-2} 540 1250)">${car({x:540,y:1250,s:0.9,...AUDI,spin:-t*10})}</g>`;
 return {svg:s,cam:{s:1.05,fx:540+jerk*20,fy:1150+jerk*15},fixed:W_(t+ln(3))+(t>1.5?stamp(t,1.5,'РЫВОК!','#FF5A4E',440):'')}}],
[ln(4),(t)=>({svg:lot('#CFE3F2')+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<3),brow:-8,id:'h1'})+person({x:800,y:1100,s:1.0,who:'seller2',look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'s2'}),cam:{s:lerp(1,1.08,t/3.6),fx:540,fy:1150},fixed:W_(t+ln(4))+(t>2.2?priceTag(540,520,'2 200 €?','#E8C14E',-4):'')})],
[ln(5),(t)=>{ const k=prog(t,0.6,1.4);let s=lot('#CFE3F2')+handshake(k).replace(/#6A5A44/g,'#4A5A3A');
 if(t<0.9)s+=person({x:540,y:600,s:0.75,who:'seller2',look:[0,10],mouth:tk(t),brow:-4,id:'s3'});
 const st=prog(t,1.5,1.8);s+=snow(t,40);
 return {svg:s,cam:{s:lerp(1,1.1,t/3.1),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'2 400 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ if(t<3.2)return {svg:garage()+person({x:540,y:1120,s:1.2,who:'welder',look:[0,6],mouth:'flat',brow:6,id:'m1'}),cam:{s:lerp(1,1.08,t/3.2),fx:540,fy:1080},fixed:W_(t+ln(6))+stamp(t,0.8,'от 1 200 €','#FF5A4E',420)};
 return {svg:garage()+overlay('#000',0.3)+laptopDiag(t,false),cam:{s:lerp(1.05,1.12,(t-3.2)/3.6),fx:540,fy:960},fixed:W_(t+ln(6))+(t>5.2?`<g transform="translate(540,420)">${txt(0,0,'ХА-ХА',{size:96,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`:'')}}],
[ln(7),(t)=>{ let s=garage()+person({x:400,y:1100,s:1.15,who:'welder',look:[10,4],turn:0.3,mouth:tk(t),brow:-4,id:'m2'})+oilBottle(840,1350,0.9);
 return {svg:s,cam:{s:lerp(1,1.08,t/5.3),fx:540,fy:1150},fixed:W_(t+ln(7))+(t>3.8?priceTag(540,500,'180 €','#5AE07A',-5):'')}}],
[ln(8),(t)=>{ if(t<2.4)return {svg:garage()+overlay('#000',0.3)+laptopDiag(t,true),cam:{s:1.05,fx:540,fy:960},fixed:W_(t+ln(8))+stamp(t,0.4,'1 200 → 180 €','#5AE07A',420)};
 return {svg:road(t,900)+car({x:540,y:1250,s:0.9,...AUDI,spin:-t*10,shine:0.4}),cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(8))+stamp(t,2.6,'МЯГКО ✓','#5AE07A',440)}}],
[ln(9),(t)=>{ if(t<2.6){let s=BG('#4A4A52')+`<rect x="150" y="600" width="780" height="900" rx="80" fill="${t>1.3?'#3A3E48':'#6A6458'}" ${OL()}/>`;const x=lerp(250,800,(t*1.2)%1);s+=`<g transform="translate(${x},900) rotate(-20)"><rect x="-40" y="-260" width="80" height="260" fill="#C62828" ${OL(7)}/><rect x="-110" y="0" width="220" height="70" rx="20" fill="#2A2A30" ${OL(7)}/></g>`;return {svg:s,cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(9))}}
 if(t<5){let s=forest()+car({x:540,y:1300,s:0.85,...AUDI,shine:1})+`<path d="M-560,-230 L-760,-420 L-700,-440 L-520,-250Z" transform="translate(540,1300) scale(.85)" fill="#5A606C" ${OL(7)}/>`;return {svg:s,cam:{s:lerp(1.1,1,(t-2.6)/2.4),fx:540,fy:1150},fixed:W_(t+ln(9))+(t<2.75?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')}}
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7AA05A"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...AUDI,shine:1})}</g></g>${txt(-150,130,'Audi A4 Avant 1.9 TDI',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'3 400 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'ТО коробки — чек',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-5)/3.3),fx:540,fy:900},fixed:W_(t+ln(9)),subY:1640}}],
[ln(10),(t)=>{ let s=forest()+car({x:860,y:1330,s:0.45,...AUDI,shine:1})+person({x:330,y:1050,s:1.05,who:'buyer',look:[16,4],turn:0.4,mouth:tk(t,t<2.6),brow:8,id:'mb'});
 s+=kid({x:640,y:1480,s:0.9,tee:'#E8C14E',id:'k1'})+kid({x:800,y:1540,s:0.8,tee:'#FF8A3A',id:'k2'})+kid({x:940,y:1600,s:0.75,tee:'#4FA3FF',id:'k3'});
 return {svg:s,cam:{s:lerp(1,1.08,t/3.3),fx:480,fy:1150},fixed:W_(t+ln(10))}}],
[ln(11),(t)=>{ if(t<2.2){let s=garage()+overlay('#000',0.3)+report(540,1000,1.1).replace('ИСТОРИЯ АВТО','ЧЕК СЕРВИСА').replace('Владельцев','Масло CVT').replace('>2<','>заменено ✓<').replace('1 · лёгкое','нет ✓');return {svg:s,cam:{s:1.05,fx:540,fy:980},fixed:W_(t+ln(11)),subY:1640}}
 const k=prog(t,2.3,3.0);let s=forest()+handshake(k).replace(/#6A5A44/g,'#3E6B8E');
 return {svg:s,cam:{s:lerp(1,1.08,(t-2.2)/2.6),fx:540,fy:1050},fixed:W_(t+ln(11))+`<g opacity="${prog(t,2.8,3.1)}">${priceTag(540,560,'3 400 €','#5AE07A',-6)}</g>`}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.1,22,1);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.4),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+760 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','VW Транспортер · бус','3 400 €',['мастера разбирают за день','продаётся дорого'],['пробег 450 000 км','ржавое днище'],'#4FA3FF'];
const CB=['Б','Хонда Сивик','2 900 €',['молодёжь обожает','+700 € на ремонт'],['колхозный тюнинг','возвращать в сток'],'#FF8A3A'];
const CARA={kind:'van',col:'#E9ECF1',wheel:'#9AA3B5'},CARB={kind:'focus',col:'#2E2E33',wheel:'#E8C14E',spoiler:true,stickers:true};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:860,s:0.8,...CARA,rust:t>6?1:0});if(t>5)s+=txt(540,560,'450 000 км',{size:64,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:540,y:840,s:0.85,...CARB,smoke:t>6});if(t>6)s+=txt(540,600,'ВРУМ-ВРУМ',{size:56,weight:900,fill:'#FF3BAA',stroke:'#000',sw:8});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:840,s:0.4,...CARA})+car({x:790,y:830,s:0.42,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 5',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 4',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
