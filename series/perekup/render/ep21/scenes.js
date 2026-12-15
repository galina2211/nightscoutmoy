// «ПЕРЕКУП С НУЛЯ» — серия 21: «Ты не потянешь»
const START=20015;
const EV=[[ln(4)+0.8,-11000],[ln(4)+2.6,-3000],[ln(10)+0.8,+19000]];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
const sign=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-300" width="840" height="200" rx="30" fill="#16131b" ${OL(10)}/>${txt(0,-175,'ПЕРЕКУП С НУЛЯ',{size:96,weight:900,fill:'#E8C14E'})}${txt(0,-120,'АВТОПЛОЩАДКА',{size:46,weight:800,fill:'#fff'})}<rect x="-300" y="-100" width="40" height="300" fill="#5A5E66" ${OL(6)}/><rect x="260" y="-100" width="40" height="300" fill="#5A5E66" ${OL(6)}/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${-380+i*120},-300 l30,-60 l30,60" fill="${i%2?'#E8C14E':'#D8322C'}" ${OL(4)}/>`).join('')}</g>`;

const siren=(t,k=1)=>{const a=(Math.sin(t*14)>0);return `<rect x="-500" y="-100" width="2100" height="2300" fill="${a?'#FF2A2A':'#2A6AFF'}" opacity="${0.16*k}"/>`};
const balloons=(x,y,t)=>[0,1,2,3,4].map(i=>{const c=['#FF5A4E','#4FA3FF','#E8C14E','#5AE07A','#FF8A3A'][i];const bx=x+(i-2)*70,by=y-Math.sin(t*2+i)*14-(i%2)*40;return `<path d="M${bx},${by+50} L${x},${y+330}" stroke="#16131b" stroke-width="4"/><ellipse cx="${bx}" cy="${by}" rx="42" ry="54" fill="${c}" ${OL(5)}/>`}).join('');
const plaque=(x,y,s,flip)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-230" y="-80" width="460" height="160" rx="18" fill="${flip?'#8A8E98':'#E8C14E'}" ${OL(8)}/>${txt(0,22,flip?'РАЗРЕШЕНИЕ ✅':'ДИРЕКТОР',{size:flip?52:78,weight:900,fill:'#16131b'})}</g>`;
const ribbon=(x,y,w,cut)=>`<path d="M${x-w},${y} L${x-(cut?60:0)},${y}" stroke="#FF3A3A" stroke-width="22"/><path d="M${x+(cut?60:0)},${y} L${x+w},${y}" stroke="#FF3A3A" stroke-width="22"/>`;
const counter=(n,col)=>`<g transform="translate(540,380)"><rect x="-290" y="-70" width="580" height="130" rx="24" fill="#16131b" ${OL(8)}/>${txt(0,28,'МАШИН: '+n,{size:78,weight:900,fill:col})}</g>`;


function mikhSuit(o){let s=mikh(o);
 s+=_wrap(o,`<path d="M-215,790 L-200,360 Q-120,262 -40,252 L40,252 Q120,262 200,360 L215,790Z" fill="#7A1F5A" ${OL()}/><path d="M-60,252 L0,520 L60,252Z" fill="#F4F1E8" ${OL(5)}/><path d="M-60,252 L-20,470 L-110,330Z M60,252 L20,470 L110,330Z" fill="#E8C14E" ${OL(5)}/><path d="M-14,290 L14,290 L24,520 L0,556 L-24,520Z" fill="#2FA86A" ${OL(5)}/><path d="M-30,262 L30,262 L0,296Z" fill="#E8C14E" ${OL(4)}/><circle cx="-60" cy="640" r="12" fill="#E8C14E" ${OL(3)}/><circle cx="-60" cy="700" r="12" fill="#E8C14E" ${OL(3)}/><rect x="90" y="470" width="80" height="60" rx="6" fill="#FF5A4E" ${OL(4)}/><circle cx="-130" cy="380" r="22" fill="#FF5A9A" ${OL(4)}/><circle cx="-130" cy="380" r="9" fill="#E8C14E"/>`);
 return s}
function manager(o){let s=person({...o,who:'hr'});
 s+=_wrap(o,`<path d="M-215,790 L-200,360 Q-120,262 -40,252 L40,252 Q120,262 200,360 L215,790Z" fill="#2A3350" ${OL()}/><path d="M-55,252 L0,500 L55,252Z" fill="#fff" ${OL(5)}/><path d="M-14,276 L14,276 L22,500 L0,540 L-22,500Z" fill="#C62828" ${OL(5)}/><circle cx="-62" cy="-8" r="40" fill="none" stroke="#16131b" stroke-width="9"/><circle cx="62" cy="-8" r="40" fill="none" stroke="#16131b" stroke-width="9"/><path d="M-22,-8 L22,-8" stroke="#16131b" stroke-width="9"/><rect x="-200" y="560" width="400" height="230" rx="16" fill="#C9CED6" ${OL(6)}/><circle cx="0" cy="675" r="26" fill="#16131b"/><rect x="-230" y="780" width="460" height="26" rx="10" fill="#9AA3B5" ${OL(5)}/>`);
 return s}
