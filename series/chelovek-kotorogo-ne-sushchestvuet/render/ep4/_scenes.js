// ---------- СЕРИЯ 4: «ОДИН ДЕНЬ» ----------
const scenes=[];function S(a,b,fn){scenes.push({a,b,fn})}

// Лев в одежде Марка (с нарисованным шрамом, но без щетины)
function levAsMark(o){return mark({...o,lev:true}).replace(/fill="#2B2E35"/g,`fill="${C.mustard}"`).replace(/fill="#1F2228"/g,`fill="${C.mustardD}"`).replace(/fill="#1F4E5A"/g,`fill="${C.tee}"`)
 +(o.scar===false?'':`<g transform="translate(${o.x},${o.y}) rotate(${o.rot||0}) scale(${o.s||1})"><path d="M${48+(o.turn||0)*23},152 L${68+(o.turn||0)*23},136" stroke="#E9B89A" stroke-width="6" stroke-linecap="round"/></g>`)}
// Марк в парке Льва
function markInParka(o){return mark(o).replace(/#D9A43B/g,'#2B2E35').replace(/#B8862C/g,'#1F2228').replace(/#454B57/g,'#1F4E5A').replace(/#F4E6C4/g,'#2B2E35')}

function markKitchen(t){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#3E5A5A"/>`;
 s+=`<rect x="60" y="160" width="420" height="440" fill="#0C1430" ${OL()}/><path d="M270,160 L270,600 M60,380 L480,380" stroke="${K}" stroke-width="9"/>`;
 s+=`<rect x="580" y="120" width="480" height="320" fill="#6B8A84" ${OL()}/><path d="M820,120 L820,440" stroke="${K}" stroke-width="7"/><circle cx="790" cy="290" r="10" fill="#C9A44A"/><circle cx="850" cy="290" r="10" fill="#C9A44A"/>`;
 s+=`<rect x="-400" y="1250" width="1900" height="1200" fill="#5A4636" ${OL()}/>`;
 return s;
}
function mug(x,y,s,black,steam,t){
 let r=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-140" width="160" height="150" rx="18" fill="#F4F1E8" ${OL(8)}/><path d="M80,-110 Q140,-70 80,-30" fill="none" ${OL(10)}/><ellipse cx="0" cy="-138" rx="76" ry="18" fill="${black?'#1A0F08':'#B07A4A'}" ${OL(6)}/>`;
 if(steam)for(let i=0;i<3;i++)r+=`<path d="M${-30+i*30},-170 q${12*Math.sin(t*3+i)},-30 0,-60 q${-12*Math.sin(t*3+i)},-30 0,-60" fill="none" stroke="#E8EEF8" stroke-width="8" stroke-linecap="round" opacity="${0.5+0.3*Math.sin(t*2+i)}"/>`;
 return r+`</g>`;
}
function pierNight(){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#0E1A33"/>`;
 s+=`<circle cx="760" cy="420" r="150" fill="#E8EEF8"/><circle cx="760" cy="420" r="230" fill="#E8EEF8" opacity=".12"/>`;
 for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+40)*700}" r="${2+rnd(i+80)*3}" fill="#fff" opacity="${0.4+rnd(i+9)*0.5}"/>`;
 s+=`<path d="M-400,1050 L1500,1050 L1500,2400 L-400,2400Z" fill="#13284A"/>`;
 s+=`<path d="M-400,1050 Q100,1010 400,1050 T1500,1040" fill="#1B2F22" ${OL(6)}/>`;
 for(let i=0;i<12;i++)s+=`<path d="M${-300+i*120},${1150+i%4*70} q60,-14 120,0" stroke="#5A7FB0" stroke-width="6" fill="none"/>`;
 s+=`<ellipse cx="760" cy="1300" rx="60" ry="300" fill="#E8EEF8" opacity=".15"/>`;
 s+=`<path d="M380,1100 L700,1100 L1100,2400 L-100,2400Z" fill="#5A4030" ${OL(8)}/>`;
 for(let i=0;i<10;i++){const y=1100+Math.pow(i/10,1.5)*1300;const w=lerp(320,1200,(y-1100)/1300);s+=`<path d="M${540-w/2},${y} L${540+w/2},${y}" stroke="#3E2A1E" stroke-width="7"/>`}
 for(const x of [-200,0,1080,1280])s+=`<path d="M${x},1000 q20,-200 10,-320 M${x+30},1000 q-10,-180 20,-280" stroke="#2C4A2C" stroke-width="12" fill="none"/>`;
 return s;
}
function cake(x,y,s,cut,t){
 let r=`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="120" rx="300" ry="60" fill="#E9ECF1" ${OL()}/>`;
 r+=`<path d="M-230,-40 L-230,90 A230,50 0 0 0 230,90 L230,-40Z" fill="#F2D3A8" ${OL()}/><ellipse cx="0" cy="-40" rx="230" ry="50" fill="#F7E7D6" ${OL()}/>`;
 r+=`<path d="M-230,10 Q-180,40 -130,10 Q-80,40 -30,10 Q20,40 70,10 Q120,40 170,10 Q210,35 230,10" fill="none" stroke="#E58A93" stroke-width="12"/>`;
 for(let i=0;i<5;i++){const cx=-120+i*60;r+=`<rect x="${cx-8}" y="-120" width="16" height="70" fill="${['#8EC5FF','#F2C443','#E58A93','#8EC5FF','#F2C443'][i]}" ${OL(4)}/><ellipse cx="${cx}" cy="${-140+Math.sin(t*12+i)*3}" rx="11" ry="20" fill="#FFB84A"/>`}
 if(cut)r+=`<path d="M40,-40 L120,-70 L120,60 L40,90Z" fill="#E6B98A" ${OL(5)}/>`;
 return r+`</g>`;
}
function knifeHand(t){ // левая рука с ножом режет торт
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#F3E3A2"/><rect x="-400" y="1300" width="1900" height="1200" fill="#B5764A" ${OL()}/>`+cake(540,1200,1.6,true,t);
 const dy=Math.sin(t*6)*25;
 s+=limb(1400,700,1000,700,760,880+dy,C.mustard,110);
 s+=`<g transform="translate(700,${930+dy}) rotate(-60)"><rect x="-20" y="-40" width="40" height="120" rx="12" fill="#3A2A20" ${OL(6)}/><path d="M-16,80 L16,80 L8,330 L-16,320Z" fill="#D8DEE6" ${OL(6)}/></g>`;
 s+=`<ellipse cx="740" cy="${890+dy}" rx="70" ry="58" fill="${C.skin}" ${OL()}/>`;
 s+=txt(220,560,'ЛЕВАЯ',{size:70,weight:900,fill:'#FF5A4E',stroke:'#000',sw:10,extra:'transform="rotate(-8 220 560)" opacity="'+prog(t,0.4,0.7)+'"'});
 return s;
}

