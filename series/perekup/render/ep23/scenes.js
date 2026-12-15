// «ПЕРЕКУП С НУЛЯ» — серия 23: «Рахал»
const START=60015;
const EV=[[ln(3)+1.6,-20000],[ln(3)+3.2,-5000]];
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


const cafeBG=(t)=>BG('#3A2A22')+`<rect x="-500" y="1250" width="2100" height="1000" fill="#5A3E2E"/><rect x="60" y="560" width="300" height="260" rx="14" fill="#2A1E18" ${OL(6)}/><rect x="720" y="520" width="280" height="300" rx="14" fill="#2A1E18" ${OL(6)}/>${[0,1,2].map(i=>`<circle cx="${210}" cy="${620+i*70}" r="16" fill="#E8C14E" opacity=".6"/>`).join('')}<path d="M0,1250 L1080,1250" stroke="#2A1E18" stroke-width="14"/><circle cx="540" cy="260" r="${180+6*Math.sin(t*3)}" fill="#FFD27A" opacity=".10"/>`;
const signR=(x,y,s,off)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-380" y="-130" width="760" height="200" rx="34" fill="#16131b" ${OL(10)}/>${off?'':txt(0,40,'☕ РАХАЛ',{size:130,weight:900,fill:'#FFD27A'})}</g>`;
const cup=(x,y,s,t)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-70 L60,-70 L44,70 L-44,70Z" fill="#fff" ${OL(6)}/><path d="M60,-40 Q110,-30 92,20 Q80,40 52,30" fill="none" stroke="#16131b" stroke-width="10"/>${[0,1].map(i=>`<path d="M${-20+i*40},-90 Q${-40+i*40+Math.sin(t*4+i)*8},-130 ${-20+i*40},-170" stroke="#fff" stroke-width="8" fill="none" opacity=".6"/>`).join('')}</g>`;
const phoneR=(x,y,t)=>`<g transform="translate(${x},${y}) rotate(${Math.sin(t*30)*6})"><rect x="-80" y="-140" width="160" height="280" rx="30" fill="#16131b" ${OL(7)}/><rect x="-66" y="-122" width="132" height="200" rx="14" fill="#2A6AFF"/>${txt(0,-10,'БОСС',{size:44,weight:900,fill:'#fff'})}<circle cx="0" cy="105" r="18" fill="#FF3A3A"/></g>`;
function mamut(o){let s=person({...o,who:'hero'});
 s+=_wrap(o,`<path d="M-215,790 L-200,360 Q-120,262 -40,252 L40,252 Q120,262 200,360 L215,790Z" fill="#8A5A38" ${OL()}/><path d="M-60,252 L-30,470 L60,252Z" fill="#16131b" opacity=".18"/><rect x="-120" y="470" width="240" height="190" rx="14" fill="#A8744A" ${OL(6)}/>${txt(0,590,'РАХАЛ',{size:56,weight:900,fill:'#F4F1E8'})}<path d="M-120,300 L-100,262 M120,300 L100,262" stroke="#6A4328" stroke-width="16"/>`);
 return s}
