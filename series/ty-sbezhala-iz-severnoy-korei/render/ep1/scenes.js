// СЕРИЯ 1 — «ЛЁД»
const breath=(x,y,t)=>`<g opacity="${0.5+0.4*Math.sin(t*3)}"><ellipse cx="${x+Math.sin(t*2)*10}" cy="${y-(t*40%60)}" rx="${40+(t*30%40)}" ry="26" fill="#fff" opacity=".5"/></g>`;
seq([
[0,(t)=>{ // крючок: лицо на морозе
 let s=river(t,{tower:false})+person({x:540,y:1150,s:1.25,who:'minso',look:[0,-6],brow:-4,mouth:'tense',mod:{scarf:'#7A2E2E'},id:'h1'})+breath(560,1270,t);
 s+=overlay('#0A1430',0.35)+snow(t,40);
 const fx=`<g transform="translate(860,300) rotate(6)" opacity="${prog(t,1.6,1.9)}"><rect x="-130" y="-70" width="260" height="120" rx="18" fill="#E9F2FF" ${OL(7)}/>${txt(0,22,'−26°',{size:76,weight:900,fill:'#2E5A8C'})}</g>`;
 return {svg:s,cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1.0,1.15,t/6),fx:540,fy:1080},fixed:fx,flash:t<0.1?['#fff',0.7]:null};
}],
[ln(2),(t)=>t<3.0?{svg:routeMap(t,lerp(0,0.6,prog(t,0.6,2.6))),cam:{s:lerp(1.6,1.9,t/3),fx:680,fy:620}}
 :{svg:river(t)+overlay('#0A1430',0.2),cam:{s:lerp(1.0,1.08,(t-3)/3),fx:540,fy:1200},fixed:`<g opacity="${prog(t,3.4,3.8)}"><path d="M120,560 L120,1140" stroke="#FFD36B" stroke-width="6" stroke-dasharray="14 10"/>${txt(150,860,'200 м',{size:56,weight:900,fill:'#FFD36B',anchor:'start',stroke:'#000',sw:8})}</g>`}],
