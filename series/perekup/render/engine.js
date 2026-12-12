// ---------- «ПЕРЕКУП С НУЛЯ»: машины, фоны, HUD ----------
Object.assign(P,{
 student:{hair:'#2A1E18',coat:'#5A7A4A',coatD:'#46603A',inner:'#F4F1E8',style:'bob'},
 dad:{hair:'#8A8A90',coat:'#3A3E48',coatD:'#2A2E36',inner:'#B8C8D8',style:'short',age:1,glasses:true},
 welder:{hair:'#3A2A20',coat:'#3E5A7A',coatD:'#2E4560',inner:'#F4F1E8',style:'short'},
 seller2:{hair:'#2A1E18',coat:'#4A5A3A',coatD:'#38462B',inner:'#D8C3A0',style:'boy'},
 buyer2:{hair:'#1E1A1A',coat:'#8C2A2A',coatD:'#6E2020',inner:'#2E2E33',style:'short'},
 hero:{hair:'#2A1E18',coat:'#2E3138',coatD:'#23252B',inner:'#E8C14E',style:'boy'},
 seller:{hair:'#6A6A70',coat:'#6A5A44',coatD:'#54462F',inner:'#B8452E',style:'short',age:1,cap:'#3A3A40'},
 tuner:{hair:'#1E1A1A',coat:'#E83A8A',coatD:'#B82A6A',inner:'#16131b',style:'boy'},
 girl:{hair:'#C88A3A',coat:'#7AC0B0',coatD:'#5A9A8A',inner:'#F4F1E8',style:'bob'},
 granny:{hair:'#D8D8E0',coat:'#9A5A8A',coatD:'#7A4A6E',inner:'#F4E8C8',style:'bob',age:2,glasses:true},
 buyer:{hair:'#7A4A22',coat:'#3E6B8E',coatD:'#2F546F',inner:'#F4F1E8',style:'bob'}
});
const moustache=(x,y,s)=>`<path d="M${x-62*s},${y+88*s} Q${x-30*s},${y+64*s} ${x},${y+82*s} Q${x+30*s},${y+64*s} ${x+62*s},${y+88*s} Q${x+30*s},${y+100*s} ${x},${y+92*s} Q${x-30*s},${y+100*s} ${x-62*s},${y+88*s}Z" fill="#5A5A60" ${OL(5*s)}/>`;
function seller(o){return person({...o,who:'seller',mod:{cap:'#3A3A40'}}).replace(/<path d="M-190,-70 Q0,-30 190,-70[^>]*>|<circle cx="0" cy="-150" r="22"[^>]*>/g,'')+moustache(o.x+(o.turn||0)*30*(o.s||1),o.y,o.s||1)}
// --- машина (вид сбоку) ---
// kind: astra | golf | focus ; rust 0..1 ; dirt 0..1 ; shine 0..1 ; fog 0..1 (мутные фары)
function car(o){
 const k=o.kind||'astra',col=o.col||'#7C8C9A',sc=o.s||1;
 const roof={astra:'C-240,-200 -140,-230 40,-230 C150,-230 220,-180 300,-100',
  golf:'C-250,-225 -150,-240 60,-240 C190,-240 250,-170 330,-95',
  focus:'C-220,-215 -100,-242 60,-240 C180,-237 260,-150 340,-95',
  hatch:'L-500,-104 C-480,-215 -380,-240 -120,-240 C60,-240 200,-170 300,-98',
  wagon:'L-530,-104 C-520,-230 -400,-242 -60,-242 C120,-242 220,-170 320,-98',
  van:'L-555,-110 L-550,-330 L220,-330 C300,-330 360,-250 420,-100',
  suv:'L-540,-104 C-540,-290 -420,-300 -120,-300 C120,-300 240,-200 340,-100',
  pickup:'L-60,-104 C-40,-270 40,-280 120,-280 C220,-278 280,-180 340,-100',
  sedan:'L-180,-104 C-130,-215 -40,-238 90,-238 C200,-236 260,-160 330,-96'}[k];
 let s=`<g transform="translate(${o.x},${o.y+(o.low||0)*(o.s||1)}) scale(${o.flip?-sc:sc},${sc})">`;
 s+=`<ellipse cx="0" cy="95" rx="560" ry="40" fill="#000" opacity=".25"/>`;
 s+=`<path d="M-560,60 L-560,-40 Q-555,-90 -470,-100 L-300,-98 ${roof} L430,-90 Q540,-70 560,-10 L560,60 Q560,80 530,80 L-530,80 Q-560,80 -560,60Z" fill="${col}" ${OL(9)}/>`;
 s+=`<g transform="translate(10,-88) scale(.84,.78) translate(0,100)"><path d="M-300,-98 ${roof} Z" fill="#9CC3E0" ${OL(8)}/><path d="M20,-235 L20,-98" stroke="${K}" stroke-width="12"/></g>`;
 s+=`<path d="M-120,-80 L-120,70 M140,-80 L140,70" stroke="${K}" stroke-width="5" opacity=".6"/><rect x="-60" y="-50" width="50" height="14" rx="6" fill="${K}" opacity=".6"/><rect x="200" y="-50" width="50" height="14" rx="6" fill="${K}" opacity=".6"/>`;
 s+=`<path d="M-540,0 L540,0" stroke="${K}" stroke-width="4" opacity=".35"/>`;
 // фары
 const fog=o.fog||0;
 s+=`<path d="M490,-70 Q545,-55 555,-15 L480,-20Z" fill="${fog>0.5?'#D8D2B8':'#F4FAFF'}" ${OL(6)}/>`;
 if(fog>0)s+=`<path d="M490,-70 Q545,-55 555,-15 L480,-20Z" fill="#B8A878" opacity="${fog*0.7}"/>`;
 if(o.lights)s+=`<path d="M555,-40 L1100,-140 L1100,120 Z" fill="#FFF6C8" opacity=".35"/>`;
 s+=`<path d="M-555,-60 L-510,-75 L-510,-25 L-555,-20Z" fill="#D8322C" ${OL(6)}/>`;
 s+=`<path d="M300,-100 L345,-150 L365,-135 L340,-95Z" fill="${col}" ${OL(6)}/>`;
 // ржавчина / грязь
 if(o.rust){for(let i=0;i<7;i++){const x=[-500,-430,-260,380,470,-330,120][i],y=[40,60,55,50,30,-20,60][i];s+=`<ellipse cx="${x}" cy="${y}" rx="${30+rnd(i)*30}" ry="${14+rnd(i+3)*12}" fill="#8A4A22" opacity="${o.rust*0.9}"/><circle cx="${x+10}" cy="${y-4}" r="6" fill="#5A2A10" opacity="${o.rust}"/>`}}
 if(o.dirt){s+=`<path d="M-560,80 L560,80 L560,20 Q300,-10 0,30 Q-300,0 -560,20Z" fill="#6A5A40" opacity="${o.dirt*0.55}"/>`;for(let i=0;i<14;i++)s+=`<circle cx="${-520+i*80}" cy="${10+rnd(i)*50}" r="${6+rnd(i+1)*10}" fill="#5A4A30" opacity="${o.dirt*0.7}"/>`}
 if(o.shine){for(let i=0;i<3;i++)s+=`<path d="M${-380+i*240},-70 L${-320+i*240},-70" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${o.shine*0.8}"/>`;
  const tw=(FRAME*0.07)%1;for(let i=0;i<4;i++){const x=[-420,-60,260,470][i],y=[-60,-180,-30,-40][i],a=Math.max(0,Math.sin((tw+i*0.25)*Math.PI*2))*o.shine;s+=`<path d="M${x},${y-30*a} L${x+8*a},${y} L${x},${y+30*a} L${x-8*a},${y}Z M${x-30*a},${y} L${x},${y-8*a} L${x+30*a},${y} L${x},${y+8*a}Z" fill="#fff"/>`}}
 if(o.spoiler)s+=`<path d="M-560,-110 L-600,-170 L-420,-170 L-440,-110" fill="${col}" ${OL(7)}/><path d="M-600,-170 L-400,-175" ${OL(10)}/>`;
 if(o.stickers){s+=`<g transform="rotate(-6 -150 20)"><rect x="-300" y="-10" width="300" height="70" rx="10" fill="#16131b"/>${txt(-150,42,'TURBO',{size:52,weight:900,fill:'#5AE07A'})}</g><path d="M-540,40 L540,40" stroke="#FF3BAA" stroke-width="14"/><circle cx="260" cy="10" r="36" fill="#E8C14E" ${OL(5)}/>`}
 if(k==='pickup')s+=`<path d="M-555,-100 L-80,-100" stroke="${K}" stroke-width="8"/><path d="M-540,-100 L-540,-150 L-90,-150 L-90,-100" fill="none" stroke="${K}" stroke-width="7"/>`;
 if(o.neon)s+=`<ellipse cx="0" cy="110" rx="600" ry="50" fill="#3BE8FF" opacity="${o.neon*0.6}"/><path d="M-500,82 L500,82" stroke="#9AF6FF" stroke-width="10" opacity="${o.neon}"/>`;
 if(o.pipe)s+=`<rect x="-640" y="40" width="120" height="44" rx="20" fill="#C9CCD2" ${OL(6)}/><ellipse cx="-640" cy="62" rx="14" ry="22" fill="#16131b"/>`;
 // колёса
 for(const wx of [-340,350])s+=`<path d="M${wx-130},70 A130,130 0 0 1 ${wx+130},70" fill="#1A1A1E"/>`;
 s+=`<g transform="translate(0,${-(o.low||0)})">`;
 for(const wx of [-340,350]){s+=`<circle cx="${wx}" cy="70" r="105" fill="#2A2A30" ${OL(9)}/><circle cx="${wx}" cy="70" r="58" fill="${o.wheel||'#B8BEC8'}" ${OL(6)}/>${[0,1,2,3,4].map(i=>`<path d="M${wx},70 L${wx+Math.cos(i*1.256+(o.spin||0))*52},${70+Math.sin(i*1.256+(o.spin||0))*52}" stroke="${K}" stroke-width="7"/>`).join('')}`}
 s+=`</g>`;
 if(o.smoke)for(let i=0;i<4;i++){const k2=(FRAME*0.03+i*0.25)%1;s+=`<circle cx="${-600-k2*200}" cy="${40-k2*80}" r="${20+k2*50}" fill="#9A9AA2" opacity="${(1-k2)*0.5}"/>`}
 return s+`</g>`;
}
// --- фоны ---
function yard(){ // двор продавца, день
 let s=BG('#9ED0F0')+`<circle cx="880" cy="260" r="90" fill="#FFE07A"/>`;
 for(let i=0;i<5;i++)s+=`<rect x="${-350+i*380}" y="${520-rnd(i)*120}" width="320" height="${600+rnd(i)*120}" fill="${['#E9C9A0','#D8B48A','#F0D8B0'][i%3]}" ${OL(7)}/><rect x="${-300+i*380}" y="${600-rnd(i)*120}" width="90" height="110" fill="#5A7FB0" ${OL(6)}/><rect x="${-160+i*380}" y="${600-rnd(i)*120}" width="90" height="110" fill="#5A7FB0" ${OL(6)}/>`;
 s+=`<rect x="-500" y="1100" width="2100" height="1500" fill="#8A8A90" ${OL(6)}/><path d="M-500,1100 L1600,1100" stroke="#C9C9CF" stroke-width="18"/>`;
 return s;
}
function garage(){
 let s=BG('#5E646E')+`<rect x="-500" y="1150" width="2100" height="1400" fill="#3E4248" ${OL(6)}/>`;
 for(let i=0;i<10;i++)s+=`<path d="M-500,${-200+i*130} L1600,${-200+i*130}" stroke="#565C66" stroke-width="5"/>`;
 s+=`<rect x="60" y="300" width="380" height="260" fill="#7A5A3A" ${OL(7)}/>`;for(let i=0;i<6;i++)s+=`<path d="M${100+i*55},330 L${100+i*55},${430+rnd(i)*60}" stroke="${['#C62828','#2E5A8C','#E8C14E','#9AA3B5','#2E9A4A','#C62828'][i]}" stroke-width="16" stroke-linecap="round"/>`;
 s+=`<g transform="translate(860,380)"><rect x="-120" y="-130" width="240" height="260" fill="#F4F1E8" ${OL(7)}/><rect x="-120" y="-130" width="240" height="60" fill="#C62828" ${OL(7)}/></g>`;
 s+=`<path d="M540,-400 L540,80" stroke="${K}" stroke-width="6"/><path d="M380,80 L700,80 L640,140 L440,140Z" fill="#E8C14E" ${OL(6)}/>`;
 s+=glow(540,700,700,600,'gWarm',0.35);
 return s;
}
function sunset(){
 let s=`<rect x="-1500" y="-1500" width="4100" height="5000" fill="#F2A05A"/><rect x="-1500" y="-1500" width="4100" height="1900" fill="#E86A5A"/><rect x="-1500" y="400" width="4100" height="300" fill="#F28A5A"/>`;
 s+=`<circle cx="540" cy="900" r="230" fill="#FFD36B"/>`;
 s+=`<path d="M-500,960 Q200,900 540,950 T1600,940 L1600,2600 L-500,2600Z" fill="#5A3A4A"/><rect x="-500" y="1150" width="2100" height="1400" fill="#3A2A3A"/>`;
 return s;
}
function lot(col='#B9D8F0'){ // стоянка
 let s=BG(col)+`<rect x="-500" y="1000" width="2100" height="1500" fill="#7A7A80"/>`;
 for(let i=0;i<8;i++)s+=`<path d="M${-400+i*260},1060 L${-480+i*260},1400" stroke="#E8E8EC" stroke-width="10"/>`;
 return s;
}
function bills(x,y,s,n,spread=1){let r=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*7*spread;r+=`<g transform="rotate(${a}) translate(0,-40)"><rect x="-90" y="-180" width="180" height="300" rx="12" fill="#7FBF8A" ${OL(6)}/><rect x="-70" y="-160" width="140" height="260" rx="8" fill="none" stroke="#5A9A66" stroke-width="5"/>${txt(0,-10,'100',{size:56,weight:900,fill:'#2E6A3C',extra:'transform="rotate(-90 0 -10)"'})}${txt(0,80,'€',{size:60,weight:900,fill:'#2E6A3C'})}</g>`}return r+`</g>`}
function handshake(k){return `<g>${limb(-300,1400,100,1300,lerp(380,500,k),1120,'#2E3138',150)}${limb(1380,1400,980,1300,lerp(700,580,k),1120,'#6A5A44',150)}<ellipse cx="${lerp(420,520,k)}" cy="1110" rx="110" ry="80" fill="${SK}" ${OL()}/><ellipse cx="${lerp(660,560,k)}" cy="1100" rx="110" ry="78" fill="#E2B892" ${OL()}/></g>`}
function priceTag(x,y,txtv,col='#E8C14E',rot=-4,sc=1){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})"><rect x="-200" y="-70" width="400" height="120" rx="18" fill="${col}" ${OL(8)}/>${txt(0,22,txtv,{size:74,weight:900,fill:'#16131b'})}</g>`}
function checkIcon(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-140" width="400" height="280" rx="30" fill="#1A1E28" ${OL(8)}/><path d="M-90,-40 L-30,-40 L-30,-70 L40,-70 L40,-40 L90,-40 L90,60 L-90,60Z M90,-10 L120,-10 L120,30 L90,30" fill="${on?'#FF9A1A':'#3A3E48'}" ${OL(5)}/>${on?`<circle r="160" fill="#FF9A1A" opacity=".15"/>`:''}</g>`}
// HUD кошелька
function wallet(v,delta){
 let s=`<g transform="translate(60,120)"><rect width="380" height="110" rx="55" fill="#16131b" opacity=".85" ${OL(6)}/><g transform="translate(60,55)"><rect x="-36" y="-26" width="72" height="52" rx="10" fill="#7FBF8A" ${OL(5)}/>${txt(0,14,'€',{size:36,weight:900,fill:'#2E6A3C'})}</g>${txt(120,74,Math.round(v).toLocaleString('ru-RU')+' €',{size:58,weight:900,fill:'#fff',anchor:'start',family:'Inter'})}</g>`;
 if(delta)s+=`<g transform="translate(470,${190-delta[1]*40})" opacity="${1-delta[1]}">${txt(0,0,delta[0],{size:58,weight:900,fill:delta[0][0]==='+'?'#5AE07A':'#FF5A4E',stroke:'#000',sw:8,anchor:'start'})}</g>`;
 return s;
}

function rustClose(t,k=1){ // гнилой порог крупно
 let s=BG('#C9CCD2')+`<rect x="-500" y="900" width="2100" height="500" fill="#AEB2BA" ${OL(8)}/>`;
 for(let i=0;i<12;i++){const x=-200+rnd(i)*1500,y=950+rnd(i+4)*380,r=40+rnd(i+8)*90;s+=`<ellipse cx="${x}" cy="${y}" rx="${r*k}" ry="${r*0.6*k}" fill="#9A5A2A" ${OL(4)}/><ellipse cx="${x+10}" cy="${y}" rx="${r*0.5*k}" ry="${r*0.3*k}" fill="#5A2A10"/>`}
 s+=`<rect x="-500" y="1400" width="2100" height="1200" fill="#2A2A30"/>`;
 return s;
}
function floorHole(t,k){ // салон: коврик поднимается, под ним дыра
 let s=BG('#3A3A40')+`<rect x="80" y="500" width="920" height="1100" rx="40" fill="#4A4A52" ${OL(8)}/>`;
 s+=`<ellipse cx="540" cy="1050" rx="170" ry="120" fill="#7A3A1A" ${OL(5)}/><ellipse cx="540" cy="1050" rx="120" ry="80" fill="#0A0A0A"/><ellipse cx="540" cy="1080" rx="80" ry="40" fill="#6A6A70" opacity=".6"/>`;
 s+=`<g transform="translate(540,${lerp(1050,640,k)}) rotate(${lerp(0,-28,k)}) scale(1,${lerp(1,0.6,k)})"><rect x="-330" y="-380" width="660" height="760" rx="50" fill="#1E1E22" ${OL(8)}/>${[...Array(8)].map((_,i)=>`<path d="M-280,${-320+i*90} L280,${-320+i*90}" stroke="#2E2E34" stroke-width="18"/>`).join('')}</g>`;
 return s;
}
function welding(t){
 let s=garage()+overlay('#000',0.45);
 s+=`<g transform="translate(260,1050)">${person({x:0,y:0,s:1.0,who:'welder',noBody:false,mouth:'flat',id:'wd'})}<rect x="-170" y="-200" width="340" height="300" rx="40" fill="#2A2A30" ${OL(8)}/><rect x="-110" y="-90" width="220" height="70" rx="10" fill="#1A3A2A" ${OL(6)}/></g>`;
 s+=`<g transform="translate(700,1400)"><rect x="-500" y="-60" width="900" height="200" fill="#AEB2BA" ${OL(8)}/></g>`;
 s+=limb(400,1350,520,1300,620,1360,'#3E5A7A',90)+`<rect x="600" y="1330" width="60" height="120" rx="14" fill="#C62828" ${OL(6)} transform="rotate(-30 630 1390)"/>`;
 const fl=0.6+0.4*Math.sin(t*50);s+=`<circle cx="680" cy="1420" r="${60*fl}" fill="#BFE8FF" opacity=".9"/><circle cx="680" cy="1420" r="${300*fl}" fill="#8EC5FF" opacity=".25" style="mix-blend-mode:screen"/>`;
 for(let i=0;i<16;i++){const a=rnd(i+Math.floor(t*12))*Math.PI*2,r=40+((t*3+rnd(i))%1)*260;s+=`<path d="M${680+Math.cos(a)*r},${1420+Math.sin(a)*r} l${Math.cos(a)*30},${Math.sin(a)*30+10}" stroke="#FFD36B" stroke-width="7" stroke-linecap="round"/>`}
 return s;
}
function sprayCan(x,y,on,t){let s=`<g transform="translate(${x},${y}) rotate(-20)"><rect x="-60" y="-200" width="120" height="300" rx="24" fill="#2E2E33" ${OL(7)}/><rect x="-60" y="-100" width="120" height="100" fill="#E8C14E"/><rect x="-24" y="-250" width="48" height="50" fill="#9AA3B5" ${OL(6)}/></g>`;
 if(on)for(let i=0;i<20;i++){const k=(t*2+rnd(i))%1;s+=`<circle cx="${x+40+k*400}" cy="${y-230+(rnd(i+3)-0.5)*k*200}" r="${4+k*8}" fill="#3A3A40" opacity="${(1-k)*0.6}"/>`}return s}

function gauge(x,y,val,col,unit='мкм'){return `<g transform="translate(${x},${y})"><rect x="-130" y="-200" width="260" height="400" rx="40" fill="#E8C14E" ${OL(8)}/><rect x="-100" y="-160" width="200" height="140" rx="12" fill="#1A2A1E" ${OL(6)}/>${txt(0,-70,String(val),{size:72,weight:900,fill:col,family:'JetBrains Mono'})}${txt(0,-30,unit,{size:26,weight:800,fill:'#8EC5A0'})}<circle cx="0" cy="80" r="40" fill="#2E2E33" ${OL(6)}/><rect x="-24" y="200" width="48" height="90" fill="#9AA3B5" ${OL(6)}/></g>`}
function doorGap(t,k){ // щель в двери: k=1 широкая, 0 ровная
 let s=BG('#E9ECF1')+`<rect x="-500" y="400" width="1000" height="1200" fill="#E9ECF1" ${OL(8)}/><rect x="${540+60*k}" y="400" width="1000" height="1200" fill="#F4F6FA" ${OL(8)}/>`;
 s+=`<rect x="${500}" y="400" width="${40+60*k}" height="1200" fill="#16131b"/>`;
 s+=`<rect x="${700+60*k}" y="900" width="160" height="44" rx="20" fill="#9AA3B5" ${OL(6)}/>`;
 return s;
}
function report(x,y,s,op=1){return `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><rect x="-300" y="-400" width="600" height="800" rx="20" fill="#F4F1E8" ${OL(8)}/><rect x="-300" y="-400" width="600" height="110" rx="20" fill="#2E5A8C" ${OL(8)}/>${txt(0,-330,'ИСТОРИЯ АВТО',{size:44,weight:900})}${[['Владельцев','2'],['ДТП','1 · лёгкое'],['Геометрия','норма ✓'],['Пробег','подтверждён ✓']].map(([a,b],i)=>txt(-260,-200+i*110,a,{size:38,weight:700,fill:'#555',anchor:'start'})+txt(260,-200+i*110,b,{size:40,weight:900,fill:b.includes('✓')?'#2E9A4A':'#16131b',anchor:'end'})).join('')}<rect x="-260" y="250" width="240" height="110" fill="#C9D2DE" ${OL(5)}/><rect x="20" y="250" width="240" height="110" fill="#C9D2DE" ${OL(5)}/></g>`}

function oilPuddle(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="${220+Math.sin(t*0.8)*10}" ry="50" fill="#1A1410" opacity=".9"/><ellipse cx="-60" cy="-10" rx="70" ry="12" fill="#6A5A9A" opacity=".5"/><ellipse cx="80" cy="8" rx="50" ry="8" fill="#4A8A7A" opacity=".5"/></g>`}
function engineTop(t,o={}){ // моторный отсек сверху
 let s=BG('#2A2E36')+`<rect x="40" y="500" width="1000" height="1000" rx="40" fill="#3A3E48" ${OL(8)}/>`;
 s+=`<rect x="160" y="640" width="760" height="420" rx="40" fill="#9AA3B5" ${OL(8)}/>`+[0,1,2,3].map(i=>`<circle cx="${280+i*170}" cy="850" r="42" fill="#5A606C" ${OL(6)}/>`).join('');
 s+=`<rect x="150" y="630" width="780" height="440" rx="44" fill="none" stroke="${o.newGasket?'#2E9A4A':'#16131b'}" stroke-width="${o.newGasket?18:10}"/>`;
 if(o.oil)for(let i=0;i<4;i++){const k=(t*0.5+i*0.25)%1;s+=`<path d="M${200+i*220},1070 q-8,${30+k*80} 0,${50+k*120} q8,-20 0,-${50+k*120}Z" fill="#1A1410" opacity=".9"/>`}
 s+=`<rect x="200" y="1150" width="680" height="260" rx="30" fill="#4A4E58" ${OL(8)}/><circle cx="300" cy="1280" r="70" fill="#2A2E36" ${OL(6)}/><circle cx="780" cy="1280" r="70" fill="#2A2E36" ${OL(6)}/>`;
 return s;
}
function errIcon(x,y,s,on,label){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-160" width="520" height="320" rx="30" fill="#1A1E28" ${OL(8)}/><path d="M-90,-60 L-30,-60 L-30,-90 L40,-90 L40,-60 L90,-60 L90,40 L-90,40Z M90,-30 L120,-30 L120,10 L90,10" fill="${on?'#FF9A1A':'#3A3E48'}" ${OL(5)}/>${txt(0,110,label,{size:56,weight:900,fill:on?'#FF9A1A':'#5A606C',family:'JetBrains Mono'})}${on?`<circle r="200" fill="#FF9A1A" opacity=".12"/>`:''}</g>`}
function kit(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-260" y="-170" width="520" height="340" rx="24" fill="#F4F1E8" ${OL(8)}/><rect x="-260" y="-170" width="520" height="80" rx="24" fill="#2E5A8C" ${OL(8)}/>${txt(0,-115,'VANOS · ремкомплект',{size:34,weight:900})}${[0,1,2,3].map(i=>`<circle cx="${-170+i*110}" cy="20" r="40" fill="none" stroke="#16131b" stroke-width="14"/>`).join('')}${txt(0,130,'45 €',{size:48,weight:900,fill:'#C62828'})}</g>`}

function laptopDiag(t,ok){return `<g transform="translate(540,1000)"><rect x="-380" y="-300" width="760" height="460" rx="24" fill="#2A2E36" ${OL(9)}/><rect x="-350" y="-270" width="700" height="400" fill="#0F2347"/>${txt(-320,-210,'CVT · Multitronic',{size:38,weight:900,anchor:'start'})}${[['Масло, км','98 400',!ok],['Износ ленты','8 %',false],['Адаптация',ok?'OK':'сброшена',!ok]].map(([a,b,bad],i)=>txt(-320,-130+i*80,a,{size:34,weight:700,fill:'#9AA3B5',anchor:'start'})+txt(320,-130+i*80,b,{size:38,weight:900,fill:bad?'#FF6A5A':'#7FE0A0',anchor:'end'})).join('')}<path d="M-460,160 L460,160 L520,240 L-520,240Z" fill="#3A3E48" ${OL(9)}/></g>`}
function oilBottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-160 L60,-160 L110,-100 L110,200 L-110,200Z" fill="#C62828" ${OL(8)}/><rect x="-20" y="-230" width="70" height="70" fill="#16131b" ${OL(6)}/><rect x="-80" y="-40" width="160" height="140" fill="#F4F1E8" ${OL(5)}/>${txt(0,40,'CVT',{size:48,weight:900,fill:'#16131b'})}</g>`}
function forest(){let s=BG('#BFE0F0')+`<path d="M-500,1000 L1600,1000 L1600,2600 L-500,2600Z" fill="#7AA05A"/>`;for(let i=0;i<14;i++){const x=-400+i*150,h=300+rnd(i)*250;s+=`<path d="M${x},1000 L${x+70},${1000-h} L${x+140},1000Z" fill="${['#2E6A3C','#3A7A44','#25583A'][i%3]}" ${OL(5)}/>`}s+=`<rect x="-500" y="1150" width="2100" height="1400" fill="#8A7A5A"/>`;return s}

function exhaust(x,y,s,stock){return `<g transform="translate(${x},${y}) scale(${s})">${stock?`<rect x="-300" y="-40" width="300" height="80" fill="#6A6A70" ${OL(7)}/><rect x="0" y="-90" width="260" height="180" rx="60" fill="#7A7A80" ${OL(8)}/><rect x="260" y="-30" width="90" height="60" fill="#6A6A70" ${OL(6)}/>`:`<rect x="-300" y="-40" width="560" height="80" fill="#D8DCE2" ${OL(7)}/><path d="M260,-40 L360,-80 L360,80 L260,40Z" fill="#E8C14E" ${OL(7)}/><ellipse cx="360" cy="0" rx="22" ry="80" fill="#16131b"/>`}</g>`}
function heatGun(x,y,t){let s=`<g transform="translate(${x},${y}) rotate(-25)"><rect x="-60" y="-40" width="260" height="90" rx="20" fill="#E8C14E" ${OL(7)}/><rect x="200" y="-25" width="90" height="60" fill="#6A6A70" ${OL(6)}/><rect x="-20" y="40" width="70" height="170" rx="16" fill="#2E2E33" ${OL(6)}/></g>`;
 for(let i=0;i<6;i++){const k=(t*2+i/6)%1;s+=`<path d="M${x+260+k*160},${y-130-k*80+Math.sin(k*12+i)*14} q20,-14 40,0" stroke="#FF8A3A" stroke-width="8" fill="none" opacity="${1-k}"/>`}return s}
function riverside(){let s=BG('#A8D8F0')+`<circle cx="860" cy="300" r="80" fill="#FFE07A"/><path d="M-500,880 Q200,820 540,860 T1600,850 L1600,1000 L-500,1000Z" fill="#5A9A5A" ${OL(5)}/>`;
 s+=`<rect x="-500" y="980" width="2100" height="240" fill="#5AA8D8"/>`;for(let i=0;i<6;i++)s+=`<path d="M${-300+i*330},${1040+(i%2)*80} l120,0" stroke="#D8F0FF" stroke-width="8" stroke-linecap="round"/>`;
 s+=`<rect x="-500" y="1200" width="2100" height="1400" fill="#C9B88A"/>`;return s}
function trunkLid(t,k){ // крышка багажника: дырки → шпаклёвка → покраска
 let s=BG('#4A4E58')+`<rect x="140" y="700" width="800" height="520" rx="60" fill="${k>0.66?'#2E2E33':'#2E2E33'}" ${OL(9)}/>`;
 for(const hx of [300,780]){s+=`<circle cx="${hx}" cy="820" r="26" fill="#0A0A0A"/>`;if(k>0.2)s+=`<ellipse cx="${hx}" cy="820" rx="70" ry="50" fill="#B8B4A8" opacity="${Math.min(1,(k-0.2)*4)}"/>`}
 if(k>0.6)s+=`<rect x="140" y="700" width="800" height="520" rx="60" fill="#2E2E33" opacity="${Math.min(1,(k-0.6)*4)}"/>`;
 if(k>0.85)s+=`<path d="M260,780 L460,780" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`;
 return s}

function office(){let s=BG('#BFDCF0');for(let i=0;i<4;i++){const x=-200+i*360,h=900+rnd(i+7)*300;s+=`<rect x="${x}" y="${1050-h}" width="300" height="${h}" fill="${['#6A8AA8','#7A9AB8','#5A7A98','#8AAAC8'][i]}" ${OL(6)}/>`;for(let r=0;r<10;r++)for(let c=0;c<4;c++)s+=`<rect x="${x+20+c*70}" y="${1080-h+r*80}" width="50" height="55" fill="#CFE6F8" opacity=".6"/>`}
 s+=`<rect x="-500" y="1050" width="2100" height="1500" fill="#9A9AA2"/><path d="M-500,1050 L1600,1050" stroke="#D8D8DE" stroke-width="16"/>`;return s}
function strut(x,y,s,t,bub){let r=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-420" width="80" height="260" fill="#9AA3B5" ${OL(7)}/><rect x="-130" y="-170" width="260" height="300" rx="90" fill="#2A2A30" ${OL(8)}/><rect x="-50" y="130" width="100" height="260" fill="#6A6A70" ${OL(7)}/>`;
 r+=`<path d="M-130,-60 Q0,-30 130,-60 M-130,30 Q0,60 130,30" fill="none" stroke="#4A4A52" stroke-width="8"/>`;
 if(bub)for(let i=0;i<9;i++){const k=(t*0.7+rnd(i))%1;r+=`<circle cx="${100+rnd(i+2)*60+k*20}" cy="${-40+rnd(i+5)*80-k*60}" r="${8+k*26}" fill="#E9F6FF" opacity="${(1-k)*0.9}" ${OL(3)}/>`}
 return r+`</g>`}
function compressor(x,y,s,t,on){return `<g transform="translate(${x+(on?Math.sin(t*90)*3:0)},${y}) scale(${s})"><rect x="-150" y="-90" width="300" height="180" rx="30" fill="#3A3E48" ${OL(8)}/><circle cx="-60" cy="0" r="55" fill="#6A6A70" ${OL(6)}/><rect x="40" y="-40" width="80" height="80" fill="#C62828" ${OL(5)}/></g>`}

function mouse(x,y,s,t,flip){const b=Math.sin(t*20)*4;return `<g transform="translate(${x},${y+b}) scale(${flip?-s:s},${s})"><path d="M60,10 Q140,30 170,-20" fill="none" stroke="#D8A0A0" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="70" ry="44" fill="#8A8A92" ${OL(6)}/><circle cx="-60" cy="-36" r="24" fill="#A8A8B0" ${OL(5)}/><circle cx="-60" cy="-36" r="12" fill="#E8B0B0"/><circle cx="-78" cy="-6" r="7" fill="#16131b"/><circle cx="-112" cy="6" r="7" fill="#E07A8A"/></g>`}
function mountains(){let s=BG('#A8D0F0');s+=`<path d="M-500,1000 L-100,420 L250,860 L560,360 L900,820 L1250,460 L1600,1000Z" fill="#7A8AA8" ${OL(6)}/><path d="M-100,420 L-10,550 L-180,540Z M560,360 L660,500 L470,490Z M1250,460 L1340,580 L1160,580Z" fill="#FFF"/>`;
 s+=`<path d="M-500,1000 Q300,880 1600,980 L1600,1100 L-500,1100Z" fill="#5A8A4A"/><rect x="-500" y="1080" width="2100" height="1500" fill="#6A6E78"/>`;return s}
function wireClose(t,fixed){let s=BG('#3A2E24')+`<rect x="-500" y="700" width="2100" height="900" fill="#5A4636"/>`;
 for(let i=0;i<30;i++)s+=`<path d="M${rnd(i)*1080},${760+rnd(i+9)*800} l${30+rnd(i+3)*40},${-10+rnd(i+5)*20}" stroke="#C9A870" stroke-width="5"/>`;
 const cols=['#C62828','#E8C14E','#2E5A8C','#2E9A4A'];
 cols.forEach((c,i)=>{const y=980+i*70;if(fixed||i!==1)s+=`<path d="M-100,${y} C300,${y-40} 700,${y+40} 1200,${y}" stroke="${c}" stroke-width="30" fill="none" ${'stroke-linecap="round"'}/>`;
  else s+=`<path d="M-100,${y} C200,${y-30} 380,${y+10} 470,${y}" stroke="${c}" stroke-width="30" fill="none"/><path d="M470,${y} l20,-8 l10,14 l14,-10" stroke="#C9A870" stroke-width="10" fill="none"/><path d="M610,${y+6} C760,${y+30} 900,${y-30} 1200,${y}" stroke="${c}" stroke-width="30" fill="none"/><path d="M610,${y+6} l-16,10 l-8,-14" stroke="#C9A870" stroke-width="10" fill="none"/>`});
 if(fixed)s+=`<rect x="440" y="1030" width="200" height="50" rx="20" fill="#16131b" ${OL(5)}/>`;
 return s}

function jar(x,y,s,fill=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-130" width="180" height="250" rx="30" fill="#CFE6E0" opacity=".85" ${OL(6)}/><rect x="-70" y="${110-200*fill}" width="140" height="${200*fill}" rx="16" fill="#7FBF8A"/>${[...Array(Math.round(5*fill))].map((_,i)=>`<rect x="-55" y="${90-i*38}" width="110" height="26" rx="4" fill="#5A9A6A" stroke="#3A6A4A" stroke-width="3"/>`).join('')}<rect x="-80" y="-160" width="160" height="40" rx="8" fill="#C9A23A" ${OL(5)}/><path d="M-60,-90 L60,-90" stroke="#fff" stroke-width="8" opacity=".5"/></g>`}
function fuelGauge(x,y,s,v){const a=-150+v*120;return `<g transform="translate(${x},${y}) scale(${s})"><circle r="200" fill="#16131b" ${OL(8)}/><path d="M-150,40 A170,170 0 0 1 150,40" fill="none" stroke="#5A606C" stroke-width="16"/><path d="M-150,40 A170,170 0 0 1 -120,-20" fill="none" stroke="#FF5A4E" stroke-width="16"/>${txt(-150,110,'E',{size:52,weight:900,fill:'#FF5A4E'})}${txt(150,110,'F',{size:52,weight:900})}<g transform="rotate(${a+90})"><path d="M-8,0 L0,-170 L8,0Z" fill="#FF8A3A"/></g><circle r="22" fill="#9AA3B5" ${OL(4)}/><text x="0" y="-60" font-size="40" text-anchor="middle">⛽</text></g>`}
// ---------- серия 12+: новые персонажи ----------
Object.assign(P,{
 mikh:{hair:'#C9C9CF',coat:'#9A3A2E',coatD:'#7A2A22',inner:'#E8D8C0',style:'none',age:2},
 courier:{hair:'#5A3A22',coat:'#F2C230',coatD:'#C89A20',inner:'#2A2A30',style:'boy'},
 gosha:{hair:'#2A2A2A',coat:'#1E3A8A',coatD:'#162C6A',inner:'#F4F1E8',style:'none'},
 lady:{hair:'#B8452E',coat:'#E8D2B0',coatD:'#C8B290',inner:'#16131b',style:'perm',lips:'#C62850'}
});
const _wrap=(o,inner)=>`<g transform="translate(${o.x},${o.y}) scale(${o.s||1})">${inner}</g>`;
function mikh(o){const T=(o.turn||0)*30;let s=person({...o,who:'mikh'});
 s+=_wrap(o,`<path d="M-200,780 L-170,430 Q0,400 170,430 L200,780Z" fill="#2E4A6E" ${OL()}/><path d="M-150,440 L-110,260 M150,440 L110,260" stroke="#2E4A6E" stroke-width="34"/><path d="M-150,440 L-110,260 M150,440 L110,260" stroke="${K}" stroke-width="5" opacity=".5"/><circle cx="-140" cy="450" r="14" fill="#C9CED6" ${OL(4)}/><circle cx="140" cy="450" r="14" fill="#C9CED6" ${OL(4)}/><rect x="-70" y="520" width="140" height="110" rx="10" fill="#26405E" ${OL(5)}/><rect x="-40" y="470" width="14" height="80" fill="#E8C14E" ${OL(3)} transform="rotate(-8 -33 510)"/><path d="M20,480 L40,560 M8,488 L32,480" stroke="#9AA3B5" stroke-width="12" stroke-linecap="round"/>
 <ellipse cx="-152" cy="-50" rx="34" ry="62" fill="#C9C9CF" ${OL(5)}/><ellipse cx="152" cy="-50" rx="34" ry="62" fill="#C9C9CF" ${OL(5)}/><path d="M-70,-168 Q0,-190 70,-168 M-40,-176 Q10,-196 50,-172" stroke="#C9C9CF" stroke-width="7" fill="none"/><ellipse cx="-50" cy="-128" rx="36" ry="14" fill="#fff" opacity=".45"/>
 <path d="M-100,-20 Q-70,-34 -40,-24 M40,-24 Q70,-34 100,-20 M-60,150 Q0,170 60,150" stroke="#B08868" stroke-width="5" fill="none" stroke-linecap="round"/>
 <g transform="translate(${T},0)"><path d="M-86,96 Q-40,58 0,84 Q40,58 86,96 Q60,128 0,104 Q-60,128 -86,96Z" fill="#D8D8DE" ${OL(5)}/></g><rect x="150" y="-60" width="16" height="110" rx="4" fill="#E8C14E" ${OL(3)} transform="rotate(20 158 -5)"/>`);
 return s}
function courier(o){let s=_wrap(o,`<rect x="-310" y="150" width="620" height="430" rx="26" fill="#2EA84A" ${OL()}/><rect x="-310" y="210" width="620" height="24" fill="#1E7A34"/>`)+person({...o,who:'courier'});
 s+=_wrap(o,`<path d="M-335,560 L335,560 M-340,640 L340,640" stroke="#E4E8EE" stroke-width="20"/><path d="M-335,560 L335,560 M-340,640 L340,640" stroke="#9AA3B5" stroke-width="4" stroke-dasharray="2 18"/>
 <path d="M-162,-70 C-170,-238 170,-238 162,-70Z" fill="#16131b" ${OL()}/><path d="M-150,-110 L-270,-92 L-262,-60 L-150,-72Z" fill="#16131b" ${OL(5)}/><circle cx="0" cy="-150" r="14" fill="#F2C230"/>`);return s}
function gosha(o){const T=(o.turn||0)*30;let s=person({...o,who:'gosha'});
 s+=_wrap(o,`<path d="M-152,-40 C-170,-250 170,-250 152,-40 C120,-150 -120,-150 -152,-40Z" fill="#3A3A3A" opacity=".55"/>
 ${[-1,1].map(sx=>`<path d="M${sx*165},262 C${sx*275},320 ${sx*325},450 ${sx*335},780 M${sx*190},258 C${sx*300},318 ${sx*350},450 ${sx*362},780" stroke="#F4F1E8" stroke-width="11" fill="none"/>`).join('')}
 <path d="M0,340 L0,780" stroke="#C9CED6" stroke-width="8"/><path d="M-80,252 Q0,350 80,252" stroke="#E8C14E" stroke-width="12" fill="none"/><path d="M-80,252 Q0,350 80,252" stroke="#9A7A1A" stroke-width="3" fill="none" stroke-dasharray="6 6"/><circle cx="0" cy="318" r="24" fill="#E8C14E" ${OL(4)}/>
 <g transform="translate(${T},0)"><path d="M-96,-48 L-24,-40 M24,-40 L96,-48" stroke="#16131b" stroke-width="14" stroke-linecap="round"/></g>`);return s}
function lady(o){let s=person({...o,who:'lady'});s+=_wrap(o,`<circle cx="-156" cy="66" r="14" fill="#E8C14E" ${OL(3)}/><circle cx="156" cy="66" r="14" fill="#E8C14E" ${OL(3)}/><path d="M-140,250 Q0,330 140,250 L150,300 Q0,380 -150,300Z" fill="#C62850" ${OL(5)}/>`);return s}
function ditch(t){let s=BG('#BFD8EA');
 for(let i=0;i<6;i++){const x=60+i*190;s+=`<rect x="${x-8}" y="560" width="16" height="320" fill="#F4F1E8" ${OL(4)}/><path d="M${x-4},620 l10,0 M${x-6},700 l12,0 M${x-4},790 l9,0" stroke="#16131b" stroke-width="5"/><ellipse cx="${x}" cy="560" rx="80" ry="110" fill="#6AA84A" ${OL(5)}/>`}
 s+=`<rect x="-500" y="860" width="2100" height="40" fill="#7AB85A"/><rect x="-500" y="900" width="2100" height="170" fill="#5A5E68" ${OL(5)}/><path d="M-500,985 L1600,985" stroke="#F4F1E8" stroke-width="10" stroke-dasharray="70 50"/>`;
 s+=`<path d="M-500,1070 L1600,1070 L1600,1250 Q540,1700 -500,1250Z" fill="#5E9A44" ${OL(5)}/><path d="M-500,1250 Q540,1700 1600,1250 L1600,2600 L-500,2600Z" fill="#4E8A38"/>`;
 for(let i=0;i<30;i++)s+=`<path d="M${rnd(i)*1080},${1120+rnd(i+4)*600} l-8,-26 M${rnd(i)*1080+10},${1120+rnd(i+4)*600} l6,-30" stroke="#3A6A2A" stroke-width="5"/>`;
 s+=`<g transform="translate(900,820)"><rect x="-6" y="0" width="12" height="90" fill="#9AA3B5"/><path d="M0,-70 L60,30 L-60,30Z" fill="#F4F1E8" stroke="#C62828" stroke-width="12"/>${txt(0,18,'!',{size:56,weight:900,fill:'#16131b'})}</g>`;
 return s}
// ---------- серия 13 ----------
P.dedcol={hair:'#EDEDF2',coat:'#7A5A3A',coatD:'#5E4428',inner:'#E8E0CC',style:'short',age:2,glasses:true,tie:'#7A2A2A'};
function dedcol(o){let s=person({...o,who:'dedcol'});const T=(o.turn||0)*30;
 s+=_wrap(o,`<path d="M-175,-110 C-170,-250 170,-250 175,-110 Q0,-150 -175,-110Z" fill="#3A3A48" ${OL()}/><circle cx="10" cy="-232" r="14" fill="#3A3A48" ${OL(4)}/>
 <g transform="translate(${T},0)"><path d="M-110,90 Q-120,200 0,230 Q120,200 110,90 Q60,140 0,128 Q-60,140 -110,90Z" fill="#EDEDF2" ${OL(5)}/><path d="M-40,110 Q0,124 40,110" stroke="#16131b" stroke-width="6" fill="none"/></g>
 ${[0,1,2,3].map(i=>`<path d="M${-300+i*30},${420+i*90} L${-120},${430+i*90} M${120},${430+i*90} L${300-i*30},${420+i*90}" stroke="#5E4428" stroke-width="4" opacity=".6"/>`).join('')}`);return s}
let _amg=0;
function amgRim(x,y,R,rot=0){const id='amg'+(_amg++);
 let s=`<g transform="translate(${x},${y})"><defs><radialGradient id="${id}f" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#F4F6FA"/><stop offset=".55" stop-color="#C4C9D2"/><stop offset="1" stop-color="#8A909A"/></radialGradient><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#9AA0AA"/><stop offset="1" stop-color="#E8ECF2"/></linearGradient><radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>`;
 // шина
 s+=`<circle r="${R}" fill="#1A1A1E" ${OL(6)}/><circle r="${R*0.97}" fill="none" stroke="#26262C" stroke-width="${R*0.03}" stroke-dasharray="${R*0.05} ${R*0.03}"/><circle r="${R*0.86}" fill="#222228"/>`;
 s+=`<path id="${id}p" d="M${-R*0.8},0 A${R*0.8},${R*0.8} 0 0 1 ${R*0.8},0" fill="none"/><text font-family="Inter" font-weight="900" font-size="${R*0.085}" fill="#5A5A62" letter-spacing="${R*0.012}"><textPath href="#${id}p" startOffset="50%" text-anchor="middle">PIRELLI · P ZERO · 225/50 R16</textPath></text>`;
 s+=`<path d="M${-R*0.62},${-R*0.6} A${R*0.86},${R*0.86} 0 0 1 ${R*0.2},${-R*0.84}" stroke="#4A4A52" stroke-width="${R*0.03}" fill="none" opacity=".8"/>`;
 // обод и лицо
 s+=`<circle r="${R*0.74}" fill="url(#${id}l)" ${OL(4)}/><circle r="${R*0.68}" fill="#7A808A"/><circle r="${R*0.66}" fill="url(#${id}f)"/>`;
 s+=`<g transform="rotate(${rot})">`;
 for(let k=0;k<8;k++){const a=k*45;s+=`<g transform="rotate(${a})"><path d="M${-R*0.1},${-R*0.32} Q0,${-R*0.36} ${R*0.1},${-R*0.32} L${R*0.11},${-R*0.56} Q0,${-R*0.62} ${-R*0.11},${-R*0.56}Z" fill="#2A2C32" stroke="#6A707A" stroke-width="${R*0.015}"/><path d="M${-R*0.08},${-R*0.36} L${-R*0.09},${-R*0.54}" stroke="#4A4E56" stroke-width="${R*0.03}"/><path d="M${R*0.11},${-R*0.33} L${R*0.12},${-R*0.56}" stroke="#F4F6FA" stroke-width="${R*0.012}" opacity=".7"/></g>`}
 s+=`<circle r="${R*0.3}" fill="url(#${id}f)" stroke="#8A909A" stroke-width="${R*0.015}"/>`;
 for(let k=0;k<5;k++)s+=`<g transform="rotate(${k*72+36})"><circle cy="${-R*0.2}" r="${R*0.04}" fill="#5A5E66" ${OL(2)}/><polygon points="${[...Array(6)].map((_,q)=>`${Math.cos(q*Math.PI/3)*R*0.028},${-R*0.2+Math.sin(q*Math.PI/3)*R*0.028}`).join(' ')}" fill="#B8BEC8"/></g>`;
 s+=`<circle r="${R*0.12}" fill="#16131b" stroke="#C9CED6" stroke-width="${R*0.02}"/><g stroke="#E8ECF2" stroke-width="${R*0.018}" stroke-linecap="round"><path d="M0,0 L0,${-R*0.09}"/><path d="M0,0 L${R*0.078},${R*0.045}"/><path d="M0,0 L${-R*0.078},${R*0.045}"/></g><circle r="${R*0.095}" fill="none" stroke="#E8ECF2" stroke-width="${R*0.012}"/>`;
 s+=`<rect x="${-R*0.06}" y="${R*0.55}" width="${R*0.12}" height="${R*0.045}" rx="${R*0.01}" fill="#16131b"/>`;
 s+=`</g>${txt(0,R*0.5,'AMG',{size:R*0.085,weight:900,fill:'#3A3E46'})}`;
 // вентиль и блик
 s+=`<rect x="${R*0.6}" y="${-R*0.2}" width="${R*0.04}" height="${R*0.08}" rx="${R*0.01}" fill="#2A2A30" transform="rotate(30)"/><circle r="${R*0.66}" fill="url(#${id}h)"/><path d="M${-R*0.55},${-R*0.35} A${R*0.65},${R*0.65} 0 0 1 ${R*0.1},${-R*0.64}" stroke="#fff" stroke-width="${R*0.035}" fill="none" opacity=".75" stroke-linecap="round"/><ellipse cx="${-R*0.3}" cy="${-R*0.42}" rx="${R*0.12}" ry="${R*0.04}" fill="#fff" opacity=".6" transform="rotate(-35 ${-R*0.3} ${-R*0.42})"/></g>`;
 return s}
function tarp(x,y,s,q=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="6" rx="600" ry="30" fill="#000" opacity=".3"/><path d="M-580,0 C-600,-120 -520,-200 -380,-230 C-260,-330 120,-360 260,-250 C420,-230 560,-180 590,-80 L600,0Z" fill="#4A6A8A" ${OL(8)}/>${[-380,-180,40,240,420].map((fx,i)=>`<path d="M${fx},-${200+(i%2)*60} Q${fx+30},-100 ${fx-10},0" stroke="#2E4A66" stroke-width="7" fill="none"/>`).join('')}<path d="M-580,0 L600,0" stroke="#2E3A4A" stroke-width="14"/>${q?txt(0,-110,'?',{size:150,weight:900,fill:'#E8C14E',stroke:'#000',sw:12}):''}</g>`}
function trunkGlow(t,x,y,s){const k=Math.min(1,t*3);let r=`<g transform="translate(${x},${y}) scale(${s})">`;
 for(let i=0;i<9;i++){const a=-150+i*15+Math.sin(t*2+i)*3;r+=`<path d="M-470,-230 L${-470+Math.cos(a*Math.PI/180)*1500},${-230+Math.sin(a*Math.PI/180)*1500} L${-470+Math.cos((a+6)*Math.PI/180)*1500},${-230+Math.sin((a+6)*Math.PI/180)*1500}Z" fill="#FFE39A" opacity="${0.22*k}"/>`}
 r+=`<circle cx="-470" cy="-240" r="${180+Math.sin(t*6)*12}" fill="#FFE39A" opacity="${0.45*k}"/><g transform="rotate(${55*k} -340 -224)"><path d="M-340,-224 L-560,-210 L-566,-185 L-340,-200Z" fill="#4E5E4E" ${OL(6)}/></g></g>`;return r}
// ---------- серия 14 ----------
P.rich={hair:'#1A1A1A',coat:'#F4F4F0',coatD:'#D8D8D0',inner:'#2E6AA8',style:'short'};
function rich(o){const T=(o.turn||0)*30;return person({...o,who:'rich'})+_wrap(o,`<g transform="translate(${T},0)"><rect x="-108" y="-28" width="96" height="62" rx="22" fill="#16131b" ${OL(5)}/><rect x="12" y="-28" width="96" height="62" rx="22" fill="#16131b" ${OL(5)}/><path d="M-12,-6 L12,-6" stroke="#16131b" stroke-width="8"/><path d="M-90,-14 L-60,-14 M30,-14 L60,-14" stroke="#fff" stroke-width="6" opacity=".5"/></g><path d="M-120,-150 Q0,-200 120,-150" stroke="#fff" stroke-width="8" fill="none" opacity=".35"/><rect x="250" y="600" width="70" height="40" rx="10" fill="#E8C14E" ${OL(4)}/>`)}
function cat(x,y,s,t){const w=Math.sin(t*4)*12,bl=(t%3)<0.12;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M120,40 Q${220+w},-40 ${180+w},-140" stroke="#E08A3A" stroke-width="34" fill="none" stroke-linecap="round" ${''}/><ellipse cx="0" cy="40" rx="150" ry="100" fill="#E08A3A" ${OL(7)}/><path d="M-60,0 L-40,60 M0,-10 L0,60 M60,0 L40,60" stroke="#B86A2A" stroke-width="10"/><circle cx="-120" cy="-60" r="95" fill="#E08A3A" ${OL(7)}/><path d="M-200,-110 L-190,-210 L-130,-140Z M-110,-145 L-50,-210 L-40,-110Z" fill="#E08A3A" ${OL(6)}/><path d="M-185,-140 L-180,-185 L-150,-150Z M-90,-150 L-58,-185 L-55,-130Z" fill="#F4A8A0"/>${bl?`<path d="M-165,-70 L-135,-70 M-105,-70 L-75,-70" stroke="#16131b" stroke-width="7"/>`:`<ellipse cx="-150" cy="-70" rx="16" ry="20" fill="#9ACD32" ${OL(4)}/><ellipse cx="-90" cy="-70" rx="16" ry="20" fill="#9ACD32" ${OL(4)}/><ellipse cx="-150" cy="-68" rx="5" ry="15" fill="#16131b"/><ellipse cx="-90" cy="-68" rx="5" ry="15" fill="#16131b"/>`}<path d="M-128,-34 L-112,-34 L-120,-24Z" fill="#F4A8A0"/><path d="M-120,-24 Q-135,-8 -150,-18 M-120,-24 Q-105,-8 -90,-18" stroke="#16131b" stroke-width="5" fill="none"/><path d="M-170,-30 L-240,-40 M-170,-20 L-240,-14 M-70,-30 L0,-40 M-70,-20 L0,-14" stroke="#16131b" stroke-width="3"/></g>`}
const taxiSign=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-40" width="140" height="44" rx="8" fill="#F2C230" ${OL(5)}/>${txt(0,-8,'TAXI',{size:28,weight:900,fill:'#16131b'})}</g>`;
// ---------- серия 15 ----------
Object.assign(P,{leather:{hair:'#1A1A1A',coat:'#1E1E22',coatD:'#141418',inner:'#E8E8EC',style:'none',age:1},
 blogger:{hair:'#E86AA8',coat:'#7A5AE0',coatD:'#5E44B8',inner:'#F4F1E8',style:'bangs'}});
function leather(o){const T=(o.turn||0)*30;return person({...o,who:'leather'})+_wrap(o,`<ellipse cx="-40" cy="-140" rx="44" ry="18" fill="#fff" opacity=".45"/><path d="M-130,70 Q-120,170 0,190 Q120,170 130,70" fill="#3A3A40" opacity=".18"/>
 <path d="M-130,250 L-60,470 L-20,300 Z M130,250 L60,470 L20,300 Z" fill="#2E2E34" ${OL(5)}/><path d="M0,330 L0,780" stroke="#9AA3B5" stroke-width="7"/><path d="M-250,520 L-150,520 M150,520 L250,520" stroke="#3A3A42" stroke-width="10"/><path d="M-230,330 Q-260,420 -280,520" stroke="#fff" stroke-width="10" opacity=".18" fill="none"/>
 <g transform="translate(${T},0)"><path d="M30,112 L110,96" stroke="#D8B890" stroke-width="8" stroke-linecap="round"/></g>`)}
function blogger(o){return person({...o,who:'blogger',arm:'phone'})+_wrap(o,`<path d="M-200,260 Q0,220 200,260 L190,320 Q0,290 -190,320Z" fill="#5E44B8" ${OL(5)}/><circle cx="-20" cy="450" r="140" fill="none" stroke="#FFF4C8" stroke-width="14" opacity=".8"/><text x="120" y="420" font-size="70">✨</text>`)}
function frameClose(t,k){let s=BG('#2A2A30')+overlay('#000',0.2);
 s+=`<g transform="translate(540,1020)"><rect x="-600" y="-110" width="1200" height="220" fill="#6A4A30" ${OL(9)}/><rect x="-600" y="-110" width="1200" height="40" fill="#8A6040"/>`;
 for(let i=0;i<26;i++)s+=`<ellipse cx="${-560+rnd(i)*1120}" cy="${-80+rnd(i+4)*160}" rx="${16+rnd(i+2)*40}" ry="${8+rnd(i+3)*16}" fill="${i%3?'#9A5226':'#4A2A14'}" opacity=".85"/>`;
 for(let i=0;i<10;i++)s+=`<circle cx="${-500+rnd(i+30)*1000}" cy="${-40+rnd(i+40)*90}" r="${10+rnd(i+50)*18}" fill="#16131b" opacity=".9"/>`;
 if(k>0){s+=`<path d="M-90,-60 L-30,-90 L40,-70 L90,-20 L60,50 L-20,70 L-80,30Z" fill="#0A0A0E" ${OL(5)}/>`;for(let i=0;i<14;i++){const a=i*26,d=60+((t*120+i*30)%220);s+=`<rect x="${Math.cos(a)*d}" y="${Math.sin(a)*d*0.6+d*0.4}" width="14" height="10" fill="#9A5226" transform="rotate(${a*20} ${Math.cos(a)*d} ${Math.sin(a)*d})" opacity="${Math.max(0,1-d/280)}"/>`}}
 const hy=k>0?-40:-260-Math.abs(Math.sin(t*6))*120;
 s+=`<g transform="translate(0,${hy}) rotate(${k>0?8:-20})"><rect x="-26" y="-560" width="52" height="420" rx="16" fill="#A8743A" ${OL(7)}/><rect x="-110" y="-150" width="220" height="110" rx="14" fill="#5A5E66" ${OL(8)}/><rect x="-110" y="-150" width="220" height="30" fill="#8A8E96"/></g></g>`;
 return s}
const bigSmoke=(x,y,t,n=7)=>[...Array(n)].map((_,i)=>{const k=(t*0.8+i/n)%1;return `<circle cx="${x-k*160+Math.sin(i*2)*40}" cy="${y-k*520}" r="${40+k*150}" fill="#1A1A1E" opacity="${(1-k)*0.75}"/>`}).join('');
function ambulance(x,y,s){return carHD({x,y,s,model:'sprinter',col:'#F4F4F0'})+`<g transform="translate(${x},${y}) scale(${s})"><rect x="-600" y="-200" width="1180" height="46" fill="#D8322C"/><rect x="-560" y="-140" width="400" height="30" fill="#F2C230"/><g transform="translate(-160,-420)"><rect x="-60" y="-20" width="120" height="40" fill="#D8322C"/><rect x="-20" y="-60" width="40" height="120" fill="#D8322C"/></g><rect x="-60" y="-608" width="140" height="34" rx="10" fill="#4FA3FF" ${OL(5)}/></g>`}
function road(t,speed){let s=BG('#BFE0F0')+`<rect x="-500" y="1000" width="2100" height="1600" fill="#5A5E68"/>`;for(let i=0;i<10;i++){const x=((-t*speed+i*300)%3000+3000)%3000-800;s+=`<rect x="${x}" y="1450" width="160" height="24" fill="#E8E8EC"/>`;const tx=((-t*speed*0.4+i*260)%2800+2800)%2800-600;s+=`<path d="M${tx},1000 L${tx+60},${760-rnd(i)*120} L${tx+120},1000Z" fill="#3A7A44" ${OL(5)}/>`}return s}
