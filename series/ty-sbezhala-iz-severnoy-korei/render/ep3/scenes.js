// СЕРИЯ 3 — «НЕМАЯ ВНУЧКА»
const ms={mod:{coat:'#E58AA0',coatD:'#C9708A',quilt:false,inner:'#F4E6C4'}};
seq([
[0,(t)=>{ const k=prog(t,0,4);let s=busInside(0)+`<rect x="-500" y="-500" width="2100" height="3100" fill="#1F4E8C" opacity=".12"/>`;
 s+=cop({x:540,y:lerp(820,1050,k),s:lerp(0.55,1.05,k),arm:'flash',look:[Math.sin(t*3)*20,6],mouth:'flat',id:'a1'});
 for(let i=0;i<3;i++)s+=seatRow(i%2?160:920,1300+i*260,0.9+i*0.3,'#3B5A8C');
 const n=t<1.6?5:t<2.6?4:3;
 return {svg:s,cam:{s:1.05,fx:540,fy:1100},fixed:`<g transform="translate(900,330)">${txt(0,40,String(n),{size:200,weight:900,fill:'#FF5A4E',stroke:'#000',sw:14})}</g>`,flash:t<0.1?['#fff',0.6]:null}}],
[ln(2),(t)=>{ let s=busInside(0)+person({x:540,y:1130,s:1.6,who:'minso',...ms,open:1.1,pupil:0.5,look:[-10,0],mouth:'tense',browUp:6,id:'b1'});
 s+=`<g opacity=".8">${['你','是','谁','证','件','哪'].map((c,i)=>txt(160+i*160+Math.sin(t*2+i)*20,420+(i%2)*120,c,{size:90,weight:900,fill:'#FF5A4E',stroke:'#000',sw:8})).join('')}</g>`;
 s+=`<path d="M${780},${960+(t*60%80)} q10,20 0,30 q-10,-10 0,-30Z" fill="#8EC5FF" ${OL(4)}/>`;
 return {svg:s,cam:{s:lerp(1,1.2,t/4.7),fx:540,fy:1050}}}],
[ln(3),(t)=>{ let s=busInside(0)+cop({x:700,y:640,s:0.6,look:[-10,14],mouth:'flat',id:'c3'})+seatRow(540,1600,1.4)+person({x:360,y:1250,s:0.85,who:'old',look:[22,-6],turn:0.4,mouth:tk(t),id:'c1'})+person({x:780,y:1290,s:0.8,who:'minso',...ms,look:[-10,0],mouth:'tense',id:'c2'});
 return {svg:s,cam:{s:lerp(1,1.1,t/3.4),fx:500,fy:1150}}}],
[ln(4),(t)=>({svg:BG('#2A2F3C')+hands(t,prog(t,0.5,2.5))+glow(500,1250,500,400,'gWarm',0.5),cam:{s:lerp(1.1,1.25,t/4.5),fx:520,fy:1260}})],
[ln(5),(t)=>{ let s=busInside(0)+cop({x:540,y:1050,s:1.2,turn:t>1.2?-1:0,look:[t>1.2?-30:0,10],mouth:'flat',brow:6,id:'e1'});
 return {svg:s,cam:{s:lerp(1.15,1.05,t/2.3),fx:lerp(540,460,prog(t,1.2,2.3)),fy:1000}}}],
[ln(6),(t)=>{ let s=basement(t);
 const ppl=[['boy',180,1420,0.6],['farmer',400,1380,0.65],['mom',680,1390,0.62,{coat:'#7A6A8E',coatD:'#5E5070'}],['minso',900,1430,0.68,ms.mod]];
 ppl.forEach(([w,x,y,sc,md],i)=>s+=person({x,y,s:sc,who:w,mod:md,look:[Math.sin(t+i)*10,6],mouth:'flat',id:'f'+i}));
 s+=`<rect x="-500" y="1780" width="2100" height="800" fill="#5A4A3A" ${OL()}/>`;
 return {svg:s,cam:{s:lerp(1.1,1.0,t/4.4),fx:540,fy:1200}}}],
[ln(7),(t)=>t<3.5?{svg:basement(t)+person({x:540,y:1150,s:1.4,who:'old',look:[0,4],mouth:tk(t),brow:-4,id:'g1'}),cam:{s:lerp(1,1.1,t/3.5),fx:540,fy:1080}}
 :{svg:routeMap(t,lerp(0.6,5,prog(t,3.6,7.0))),cam:{s:lerp(1.3,1.1,prog(t,3.5,7)),fx:560,fy:lerp(700,950,prog(t,3.5,7))},fixed:`<g opacity="${prog(t,4,4.4)}">${txt(540,1650,'4 000 км',{size:110,weight:900,fill:'#C62828',stroke:'#000',sw:10})}</g>`}],
[ln(8),(t)=>{ let s=basement(t)+`<rect x="380" y="400" width="320" height="900" fill="#1A1410" ${OL(10)}/>`;
 const k=prog(t,0.2,1.5);s+=`<rect x="380" y="400" width="${320*(1-k)+20}" height="900" fill="#6A4630" ${OL(8)}/>`;
 s+=`<rect x="${380+320*(1-k)+20}" y="400" width="${320*k-20}" height="900" fill="#FFE9A8" opacity=".35"/>`;
 s+=person({x:540,y:lerp(1000,1060,k),s:0.75,who:'hr',look:[0,6],mouth:'flat',id:'h1'});
 return {svg:s,cam:{s:lerp(1,1.15,t/4.6),fx:540,fy:1000}}}],
[ln(9),(t)=>{
 if(t<3.8)return {svg:basement(t)+person({x:540,y:1120,s:1.6,who:'hr',look:[0,4],mouth:tk(t),brow:t>2.5?8:0,id:'i1'}),cam:{s:lerp(1,1.15,t/3.8),fx:540,fy:1060}};
 return {svg:basement(t)+overlay('#0A1430',0.4)+person({x:540,y:1120,s:1.8,who:'minso',...ms,open:1.15,pupil:0.4,browUp:16,mouth:'open',tears:true,id:'i2'}),cam:{s:lerp(1,1.3,ease((t-3.8)/1.5)),fx:540,fy:1050},flash:t<3.95?['#fff',0.8]:null}}],
[ln(10),(t)=>({svg:titleCard(t,'СЕРИЯ 3','Вернуться или идти дальше?','Серия 4 — завтра'),cam:{s:lerp(1,1.04,t/6),fx:540,fy:960},noSubs:true})]
]);
