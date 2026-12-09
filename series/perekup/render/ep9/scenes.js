// «ПЕРЕКУП С НУЛЯ» — серия 9: «Честный пробег»
const START=10105;
const EV=[[ln(5)+2.6,-6000],[ln(7)+2.6,-140],[ln(9)+4.6,-220],[ln(12)+0.8,8200]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const GOLF={model:'golfr',col:'#1E4A9A'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const D=(t,s,o)=>txt(0,0,t,{fill:'#16131b',...o});
function track(t){let s=BG('#9ED0F0')+`<rect x="-500" y="520" width="2100" height="300" fill="#8A8A90" ${OL(6)}/>`;for(let r=0;r<4;r++)for(let i=0;i<30;i++)s+=`<circle cx="${-400+i*70+(r%2)*35}" cy="${560+r*60}" r="16" fill="${['#FF5A4E','#4FA3FF','#E8C14E','#F4F1E8'][(i+r)%4]}"/>`;
 s+=`<rect x="-500" y="820" width="2100" height="60" fill="#5A8A4A"/><rect x="-500" y="880" width="2100" height="1700" fill="#4A4E58"/>`;
 for(let i=0;i<24;i++)s+=`<rect x="${-500+i*90}" y="880" width="90" height="34" fill="${i%2?'#FF5A4E':'#F4F1E8'}"/>`;
 s+=`<path d="M-500,1700 L1600,1700" stroke="#F4F1E8" stroke-width="10" stroke-dasharray="60 40"/>`;return s}
function vinScreen(t){let s=garage()+overlay('#000',0.35)+`<g transform="translate(540,1000)"><rect x="-420" y="-330" width="840" height="560" rx="24" fill="#2A2E36" ${OL(9)}/><rect x="-390" y="-300" width="780" height="500" fill="#0F2347"/>`;
 s+=txt(-360,-240,'VIN: WVWZZZ1KZ6W•••••',{size:34,weight:800,anchor:'start',fill:'#9AF6FF',family:'JetBrains Mono'});
 const rows=[['2019 · ТО','201 300 км','#E9ECF1'],['2021 · ТО','289 400 км','#FF5A4E'],['2024 · продажа','140 000 км','#E8C14E']];
 rows.forEach((r,i)=>{const op=prog(t,0.4+i*0.6,0.7+i*0.6);s+=`<g opacity="${op}">${txt(-360,-150+i*90,r[0],{size:38,weight:700,anchor:'start'})}${txt(360,-150+i*90,r[1],{size:42,weight:900,anchor:'end',fill:r[2],family:'JetBrains Mono'})}</g>`});
 if(t>2.4)s+=`<g opacity="${prog(t,2.4,2.7)}">${txt(0,140,'⚠ ПРОБЕГ СКРУЧЕН',{size:52,weight:900,fill:'#FF5A4E'})}</g>`;
 return s+`</g>`}
function embank(t){let s=BG('#141A36');for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+50)*500}" r="${1+rnd(i+9)*2.5}" fill="#fff" opacity="${0.4+0.4*Math.sin(t*2+i)}"/>`;
 for(let i=0;i<7;i++){const x=-200+i*210,h=300+rnd(i+3)*420;s+=`<rect x="${x}" y="${900-h}" width="170" height="${h}" fill="#232A4A" ${OL(5)}/>`;for(let r=0;r<Math.floor(h/70);r++)for(let c=0;c<3;c++)if(rnd(i*31+r*7+c)>0.45)s+=`<rect x="${x+18+c*50}" y="${930-h+r*70}" width="30" height="36" fill="#FFD36B" opacity=".85"/>`}
 s+=`<rect x="-500" y="900" width="2100" height="230" fill="#0E1430"/>`;for(let i=0;i<14;i++)s+=`<path d="M${rnd(i)*1080},${930+rnd(i+5)*180} l${40+rnd(i+2)*80},0" stroke="#FFD36B" stroke-width="5" opacity="${0.3+0.3*Math.sin(t*3+i)}"/>`;
 s+=`<rect x="-500" y="1120" width="2100" height="30" fill="#5A6078"/><rect x="-500" y="1150" width="2100" height="1400" fill="#3A3E50"/>`;
 for(let i=0;i<5;i++){const x=40+i*250;s+=`<rect x="${x}" y="880" width="12" height="270" fill="#2A2E40"/><circle cx="${x+6}" cy="880" r="22" fill="#FFE9A8"/><circle cx="${x+6}" cy="880" r="90" fill="#FFE9A8" opacity=".15"/>`}
 return s}
