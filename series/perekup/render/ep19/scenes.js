// «ПЕРЕКУП С НУЛЯ» — серия 19: «Своя площадка»
const START=40015;
const EV=[];
function money(G){let v=START,d=null;for(const [t,dv] of EV){if(G>=t){const k=clamp((G-t)/0.6);v+=dv*(G>=t+0.6?1:k);if(G<t+1.4)d=[(dv>0?'+':'−')+Math.abs(dv).toLocaleString('ru-RU')+' €',clamp((G-t)/1.4)]}}return wallet(v,d)}
const W_=(G,extra='')=>money(G)+extra;
const stamp=(t,a,text,col='#FF5A4E',y=500,sz=90)=>{const k=prog(t,a,a+0.3);return `<g opacity="${k}" transform="translate(540,${y}) rotate(-5) scale(${lerp(1.5,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:12})}</g>`};
const panel=(y,text,bg,fg='#16131b',sz=72,rot=-4)=>`<g transform="translate(540,${y}) rotate(${rot})"><rect x="-450" y="-100" width="900" height="170" rx="30" fill="${bg}" ${OL(10)}/>${txt(0,25,text,{size:sz,weight:900,fill:fg})}</g>`;
// мигалка: красно-синий оверлей
const siren=(t,k=1)=>{const a=(Math.sin(t*14)>0);return `<rect x="-500" y="-100" width="2100" height="2300" fill="${a?'#FF2A2A':'#2A6AFF'}" opacity="${0.16*k}"/>`};
// кемпер: скорая + пристройки
function camper(x,y,s,st=3,t=0){let c=carHD({x,y,s,model:'sprinter',col:'#F4F4F0'});
 c+=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-600" y="-200" width="1180" height="46" fill="#2FA86A"/>`;
 if(st>=1)c+=`<rect x="-180" y="-460" width="340" height="40" rx="8" fill="#16131b" ${OL(6)}/><path d="M-160,-455 L-20,-455 M0,-455 L140,-455" stroke="#4FA3FF" stroke-width="6"/>`;
 if(st>=2)c+=`<path d="M-120,-330 L-60,-330 L-80,-250 L-140,-250Z M20,-330 L80,-330 L60,-250 L0,-250Z" fill="#E8C14E" ${OL(4)}/>`;
 if(st>=3)c+=`<path d="M60,-300 L330,-300 L360,-230 L30,-230Z" fill="#E8744A" ${OL(7)}/><path d="M60,-230 L60,-120 M330,-230 L330,-120" stroke="#5A5E66" stroke-width="8"/>`;
 if(st>=4)c+=`<g transform="translate(-560,-150)"><circle cx="0" cy="0" r="46" fill="none" stroke="#16131b" stroke-width="12"/><circle cx="110" cy="0" r="46" fill="none" stroke="#16131b" stroke-width="12"/><path d="M0,0 L55,-60 L110,0 M55,-60 L40,-60" stroke="#E8C14E" stroke-width="10" fill="none"/></g>`;
 return c+`</g>`}
