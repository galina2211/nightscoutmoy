// ===== Flip from $0 (YouTube) — full-body characters, backgrounds, UI =====
const scenes=[];function S(a,b,fn){if(b>a)scenes.push({a,b,fn})}
const SKN={light:'#F2C9A5',tan:'#D9A47A',dark:'#8A5A3C',old:'#EAC3A0'};
function limbY(x1,y1,cx,cy,x2,y2,col,w){const d=`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
 return `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+12}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`}
// arm: shoulder (sx,sy) , angle a (deg, 0=down, +fwd), bend b
function armPts(sx,sy,a,b,L1=118,L2=108){const a1=a*Math.PI/180,a2=(a+b)*Math.PI/180;
 const ex=sx+Math.sin(a1)*L1,ey=sy+Math.cos(a1)*L1,hx=ex+Math.sin(a2)*L2,hy=ey+Math.cos(a2)*L2;return {ex,ey,hx,hy}}
const POSE={idle:{l:[8,6],r:[-8,-6]},point:{l:[8,6],r:[-88,-12]},wave:{l:[8,6],r:[-150,-30]},hold:{l:[26,-70],r:[-26,70]},shrug:{l:[34,90],r:[-34,-90]},up:{l:[160,10],r:[-160,-10]},cross:{l:[20,-110],r:[-20,110]},hip:{l:[42,-88],r:[-42,88]},phone:{l:[8,6],r:[-62,-100]},give:{l:[8,6],r:[-82,-8]},think:{l:[8,6],r:[-40,-130]}};
// fig: full-body toon. o:{x,y(feet),s,flip,skin,hair,hs,top,ts,bot,shoes,beard,glass,hat,mouth,pose,look,bob,id,cap,belly}
function fig(o){
 const id=o.id||'f',s=o.s||1,sk=SKN[o.skin||'light']||o.skin,hair=o.hair||'#4A2E22',top=o.top||'#D9A43B',bot=o.bot||'#2E4A78',shoes=o.shoes||'#2A2A30';
 const t=o.t??FRAME/FPS,bob=o.bob??Math.sin(t*3)*3,pose=(typeof o.pose==='string'?POSE[o.pose]:o.pose)||POSE.idle;
 const talk=o.talk?Math.abs(Math.sin(t*14))>0.35:false;const mouth=o.mouth||(talk?'open':'smile');
 const blink=(t*0.9+(o.seed||0))%3.2<0.1;const lk=o.look||[0,0];const belly=o.belly||0;
 const wob=o.talk?Math.sin(t*9)*4:0;
 let g=`<g transform="translate(${o.x},${o.y}) scale(${(o.flip?-1:1)*s},${s}) rotate(${o.rot||0})">`;
 g+=`<ellipse cx="0" cy="4" rx="${88+belly*0.3}" ry="14" fill="#000" opacity=".25"/>`;
 // legs
 const lw=o.walk?Math.sin(t*9)*18:0;
 for(const [sx,dx] of [[-1,-lw],[1,lw]]){const lx=sx*30;
  g+=`<path d="M${lx},-170 L${lx+dx*0.4},-78" stroke="${K}" stroke-width="${48+8}" stroke-linecap="round"/><path d="M${lx},-170 L${lx+dx*0.4},-78" stroke="${bot}" stroke-width="48" stroke-linecap="round"/>`;
  g+=`<path d="M${lx-34+dx*0.4},-86 L${lx+dx*0.4-26},-30 Q${lx+dx*0.4-26},-6 ${lx+dx*0.4+2},-6 L${lx+dx*0.4+52},-6 Q${lx+dx*0.4+62},-6 ${lx+dx*0.4+54},-24 L${lx+dx*0.4+34},-40 L${lx+dx*0.4+22},-86Z" fill="${shoes}" ${OL(6)}/>`;
  if(o.shorts){g+=`<rect x="${lx-26+dx*0.4*0.4}" y="-82" width="52" height="30" fill="${sk}" ${OL(5)}/>`}}
 if(o.shorts)g+=`<path d="M-62,-172 L62,-172 L66,-120 L6,-112 L0,-130 L-6,-112 L-66,-120Z" fill="${bot}" ${OL(6)}/>`;
 // torso
 const tw=76+belly,ty=-290+bob*0.5;
 const body=`M${-tw},${ty+14} C${-tw-8},${ty+80} ${-tw-4},${ty+140} ${-tw+6},-160 L${tw-6},-160 C${tw+4},${ty+140} ${tw+8},${ty+80} ${tw},${ty+14} C${tw-20},${ty-14} ${-tw+20},${ty-14} ${-tw},${ty+14}Z`;
 // back arm first (right arm in pose = viewer's left when not flipped)
 const arm=(side,pr)=>{const sx=side*(tw-6),sy=ty+26;const p=armPts(sx,sy,pr[0]+(o.talk?Math.sin(t*5+side)*6:0),pr[1]);
  let a=limbY(sx,sy,(sx+p.ex)/2+side*8,(sy+p.ey)/2,p.ex,p.ey,o.ts==='suit'?'#22252E':top,34)+limbY(p.ex,p.ey,p.ex,p.ey,p.hx,p.hy,o.ts==='suit'?'#22252E':top,30);
  a+=`<circle cx="${p.hx}" cy="${p.hy}" r="19" fill="${sk}" ${OL(5)}/>`;return {a,p}};
 const La=arm(1,pose.l),Ra=arm(-1,pose.r);
 g+=Ra.a;
 g+=`<path d="${body}" fill="${top}" ${OL(7)}/>`;
 if(o.ts==='hoodie'){g+=`<path d="M-44,${ty+10} Q0,${ty+54} 44,${ty+10}" fill="none" ${OL(5)}/><path d="M-20,${ty+30} L-24,${ty+90} M20,${ty+30} L24,${ty+90}" stroke="#F4E6C4" stroke-width="5" stroke-linecap="round"/><path d="M-60,-176 Q0,-150 60,-176 L60,-160 L-60,-160Z" fill="${top}" ${OL(5)}/><path d="M-30,-205 L30,-205 L30,-168 L-30,-168Z" fill="#00000022"/>`}
 if(o.ts==='polo'){g+=`<path d="M-40,${ty+6} L0,${ty+40} L40,${ty+6}" fill="#fff" ${OL(5)}/><path d="M0,${ty+40} L0,${ty+90}" ${OL(4)}/>`}
 if(o.ts==='suit'){g+=`<path d="M-30,${ty+8} L0,${ty+70} L30,${ty+8}Z" fill="#F4F4F6" ${OL(4)}/><path d="M-6,${ty+22} L6,${ty+22} L10,${ty+90} L0,${ty+104} L-10,${ty+90}Z" fill="#B3262E" ${OL(3)}/><path d="M-30,${ty+8} L-12,${ty+120} L-70,${ty+150}" fill="none" ${OL(4)}/><path d="M30,${ty+8} L12,${ty+120} L70,${ty+150}" fill="none" ${OL(4)}/>`}
 if(o.ts==='overalls'){g+=`<path d="M${-tw+8},${ty+90} L${tw-8},${ty+90} L${tw-6},-160 L${-tw+6},-160Z" fill="${o.bibs||'#3A5A8C'}" ${OL(5)}/><rect x="-22" y="${ty+100}" width="44" height="34" rx="6" fill="#2A4A78" ${OL(4)}/><path d="M${-tw+20},${ty+10} L${-tw+30},${ty+90} M${tw-20},${ty+10} L${tw-30},${ty+90}" stroke="${o.bibs||'#3A5A8C'}" stroke-width="14" stroke-linecap="round"/>`}
 if(o.ts==='jacket'){g+=`<path d="M0,${ty+8} L0,-160" ${OL(5)}/><path d="M-46,${ty+10} L0,${ty+50} L46,${ty+10}" fill="${o.tee||'#E8E8EE'}" ${OL(4)}/>`}
 if(o.ts==='shirt'){g+=`<path d="M-34,${ty+6} L0,${ty+34} L34,${ty+6}" fill="#fff" ${OL(4)}/><path d="M0,${ty+34} L0,-162" ${OL(3)}/>${[0,1,2].map(i=>`<circle cx="0" cy="${ty+60+i*34}" r="4" fill="#16131b"/>`).join('')}`}
 if(o.belt)g+=`<rect x="${-tw+6}" y="-172" width="${(tw-6)*2}" height="14" fill="#3A2A1C" ${OL(4)}/><rect x="-14" y="-175" width="28" height="20" rx="4" fill="#E8C14E" ${OL(3)}/>`;
 g+=La.a;
 // held item
 if(o.hold){const hp=(o.holdHand==='l'?La:Ra).p;g+=`<g transform="translate(${hp.hx},${hp.hy})">${o.hold}</g>`}
 // neck + head
 const hy=ty-82+bob;
 g+=`<rect x="-20" y="${ty-22}" width="40" height="36" rx="12" fill="${sk}" ${OL(5)}/>`;
 const hr=o.head||92;
 // hair back
 if(o.hs==='long'||o.hs==='bob')g+=`<path d="M${-hr-8},${hy} C${-hr-10},${hy-hr-30} ${hr+10},${hy-hr-30} ${hr+8},${hy} L${hr+14},${hy+hr+30} Q${hr-20},${hy+hr+54} ${hr-50},${hy+hr+10} L${-hr+50},${hy+hr+10} Q${-hr+20},${hy+hr+54} ${-hr-14},${hy+hr+30}Z" fill="${hair}" ${OL(6)}/>`;
 if(o.hs==='bun')g+=`<circle cx="0" cy="${hy-hr-8}" r="30" fill="${hair}" ${OL(6)}/>`;
 g+=`<ellipse cx="${-hr+4}" cy="${hy+10}" rx="14" ry="22" fill="${sk}" ${OL(5)}/><ellipse cx="${hr-4}" cy="${hy+10}" rx="14" ry="22" fill="${sk}" ${OL(5)}/>`;
 g+=`<ellipse cx="0" cy="${hy}" rx="${hr}" ry="${hr*0.98}" fill="${sk}" ${OL(7)}/>`;
 // beard
 if(o.beard)g+=`<path d="M${-hr+6},${hy+10} C${-hr+10},${hy+hr+20} ${hr-10},${hy+hr+20} ${hr-6},${hy+10} C${hr-30},${hy+40} ${-hr+30},${hy+40} ${-hr+6},${hy+10}Z" fill="${o.beard}" ${OL(5)}/>`;
 // hair front
 const hs=o.hs||'short';
 if(hs==='short'||hs==='long'||hs==='bob')g+=`<path d="M${-hr-2},${hy-6} C${-hr-6},${hy-hr-18} ${hr+6},${hy-hr-18} ${hr+2},${hy-6} C${hr-14},${hy-50} ${-hr+24},${hy-56} ${-hr-2},${hy-6}Z" fill="${hair}" ${OL(6)}/>`;
 if(hs==='buzz')g+=`<path d="M${-hr+2},${hy-26} C${-hr+10},${hy-hr-6} ${hr-10},${hy-hr-6} ${hr-2},${hy-26} C${hr-30},${hy-52} ${-hr+30},${hy-52} ${-hr+2},${hy-26}Z" fill="${hair}" opacity=".85"/>`;
 if(hs==='grey')g+=`<path d="M${-hr-2},${hy-10} C${-hr},${hy-hr-14} ${hr},${hy-hr-14} ${hr+2},${hy-10} C${hr-18},${hy-40} ${-hr+18},${hy-40} ${-hr-2},${hy-10}Z" fill="#CFCFD6" ${OL(6)}/>`;
 if(hs==='slick')g+=`<path d="M${-hr},${hy-14} C${-hr+4},${hy-hr-10} ${hr-4},${hy-hr-10} ${hr},${hy-14} C${hr-20},${hy-60} ${-hr+30},${hy-66} ${-hr},${hy-14}Z" fill="${hair}" ${OL(6)}/>`;
 if(hs==='bun'||hs==='curly')g+=`<path d="M${-hr-2},${hy-6} C${-hr-6},${hy-hr-18} ${hr+6},${hy-hr-18} ${hr+2},${hy-6} C${hr-14},${hy-46} ${-hr+24},${hy-50} ${-hr-2},${hy-6}Z" fill="${hair}" ${OL(6)}/>`;
 // face
 const ex=hr*0.36,ey=hy+4;
 for(const sx of [-1,1]){
  if(blink)g+=`<path d="M${sx*ex-20},${ey} Q${sx*ex},${ey+8} ${sx*ex+20},${ey}" fill="none" ${OL(5)}/>`;
  else g+=`<ellipse cx="${sx*ex}" cy="${ey}" rx="21" ry="24" fill="#fff" ${OL(5)}/><circle cx="${sx*ex+lk[0]}" cy="${ey+lk[1]}" r="10" fill="#2B1B10"/><circle cx="${sx*ex+lk[0]+3}" cy="${ey+lk[1]-4}" r="3.6" fill="#fff"/>`;
  g+=`<path d="M${sx*ex-24},${ey-34+(o.brow||0)*sx*-0.5} L${sx*ex+24},${ey-34-(o.brow||0)*sx*-0.5}" stroke="${o.hs==='grey'?'#9A9AA2':K}" stroke-width="9" stroke-linecap="round"/>`}
 if(o.glass)g+=`<g fill="${o.glassTint||'none'}" ${OL(5)}>${[-1,1].map(sx=>`<rect x="${sx*ex-30}" y="${ey-26}" width="60" height="48" rx="14" ${o.glassTint?'opacity=".85"':''}/>`).join('')}<path d="M${-ex+30},${ey-6} L${ex-30},${ey-6}"/></g>`;
 g+=`<path d="M-4,${ey+16} Q12,${ey+34} -6,${ey+40}" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
 const my=hy+hr*0.55;
 if(mouth==='open')g+=`<ellipse cx="0" cy="${my}" rx="22" ry="${12+Math.abs(Math.sin(t*14))*10}" fill="#5A2A2A" ${OL(5)}/>`;
 else if(mouth==='smile')g+=`<path d="M-26,${my-4} Q0,${my+22} 26,${my-4}" fill="none" ${OL(6)}/>`;
 else if(mouth==='grin')g+=`<path d="M-32,${my-8} Q0,${my+34} 32,${my-8}Z" fill="#fff" ${OL(5)}/>`;
 else if(mouth==='sad')g+=`<path d="M-24,${my+10} Q0,${my-12} 24,${my+10}" fill="none" ${OL(6)}/>`;
 else if(mouth==='shock')g+=`<ellipse cx="0" cy="${my+4}" rx="18" ry="24" fill="#5A2A2A" ${OL(5)}/>`;
 else g+=`<path d="M-22,${my} L22,${my}" ${OL(6)}/>`;
 // hats
 if(o.hat==='cap'){g+=`<path d="M${-hr},${hy-18} C${-hr+4},${hy-hr-16} ${hr-4},${hy-hr-16} ${hr},${hy-18}Z" fill="${o.hatCol||'#C62828'}" ${OL(6)}/><path d="M${hr-8},${hy-22} L${hr+60},${hy-8} L${hr-8},${hy-4}Z" fill="${o.hatCol||'#C62828'}" ${OL(5)}/>`}
 if(o.hat==='cowboy'){g+=`<path d="M${-hr-50},${hy-30} Q0,${hy-8} ${hr+50},${hy-30} Q${hr+30},${hy-48} ${hr-10},${hy-52} L${hr-26},${hy-hr-34} Q0,${hy-hr-52} ${-hr+26},${hy-hr-34} L${-hr+10},${hy-52} Q${-hr-30},${hy-48} ${-hr-50},${hy-30}Z" fill="#8A5A30" ${OL(6)}/><path d="M${-hr+10},${hy-52} Q0,${hy-40} ${hr-10},${hy-52}" fill="none" stroke="#3A2414" stroke-width="10"/>`}
 if(o.hat==='hard'){g+=`<path d="M${-hr-6},${hy-24} C${-hr},${hy-hr-30} ${hr},${hy-hr-30} ${hr+6},${hy-24}Z" fill="#F2C21B" ${OL(6)}/><rect x="${-hr-16}" y="${hy-28}" width="${2*hr+32}" height="14" rx="6" fill="#F2C21B" ${OL(5)}/>`}
 if(o.hat==='fedora'){g+=`<path d="M${-hr-34},${hy-22} Q0,${hy-2} ${hr+34},${hy-22} Q${hr},${hy-40} ${hr-24},${hy-46} L${hr-30},${hy-hr-26} Q0,${hy-hr-40} ${-hr+30},${hy-hr-26} L${-hr+24},${hy-46} Q${-hr},${hy-40} ${-hr-34},${hy-22}Z" fill="#2A2A32" ${OL(6)}/><path d="M${-hr+24},${hy-46} Q0,${hy-34} ${hr-24},${hy-46}" fill="none" stroke="#B3262E" stroke-width="9"/>`}
 if(o.mustache)g+=`<path d="M-32,${my-24} Q-16,${my-36} 0,${my-22} Q16,${my-36} 32,${my-24} Q16,${my-12} 0,${my-18} Q-16,${my-12} -32,${my-24}Z" fill="${o.mustache}" ${OL(4)}/>`;
 if(o.cane)g+=`<path d="M${(La.p.hx)},${La.p.hy} L${La.p.hx+6},-6" stroke="#6A4A2A" stroke-width="12" stroke-linecap="round"/><path d="M${La.p.hx-20},${La.p.hy} Q${La.p.hx-20},${La.p.hy-24} ${La.p.hx},${La.p.hy-24}" fill="none" stroke="#6A4A2A" stroke-width="12"/>`;
 return g+`</g>`}
