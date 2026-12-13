/* ===== rig + detailed characters ===== */
function shadedPath(build,base,shade,k,lw){
  build();ctx.fillStyle=shade;ctx.fill();
  ctx.save();build();ctx.clip();ctx.translate(k,-k);build();ctx.fillStyle=base;ctx.fill();ctx.restore();
  if(lw){build();ctx.lineWidth=lw;ctx.strokeStyle=OUT;ctx.stroke();}
}
function capPath(x1,y1,r1,x2,y2,r2){const a=Math.atan2(y2-y1,x2-x1),n=a+Math.PI/2;ctx.beginPath();
  ctx.moveTo(x1+Math.cos(n)*r1,y1+Math.sin(n)*r1);ctx.lineTo(x2+Math.cos(n)*r2,y2+Math.sin(n)*r2);
  ctx.arc(x2,y2,r2,n,n-Math.PI,true);ctx.lineTo(x1+Math.cos(n-Math.PI)*r1,y1+Math.sin(n-Math.PI)*r1);
  ctx.arc(x1,y1,r1,n-Math.PI,n-2*Math.PI,true);ctx.closePath();}
function ik2(sx,sy,tx,ty,a,b,side){const dx=tx-sx,dy=ty-sy;const d=Math.hypot(dx,dy);const dd=clamp(d,Math.abs(a-b)+1,(a+b)*0.998);const ang=Math.atan2(dy,dx);
  const A=Math.acos(clamp((a*a+dd*dd-b*b)/(2*a*dd),-1,1));
  const c=[ang+A,ang-A].map(e=>({ex:sx+Math.cos(e)*a,ey:sy+Math.sin(e)*a}));
  const pick=(side*c[0].ex+c[0].ey*0.35)>(side*c[1].ex+c[1].ey*0.35)?c[0]:c[1];
  return {ex:pick.ex,ey:pick.ey,wx:sx+Math.cos(ang)*dd,wy:sy+Math.sin(ang)*dd};}
function arcStroke(x,y,r,a0,a1,col,lw){ctx.beginPath();ctx.arc(x,y,r,a0,a1);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.stroke();}

/* ---------- hands ---------- */
const HANDPOSE={
  relaxed:{curl:[0.3,0.35,0.42,0.5],th:[-0.75,0.2]},
  grip:{curl:[0.92,0.92,0.92,0.92],th:[-0.2,0.55]},
  flat:{curl:[0.02,0.02,0.05,0.08],spread:0.35,th:[-1.0,0]},
  pinch:{curl:[0.4,0.8,0.86,0.9],th:[-0.15,0.1]},
  point:{curl:[0,0.92,0.92,0.92],th:[-0.25,0.6]},
  cup:{curl:[0.28,0.28,0.3,0.32],th:[-1.15,0.05],view:'palm'},
  rest:{curl:[0.5,0.55,0.6,0.65],th:[-0.5,0.3]}};