function mannequin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="60" width="600" height="40" rx="14" fill="#8A8E98" ${OL(6)}/><rect x="-260" y="10" width="520" height="56" rx="24" fill="#E8D9B8" ${OL(6)}/><circle cx="-300" cy="-10" r="48" fill="#E8D9B8" ${OL(6)}/><path d="M-330,-30 L-270,-26" stroke="#16131b" stroke-width="8"/><circle cx="-312" cy="-14" r="6" fill="#16131b"/><circle cx="-288" cy="-14" r="6" fill="#16131b"/></g>`}
const monitor=(x,y,v,t)=>{let p='';for(let i=0;i<40;i++){const px=-150+i*7.5,ph=((i+t*14)%10);p+=(i?'L':'M')+px+','+(ph>8?-40:ph>7?30:0)}return `<g transform="translate(${x},${y})"><rect x="-190" y="-100" width="380" height="220" rx="24" fill="#16131b" ${OL(7)}/><path d="${p}" stroke="#5AE07A" stroke-width="6" fill="none"/>${txt(0,90,v+' ❤',{size:64,weight:900,fill:v>150?'#FF5A4E':'#5AE07A'})}</g>`};
const moose=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="150" ry="90" fill="#6A4A30" ${OL(8)}/><rect x="-110" y="50" width="30" height="130" fill="#5A3A24" ${OL(6)}/><rect x="80" y="50" width="30" height="130" fill="#5A3A24" ${OL(6)}/><ellipse cx="160" cy="-70" rx="60" ry="46" fill="#6A4A30" ${OL(8)}/><circle cx="178" cy="-80" r="8" fill="#16131b"/><path d="M130,-110 L90,-190 L130,-170 L120,-230 M170,-112 L210,-190 L180,-170 L200,-230" stroke="#C8A878" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-150,-10 q-20,${Math.sin(t*6)*10} -10,-30" stroke="#5A3A24" stroke-width="14" fill="none"/></g>`;
const phoneRing=(x,y,t,who)=>`<g transform="translate(${x},${y}) rotate(${Math.sin(t*30)*6})"><rect x="-70" y="-120" width="140" height="240" rx="26" fill="#16131b" ${OL(7)}/><rect x="-58" y="-104" width="116" height="170" rx="14" fill="#2A4A7A"/>${txt(0,10,'📞',{size:60})}${txt(0,100,who,{size:26,weight:900,fill:'#fff'})}</g>`;
const sign=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-420" y="-300" width="840" height="200" rx="30" fill="#16131b" ${OL(10)}/>${txt(0,-175,'ПЕРЕКУП С НУЛЯ',{size:96,weight:900,fill:'#E8C14E'})}${txt(0,-120,'АВТОПЛОЩАДКА',{size:46,weight:800,fill:'#fff'})}<rect x="-300" y="-100" width="40" height="300" fill="#5A5E66" ${OL(6)}/><rect x="260" y="-100" width="40" height="300" fill="#5A5E66" ${OL(6)}/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${-380+i*120},-300 l30,-60 l30,60" fill="${i%2?'#E8C14E':'#D8322C'}" ${OL(4)}/>`).join('')}</g>`;
seq([
[0,(t)=>{ if(t<3.3){const sh=Math.sin(t*90)*(t<0.3?16:2.5);return {svg:`<g transform="translate(${sh},0)">${BG('#2A2E3A')+phoneRing(300,1100,t,'Даня')+phoneRing(540,1050,t+0.3,'Бабушка')+phoneRing(780,1100,t+0.6,'Клиент')}</g>`,cam:{s:1.05+t*0.02,fx:540,fy:1100},fixed:W_(t)+panel(420,'40 015 € С НУЛЯ','#E8C14E','#16131b',74)+stamp(t,0.4,'ЗВОНЯТ ВСЕ СТАРЫЕ КЛИЕНТЫ 📞','#FF5A4E',700,56)}}
 return {svg:garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'tense',brow:-8,id:'h0'}),cam:{s:lerp(1.15,1.05,(t-3.3)/4),fx:540,fy:1200},fixed:W_(t)+stamp(t,3.6,'У КАЖДОГО ВОПРОС 😬','#E8C14E',560,72)}}],
[ln(2),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.25,who:'hero',look:[0,6],mouth:'smile',brow:-4,id:'h1'})+bills(540,1620,1.2,30,1.3);
 const k=prog(t,0.3,0.7);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.5),fx:540,fy:1200},fixed:W_(t+ln(2))+`<g opacity="${k}" transform="translate(540,500) rotate(-4) scale(${lerp(1.5,1,k)})"><rect x="-400" y="-90" width="800" height="160" rx="26" fill="#5AE07A" ${OL(10)}/>${txt(0,30,'СКЛАД ПУСТОЙ 😶',{size:66,weight:900,fill:'#16131b'})}</g>`}}],
