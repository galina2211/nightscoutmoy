// ---------- ОБЛОЖКИ СЕРИЙ 2–5 ----------
const scenes=[];function S(a,b,fn){scenes.push({a,b,fn})}

function coverText(n,hook,{final=false,hookCol='#FFFFFF'}={}){
 let s=`<rect x="0" y="0" width="1080" height="330" fill="url(#gTopFade)"/><rect x="0" y="1380" width="1080" height="540" fill="url(#gBotFade)"/>`;
 s+=`<g font-family="Inter" font-weight="900" text-anchor="middle" fill="#F4F1E8" stroke="#000" stroke-width="10" paint-order="stroke" stroke-linejoin="round"><text x="540" y="330" font-size="58">ЧЕЛОВЕК, КОТОРОГО</text><text x="540" y="400" font-size="58">НЕ СУЩЕСТВУЕТ</text></g>`;
 s+=`<g transform="translate(540,1250) rotate(-3)"><rect x="-250" y="-82" width="500" height="132" rx="22" fill="${final?'#C62828':C.mustard}" stroke="#000" stroke-width="10"/>`+txt(0,26,final?'ФИНАЛ':`СЕРИЯ ${n}`,{size:92,weight:900,fill:final?'#fff':'#16131b'})+`</g>`;
 const lines=hook.split('|');
 lines.forEach((l,i)=>s+=`<text x="540" y="${1420+i*96}" font-family="Inter" font-weight="900" font-size="84" text-anchor="middle" fill="${hookCol}" stroke="#000" stroke-width="16" paint-order="stroke" stroke-linejoin="round">${esc(l)}</text>`);
 if(final)s+=txt(540,1128,'СЕРИЯ 5',{size:44,weight:900,fill:C.mustard,stroke:'#000',sw:10});
 return s;
}

// СЕРИЯ 2
S(2,3,t=>{
 let s=bookPage(2);
 s+=`<g transform="translate(0,0)">`+overlay('#0A1430',0.25)+`</g>`;
 s+=`<g transform="translate(880,1130) scale(.9)">${mark({x:0,y:0,s:1,open:1.15,pupil:0.5,look:[-24,0],turn:-0.6,browUp:16,mouth:'open',id:'c2'})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:coverText(2,'ЗАПИСИ № 413|НЕ СУЩЕСТВУЕТ'),noSubs:true};
});
// СЕРИЯ 3
S(3,4,t=>{
 let s=photoWall()+overlay('#0A1430',0.45);
 s+=`<g transform="translate(540,900) scale(.78)"><rect x="-520" y="-640" width="1040" height="1100" rx="20" fill="#0B1A1E" stroke="#000" stroke-width="14"/><clipPath id="cv3"><rect x="-500" y="-620" width="1000" height="1060"/></clipPath><g clip-path="url(#cv3)"><g transform="translate(-540,-1000)">${kitchenFeed(7.3,true)}</g><rect x="-500" y="-620" width="1000" height="1060" fill="#1A5C5C" opacity=".35" style="mix-blend-mode:color"/>${[...Array(36)].map((_,i)=>`<rect x="-500" y="${-620+i*30}" width="1000" height="6" fill="#000" opacity=".18"/>`).join('')}</g><circle cx="-450" cy="-570" r="18" fill="#FF3B30"/>${txt(-420,-556,'REC · КВ.44',{size:38,weight:800,fill:'#DFFFF8',anchor:'start',family:'JetBrains Mono'})}</g>`;
 s+=glow(540,900,700,800,'gTeal',0.5);
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:coverText(3,'ОН ЖИВЁТ|ЭТАЖОМ ВЫШЕ'),noSubs:true};
});
// СЕРИЯ 4: два одинаковых лица
S(4,5,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#0E1A33"/>`;
 s+=`<circle cx="540" cy="520" r="170" fill="#E8EEF8" opacity=".9"/>`;
 s+=`<rect x="-400" y="1200" width="1900" height="1200" fill="#13284A"/>`;
 for(let i=0;i<8;i++)s+=`<path d="M${-300+i*180},${1260+i%3*30} q60,-14 120,0" stroke="#5A7FB0" stroke-width="6" fill="none"/>`;
 s+=`<path d="M200,1200 L880,1200 L960,1400 L120,1400Z" fill="#5A4030" stroke="#000" stroke-width="8"/>`;
 s+=mark({x:300,y:900,s:1.05,look:[18,0],turn:0.5,browUp:6,mouth:'tense',id:'c4m'});
 s+=mark({x:790,y:900,s:1.05,lev:true,look:[-18,0],turn:-0.5,mouth:'flat',id:'c4l'});
 s+=overlay('#0A1430',0.4)+glow(540,520,600,600,'gWhite',0.6);
 s+=`<path d="M545,560 L545,1240" stroke="#F4F1E8" stroke-width="8" stroke-dasharray="26 18"/>`;
 s+=txt(300,700,'МАРК',{size:46,weight:900,fill:'#F2C14E',stroke:'#000',sw:10})+txt(790,700,'ЛЕВ',{size:46,weight:900,fill:'#8EC5FF',stroke:'#000',sw:10});
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:coverText(4,'ОН ПОПРОСИЛ|ОДИН ДЕНЬ'),noSubs:true};
});
// СЕРИЯ 5 (финал)
S(5,6,t=>{
 let s=`<rect x="-400" y="-400" width="1900" height="2800" fill="#C9D6CF"/>`;
 for(let y=-400;y<2400;y+=120)s+=`<path d="M-400,${y} L1500,${y}" stroke="#AEBDB5" stroke-width="5"/>`;
 const chalk=['МЕНЯ ЗОВУТ','МАРК ВЕТРОВ','МЕНЯ ЗОВУТ','МАРК ВЕТРОВ','МЕНЯ ЗОВУТ'];
 chalk.forEach((c,i)=>s+=txt(540+(i%2?60:-40),470+i*120,c,{size:76,weight:900,fill:'#FFFFFF',extra:`opacity=".85" transform="rotate(${-4+i*2} 540 ${520+i*120})" font-style="italic"`}));
 s+=`<rect x="-400" y="-400" width="1900" height="2800" fill="#0A1430" opacity=".15"/>`;
 // Лев в худи Марка, с нарисованным шрамом и полуулыбкой
 s+=mark({x:540,y:860,s:1.35,lev:true,look:[0,0],mouth:'flat',id:'c5'}).replace(`fill="#2B2E35"`,`fill="${C.mustard}"`);
 s+=`<path d="M588,1062 L615,1043" stroke="#E9B89A" stroke-width="8" stroke-linecap="round"/>`;
 s+=`<path d="M497,1010 Q545,1026 594,998" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>`;
 s+=`<rect x="-400" y="-400" width="940" height="2800" fill="#0A1430" opacity=".45" style="mix-blend-mode:multiply"/>`;
 s+=glow(760,900,500,700,'gWhite',0.35);
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:coverText(5,'КТО ИЗ НИХ|НАСТОЯЩИЙ?',{final:true}),noSubs:true};
});
window.TOTAL=6;