function drawHand(wx,wy,ang,s,o){
  const P=Object.assign({},HANDPOSE[o.pose||'relaxed']);const curl=o.curl||P.curl,spread=P.spread||0,th=o.th||P.th,view=o.view||P.view||'back';
  const skin=o.skin;ctx.save();ctx.translate(wx,wy);ctx.rotate(ang);ctx.scale(s,(o.mirror?-1:1)*s);
  const bases=[[48,-18],[53,-6],[52,6],[47,17]],lens=[[24,20],[27,22],[25,20],[19,16]],fang=[-0.16,-0.05,0.06,0.17],rad=[7.2,7.6,7.2,6.4];
  const F=[];for(let i=0;i<4;i++){const c=curl[i];const [bx,by]=bases[i];const a1=fang[i]*(1+spread*2.2)+c*0.35;const L1=lens[i][0]*(1-0.5*c),L2=lens[i][1]*(1-0.62*c);
    const jx=bx+Math.cos(a1)*L1,jy=by+Math.sin(a1)*L1;const a2=a1+c*0.6;F.push([bx,by,jx,jy,jx+Math.cos(a2)*L2,jy+Math.sin(a2)*L2,rad[i],c]);}
  const tb=[12,-20],ta=th[0],tc=th[1];const tj=[tb[0]+Math.cos(ta)*22*(1-0.3*tc),tb[1]+Math.sin(ta)*22*(1-0.3*tc)];const ta2=ta+tc*0.9;const tt=[tj[0]+Math.cos(ta2)*18,tj[1]+Math.sin(ta2)*18];
  const palm=()=>{ctx.beginPath();ctx.moveTo(-8,-22);ctx.quadraticCurveTo(26,-31,50,-23);ctx.quadraticCurveTo(60,0,50,23);ctx.quadraticCurveTo(22,31,-8,21);ctx.quadraticCurveTo(-14,0,-8,-22);ctx.closePath();};
  // outlines
  ctx.strokeStyle=OUT;ctx.lineWidth=7;
  for(const f of F){capPath(f[0],f[1],f[6],f[2],f[3],f[6]*0.95);ctx.stroke();capPath(f[2],f[3],f[6]*0.95,f[4],f[5],f[6]*0.85);ctx.stroke();}
  palm();ctx.stroke();
  // finger fills
  for(const f of F){shadedPath(()=>capPath(f[0],f[1],f[6],f[2],f[3],f[6]*0.95),skin.base,skin.sh,2.5,0);shadedPath(()=>capPath(f[2],f[3],f[6]*0.95,f[4],f[5],f[6]*0.85),skin.base,skin.sh,2.5,0);
    if(view==='back'){const na=Math.atan2(f[5]-f[3],f[4]-f[2]);ctx.save();ctx.translate(f[4]-Math.cos(na)*4,f[5]-Math.sin(na)*4);ctx.rotate(na);ell(0,0,5.5*(1-0.4*f[7]),4,'rgba(255,235,225,.85)');ctx.restore();
      line([f[2]-2,f[3]-3,f[2]+2,f[3]+3],'rgba(120,70,50,.45)',1.8);}
    else line([f[2]-3,f[3],f[2]+3,f[3]],'rgba(120,70,50,.45)',1.8);}
  shadedPath(palm,skin.base,skin.sh,4,0);
  if(view==='back'){for(let i=0;i<4;i++){const f=F[i];line([f[0]-14,f[1]*0.7,f[0]-30,f[1]*0.45],'rgba(160,100,70,.28)',2);}ell(44,-14,4,3,'rgba(255,255,255,.18)');}
  else{ctx.beginPath();ctx.moveTo(10,-10);ctx.quadraticCurveTo(30,-2,46,-12);ctx.moveTo(6,4);ctx.quadraticCurveTo(26,12,44,8);ctx.strokeStyle='rgba(150,85,60,.45)';ctx.lineWidth=2;ctx.stroke();}
  // thumb over palm
  ctx.strokeStyle=OUT;ctx.lineWidth=7;capPath(tb[0],tb[1],9.5,tj[0],tj[1],8.5);ctx.stroke();capPath(tj[0],tj[1],8.5,tt[0],tt[1],7.2);ctx.stroke();
  shadedPath(()=>capPath(tb[0],tb[1],9.5,tj[0],tj[1],8.5),skin.base,skin.sh,2.5,0);shadedPath(()=>capPath(tj[0],tj[1],8.5,tt[0],tt[1],7.2),skin.base,skin.sh,2.5,0);
  if(view==='back'){const na=Math.atan2(tt[1]-tj[1],tt[0]-tj[0]);ctx.save();ctx.translate(tt[0]-Math.cos(na)*4,tt[1]-Math.sin(na)*4);ctx.rotate(na);ell(0,0,5,4,'rgba(255,235,225,.85)');ctx.restore();}
  if(o.flour){for(let i=0;i<10;i++)ell(rnd(i+90)*55,(rnd(i+91)-.5)*40,2.2,2.2,'rgba(255,255,255,.85)');}
  ctx.restore();}

/* ---------- arm ---------- */
function drawArm(sx,sy,tx,ty,side,cfg,A){
  const r=ik2(sx,sy,tx,ty,cfg.a,cfg.b,side);const fa=Math.atan2(r.wy-r.ey,r.wx-r.ex);
  const U=()=>capPath(sx,sy,cfg.r0,r.ex,r.ey,cfg.r1),Fo=()=>capPath(r.ex,r.ey,cfg.r1,r.wx,r.wy,cfg.r2);
  ctx.lineWidth=9;ctx.strokeStyle=OUT;U();ctx.stroke();Fo();ctx.stroke();
  shadedPath(U,cfg.sleeve,cfg.sleeveSh,8,0);shadedPath(Fo,cfg.sleeve,cfg.sleeveSh,8,0);
  // elbow folds
  const ua=Math.atan2(r.ey-sy,r.ex-sx);const bend=Math.abs(((fa-ua+3*Math.PI)%(2*Math.PI))-Math.PI);
  if(bend<2.7){for(let k=0;k<2;k++){const px=r.ex+Math.cos(fa)*(-14+k*12),py=r.ey+Math.sin(fa)*(-14+k*12);ctx.beginPath();ctx.arc(px,py,cfg.r1*0.7,fa+Math.PI/2-0.6,fa+Math.PI/2+0.6);ctx.strokeStyle=cfg.fold;ctx.lineWidth=3;ctx.stroke();}}
  if(cfg.knit){for(let k=1;k<6;k++){const px=lerp(sx,r.ex,k/6),py=lerp(sy,r.ey,k/6);const n=ua+Math.PI/2;line([px+Math.cos(n)*cfg.r0*0.7,py+Math.sin(n)*cfg.r0*0.7,px-Math.cos(n)*cfg.r0*0.7,py-Math.sin(n)*cfg.r0*0.7],cfg.fold,2);}}
  // cuff
  if(cfg.cuff){const c0x=lerp(r.ex,r.wx,0.8),c0y=lerp(r.ey,r.wy,0.8);ctx.lineWidth=7;ctx.strokeStyle=OUT;capPath(c0x,c0y,cfg.r2*1.1,r.wx,r.wy,cfg.r2*1.08);ctx.stroke();
    shadedPath(()=>capPath(c0x,c0y,cfg.r2*1.1,r.wx,r.wy,cfg.r2*1.08),cfg.cuff,cfg.sleeveSh,4,0);
    for(let k=-2;k<=2;k++){const n=fa+Math.PI/2;line([c0x+Math.cos(n)*k*7,c0y+Math.sin(n)*k*7,r.wx+Math.cos(n)*k*7,r.wy+Math.sin(n)*k*7],cfg.fold,2);}}
  const ha=A.ang!==undefined?A.ang:fa+(A.rot||0);
  const hx=r.wx+Math.cos(fa)*cfg.r2*0.2,hy=r.wy+Math.sin(fa)*cfg.r2*0.2;
  if(A.before)A.before(hx,hy,ha);
  drawHand(hx,hy,ha,cfg.hs,{pose:A.pose,skin:cfg.skin,mirror:A.mirror!==undefined?A.mirror:(side>0),view:A.view,flour:A.flour,th:A.th,curl:A.curl});
  if(A.after)A.after(hx,hy,ha);
  return r;}