// speech bubble: x,y = tail tip
function bubble(x,y,text,{w=420,size=36,col='#fff',dir=1}={}){
 const lines=wrap(text,Math.max(10,Math.floor(w/(size*0.58))));const h=lines.length*size*1.25+36;
 return `<g transform="translate(${x},${y})"><path d="M${-w/2},${-h-40} h${w} a24,24 0 0 1 24,24 v${h-48} a24,24 0 0 1 -24,24 h${-w/2+30*dir+60} l${-26*dir},40 l${-14*dir},-40 h${-w/2+30*dir+0} a24,24 0 0 1 -24,-24 v${-(h-48)} a24,24 0 0 1 24,-24Z" fill="${col}" ${OL(5)}/>${lines.map((l,i)=>txt(0,-h-40+36+size*0.8+i*size*1.25,l,{size,fill:K,weight:800})).join('')}</g>`}
// ===== US cars (added to HD) =====
HD.civic={wb:[-320,330],r:80,clr:44,calip:'#4A4E56',rim:'five',rimCol:'#C9CED6',
 body:'M556,-80 C566,-110 562,-150 546,-170 C470,-186 380,-200 292,-212 C230,-286 168,-326 96,-334 L-170,-336 C-250,-324 -310,-286 -350,-236 C-430,-232 -500,-224 -542,-206 C-564,-180 -570,-130 -562,-84 L-538,-58 L536,-58 Z',
 dlo:'M276,-216 C220,-280 164,-318 94,-324 L-166,-326 C-236,-314 -290,-282 -328,-240 Z',
 glass:['M258,-220 C208,-274 160,-306 98,-314 L-30,-315 L-30,-226 Z','M-52,-226 L-52,-315 L-160,-316 C-222,-306 -266,-280 -300,-238 Z'],
 doors:'M270,-214 L274,-60 M-42,-228 L-44,-58 M-340,-238 L-342,-130 C-338,-96 -318,-72 -290,-62',handles:[[150,-206],[-170,-210]],
 mirror:'M262,-224 L306,-232 C320,-226 320,-208 304,-204 L268,-206Z',head:'M546,-170 C518,-180 486,-188 452,-190 L462,-160 C496,-158 526,-156 552,-152 Z',
 tail:'M-542,-206 L-500,-216 L-496,-176 L-552,-168 Z',intake:'M562,-128 L534,-128 L534,-92 L562,-92 Z',belt:-226,exhaust:[-548,-60],badgePos:[-470,-164],badge:'CIVIC',
 bumperF:'M566,-118 L540,-118 L536,-66 L566,-72Z',bumperR:'M-572,-116 L-546,-116 L-540,-64 L-570,-70Z'};
