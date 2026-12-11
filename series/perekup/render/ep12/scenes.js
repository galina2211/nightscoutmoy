// «ПЕРЕКУП С НУЛЯ» — серия 12: «Три Гольфа и первый минус»
const START=17565;
const EV=[[ln(2)+1.6,-15000],[ln(4)+5.6,-600],[ln(5)+2.0,150],[ln(6)+6.0,300],[ln(8)+3.4,5900],[ln(10)+4.2,-250]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const RG={model:'golfr',col:'#C62828'},WG={model:'golfr',col:'#EDEDF0'},BG_={model:'golfr',col:'#2E5A8C'},W124={model:'w124',col:'#4E5E4E'};
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-440" y="-100" width="880" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
const callCard=(y,name,sub,col,t)=>`<g transform="translate(540,${y})"><rect x="-400" y="-90" width="800" height="180" rx="40" fill="#16131b" opacity=".92" ${OL(7)}/><circle cx="-300" cy="0" r="56" fill="${col}" ${OL(5)}/><text x="-300" y="22" font-size="60" text-anchor="middle">📞</text>${txt(-210,-10,name,{size:52,weight:900,anchor:'start'})}${txt(-210,56,sub,{size:36,weight:700,anchor:'start',fill:'#FF8A7A'})}</g>`;
const wreck=(x,y,s,t)=>`<g transform="rotate(13 ${x} ${y})">${carHD({x,y,s,...WG,crash:1,steam:1})}</g>`;
function board(){let s=BG('#233A2E')+`<rect x="40" y="380" width="1000" height="1240" rx="24" fill="#2A4636" stroke="#8A6A3A" stroke-width="26"/>`;for(let i=0;i<14;i++)s+=`<path d="M${80+rnd(i)*900},${420+rnd(i+3)*1150} l${40+rnd(i+5)*80},${-10+rnd(i+6)*20}" stroke="#fff" stroke-width="3" opacity=".08"/>`;return s}
seq([
[0,(t)=>{ let s=ditch(t)+wreck(560,1460,0.8,t);
 let f=W_(t)+panel(470,'ПЕРВЫЙ МИНУС 😬','#FF5A4E','#16131b',80);
 if(t>2.6)f+=`<g opacity="${prog(t,2.6,2.9)}" transform="translate(${Math.sin(t*40)*4},0)">${callCard(760,'Даня (аренда)','не отвечает…','#5AE07A',t)}</g>`;
 return {svg:s,cam:{s:1.04+t*0.012,fx:540,fy:1250},fixed:f}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+carHD({x:540,y:900,s:0.48,...RG,shine:0.6})+carHD({x:540,y:1160,s:0.48,...WG,shine:0.6})+carHD({x:540,y:1420,s:0.48,...BG_,shine:0.6});
 const k=prog(t,0.1,0.5);let f=W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,400) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-330" y="-100" width="660" height="170" rx="30" fill="#FF8A3A" ${OL(10)}/>${txt(0,30,'ВЫ ВЫБРАЛИ Б',{size:70,weight:900,fill:'#16131b'})}</g>`;
 if(t>3.4)f+=stamp(t,3.4,'ГАРАЖ: 1 МЕСТО 🙃','#E8C14E',1720,64);
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,subY:1560}}],
[ln(3),(t)=>{ let s=board();const rows=[[RG,'→ Михалыч → 💰',0.9],[WG,'→ аренда 🛵',2.4],[BG_,'→ обмен 🔁',3.5]];
 rows.forEach(([c,l,a],i)=>{const y=720+i*330,k=prog(t,a,a+0.3);s+=carHD({x:250,y,s:0.28,...c})+`<g opacity="${k}">${txt(440,y-60,l,{size:58,weight:900,anchor:'start',fill:'#F4F1E8'})}</g>`});
 return {svg:s,cam:{s:lerp(1.02,1,t/4.6),fx:540,fy:1000},fixed:W_(t+ln(3))+`<g transform="translate(540,300)">${txt(0,0,'ПЛАН 📝',{size:90,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`,subY:1720}}],
[ln(4),(t)=>{ let s=garage()+carHD({x:790,y:1540,s:0.5,...RG})+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-4,id:'m1'});
 let f=W_(t+ln(4));if(t>1.6&&t<4.6)f+=stamp(t,1.6,'«ПАПКА В САДИКЕ» 👶','#E8C14E',480,60);
 if(t>4.6)f+=priceTag(540,480,'600 €','#FF5A4E',-5);
 return {svg:s,cam:{s:lerp(1,1.07,t/6.8),fx:500,fy:1150},fixed:f}}],