function drawArms(x,y,s,o,cfg){const by=o.bob||0;ctx.save();ctx.translate(x,y+by);ctx.scale(s,s);
  for(const side of [-1,1]){const A=side<0?o.L:o.R;if(!A)continue;drawArm(side*cfg.sx,cfg.sy,(A.t[0]-x)/s,(A.t[1]-y-by)/s,side,cfg,A);}ctx.restore();}
// world helper: arm from an off-screen shoulder
function armWorld(sx,sy,tx,ty,s,cfg,A,side){ctx.save();ctx.translate(sx,sy);ctx.scale(s,s);drawArm(0,0,(tx-sx)/s,(ty-sy)/s,side,cfg,A);ctx.restore();}

/* ---------- face parts ---------- */
function eye(x,y,w,h,o){const mir=o.mir||1;
  if(o.happy){ctx.beginPath();ctx.moveTo(x-w,y+h*0.4);ctx.quadraticCurveTo(x,y-h*1.7,x+w,y+h*0.4);ctx.lineWidth=5;ctx.strokeStyle=OUT;ctx.stroke();
    line([x+mir*w,y+h*0.3,x+mir*(w+7),y-h*0.6],OUT,3);return;}
  const open=o.open===undefined?1:o.open;
  if(open<0.15){ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y+h*0.9,x+w,y);ctx.lineWidth=4.5;ctx.strokeStyle=OUT;ctx.stroke();line([x+mir*w,y,x+mir*(w+6),y-4],OUT,3);return;}
  const topC=lerp(y+h*0.7,y-h*1.95,open);
  const sh=()=>{ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,topC,x+w,y);ctx.quadraticCurveTo(x,y+h*1.55,x-w,y);ctx.closePath();};
  sh();ctx.fillStyle='#FFFDF8';ctx.fill();ctx.save();sh();ctx.clip();
  const lx=(o.look?o.look[0]:0)*w*0.38,ly=(o.look?o.look[1]:0)*h*0.4;const ir=h*1.08;
  const g=ctx.createRadialGradient(x+lx,y+ly+ir*0.3,ir*0.1,x+lx,y+ly,ir);g.addColorStop(0,o.iris2);g.addColorStop(1,o.iris);
  ctx.beginPath();ctx.arc(x+lx,y+ly,ir,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(25,25,35,.55)';ctx.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;line([x+lx+Math.cos(a)*ir*0.5,y+ly+Math.sin(a)*ir*0.5,x+lx+Math.cos(a)*ir*0.85,y+ly+Math.sin(a)*ir*0.85],'rgba(255,255,255,.18)',1.5);}
  ell(x+lx,y+ly,ir*0.45,ir*0.45,'#121418');ell(x+lx+ir*0.36,y+ly-ir*0.36,ir*0.24,ir*0.24,'#fff');ell(x+lx-ir*0.3,y+ly+ir*0.32,ir*0.1,ir*0.1,'rgba(255,255,255,.85)');
  ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,topC,x+w,y);ctx.lineWidth=h*0.9;ctx.strokeStyle='rgba(120,70,50,.22)';ctx.stroke();
  ctx.restore();
  ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,topC,x+w,y);ctx.lineWidth=4.5;ctx.strokeStyle=OUT;ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-w*0.8,y+h*0.35);ctx.quadraticCurveTo(x,y+h*1.5,x+w*0.8,y+h*0.35);ctx.lineWidth=1.8;ctx.strokeStyle='rgba(74,50,38,.5)';ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-w*0.85,y-h*0.6);ctx.quadraticCurveTo(x,topC-h*0.9,x+w*0.85,y-h*0.6);ctx.lineWidth=2;ctx.strokeStyle='rgba(120,70,50,.35)';ctx.stroke();
  const lc=o.lashes||1;for(let k=0;k<lc;k++)line([x+mir*(w-2-k*5),y-1-k*3,x+mir*(w+6-k*3),y-7-k*4],OUT,2.6);}