HD.f150={wb:[-390,330],r:98,clr:58,calip:'#4A4E56',rim:'five',rimCol:'#C9CED6',
 body:'M640,-96 C652,-136 650,-204 632,-250 C560,-266 440,-280 340,-296 C290,-364 250,-402 190,-414 L-70,-418 C-100,-414 -112,-400 -118,-372 L-122,-314 L-628,-310 C-640,-304 -648,-284 -648,-254 L-652,-124 L-640,-86 L-610,-62 L610,-62 Z',
 dlo:'M322,-300 C280,-360 244,-394 190,-404 L-64,-408 C-92,-404 -104,-392 -108,-366 L-110,-304 Z',
 glass:['M304,-302 C266,-354 236,-384 188,-394 L60,-396 L60,-306 Z','M30,-306 L30,-396 L-60,-397 C-84,-394 -94,-384 -98,-364 L-100,-306 Z'],
 doors:'M316,-296 L320,-74 M40,-308 L38,-68 M-112,-308 L-114,-72',handles:[[200,-286],[-20,-292]],
 mirror:'M310,-308 L356,-318 C372,-312 372,-294 356,-288 L314,-290Z',head:'M632,-250 C600,-256 560,-260 524,-262 L530,-230 C570,-228 610,-226 640,-222Z',
 tail:'M-640,-294 L-624,-300 L-620,-244 L-648,-240Z',intake:'M648,-206 L614,-206 L614,-124 L648,-124Z',belt:-290,exhaust:[-640,-62],badgePos:[-560,-252],badge:'F-150',
 decal:'<rect x="-622" y="-306" width="496" height="14" rx="5" fill="#2A2A30" opacity=".8"/><path d="M-126,-300 L-126,-240 M-624,-300 L-624,-240" stroke="#16131b" stroke-width="4" fill="none"/><rect x="-640" y="-250" width="520" height="120" fill="#000" opacity=".08"/>',
 bumperF:'M654,-136 L610,-136 L604,-84 L654,-88Z',bumperR:'M-654,-126 L-612,-126 L-606,-76 L-652,-80Z'};
