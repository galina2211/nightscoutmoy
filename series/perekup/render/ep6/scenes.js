// «ПЕРЕКУП С НУЛЯ» — серия 6: «Мерседес на брюхе»
const START=4425;
const EV=[[ln(5)+1.5,-3200],[ln(8)+1.8,-280],[ln(8)+3.4,-30],[ln(9)+3.4,-40],[ln(12)+5.6,4800]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const MB={kind:'sedan',col:'#C9CED6',wheel:'#9AA3B5'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const morning=()=>{let s=yard();return s+overlay('#FFB070',0.18)};
const clockTag=(t,label)=>`<g transform="translate(860,330)"><rect x="-150" y="-60" width="300" height="100" rx="20" fill="#16131b" opacity=".8"/>${txt(0,10,label,{size:54,weight:900,fill:'#E8C14E',family:'JetBrains Mono'})}</g>`;
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...MB,shine:0.5}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5.7),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:yard()+car({x:780,y:1450,s:0.6,...MB,low:20})+seller({x:360,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'}),cam:{s:lerp(1,1.1,t/4.4),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,520,'3 900 €','#FF5A4E',6)+(t>2.2?stamp(t,2.2,'«немножко присел»','#E8C14E',700,56):'')})],
[ln(3),(t)=>{ if(t<2.8){const low=lerp(0,110,prog(t,0.2,1.2));return {svg:morning()+car({x:540,y:1250,s:0.95,...MB,low}),cam:{s:1.08,fx:540,fy:1200},fixed:W_(t+ln(3))+clockTag(t,'07:00')+(t>1.2?stamp(t,1.2,'НА БРЮХЕ','#FF5A4E',480):'')}}
 let s=BG('#2A2E36')+strut(330,1000,1.1,t,false)+compressor(760,1150,1.2,t,true);
 for(let i=0;i<3;i++){const k=(t*1.2+i/3)%1;s+=`<path d="M${880+k*120},${1050-k*90} q20,-20 40,0" stroke="#9AF6FF" stroke-width="7" fill="none" opacity="${1-k}"/>`}
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(3))+stamp(t,3.0,'ТРАВИТ ВОЗДУХ','#FF5A4E',440,72)}}],
[ln(4),(t)=>({svg:yard()+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<3),brow:-8,id:'h1'})+seller({x:800,y:1100,s:1.0,look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'s2'}),cam:{s:lerp(1,1.08,t/3.8),fx:540,fy:1150},fixed:W_(t+ln(4))+(t<2.2?stamp(t,0.5,'ПНЕВМА ≥ 1 000 €','#FF5A4E',480,66):priceTag(540,520,'3 000 €?','#E8C14E',-4))})],
[ln(5),(t)=>{ const k=prog(t,0.6,1.4);let s=yard()+handshake(k);
 if(t<0.9)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s3'});
 const st=prog(t,1.4,1.7);
 return {svg:s,cam:{s:lerp(1,1.1,t/2.9),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'3 200 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ let s=garage()+person({x:540,y:1120,s:1.2,who:'welder',look:[0,6],mouth:t<4?tk(t):'flat',brow:6,id:'m1'});
 return {svg:s,cam:{s:lerp(1,1.08,t/6.8),fx:540,fy:1080},fixed:W_(t+ln(6))+`<g transform="translate(540,420)" opacity="${prog(t,0.6,0.9)}"><rect x="-330" y="-110" width="660" height="230" rx="24" fill="#F4F1E8" ${OL(8)}/>${txt(0,-40,'2 стойки + компрессор',{size:40,weight:800})}${txt(0,60,'1 800 €',{size:90,weight:900,fill:'#FF5A4E'})}</g>`+(t>4.2?`<g transform="translate(540,1420)">${txt(0,0,'у тебя: 1 225 €',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`:''),subY:1640}}],
[ln(7),(t)=>{ const bub=t>2.6;let s=BG('#3A3E48')+strut(300,1000,0.9,t,false)+strut(780,1000,0.9,t,bub);
 s+=txt(300,560,'ПЛ',{size:50,weight:900,fill:'#9AA3B5'})+txt(780,560,'ЛЕВ',{size:50,weight:900,fill:bub?'#FF5A4E':'#9AA3B5'});
 const k=(t*0.8)%1;s+=`<g transform="translate(${t<2.6?lerp(200,700,prog(t,0.2,2.4)):780},${700+Math.sin(t*6)*10}) rotate(-30)"><rect x="-40" y="-120" width="80" height="200" rx="16" fill="#4FA3FF" ${OL(6)}/><rect x="-20" y="-160" width="40" height="40" fill="#E9F6FF" ${OL(5)}/></g>`;
 if(bub)s+=`<circle cx="780" cy="1000" r="240" fill="none" stroke="#FF5A4E" stroke-width="12" stroke-dasharray="30 18"/>`;
 return {svg:s,cam:{s:lerp(1,1.1,t/6.6),fx:bub?700:540,fy:1000},fixed:W_(t+ln(7))+(t>4.4?stamp(t,4.4,'ВОТ ОНА!','#E8C14E',420):'')}}],
[ln(8),(t)=>{ if(t<3.0)return {svg:garage()+overlay('#000',0.25)+strut(540,1050,1.1,t,false)+`<g transform="translate(540,1050) scale(1.1)"><rect x="-140" y="-180" width="280" height="320" rx="95" fill="none" stroke="#5AE07A" stroke-width="12"/></g>`,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(8))+priceTag(540,460,'280 €','#FF5A4E',-5)};
 if(t<4.6)return {svg:garage()+overlay('#000',0.25)+`<g transform="translate(540,1050)"><rect x="-120" y="-80" width="240" height="160" rx="16" fill="#2E2E33" ${OL(8)}/><rect x="-80" y="-120" width="30" height="40" fill="#C9B070"/><rect x="50" y="-120" width="30" height="40" fill="#C9B070"/>${txt(0,20,'RELAY',{size:40,weight:900,fill:'#9AA3B5'})}</g>`,cam:{s:1.1,fx:540,fy:1050},fixed:W_(t+ln(8))+priceTag(540,460,'30 €','#FF5A4E',-5)};
 const d=1+Math.floor((t-4.6)/1);return {svg:garage()+car({x:540,y:1300,s:0.9,...MB,low:110*(1-prog(t,5.2,6.4))})+person({x:150,y:1150,s:0.85,who:'hero',look:[16,4],turn:0.5,mouth:'flat',id:'h2'}),cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(8))+stamp(t,4.7,d<2?'СУББОТА':'ВОСКРЕСЕНЬЕ','#E8C14E',460,72)}}],