function brow(x,y,w,raise,col,thick,mir,frown){const ix=x-mir*w,ox=x+mir*w;const iy=y-raise*8+(frown||0)*6,oy=y-raise*4+2;
  ctx.beginPath();ctx.moveTo(ix,iy);ctx.quadraticCurveTo(x,y-10-raise*8,ox,oy);ctx.lineWidth=thick;ctx.strokeStyle=col;ctx.lineCap='round';ctx.stroke();
  for(let i=0;i<6;i++){const p=i/5;const px=lerp(ix,ox,p),py=lerp(iy,oy,p)-Math.sin(p*Math.PI)*(10+raise*8)*0.5;line([px,py+thick*0.3,px+mir*4,py-thick*0.35],'rgba(255,255,255,.12)',1.5);}}
function mouth(x,y,w,o){const op=o.open||0,sm=o.smile===undefined?0.4:o.smile;const ww=w*(1+0.2*(o.wide||0)-0.3*(o.round||0));
  if(op<0.06){ctx.beginPath();ctx.moveTo(x-ww,y-sm*7);ctx.quadraticCurveTo(x,y+sm*14,x+ww,y-sm*7);ctx.lineWidth=4.5;ctx.strokeStyle=o.col||'#7a3a2a';ctx.stroke();
    line([x-ww-2,y-sm*7-3,x-ww+3,y-sm*7+3],'rgba(120,60,40,.5)',2);line([x+ww+2,y-sm*7-3,x+ww-3,y-sm*7+3],'rgba(120,60,40,.5)',2);
    if(o.lip!==false){ctx.beginPath();ctx.moveTo(x-ww*0.45,y+12+sm*6);ctx.quadraticCurveTo(x,y+18+sm*6,x+ww*0.45,y+12+sm*6);ctx.lineWidth=2.2;ctx.strokeStyle='rgba(150,80,60,.45)';ctx.stroke();}return;}
  const h=op*w*0.95;const sh=()=>{ctx.beginPath();ctx.moveTo(x-ww,y-sm*5);ctx.quadraticCurveTo(x,y-h*0.3+sm*3,x+ww,y-sm*5);ctx.quadraticCurveTo(x,y+h+sm*8,x-ww,y-sm*5);ctx.closePath();};
  sh();ctx.fillStyle='#5e2420';ctx.fill();ctx.save();sh();ctx.clip();rr(x-ww,y-h*0.6,ww*2,h*0.5+3,4,'#FBF8F2');ell(x,y+h*0.95,ww*0.62,h*0.5,'#d36b6b');ctx.restore();
  sh();ctx.lineWidth=4;ctx.strokeStyle=OUT;ctx.stroke();}
function noseSide(x,y,s){ctx.beginPath();ctx.moveTo(x-2*s,y-26*s);ctx.quadraticCurveTo(x-16*s,y+2*s,x-12*s,y+10*s);ctx.quadraticCurveTo(x,y+16*s,x+12*s,y+10*s);ctx.lineWidth=3.2;ctx.strokeStyle=OUT;ctx.stroke();
  ell(x-7*s,y+9*s,3.2*s,2.2*s,'rgba(110,55,40,.6)');ell(x+7*s,y+9*s,3.2*s,2.2*s,'rgba(110,55,40,.6)');ell(x+3*s,y-6*s,5*s,9*s,'rgba(255,255,255,.22)');}
function earD(x,y,rx,ry,skin,mir){shadedPath(()=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);},skin.base,skin.sh,3,4);
  ctx.beginPath();ctx.arc(x+mir*2,y-2,ry*0.55,mir>0?-1.6:1.6-Math.PI,mir>0?1.4:Math.PI-1.4+Math.PI*0);ctx.strokeStyle='rgba(150,80,60,.55)';ctx.lineWidth=2.6;ctx.stroke();
  ell(x+mir*1,y+4,rx*0.35,ry*0.25,'rgba(170,90,70,.3)');}

const SKIN={g:{base:'#F1C3A0',sh:'#DCA07F'},b:{base:'#F7D2B2',sh:'#E7B08E'},m:{base:'#F2C9A8',sh:'#DDA585'}};
const ARMCFG={
  g:{sx:122,sy:150,a:168,b:152,r0:33,r1:27,r2:21,sleeve:'#6F8F4E',sleeveSh:'#57743D',fold:'rgba(35,55,20,.35)',cuff:'#7C9C58',knit:true,skin:SKIN.g,hs:1.0},
  b:{sx:104,sy:128,a:146,b:132,r0:29,r1:24,r2:19,sleeve:'#E2A93B',sleeveSh:'#C78E24',fold:'rgba(130,80,20,.4)',cuff:'#D69A2C',knit:true,skin:SKIN.b,hs:0.86},
  m:{sx:140,sy:152,a:178,b:162,r0:40,r1:33,r2:26,sleeve:'#33343B',sleeveSh:'#24252B',fold:'rgba(0,0,0,.45)',cuff:null,knit:false,skin:SKIN.m,hs:1.14}};

