// «ПЕРЕКУП С НУЛЯ» — серия 1: «Тысяча евро»
const EV=[[ln(5)+1.6,-950],[ln(7)+0.6,-20],[ln(7)+2.2,-5],[ln(7)+3.8,-25],[ln(10)+0.4,1500]];
function money(G){let v=1000,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const hero=(o)=>person({who:'hero',...o});
seq([
[0,(t)=>{ // крючок: деньги веером
 let s=garage()+hero({x:540,y:1200,s:1.25,look:[0,6],mouth:'smirk',brow:-6,id:'h1'});
 s+=bills(540,1580,1.1,10,prog(t,0.1,0.8));
 return {svg:s,cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1.0,1.1,t/4),fx:540,fy:1250},fixed:W_(t),flash:t<0.1?['#fff',0.6]:null};
}],
[ln(2),(t)=>{ // Астра во дворе
 let s=yard()+car({x:540,y:1250,s:0.9,kind:'astra',col:'#8A97A8',dirt:1,fog:1,spin:0});
 s+=`<g transform="translate(600,1060) rotate(-4)"><rect x="-90" y="-50" width="180" height="80" fill="#F4F1E8" ${OL(5)}/>${txt(0,8,'ПРОДАМ',{size:30,weight:900,fill:'#C62828'})}</g>`;
 const k=prog(t,3.2,3.6);
 return {svg:s,cam:{s:lerp(1.15,1.0,ease(t/2)),fx:540,fy:1150},fixed:W_(t+ln(2))+`<g opacity="${k}">${priceTag(780,520,'1 200 €','#FF5A4E',6,lerp(1.4,1,k))}</g>`};
}],
[ln(3),(t)=>{ // продавец
 let s=yard()+car({x:700,y:1400,s:0.7,kind:'astra',col:'#8A97A8',dirt:1,fog:1});
 s+=seller({x:400,y:1050,s:1.1,look:[10,4],turn:0.3,mouth:tk(t),brow:6,id:'s1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/3.4),fx:480,fy:1150},fixed:W_(t+ln(3))};
}],
[ln(4),(t)=>{ // осмотр: чек, фары, запах
 const G=t+ln(4);let s;
 if(t<1.6){s=BG('#22262E')+checkIcon(540,1000,1.8,Math.floor(t*4)%2===0)}
 else if(t<3.0){s=yard()+`<g transform="translate(-520,0)">${car({x:540,y:1100,s:2.2,kind:'astra',col:'#8A97A8',dirt:0.6,fog:1})}</g>`}
 else{s=BG('#6A6458')+`<rect x="-500" y="900" width="2100" height="1700" fill="#5A4A3A"/><rect x="200" y="700" width="680" height="700" rx="60" fill="#7A6A58" ${OL()}/>`;for(let i=0;i<5;i++){const y=(t*120+i*80)%400;s+=`<path d="M${300+i*120},${900-y} q30,-40 0,-80 q-30,-40 0,-80" stroke="#9A9AA2" stroke-width="16" fill="none" opacity="${0.7-y/600}"/>`}s+=hero({x:540,y:1350,s:0.9,open:0.2,mouth:'tense',brow:-14,id:'i1'})+`<path d="M490,1460 l-70,40 M590,1460 l70,40" stroke="${K}" stroke-width="8"/>`}
 const tags=[['ЧЕК',0.2],['ФАРЫ',1.7],['ЗАПАХ',3.1]];let f='';tags.forEach(([n,a])=>{if(t>a&&t<a+1.4)f+=`<g transform="translate(540,420) rotate(-4)">${txt(0,0,n+' ✗',{size:96,weight:900,fill:'#FF5A4E',stroke:'#000',sw:12})}</g>`});
 return {svg:s,cam:{s:t<1.6?lerp(1,1.1,t/1.6):1.05,fx:540,fy:t<1.6?1000:1150},fixed:W_(G)+f};
}],
[ln(5),(t)=>{ // рукопожатие 950
 const k=prog(t,0.4,1.4);let s=yard()+handshake(k);
 if(t<1.2)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s2'});
 const st=prog(t,1.5,1.8);
 return {svg:s,cam:{s:lerp(1,1.12,t/3),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'950 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`};
}],
[ln(6),(t)=>{ // гараж, неделя
 let s=garage()+car({x:540,y:1350,s:0.85,kind:'astra',col:'#8A97A8',dirt:1,fog:1});
 s+=hero({x:880,y:1150,s:0.7,look:[-20,6],turn:-0.5,mouth:'flat',id:'g1'});
 const day=1+Math.floor(prog(t,0.3,3.3)*6);
 s+=`<g transform="translate(860,380)">${txt(0,-80,'ДЕНЬ',{size:36,weight:900,fill:'#fff'})}${txt(0,80,String(day),{size:150,weight:900,fill:'#16131b'})}</g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/3.5),fx:620,fy:1000},fixed:W_(t+ln(6))};
}],
[ln(7),(t)=>{ // ремонт: химчистка, фары, датчик, чек погас
 let s;const d=L[6][1];
 if(t<1.6){s=BG('#5A4A3A')+`<rect x="150" y="600" width="780" height="900" rx="80" fill="${t>1?'#5A6470':'#7A6A58'}" ${OL()}/><path d="M150,1000 L930,1000" ${OL(6)}/>`;const x=lerp(250,800,(t*1.4)%1);s+=`<g transform="translate(${x},900) rotate(-20)"><rect x="-40" y="-260" width="80" height="260" fill="#C62828" ${OL(7)}/><rect x="-110" y="0" width="220" height="70" rx="20" fill="#2A2A30" ${OL(7)}/></g>`+`<rect x="150" y="600" width="${Math.min(780,x-150)}" height="900" fill="#3E4A58" opacity=".55"/>`}
 else if(t<3.2){s=yard()+`<g transform="translate(-520,0)">${car({x:540,y:1100,s:2.2,kind:'astra',col:'#8A97A8',fog:1-prog(t,1.7,3.0),shine:prog(t,2.6,3.2)})}</g>`;s+=`<g transform="translate(${560+Math.sin(t*12)*60},${960+Math.cos(t*12)*30})"><ellipse rx="100" ry="70" fill="#F4F1E8" ${OL(7)}/></g>`}
 else if(t<4.8){s=garage()+`<g transform="translate(540,1050) rotate(${lerp(-30,0,prog(t,3.2,4.2))})"><rect x="-40" y="-300" width="80" height="300" rx="20" fill="#B8BEC8" ${OL(7)}/><path d="M-60,0 L60,0 L40,200 L-40,200Z" fill="#9AA3B5" ${OL(7)}/><path d="M0,-300 Q120,-420 260,-380" stroke="#2A2A30" stroke-width="24" fill="none"/></g>`+txt(540,1450,'датчик O₂ · разборка',{size:44,weight:800,fill:'#fff',stroke:'#000',sw:8})}
 else{s=BG('#22262E')+checkIcon(540,1000,1.8,false)+`<g opacity="${prog(t,4.9,5.3)}">${txt(540,520,'ЧЕК ПОГАС ✓',{size:90,weight:900,fill:'#5AE07A',stroke:'#000',sw:12})}</g>`}
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(7))};
}],
[ln(8),(t)=>{ // полировка → фото на закате → объявление
 if(t<1.9){let s=garage()+car({x:540,y:1350,s:0.85,kind:'astra',col:'#7FA0C8',shine:prog(t,0,1.6)});s+=`<g transform="translate(${300+Math.sin(t*10)*120},${1250+Math.cos(t*10)*40})"><ellipse rx="90" ry="60" fill="#E8C14E" ${OL(7)}/></g>`;
  return {svg:s,cam:{s:1.05,fx:540,fy:1250},fixed:W_(t+ln(8))}}
 if(t<3.4){let s=sunset()+car({x:540,y:1300,s:0.85,kind:'astra',col:'#7FA0C8',shine:1,lights:true});return {svg:s,cam:{s:lerp(1.1,1,(t-1.9)/1.5),fx:540,fy:1150},fixed:W_(t+ln(8))+(t<2.05?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')}}
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#F2A05A"/><circle cx="0" cy="-70" r="50" fill="#FFD36B"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,kind:'astra',col:'#7FA0C8',shine:1})}</g></g>${txt(-150,130,'Opel Astra 2003',{size:34,weight:800,anchor:'start'})}${txt(-150,210,'1 600 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'идеальное состояние',{size:26,fill:'#9AA3B5',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-3.4)/1.7),fx:540,fy:900},fixed:W_(t+ln(8)),subY:1640};
}],
[ln(9),(t)=>{ let s=lot()+car({x:760,y:1450,s:0.6,kind:'astra',col:'#7FA0C8',shine:1})+person({x:400,y:1050,s:1.1,who:'buyer',look:[16,4],turn:0.4,mouth:tk(t,t<1.4),brow:6,id:'b1'});
 return {svg:s,cam:{s:lerp(1,1.1,t/2),fx:480,fy:1100},fixed:W_(t+ln(9))}}],
[ln(10),(t)=>{ const k=prog(t,0.1,0.8);let s=lot()+handshake(k).replace(/#6A5A44/g,'#3E6B8E');
 const st=prog(t,1.0,1.3);
 return {svg:s,cam:{s:lerp(1,1.1,t/3.8),fx:540,fy:1050},fixed:W_(t+ln(10))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+500 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
[ln(11),(t)=>{ let s=garage()+hero({x:540,y:1200,s:1.25,look:[0,6],mouth:'smile',id:'h2'})+bills(540,1600,1.1,15,1);
 const k=prog(t,1.6,2.2);
 return {svg:s,cam:{s:lerp(1,1.08,t/3.5),fx:540,fy:1200},fixed:W_(t+ln(11))+`<g opacity="${k}">${txt(300,520,'А',{size:200,weight:900,fill:'#4FA3FF',stroke:'#000',sw:14})}${txt(540,500,'или',{size:60,weight:900,fill:'#fff',stroke:'#000',sw:8})}${txt(780,520,'Б',{size:200,weight:900,fill:'#FF8A3A',stroke:'#000',sw:14})}</g>`}}],
// --- выбор ---
[ln(12),(t)=>choice(t,'A',ln(12))],
[ln(13),(t)=>choice(t,'B',ln(13))],
[ln(14),(t)=>choice(t,'AB',ln(14))]
]);
function card(x,y,letter,title,price,pros,cons,col,op,sc){
 let s=`<g transform="translate(${x},${y}) scale(${sc})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
 s+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
 s+=txt(-340,22,title,{size:52,weight:900,anchor:'start'})+txt(470,22,price,{size:52,weight:900,fill:'#E8C14E',anchor:'end'});
 pros.forEach((p,i)=>s+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
 cons.forEach((p,i)=>s+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));
 return s+`</g>`;
}
const CA=['A','Гольф · дизель','1 400 €',['мотор вечный','продаётся влёт'],['кузов гниёт','пробег 380 000 км'],'#4FA3FF'];
const CB=['Б','Фокус · бензин','1 300 €',['кузов идеальный','пробег 160 000 км'],['пинается коробка','ремонт = ? €'],'#FF8A3A'];
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=car({x:540,y:820,s:0.85,kind:'golf',col:'#C9CCD2',rust:1,smoke:false});s+=`<g opacity="${prog(t,5.2,5.7)}">${txt(540,1080,'380 000 км',{size:70,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/9),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=car({x:540,y:820,s:0.85,kind:'focus',col:'#B83A3A',shine:0.6});const jerk=Math.sin(t*25)*(t>5.5&&t<8?8:0);
  return {svg:s,cam:{s:lerp(1,1.06,t/9),fx:540+jerk,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 // оба
 s+=car({x:290,y:820,s:0.42,kind:'golf',col:'#C9CCD2',rust:1})+car({x:790,y:820,s:0.42,kind:'focus',col:'#B83A3A',shine:0.6});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 2',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 1',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