// 1. Крючок: пустая кухня, тёплый кофе без сахара
S(0,1.7,t=>{
 let s=markKitchen(t)+mug(560,1240,1.1,true,true,t);
 s+=`<g transform="translate(860,1225)"><ellipse rx="90" ry="26" fill="#E9ECF1" ${OL(6)}/><path d="M-80,-10 Q-80,-90 0,-90 Q80,-90 80,-10Z" fill="#F4F1E8" ${OL(6)}/>${txt(0,-34,'САХАР',{size:24,weight:800,fill:'#5A4636'})}</g>`;
 s+=`<rect x="-400" y="-400" width="320" height="2800" fill="#0A1020"/>`+mark({x:60,y:1050,s:1.05,open:1.15,pupil:0.6,look:[26,10],turn:0.7,browUp:12,mouth:'open',id:'k1'});
 s+=overlay('#0A1430',0.35);
 const punch=1+0.08*(1-prog(t,0,0.15));
 return {svg:s,cam:{s:punch*1.05,fx:500,fy:1050},flash:t<0.1?['#FFF',0.6]:null};
});
S(1.7,4.0,t=>{
 let s=markKitchen(t)+mug(540,1150,2.4,true,true,t);
 s+=`<path d="M780,1300 L980,1180" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M780,1300 L980,1180" stroke="#C9CCD2" stroke-width="10" stroke-linecap="round"/>`;
 s+=overlay('#0A1430',0.3);
 return {svg:s,cam:{s:lerp(1.0,1.2,ease(t/2.3)),fx:540,fy:lerp(1000,880,t/2.3)}};
});
// 2. Сообщение
S(4.0,6.7,t=>{
 let s=markKitchen(t)+mark({x:540,y:1100,s:1.2,arm:'phone',open:1.05,look:[-6,16],browUp:8,mouth:'tense',id:'k2'});
 s+=overlay('#0A1430',0.5)+glow(500,1200,430,480,'gBlue',0.85);
 return {svg:s,cam:{s:1.1,fx:540,fy:1050},fixed:popup('Дача. Полночь. Один.',4.0,t+4.0),hideV:'M'};
});
// 3. Пирс: лицо Льва впервые
S(6.7,8.4,t=>{
 let s=pierNight();
 s+=`<g transform="translate(540,1150) scale(.32)">${mark({x:0,y:0,s:1,lev:true,turn:prog(t,0.6,1.4)-1,look:[0,0],id:'p1'})}</g>`;
 s+=`<g transform="translate(540,2050) scale(1.2)"><path d="M-345,760 C-350,430 -272,288 -130,246 L130,246 C272,288 350,430 345,760Z" fill="${C.mustard}" ${OL()}/><ellipse cx="0" cy="0" rx="150" ry="182" fill="${C.hair}" ${OL()}/></g>`;
 s+=overlay('#0A1430',0.35)+glow(760,420,500,500,'gWhite',0.5);
 return {svg:s,cam:{s:lerp(1,1.3,ease(t/1.7)),fx:540,fy:lerp(1300,1150,t/1.7)}};
});
S(8.4,10.2,t=>{
 let s=pierNight()+mark({x:540,y:1100,s:1.9,lev:true,look:[0,0],mouth:'flat',id:'p2'});
 s+=overlay('#0A1430',0.4)+glow(760,500,600,700,'gWhite',0.45);
 return {svg:s,cam:{s:lerp(1.15,1.0,ease(t/1.8)),fx:540,fy:1050}};
});
// 4. Лев рассказывает
S(10.2,17.3,t=>{
 const G=t+10.2;
 let s=pierNight();
 s+=mark({x:250,y:1150,s:0.95,look:[22,0],turn:0.6,browUp:G>17?14:6,mouth:'tense',id:'p3'});
 s+=mark({x:820,y:1130,s:0.98,lev:true,look:[-20,0],turn:-0.6,mouth:talking(G,10.35,14.5)||talking(G,14.9,17.3)?'open':'flat',id:'p4'});
 s+=overlay('#0A1430',0.4)+glow(760,420,500,500,'gWhite',0.45);
 return {svg:s,cam:{s:G<14.8?lerp(1.0,1.1,t/4.6):lerp(1.1,1.35,prog(G,14.8,17.3)),fx:G<14.8?540:lerp(540,760,prog(G,14.8,16)),fy:1080}};
});
// 5. «Но толкнул ты» — вспышка памяти
S(17.3,18.9,t=>{
 let s=`<g><rect x="-400" y="-400" width="1900" height="2800" fill="#C98A4B"/><rect x="-400" y="1100" width="1900" height="1400" fill="#4F86B8"/>`;
 s+=`<path d="M-400,1000 L700,1000 L700,1120 L-400,1120Z" fill="#9A6234" ${OL()}/>`;
 s+=kid({x:300,y:820,s:1.0,tee:'#F2C443',arm:0.2,id:'f1'});
 const fall=prog(t,0.3,1.0);
 s+=`<g transform="translate(${lerp(560,760,fall)},${lerp(820,1250,fall)}) rotate(${lerp(0,70,fall)})">${kid({x:0,y:0,s:1.0,tee:'#2B4FA0',id:'f2'})}</g>`;
 if(fall>0.7)for(let i=0;i<10;i++){const a=-Math.PI*(0.1+0.8*i/9);s+=`<circle cx="${760+Math.cos(a)*lerp(40,220,fall)}" cy="${1250+Math.sin(a)*lerp(40,180,fall)}" r="${14+rnd(i)*12}" fill="#CFE8FF" ${OL(4)}/>`}
 s+=overlay('#D79A55',0.3)+`</g>`;
 return {svg:s,cam:{s:1.1,fx:540,fy:1000},grain:true,sepia:true,flash:t<0.12?['#FFF',0.8]:null};
});
// 6. Мама признаётся
S(18.9,26.0,t=>{
 const G=t+18.9;
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#F3E3A2"/>`;
 for(let i=0;i<30;i++){const x=-300+(i%7)*220+((Math.floor(i/7)%2)*110),y=-300+Math.floor(i/7)*420;s+=`<g transform="translate(${x},${y}) rotate(${-20+rnd(i)*40})"><ellipse rx="46" ry="32" fill="#F7D13C" ${OL(5)}/><ellipse cx="44" cy="-26" rx="22" ry="10" fill="#6FA34A" ${OL(4)}/></g>`}
 s+=mark({x:260,y:1120,s:0.95,look:[22,0],turn:0.6,browUp:G>21?12:6,mouth:talking(G,19.0,20.5)?'open':'tense',id:'n1'});
 s+=nina({x:800,y:1140,s:0.95,look:[-14,8],sad:true,mouth:talking(G,21.2,25.7)?'open':'flat',id:'n2'});
 s+=`<rect x="-400" y="1500" width="1900" height="900" fill="#B5764A" ${OL()}/>`;
 s+=overlay('#D79A55',0.15);
 return {svg:s,cam:{s:G<21?1.05:lerp(1.05,1.25,prog(G,21,23)),fx:G<21?540:lerp(540,720,prog(G,21,23)),fy:1050}};
});
// 7. Руки неподвижны
S(26.0,28.0,t=>{
 let s=ringHands(0).replace(/(M\d+,1200 C)/,'$1');
 s+=txt(540,520,'НЕ ТРЁТ',{size:84,weight:900,fill:'#FF5A4E',stroke:'#000',sw:12,extra:`opacity="${prog(t,0.3,0.6)}" transform="rotate(-6 540 520)"`});
 return {svg:s+overlay('#D79A55',0.1),cam:{s:lerp(1,1.15,t/2),fx:600,fy:1000},grain:true};
});
// 8. «Дай мне один день»
S(28.0,34.2,t=>{
 const G=t+28.0;
 let s=photoWall()+monitors()+overlay('#0A1430',0.5);
 s+=mark({x:260,y:1130,s:0.95,look:[22,4],turn:0.6,brow:-6,mouth:'tense',id:'d1'});
 s+=mark({x:820,y:1110,s:0.98,lev:true,look:[-20,0],turn:-0.6,mouth:talking(G,28.1,33.8)?'open':'flat',id:'d2'});
 s+=glow(520,1600,700,400,'gTeal',0.7);
 return {svg:s,cam:{s:lerp(1.0,1.15,t/6.2),fx:lerp(540,640,t/6.2),fy:1080}};
});
// 9. Обмен одеждой, нарисованный шрам
S(34.2,38.2,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#1A1F2A"/>`;
 s+=`<ellipse cx="540" cy="960" rx="470" ry="640" fill="#B8C8D8" ${OL(14)}/><clipPath id="mir"><ellipse cx="540" cy="960" rx="455" ry="625"/></clipPath>`;
 s+=`<g clip-path="url(#mir)"><rect x="0" y="0" width="1080" height="1920" fill="#2A3346"/>${levAsMark({x:540,y:1000,s:1.6,look:[0,-4],mouth:'flat',scar:t>1.6,id:'mr'})}`;
 const k=prog(t,0.4,1.6);
 s+=`<g transform="translate(${lerp(940,732,k)},${lerp(1600,1350,k)}) rotate(-35)"><rect x="-16" y="-160" width="32" height="200" rx="10" fill="#C98A6B" ${OL(6)}/><path d="M-16,-160 L0,-200 L16,-160Z" fill="#E9B89A" ${OL(5)}/></g>`;
 s+=`<g transform="translate(${lerp(1040,852,k)},${lerp(1780,1520,k)})"><ellipse rx="70" ry="60" fill="${C.skin}" ${OL()}/></g></g>`;
 s+=markInParka({x:950,y:1550,s:0.75,look:[-20,-10],turn:-0.6,mouth:'tense',id:'mp'});
 s+=overlay('#0A1430',0.25)+glow(540,600,500,600,'gWhite',0.3);
 return {svg:s,cam:{s:lerp(1.0,1.2,ease(t/4)),fx:lerp(540,600,t/4),fy:lerp(960,1150,t/4)}};
});
// 10. Монитор: день рождения
function birthdayFeed(t){
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#F3E3A2"/>`;
 for(let i=0;i<30;i++){const x=-300+(i%7)*220+((Math.floor(i/7)%2)*110),y=-300+Math.floor(i/7)*420;s+=`<g transform="translate(${x},${y}) rotate(${-20+rnd(i)*40})"><ellipse rx="46" ry="32" fill="#F7D13C" ${OL(5)}/><ellipse cx="44" cy="-26" rx="22" ry="10" fill="#6FA34A" ${OL(4)}/></g>`}
 s+=levAsMark({x:380,y:1000,s:0.9,look:[20,0],turn:0.5,mouth:'flat',id:'bf1'});
 s+=nina({x:720,y:1030,s:0.9,look:[-16,0],mouth:'flat',id:'bf2'});
 s+=limb(560,1300,520,1180,400,1260,'#D8C3A0',80);
 s+=`<rect x="-400" y="1500" width="1900" height="900" fill="#B5764A" ${OL()}/>`+cake(540,1560,0.9,false,t);
 return s;
}
S(38.2,41.0,t=>{
 let s=`<g transform="translate(540,960) scale(${lerp(0.6,1,prog(t,0,1))}) translate(-540,-960)">${birthdayFeed(t)}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:feedFX(t,'КВ.12 · МАМА')};
});
S(41.0,42.6,t=>({svg:knifeHand(t),cam:{s:1.05,fx:540,fy:1000},fixed:feedFX(t+3,'КВ.12 · МАМА')}));
S(42.6,44.2,t=>{
 let s=photoWall()+overlay('#0A1430',0.55);
 const op=lerp(0.9,0.0,prog(t,0.2,1.3));
 s+=markInParka({x:540,y:1100,s:1.5,open:op,look:[0,10],rot:lerp(0,-8,prog(t,0.6,1.5)),mouth:'flat',id:'sl'});
 s+=mug(820,1650,1.0,false,false,t);
 s+=glow(540,1100,600,700,'gTeal',0.6);
 const fo=prog(t,1.1,1.6);
 return {svg:s+`<rect x="-400" y="-400" width="1900" height="2800" fill="#000" opacity="${fo}"/>`,cam:{s:lerp(1.0,1.15,t/1.6),fx:540,fy:1050}};
});
// 11. Пробуждение «у себя»
S(44.2,51.7,t=>{
 const G=t+44.2;
 let s=bedroom()+`<ellipse cx="330" cy="1240" rx="260" ry="110" fill="#8C9AB5" ${OL()}/>`;
 s+=levAsMark({x:420,y:960,s:1.1,arm:'phone',watchR:true,open:t<0.6?0.05:(G>47.5?1.0:0.6),look:[-6,14],browUp:4,mouth:'flat',id:'w1'});
 s+=`<path d="M-200,1640 Q400,1600 800,1650 Q1100,1690 1300,1650 L1300,2200 L-200,2200Z" fill="#707A8C" ${OL()}/>`;
 s+=cat({x:860,y:1460,s:0.7,look:-1,hiss:prog(G,45.6,46.0),tail:Math.sin(t*12)*0.4,id:'wc'});
 s+=overlay('#0A1430',0.5)+glow(380,1150,430,480,'gBlue',0.8);
 const fin=G>49.4&&G<50.0;
 return {svg:s,cam:fin?{s:3.0,fx:300,fy:1490}:{s:lerp(1,1.1,t/7.5),fx:560,fy:1150},fixed:popup('Спасибо за день, брат. Больше я тебя не побеспокою.',47.5,G)+(fin?txt(540,1650,'ЧАСЫ — НА ПРАВОЙ',{size:76,weight:900,fill:'#FF5A4E',stroke:'#000',sw:12}):''),hideV:'M',flash:t<0.25?['#000',1-t/0.25]:null};
});
// 12. Титр
S(51.7,57.0,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#050508"/>`;
 const rev=prog(t,0.1,1.8);
 const title=`<g font-family="Inter" font-weight="900" font-size="100" fill="#F4F1E8" text-anchor="middle" stroke="${K}" stroke-width="4"><text x="540" y="600" transform="rotate(-2 540 600)">ЧЕЛОВЕК,</text><text x="540" y="740" transform="rotate(1 540 740)">КОТОРОГО</text><text x="540" y="880" transform="rotate(-1 540 880)">НЕ СУЩЕСТВУЕТ</text></g>`;
 s+=`<clipPath id="rv"><rect x="0" y="400" width="${1080*rev}" height="600"/></clipPath><g clip-path="url(#rv)">${title}</g>`;
 if(t>2.0&&t<2.18)s+=`<g transform="translate(16,-6)" opacity=".55">${title}</g>`;
 s+=`<g opacity="${prog(t,1.4,2.0)}">${stickBoy(470,1140,'#2B4FA0',1.1)}${stickBoy(610,1140,'#E9B526',1.1)}<path d="M430,1000 L520,1020 L430,1050 L520,1070 L430,1100 L515,1120" stroke="#2B4FA0" stroke-width="10" fill="none" opacity=".9"/></g>`;
 s+=`<g opacity="${prog(t,1.8,2.3)}">${txt(540,1300,'СЕРИЯ 4',{size:64,weight:900,fill:C.mustard})}</g>`;
 s+=`<g opacity="${prog(t,2.4,2.9)}">${txt(540,1430,'Кто проснулся? Версии — в комменты',{size:42,weight:700})}${txt(540,1500,'Финал — завтра',{size:40,weight:600,fill:'#9AA3B5'})}</g>`;
 const fo=t>4.7?prog(t,4.7,5.3):0;
 return {svg:s+(fo?`<rect x="-400" y="-400" width="1900" height="2800" fill="#000" opacity="${fo}"/>`:''),cam:{s:lerp(1,1.05,t/5.3),fx:540,fy:960},noSubs:true};
});
window.TRANS=t=>(t>=6.65&&t<6.75?`<rect width="${W}" height="${H}" fill="#000"/>`:'');
