// «ПЕРЕКУП С НУЛЯ» — серия 8: «Порше и зелёная лужа» (детальные машины)
const START=7695;
const EV=[[ln(5)+1.4,-6300],[ln(7)+1.6,-180],[ln(8)+1.6,-250],[ln(10)+0.8,-60],[ln(12)+4.2,9200]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const CAY={model:'cayenne',col:'#C9CED6'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
function embank(t){let s=BG('#141A36');for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+50)*500}" r="${1+rnd(i+9)*2.5}" fill="#fff" opacity="${0.4+0.4*Math.sin(t*2+i)}"/>`;
 for(let i=0;i<7;i++){const x=-200+i*210,h=300+rnd(i+3)*420;s+=`<rect x="${x}" y="${900-h}" width="170" height="${h}" fill="#232A4A" ${OL(5)}/>`;for(let r=0;r<Math.floor(h/70);r++)for(let c=0;c<3;c++)if(rnd(i*31+r*7+c)>0.45)s+=`<rect x="${x+18+c*50}" y="${930-h+r*70}" width="30" height="36" fill="#FFD36B" opacity=".85"/>`}
 s+=`<rect x="-500" y="900" width="2100" height="230" fill="#0E1430"/>`;for(let i=0;i<14;i++)s+=`<path d="M${rnd(i)*1080},${930+rnd(i+5)*180} l${40+rnd(i+2)*80},0" stroke="#FFD36B" stroke-width="5" opacity="${0.3+0.3*Math.sin(t*3+i)}"/>`;
 s+=`<rect x="-500" y="1120" width="2100" height="30" fill="#5A6078"/><rect x="-500" y="1150" width="2100" height="1400" fill="#3A3E50"/>`;
 for(let i=0;i<5;i++){const x=40+i*250;s+=`<rect x="${x}" y="880" width="12" height="270" fill="#2A2E40"/><circle cx="${x+6}" cy="880" r="22" fill="#FFE9A8"/><circle cx="${x+6}" cy="880" r="90" fill="#FFE9A8" opacity=".15"/>`}
 return s}