const queue=(x,y,n)=>Array.from({length:n},(_,i)=>`<g transform="translate(${x+i*95},${y})"><circle cx="0" cy="-70" r="34" fill="#E8B88A" ${OL(5)}/><rect x="-36" y="-36" width="72" height="150" rx="30" fill="${['#4A7AB8','#B84A4A','#4AB87A','#B8A04A','#8A4AB8'][i%5]}" ${OL(5)}/></g>`).join('');
seq([
[0,(t)=>{ const k=prog(t,0.2,0.5);return {svg:cafeBG(t)+signR(540,980,0.8)+mamut({x:540,y:1500,s:0.8,look:[0,6],mouth:'tense',brow:-9,id:'h0'})+(t>5?phoneR(900,1150,t):''),cam:{s:lerp(1.12,1.0,t/8),fx:540,fy:1150},fixed:W_(t)+`<g opacity="${k}" transform="translate(540,300) rotate(-4) scale(${lerp(1.6,1,k)})"><rect x="-480" y="-100" width="960" height="190" rx="30" fill="#16131b" ${OL(10)}/>${txt(0,40,'БРОСАЛ ВСЁ РАДИ МЕЧТЫ?',{size:60,weight:900,fill:'#FFD27A'})}</g>`+(t>2.2?stamp(t,2.2,'ПРОДАЛ РЫНОК → ОТКРЫЛ КАФЕ ☕','#5AE07A',520,46):'')+(t>5.2?stamp(t,5.2,'«ЗАКРЫВАЙСЯ, ИЛИ ПОЖАЛЕЕШЬ» 📞','#FF5A4E',640,44):'')}}],
[ln(2),(t)=>({svg:cafeBG(t)+signR(540,900,0.9)+mamut({x:540,y:1450,s:0.95,look:[14,4],mouth:tk(t),brow:-2,id:'h1'}),cam:{s:lerp(1,1.06,t/5.5),fx:540,fy:1150},fixed:W_(t+ln(2))+stamp(t,0.5,'МАМУТ 😎','#E8C14E',420,76)+(t>2.4?stamp(t,2.4,'КАФЕ «РАХАЛ» В ЦЕНТРЕ','#FFD27A',560,54):'')})],
[ln(3),(t)=>({svg:cafeBG(t)+cup(300,1450,1.2,t)+bills(760,1600,1.0,26,1.2),cam:{s:lerp(1,1.06,t/6),fx:540,fy:1300},fixed:W_(t+ln(3))+stamp(t,1.0,'АРЕНДА + РЕМОНТ 🔧','#FF5A4E',470,58)+(t>3?stamp(t,3,'КОФЕМАШИНА ☕','#FF5A4E',610,58):'')})],
[ln(4),(t)=>({svg:cafeBG(t)+mikhSuit({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:8,id:'m1'})+cat(800,1700,0.5,t),cam:{s:lerp(1,1.07,t/5),fx:500,fy:1150},fixed:W_(t+ln(4))+stamp(t,0.5,'НАПРОТИВ БОССА! 😱','#E8C14E',470,66)})],
[ln(5),(t)=>({svg:BG('#BFD3E6')+`<rect x="-500" y="1150" width="2100" height="1000" fill="#7A7E88"/><rect x="40" y="560" width="1000" height="520" rx="20" fill="#8A3A2A" ${OL(8)}/><rect x="90" y="620" width="900" height="130" rx="14" fill="#16131b"/>${txt(540,715,'КОФЕ БОСС',{size:96,weight:900,fill:'#E8C14E'})}`+queue(80,1200,10)+cat(900,1700,0.45,t),cam:{s:lerp(1,1.05,t/5.5),fx:540,fy:1100},fixed:W_(t+ln(5))+stamp(t,0.3,'ОЧЕРЕДЬ ДО УГЛА 👥','#E8C14E',460,58)+(t>3.4?stamp(t,3.4,'У НАС: 0 ГОСТЕЙ 🦗','#FF5A4E',610,56):'')})],
[ln(6),(t)=>({svg:BG('#BFD3E6')+`<rect x="-500" y="1150" width="2100" height="1000" fill="#7A7E88"/>`+rich({x:330,y:1060,s:1.2,look:[14,4],turn:0.4,mouth:tk(t),brow:-12,id:'b1'})+signR(800,1500,0.45,false),cam:{s:lerp(1,1.08,t/4.8),fx:500,fy:1100},fixed:W_(t+ln(6))+stamp(t,0.3,'БОСС 😡','#FF5A4E',450,76)+(t>1.8?stamp(t,1.8,'«ЭТО МОЯ УЛИЦА»','#E8C14E',600,56):'')})],
[ln(7),(t)=>{ const off=t<2.6; return {svg:cafeBG(t)+signR(540,900,0.9,off)+(t>4.4?`<rect x="-500" y="-100" width="2100" height="2300" fill="#000" opacity="0.5"/>`:'')+mamut({x:540,y:1500,s:0.8,look:[0,6],mouth:'tense',brow:-9,id:'h2'}),cam:{s:lerp(1,1.06,t/6.5),fx:540,fy:1150},fixed:W_(t+ln(7))+stamp(t,0.4,'ВЫВЕСКА ПРОПАЛА 🪧','#FF5A4E',420,60)+(t>2.6?stamp(t,2.6,'ВОДА 🚰 → СВЕТ 💡','#FF5A4E',560,56):'')+(t>5?stamp(t,5,'БОСС РАЗДАЁТ КОФЕ ☕','#E8C14E',700,52):'')}}],
[ln(8),(t)=>({svg:cafeBG(t)+mikhSuit({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:10,id:'m2'}),cam:{s:lerp(1,1.08,t/2.6),fx:500,fy:1150},fixed:W_(t+ln(8))+stamp(t,0.2,'ГОСТЕЙ НЕТ 😰','#E8C14E',470,64)})],
[ln(9),(t)=>({svg:cafeBG(t)+signR(540,880,0.8)+queue(80,1360,Math.min(9,2+Math.floor(t*1.4)))+mamut({x:540,y:1250,s:0.6,look:[0,4],mouth:'smile',id:'h3'}),cam:{s:lerp(1,1.05,t/7),fx:540,fy:1150},fixed:W_(t+ln(9))+stamp(t,0.3,'КОФЕ — 1 € ☕','#5AE07A',420,66)+(t>2.2?stamp(t,2.2,'ФИРМЕННЫЙ ТОРТ 🍰','#E8C14E',560,56):'')+(t>4.4?stamp(t,4.4,'ГОСТИ ИДУТ К НАМ! 🎉','#5AE07A',700,54):'')})],
[ln(10),(t)=>({svg:BG('#BFD3E6')+rich({x:540,y:1100,s:1.3,look:[0,4],mouth:tk(t),brow:-12,id:'b2'})+`<g transform="translate(540,1740) rotate(-4) scale(.8)"><rect x="-300" y="-110" width="600" height="220" rx="12" fill="#F4F1E8" ${OL(7)}/>${txt(0,-20,'ДОГОВОР АРЕНДЫ',{size:48,weight:900,fill:'#16131b'})}${txt(0,50,'× 5 С 1-ГО ЧИСЛА',{size:54,weight:900,fill:'#C62828'})}</g>`,cam:{s:lerp(1,1.08,t/5),fx:540,fy:1200},fixed:W_(t+ln(10))+stamp(t,0.3,'БОСС КУПИЛ ЗДАНИЕ 🏢','#FF5A4E',450,60)+(t>3?stamp(t,3,'АРЕНДА ×5 😱','#FF5A4E',600,66):'')})],
[ln(11),(t)=>choice(t,'A',ln(11))],
[ln(12),(t)=>choice(t,'B',ln(12))],
[ln(13),(t)=>choice(t,'AB',ln(13))]
]);
function choice(t,mode,t0){
 const G=t+t0;let s=cafeBG(t);
 const card=(x,y,letter,title,price,pros,cons,col,op)=>{let q=`<g transform="translate(${x},${y})" opacity="${op}"><rect x="-500" y="-60" width="1000" height="${120+(pros.length+cons.length)*68}" rx="30" fill="#16131b" opacity=".88" ${OL(6)}/>`;
  q+=`<circle cx="-420" cy="0" r="56" fill="${col}" ${OL(6)}/>`+txt(-420,26,letter,{size:72,weight:900,fill:'#16131b'});
  q+=txt(-340,22,title,{size:46,weight:900,anchor:'start'})+txt(470,22,price,{size:50,weight:900,fill:'#E8C14E',anchor:'end'});
  pros.forEach((p,i)=>q+=txt(-440,110+i*68,'✓ '+p,{size:44,weight:800,fill:'#5AE07A',anchor:'start'}));
  cons.forEach((p,i)=>q+=txt(-440,110+(pros.length+i)*68,'✗ '+p,{size:44,weight:800,fill:'#FF6A5A',anchor:'start'}));return q+`</g>`};
 if(mode==='A'){s+=bills(540,1000,1.3,34,1.3)+rich({x:850,y:800,s:0.5,look:[-10,4],mouth:'smile',id:'bA'});
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,'А','Продать Рахал','100 000 €',['быстро и богато','спокойная жизнь'],['мечта умирает','Босс побеждает'],'#4FA3FF',prog(t,0.3,0.7)),noSubs:true}}
 if(mode==='B'){s+=cup(250,950,1.3,t)+cup(540,950,1.3,t+1)+cup(830,950,1.3,t+2)+txt(540,620,'☕ БЕСПЛАТНО ВСЕМ',{size:70,weight:900,fill:'#E8C14E',stroke:'#000',sw:10});
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,'Б','Кофейная война','риск',['вся улица за нас','Босс нервничает'],['аренда ×5 душит','деньги горят 🔥'],'#FF8A3A',prog(t,0.3,0.7)),noSubs:true}}
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12})+bills(290,900,0.6,22,1.2)+cup(800,900,0.9,t);
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что бы ты сделал на месте Мамута?',{size:44,weight:800,stroke:'#000',sw:8})}${txt(0,70,'продолжение — в серии 24',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'РАХАЛ · серия 23',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
