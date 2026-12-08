// «ПЕРЕКУП С НУЛЯ» — серия 5: «Колхоз в сток»
const START=3605;
const EV=[[ln(5)+1.5,-2650],[ln(6)+1.6,-90],[ln(7)+3.2,-160],[ln(8)+3.0,220],[ln(11)+2.6,3500]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const CIV={kind:'focus',col:'#2E2E33',wheel:'#E8C14E',spoiler:true,stickers:true,neon:1,pipe:true};
const STOCK={kind:'focus',col:'#2E2E33',wheel:'#B8BEC8'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const night=()=>BG('#1A1E3A')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#2A2E3A"/>`+[...Array(5)].map((_,i)=>`<rect x="${-200+i*300}" y="${500-rnd(i)*150}" width="240" height="${560+rnd(i)*150}" fill="#2E3350" ${OL(6)}/>`+[0,1,2].map(j=>`<rect x="${-160+i*300+j*65}" y="${580-rnd(i)*150}" width="40" height="50" fill="${rnd(i*3+j)>0.4?'#FFD36B':'#3A3F60'}"/>`).join('')).join('');
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:night()+car({x:540,y:1250,s:0.9,...CIV,neon:0.7+0.3*Math.sin(t*6)}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/6.5),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:night()+car({x:780,y:1450,s:0.6,...CIV})+person({x:360,y:1050,s:1.1,who:'tuner',look:[14,4],turn:0.4,mouth:tk(t),brow:-6,arm:t>1.5?'point':null,id:'t1'}),cam:{s:lerp(1,1.1,t/5),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,520,'2 900 €','#FF5A4E',6)+(t>2.6?stamp(t,2.6,'«вложено 1 500»','#FF3BAA',700,60):'')})],
[ln(3),(t)=>{ const sh=Math.sin(t*70)*8*(t<2.6?1:0.3);
 if(t<2.6){let s=night()+car({x:620,y:1250,s:1.1,...CIV,smoke:true});for(let i=0;i<3;i++){const k=(t*1.5+i/3)%1;s+=`<path d="M${-30-k*300},${1260-k*60} q-40,-60 0,-120 M${-60-k*300},${1290-k*40} q-60,-90 0,-180" stroke="#E8C14E" stroke-width="10" fill="none" opacity="${1-k}"/>`}
  return {svg:s,cam:{s:1.15,fx:300+sh,fy:1200+sh},fixed:W_(t+ln(3))+stamp(t,0.3,'БРРРАААП!','#E8C14E',420)}}
 let s=BG('#2E2E33')+`<g transform="translate(540,960) scale(1.9)">${car({x:0,y:0,...CIV,neon:0})}</g>`;const pk=prog(t,2.8,4.2);
 s+=`<g transform="rotate(-6 250 1000)"><rect x="-30" y="${960-pk*260}" width="560" height="130" fill="#16131b" opacity="${1-pk*0.2}" ${OL(5)}/></g>`;
 if(t>3)for(let i=0;i<5;i++)s+=`<path d="M${60+i*90},${1000+i*14} l${60+rnd(i)*40},${10-rnd(i+2)*20}" stroke="#D8D8DE" stroke-width="5" stroke-linecap="round"/>`;
 return {svg:s,cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(3))+(t>3.4?stamp(t,3.4,'ЦАРАПИНЫ','#FF5A4E',440):'')}}],
