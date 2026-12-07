// СЕРИЯ 5 — «ДЖУНГЛИ»
const ms={mod:{coat:'#3D4A5C',coatD:'#2E3846',quilt:false}};
seq([
[0,(t)=>t<3?{svg:routeMap(t,lerp(4,4.6,prog(t,0.3,2.8))),cam:{s:1.6,fx:460,fy:1150},flash:t<0.1?['#fff',0.6]:null}
 :{svg:jungle(t),cam:{s:lerp(1,1.1,(t-3)/3),fx:540,fy:1100}}],
[ln(2),(t)=>{ if(t<2.2){let s=jungle(t);[0,1,2].forEach(i=>s+=`<g transform="translate(${200+i*300+t*40},${1700-i*20})">${back({x:0,y:0,s:0.35,who:['hr','minso','boy'][i],mod:i==1?ms.mod:undefined})}</g>`);return {svg:s,cam:{s:1.1,fx:600,fy:1300}}}
 let s=jungle(t,0.2)+overlay('#C9A060',0.15)+`<path d="M-500,1300 L1600,1300 L1600,2600 L-500,2600Z" fill="#5A3E22" ${OL()}/>`;
 s+=person({x:540,y:1500,s:0.9,who:'minso',...ms,rot:80,open:0.05,mouth:'flat',id:'b1'});
 for(let i=0;i<9;i++)s+=`<ellipse cx="${300+i*60}" cy="${1350+(i%3)*60}" rx="110" ry="40" fill="#2E6A3C" ${OL(5)} transform="rotate(${-20+i*8} ${300+i*60} ${1350+(i%3)*60})"/>`;
 return {svg:s,cam:{s:1.1,fx:540,fy:1450}}}],
[ln(3),(t)=>{ let s=jungle(t);
 if(t<2)s+=person({x:540,y:1150,s:1.3,who:'hr',mouth:'shout',open:0.2,brow:-12,tears:true,id:'c1'});
 else{s+=`<g transform="translate(540,${1180+Math.abs(Math.sin(t*5))*-20})">${person({x:0,y:0,s:1.0,who:'minso',...ms,look:[0,4],mouth:'tense',brow:-8,id:'c2'})}<g transform="translate(150,-180) rotate(14)">${person({x:0,y:0,s:0.75,who:'hr',open:0.3,mouth:'flat',noBody:true,id:'c3'})}</g></g>`}
 return {svg:s,cam:{s:lerp(1,1.1,t/5),fx:560,fy:1050}}}],
[ln(4),(t)=>{ let s=jungle(t,0.6);
 s+=`<path d="M-500,1150 L1600,1150 L1600,1500 L-500,1500Z" fill="#3A4A5A" ${OL(6)}/>`;
 for(let i=0;i<12;i++)s+=`<circle cx="${-200+i*150}" cy="${1100-rnd(i)*40}" r="${8+rnd(i)*6}" fill="#FFD36B" opacity="${0.6+0.4*Math.sin(t*3+i)}"/>`;
 s+=`<path d="M-500,1500 L1600,1500 L1600,2600 L-500,2600Z" fill="#0A1A12"/>`+back({x:540,y:1800,s:0.7,who:'minso',mod:ms.mod});
 return {svg:s,cam:{s:lerp(1.2,1.05,t/3.2),fx:540,fy:1250},fixed:`<g opacity="${prog(t,0.8,1.2)}">${txt(540,420,'ЛАОС',{size:120,weight:900,fill:'#FFD36B',stroke:'#000',sw:10})}</g>`}}],
[ln(5),(t)=>{ let s=jungle(t,1);
 for(let i=0;i<3;i++){const a=Math.sin(t*2+i)*0.2;s+=`<path d="M${200+i*340},900 L${200+i*340+Math.sin(a)*800-400},2000 L${200+i*340+Math.sin(a)*800+100},2000Z" fill="#FFF6D0" opacity=".25"/><circle cx="${200+i*340}" cy="900" r="22" fill="#FFF6D0"/>`}
 return {svg:s,cam:{s:1.05,fx:540,fy:1200},flash:t<0.1?['#fff',0.5]:null}}],
[ln(6),(t)=>({svg:jungle(t,1)+`<ellipse cx="540" cy="900" rx="600" ry="600" fill="url(#gWhite)" opacity=".7" style="mix-blend-mode:screen"/>`+cop({x:540,y:1100,s:1.4,who:'laopol',arm:'flash',mouth:'shout',brow:12,id:'f1'}),cam:{s:lerp(1.2,1.05,t/2.5),fx:540+SH(t,0.1,0.5,14),fy:1050}})],
[ln(7),(t)=>{ let s=cell();
 s+=person({x:330,y:1300,s:0.75,who:'hr',look:[0,10],mouth:'sad',id:'g1'})+person({x:600,y:1300,s:0.78,who:'minso',...ms,look:[0,10],mouth:'sad',id:'g2'})+person({x:860,y:1340,s:0.65,who:'boy',open:0.1,mouth:'flat',id:'g3'});
 s+=bars()+overlay('#0A1430',0.3);
 const k=prog(t,2.6,4.6);
 return {svg:s,cam:{s:lerp(1,1.1,t/5.3),fx:540,fy:1150},fixed:`<g opacity="${prog(t,2.4,2.8)}" transform="translate(540,350)">${txt(-230,0,'Лаос',{size:52,weight:900,fill:'#fff',stroke:'#000',sw:8})}${txt(0,0,'→ Китай',{size:52,weight:900,fill:'#FFD36B',stroke:'#000',sw:8,extra:`opacity="${prog(t,2.6,3)}"`})}${txt(260,0,'→ ?',{size:52,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8,extra:`opacity="${prog(t,3.6,4)}"`})}</g>`}}],
[ln(8),(t)=>({svg:cell()+overlay('#0A1430',0.55)+person({x:540,y:1120,s:1.7,who:'minso',...ms,look:[0,10],open:0.6,mouth:'sad',tears:true,id:'h1'})+bars(0.9),cam:{s:lerp(1,1.15,t/3.2),fx:540,fy:1050}})],
[ln(9),(t)=>{ let s=cell()+overlay('#0A1430',0.5);
 const k=prog(t,0.3,1.8);s+=`<rect x="300" y="300" width="480" height="1100" fill="#FFF6D0" opacity="${0.15+0.5*k}"/>`+`<g opacity="${k}">${back({x:540,y:1100,s:0.85,who:'pak'})}</g>`;
 s+=bars(1-k*0.9);
 return {svg:s,cam:{s:lerp(1,1.12,t/4.7),fx:540,fy:1050}}}],
[ln(10),(t)=>{
 if(t<2.4)return {svg:cell()+person({x:540,y:1120,s:1.6,who:'pak',look:[0,6],mouth:tk(t),id:'j1'})+glow(540,600,500,600,'gWhite',0.4),cam:{s:lerp(1,1.1,t/2.4),fx:540,fy:1050}};
 return {svg:cell()+overlay('#0A1430',0.3)+person({x:540,y:1120,s:1.8,who:'minso',...ms,open:1.2,pupil:0.45,browUp:16,mouth:'open',id:'j2'}),cam:{s:lerp(1,1.3,ease((t-2.4)/1.4)),fx:540,fy:1050},flash:t<2.55?['#fff',0.8]:null}}],
[ln(11),(t)=>({svg:titleCard(t,'СЕРИЯ 5','Мама жива? Пиши версии','Финал — завтра'),cam:{s:lerp(1,1.04,t/6),fx:540,fy:960},noSubs:true})]
]);
