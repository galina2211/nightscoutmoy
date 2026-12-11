// «ПЕРЕКУП С НУЛЯ» — серия 13: «Что в багажнике?» (сильные крючки)
const START=8065;
const EV=[[ln(3)+3.4,-1800],[ln(5)+4.0,500],[ln(7)+3.0,-800],[ln(10)+1.4,2000],[ln(10)+4.2,5600],[ln(11)+3.6,5200]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const WG={model:'golfr',col:'#EDEDF0'},W124={model:'w124',col:'#4E5E4E'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
const callCard=(y,name,sub,col)=>`<g transform="translate(540,${y})"><rect x="-400" y="-90" width="800" height="180" rx="40" fill="#16131b" opacity=".92" ${OL(7)}/><circle cx="-300" cy="0" r="56" fill="${col}" ${OL(5)}/><text x="-300" y="22" font-size="60" text-anchor="middle">📞</text>${txt(-210,-10,name,{size:52,weight:900,anchor:'start'})}${txt(-210,56,sub,{size:36,weight:700,anchor:'start',fill:'#9AF6B0'})}</g>`;
seq([
[0,(t)=>{ let s=lot("#2A3048")+trunkGlow(t+1,560,1380,0.85)+carHD({x:560,y:1380,s:0.85,...W124,rust:0.8})+trunkGlow(t+1,560,1380,0.85).replace(/<path d="M-470[^>]*>/g,'').replace(/<circle[^>]*>/,'');
 let f=W_(t)+panel(450,'ЧТО В БАГАЖНИКЕ?! 😱','#E8C14E','#16131b',64);
 if(t>1.5)f+=stamp(t,1.5,'ОКУПИЛО ВЕСЬ МИНУС','#5AE07A',700,64);
 return {svg:s,cam:{s:1.08+t*0.02,fx:440,fy:1200},fixed:f}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+carHD({x:540,y:900,s:0.55,...WG,crash:1})+carHD({x:540,y:1300,s:0.55,...W124,rust:0.8});
 const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,440) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 if(t>2)f+=stamp(t,2,'ЧИНИМ ОБА 🔧','#E8C14E',1700,72);
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,subY:1540}}],
[ln(3),(t)=>{ const fx=prog(t,2.5,4.5);let s=garage()+carHD({x:790,y:1540,s:0.5,...WG,crash:1-fx,shine:fx})+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:t<4.4?tk(t):'smirk',brow:8,id:'m1'});
 let f=W_(t+ln(3))+(t>1.6?priceTag(540,480,'1 800 €','#FF5A4E',-5):'');if(t>3.8)f+=stamp(t,3.8,'«Я Ж ГОВОРИЛ» 🤨','#E8C14E',700,64);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.4),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=garage()+person({x:540,y:1150,s:1.2,who:'hero',look:[0,-4],mouth:'open',brow:14,id:'h1',arm:'ear',pupil:0.8});
 return {svg:s,cam:{s:lerp(1.05,1.15,t/2),fx:540,fy:1100},fixed:W_(t+ln(4))+`<g transform="translate(${Math.sin(t*40)*5},0)">${callCard(470,'Даня','входящий…','#5AE07A')}</g>`+stamp(t,0.6,'САМ?! 😳','#E8C14E',760,90)}}],
[ln(5),(t)=>{ let s=yard()+courier({x:330,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-10,id:'r1'});
 if(t>1.0)s+=`<g transform="translate(${830-prog(t,1,1.6)*60},1420) scale(${lerp(0.4,1,prog(t,1,1.4))})"><text font-size="330" text-anchor="middle">🦌</text></g>`;
 let f=W_(t+ln(5));if(t>1.0&&t<3.6)f+=stamp(t,1.0,'ЛОСЬ?!','#FF5A4E',480,120);if(t>3.6)f+=priceTag(540,480,'+500 €','#5AE07A',-4);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.3),fx:520,fy:1150},fixed:f}}],
[ln(6),(t)=>{ let s=office()+person({x:540,y:1150,s:1.15,who:'hero',look:[16,-2],turn:0.3,mouth:'tense',brow:-14,id:'h2'})+`<g transform="translate(860,1600)"><text font-size="150" text-anchor="middle">🦌</text></g>`;
 return {svg:s,cam:{s:lerp(1,1.07,t/4),fx:540,fy:1150},fixed:W_(t+ln(6))+stamp(t,0.3,'ЛОСЬ. В ГОРОДЕ. 🤨','#E8C14E',480,68)+(t>2.2?stamp(t,2.2,'500 € — ЭТО 500 €','#5AE07A',700,60):'')}}],
[ln(7),(t)=>{ let s=garage()+carHD({x:790,y:1540,s:0.5,...W124,rust:1})+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:t>4.2?16:-4,id:'m2'});
 if(t>4.2)s+=trunkGlow(t-4.2,790,1540,0.5);
 let f=W_(t+ln(7));if(t>1.6&&t<4.2)f+=priceTag(540,480,'сварка 800 €','#FF5A4E',-5,0.85);if(t>4.2)f+=stamp(t,4.2,'А ЧТО ПОД ПОЛОМ? 🤔','#E8C14E',480,62);
 return {svg:s,cam:{s:lerp(1,1.1,t/6.8),fx:t>4.2?640:500,fy:1150},fixed:f}}],