HD.tacoma={...HD.f150,badge:'TRD',rails:[-560,-140,-322]};
HD.wrangler={wb:[-290,270],r:90,clr:52,calip:'#4A4E56',rim:'five',rimCol:'#8E929A',flare:true,spare:[-472,-250],
 body:'M456,-92 C464,-132 462,-202 450,-242 C400,-254 330,-264 270,-272 L246,-386 C240,-396 230,-400 214,-400 L-330,-400 C-350,-398 -356,-382 -358,-362 L-364,-252 L-424,-248 C-440,-242 -446,-222 -446,-192 L-450,-112 L-440,-78 L-420,-62 L430,-62 Z',
 dlo:'M240,-282 L224,-386 L-322,-386 L-326,-282 Z',
 glass:['M226,-288 L212,-376 L-12,-378 L-12,-292 Z','M-34,-292 L-34,-378 L-306,-378 L-310,-288 Z'],
 doors:'M-22,-294 L-26,-72 M236,-274 L246,-72',handles:[[150,-260]],
 mirror:'M240,-300 L286,-314 C300,-308 300,-290 284,-284 L244,-286Z',head:'M450,-242 C430,-246 410,-248 388,-250 L392,-194 C418,-192 440,-192 458,-192Z',
 tail:'M-446,-210 L-430,-216 L-428,-164 L-448,-160Z',intake:'M464,-184 L440,-184 L440,-102 L464,-102Z',belt:-274,exhaust:[-440,-64],badgePos:[-100,-150],badge:'YJ',rails:[-320,200,-414],
 decal:'<rect x="228" y="-270" width="236" height="18" rx="4" fill="#2A2A30" opacity=".85"/>',
 bumperF:'M470,-132 L436,-132 L432,-84 L470,-88Z',bumperR:'M-452,-124 L-424,-124 L-420,-76 L-450,-80Z'};
