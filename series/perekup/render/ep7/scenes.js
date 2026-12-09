// «ПЕРЕКУП С НУЛЯ» — серия 7: «Мыши в БМВ»
const START=5675;
const EV=[[ln(5)+1.5,-4500],[ln(9)+2.6,-60],[ln(10)+0.6,-120],[ln(13)+3.0,6700]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const X5={kind:'suv',col:'#1E2A3A',wheel:'#C9CED6',low:-45};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+car({x:540,y:1250,s:0.9,...X5,shine:0.5}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5.9),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:lot('#CFE3F2')+car({x:780,y:1450,s:0.6,...X5})+person({x:360,y:1050,s:1.1,who:'seller2',look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'}),cam:{s:lerp(1,1.1,t/4.6),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,520,'5 200 €','#FF5A4E',6)+(t>1.4?stamp(t,1.4,'«просто датчик»','#E8C14E',1520,60):'')})],
[ln(3),(t)=>{ const stop=t>2.6;const sp=stop?Math.max(0,900*(1-(t-2.6)*1.5)):900;
 let s=road(t,sp)+car({x:540,y:1250,s:0.9,...X5,spin:-t*(stop?2:10),smoke:stop});
 let f=W_(t+ln(3))+`<g transform="translate(860,380)"><rect x="-130" y="-90" width="260" height="160" rx="20" fill="#16131b" opacity=".85"/>${txt(0,40,stop?'3':String(1+Math.min(2,Math.floor(t))),{size:110,weight:900,fill:stop?'#FF5A4E':'#E8C14E',family:'JetBrains Mono'})}</g>`;
 if(stop)f+=errIcon(400,420,0.7,Math.sin(t*10)>0,'GEARBOX');
 return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:f+(t>3.2?stamp(t,3.2,'АВАРИЙКА!','#FF5A4E',700,80):'')}}],
[ln(4),(t)=>({svg:lot('#CFE3F2')+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<3.4),brow:-8,id:'h1'})+person({x:800,y:1100,s:1.0,who:'seller2',look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'s2'}),cam:{s:lerp(1,1.08,t/3.9),fx:540,fy:1150},fixed:W_(t+ln(4))+(t>2.4?priceTag(540,520,'4 000 €?','#E8C14E',-4):'')})],
[ln(5),(t)=>{ const k=prog(t,0.6,1.4);let s=lot('#CFE3F2')+handshake(k).replace(/#6A5A44/g,'#4A5A3A');
 if(t<0.9)s+=person({x:540,y:600,s:0.75,who:'seller2',look:[0,10],mouth:tk(t),brow:-4,id:'s3'});
 const st=prog(t,1.4,1.7);
 return {svg:s,cam:{s:lerp(1,1.1,t/3),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'4 500 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ let s=garage()+person({x:540,y:1120,s:1.2,who:'welder',look:[0,6],mouth:t<3.5?tk(t):'flat',brow:6,id:'m1'});
 return {svg:s,cam:{s:lerp(1,1.08,t/6.3),fx:540,fy:1080},fixed:W_(t+ln(6))+`<g transform="translate(540,420)" opacity="${prog(t,0.6,0.9)}"><rect x="-330" y="-110" width="660" height="230" rx="24" fill="#F4F1E8" ${OL(8)}/>${txt(0,-40,'коробка + установка',{size:40,weight:800})}${txt(0,60,'2 100 €',{size:90,weight:900,fill:'#FF5A4E'})}</g>`+(t>3.8?`<g transform="translate(540,1420)">${txt(0,0,'у тебя: 1 175 €',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`:''),subY:1640}}],
[ln(7),(t)=>{ let s=garage()+person({x:420,y:1100,s:1.15,who:'welder',look:[10,4],turn:0.3,mouth:tk(t),brow:-6,arm:t>1.5?'point':null,id:'m2'});
 if(t>3.2)s+=mouse(lerp(1200,820,prog(t,3.2,4.2)),1600,1.1,t);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.9),fx:540,fy:1150},fixed:W_(t+ln(7))+(t>3.4?stamp(t,3.4,'МЫШИ?!','#E8C14E',460):'')}}],