[ln(3),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m1'})+cat(800,1700,0.55,t);
 let f=W_(t+ln(3));if(t>1.4)f+=stamp(t,1.4,'КОТ + СВАРКА + ДИВАН = АКТИВ 🛋️','#E8C14E',480,46);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.7),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>{ let s=forest()+moose(760,1500,0.9,t)+phoneRing(300,1200,t,'Даня');
 return {svg:s,cam:{s:lerp(1,1.05,t/5),fx:540,fy:1250},fixed:W_(t+ln(4))+stamp(t,0.3,'ЗВОНИТ ДАНЯ 🦌','#E8C14E',480,76)}}],
[ln(5),(t)=>{ let s=forest()+moose(790,1520,0.8,t)+person({x:300,y:1060,s:1.05,who:'boy',look:[14,4],turn:0.4,mouth:tk(t),brow:10,id:'d1'});
 let f=W_(t+ln(5))+stamp(t,0.3,'ЛОСЬ ВЕРНУЛСЯ! 🫎','#FF5A4E',480,70);if(t>2.6)f+=stamp(t,2.6,'ХОЧЕТ В ДОЛЮ 🤝','#5AE07A',620,64);
 return {svg:s,cam:{s:lerp(1,1.07,t/5),fx:500,fy:1150},fixed:f}}],
[ln(6),(t)=>{ let s=lot('#CFE3F2')+person({x:380,y:1150,s:1.1,who:'old',look:[14,4],turn:0.3,mouth:'smile',id:'g1'})+phoneRing(800,1150,t,'Бабушка');
 return {svg:s,cam:{s:lerp(1,1.06,t/2.5),fx:540,fy:1150},fixed:W_(t+ln(6))+stamp(t,0.2,'ЗВОНИТ БАБУШКА 🍲','#E8C14E',480,70)}}],
[ln(7),(t)=>{ let s=lot('#CFE3F2')+schoolBus(790,1560,0.5)+person({x:340,y:1090,s:1.15,who:'old',look:[14,4],turn:0.3,mouth:tk(t),brow:-4,id:'g2'});
 let f=W_(t+ln(7))+stamp(t,0.3,'ОЧЕРЕДЬ ДО РЫНКА 👥','#E8C14E',480,66);if(t>2.4)f+=stamp(t,2.4,'ДАЙТЕ 3 АВТОБУСА 🚌🚌🚌','#5AE07A',620,52);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.6),fx:500,fy:1150},fixed:f}}],
[ln(8),(t)=>{ let s=BG('#2A2E3A')+phoneRing(540,1150,t,'Клиент')+`<g transform="translate(540,1520)"><rect x="-130" y="-100" width="260" height="190" rx="14" fill="#F4F1E8" ${OL(6)}/>${txt(0,10,'2',{size:120,weight:900,fill:'#D8322C'})}${txt(0,70,'дневник',{size:34,weight:800,fill:'#16131b'})}</g>`;
 return {svg:s,cam:{s:lerp(1,1.06,t/2.7),fx:540,fy:1250},fixed:W_(t+ln(8))+stamp(t,0.2,'ТОТ С ДНЕВНИКОМ 📒','#E8C14E',480,70)}}],
[ln(9),(t)=>{ let s=mountains()+rich({x:320,y:1060,s:1.05,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'r1'})+bills(790,1560,0.9,26,1.2);
 let f=W_(t+ln(9))+stamp(t,0.3,'«ПРОДАЙ ЧТО-НИБУДЬ!» 💸','#FF5A4E',480,64);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.2),fx:500,fy:1150},fixed:f}}],
[ln(10),(t)=>{ let s=garage()+`<rect x="100" y="1250" width="880" height="400" fill="#4A4E58" opacity=".6"/>${[0,1,2,3].map(i=>`<rect x="${160+i*210}" y="1280" width="170" height="320" fill="none" stroke="#9AA3B5" stroke-width="8" stroke-dasharray="20 14"/>`).join('')}`+cat(540,1560,0.7,t)+person({x:300,y:1100,s:0.9,who:'hero',look:[10,10],mouth:'flat',brow:6,id:'h2'});
 return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:1250},fixed:W_(t+ln(10))+stamp(t,0.4,'НИ ОДНОЙ МАШИНЫ 🚫','#FF5A4E',460,76)+(t>3.2?stamp(t,3.2,'КОТ ГРУСТИТ 😿','#E8C14E',620,64):'')}}],