[ln(3),(t)=>{ // мама зашивает деньги
 let s=hyesanRoom()+person({x:300,y:1150,s:1.0,who:'mom',look:[18,10],brow:4,mouth:t<3.9?(Math.sin(t*14)>0?'open':'flat'):'tense',turn:0.5,id:'m1'});
 s+=person({x:820,y:1180,s:0.95,who:'minso',look:[-18,0],turn:-0.5,mouth:'tense',id:'m2'});
 s+=`<g transform="translate(560,1560) rotate(-6)"><rect x="-260" y="-80" width="520" height="200" rx="30" fill="#6E7A4E" ${OL()}/><rect x="-90" y="-40" width="180" height="80" fill="#8FB07A" ${OL(5)}/>${txt(0,14,'₩ 5000',{size:32,weight:900,fill:'#2A3A1E'})}<path d="M-200,${-60} ${[...Array(12)].map((_,i)=>`l30,${i%2?-14:14}`).join(' ')}" fill="none" stroke="#E8DCC0" stroke-width="5" stroke-dasharray="${prog(t,0,3)*400} 400"/></g>`;
 s+=overlay('#3A2A10',0.2)+glow(540,170,500,500,'gWarm',0.6);
 return {svg:s,cam:{s:lerp(1.0,1.12,t/4.5),fx:480,fy:1200}};
}],
[ln(4),(t)=>{ // обещание
 let s=hyesanRoom()+person({x:420,y:1120,s:1.25,who:'mom',look:[16,4],turn:0.4,mouth:'smile',brow:-6,id:'p1'});
 s+=back({x:820,y:1300,s:1.05,who:'minso'});
 s+=overlay('#3A2A10',0.2)+glow(540,170,500,500,'gWarm',0.6);
 return {svg:s,cam:{s:lerp(1.05,1.2,t/3.6),fx:520,fy:1150}};
}],
[ln(5),(t)=>{ // 3:00, берег
 let s=river(t)+back({x:540,y:1880,s:0.9,who:'minso'});
 s+=`<g transform="translate(130,1150)"><circle r="16" fill="#FFE9A8"/></g>`;
 s+=overlay('#0A1430',0.35);
 return {svg:s,cam:{s:lerp(1.0,1.12,t/4.5),fx:540,fy:1300},fixed:`<g opacity="${prog(t,0.1,0.4)}" transform="translate(540,300)"><rect x="-200" y="-80" width="400" height="120" rx="20" fill="#000" opacity=".6"/>${txt(0,10,'03:00',{size:90,weight:900,fill:'#FF5A4E',family:'JetBrains Mono'})}</g>`};
}],
[ln(6),(t)=>{ // лёд трещит
 const sh=t<1.2?Math.sin(t*80)*10*(1-t/1.2):0;
 let s=river(t,{crack:prog(t,0.1,0.8)})+back({x:540,y:1500,s:0.55,who:'minso'});
 s+=overlay('#0A1430',0.3);
 return {svg:s,cam:{s:lerp(1.5,1.7,t/3),fx:540+sh,fy:1380+sh}};
}],
[ln(7),(t)=>{ // фонарь
 let s=river(t,{tower:false})+person({x:540,y:1120,s:1.3,who:'minso',open:1.2,pupil:0.45,look:[0,0],browUp:14,mouth:'open',id:'f1'});
 s+=overlay('#0A1430',0.45)+`<ellipse cx="540" cy="1100" rx="${520+Math.sin(t*20)*8}" ry="560" fill="url(#gWhite)" opacity=".9" style="mix-blend-mode:screen"/>`;
 return {svg:s,cam:{s:lerp(1.05,1.35,ease(t/4.7)),fx:540,fy:1100},flash:t<0.15?['#fff',0.85]:null};
}],
[ln(8),(t)=>{ // свет гаснет
 let s=river(t)+`<g transform="translate(130,1150)">${t<0.9?`<path d="M0,0 L700,${300-t*200} L700,${500-t*200}Z" fill="#FFF6D0" opacity=".6"/>`:''}</g>`;
 s+=person({x:130,y:1000,s:0.3,who:'guard',turn:t>1?-1:0,look:[t>1?-30:20,0],capShadow:0.5,id:'g1'});
 s+=back({x:540,y:1500,s:0.55,who:'minso'})+overlay('#0A1430',t<0.9?0.3:0.6);
 return {svg:s,cam:{s:1.35,fx:380,fy:1250}};
}],
[ln(9),(t)=>{ // китайский берег, брокер
 let s=BG('#0B1328')+stars(30,600)+`<path d="M-500,1300 L1600,1300 L1600,2600 L-500,2600Z" fill="#DDE6F2" ${OL(6)}/>`+snow(t,30);
 s+=person({x:300,y:1200,s:0.95,who:'minso',look:[20,0],turn:0.5,mouth:'tense',id:'b1'});
 s+=person({x:800,y:1180,s:1.0,who:'li',look:[-20,6],turn:-0.5,mouth:'smile',arm:t>2.5?'point':null,flip:false,id:'b2'});
 const k=prog(t,2.6,4.2);
 s+=passport(lerp(420,760,k),lerp(1500,1400,k),0.45,'',lerp(-10,8,k));
 s+=overlay('#0A1430',0.35)+glow(800,800,400,400,'gWarm',0.4);
 return {svg:s,cam:{s:lerp(1.0,1.15,t/5),fx:lerp(540,620,t/5),fy:1200}};
}],
[ln(10),(t)=>{ // клиффхэнгер
 const G=t+ln(10);
 if(t<2.6){let s=BG('#0B1328')+person({x:540,y:1100,s:1.7,who:'li',look:[0,6],mouth:Math.sin(t*14)>0?'smirk':'flat',brow:-8,id:'c1'})+overlay('#0A1430',0.35)+snow(t,30);
  return {svg:s,cam:{s:lerp(1.0,1.15,t/2.6),fx:540,fy:1050}}}
 let s=BG('#0B1328')+person({x:540,y:1100,s:1.8,who:'minso',open:1.15,pupil:0.45,browUp:16,mouth:'open',tears:true,id:'c2'})+overlay('#0A1430',0.35)+snow(t,30);
 return {svg:s,cam:{s:lerp(1.0,1.3,ease((t-2.6)/1.5)),fx:540,fy:1050},flash:t<2.75?['#fff',0.8]:null};
}],
[ln(11),(t)=>({svg:titleCard(t,'СЕРИЯ 1','Её мама дойдёт? Пиши в комменты','Серия 2 — завтра'),cam:{s:lerp(1,1.04,t/6),fx:540,fy:960},noSubs:true})]
]);