/* ---------- GRANDMA ---------- */
function grandma(x,y,s,o={}){const t=o.t||0;ctx.save();ctx.translate(x,y+(o.bob||0));ctx.scale(s,s);const sk=SKIN.g;
  const br=Math.sin(t*1.6)*2.2;ctx.save();ctx.translate(0,br*0.5);
  shadedPath(()=>{ctx.beginPath();ctx.moveTo(-180,400);ctx.quadraticCurveTo(-178,175,-122,142);ctx.quadraticCurveTo(-72,112,-40,106);ctx.lineTo(40,106);ctx.quadraticCurveTo(72,112,122,142);ctx.quadraticCurveTo(178,175,180,400);ctx.closePath();},'#6F8F4E','#58753C',12,5);
  for(let i=-8;i<=8;i++)line([i*20,175+Math.abs(i)*2,i*21.5,400],'rgba(35,55,20,.16)',3);
  // blouse collar
  for(const sd of [-1,1]){shadedPath(()=>{ctx.beginPath();ctx.moveTo(0,112);ctx.lineTo(sd*46,104);ctx.quadraticCurveTo(sd*70,128,sd*58,150);ctx.quadraticCurveTo(sd*26,150,0,126);ctx.closePath();},'#FCF8F0','#E6DDCC',4,4);
    for(let k=0;k<4;k++)arcStroke(sd*(12+k*13),146-k*3,5,0,Math.PI,'rgba(74,50,38,.35)',1.6);}
  // apron
  const ap=()=>{ctx.beginPath();ctx.moveTo(-104,400);ctx.lineTo(-86,166);ctx.quadraticCurveTo(0,188,86,166);ctx.lineTo(104,400);ctx.closePath();};
  shadedPath(ap,'#FBF1DD','#EBDABD',9,4.5);ctx.save();ap();ctx.clip();for(let i=0;i<34;i++)flower(-104+rnd(i)*208,166+rnd(i+50)*230,6.5);
  shadedPath(()=>{ctx.beginPath();ctx.roundRect(-50,290,100,80,12);},'#F6E7CB','#E3CFAD',4,3.5);line([-50,306,50,306],'#C8423B',3);ctx.restore();
  for(let k=0;k<11;k++)arcStroke(-80+k*16,170+Math.sin(k/10*Math.PI)*12,8,Math.PI,0,'#C8423B',3);
  line([-86,166,-60,106],'#C8423B',9);line([86,166,60,106],'#C8423B',9);
  ctx.restore();
  // neck
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,96,30,26,0,0,Math.PI*2);},sk.base,sk.sh,5,4);ell(0,80,30,9,'rgba(150,90,60,.3)');
  ctx.save();ctx.translate(0,30);ctx.rotate((o.tilt||0));ctx.translate(0,-30);
  // bun
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,-100,52,44,0,0,Math.PI*2);},'#DCD8D1','#B9B4AC',6,5);
  for(let k=0;k<5;k++)arcStroke(0,-100,14+k*7,Math.PI*1.1+k*0.2,Math.PI*1.9+k*0.1,'rgba(150,145,138,.7)',2.2);line([-30,-128,24,-112],'#C9A63A',4);ell(-30,-128,5,5,'#C9A63A');
  earD(-79,14,15,22,sk,-1);earD(79,14,15,22,sk,1);ell(-80,38,5,5,'#D9B54A',OUT,2);ell(80,38,5,5,'#D9B54A',OUT,2);
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,0,78,88,0,0,Math.PI*2);},sk.base,sk.sh,9,5);
  // hair front
  shadedPath(()=>{ctx.beginPath();ctx.moveTo(-84,16);ctx.quadraticCurveTo(-94,-86,0,-93);ctx.quadraticCurveTo(94,-86,84,16);ctx.quadraticCurveTo(74,-36,8,-52);ctx.quadraticCurveTo(-72,-40,-84,16);ctx.closePath();},'#DCD8D1','#BDB8B0',5,5);
  for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(4,-90);ctx.quadraticCurveTo(-30-k*9,-70+k*3,-70-k*2,-14+k*4);ctx.strokeStyle='rgba(150,145,138,.6)';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(8,-90);ctx.quadraticCurveTo(36+k*9,-70+k*3,70+k*2,-14+k*4);ctx.stroke();}
  // face
  const look=o.look||[0,0];const open=o.blink?0:(o.squint?0.55:0.85);
  eye(-32,12,18,8,{iris:'#5e4a3a',iris2:'#a68d72',look,open,happy:o.laugh||o.happyEyes,mir:-1});
  eye(32,12,18,8,{iris:'#5e4a3a',iris2:'#a68d72',look,open,happy:o.laugh||o.happyEyes,mir:1});
  brow(-34,-14,18,o.brow||0,'#A7A29A',6,-1);brow(34,-14,18,o.brow||0,'#A7A29A',6,1);
  for(const sd of [-1,1]){for(let k=0;k<3;k++)line([sd*58,6+k*7,sd*(68+k),1+k*9],'rgba(140,80,60,.45)',1.8);
    arcStroke(sd*32,26,13,0.3*Math.PI,0.7*Math.PI,'rgba(140,80,60,.35)',1.8);
    ctx.beginPath();ctx.moveTo(sd*20,36);ctx.quadraticCurveTo(sd*34,50,sd*30,66);ctx.strokeStyle='rgba(140,80,60,.4)';ctx.lineWidth=2.2;ctx.stroke();}
  ell(-48,44,18,10,'rgba(232,118,108,.35)');ell(48,44,18,10,'rgba(232,118,108,.35)');
  noseSide(0,24,1);
  const m=o.laugh?{open:0.9,smile:0.8,wide:1}:{open:o.talk||0,smile:o.smile===undefined?0.55:o.smile,wide:0.3};
  mouth(0,62,22,m);
  arcStroke(0,86,10,0.25*Math.PI,0.75*Math.PI,'rgba(140,80,60,.35)',1.8);
  ctx.restore();ctx.restore();}