function receipt(x,y,s,lines,total){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-3)"><path d="M-220,-300 L220,-300 L220,300 ${[...Array(11)].map((_,i)=>`L${220-i*40-20},${i%2?300:320}`).join(' ')} L-220,300Z" fill="#F4F1E8" ${OL(7)}/>${txt(0,-240,'ЧЕК',{size:46,weight:900,fill:'#16131b'})}${lines.map((l,i)=>txt(-190,-160+i*60,l[0],{size:30,weight:700,anchor:'start',fill:'#16131b'})+txt(190,-160+i*60,l[1],{size:30,weight:800,anchor:'end',fill:'#16131b'})).join('')}<path d="M-190,${-160+lines.length*60-20} L190,${-160+lines.length*60-20}" stroke="#16131b" stroke-width="3" stroke-dasharray="8 6"/>${txt(0,-160+lines.length*60+40,total,{size:44,weight:900,fill:'#16131b'})}</g>`}
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.9,...GOLF,shine:0.6}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5.7),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:lot('#CFE3F2')+carHD({x:820,y:1560,s:0.5,...GOLF})+person({x:340,y:1050,s:1.1,who:'seller2',look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'}),cam:{s:lerp(1,1.1,t/5.7),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,520,'7 200 €','#FF5A4E',6)+(t>1.6?stamp(t,1.6,'«140 000 км, родной»','#E8C14E',1520,58):'')})],
[ln(3),(t)=>{ if(t<2.8){const hit=t>0.8&&t<1.1;const dx=t<0.8?0:(t-0.8)*500;return {svg:lot('#CFE3F2')+`<g transform="translate(${hit?-30:0},${hit?-12:0}) rotate(${hit?-2:0} 540 1300)">`+carHD({x:400+dx,y:1350,s:0.85,...GOLF,spin:-dx/80})+`</g>`,cam:{s:1.05,fx:540+(hit?20:0),fy:1150},fixed:W_(t+ln(3))+(t>0.85?stamp(t,0.85,'БАХ!','#FF5A4E',440):'')}}
 const k=prog(t,3.0,4.2);let s=BG('#3A3A40')+`<g transform="translate(540,1000) rotate(-4)"><rect x="-380" y="-300" width="760" height="560" rx="10" fill="#2E5A8C" ${OL(8)}/><rect x="-10" y="-300" width="20" height="560" fill="#1E3A5C"/><rect x="-360" y="-280" width="340" height="520" fill="#F4F1E8" ${OL(5)}/>`+txt(-190,-200,'СЕРВИСНАЯ',{size:30,weight:900,fill:'#16131b'})+txt(-190,-160,'КНИЖКА',{size:30,weight:900,fill:'#16131b'})+`<path d="M20,-280 ${[...Array(14)].map((_,i)=>`L${20+(i%2?18:4)},${-280+i*40}`).join(' ')} L20,240" stroke="#C9C2B0" stroke-width="10" fill="none"/></g>`;
 return {svg:s,cam:{s:lerp(1.05,1.15,(t-2.8)/2.9),fx:620,fy:1000},fixed:W_(t+ln(3))+(t>3.4?stamp(t,3.4,'ВЫРВАНЫ!','#FF5A4E',420):'')}}],
[ln(4),(t)=>({svg:vinScreen(t),cam:{s:lerp(1.02,1.1,t/5),fx:540,fy:1000},fixed:W_(t+ln(4)),subY:1680})],
[ln(5),(t)=>{ if(t<2.2)return {svg:lot('#CFE3F2')+person({x:540,y:1100,s:1.25,who:'seller2',look:[-20,8],turn:-0.3,mouth:tk(t),brow:12,id:'s2'}),cam:{s:lerp(1,1.1,t/2.2),fx:540,fy:1050},fixed:W_(t+ln(5))};
 const k=prog(t,2.2,2.9);let s=lot('#CFE3F2')+handshake(k).replace(/#6A5A44/g,'#4A5A3A');const st=prog(t,2.6,2.9);
 return {svg:s,cam:{s:lerp(1,1.08,(t-2.2)/2.1),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'6 000 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ let s=office()+person({x:330,y:1100,s:1.1,who:'dad',look:[14,4],turn:0.4,mouth:'flat',id:'d1'})+carHD({x:800,y:1560,s:0.45,...GOLF});
 let f=W_(t+ln(6))+`<g transform="translate(540,400)" opacity="${prog(t,0.4,0.7)}"><rect x="-300" y="-110" width="600" height="230" rx="24" fill="#F4F1E8" ${OL(8)}/>${txt(0,-40,'Мехатроник DSG',{size:40,weight:800,fill:'#16131b'})}${txt(0,60,'1 800 €',{size:90,weight:900,fill:'#FF5A4E'})}</g>`;
 if(t>3.4)f+=`<g transform="translate(540,1480) rotate(-4)" opacity="${prog(t,3.4,3.7)}"><rect x="-340" y="-70" width="680" height="120" rx="20" fill="#5AE07A" ${OL(8)}/>${txt(0,15,'СНАЧАЛА — ДЕШЁВОЕ',{size:52,weight:900,fill:'#16131b'})}</g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/8),fx:480,fy:1100},fixed:f}}],
[ln(7),(t)=>{ let s=garage()+person({x:380,y:1100,s:1.15,who:'welder',look:[12,6],turn:0.3,mouth:tk(t),brow:-4,id:'m1'});
 s+=`<g transform="translate(800,1350)"><path d="M-120,-60 L120,-60 L100,120 L-100,120Z" fill="#9AA3B5" ${OL(7)}/><ellipse cx="0" cy="-60" rx="120" ry="24" fill="#1A120A" ${OL(5)}/></g>`;
 for(let i=0;i<3;i++){const k=(t*0.8+i/3)%1;s+=`<path d="M${770+i*30},${1180-k*120} q20,-30 0,-60" stroke="#C9C2B0" stroke-width="7" fill="none" opacity="${(1-k)*0.6}"/>`}
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:1150},fixed:W_(t+ln(7))+(t>0.8&&t<2.4?stamp(t,0.8,'КАК КОФЕ ☕','#C9A870',460,74):'')+(t>2.4?priceTag(540,480,'140 €','#FF5A4E',-5):'')}}],
[ln(8),(t)=>{ const g=Math.min(6,1+Math.floor(t*1.4));let s=road(t,1300)+carHD({x:540,y:1330,s:0.9,...GOLF,spin:-t*14});
 return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(8))+`<g transform="translate(860,380)"><rect x="-130" y="-90" width="260" height="160" rx="20" fill="#16131b" opacity=".85"/>${txt(0,40,String(g),{size:110,weight:900,fill:'#5AE07A',family:'JetBrains Mono'})}</g>`+(t>3?stamp(t,3,'ЩЁЛК-ЩЁЛК ✓','#5AE07A',700,74):'')}}],
[ln(9),(t)=>{ if(t<3.4){let s=BG('#2A2E3A')+phoneBig(540,950,1.35,`${txt(-150,-200,'Пробег:',{size:40,weight:800,anchor:'start'})}${txt(-150,-100,'290 000 км',{size:62,weight:900,fill:'#5AE07A',anchor:'start'})}${txt(-150,-30,'(честно)',{size:32,weight:700,fill:'#9AA3B5',anchor:'start'})}`,-3);return {svg:s,cam:{s:1.03,fx:540,fy:960},fixed:W_(t+ln(9))+stamp(t,0.6,'ЧЕСТНО ✓','#5AE07A',420),subY:1680}}
 let s=garage()+overlay('#000',0.25)+`<g transform="translate(540,1050) scale(1.0)">`+rimHD(0,0,330,{spin:t*0.5,calip:'#2E5A8C'},HD.golfr)+`</g>`;
 return {svg:s,cam:{s:1.05,fx:540,fy:1050},fixed:W_(t+ln(9))+(t>4.4?priceTag(540,500,'220 €','#FF5A4E',-5):stamp(t,3.6,'ТОРМОЗА ПО КРУГУ','#E8C14E',500,60))}}],
[ln(10),(t)=>{ if(t<3.6)return {svg:track(t)+carHD({x:lerp(300,540,t/3.6),y:1450,s:0.95,...GOLF,shine:1,spin:-t*6}),cam:{s:lerp(1.1,1,t/3.6),fx:540,fy:1250},fixed:W_(t+ln(10))+(t<0.15?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#9ED0F0"/><g transform="translate(0,40) scale(.24)">${carHD({x:0,y:0,...GOLF,shine:1})}</g></g>${txt(-150,130,'VW Golf R32 · DSG',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'8 400 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'честный пробег 290 т.км',{size:24,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-3.6)/3.5),fx:540,fy:900},fixed:W_(t+ln(10)),subY:1640}}],
[ln(11),(t)=>({svg:track(t)+carHD({x:830,y:1600,s:0.45,...GOLF,shine:1})+person({x:380,y:1100,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<4.4),brow:-8,id:'b1'}),cam:{s:lerp(1,1.08,t/4.9),fx:480,fy:1150},fixed:W_(t+ln(11))+(t>3.2?priceTag(540,520,'8 200 €','#E8C14E',-4):'')})],
[ln(12),(t)=>{ const k=prog(t,0.2,0.8);let s=track(t)+handshake(k).replace(/#6A5A44/g,'#8C2A2A');
 return {svg:s,cam:{s:lerp(1,1.08,t/4.3),fx:540,fy:1050},fixed:W_(t+ln(12))+`<g opacity="${prog(t,0.6,0.9)}">${priceTag(540,520,'8 200 €','#5AE07A',-6)}</g>`+(t>1.6?stamp(t,1.6,'ЧЕСТНОСТЬ > СКРУТКА','#E8C14E',1500,56):'')}}],
[ln(13),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.25,36,1.3);
 const st=prog(t,0.2,0.5);
 return {svg:s,cam:{s:lerp(1,1.08,t/5.4),fx:540,fy:1200},fixed:W_(t+ln(13))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-340" y="-90" width="680" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+1 840 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g>`}}],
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
const CA=['A','Ауди RS6 · универсал','11 000 €',['500 сил, мечта','продаётся дорого'],['горит чек двигателя','на ремонт всего 945 €'],'#4FA3FF'];
const CB=['Б','Ленд Крузер 100','9 000 €',['вечный, уходит за день','2 945 € на ремонт'],['после потопа, ил в салоне','электрика сходит с ума'],'#FF8A3A'];
const CARA={model:'rs6',col:'#3A3E46'},CARB={model:'lc100',col:'#D8D4C8'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.78,...CARA,shine:0.6});if(t>6)s+=errIcon(540,520,0.6,Math.sin(t*10)>0,'ENGINE');
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=carHD({x:540,y:960,s:0.78,...CARB,flood:prog(t,5,6.5),dirt:0.2});if(t>6.5){for(let i=0;i<3;i++){const k=(t*2+i/3)%1;s+=`<path d="M${420+i*90},${600+k*20} l20,-40 l-14,0 l20,-40" stroke="#E8C14E" stroke-width="8" fill="none" opacity="${Math.sin(t*20+i)>0?1:0}"/>`}s+=txt(540,480,'ПОТОП 🌊',{size:64,weight:900,fill:'#4FA3FF',stroke:'#000',sw:10})}
  return {svg:s,cam:{s:lerp(1,1.06,t/10),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...CARA})+carHD({x:800,y:900,s:0.4,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 10',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 9',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