const showroom=(t)=>lot('#CFE3F2')+`<rect x="60" y="640" width="960" height="40" fill="#16131b"/><path d="M200,700 L170,1180 M540,700 L540,1180 M880,700 L910,1180" stroke="#fff" stroke-width="6" opacity=".35"/><path d="M300,640 L400,1250 L700,1250 L800,640Z" fill="#fff" opacity="${0.12+0.04*Math.sin(t*3)}"/>`;
const showsign=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-90" width="840" height="150" rx="26" fill="#16131b" ${OL(9)}/>${txt(0,28,'ПРЕМИУМ-САЛОН',{size:84,weight:900,fill:'#E8C14E'})}</g>`;
const sneer=(t)=>`<g transform="translate(900,440)" opacity="${prog(t,0.6,0.9)}">${txt(0,0,'😏',{size:90})}</g>`;
seq([
[0,(t)=>{ const k=prog(t,0.2,0.5);return {svg:BG('#2A2E3A')+person({x:540,y:1250,s:1.15,who:'hero',look:[0,6],mouth:'tense',brow:-9,id:'h0'}),cam:{s:lerp(1.15,1.02,t/6),fx:540,fy:1150},fixed:`<g opacity="${k}" transform="translate(540,520) rotate(-4) scale(${lerp(1.6,1,k)})"><rect x="-470" y="-110" width="940" height="200" rx="30" fill="#16131b" ${OL(10)}/>${txt(0,45,'«ТЫ НЕ ПОТЯНЕШЬ»',{size:86,weight:900,fill:'#FF5A4E'})}</g>`+(t>1.8?stamp(t,1.8,'ЭТО ВИДЕО ПРО ТЕБЯ 👇','#E8C14E',720,58):'')+(t>4?stamp(t,4,'ДОСМОТРИ ДО КОНЦА','#5AE07A',860,52):'')}}],
[ln(2),(t)=>{ let s=showroom(t)+showsign(540,540,0.9)+carHD({x:540,y:1250,s:0.55,model:'bentley',col:'#2A4A3A'})+person({x:230,y:1400,s:0.7,who:'hero',look:[14,4],mouth:tk(t),brow:-2,id:'h1'});
 return {svg:s,cam:{s:lerp(1,1.06,t/6),fx:540,fy:1100},fixed:W_(t+ln(2))+stamp(t,1.2,'ВЫБРАЛИ А ✅','#5AE07A',330,66)}}],
[ln(3),(t)=>{ let s=showroom(t)+mikhSuit({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m1'})+cat(800,1700,0.5,t);
 let f=W_(t+ln(3))+stamp(t,0.8,'КОСТЮМ С РЫНКА 🤵','#E8C14E',470,62);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.5),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=showroom(t)+carHD({x:540,y:1250,s:0.6,model:'bentley',col:'#2A4A3A'});
 return {svg:s,cam:{s:lerp(1,1.06,t/6),fx:540,fy:1100},fixed:W_(t+ln(4))+priceTag(300,430,'Бентли 11 000 €','#FF5A4E',-4,0.8)+(t>2.2?priceTag(780,430,'витрина 3 000 €','#FF5A4E',3,0.8):'')+(t>4?stamp(t,4,'ОСТАЛОСЬ 6 015 €','#E8C14E',680,56):'')}}],
[ln(5),(t)=>{ let s=showroom(t)+rich({x:340,y:1080,s:1.15,look:[14,4],turn:0.4,mouth:tk(t),brow:-12,id:'r1'})+person({x:830,y:1280,s:0.65,who:'hero',look:[-14,4],mouth:'tense',brow:-8,id:'h2'});
 return {svg:s,cam:{s:lerp(1,1.08,t/4.5),fx:500,fy:1100},fixed:W_(t+ln(5))+stamp(t,0.3,'«ТЫ НЕ ПОТЯНЕШЬ» 😏','#FF5A4E',470,60)}}],
[ln(6),(t)=>({svg:BG('#2A2E3A')+person({x:540,y:1250,s:1.1,who:'hero',look:[0,6],mouth:'tense',brow:-9,id:'h3'}),cam:{s:lerp(1,1.07,t/4.5),fx:540,fy:1150},fixed:W_(t+ln(6))+stamp(t,0.4,'ЗНАКОМО? 😶','#E8C14E',470,76)+(t>2.2?stamp(t,2.2,'ОНИ ГОВОРЯТ ЭТО КАЖДОМУ','#FF5A4E',640,48):'')})],
[ln(7),(t)=>{ const x=lerp(100,900,prog(t,0.5,4.5)); let s=road(t,0.6)+`<g>${carHD({x:x,y:1300,s:0.5,model:'bentley',col:'#2A4A3A'})}</g>`+cat(x-100,1200,0.3,t);
 return {svg:s,cam:{s:1.02,fx:540,fy:1150},fixed:W_(t+ln(7))+stamp(t,0.3,'ТЕСТ-ДРАЙВ 🚗','#5AE07A',470,68)}}],
[ln(8),(t)=>{ let s=showroom(t)+rich({x:340,y:1080,s:1.15,look:[14,4],turn:0.4,mouth:tk(t),brow:2,id:'r2'})+carHD({x:800,y:1400,s:0.35,model:'bentley',col:'#2A4A3A'});
 return {svg:s,cam:{s:lerp(1,1.08,t/5),fx:500,fy:1100},fixed:W_(t+ln(8))+stamp(t,0.3,'«БЕРУ!» 🤯','#5AE07A',470,72)}}],
[ln(9),(t)=>{ let s=showroom(t)+mikhSuit({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m2'})+priceTag(790,1250,'19 000 €','#5AE07A',3,1.0);
 return {svg:s,cam:{s:lerp(1,1.07,t/3.5),fx:500,fy:1150},fixed:W_(t+ln(9))+stamp(t,0.3,'+ ТАБЛИЧКА В ПОДАРОК 🏅','#E8C14E',470,54)}}],
[ln(10),(t)=>{ let s=showroom(t)+rich({x:340,y:1080,s:1.15,look:[14,4],mouth:'smile',brow:-2,id:'r3'})+bills(790,1560,1.1,30,1.3);
 return {svg:s,cam:{s:lerp(1,1.07,t/6),fx:500,fy:1150},fixed:W_(t+ln(10))+stamp(t,2.4,'ОН САМ ПРИНЁС ДЕНЬГИ 💸','#5AE07A',470,58)}}],
[ln(11),(t)=>({svg:BG('#2A2E3A')+person({x:540,y:1250,s:1.1,who:'hero',look:[0,4],mouth:'smile',brow:-4,id:'h4'}),cam:{s:lerp(1,1.07,t/4.5),fx:540,fy:1150},fixed:W_(t+ln(11))+stamp(t,0.3,'«НЕ ПОТЯНЕШЬ» —','#FF5A4E',470,64)+(t>1.8?stamp(t,1.8,'ЭТО ЧУЖОЙ СТРАХ','#E8C14E',620,66):'')+(t>3?stamp(t,3,'НЕ ТВОЙ 💪','#5AE07A',770,70):'')})],
[ln(12),(t)=>{ let s=showroom(t)+showsign(540,540,0.85)+person({x:260,y:1380,s:0.8,who:'hero',look:[14,4],mouth:'smile',brow:-2,id:'h5'})+cat(800,1560,0.6,t)+carHD({x:640,y:1250,s:0.4,model:'tesla',col:'#C62828'});
 return {svg:s,cam:{s:lerp(1,1.06,t/7),fx:540,fy:1150},fixed:W_(t+ln(12))+stamp(t,1.2,'КОТ-ТЕСТ-ДРАЙВЕР 😼','#E8C14E',250,58)}}],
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
const CA=['A','Феррари под заказ','риск',['наценка космос','вау-эффект'],['деньги заморожены','а вдруг не купят'],'#4FA3FF'];
const CB=['Б','Нанять менеджера','спокойно',['Михалыч отдыхает','порядок в делах'],['Михалыч обидится 😤','зарплата'],'#FF8A3A'];
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:540,y:1000,s:0.55,model:'p911',col:'#E02020'})+`<g opacity="${prog(t,1,1.4)}">${txt(540,420,'🏎️ ЗАКАЗ: ФЕРРАРИ',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=manager({x:300,y:1000,s:0.55,look:[0,4],mouth:'smile',id:'hm'})+mikhSuit({x:790,y:1000,s:0.5,look:[-10,4],mouth:'tense',brow:-6,id:'mm'});if(t>3.2)s+=`<g opacity="${prog(t,3.2,3.5)}">${txt(540,420,'МИХАЛЫЧ ОБИДИТСЯ 😤',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.4,model:'p911',col:'#E02020'})+manager({x:800,y:880,s:0.4,look:[0,4],mouth:'smile',id:'hb'});
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 22',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 21',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
