// СЕРИЯ 6 — «ТЫ ПОЕЛА?» (финал)
const ms={mod:{coat:'#3D4A5C',coatD:'#2E3846',quilt:false}};
seq([
[0,(t)=>({svg:BG('#3A3E48')+`<rect x="-500" y="1300" width="2100" height="1300" fill="#2A2E36"/>`+person({x:300,y:1150,s:0.95,who:'pak',look:[20,4],turn:0.5,mouth:'smile',id:'a1'})+person({x:800,y:1170,s:0.95,who:'minso',...ms,look:[-20,0],turn:-0.5,mouth:'tense',id:'a2'})+glow(540,400,600,500,'gWarm',0.4),cam:{s:lerp(1,1.1,t/5),fx:540,fy:1150},flash:t<0.1?['#fff',0.5]:null})],
[ln(2),(t)=>{ if(t<2.6)return {svg:BG('#3A3E48')+person({x:540,y:1120,s:1.6,who:'pak',look:[0,6],mouth:tk(t),id:'b1'}),cam:{s:lerp(1,1.1,t/2.6),fx:540,fy:1060}};
 let s=hyesanRoom()+person({x:540,y:1150,s:1.2,who:'mom',look:[16,6],mouth:'tense',brow:-8,id:'b2'});
 const k=prog(t,3.4,5);s+=`<g transform="translate(${lerp(760,1300,k)},1350)"><rect x="-70" y="-30" width="140" height="60" rx="14" fill="#E8C14E" ${OL(6)}/><circle cx="-90" r="40" fill="none" stroke="#E8C14E" stroke-width="18"/><circle cx="-90" r="40" fill="none" ${OL(5)}/></g>`;
 return {svg:s+overlay('#D79A55',0.2),cam:{s:lerp(1,1.1,(t-2.6)/3.4),fx:540,fy:1100},grain:true,sepia:true}}],
[ln(3),(t)=>t<2.6?{svg:routeMap(t,6,{fly:prog(t,0.3,1.2)}),cam:{s:lerp(1.3,1.1,t/2.6),fx:620,fy:lerp(1250,1000,t/2.6)}}
 :{svg:planeWindow(clouds(t)),cam:{s:lerp(1.0,1.12,(t-2.6)/3),fx:540,fy:920}}],
[ln(4),(t)=>{ let s=seoul(t)+`<rect x="-500" y="-500" width="2100" height="3100" fill="none" stroke="#2A2E36" stroke-width="900"/>`+back({x:540,y:1900,s:0.95,who:'minso',mod:ms.mod});
 return {svg:s,cam:{s:lerp(1.05,1.0,t/5.6),fx:540,fy:1150}}}],
[ln(5),(t)=>{ const ring=Math.sin(t*40)*(t<2.5?6:0);let scr=`${txt(0,-180,'+86 ··· 4417',{size:40,weight:800})}${txt(0,-120,'Китай',{size:30,fill:'#9AA3B5'})}<circle cx="-90" cy="220" r="56" fill="#C62828"/><circle cx="90" cy="220" r="56" fill="#2E9A4A"/>`;
 if(t>3)scr=`${txt(0,-180,'+86 ··· 4417',{size:40,weight:800})}${txt(0,-40,'0:'+String(Math.max(0,30-Math.floor((t-3)*3))).padStart(2,'0'),{size:110,weight:900,fill:'#FF5A4E',family:'JetBrains Mono'})}`;
 let s=BG('#0E1430')+phoneBig(540+ring,980,1.6,scr,ring*0.3);
 return {svg:s,cam:{s:lerp(1,1.08,t/6),fx:540,fy:980}}}],
[ln(6),(t)=>({svg:hyesanRoom()+overlay('#0A1430',0.45)+person({x:540,y:1120,s:1.5,who:'mom',arm:'ear',look:[0,6],mouth:tk(t),tears:true,brow:-6,id:'c1'})+glow(540,170,500,500,'gWarm',0.4),cam:{s:lerp(1,1.12,t/2),fx:560,fy:1050}})],
[ln(7),(t)=>({svg:seoul(t)+overlay('#0A1430',0.4)+person({x:540,y:1120,s:1.6,who:'minso',...ms,arm:'ear',open:0.2,mouth:'sad',tears:true,brow:-10,id:'d1'}),cam:{s:lerp(1,1.15,t/4.3),fx:560,fy:1050}})],
[ln(8),(t)=>({svg:hyesanRoom()+overlay('#0A1430',0.35)+person({x:540,y:1120,s:1.5,who:'mom',arm:'ear',look:[0,6],mouth:t<2.8?tk(t):'smile',tears:true,brow:-4,id:'e1'})+glow(540,170,500,500,'gWarm',0.6),cam:{s:lerp(1.1,1.2,t/3.7),fx:560,fy:1050}})],
[ln(9),(t)=>{ let s=river(t)+back({x:540,y:1500,s:0.55,who:'minso'})+overlay('#0A1430',0.4);
 return {svg:s,cam:{s:lerp(1.4,1.0,ease(t/4.6)),fx:540,fy:lerp(1400,1150,t/4.6)}}}],
[ln(10),(t)=>{ const r=titleCard(t,'ФИНАЛ','Героиня вымышлена.','Но таких историй — тысячи.');return {svg:r,cam:{s:lerp(1,1.04,t/9),fx:540,fy:960},noSubs:true}}]
]);