[ln(5),(t)=>{ let s=yard()+carHD({x:790,y:1560,s:0.5,...WG,shine:0.6})+courier({x:320,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-2,id:'r1'});
 let f=W_(t+ln(5))+(t>1.4?priceTag(540,470,'150 € / неделя','#5AE07A',-4):'');if(t>3.2)f+=stamp(t,3.2,'«КАК МАМУ» 🙏','#E8C14E',700,64);
 return {svg:s,cam:{s:lerp(1,1.07,t/5),fx:500,fy:1150},fixed:f}}],
[ln(6),(t)=>{ const rs=t>3.6?1:0.4;let s=yard()+carHD({x:780,y:1560,s:0.48,...W124,rust:rs,smoke:t>3.6})+gosha({x:300,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:t<6.8?tk(t):'smirk',brow:4,id:'g1'});
 if(t<1.4)s+=`<g opacity="${1-prog(t,1,1.4)}">${carHD({x:780,y:1560,s:0.48,...BG_})}</g>`;
 let f=W_(t+ln(6));if(t>0.3&&t<1.6)f+=stamp(t,0.3,'🔁 ОБМЕН','#4FA3FF',480,80);
 if(t>1.8&&t<3.6)f+=stamp(t,1.8,'МИЛЛИОННИК 💪','#5AE07A',480,72);if(t>3.6)f+=stamp(t,3.6,'КУЗОВ… ДЫШИТ 🫁','#FF8A3A',480,66);
 if(t>5.6)f+=priceTag(540,700,'+300 €','#5AE07A',4);
 return {svg:s,cam:{s:lerp(1,1.07,t/7.2),fx:500,fy:1150},fixed:f}}],
[ln(7),(t)=>{ const n=t<0.9?1:t<1.8?2:3,ok=t>1.8,sh=ok?Math.sin(t*60)*4:Math.sin(t*90)*8*((t%0.9)<0.5?1:0);
 let s=lot('#CFE3F2')+`<g transform="translate(${sh},0)">${carHD({x:540,y:1330,s:0.85,...W124,rust:1,smoke:true,lights:ok})}</g>`;
 for(let i=0;i<n;i++){const a=i*0.9;if(t>a)s+=`<circle cx="${70-((t-a)*120)}" cy="${1250-(t-a)*80}" r="${40+(t-a)*60}" fill="#5A5A60" opacity="${Math.max(0,0.6-(t-a)*0.3)}"/>`}
 let f=W_(t+ln(7))+`<g transform="translate(540,480)">${txt(0,0,['1…','1… 2…','1… 2… 3 ✓'][n-1],{size:100,weight:900,fill:ok?'#5AE07A':'#F4F1E8',stroke:'#000',sw:12})}</g>`;
 if(t>2.0)f+=stamp(t,2.0,'ЛЕГЕНДА 🐗','#E8C14E',720,90);
 return {svg:s,cam:{s:1.05,fx:540,fy:1200},fixed:f}}],
[ln(8),(t)=>{ let s=mountains()+carHD({x:790,y:1580,s:0.5,...RG,shine:1})+lady({x:320,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'l1'});
 let f=W_(t+ln(8));if(t>0.8)f+=stamp(t,0.8,'ПОД ЦВЕТ ПОМАДЫ 💄','#FF8FB8',480,62);if(t>2.8)f+=priceTag(540,700,'5 900 €','#5AE07A',4);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.4),fx:500,fy:1150},fixed:f}}],
[ln(9),(t)=>{ const ring=t>1.9,dk=prog(t,1.9,2.6);let s=garage()+person({x:540,y:1150,s:1.2,who:'hero',look:[0,ring?-6:4],mouth:ring?'open':'smile',brow:ring?14:0,id:'h1',arm:ring?'ear':undefined,pupil:ring?0.8:1});
 let f=W_(t+ln(9))+`<rect width="1080" height="1920" fill="#0A0A14" opacity="${dk*0.45}"/>`;
 if(t<1.9)f+=stamp(t,0.2,'ВСЁ ПО ПЛАНУ 😎','#5AE07A',480,70);
 else f+=`<g transform="translate(${Math.sin(t*40)*5},0)">${callCard(480,'Неизвестный','входящий…','#FF5A4E',t)}</g>`;
 return {svg:s,cam:{s:lerp(1,1.12,t/4),fx:540,fy:1100},fixed:f}}],