HD.charger={wb:[-340,340],r:92,clr:46,calip:'#C62828',rim:'tele',rimCol:'#C9CED6',
 body:'M616,-80 C626,-110 624,-150 606,-172 C520,-190 400,-204 296,-214 C230,-270 168,-312 90,-322 L-150,-322 C-250,-312 -330,-276 -392,-224 C-470,-224 -552,-214 -596,-200 C-616,-176 -622,-130 -614,-84 L-590,-58 L590,-58 Z',
 dlo:'M280,-220 C220,-272 160,-306 90,-312 L-146,-312 C-236,-302 -306,-268 -366,-226 Z',
 glass:['M262,-224 C208,-268 156,-298 92,-304 L-20,-304 L-20,-228 Z','M-44,-228 L-44,-304 L-140,-304 C-216,-294 -276,-264 -330,-230 Z'],
 doors:'M276,-216 L280,-62 M-34,-230 L-36,-60 M-380,-226 L-382,-130 C-378,-96 -356,-72 -326,-62',handles:[[170,-206],[-190,-212]],
 mirror:'M270,-224 L314,-232 C328,-226 328,-208 312,-204 L276,-206Z',head:'M606,-172 C578,-182 540,-190 500,-192 L512,-160 C550,-158 586,-156 612,-152 Z',
 tail:'M-596,-200 L-552,-212 L-548,-176 L-608,-168Z',intake:'M628,-130 L592,-130 L590,-90 L628,-90Z',belt:-224,exhaust:[-604,-60],twin:true,badgePos:[-520,-170],badge:'R/T',
 decal:'<path d="M300,-210 L-560,-190" stroke="#16131b" stroke-width="3" opacity=".25"/>',
 bumperF:'M628,-118 L596,-118 L590,-66 L628,-72Z',bumperR:'M-616,-116 L-580,-116 L-574,-64 L-614,-70Z'};