function receipt(x,y,s,lines,total){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-3)"><path d="M-220,-300 L220,-300 L220,300 ${[...Array(11)].map((_,i)=>`L${220-i*40-20},${i%2?300:320}`).join(' ')} L-220,300Z" fill="#F4F1E8" ${OL(7)}/>${txt(0,-240,'ЧЕК',{size:46,weight:900,fill:'#16131b'})}${lines.map((l,i)=>txt(-190,-160+i*60,l[0],{size:30,weight:700,anchor:'start',fill:'#16131b'})+txt(190,-160+i*60,l[1],{size:30,weight:800,anchor:'end',fill:'#16131b'})).join('')}<path d="M-190,${-160+lines.length*60-20} L190,${-160+lines.length*60-20}" stroke="#16131b" stroke-width="3" stroke-dasharray="8 6"/>${txt(0,-160+lines.length*60+40,total,{size:44,weight:900,fill:'#16131b'})}</g>`}
seq([
[0,(t)=>{ const k=prog(t,0.1,0.6);
 return {svg:lot('#CFE3F2')+carHD({x:540,y:1330,s:0.85,...CAY,shine:0.6}),cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.08,t/5.5),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,560) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#4FA3FF" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ А',{size:70,weight:900,fill:'#16131b'})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>({svg:yard()+carHD({x:800,y:1560,s:0.55,...CAY})+seller({x:340,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'s1'}),cam:{s:lerp(1,1.1,t/3.8),fx:480,fy:1150},fixed:W_(t+ln(2))+priceTag(800,520,'7 000 €','#FF5A4E',6)})],
[ln(3),(t)=>{ if(t<3.6){const pk=prog(t,0.3,2.6);return {svg:yard()+carHD({x:540,y:1350,s:0.9,...CAY,puddle:lerp(0.4,1.2,pk)}),cam:{s:lerp(1.05,1.5,ease(prog(t,0,2.4))),fx:lerp(540,800,prog(t,0,2.4)),fy:lerp(1150,1330,prog(t,0,2.4))},fixed:W_(t+ln(3))+(t>1.6?stamp(t,1.6,'ЗЕЛЁНАЯ ЛУЖА','#4ADB7A',420,80):'')}}
 return {svg:vValley(t,{leak:true}),cam:{s:lerp(1.05,1.2,(t-3.6)/3.8),fx:540,fy:1000},fixed:W_(t+ln(3))+(t>4.4?stamp(t,4.4,'ТРЕСНУЛ ПЛАСТИК','#FF5A4E',360,72):''),subY:1700}}],
[ln(4),(t)=>({svg:yard()+person({x:300,y:1100,s:1.0,who:'hero',look:[16,4],turn:0.4,mouth:tk(t,t<4.6),brow:-8,id:'h1'})+seller({x:800,y:1100,s:1.0,look:[-16,4],turn:-0.4,mouth:'tense',brow:10,id:'s2'}),cam:{s:lerp(1,1.08,t/5.6),fx:540,fy:1150},fixed:W_(t+ln(4))+(t<3.8?stamp(t,0.6,'ремонт ≥ 1 500 €','#FF5A4E',480,66):priceTag(540,520,'6 000 €?','#E8C14E',-4))})],
[ln(5),(t)=>{ const k=prog(t,0.5,1.2);let s=yard()+handshake(k);
 if(t<0.8)s+=seller({x:540,y:600,s:0.75,look:[0,10],mouth:tk(t),brow:-4,id:'s3'});
 const st=prog(t,1.3,1.6);
 return {svg:s,cam:{s:lerp(1,1.1,t/2.6),fx:540,fy:1050},fixed:W_(t+ln(5))+`<g opacity="${st}">${priceTag(540,520,'6 300 €','#5AE07A',-6,lerp(1.6,1,st))}</g>`}}],
[ln(6),(t)=>{ let s=office()+carHD({x:780,y:1500,s:0.5,...CAY})+person({x:330,y:1100,s:1.1,who:'dad',look:[14,4],turn:0.4,mouth:t<3.5?tk(t):'flat',brow:-2,id:'d1'});
 return {svg:s,cam:{s:lerp(1,1.08,t/5),fx:480,fy:1100},fixed:W_(t+ln(6))+`<g transform="translate(540,400)" opacity="${prog(t,0.6,0.9)}"><rect x="-300" y="-110" width="600" height="230" rx="24" fill="#F4F1E8" ${OL(8)}/>${txt(0,-40,'ДИЛЕР · ремонт',{size:40,weight:800,fill:'#16131b'})}${txt(0,60,'1 900 €',{size:90,weight:900,fill:'#FF5A4E'})}</g>`+(t>2.6?stamp(t,2.6,'12 ЧАСОВ РАБОТЫ','#E8C14E',1520,62):'')}}],
[ln(7),(t)=>{ const k=prog(t,0.3,1.2);let s=BG('#2E3A4A')+`<g transform="translate(540,${lerp(1500,1050,k)})"><rect x="-340" y="-240" width="680" height="480" rx="20" fill="#C9A870" ${OL(8)}/><path d="M-340,-120 L340,-120" stroke="#A88850" stroke-width="10"/>`+[0,1,2].map(i=>`<rect x="${-260}" y="${-60+i*90}" width="520" height="50" rx="25" fill="#D8DCE2" ${OL(5)}/><rect x="-200" y="${-50+i*90}" width="400" height="10" rx="5" fill="#fff" opacity=".7"/>`).join('')+`</g>`;
 if(t>3.6){s+=`<g transform="translate(260,560) rotate(-8)"><rect x="-150" y="-40" width="300" height="70" rx="35" fill="#E8DCC0" ${OL(5)}/>${txt(0,12,'пластик ✗',{size:34,weight:900,fill:'#FF5A4E'})}</g><g transform="translate(820,560) rotate(6)"><rect x="-150" y="-40" width="300" height="70" rx="35" fill="#D8DCE2" ${OL(5)}/>${txt(0,12,'алюминий ✓',{size:34,weight:900,fill:'#2E9A4A'})}</g>`}
 return {svg:s,cam:{s:1.03,fx:540,fy:960},fixed:W_(t+ln(7))+(t>1.2?priceTag(540,380,'180 €','#FF5A4E',-5):'')}}],
[ln(8),(t)=>({svg:garage()+carHD({x:820,y:1560,s:0.5,...CAY})+person({x:400,y:1100,s:1.15,who:'welder',look:[10,4],turn:0.3,mouth:tk(t),brow:-6,id:'m1'}),cam:{s:lerp(1,1.08,t/3.7),fx:500,fy:1150},fixed:W_(t+ln(8))+(t>1.4?priceTag(540,480,'250 €','#FF5A4E',-5):'')})],
[ln(9),(t)=>{ if(t<2.6){const ik=prog(t,0.2,1.2);return {svg:vValley(t,{newPipes:t>1.4,leak:false,intake:t<1.4?1-ik*0.4+0.01:0}),cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(9))+stamp(t,0.3,'ВЕЧЕР 1 → 2','#E8C14E',360,64)}}
 if(t<4.2){const p=prog(t,2.7,3.8);return {svg:garage()+overlay('#000',0.3)+gauge(540,1000,(1.5*p).toFixed(1),'#5AE07A','бар'),cam:{s:1.05,fx:540,fy:1000},fixed:W_(t+ln(9))+(t>3.6?stamp(t,3.6,'НИ КАПЛИ ✓','#5AE07A',420):'')}}
 let s=garage()+carHD({x:540,y:1350,s:0.9,...CAY,smoke:true});for(let i=0;i<4;i++){const k=(t*1.5+i/4)%1;s+=`<path d="M${-10-k*200},${1300-k*60} q-30,-50 0,-100 M${-40-k*200},${1320-k*40} q-50,-80 0,-160" stroke="#E8C14E" stroke-width="9" fill="none" opacity="${1-k}"/>`}
 return {svg:s,cam:{s:1.05,fx:500,fy:1200},fixed:W_(t+ln(9))+stamp(t,4.3,'V8 ♪','#E8C14E',460)}}],
[ln(10),(t)=>{ if(t<2.0){let s=garage()+carHD({x:540,y:1350,s:0.9,...CAY,shine:prog(t,0,1.8)});const x=lerp(150,950,(t*0.8)%1);s+=`<g transform="translate(${x},1050)"><circle r="70" fill="#E8C14E" ${OL(6)}/><circle r="30" fill="#16131b"/></g>`;return {svg:s,cam:{s:1.05,fx:540,fy:1150},fixed:W_(t+ln(10))}}
 if(t<4.2)return {svg:embank(t)+carHD({x:540,y:1420,s:0.9,...CAY,shine:1,lights:true}),cam:{s:lerp(1.1,1,(t-2)/2.2),fx:540,fy:1200},fixed:W_(t+ln(10))+(t<2.15?`<rect width="1080" height="1920" fill="#fff" opacity=".8"/>`:'')};
 const scr=`<g transform="translate(0,-130)"><rect x="-160" y="-170" width="320" height="220" rx="16" fill="#232A4A"/><g transform="translate(0,40) scale(.24)">${carHD({x:0,y:0,...CAY,shine:1})}</g></g>${txt(-150,130,'Porsche Cayenne S V8',{size:30,weight:800,anchor:'start'})}${txt(-150,210,'9 500 €',{size:62,weight:900,fill:'#E8C14E',anchor:'start'})}${txt(-150,270,'трубки — алюминий ✓',{size:26,fill:'#7FE0A0',anchor:'start'})}`;
 return {svg:BG('#2A2E3A')+phoneBig(540,900,1.45,scr,-3),cam:{s:lerp(1,1.06,(t-4.2)/2.6),fx:540,fy:900},fixed:W_(t+ln(10)),subY:1640}}],
[ln(11),(t)=>({svg:embank(t)+carHD({x:830,y:1560,s:0.45,...CAY,shine:1})+person({x:380,y:1050,s:1.1,who:'buyer2',look:[16,4],turn:0.4,mouth:tk(t,t<2.6),brow:-6,id:'b1'}),cam:{s:lerp(1,1.08,t/2.9),fx:480,fy:1150},fixed:W_(t+ln(11))+(t>0.4?priceTag(540,520,'9 000 €?','#E8C14E',-4):'')})],
[ln(12),(t)=>{ if(t<3.6){let s=embank(t)+overlay('#000',0.4)+receipt(380,1000,1.1,[['трубки ×3 (алюм.)','180 €'],['работа','250 €'],['антифриз','вкл.']],'ИТОГО 430 €');
  s+=`<g transform="translate(820,1250) rotate(12)"><rect x="-60" y="-300" width="120" height="600" rx="40" fill="#E8DCC0" ${OL(6)}/><path d="M-50,-20 l40,24 l-30,20 l40,30" stroke="#16131b" stroke-width="8" fill="none"/></g>`;
  return {svg:s,cam:{s:1.03,fx:540,fy:1050},fixed:W_(t+ln(12))}}
 const k=prog(t,3.7,4.3);let s=embank(t)+handshake(k).replace(/#6A5A44/g,'#8C2A2A');
 return {svg:s,cam:{s:lerp(1,1.08,(t-3.6)/1.8),fx:540,fy:1050},fixed:W_(t+ln(12))+`<g opacity="${prog(t,4.1,4.4)}">${priceTag(540,560,'9 200 €','#5AE07A',-6)}</g>`}}],
[ln(13),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',id:'h3'})+bills(540,1600,1.25,36,1.3);
 const st=prog(t,0.2,0.5),st2=prog(t,2.0,2.3);
 for(let i=0;i<24;i++){const k=(t*0.5+rnd(i))%1;s+=`<rect x="${rnd(i+3)*1080}" y="${-100+k*2000}" width="22" height="34" fill="${['#E8C14E','#5AE07A','#4FA3FF','#FF5A4E'][i%4]}" transform="rotate(${t*200+i*40} ${rnd(i+3)*1080} ${-100+k*2000})" opacity="${t>2?1:0}"/>`}
 return {svg:s,cam:{s:lerp(1,1.08,t/6.8),fx:540,fy:1200},fixed:W_(t+ln(13))+`<g opacity="${st}" transform="translate(540,560) rotate(-5) scale(${lerp(1.6,1,st)})"><rect x="-340" y="-90" width="680" height="160" rx="24" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'+2 410 € ПРИБЫЛЬ',{size:62,weight:900,fill:'#16131b'})}</g><g opacity="${st2}" transform="translate(540,780) rotate(4) scale(${lerp(1.6,1,st2)})">${txt(0,0,'10 000+ 🎉',{size:96,weight:900,fill:'#E8C14E',stroke:'#000',sw:12})}</g>`}}],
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
const CA=['A','Мерседес G-класс','9 500 €',['легенда, цена растёт','продаётся всегда'],['рыжики на дверях и раме','на ремонт всего 605 €'],'#4FA3FF'];
const CB=['Б','VW Гольф R32','7 200 €',['редкий, фанаты охотятся','2 905 € на ремонт'],['дёргается DSG','пробег скручен?'],'#FF8A3A'];
const CARA={model:'gclass',col:'#2E3A2A'},CARB={model:'golfr',col:'#1E4A9A'};
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:960,s:0.8,...CARA,rust:prog(t,5.5,7),shine:t<5?0.5:0});if(t>5.5)s+=txt(540,520,'РЫЖИКИ 🟠',{size:64,weight:900,fill:'#FF8A3A',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.06,t/11),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){const jk=t>6&&((t*1.3)%1)<0.15;s+=`<g transform="translate(${jk?-30:0},0)">${carHD({x:540,y:950,s:0.85,...CARB,shine:0.5})}</g>`;if(t>6)s+=`<g transform="translate(540,520)"><rect x="-200" y="-70" width="400" height="110" rx="20" fill="#1A1E28" ${OL(7)}/>${txt(0,10,'DSG ⚠',{size:60,weight:900,fill:'#FF5A4E'})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.06,t/9),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...CARA})+carHD({x:800,y:900,s:0.4,...CARB});
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 9',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 8',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