[ln(4),(t)=>({svg:night()+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<3.3),brow:-8,id:'h1'})+person({x:800,y:1100,s:1.0,who:'tuner',look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'t2'}),cam:{s:lerp(1,1.08,t/4.4),fx:540,fy:1150},fixed:W_(t+ln(4))+(t<2.6?stamp(t,0.6,'ТЮНИНГ = −ЦЕНА','#FF5A4E',480,70):priceTag(540,520,'2 500 €?','#E8C14E',-4))})],
[ln(5),(t)=>{ const k=prog(t,0.6,1.4);let s=night()+handshake(k).replace(/#6A5A44/g,'#E83A8A');
 if(t<0.9)s+=person({x:540,y:600,s:0.75,who:'tuner',look:[0,10],mouth:tk(t),brow:-4,id:'t3'});
 const st=prog(t,1.4,1.7);
 return {svg:s,cam:{s:lerp(1,1.1,t/4),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'2 650 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ if(t<3.4){const k=prog(t,0.8,1.6);let s=garage()+overlay('#000',0.25)+`<g opacity="${1-k}">${exhaust(330,900,1.1,false)}</g><g opacity="${k}" transform="translate(0,${(1-k)*-80})">${exhaust(330,1200,1.1,true)}</g>`;
  return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(6))+(t>1.0?priceTag(540,520,'90 €','#FF5A4E',-4):'')}}
 const k=prog(t,3.6,6.2);let s=BG('#2E2E33')+`<g transform="translate(540,1050) scale(1.9)">${car({x:0,y:0,...STOCK})}</g>`;
 s+=`<g transform="rotate(-6 250 1080)"><rect x="-30" y="1040" width="${560*(1-k)}" height="130" rx="8" fill="#16131b"/>${k<0.5?txt(250,1130,'TURBO',{size:96,weight:900,fill:'#5AE07A'}):''}</g><path d="M${-500+1950*k},1126 L1580,1126" stroke="#FF3BAA" stroke-width="26"/>`;
 s+=heatGun(lerp(150,800,k),850,t);
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(6))}}],
[ln(7),(t)=>{ if(t<1.8){let s=garage()+car({x:620,y:1300,s:0.9,...STOCK,spoiler:t<0.9})+person({x:180,y:1100,s:0.9,who:'hero',look:[16,4],turn:0.5,mouth:'flat',id:'h2'});
  if(t>=0.9)s+=`<g transform="translate(${lerp(160,60,prog(t,0.9,1.8))},${lerp(1170,1520,prog(t,0.9,1.8))}) rotate(${t*90})"><path d="M-110,-30 L110,-30 L90,30 L-90,30Z" fill="#2E2E33" ${OL(7)}/></g>`;
  return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(7))+stamp(t,0.9,'СПОЙЛЕР — ДОЛОЙ','#E8C14E',480,70)}}
 const k=prog(t,1.9,4.6);return {svg:garage()+overlay('#000',0.3)+trunkLid(t,k)+(k>0.55&&k<0.9?sprayCan(880,1350,true,t):''),cam:{s:1.05,fx:540,fy:960},fixed:W_(t+ln(7))+(t>3.2?priceTag(540,520,'160 €','#FF5A4E',-5):''),subY:1640}}],