// ===== Backgrounds (1920x1080, ground line GY=930) =====
const GY=930;
const R_=(x,y,w,h,f,o='',rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
function cloud(x,y,s,c='#fff',op=.9){return `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><ellipse cx="0" cy="0" rx="90" ry="34" fill="${c}"/><ellipse cx="-50" cy="-18" rx="50" ry="34" fill="${c}"/><ellipse cx="30" cy="-30" rx="60" ry="42" fill="${c}"/></g>`}
function tree(x,y,s,c='#3E8E4A',c2='#2E6E3A'){return `<g transform="translate(${x},${y}) scale(${s})">${R_(-14,-120,28,120,'#6A4A2C',OL(5))}<circle cx="0" cy="-190" r="92" fill="${c}" ${OL(6)}/><circle cx="-56" cy="-150" r="62" fill="${c2}" ${OL(6)}/><circle cx="58" cy="-156" r="64" fill="${c}" ${OL(6)}/></g>`}
function house(x,y,s,wall,roof,dusk){const lit=dusk?'#FFD66B':'#BFE3FF';
 return `<g transform="translate(${x},${y}) scale(${s})">${R_(-220,-250,440,250,wall,OL(7))}<path d="M-250,-250 L0,-400 L250,-250Z" fill="${roof}" ${OL(7)}/>${R_(-170,-200,100,90,lit,OL(6))}${R_(-20,-200,100,90,lit,OL(6))}${R_(120,-250,80,250,'#E8E8E4',OL(6))}${R_(130,-230,60,200,'#9A7A4E',OL(5))}<path d="M-120,-200 V-110 M-170,-155 H-70 M30,-200 V-110 M-20,-155 H80" stroke="${K}" stroke-width="4"/></g>`}
function bgSuburb(o={}){const dusk=o.dusk,sky=dusk?'url(#gDusk)':'url(#gSky)';const par=o.px||0;
 let s=R_(-600,-300,3200,1500,sky)+(dusk?`<circle cx="1500" cy="640" r="260" fill="url(#gSun)"/>`:cloud(300+par*.2,170,1.3)+cloud(1100+par*.2,120,1.6)+cloud(1650+par*.2,230,1));
 s+=`<path d="M-600,700 Q200,560 800,660 T2400,640 L2400,800 L-600,800Z" fill="${dusk?'#5A3A5E':'#8CC48A'}"/>`;
 s+=house(260+par*.5,780,1.05,dusk?'#C9A0A0':'#F0DFC0',dusk?'#6A3A4A':'#B65A4A',dusk)+house(1380+par*.5,780,1.1,dusk?'#A0B0C8':'#CFE0F0',dusk?'#4A4A6A':'#6A7A8A',dusk)+house(2000+par*.5,780,1,'#F0C8A0','#8A4A3A',dusk);
 s+=tree(840+par*.6,800,1.1,dusk?'#3A5A4A':'#3E8E4A',dusk?'#2A4A3A':'#2E6E3A')+tree(1760+par*.6,800,.9,dusk?'#3A5A4A':'#3E8E4A',dusk?'#2A4A3A':'#2E6E3A')+tree(-80+par*.6,800,1.3,dusk?'#3A5A4A':'#3E8E4A',dusk?'#2A4A3A':'#2E6E3A');
 s+=R_(-600,780,3200,60,dusk?'#6A8A5A':'#7EC26A')+R_(-600,840,3200,40,'#CFCFD4',OL(5))+R_(-600,880,3200,400,dusk?'#3A3A4E':'#5A5E68');
 for(let i=-4;i<18;i++)s+=R_(i*220+(par%220),968,120,12,'#E8E4C8','',4);
 if(dusk)s+=`<rect x="-600" y="-300" width="3200" height="1600" fill="#2A0A4A" opacity=".12"/>`;
 return s}
function bgShop(o={}){let s=R_(-600,-200,3200,1200,'#8A8F98')+R_(-600,-200,3200,760,'#B04A3A');
 for(let r=0;r<10;r++)for(let c=0;c<26;c++)s+=R_(-600+c*130+(r%2)*65,-200+r*76,126,72,'#B85A48','stroke="#8E3A2C" stroke-width="3"');
 s+=R_(-600,560,3200,60,'#3A3E48')+R_(-600,620,3200,500,'#4A4E58');
 for(let i=0;i<14;i++)s+=R_(-600+i*250,640,240,6,'#3A3E48');
 // pegboard + tools
 s+=R_(90,180,520,300,'#D8D0B8',OL(6));for(let i=0;i<5;i++)for(let j=0;j<3;j++)s+=`<circle cx="${130+i*100}" cy="${220+j*90}" r="4" fill="#8A8470"/>`;
 s+=`<path d="M140,230 l80,0 M170,240 l0,80" stroke="#C62828" stroke-width="12" stroke-linecap="round"/><circle cx="330" cy="290" r="40" fill="none" stroke="#9AA3B5" stroke-width="12"/><path d="M450,240 L450,380 M450,240 h40" stroke="#E8C14E" stroke-width="12" stroke-linecap="round"/><rect x="520" y="230" width="60" height="150" rx="10" fill="#2A5AA8" ${OL(5)}/>`;
 s+=R_(1500,150,320,240,'#2A2A32',OL(8))+`<text x="1660" y="290" font-family="Inter" font-weight="900" font-size="64" fill="#FFD23F" text-anchor="middle">RICK'S</text><text x="1660" y="350" font-family="Inter" font-weight="900" font-size="44" fill="#fff" text-anchor="middle">AUTO REPAIR</text>`;
 s+=R_(1200,420,160,160,'#C62828',OL(7))+R_(1200,500,160,80,'#A81E1E',OL(5));
 return s}
function bgFarm(o={}){const dusk=o.dusk??0;let s=R_(-600,-300,3200,1500,'url(#gDusk)')+`<circle cx="1550" cy="620" r="300" fill="url(#gSun)"/>`;
 s+=`<path d="M-600,720 Q300,600 900,700 T2400,690 L2400,900 L-600,900Z" fill="#7A5A4E"/>`+R_(-600,760,3200,400,'#8A6A3A');
 for(let i=0;i<40;i++)s+=`<path d="M${-500+i*80},${800+(i%5)*30} q10,-50 22,0" stroke="#C9A64A" stroke-width="5" fill="none"/>`;
 // barn
 s+=`<g transform="translate(${o.bx??420},800)">${R_(-300,-330,600,330,'#9A2E26',OL(8))}<path d="M-330,-330 L0,-520 L330,-330Z" fill="#7A2420" ${OL(8)}/>${R_(-120,-250,240,250,'#6A1E1A',OL(8))}<path d="M-120,-250 L120,0 M120,-250 L-120,0" stroke="#E8D8C0" stroke-width="10"/>${R_(-120,-250,240,250,'none',`stroke="#E8D8C0" stroke-width="10"`)}<rect x="-30" y="-440" width="60" height="60" fill="#3A1410" ${OL(5)}/></g>`;
 s+=`<g transform="translate(1100,800)">${[0,1,2,3,4,5,6].map(i=>R_(i*110,-110,14,110,'#8A6A4A',OL(4))).join('')}${R_(-10,-90,780,14,'#8A6A4A',OL(4))}${R_(-10,-50,780,14,'#8A6A4A',OL(4))}</g>`;
 s+=R_(-600,880,3200,400,'#A8844A')+`<path d="M-600,960 Q800,900 2400,980 L2400,1100 L-600,1100Z" fill="#94703E"/>`;
 return s}
function bgRoom(o={}){let s=R_(-600,-200,3200,1300,'#3A4A6A')+R_(-600,780,3200,400,'#6A4A38')+R_(-600,770,3200,20,'#2A1A12');
 s+=R_(180,150,360,470,'#1E2438',OL(7))+`<g transform="translate(360,385)"><path d="M-150,0 L150,0" stroke="#fff" opacity="0"/></g>`; // poster frame placeholder
 return s}
function bgYard(o={}){return bgSuburb(o)}
function bgRoadScene(t,o={}){const sp=o.sp||600;const off=-(t*sp)%1200;let s=R_(-600,-300,3200,1500,'url(#gSky)')+cloud(400-(t*40)%2400+400,180,1.4)+cloud(1400-(t*40)%2400+400,260,1.1);
 s+=`<path d="M-600,720 Q200,600 800,690 T2400,670 L2400,800 L-600,800Z" fill="#8CC48A"/>`;
 for(let i=0;i<6;i++){const x=((i*480+off*0.5)%2900+2900)%2900-500;s+=tree(x,810,1);}
 s+=R_(-600,800,3200,60,'#7EC26A')+R_(-600,860,3200,420,'#52565F');
 for(let i=-2;i<8;i++)s+=R_(i*300+(off%300),972,160,14,'#F2E27A','',4);
 s+=R_(-600,858,3200,10,'#E8E8E8');return s}
function bgLot(o={}){const dusk=o.dusk;let s=R_(-600,-300,3200,1500,dusk?'url(#gDusk)':'url(#gSky)')+(dusk?'':cloud(300,170,1.3)+cloud(1300,130,1.5));
 s+=R_(-600,700,3200,300,'#6A6E78')+R_(-600,860,3200,400,'#4A4E58');
 for(let i=0;i<22;i++)s+=`<path d="M${-500+i*150},330 l50,40 l50,-40 l-10,120 l-80,0z" fill="${['#E8C14E','#C62828','#2A5AA8'][i%3]}" opacity=".95"/>`;
 s+=`<path d="M-600,330 L2400,330" stroke="#555" stroke-width="5"/>`;
 s+=R_(1120,420,640,160,'#2A2E3A',OL(8))+txt(1440,525,'CAR LOT',{size:88,weight:900,fill:'#FFD23F'});
 s+=R_(1200,580,16,320,'#555')+R_(1650,580,16,320,'#555');
 return s}
function bgCity(o={}){let s=R_(-600,-300,3200,1500,'url(#gNight)');
 for(let i=0;i<60;i++)s+=`<circle cx="${rnd(i)*1900}" cy="${rnd(i+9)*400}" r="${1+rnd(i+3)*2}" fill="#fff" opacity=".8"/>`;
 for(let i=0;i<14;i++){const x=-100+i*170,h=260+rnd(i+4)*340;s+=R_(x,900-h,150,h,'#1B2547',OL(4));for(let r=0;r<Math.floor(h/60);r++)for(let c=0;c<3;c++)if(rnd(i*31+r*7+c)>.4)s+=R_(x+14+c*46,900-h+16+r*60,30,34,'#FFD66B');}
 s+=R_(-600,880,3200,400,'#2A2E40');return s}
// ===== UI / props =====
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
function hud(cash,delta,dk){let s=`<g><rect x="36" y="30" width="360" height="104" rx="26" fill="#0E1224" opacity=".88" ${OL(5)}/><text x="64" y="68" font-family="Inter" font-weight="800" font-size="24" fill="#7FD6A0">CASH</text>${txt(64,116,fmt(cash),{size:50,weight:900,anchor:'start',fill:'#fff'})}`;
 if(dk!=null)s+=`<g transform="translate(300,36)">${R_(0,0,84,36,'#16131b','',18)}${txt(42,26,'DAY '+dk,{size:22,weight:900,fill:'#FFD23F'})}</g>`;
 if(delta){const k=delta[1];s+=`<g opacity="${1-k*0.5}" transform="translate(416,${106-k*14})">${txt(0,0,(delta[0]>0?'+':'−')+fmt(Math.abs(delta[0])),{size:60,weight:900,anchor:'start',fill:delta[0]>0?'#5AE07A':'#FF5A4E',stroke:'#000',sw:10})}</g>`}
 return s+`</g>`}
function stamp(t,a,text,col='#FF5A4E',x=960,y=420,sz=110,rot=-5){const k=prog(t,a,a+0.25);if(t<a)return '';return `<g opacity="${k}" transform="translate(${x},${y}) rotate(${rot}) scale(${lerp(1.6,1,k)})">${txt(0,0,text,{size:sz,weight:900,fill:col,stroke:'#000',sw:16})}</g>`}
function lower(t,a,name,role,x=60,y=820){const k=prog(t,a,a+0.3);if(t<a)return '';return `<g opacity="${k}" transform="translate(${x-lerp(80,0,k)},${y})">${R_(0,0,420,92,'#0E1224','',20)}${R_(0,0,10,92,'#FFD23F','',4)}${txt(30,42,name,{size:36,weight:900,anchor:'start'})}${txt(30,76,role,{size:24,weight:600,anchor:'start',fill:'#9FB4D8'})}</g>`}
function chapter(t,a,num,title,b=a+3){if(t<a||t>b)return '';const k=prog(t,a,a+0.35)*(1-prog(t,b-0.35,b));return `<g opacity="${k}" transform="translate(${lerp(-60,0,prog(t,a,a+0.35))},0)">${R_(0,380,1100,200,'#0E1224','',0)}${R_(0,380,18,200,'#FFD23F')}${txt(70,470,'DEAL '+num,{size:44,weight:900,anchor:'start',fill:'#FFD23F'})}${txt(70,544,title,{size:72,weight:900,anchor:'start'})}</g>`}
function bills(x,y,s,n,spread=1){let r=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*7*spread;r+=`<g transform="rotate(${a}) translate(0,-40)"><rect x="-90" y="-44" width="180" height="88" rx="8" fill="#6FBF73" ${OL(5)}/><rect x="-74" y="-30" width="148" height="60" rx="6" fill="none" stroke="#3E7E46" stroke-width="3"/><circle cx="0" cy="0" r="20" fill="#3E7E46" opacity=".5"/>${txt(0,10,'$',{size:30,weight:900,fill:'#2A5A32'})}</g>`}return r+`</g>`}
function moneyRain(t,n=40){let s='';for(let i=0;i<n;i++){const sp=260+rnd(i)*260,x=rnd(i+5)*2000-40,y=((t*sp+rnd(i+2)*1400)%1300)-150,r=t*(2+rnd(i+8)*4)+i;
 s+=`<g transform="translate(${x},${y}) rotate(${Math.sin(r)*50}) scale(${0.5+rnd(i+9)*0.4})"><rect x="-90" y="-44" width="180" height="88" rx="8" fill="#6FBF73" ${OL(5)}/><circle r="20" fill="#3E7E46" opacity=".5"/>${txt(0,10,'$',{size:30,weight:900,fill:'#2A5A32'})}</g>`}return s}
