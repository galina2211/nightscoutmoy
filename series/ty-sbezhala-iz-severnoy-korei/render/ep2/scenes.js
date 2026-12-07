// СЕРИЯ 2 — «ЦЕНА»
seq([
[0,(t)=>{ let s=chinaRoom()+overlay('#0A1430',0.45)+passport(540,1000,1.6,'— — —',-4);
 s+=`<g opacity="${prog(t,1.6,1.9)}" transform="translate(540,1000) rotate(-14)"><rect x="-330" y="-70" width="660" height="140" rx="16" fill="none" stroke="#C62828" stroke-width="16"/>${txt(0,32,'НЕТ ИМЕНИ',{size:92,weight:900,fill:'#C62828'})}</g>`;
 return {svg:s,cam:{s:(1+0.1*(1-prog(t,0,0.2)))*lerp(1,1.1,t/4.7),fx:540,fy:1050},flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>{ let s=chinaRoom()+person({x:300,y:1150,s:0.95,who:'minso',mod:{coat:'#E58AA0',coatD:'#C9708A',quilt:false,inner:'#F4E6C4'},look:[18,4],turn:0.5,mouth:'flat',id:'a1'});
 s+=person({x:820,y:1140,s:1.0,who:'li',look:[-18,4],turn:-0.5,mouth:'smile',id:'a2'});
 s+=`<g transform="translate(540,1560)"><ellipse rx="170" ry="60" fill="#F4F1E8" ${OL()}/><ellipse cy="-14" rx="140" ry="36" fill="#E8C14E"/>${[0,1,2].map(i=>`<path d="M${-40+i*40},-70 q15,-30 0,-60" stroke="#fff" stroke-width="7" fill="none" opacity=".6"/>`).join('')}</g>`;
 s+=glow(860,330,400,400,'gWarm',0.5);
 return {svg:s,cam:{s:lerp(1,1.1,t/4.8),fx:540,fy:1200}}}],
[ln(3),(t)=>{ let s=chinaRoom()+person({x:540,y:1150,s:1.6,who:'li',look:[0,8],mouth:'smirk',brow:-6,id:'z1'})+overlay('#3A0A10',0.25);
 return {svg:s,cam:{s:lerp(1.0,1.25,ease(t/1.9)),fx:540,fy:1080}}}],
[ln(4),(t)=>{ // подслушивает за дверью
 let s=BG('#1A1210')+`<rect x="80" y="-200" width="560" height="2700" fill="#6A4630" ${OL(10)}/>`;
 s+=`<rect x="640" y="-200" width="${lerp(40,90,prog(t,0,1))}" height="2700" fill="#FFD9A0"/>`;
 s+=`<g><clipPath id="gap"><rect x="640" y="-200" width="${lerp(40,90,prog(t,0,1))}" height="2700"/></clipPath><g clip-path="url(#gap)">${person({x:900,y:1000,s:1.0,who:'li',arm:'ear',look:[-20,0],turn:-0.6,mouth:tk(t),id:'d1'})}</g></g>`;
 s+=person({x:330,y:1120,s:1.05,who:'minso',mod:{coat:'#E58AA0',coatD:'#C9708A',quilt:false,inner:'#F4E6C4'},open:1.1,pupil:0.6,look:[26,0],turn:0.7,mouth:'tense',browUp:8,id:'d2'});
 const k=prog(t,3.5,4.0);
 return {svg:s,cam:{s:lerp(1.05,1.2,t/6.4),fx:520,fy:1100},fixed:`<g opacity="${k}" transform="translate(760,420) rotate(8) scale(${lerp(1.4,1,k)})"><rect x="-210" y="-80" width="420" height="140" rx="20" fill="#C62828" ${OL(8)}/>${txt(0,26,'¥ 10 000',{size:80,weight:900,fill:'#fff'})}</g>`}}],
[ln(5),(t)=>{ let s=chinaRoom()+overlay('#0A1430',0.5)+person({x:540,y:1150,s:1.6,who:'minso',mod:{coat:'#E58AA0',coatD:'#C9708A',quilt:false,inner:'#F4E6C4'},open:1.15,pupil:0.45,browUp:14,mouth:'open',tears:t>2.5,id:'e1'});
 const k=prog(t,2.2,2.8);
 s+=`<g transform="translate(${lerp(1400,820,k)},620) rotate(8)"><rect x="-190" y="-230" width="380" height="460" fill="#F4F1E8" ${OL(8)}/><g transform="translate(0,-20) scale(.5)">${person({x:0,y:0,who:'farmer',mouth:'flat',look:[0,0],brow:6,id:'e2',blush:false})}</g><rect x="-190" y="150" width="380" height="80" fill="#F4F1E8"/>${txt(0,205,'жених, 46',{size:40,weight:800,fill:'#333'})}</g>`;
 return {svg:s,cam:{s:lerp(1,1.1,t/5.4),fx:600,fy:1000}}}],
[ln(6),(t)=>{ // дверь заперта, окно
 if(t<1.8){let s=BG('#2A1A14')+`<rect x="140" y="-200" width="800" height="2700" fill="#6A4630" ${OL(10)}/><g transform="translate(540,1000)"><rect x="-80" y="-60" width="160" height="140" rx="14" fill="#9A9AA2" ${OL(8)}/><path d="M-50,-60 C-50,-160 50,-160 50,-60" fill="none" stroke="#9A9AA2" stroke-width="26"/><path d="M-50,-60 C-50,-160 50,-160 50,-60" fill="none" ${OL(6)}/><circle cy="0" r="16" fill="${K}"/></g>`;
  return {svg:s,cam:{s:1.3,fx:540+SH(t,0.4),fy:960}}}
 let s=BG('#0E1630')+stars(30,700)+`<rect x="-500" y="-500" width="2100" height="3100" fill="#4A3020"/><rect x="200" y="400" width="680" height="900" fill="#0E1630" ${OL(12)}/>`+`<g><clipPath id="win"><rect x="200" y="400" width="680" height="900"/></clipPath><g clip-path="url(#win)">${cornfield(t)}</g></g>`;
 s+=back({x:540,y:1700,s:0.95,who:'minso',mod:{}});
 return {svg:s,cam:{s:lerp(1,1.12,(t-1.8)/2),fx:540,fy:1100}}}],
[ln(7),(t)=>{ let s=cornfield(t,prog(t,1.5,5));
 const run=t*900%1;
 s+=`<g transform="translate(${lerp(200,620,t/5)},${1500+Math.abs(Math.sin(t*10))*-30})">${back({x:0,y:0,s:0.5,who:'minso'})}</g>`;
 return {svg:s,cam:{s:1.15,fx:lerp(420,620,t/5),fy:1300+Math.sin(t*10)*8}}}],
[ln(8),(t)=>{ let s=busInside(t<4?t:4);
 s+=seatRow(540,1500,1.6,'#3B5A8C')+person({x:540,y:1180,s:1.0,who:'minso',mod:{coat:'#E58AA0',coatD:'#C9708A',quilt:false,inner:'#F4E6C4'},look:[Math.sin(t*2)*10,4],mouth:'tense',rot:Math.sin(t*25)*1.2,id:'f1'})+seatRow(540,1900,1.9,'#2E4A78');
 if(t>3.8)s+=`<rect x="-500" y="-500" width="2100" height="3100" fill="${Math.floor(t*4)%2?'#C62828':'#1F4E8C'}" opacity=".18"/>`;
 return {svg:s,cam:{s:1.1,fx:540+SH(t,3.9,0.5,14),fy:1100}}}],
[ln(9),(t)=>{ let s=busInside(4)+`<rect x="-500" y="-500" width="2100" height="3100" fill="${Math.floor(t*4)%2?'#C62828':'#1F4E8C'}" opacity=".18"/>`;
 s+=cop({x:540,y:1050,s:1.35,arm:'flash',mouth:tk(t,t<2.4),look:[0,6],brow:8,id:'g1'});
 s+=overlay('#0A1430',0.25);
 return {svg:s,cam:{s:lerp(1.0,1.2,ease(t/2.5)),fx:540,fy:1000},flash:t<0.12?['#fff',0.7]:null}}],
[ln(10),(t)=>({svg:titleCard(t,'СЕРИЯ 2','Что бы ты сделал на её месте?','Серия 3 — завтра'),cam:{s:lerp(1,1.04,t/6),fx:540,fy:960},noSubs:true})]
]);