[ln(8),(t)=>{ let s=night()+person({x:820,y:1000,s:0.9,who:'seller2',look:[-16,4],turn:-0.4,mouth:'smile',brow:-6,id:'b8'});
 s+=`<rect x="20" y="1380" width="1040" height="600" rx="30" fill="#8A6A4A" ${OL(8)}/>`;
 const items=[[210,1520,1.2,`<path d="M-120,-10 L120,-10 L95,40 L-95,40Z" fill="#2E2E33" ${OL(7)}/><path d="M-140,-10 L-150,-60 L150,-60 L140,-10" fill="#2E2E33" ${OL(7)}/>`],[540,1520,0.8,`<ellipse rx="200" ry="50" fill="#3BE8FF" opacity=".35"/><rect x="-150" y="-22" width="300" height="44" rx="22" fill="#3BE8FF" ${OL(6)}/>`],[740,1700,0.5,exhaust(0,0,1,false)]];
 const pr=['+90 €','+40 €','+90 €'];
 items.forEach(([x,y,sc,g],i)=>{const k=prog(t,0.6+i*0.8,1.0+i*0.8);s+=`<g opacity="${1-k*0.6}" transform="translate(${x},${y}) scale(${sc})">${g}</g>`;
  if(k>0){const lx=i==2?900:x;s+=`<g opacity="${k}" transform="translate(${lx},${y-110}) rotate(-6)">${txt(0,0,pr[i],{size:60,weight:900,fill:'#5AE07A',stroke:'#000',sw:9})}</g>`}});
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:W_(t+ln(8))+(t>3.2?stamp(t,3.2,'+220 € ЗА ХЛАМ','#5AE07A',460,72):''),subY:1280}}],
[ln(9),(t)=>{ if(t<1.6)return {svg:riverside()+car({x:540,y:1320,s:0.9,...STOCK,shine:prog(t,0,1.4)}),cam:{s:lerp(1.15,1.05,t/1.6),fx:540,fy:1200},fixed:W_(t+ln(9))+(t>1.4&&t<1.6?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 if(t<3.2)return {svg:riverside()+car({x:540,y:1320,s:0.9,...STOCK,shine:1}),cam:{s:lerp(1.05,1,(t-1.6)/1.6),fx:540,fy:1200},fixed:W_(t+ln(9))+stamp(t,1.7,'СТОК ✓','#5AE07A',440)};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#5AA8D8"/><g transform="translate(0,10) scale(.26)">${car({x:0,y:0,...STOCK,shine:1})}</g></g>${txt(-150,130,'Honda Civic 1.6 · сток',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'3 600 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'тихая, без тюнинга',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-3.2)/2.5),fx:540,fy:900},fixed:W_(t+ln(9)),subY:1640}}],
[ln(10),(t)=>({svg:riverside()+car({x:830,y:1420,s:0.5,...STOCK,shine:1})+person({x:380,y:1050,s:1.1,who:'girl',look:[16,4],turn:0.4,mouth:tk(t,t<2.6),brow:8,id:'g1'}),cam:{s:lerp(1,1.08,t/3.2),fx:480,fy:1150},fixed:W_(t+ln(10))})],
[ln(11),(t)=>{ if(t<2.2){let s=riverside()+car({x:540,y:1320,s:0.9,...STOCK,shine:0.6,spin:-t*4});return {svg:s,cam:{s:1.05,fx:540,fy:1200},fixed:W_(t+ln(11))+stamp(t,0.4,'ТССС… 🤫','#9AF6FF',440,80)}}
 const k=prog(t,2.3,3.0);let s=riverside()+handshake(k).replace(/#6A5A44/g,'#7AC0B0');
 return {svg:s,cam:{s:lerp(1,1.08,(t-2.2)/2),fx:540,fy:1050},fixed:W_(t+ln(11))+`<g opacity="${prog(t,2.6,2.9)}">${priceTag(540,560,'3 500 €','#5AE07A',-6)}</g>`}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.1,24,1);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/5),fx:540,fy:1200},fixed:W_(t+ln(12))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-300" y="-90" width="600" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+820 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Мерседес Е-класс','3 900 €',['солидный, берут влёт','дорогая продажа'],['пневма лежит','на ремонт всего 525 €'],'#4FA3FF'];
const CB=['Б','Мини Купер','2 800 €',['девушки обожают','+1 625 € на ремонт'],['растянута цепь ГРМ','мотор — лотерея'],'#FF8A3A'];
const CARA={kind:'sedan',col:'#C9CED6',wheel:'#9AA3B5'},CARB={kind:'hatch',col:'#C62828',wheel:'#E9ECF1'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){const sag=prog(t,4.5,6);s+=`<g transform="translate(0,${sag*50}) rotate(${sag*-3} 540 860)">${car({x:540,y:860,s:0.85,...CARA,shine:0.6})}</g>`;if(t>5)s+=txt(540,560,'ПНЕВМА ЛЕЖИТ',{size:64,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){const sh=t>6?Math.sin(t*60)*6:0;s+=`<g transform="translate(${sh},0)">${car({x:540,y:840,s:0.85,...CARB})}</g>`;if(t>6)s+=txt(540,600,'ТУК-ТУК-ТУК',{size:56,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=car({x:290,y:840,s:0.4,...CARA})+car({x:790,y:830,s:0.42,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 6',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 5',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