/* ---------- BOY ---------- */
function boy(x,y,s,o={}){const t=o.t||0;ctx.save();ctx.translate(x,y+(o.bob||0));ctx.scale(s,s);const sk=SKIN.b;
  const br=Math.sin(t*1.9+1)*2;ctx.save();ctx.translate(0,br*0.5);
  const body=()=>{ctx.beginPath();ctx.moveTo(-156,380);ctx.quadraticCurveTo(-154,160,-104,128);ctx.quadraticCurveTo(-62,100,-36,98);ctx.lineTo(36,98);ctx.quadraticCurveTo(62,100,104,128);ctx.quadraticCurveTo(154,160,156,380);ctx.closePath();};
  shadedPath(body,'#E2A93B','#C78E24',12,5);
  ctx.save();body();ctx.clip();for(let i=-9;i<=9;i++)line([i*18,150,i*18.5,380],'rgba(140,85,20,.16)',3);
  // ornament band
  ctx.fillStyle='#B8372F';ctx.fillRect(-160,208,320,46);for(let i=-9;i<9;i++){const xx=i*20;ctx.fillStyle='#1f1f1f';ctx.beginPath();ctx.moveTo(xx,231);ctx.lineTo(xx+10,214);ctx.lineTo(xx+20,231);ctx.lineTo(xx+10,248);ctx.closePath();ctx.fill();ell(xx+10,231,3,3,'#F2C14E');}
  line([-160,208,160,208],'#FBF1DD',4);line([-160,254,160,254],'#FBF1DD',4);ctx.restore();
  // shirt collar
  for(const sd of [-1,1])shadedPath(()=>{ctx.beginPath();ctx.moveTo(0,104);ctx.lineTo(sd*40,96);ctx.lineTo(sd*46,128);ctx.lineTo(sd*8,122);ctx.closePath();},'#FCFBF7','#E4E0D6',3,3.5);
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,100,40,14,0,0,Math.PI*2);},'#D69A2C','#B97F1C',3,4);
  ctx.restore();
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,84,25,22,0,0,Math.PI*2);},sk.base,sk.sh,4,4);ell(0,70,26,8,'rgba(170,100,70,.3)');
  ctx.save();ctx.translate(0,30);ctx.rotate(o.tilt||0);ctx.translate(0,-30);
  earD(-65,14,13,19,sk,-1);earD(65,14,13,19,sk,1);
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,4,66,72,0,0,Math.PI*2);},sk.base,sk.sh,8,5);
  // hair: chunky locks
  const hair=()=>{ctx.beginPath();ctx.moveTo(-70,4);ctx.quadraticCurveTo(-80,-84,0,-82);ctx.quadraticCurveTo(80,-84,70,4);ctx.quadraticCurveTo(66,-22,54,-30);ctx.quadraticCurveTo(46,-20,40,-36);ctx.quadraticCurveTo(28,-22,16,-34);ctx.quadraticCurveTo(4,-20,-8,-38);ctx.quadraticCurveTo(-22,-22,-30,-36);ctx.quadraticCurveTo(-44,-22,-52,-30);ctx.quadraticCurveTo(-64,-22,-70,4);ctx.closePath();};
  shadedPath(hair,'#6A4028','#4C2C1A',6,5);
  for(let k=0;k<7;k++){ctx.beginPath();ctx.moveTo(-50+k*16,-76+Math.abs(k-3)*2);ctx.quadraticCurveTo(-46+k*16,-56,-44+k*15,-36);ctx.strokeStyle='rgba(150,95,60,.55)';ctx.lineWidth=2.2;ctx.stroke();}
  ctx.beginPath();ctx.moveTo(10,-82);ctx.quadraticCurveTo(20,-104,34,-96);ctx.lineWidth=5;ctx.strokeStyle='#6A4028';ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle=OUT;ctx.stroke();
  ell(-26,-62,18,6,'rgba(255,255,255,.18)');
  for(let i=0;i<10;i++){const sx=(i<5?-1:1)*(16+rnd(i)*28),sy=22+rnd(i+20)*20;ell(sx,sy,2,2,'rgba(200,130,85,.55)');}
  const look=o.look||[0,0];const open=o.blink?0:1;
  eye(-26,8,16,9,{iris:'#6F8FA6',iris2:'#b8cad8',look,open,happy:o.happy,mir:-1,lashes:1});eye(26,8,16,9,{iris:'#6F8FA6',iris2:'#b8cad8',look,open,happy:o.happy,mir:1,lashes:1});
  brow(-27,-14,15,o.brow||0,'#4C2C1A',6,-1);brow(27,-14,15,o.brow||0,'#4C2C1A',6,1);
  if(o.blush){ell(-40,34,18,10,'rgba(238,110,100,.5)');ell(40,34,18,10,'rgba(238,110,100,.5)');}else{ell(-40,36,14,8,'rgba(238,130,110,.25)');ell(40,36,14,8,'rgba(238,130,110,.25)');}
  noseSide(0,22,0.75);
  const m=o.oh?{open:0.55,smile:0,round:1}:(o.grin?{open:0.55,smile:0.8,wide:1}:{open:o.talk||0,smile:o.smile===undefined?0.5:o.smile});
  mouth(0,50,17,m);
  ctx.restore();ctx.restore();}