[ln(8),(t)=>{ if(t<2.2){const k=prog(t,0.2,1.6);let s=BG('#3A3A40')+`<rect x="80" y="500" width="920" height="1100" rx="40" fill="#5A4636" ${OL(8)}/>`+`<g transform="translate(540,${lerp(1050,640,k)}) rotate(${lerp(0,-28,k)}) scale(1,${lerp(1,0.6,k)})"><rect x="-330" y="-380" width="660" height="760" rx="50" fill="#1E1E22" ${OL(8)}/></g>`;return {svg:s,cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(8))}}
 let s=wireClose(t,false)+mouse(260,1400,1.2,t)+mouse(820,1480,0.9,t+0.5,true);
 s+=`<circle cx="540" cy="1060" r="190" fill="none" stroke="#FF5A4E" stroke-width="12" stroke-dasharray="30 18"/>`;
 for(let i=0;i<18;i++)s+=`<path d="M${150+rnd(i)*780},${1300+rnd(i+4)*300} q30,-20 60,0" stroke="#D8C08A" stroke-width="8" fill="none"/>`;
 return {svg:s,cam:{s:lerp(1.05,1.12,(t-2.2)/3),fx:540,fy:1150},fixed:W_(t+ln(8))+stamp(t,2.6,'ГНЕЗДО 🐭','#E8C14E',460,80)}}],
[ln(9),(t)=>{ if(t<3.0){let s=wireClose(t,t>1.6);if(t<1.6){const fl=0.6+0.4*Math.sin(t*50);s+=`<g transform="translate(620,820) rotate(30)"><rect x="-20" y="-200" width="40" height="200" fill="#C62828" ${OL(6)}/><rect x="-8" y="0" width="16" height="80" fill="#9AA3B5"/></g><circle cx="540" cy="1050" r="${30*fl}" fill="#FFD36B" opacity=".9"/>`}
  return {svg:s,cam:{s:1.1,fx:540,fy:1050},fixed:W_(t+ln(9))+(t>2.4?priceTag(540,460,'60 €','#FF5A4E',-5):'')}}
 const g=['P','R','N','D'][Math.min(3,Math.floor((t-3)*2.2))];
 return {svg:BG('#2A2E36')+`<g transform="translate(540,1000)"><rect x="-260" y="-320" width="520" height="640" rx="50" fill="#16131b" ${OL(8)}/>${['P','R','N','D'].map((c,i)=>txt(-150+i*100,-200,c,{size:70,weight:900,fill:c===g?'#5AE07A':'#5A606C'})).join('')}<rect x="-60" y="-80" width="120" height="300" rx="50" fill="#3A3E48" ${OL(7)}/></g>`,cam:{s:1.05,fx:540,fy:960},fixed:W_(t+ln(9))+(t>4.6?stamp(t,4.6,'КАК ЧАСЫ ✓','#5AE07A',420):'')}}],
[ln(10),(t)=>{ let s=BG('#4A4A52')+`<rect x="150" y="600" width="780" height="900" rx="80" fill="${t>1.6?'#3A3E48':'#6A5A48'}" ${OL()}/>`;const x=lerp(250,800,(t*1.2)%1);s+=`<g transform="translate(${x},900) rotate(-20)"><rect x="-40" y="-260" width="80" height="260" fill="#C62828" ${OL(7)}/><rect x="-110" y="0" width="220" height="70" rx="20" fill="#2A2A30" ${OL(7)}/></g>`;
 if(t>2.2)s+=`<g transform="translate(540,${lerp(1900,1250,prog(t,2.2,2.8))})"><rect x="-260" y="-160" width="520" height="320" rx="30" fill="#1E1E22" ${OL(8)}/>${[...Array(5)].map((_,i)=>`<path d="M-220,${-120+i*60} L220,${-120+i*60}" stroke="#3A3A42" stroke-width="10"/>`).join('')}</g>`;
 return {svg:s,cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(10))}}],