[ln(11),(t)=>{ let s=garage()+mikh({x:330,y:1050,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-6,id:'m2'})+bills(800,1580,0.9,22,1.2);
 let f=W_(t+ln(11))+stamp(t,0.3,'ДЕНЬГИ ДОЛЖНЫ РАБОТАТЬ 💪','#5AE07A',480,56);
 return {svg:s,cam:{s:lerp(1,1.07,t/5.5),fx:500,fy:1150},fixed:f}}],
[ln(12),(t)=>{ let s=garage()+person({x:540,y:1200,s:1.2,who:'hero',look:[0,6],mouth:'tense',brow:-8,id:'h3'})+bills(540,1640,1.0,26,1.2);
 let f=W_(t+ln(12))+priceTag(540,420,'площадка 25 000 €','#FF5A4E',-4,0.9)+(t>2.4?priceTag(540,580,'машины 15 015 €','#5AE07A',3,0.9):'');
 return {svg:s,cam:{s:lerp(1,1.06,t/5.8),fx:540,fy:1200},fixed:f}}],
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
const CA=['A','Покупать дальше','аукцион',['быстрые деньги','40 015 € работают'],['каждая сделка — лотерея 🎰','Михалыч не молодеет'],'#4FA3FF'];
const CB=['Б','Своя площадка','25 000 €',['постоянный доход','свой бренд'],['аренда, налоги, менеджеры','Михалыч — директор 😬'],'#FF8A3A'];
function schoolBus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-480" y="-340" width="960" height="270" rx="40" fill="#F2B21E" ${OL(10)}/><rect x="-480" y="-130" width="960" height="40" fill="#16131b"/>${[0,1,2,3,4].map(i=>`<rect x="${-420+i*150}" y="-300" width="110" height="90" rx="10" fill="#6FA8D8" ${OL(5)}/>`).join('')}<rect x="360" y="-300" width="90" height="170" rx="10" fill="#6FA8D8" ${OL(5)}/>${[-260,260].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#9AA3B5"/>`).join('')}${txt(-100,-170,'SCHOOL BUS',{size:50,weight:900,fill:'#16131b'})}</g>`}
function volga(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-480,-80 L-480,-210 Q-470,-250 -420,-250 L-250,-262 L-150,-390 L190,-390 L300,-262 L440,-250 Q490,-240 490,-200 L490,-80Z" fill="#101014" ${OL(10)}/><path d="M-130,-368 L-100,-270 L-260,-262 L-160,-368Z M-70,-368 L170,-368 L260,-270 L-50,-270Z" fill="#6FA8D8" ${OL(5)}/>${[-300,300].map(wx=>`<circle cx="${wx}" cy="-70" r="62" fill="#1C1C21" ${OL(8)}/><circle cx="${wx}" cy="-70" r="28" fill="#C8CCD4"/>`).join('')}<rect x="470" y="-200" width="30" height="26" fill="#F4F1E8"/><rect x="-495" y="-200" width="26" height="26" fill="#D8322C"/></g>`}
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:300,y:1000,s:0.4,model:'bentley',col:'#2A4A3A'})+carHD({x:800,y:1000,s:0.4,model:'tesla',col:'#C62828'})+carHD({x:540,y:1150,s:0.45,model:'prius',col:'#7A8AA8'});if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${txt(540,330,'🔨 АУКЦИОН КАЖДУЮ НЕДЕЛЮ',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=sign(540,1120,0.9,t);if(t>3.8)s+=`<g opacity="${prog(t,3.8,4.1)}">${txt(540,330,'🏢 МИХАЛЫЧ — ДИРЕКТОР',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.36,model:'bentley',col:'#2A4A3A'})+sign(800,980,0.38,t);
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 20',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 19',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