/* ---------- MAN (hero) ---------- */
function man(x,y,s,o={}){const t=o.t||0;ctx.save();ctx.translate(x,y+(o.bob||0));ctx.scale(s,s);const sk=SKIN.m;
  const br=Math.sin(t*1.5+2)*2.2;ctx.save();ctx.translate(0,br*0.5);
  const coat=()=>{ctx.beginPath();ctx.moveTo(-204,400);ctx.quadraticCurveTo(-200,165,-140,140);ctx.quadraticCurveTo(-92,118,-66,116);ctx.lineTo(66,116);ctx.quadraticCurveTo(92,118,140,140);ctx.quadraticCurveTo(200,165,204,400);ctx.closePath();};
  shadedPath(coat,'#33343B','#24252B',14,5);
  ctx.save();coat();ctx.clip();for(let i=0;i<5;i++)line([-170+i*6,250+i*30,-110,240+i*32],'rgba(255,255,255,.05)',4);ctx.restore();
  // tee
  shadedPath(()=>{ctx.beginPath();ctx.moveTo(-62,400);ctx.lineTo(-52,140);ctx.lineTo(52,140);ctx.lineTo(62,400);ctx.closePath();},'#F4F1EA','#DEDAD0',6,4.5);
  arcStroke(0,128,34,0.15*Math.PI,0.85*Math.PI,'rgba(74,50,38,.6)',3);
  // scarf
  const sc1=()=>{ctx.beginPath();ctx.moveTo(-64,122);ctx.quadraticCurveTo(0,160,64,122);ctx.lineTo(58,172);ctx.quadraticCurveTo(0,200,-58,172);ctx.closePath();};
  shadedPath(sc1,'#8E8F94','#75767B',5,4.5);ctx.save();sc1();ctx.clip();for(let i=-6;i<=6;i++)line([i*11,120,i*11+4,200],'rgba(60,60,66,.35)',2.4);ctx.restore();
  const sc2=()=>{ctx.beginPath();ctx.moveTo(-42,170);ctx.lineTo(-60,340);ctx.lineTo(-20,342);ctx.lineTo(-10,182);ctx.closePath();};
  shadedPath(sc2,'#8E8F94','#75767B',4,4.5);for(let i=0;i<6;i++)line([-54+i*1.2,196+i*26,-16,196+i*26],'rgba(60,60,66,.4)',2.2);for(let i=0;i<4;i++)line([-56+i*10,342,-58+i*10,356],'#8E8F94',4);
  // sherpa collar
  for(const sd of [-1,1]){const Pp=[[sd*60,114],[sd*152,140],[sd*180,302],[sd*100,338],[sd*66,178]];
    for(let i=0;i<Pp.length;i++){const [x1,y1]=Pp[i],[x2,y2]=Pp[(i+1)%Pp.length];const n=Math.ceil(Math.hypot(x2-x1,y2-y1)/20);for(let k=0;k<n;k++)ell(lerp(x1,x2,k/n),lerp(y1,y2,k/n),15,15,'#46454D',OUT,3);}
    ctx.beginPath();Pp.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='#46454D';ctx.fill();
    for(let i=0;i<34;i++){const u=rnd(i+sd*40),v=rnd(i+sd*40+9);const px=sd*lerp(78,156,u),py=lerp(150,310,v);arcStroke(px,py,6,0,Math.PI*1.4,'rgba(130,128,138,.65)',2.2);}}
  if(o.snow){for(let i=0;i<30;i++){const px=(rnd(i)-.5)*380,py=150+rnd(i+7)*140;if(Math.abs(px)>70)ell(px,py,3+rnd(i+3)*4,3+rnd(i+3)*4,'#fff');}}
  ctx.restore();
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,102,36,28,0,0,Math.PI*2);},sk.base,sk.sh,5,4);
  ctx.save();ctx.translate(0,30);ctx.rotate(o.tilt||0);ctx.translate(0,-30);
  earD(-83,12,15,22,sk,-1);earD(83,12,15,22,sk,1);
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,0,84,96,0,0,Math.PI*2);},sk.base,sk.sh,10,5);
  // neat short haircut
  ctx.save();ctx.beginPath();ctx.ellipse(0,0,84,96,0,0,Math.PI*2);ctx.clip();
  ctx.beginPath();ctx.moveTo(-90,-10);ctx.quadraticCurveTo(-92,-106,0,-106);ctx.quadraticCurveTo(92,-106,90,-10);ctx.lineTo(80,-10);ctx.quadraticCurveTo(76,-42,58,-54);ctx.quadraticCurveTo(0,-66,-58,-54);ctx.quadraticCurveTo(-76,-42,-80,-10);ctx.closePath();
  const hg=ctx.createLinearGradient(0,-100,0,-40);hg.addColorStop(0,'#6A4430');hg.addColorStop(1,'#80553B');ctx.fillStyle=hg;ctx.fill();
  const fg=ctx.createLinearGradient(0,-30,0,0);fg.addColorStop(0,'rgba(128,85,59,.55)');fg.addColorStop(1,'rgba(128,85,59,0)');ctx.fillStyle=fg;ctx.fillRect(-90,-30,18,40);ctx.fillRect(72,-30,18,40);
  ctx.beginPath();ctx.ellipse(-18,-84,34,10,-0.15,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();
  ctx.restore();ell(0,0,84,96,null,OUT,5);
  // beard (small, slightly reddish) with soft edge
  const bd=()=>{ctx.beginPath();ctx.moveTo(-80,40);ctx.quadraticCurveTo(-78,114,0,120);ctx.quadraticCurveTo(78,114,80,40);ctx.lineTo(72,44);ctx.quadraticCurveTo(62,80,32,86);ctx.quadraticCurveTo(0,92,-32,86);ctx.quadraticCurveTo(-62,80,-72,44);ctx.closePath();};
  shadedPath(bd,'#7C4527','#64361D',5,4);
  for(let i=0;i<40;i++){const a=0.2+rnd(i+900)*2.74;const px=Math.cos(a)*76,py=40+Math.sin(a)*76;if(py>60)line([px*0.95,py*0.98,px*0.98,py*1.04],'rgba(160,95,55,.6)',2);}
  // mouth area & mustache
  const m=o.laugh?{open:0.8,smile:0.8,wide:1,lip:false}:{open:o.talk||0,smile:0.35+0.6*(o.smile||0),wide:0.2,lip:false};
  mouth(0,64,22,m);
  shadedPath(()=>{ctx.beginPath();ctx.moveTo(-30,56);ctx.quadraticCurveTo(-14,44,0,48);ctx.quadraticCurveTo(14,44,30,56);ctx.quadraticCurveTo(0,52,-30,56);ctx.closePath();},'#7C4527','#64361D',2,0);
  const look=o.look||[0,0];const open=o.blink?0:(o.soft?0.7:0.9);
  eye(-34,8,19,9,{iris:'#6F8FA6',iris2:'#b9cbd9',look,open,happy:o.happy,mir:-1});eye(34,8,19,9,{iris:'#6F8FA6',iris2:'#b9cbd9',look,open,happy:o.happy,mir:1});
  brow(-36,-18,20,o.brow||0,'#5E3B25',7,-1);brow(36,-18,20,o.brow||0,'#5E3B25',7,1);
  ell(-52,40,15,8,'rgba(230,120,110,.22)');ell(52,40,15,8,'rgba(230,120,110,.22)');
  noseSide(0,26,1.1);
  ctx.restore();ctx.restore();}

/* ---------- props held ---------- */
function spoonAt(x,y,a,full){ctx.save();ctx.translate(x,y);ctx.rotate(a);rr(-10,-6,150,12,6,'#B9BCC2',OUT,3.5);ctx.beginPath();ctx.ellipse(-44,0,38,26,0,0,Math.PI*2);ctx.fillStyle='#CDD0D6';ctx.fill();ctx.lineWidth=3.5;ctx.strokeStyle=OUT;ctx.stroke();ell(-50,-8,14,6,'rgba(255,255,255,.6)');if(full)ell(-44,0,28,18,C.mince,OUT,2);ctx.restore();}