[ln(11),(t)=>{ if(t<2.4)return {svg:mountains()+car({x:540,y:1300,s:0.9,...X5,shine:1}),cam:{s:lerp(1.12,1,t/2.4),fx:540,fy:1150},fixed:W_(t+ln(11))+(t<0.15?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#7A8AA8"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...X5,shine:1})}</g></g>${txt(-150,130,'BMW X5 3.0d',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'6 900 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'коробка исправна ✓',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-2.4)/3.2),fx:540,fy:900},fixed:W_(t+ln(11)),subY:1640}}],
[ln(12),(t)=>({svg:mountains()+car({x:830,y:1420,s:0.5,...X5,shine:1})+person({x:380,y:1050,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<3.2),brow:-4,id:'b1'}),cam:{s:lerp(1,1.08,t/4),fx:480,fy:1150},fixed:W_(t+ln(12))+(t>0.6?priceTag(540,520,'6 500 €?','#E8C14E',-4):'')})],
[ln(13),(t)=>{ if(t<2.4){let s=garage()+overlay('#000',0.3)+laptopDiag(t,true).replace('CVT · Multitronic','ZF 6HP · X5');return {svg:s,cam:{s:1.05,fx:540,fy:960},fixed:W_(t+ln(13))+stamp(t,0.8,'0 ОШИБОК','#5AE07A',420)}}
 const k=prog(t,2.5,3.1);let s=mountains()+handshake(k).replace(/#6A5A44/g,'#3E6B8E');
 return {svg:s,cam:{s:lerp(1,1.08,(t-2.4)/2.5),fx:540,fy:1050},fixed:W_(t+ln(13))+`<g opacity="${prog(t,2.9,3.2)}">${priceTag(540,560,'6 700 €','#5AE07A',-6)}</g>`}}],
[ln(14),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.2,32,1.2);
 const st=prog(t,0.2,0.5),st2=prog(t,1.8,2.1);
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:1200},fixed:W_(t+ln(14))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-340" y="-90" width="680" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+2 020 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,760) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'НОВЫЙ РЕКОРД 🏆',{size:72,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`}}],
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
const CA=['A','Порше Кайен','7 000 €',['понты на весь район','продаётся дорого'],['течёт радиатор в развале','на ремонт всего 695 €'],'#4FA3FF'];
const CB=['Б','Тойота Хайлюкс','6 000 €',['убить невозможно','фермеры отрывают с руками'],['рама в ржавчине','пробег 500 000 км'],'#FF8A3A'];
const CARA={kind:'suv',col:'#E9ECF1',wheel:'#5A606C',low:-40},CARB={kind:'pickup',col:'#B8452E',wheel:'#C9CED6',low:-50};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:860,s:0.82,...CARA,shine:0.6});if(t>6){for(let i=0;i<4;i++){const k=(t*1.2+i/4)%1;s+=`<circle cx="${700+Math.sin(i*2)*60}" cy="${640-k*200}" r="${30+k*50}" fill="#E9F6FF" opacity="${(1-k)*0.7}"/>`}s+=`<ellipse cx="560" cy="950" rx="${120+Math.sin(t)*10}" ry="24" fill="#5AE07A" opacity=".6"/>`+txt(540,560,'ТЕЧЁТ АНТИФРИЗ',{size:58,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10})}
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:540,y:850,s:0.82,...CARB,rust:t>6?1:0,dirt:0.4});if(t>5)s+=txt(540,560,'500 000 км',{size:64,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.06,t/9),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:840,s:0.4,...CARA})+car({x:790,y:840,s:0.4,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 8',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 7',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
