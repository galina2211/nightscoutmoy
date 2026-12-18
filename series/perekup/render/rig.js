// ---------- Полноразмерные персонажи с подвижными конечностями + мотоциклы ----------
// fig({x,y,s,who,flip,pose,shirt,pants,shoe,skin,hat,belly,face:{look,mouth,brow}})  y = земля под ногами
const _rad=d=>d*Math.PI/180;
const _jt=(x,y,len,deg)=>[x+Math.sin(_rad(deg))*len,y+Math.cos(_rad(deg))*len];
function _seg(a,b,w,col){return `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${K}" stroke-width="${w+14}" stroke-linecap="round"/><path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`}
// позы: углы в градусах (0 = вниз), положительный = вперёд (вправо)
const POSE={
 idle:(t)=>({bob:Math.sin(t*2)*4,lean:Math.sin(t*1.5)*1.5,aL:[-6+Math.sin(t*2)*3,8],aR:[6-Math.sin(t*2)*3,10],lL:[0,0],lR:[0,0],head:Math.sin(t*1.2)*2}),
 walk:(t,sp=1.0)=>{const p=t*7*sp,a=Math.sin(p),b=Math.sin(p+Math.PI);return{bob:-Math.abs(Math.cos(p))*14,lean:6,aL:[a*38,a*38+30],aR:[b*38,b*38+30],lL:[b*34,b*34-(b<0?0:Math.max(0,-Math.cos(p))*40)-6],lR:[a*34,a*34-(a<0?0:Math.max(0,Math.cos(p))*40)-6],head:0}},
 talk:(t)=>({bob:Math.sin(t*3)*3,lean:2,aL:[-10,6],aR:[40+Math.sin(t*6)*22,95+Math.sin(t*6+1)*25],lL:[2,0],lR:[-3,0],head:Math.sin(t*3)*3}),
 cheer:(t)=>({bob:-Math.abs(Math.sin(t*6))*30,lean:-3,aL:[170+Math.sin(t*10)*8,175],aR:[-170-Math.sin(t*10)*8,-175],lL:[-8,0],lR:[8,0],head:-4}),
 point:(t)=>({bob:Math.sin(t*3)*2,lean:6,aL:[-8,6],aR:[88,92],lL:[6,0],lR:[-8,0],head:3}),
 shrug:(t)=>({bob:0,lean:0,aL:[-30,-110],aR:[30,110],lL:[0,0],lR:[0,0],head:Math.sin(t*4)*4}),
 slump:(t)=>({bob:20,lean:16,aL:[10,10],aR:[8,8],lL:[8,8],lR:[-8,-8],head:18})
};
const LOOKS={ // одежда персонажей
 mamut:{shirt:'#8A5A38',shirt2:'#6A4328',pants:'#2E3A5A',shoe:'#F4F1E8',skin:'#EDC29C',belly:0.8,who:'hero'},
 mikh:{shirt:'#7A1F5A',shirt2:'#5A1440',pants:'#2A2E3A',shoe:'#16131b',skin:'#E4B48E',belly:1.0,who:'mikh'},
 boss:{shirt:'#1E6A44',shirt2:'#164F34',pants:'#16131b',shoe:'#16131b',skin:'#E8C4A0',belly:0.95,who:'dad'},
 perekup:{shirt:'#D9A43B',shirt2:'#B8862C',pants:'#2E4A78',shoe:'#454B57',skin:'#EDC29C',belly:0.75,who:'hero'}
};
function fig(o){
 const L={...(LOOKS[o.look||'mamut']||LOOKS.mamut),...(o.mod||{})};
 const t=o.t||0,P=typeof o.pose==='function'?o.pose(t):(POSE[o.pose||'idle'](t));
 const sc=o.s||1,fl=o.flip?-1:1,hipY=-430+P.bob,bl=L.belly;
 const hip=[0,hipY],lean=P.lean;
 const sh=_jt(hip[0],hip[1],310,-lean*-1*-1); // плечи (наклон вперёд = вправо)
 const shoulder=[Math.sin(_rad(lean))*310,hipY-Math.cos(_rad(lean))*310];
 const sL=[shoulder[0]-118,shoulder[1]+14],sR=[shoulder[0]+118,shoulder[1]+14];
 const arm=(s,a,w)=>{const e=_jt(s[0],s[1],165,a[0]),h=_jt(e[0],e[1],150,a[1]);return{e,h}};
 const aL=arm(sL,P.aL),aR=arm(sR,P.aR);
 const hL=[-62,hipY+8],hR=[62,hipY+8];
 const leg=(h,a)=>{const k=_jt(h[0],h[1],205,a[0]);const f=_jt(k[0],k[1],205,a[1]);return{k,f}};
 const lL=leg(hL,P.lL),lR=leg(hR,P.lR);
 const shoeS=(f,dirn)=>`<path d="M${f[0]-34},${f[1]-20} L${f[0]+34},${f[1]-20} L${f[0]+74*dirn},${f[1]+14} L${f[0]+74*dirn},${f[1]+30} L${f[0]-36},${f[1]+30}Z" fill="${L.shoe}" ${OL(6)}/><path d="M${f[0]-36},${f[1]+24} L${f[0]+74*dirn},${f[1]+24}" stroke="#16131b" stroke-width="10"/>`;
 let s=`<g transform="translate(${o.x},${o.y}) scale(${fl*sc},${sc})">`;
 s+=`<ellipse cx="0" cy="8" rx="190" ry="22" fill="#000" opacity=".25"/>`;
 // дальняя рука и нога
 s+=_seg(sR,aR.e,66,L.shirt2)+_seg(aR.e,aR.h,50,L.skin)+`<circle cx="${aR.h[0]}" cy="${aR.h[1]}" r="34" fill="${L.skin}" ${OL(6)}/>`;
 s+=_seg(hR,lR.k,84,L.pants)+_seg(lR.k,lR.f,74,L.pants)+shoeS(lR.f,1);
 // торс
 const bw=70+22*(bl-0.9),bx=Math.sin(_rad(lean))*60,wy=hipY+60;
 s+=`<path d="M${sL[0]-8},${sL[1]-14} Q${shoulder[0]},${shoulder[1]-52} ${sR[0]+8},${sR[1]-14} L${sR[0]-6},${sR[1]+80} Q${bw+bx+30},${hipY-120} ${bw+bx+4},${hipY-10} Q${bw+bx},${wy} ${bw-30},${wy} L${-bw+30},${wy} Q${-bw+bx},${wy} ${-bw+bx-8},${hipY-10} Q${-bw+bx-30},${hipY-120} ${sL[0]+6},${sL[1]+80}Z" fill="${L.shirt}" ${OL(8)}/>`;
 s+=`<path d="M${sL[0]+30},${sL[1]+30} Q${shoulder[0]},${shoulder[1]+190} ${sR[0]-30},${sR[1]+30}" fill="none" stroke="${L.shirt2}" stroke-width="10" opacity=".5"/>`;
 s+=`<path d="M-66,${hipY+40} L66,${hipY+40}" stroke="#16131b" stroke-width="12"/><rect x="-18" y="${hipY+28}" width="36" height="24" rx="4" fill="#E8C14E" ${OL(4)}/>`;
 if(L.who==='hero')s+=`<path d="M${shoulder[0]-60},${shoulder[1]} L${shoulder[0]},${shoulder[1]+130} L${shoulder[0]+60},${shoulder[1]}" fill="none" stroke="${L.shirt2}" stroke-width="12"/>`;
 // ближняя нога
 s+=_seg(hL,lL.k,84,L.pants)+_seg(lL.k,lL.f,74,L.pants)+shoeS(lL.f,1);
 // шея и голова (лицо из person)
 const neck=[shoulder[0]+Math.sin(_rad(lean))*20,shoulder[1]-24];
 s+=_seg([shoulder[0],shoulder[1]-6],[neck[0],neck[1]-40],62,L.skin);
 const hd=person({x:neck[0]+Math.sin(_rad(P.head))*20,y:neck[1]-92,s:0.52,rot:P.head,who:L.who,noBody:true,id:o.id||'fg',look:(o.face&&o.face.look)||[0,2],mouth:(o.face&&o.face.mouth)||'smile',brow:(o.face&&o.face.brow)||0});
 s+=hd.replace(/^<g transform="translate\([^)]*\) rotate\(([^)]*)\) scale\(([^)]*)\)">/,(m,r,sc2)=>m); // голова как есть
 // ближняя рука
 s+=_seg(sL,aL.e,66,L.shirt2)+_seg(aL.e,aL.h,50,L.skin)+`<circle cx="${aL.h[0]}" cy="${aL.h[1]}" r="34" fill="${L.skin}" ${OL(6)}/>`;
 s+=`</g>`;
 return s;
}
// ---- мотоциклы (вид сбоку, смотрит вправо) ----
function moto(o){
 const col=o.col||'#C62828',sc=o.s||1,t=o.t||0,k=o.type||'cruiser',fl=o.flip?-1:1;
 const wheel=(x,r)=>{const a=(t*(o.spin||0))%360;return `<g transform="translate(${x},${-r})"><circle r="${r}" fill="#16131b" ${OL(6)}/><circle r="${r*0.74}" fill="#2A2E36" stroke="#C9CED6" stroke-width="10"/><g transform="rotate(${a})">${Array.from({length:12},(_,i)=>`<path d="M0,0 L${Math.cos(i*Math.PI/6)*r*0.72},${Math.sin(i*Math.PI/6)*r*0.72}" stroke="#C9CED6" stroke-width="3"/>`).join('')}</g><circle r="22" fill="#8A8E98" ${OL(4)}/><circle r="${r*0.5}" fill="none" stroke="#8A8E98" stroke-width="10"/></g>`};
 const sport=k==='sport';
 let s=`<g transform="translate(${o.x},${o.y}) scale(${fl*sc},${sc})"><ellipse cx="0" cy="6" rx="330" ry="22" fill="#000" opacity=".28"/>`;
 const rw=-190,fw=200,r=sport?92:100;
 s+=wheel(rw,r)+wheel(fw,r);
 // вилка и руль
 s+=`<path d="M${fw},${-r} L${fw-70},${-r-250}" stroke="#C9CED6" stroke-width="22" stroke-linecap="round" ${''}/><path d="M${fw},${-r} L${fw-70},${-r-250}" stroke="${K}" stroke-width="6" opacity=".4"/>`;
 // двигатель
 s+=`<rect x="-80" y="${-r-150}" width="190" height="130" rx="18" fill="#6A6E78" ${OL(7)}/>${[0,1,2,3].map(i=>`<rect x="${-66+i*42}" y="${-r-176}" width="30" height="34" fill="#8A8E98" ${OL(4)}/>`).join('')}<circle cx="-10" cy="${-r-80}" r="38" fill="#B8BEC8" ${OL(6)}/>`;
 // рама + бак + сиденье
 s+=`<path d="M-190,${-r-12} L-140,${-r-170} L120,${-r-230} L${fw-70},${-r-210}" fill="none" stroke="#2A2E36" stroke-width="18"/>`;
 s+=sport?`<path d="M-250,${-r-190} Q-120,${-r-250} 60,${-r-236} Q150,${-r-300} 220,${-r-250} L${fw-40},${-r-200} Q100,${-r-190} 40,${-r-160} L-200,${-r-160}Z" fill="${col}" ${OL(8)}/><path d="M-250,${-r-190} L-170,${-r-250} L-130,${-r-190}Z" fill="${shade(col,-0.3)}" ${OL(6)}/>`
  :`<path d="M-250,${-r-200} Q-140,${-r-240} -60,${-r-212} L-60,${-r-180} L-250,${-r-170}Z" fill="#16131b" ${OL(8)}/><path d="M-50,${-r-210} Q40,${-r-290} 150,${-r-250} Q190,${-r-230} 150,${-r-200} Q40,${-r-180} -50,${-r-190}Z" fill="${col}" ${OL(8)}/><ellipse cx="90" cy="${-r-232}" rx="40" ry="10" fill="#fff" opacity=".35"/>`;
 // руль, фара, зеркало
 s+=sport?`<path d="M${fw-70},${-r-250} L${fw-130},${-r-290}" stroke="#16131b" stroke-width="14" stroke-linecap="round"/>`:`<path d="M${fw-70},${-r-250} Q${fw-150},${-r-340} ${fw-250},${-r-310}" stroke="#C9CED6" stroke-width="12" fill="none" stroke-linecap="round" ${''}/><path d="M${fw-250},${-r-310} L${fw-290},${-r-300}" stroke="#16131b" stroke-width="16" stroke-linecap="round"/>`;
 s+=`<ellipse cx="${fw-40}" cy="${-r-200}" rx="30" ry="36" fill="#FFF3C0" ${OL(6)}/><ellipse cx="${fw-34}" cy="${-r-200}" rx="14" ry="20" fill="#fff"/>`;
 // выхлоп
 s+=`<path d="M-30,${-r-30} Q-120,${-r+10} -250,${-r-60}" stroke="#C9CED6" stroke-width="24" fill="none" stroke-linecap="round"/><ellipse cx="-258" cy="${-r-58}" rx="14" ry="20" fill="#16131b" ${OL(4)}/>`;
 s+=`<path d="M${rw},${-r*2+10} Q${rw-10},${-r*2-30} ${rw+110},${-r*2-30} L${rw+150},${-r*2+10}" fill="${col}" ${OL(7)}/>`;
 s+=`<path d="M${fw-8},${-r*2+10} Q${fw-8},${-r*2-30} ${fw-120},${-r*2-20} L${fw-130},${-r*2+10}" fill="${col}" ${OL(7)}/>`;
 return s+`</g>`;
}