[ln(10),(t)=>{ let s=ditch(t)+wreck(560,1460,0.8,t);
 let f=W_(t+ln(10))+callCard(470,'Даня','абонент недоступен','#5AE07A',t);
 if(t>3.6)f+=priceTag(540,800,'−250 €','#FF5A4E',4)+`<g opacity="${prog(t,3.6,3.9)}">${txt(540,680,'ЭВАКУАТОР 🚛',{size:56,weight:900,fill:'#F4F1E8',stroke:'#000',sw:9})}</g>`;
 if(t>5.0)f+=stamp(t,5.0,'СТРАХОВКИ НЕТ ❌','#FF5A4E',1680,70);
 return {svg:s,cam:{s:lerp(1.02,1.1,t/6.4),fx:540,fy:1250},fixed:f}}],
[ln(11),(t)=>{ let s=garage()+`<g transform="rotate(4 790 1540)">${carHD({x:790,y:1540,s:0.5,...WG,crash:1})}</g>`+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:t<6.2?tk(t):'smirk',brow:10,id:'m2'});
 let f=W_(t+ln(11));if(t>1.4)f+=priceTag(540,480,'1 800 €','#FF5A4E',-5);if(t>3.2&&t<5.6)f+=stamp(t,3.2,'А ОН? 150 € 🤏','#E8C14E',700,64);if(t>5.6)f+=stamp(t,5.6,'НУ-НУ 🤨','#E8C14E',700,96);
 return {svg:s,cam:{s:lerp(1,1.07,t/7.1),fx:500,fy:1150},fixed:f}}],
[ln(12),(t)=>{ let s=garage()+carHD({x:250,y:1650,s:0.32,...W124,rust:1})+`<g transform="rotate(4 830 1650)">${carHD({x:830,y:1650,s:0.32,...WG,crash:1})}</g>`+person({x:540,y:1150,s:1.15,who:'hero',look:[0,8],mouth:'sad',brow:16,id:'h2',tears:t>3.5});
 const k=prog(t,0.3,0.6),k2=prog(t,4.4,4.7);
 let f=W_(t+ln(12))+`<g opacity="${k}" transform="translate(540,470)">${txt(0,0,'17 565 €  →  8 065 €',{size:70,weight:900,fill:'#F4F1E8',stroke:'#000',sw:10})}</g>`;
 f+=`<g opacity="${k2}" transform="translate(540,680) rotate(-4) scale(${lerp(1.5,1,k2)})"><rect x="-400" y="-90" width="800" height="160" rx="24" fill="#FF5A4E" ${OL(10)}/>${txt(0,30,'ПЕРВЫЙ МИНУС 📉',{size:66,weight:900,fill:'#16131b'})}</g>`;
 return {svg:s,cam:{s:lerp(1,1.08,t/6.8),fx:540,fy:1150},fixed:f}}],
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
const CA=['A','Продать как есть','≈ +3 900 €',['деньги за неделю','без риска'],['минус останется','кабан за копейки'],'#4FA3FF'];
const CB=['Б','Чинить оба','−2 600 €',['шанс на большой плюс','кабан = классика'],['денег впритык','снова риск'],'#FF8A3A'];
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:300,y:900,s:0.42,...WG,crash:1})+carHD({x:780,y:900,s:0.42,...W124,rust:0.8});if(t>1.5)s+=priceTag(300,620,'SALE','#E8C14E',-6,0.8)+priceTag(780,620,'SALE','#E8C14E',5,0.8);
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){const fx=prog(t,1,4);s+=carHD({x:300,y:900,s:0.42,...WG,crash:1-fx,shine:fx})+carHD({x:780,y:900,s:0.42,...W124,rust:0.8*(1-fx),shine:fx});s+=`<g transform="translate(540,640) rotate(${Math.sin(t*8)*20})"><text font-size="110" text-anchor="middle">🔧</text></g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,...WG,crash:1})+carHD({x:795,y:900,s:0.4,...W124,rust:0.8});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${courier({x:0,y:1520,s:0.16,turn:0.5,mouth:'open',id:'rn'})}<text x="40" y="1480" font-size="50">❓</text></g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 13',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 12',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
