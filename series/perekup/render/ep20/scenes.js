// «ПЕРЕКУП С НУЛЯ» — серия 20: «Своя площадка — открытие»
const START=40015;
const EV=[[ln(2)+2.5,-25000],[ln(3)+3.0,-500],[ln(6)+0.8,-9000],[ln(11)+2.5,+14500]];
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
seq([
[0,(t)=>{ const k=prog(t,0.3,0.7);return {svg:lot('#CFE3F2')+sign(540,1080,0.85,t)+person({x:230,y:1300,s:0.8,who:'hero',look:[14,4],turn:0.3,mouth:tk(t),brow:-6,id:'h0'}),cam:{s:lerp(1.12,1.0,t/6),fx:540,fy:1050},fixed:W_(t)+counter(0,'#FF5A4E')+stamp(t,2.4,'ОТКРЫТИЕ ЧЕРЕЗ ЧАС ⏰','#E8C14E',560,60)}}],
[ln(2),(t)=>{ let s=lot('#CFE3F2')+sign(540,1000,0.7,t)+person({x:540,y:1350,s:0.95,who:'hero',look:[0,6],mouth:tk(t),brow:-4,id:'h1'})+bills(540,1700,1.0,26,1.2);
 return {svg:s,cam:{s:lerp(1,1.06,t/6),fx:540,fy:1150},fixed:W_(t+ln(2))+stamp(t,1.2,'АРЕНДА + ВЫВЕСКА 🏢','#FF5A4E',470,62)}}],
[ln(3),(t)=>{ let s=lot('#CFE3F2')+mikh({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m1'})+plaque(790,1250,1.0,false)+cat(800,1700,0.5,t);
 let f=W_(t+ln(3));if(t>1.2)f+=stamp(t,1.2,'ЗОЛОТАЯ ТАБЛИЧКА 🏅','#E8C14E',470,62);
 return {svg:s,cam:{s:lerp(1,1.07,t/6),fx:500,fy:1150},fixed:f}}],
[ln(4),(t)=>({svg:lot('#CFE3F2')+person({x:540,y:1250,s:1.1,who:'hero',look:[0,6],mouth:'tense',brow:-9,id:'h2'}),cam:{s:lerp(1,1.07,t/4.5),fx:540,fy:1150},fixed:W_(t+ln(4))+counter(0,'#FF5A4E')+stamp(t,1.4,'СРОЧНО НА АУКЦИОН 🔨','#E8C14E',620,60)})],
[ln(5),(t)=>{ let s=yard()+seller({x:330,y:1080,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:2,id:'s1'})+carHD({x:800,y:1250,s:0.3,model:'mini',col:'#C62828'})+carHD({x:800,y:1420,s:0.3,model:'prius',col:'#7A8AA8'})+carHD({x:800,y:1590,s:0.3,model:'a4',col:'#2A4A8A'});
 let f=W_(t+ln(5))+priceTag(540,430,'3 машины 9 000 €','#5AE07A',-3,0.9);if(t>2.6)f+=stamp(t,2.6,'ФИАТ БЕЗ МОТОРА 🙃','#FF5A4E',600,54);
 return {svg:s,cam:{s:lerp(1,1.07,t/4.8),fx:500,fy:1200},fixed:f}}],
[ln(6),(t)=>{ const dx=lerp(1300,0,prog(t,0,2.2));let s=lot('#CFE3F2')+sign(540,900,0.5,t)+`<g transform="translate(${dx},0)">`+carHD({x:300,y:1400,s:0.36,model:'mini',col:'#C62828'})+carHD({x:640,y:1500,s:0.36,model:'prius',col:'#7A8AA8'})+carHD({x:900,y:1380,s:0.36,model:'a4',col:'#2A4A8A'})+`</g>`;
 return {svg:s,cam:{s:1.02,fx:540,fy:1150},fixed:W_(t+ln(6))+counter(t>2.2?3:0,t>2.2?'#5AE07A':'#FF5A4E')+stamp(t,2.6,'ДО ОТКРЫТИЯ 20 МИНУТ ⏱️','#E8C14E',560,54)}}],
[ln(7),(t)=>{ let s=lot('#CFE3F2')+sign(540,900,0.5,t)+ribbon(540,1260,440,t>3.2)+balloons(150,900,t)+balloons(930,900,t+1)+cat(540,1560,0.6,t)+person({x:250,y:1330,s:0.7,who:'hero',look:[14,4],mouth:'smile',id:'h3'});
 return {svg:s,cam:{s:lerp(1,1.06,t/4.5),fx:540,fy:1150},fixed:W_(t+ln(7))+stamp(t,0.4,'КОТ С НОЖНИЦАМИ ✂️','#E8C14E',470,60)+(t>2.4?stamp(t,2.4,'МЭР ОПАЗДЫВАЕТ 🎩','#FF5A4E',620,56):'')}}],
[ln(8),(t)=>{ let s=lot('#CFE3F2')+seller({x:360,y:1080,s:1.15,look:[14,4],turn:0.4,mouth:tk(t),brow:-12,id:'s2',mod:{cap:'#7A2A2A'}});
 return {svg:s,cam:{s:lerp(1,1.08,t/4),fx:500,fy:1100},fixed:W_(t+ln(8))+stamp(t,0.3,'КОНКУРЕНТ 😡','#FF5A4E',470,68)+(t>2?stamp(t,2,'«ЭТО МОЯ УЛИЦА!»','#E8C14E',620,58):'')}}],
[ln(9),(t)=>{ let s=lot('#CFE3F2')+cop({x:330,y:1080,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:-4,id:'c1'})+person({x:800,y:1250,s:0.7,who:'hero',look:[-14,4],mouth:'tense',brow:-8,id:'h4'})+siren(t,1);
 return {svg:s,cam:{s:lerp(1,1.07,t/3),fx:500,fy:1150},fixed:W_(t+ln(9))+stamp(t,0.3,'ПРОВЕРКА 🚔','#FF5A4E',470,72)}}],
[ln(10),(t)=>{ const fl=t>2.2; let s=lot('#CFE3F2')+mikh({x:330,y:1090,s:1.1,look:[14,4],turn:0.4,mouth:tk(t),brow:6,id:'m2'})+plaque(790,1420,1.0,fl)+cop({x:860,y:1000,s:0.45,look:[-14,4],mouth:'flat',id:'c2'});
 return {svg:s,cam:{s:lerp(1,1.07,t/5),fx:500,fy:1150},fixed:W_(t+ln(10))+stamp(t,0.3,'РАЗРЕШЕНИЕ У МИХАЛЫЧА 📜','#E8C14E',470,52)+(fl?stamp(t,2.2,'С ОБРАТНОЙ СТОРОНЫ 🔄','#5AE07A',620,52):'')}}],
[ln(11),(t)=>{ let s=lot('#CFE3F2')+sign(540,900,0.5,t)+person({x:260,y:1330,s:0.8,who:'hero',look:[14,4],mouth:'smile',brow:-2,id:'h5'})+bills(700,1620,1.1,30,1.3)+balloons(900,900,t);
 return {svg:s,cam:{s:lerp(1,1.06,t/6),fx:540,fy:1150},fixed:W_(t+ln(11))+counter(0,'#5AE07A')+stamp(t,0.4,'ВСЁ ПРОДАНО! 🎉','#5AE07A',560,66)}}],
[ln(12),(t)=>{ let s=lot('#CFE3F2')+sign(540,950,0.75,t)+person({x:260,y:1330,s:0.8,who:'hero',look:[14,4],mouth:'smile',brow:-2,id:'h6'})+cat(800,1560,0.6,t)+plaque(800,1380,0.6,false);
 return {svg:s,cam:{s:lerp(1,1.06,t/6.5),fx:540,fy:1150},fixed:W_(t+ln(12))+stamp(t,1.0,'КОТ-ДИРЕКТОР 😼','#E8C14E',470,62)}}],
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
const CA=['A','Премиум-салон','Бентли',['богатый клиент','большая маржа'],['дорого','мало заходит народа'],'#4FA3FF'];
const CB=['Б','Вторая площадка','2 точки',['клиентов больше','двойной оборот'],['Михалыч не раздвоится 😬','двойная аренда'],'#FF8A3A'];
function choice(t,mode,t0){
 const G=t+t0;let s=lot('#CFE3F2');
 if(mode==='A'){s+=carHD({x:300,y:1000,s:0.4,model:'bentley',col:'#2A4A3A'})+carHD({x:800,y:1000,s:0.4,model:'tesla',col:'#C62828'})+carHD({x:540,y:1150,s:0.45,model:'prius',col:'#7A8AA8'});if(t>3.6)s+=`<g opacity="${prog(t,3.6,3.9)}">${txt(540,330,'🔨 АУКЦИОН КАЖДУЮ НЕДЕЛЮ',{size:62,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CA.slice(0,5),CA[5],prog(t,0.3,0.7),1),noSubs:true}}
 if(mode==='B'){s+=sign(300,1000,0.45,t)+sign(780,1000,0.45,t)+`<path d="M420,1100 L660,1100" stroke="#E8C14E" stroke-width="10" stroke-dasharray="24 16"/>`+txt(540,1170,'ДРУГОЙ КОНЕЦ ГОРОДА',{size:48,weight:900,fill:'#E8C14E',stroke:'#000',sw:8});if(t>3.8)s+=`<g opacity="${prog(t,3.8,4.1)}">${txt(540,330,'🏢 МИХАЛЫЧ НЕ РАЗДВОИТСЯ',{size:66,weight:900,fill:'#E8C14E',stroke:'#000',sw:10})}</g>`;
  return {svg:s,cam:{s:lerp(1,1.05,t/6.5),fx:540,fy:960},fixed:W_(G)+card(540,1300,...CB.slice(0,5),CB[5],prog(t,0.3,0.7),1),noSubs:true}}
 s+=carHD({x:285,y:900,s:0.36,model:'bentley',col:'#2A4A3A'})+sign(800,980,0.38,t);
 s+=`<g transform="translate(${-300+((t*260)%1700)},0)">${cat(0,1560,0.4,t)}</g>`;
 s+=txt(290,640,'А',{size:120,weight:900,fill:'#4FA3FF',stroke:'#000',sw:12})+txt(790,640,'Б',{size:120,weight:900,fill:'#FF8A3A',stroke:'#000',sw:12});
 const pulse=1+0.04*Math.sin(t*6);
 let f=W_(G)+`<g transform="translate(540,1160) scale(${pulse})"><rect x="-470" y="-90" width="940" height="160" rx="30" fill="#E8C14E" ${OL(10)}/>${txt(0,22,'А или Б? ПИШИ В КОММЕНТЫ',{size:54,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(540,1420)">${txt(0,0,'Что выберет большинство —',{size:46,weight:800,stroke:'#000',sw:8})}${txt(0,70,'берём в серии 21',{size:46,weight:800,fill:'#E8C14E',stroke:'#000',sw:8})}</g>`;
 f+=`<g transform="translate(940,1650)"><path d="M-70,-50 Q-70,-90 -30,-90 L50,-90 Q90,-90 90,-50 L90,10 Q90,50 50,50 L-10,50 L-50,90 L-40,50 Q-70,50 -70,10Z" fill="#fff" ${OL(7)}/>${[0,1,2].map(i=>`<circle cx="${-25+i*30}" cy="-20" r="9" fill="#16131b"/>`).join('')}</g>`;
 f+=`<g opacity="${prog(t,0.2,0.6)}">${txt(540,1820,'ПЕРЕКУП С НУЛЯ · серия 20',{size:36,weight:800,fill:'#9AA3B5'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
}