[ln(9),(t)=>{ if(t<2.8){let s=morning()+car({x:540,y:1250,s:0.95,...MB})+`<path d="M-100,1140 L1180,1140" stroke="#5AE07A" stroke-width="8" stroke-dasharray="30 16"/>`;return {svg:s,cam:{s:1.08,fx:540,fy:1200},fixed:W_(t+ln(9))+clockTag(t,'07:00')+stamp(t,0.6,'РОВНО ✓','#5AE07A',480)}}
 return {svg:BG('#2A2E36')+`<g transform="translate(540,1000) scale(2.6)">${car({x:-470,y:0,...MB,fog:1-prog(t,3.2,4.6),shine:prog(t,4.2,5)})}</g>`,cam:{s:1.05,fx:540,fy:950},fixed:W_(t+ln(9))}}],
[ln(10),(t)=>{ if(t<2.6)return {svg:office()+car({x:540,y:1300,s:0.95,...MB,shine:1}),cam:{s:lerp(1.12,1,t/2.6),fx:540,fy:1150},fixed:W_(t+ln(10))+(t<0.15?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7A9AB8"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...MB,shine:1})}</g></g>${txt(-150,130,'Mercedes E-класс W211',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'5 000 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'пневма в порядке ✓',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-2.6)/3.4),fx:540,fy:900},fixed:W_(t+ln(10)),subY:1640}}],
[ln(11),(t)=>({svg:office()+car({x:830,y:1420,s:0.5,...MB,shine:1})+person({x:380,y:1050,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<2.6),brow:-6,id:'b1'})+bills(620,1500,0.7,8,0.6),cam:{s:lerp(1,1.08,t/3.2),fx:480,fy:1150},fixed:W_(t+ln(11))+(t>0.5?priceTag(540,520,'4 500 €?','#E8C14E',-4):'')})],
[ln(12),(t)=>{ if(t<4.6){const ph=Math.min(2,Math.floor(t/1.4));const lbl=['20:00','03:00','07:00'][ph];const bgf=[()=>yard()+overlay('#FF8A3A',0.15),()=>yard()+overlay('#0A1430',0.6),()=>morning()][ph];
  const scr=`<rect x="-170" y="-330" width="340" height="560" fill="#000"/><g transform="translate(0,0) scale(.3)">${bgf()}</g>`;
  let s=office()+overlay('#000',0.35)+`<g transform="translate(540,960) scale(1.5)"><rect x="-190" y="-350" width="380" height="680" rx="40" fill="#16131b" ${OL(8)}/><svg x="-170" y="-310" width="340" height="560" viewBox="0 400 1080 1500"><g>${bgf()}${car({x:540,y:1250,s:0.95,...MB})}<path d="M-100,1140 L1180,1140" stroke="#5AE07A" stroke-width="8" stroke-dasharray="30 16"/></g></svg>${txt(0,290,lbl,{size:44,weight:900,fill:'#E8C14E',family:'JetBrains Mono'})}</g>`;
  return {svg:s,cam:{s:1.02,fx:540,fy:960},fixed:W_(t+ln(12)),subY:1700}}
 const k=prog(t,5.0,5.7);let s=office()+handshake(k).replace(/#6A5A44/g,'#8C2A2A');
 return {svg:s,cam:{s:lerp(1,1.08,(t-4.6)/2.7),fx:540,fy:1050},fixed:W_(t+ln(12))+`<g opacity="${prog(t,5.5,5.8)}">${priceTag(540,560,'4 800 €','#5AE07A',-6)}</g>`}}],
[ln(13),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.15,28,1.1);
 const st=prog(t,0.2,0.5),st2=prog(t,1.6,1.9);
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:1200},fixed:W_(t+ln(13))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-330" y="-90" width="660" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+1 250 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,760) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'РЕКОРД 🏆',{size:80,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`}}],
[ln(14),(t)=>choice(t,'A',ln(14))],
[ln(15),(t)=>choice(t,'B',ln(15))],
[ln(16),(t)=>choice(t,'AB',ln(16))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:50,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','БМВ X5','5 200 €',['джипы улетают за день','большая прибыль'],['ошибка коробки','на ремонт всего 475 €'],'#4FA3FF'];
const CB=['Б','2 × Пежо 206','2 × 2 400 €',['две машины — две прибыли','875 € на ремонт'],['обе после такси','в салонах — ад'],'#FF8A3A'];
const CARA={kind:'suv',col:'#1E2A3A',wheel:'#C9CED6',low:-45},CARB={kind:'hatch',col:'#E9ECF1',wheel:'#9AA3B5'},CARB2={kind:'hatch',col:'#E8C14E',wheel:'#9AA3B5'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){const sh=t>5.5?Math.sin(t*40)*4:0;s+=`<g transform="translate(${sh},0)">${car({x:540,y:860,s:0.82,...CARA,shine:0.6})}</g>`;if(t>5.5)s+=`<g transform="translate(540,560)"><rect x="-260" y="-70" width="520" height="110" rx="20" fill="#1A1E28" ${OL(7)}/>${txt(0,10,'⚠ GEARBOX',{size:56,weight:900,fill:'#FF5A4E'})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:280,y:840,s:0.42,...CARB,dirt:t>5?0.6:0})+car({x:800,y:840,s:0.42,...CARB2,dirt:t>5?0.6:0});s+=`<g transform="translate(280,735)"><rect x="-60" y="-26" width="120" height="44" rx="8" fill="#16131b"/>${txt(0,8,'TAXI',{size:30,weight:900,fill:'#E8C14E'})}</g><g transform="translate(800,735)"><rect x="-60" y="-26" width="120" height="44" rx="8" fill="#16131b"/>${txt(0,8,'TAXI',{size:30,weight:900,fill:'#E8C14E'})}</g>`;
  if(t>6)s+=txt(540,560,'В САЛОНАХ — АД',{size:60,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.06,t/9),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:840,s:0.4,...CARA})+car({x:680,y:860,s:0.2,...CARB})+car({x:930,y:860,s:0.2,...CARB2});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(800,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 7',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 6',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
