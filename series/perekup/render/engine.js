// ---------- «ПЕРЕКУП С НУЛЯ»: машины, фоны, HUD ----------
Object.assign(P,{
 hero:{hair:'#2A1E18',coat:'#2E3138',coatD:'#23252B',inner:'#E8C14E',style:'boy'},
 seller:{hair:'#6A6A70',coat:'#6A5A44',coatD:'#54462F',inner:'#B8452E',style:'short',age:1,cap:'#3A3A40'},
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
  focus:'C-220,-215 -100,-242 60,-240 C180,-237 260,-150 340,-95'}[k];
 let s=`<g transform="translate(${o.x},${o.y}) scale(${o.flip?-sc:sc},${sc})">`;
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
 // колёса
 for(const wx of [-340,350]){s+=`<path d="M${wx-130},70 A130,130 0 0 1 ${wx+130},70" fill="#1A1A1E"/><circle cx="${wx}" cy="70" r="105" fill="#2A2A30" ${OL(9)}/><circle cx="${wx}" cy="70" r="58" fill="${o.wheel||'#B8BEC8'}" ${OL(6)}/>${[0,1,2,3,4].map(i=>`<path d="M${wx},70 L${wx+Math.cos(i*1.256+(o.spin||0))*52},${70+Math.sin(i*1.256+(o.spin||0))*52}" stroke="${K}" stroke-width="7"/>`).join('')}`}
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