function confetti(t,n=70){let s='';const cols=['#FFD23F','#FF5A4E','#5AE07A','#5AB4FF','#C77DFF'];for(let i=0;i<n;i++){const sp=180+rnd(i)*240,x=rnd(i+5)*1960,y=((t*sp+rnd(i+2)*1300)%1250)-100;s+=`<rect x="${x}" y="${y}" width="14" height="22" fill="${cols[i%5]}" transform="rotate(${t*200*(rnd(i+3)-.5)+i*30} ${x} ${y})"/>`}return s}
function sparkle(x,y,sz,t,i=0){const a=Math.max(0,Math.sin((t*3+i)%(Math.PI*2)));return `<path d="M${x},${y-sz*a} L${x+sz*.2*a},${y} L${x},${y+sz*a} L${x-sz*.2*a},${y}Z M${x-sz*a},${y} L${x},${y-sz*.2*a} L${x+sz*a},${y} L${x},${y+sz*.2*a}Z" fill="#fff"/>`}
function phone(x,y,s,inner,rot=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${R_(-170,-330,340,660,'#16131b','',44)}${R_(-154,-312,308,624,'#F4F6FA','',32)}${R_(-62,-322,124,18,'#16131b','',9)}${inner}</g>`}
function listing(title,price,lines,col='#2A6AD8'){return `${R_(-154,-312,308,60,col,'',0)}${txt(0,-272,'Marketplace',{size:26,weight:900})}${R_(-140,-236,280,210,'#C9CED6','',14)}${txt(-130,-8,price,{size:44,weight:900,anchor:'start',fill:K})}${txt(-130,32,title,{size:24,weight:700,anchor:'start',fill:'#333'})}${lines.map((l,i)=>txt(-130,70+i*30,l,{size:21,weight:600,anchor:'start',fill:'#555'})).join('')}${R_(-130,240,260,54,col,'',27)}${txt(0,276,'Message seller',{size:24,weight:800})}`}
function handShake(x,y,s,k){const m=lerp(70,10,k);return `<g transform="translate(${x},${y}) scale(${s})">${limbY(-520,240,-300,120,-m-30,-10,'#D9A43B',96)}${limbY(520,240,300,120,m+30,-10,'#2A2E3C',96)}<rect x="${-m-50}" y="-50" width="${100+2*m*0}" height="80" rx="34" fill="#F2C9A5" ${OL(6)}/><rect x="${m-30}" y="-46" width="84" height="76" rx="32" fill="#E4B28A" ${OL(6)}/>${[0,1,2,3].map(i=>`<path d="M${m+4+i*14},-30 l0,40" stroke="${K}" stroke-width="4"/>`).join('')}<path d="M${-m-40},-52 q30,-22 60,-6" stroke="${K}" stroke-width="5" fill="none"/></g>`}
function tag(x,y,text,col='#FFD23F',rot=-4,sc=1,fg=K,w=380,sz=62){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})"><rect x="${-w/2}" y="-58" width="${w}" height="104" rx="18" fill="${col}" ${OL(7)}/><circle cx="${-w/2+30}" cy="-6" r="12" fill="${K}" opacity=".5"/>${txt(14,22,text,{size:sz,weight:900,fill:fg})}</g>`}
function checkMark(x,y,s,k,col='#5AE07A'){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="60" fill="${col}" ${OL(7)} opacity="${k}"/><path d="M-26,2 L-8,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="${k}" stroke-dasharray="100" stroke-dashoffset="${100*(1-k)}"/></g>`}
function crossMark(x,y,s,k){return `<g transform="translate(${x},${y}) scale(${s})" opacity="${k}"><circle r="60" fill="#FF5A4E" ${OL(7)}/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>`}

;const _carBase=carHD;carHD=function(o){return _carBase(Object.assign({rimStyle:'multi',gloss:1,outline:1},o))};