[ln(8),(t)=>{ let s=BG('#1A1A22')+`<rect x="80" y="760" width="920" height="760" rx="30" fill="#2A2A30" ${OL(8)}/><rect x="110" y="790" width="860" height="700" rx="20" fill="#3A3A42"/>`;
 for(let i=0;i<9;i++){const a=-120+i*8;s+=`<path d="M540,1150 L${540+Math.cos(a*Math.PI/180)*1400},${1150+Math.sin(a*Math.PI/180)*1400} L${540+Math.cos((a+4)*Math.PI/180)*1400},${1150+Math.sin((a+4)*Math.PI/180)*1400}Z" fill="#FFE39A" opacity=".16"/>`}
 for(let i=0;i<4;i++){const k=prog(t,0.3+i*0.35,0.6+i*0.35);s+=`<g opacity="${k}">${amgRim(330+(i%2)*420,980+Math.floor(i/2)*330,150*lerp(0.6,1,k),t*20)}</g>`}
 let f=W_(t+ln(8))+stamp(t,1.8,'РОДНЫЕ AMG 😱','#E8C14E',470,92);if(t>3)f+=stamp(t,3,'КОЛЛЕКЦИОНЕРЫ ДЕРУТСЯ 🥊','#5AE07A',1680,50);
 return {svg:s,cam:{s:lerp(1.1,1,t/4.9),fx:540,fy:1150},fixed:f,subY:1580}}],
[ln(9),(t)=>{ let s=yard()+gosha({x:540,y:1100,s:1.15,look:[0,4],mouth:tk(t),brow:-8,id:'g1',arm:'ear'});
 return {svg:s,cam:{s:lerp(1,1.07,t/4),fx:540,fy:1150},fixed:W_(t+ln(9))+callCard(450,'Гоша','входящий…','#4FA3FF')+(t>2?stamp(t,2,'ЗА СОТКУ?! 🤡','#FF5A4E',720,90):'')}}],
[ln(10),(t)=>{ if(t<2.6){let s=BG('#1A1A22');for(let i=0;i<4;i++)s+=amgRim(330+(i%2)*420,980+Math.floor(i/2)*330,140,t*30);
  return {svg:s,cam:{s:1,fx:540,fy:1150},fixed:W_(t+ln(10))+priceTag(540,480,'2 000 €','#5AE07A',-5)+stamp(t,0.5,'ГОША, ОПОЗДАЛ 👋','#E8C14E',1560,66),subY:1720}}
 return {svg:mountains()+carHD({x:540,y:1400,s:0.85,...WG,shine:1}),cam:{s:lerp(1,1.05,(t-2.6)/3),fx:540,fy:1250},fixed:W_(t+ln(10))+priceTag(540,480,'5 600 €','#5AE07A',-5)}}],
[ln(11),(t)=>{ let s=mountains()+carHD({x:760,y:1580,s:0.5,...W124,shine:1})+dedcol({x:310,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-4,id:'c1'});
 let f=W_(t+ln(11));if(t>1.0)f+=stamp(t,1.0,'1989 💍','#FF8FB8',480,96);if(t>3.4)f+=priceTag(540,700,'5 200 €','#5AE07A',4);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.6),fx:500,fy:1150},fixed:f}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.3,40,1.4);
 for(let i=0;i<24;i++){const k=(t*0.5+rnd(i))%1;s+=`<rect x="${rnd(i+3)*1080}" y="${-100+k*2000}" width="22" height="34" fill="${['#E8C14E','#5AE07A','#4FA3FF','#FF8FB8'][i%4]}" transform="rotate(${t*200+i*40} ${rnd(i+3)*1080} ${-100+k*2000})"/>`}
 const st=prog(t,0.2,0.5),st2=prog(t,1.8,2.1);
 return {svg:s,cam:{s:lerp(1,1.08,t/4.4),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,520) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-380" y="-90" width="760" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'МИНУС ЗАКРЫТ ✅',{size:64,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,760) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'+1 200 € СВЕРХУ',{size:70,weight:900,fill:'#E8C14E',stroke:'#000',sw:11})}</g>`}}],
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
const CA=['A','Порше Бокстер S','13 000 €',['Порше по цене Гольфа','на ремонт 5 765 €'],['мотор — «бомба» (IMS) 💣','кабрио зимой не продать'],'#4FA3FF'];
const CB=['Б','5 машин вслепую','15 000 €',['может, джекпот 🎰','5 шансов'],['под брезентом — что угодно','металлолом?'],'#FF8A3A'];
const PO={model:'boxster',col:'#C9CED6'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.8,...PO,shine:1});if(t>4){const k=prog(t,4,4.3);s+=`<g opacity="${k}" transform="translate(${360+Math.sin(t*30)*4},720)"><text font-size="130" text-anchor="middle">💣</text></g>`+`<g opacity="${k}">${txt(700,560,'ТИК-ТАК…',{size:70,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10})}</g>`}
  return {svg:s,cam:{s:lerp(1,1.06,t/7),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){for(let i=0;i<5;i++){const k=prog(t,0.2+i*0.35,0.5+i*0.35);s+=`<g opacity="${k}">${tarp(200+(i%3)*340+(i>2?170:0),760+(i>2?260:0),0.26,1)}</g>`}
  return {svg:s,cam:{s:lerp(1,1.06,t/7),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...PO,shine:1});for(let i=0;i<3;i++)s+=tarp(660+i*150,740+i*90,0.18,0);s+=txt(800,760,'?',{size:110,weight:900,fill:'#E8C14E',stroke:'#000',sw:10});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${courier({x:0,y:1520,s:0.16,turn:0.5,mouth:'open',id:'rn'})}<text x="-260" y="1600" font-size="110">🦌</text></g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 14',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 13',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
