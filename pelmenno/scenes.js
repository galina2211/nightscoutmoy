/* ===== scenes with rigged characters ===== */
function kp(t,keys){if(t<=keys[0][0])return keys[0][1];for(let i=0;i<keys.length-1;i++){const [t0,v0]=keys[i],[t1,v1]=keys[i+1];if(t<=t1){const e=ease((t-t0)/(t1-t0));return v0.map((v,j)=>lerp(v,v1[j],e));}}return keys[keys.length-1][1];}
function spoonBetween(hx,hy,bx,by,full){const a=Math.atan2(by-hy,bx-hx);const L=Math.hypot(bx-hx,by-hy);ctx.save();ctx.translate(hx,hy);ctx.rotate(a);
  rr(-30,-7,L-10,14,7,'#B9BCC2',OUT,3.5);ctx.beginPath();ctx.ellipse(L,0,36,24,0,0,Math.PI*2);ctx.fillStyle='#CDD0D6';ctx.fill();ctx.lineWidth=3.5;ctx.strokeStyle=OUT;ctx.stroke();ell(L-8,-9,15,6,'rgba(255,255,255,.6)');if(full)ell(L,0,31,20,C.mince,OUT,2);ctx.restore();}

/* ---------- SCENE 1: hook (close-up hands) ---------- */
function s1(t){
  const z=lerp(2.3,1,ease(prog(t,1.2,8.2)));
  ctx.save();ctx.translate(540,820);ctx.scale(z,z);ctx.translate(-540,-820);
  woodTable(-200);
  for(let i=0;i<160;i++)ell(540+(rnd(i)-.5)*700,820+(rnd(i+3)-.5)*900,2+rnd(i+5)*5,2+rnd(i+5)*4,'rgba(247,242,231,.85)');
  const roll=t>2.5?Math.sin((t-2.5)*2.2)*60:0;const spread=1+0.15*prog(t,2.5,9);
  shadedPath(()=>{ctx.beginPath();ctx.ellipse(540,1290,300*spread,170*spread,0,0,Math.PI*2);},C.dough,'#E6D6B4',10,5);ell(470,1240,120,36,'rgba(255,255,255,.5)');
  const pr=40+120*ease(prog(t,0,5));
  ctx.beginPath();ctx.moveTo(540-pr*1.6,820);ctx.quadraticCurveTo(540-pr*0.6,820-pr*0.9,540,820-pr);ctx.quadraticCurveTo(540+pr*0.6,820-pr*0.9,540+pr*1.6,820);ctx.quadraticCurveTo(540,840,540-pr*1.6,820);ctx.fillStyle='#FAF6EE';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(180,160,130,.7)';ctx.stroke();
  ctx.save();ctx.beginPath();ctx.moveTo(540-pr*1.6,820);ctx.quadraticCurveTo(540-pr*0.6,820-pr*0.9,540,820-pr);ctx.quadraticCurveTo(540+pr*0.6,820-pr*0.9,540+pr*1.6,820);ctx.closePath();ctx.clip();ell(540-pr*0.9,820,pr*0.9,pr*0.6,'rgba(200,185,160,.35)');ctx.restore();
  const sa=1-prog(t,5.2,6.2);
  if(sa>0){ctx.save();ctx.globalAlpha=sa;for(let i=0;i<260;i++){const sp=650+rnd(i)*350;const yy=-150+((t*sp+rnd(i+9)*2000)%(820-pr+150));const xx=540+(rnd(i+3)-.5)*(22+(yy+150)*0.06);ell(xx,yy,2+rnd(i+1)*2.5,2+rnd(i+1)*2.5,'rgba(255,255,255,.95)');}
    for(let i=0;i<14;i++){const ph=(t*0.8+i/14)%1;ell(540+(rnd(i)-.5)*pr*3*ph,820-pr*0.6-ph*40,20+50*ph,14+30*ph,`rgba(255,255,255,${0.35*(1-ph)})`);}ctx.restore();}
  const py=1290+roll;
  rr(150,py-34,780,68,34,'#E2B27A',OUT,5);line([200,py-16,880,py-16],'rgba(255,255,255,.45)',7);line([200,py+18,880,py+18],'rgba(150,90,40,.25)',6);
  rr(70,py-21,100,42,21,'#C9935C',OUT,4);rr(910,py-21,100,42,21,'#C9935C',OUT,4);
  // grandma's forearms from off-screen, hands gripping the pin
  const cfg=ARMCFG.g;
  armWorld(-230,1760+roll*0.3,250,py+58,2.0,cfg,{pose:'grip',ang:-Math.PI/2+0.25,mirror:false,flour:true},-1);
  armWorld(1310,1760+roll*0.3,830,py+58,2.0,cfg,{pose:'grip',ang:-Math.PI/2-0.25,mirror:true,flour:true},1);
  ctx.restore();vignette();}

/* ---------- SCENE 2: winter kitchen ---------- */
function s2(t){const lt=t-9.3;
  const z=lerp(1.04,1,ease(prog(lt,0,12)));ctx.save();ctx.translate(540,960);ctx.scale(z,z);ctx.translate(-540,-960);
  kitchen(t,{});
  const bp=ease(prog(lt,2.2,4.2));const bx=lerp(440,650,bp),by=1400;
  const bLook=lt>1.8&&lt<4.6?[-0.7,0.6]:(lt>=4.6?[-0.3,0.5]:[-0.6,0.1]);
  grandma(320,900,1.15,{t,blink:blinking(t,0.2),bob:Math.sin(t*1.6)*2,look:[0.8,0.25],tilt:0.05,smile:0.6});
  boy(770,960,1.15,{t,blink:blinking(t,1.1),bob:Math.sin(t*1.9+1)*2,look:bLook,happy:lt>5&&lt<7.5,brow:lt>4&&lt<5?0.8:0,tilt:lt>4.4?-0.06:0});
  tableFront(1300);
  board(30,1490,340,220);shadedPath(()=>{ctx.beginPath();ctx.ellipse(200,1600,120,70,0,0,Math.PI*2);},C.dough,'#E6D6B4',6,4);
  ell(bx,by+70,150,36,'rgba(0,0,0,.15)');
  ctx.beginPath();ctx.moveTo(bx-150,by);ctx.quadraticCurveTo(bx-140,by+90,bx,by+95);ctx.quadraticCurveTo(bx+140,by+90,bx+150,by);ctx.closePath();ctx.fillStyle='#F6F1E7';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=OUT;ctx.stroke();
  for(let i=0;i<5;i++)ell(bx-100+i*50,by+42,10,10,'#3F6FB0');
  ell(bx,by,150,32,'#F6F1E7',OUT,5);ell(bx,by-4,130,24,C.mince);for(let i=0;i<22;i++)ell(bx+(rnd(i)-.5)*220,by-4+(rnd(i+3)-.5)*30,6,4,'#B57560');
  for(let i=0;i<50;i++)ell(160+rnd(i)*800,1740+rnd(i+1)*150,3,3,'rgba(255,255,255,.9)');
  // arms
  const gR=lt<4.6?[bx-175,by+18]:kp(lt,[[4.6,[bx-175,by+18]],[5.4,[470,1370]]]);
  drawArms(320,900,1.15,{bob:Math.sin(t*1.6)*2,
    L:{t:[150+Math.sin(t*2)*8,1395],pose:'flat',ang:0.5},
    R:{t:gR,pose:lt<4.6?'flat':'rest',ang:lt<4.6?0.05:undefined,mirror:false}},ARMCFG.g);
  const bL=lt<4.3?[700,1405]:kp(lt,[[4.3,[700,1405]],[5.0,[800,1388]]]);
  drawArms(770,960,1.15,{bob:Math.sin(t*1.9+1)*2,
    L:{t:bL,pose:lt<4.6?'rest':'grip',ang:lt<4.6?0.4:Math.PI*0.95,mirror:true},
    R:{t:[860,1410],pose:'rest',ang:2.6}},ARMCFG.b);
  ctx.restore();
  chip('СЕРІЯ 1 · БАБИНА КУХНЯ',90,prog(lt,0.4,1.2)*(1-prog(lt,5,5.8)),true);
  vignette();}

/* ---------- SCENE 3: lesson ---------- */
function s3(t){const lt=t-21.6;
  kitchen(t,{});
  const laugh=lt>9.8&&lt<13.2;
  const shiftP=ease(prog(lt,6.6,7.6));const dx=lerp(380,330,shiftP),dy=1230,R=lerp(140,110,shiftP);
  const gLook=lt<7?[0.1,0.9]:(lt<9.8?[0.8,0.5]:(lt<12?[0.6,0.2]:[0.9,0.7]));
  const bLook=lt<7?[-0.9,0.8]:(lt<9.8?[0,0.8]:[-0.6,0.2]);
  grandma(300,640,1.3,{t,blink:blinking(t,.4),laugh,bob:laugh?Math.sin(t*18)*5:0,look:gLook,tilt:laugh?-0.08:0.04});
  boy(790,700,1.3,{t,blink:blinking(t,1.3),blush:lt>7.2&&lt<11.5,oh:lt>7.2&&lt<9.6,grin:lt>=10.5,bob:lt>10.5&&lt<13?Math.sin(t*14)*3:0,look:bLook,brow:lt>7.2&&lt<9.6?1:0,tilt:lt>10.5?0.06:-0.04});
  woodTable(1060);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(0,1060,W,28);
  for(let i=0;i<70;i++)ell(rnd(i)*W,1100+rnd(i+1)*800,2+rnd(i+2)*4,2+rnd(i+2)*3,'rgba(247,242,231,.85)');
  // dumpling
  const fold=ease(prog(lt,3.2,4.8));
  if(fold<1){ctx.save();ctx.translate(dx,dy);shadedPath(()=>{ctx.beginPath();ctx.ellipse(0,0,R,R*lerp(0.75,0.15,fold),0,0,Math.PI*2);},C.dough,'#E6D6B4',6,5);
    const fa=ease(prog(lt,1.6,2.4));if(fa>0)ell(0,-R*0.05*(1-fold),R*0.42*fa,R*0.28*fa*(1-fold*0.7),C.mince,OUT,3);ctx.restore();}
  const nc=Math.floor(11*prog(lt,4.8,6.4));
  if(fold>0){ctx.save();ctx.globalAlpha=fold;varenyk(dx,dy+R*0.2,R,0,{crimp:nc});ctx.restore();
    if(lt>5.8&&lt<7.4){const sa=Math.sin(prog(lt,5.8,7.4)*Math.PI);for(let i=0;i<4;i++){const a=t*3+i*1.6;star(dx+Math.cos(a)*R*1.15,dy-R*0.3+Math.sin(a)*R*0.6,14*sa);}}}
  if(lt>=2.8)spoonBetween(560,1150,620,1210,false);
  // boy's crooked one
  const bc=ease(prog(lt,7.2,8.0));const fixed=ease(prog(lt,12.4,13.6));const bdx=790,bdy=1200;
  if(bc>0){ctx.save();ctx.globalAlpha=bc;ctx.translate(bdx,bdy);ctx.rotate(-0.12+Math.sin(t*6)*0.04*(1-fixed));
    shadedPath(()=>{ctx.beginPath();ctx.moveTo(-110,20);ctx.quadraticCurveTo(-100,-80,-28,-98);ctx.quadraticCurveTo(18,-72,46,-108);ctx.quadraticCurveTo(122,-52,106,24);ctx.quadraticCurveTo(10,56,-110,20);ctx.closePath();},C.dough,'#E6D6B4',6,5);
    if(fixed<1){ctx.globalAlpha=bc*(1-fixed);ell(-10,-84,28,18,C.mince,OUT,3);ell(64,-52,20,15,C.mince,OUT,3);ell(-82,-12,15,11,C.mince,OUT,3);}
    ctx.globalAlpha=bc;for(let i=0;i<Math.floor(fixed*8);i++){const a=Math.PI+(i+0.5)/8*Math.PI;line([Math.cos(a)*92,Math.sin(a)*80,Math.cos(a)*108,Math.sin(a)*94],'rgba(74,50,38,.6)',4);}
    ctx.restore();
    if(lt>7.4&&lt<9.4){ctx.font='bold 90px "DejaVu Sans"';ctx.fillStyle='#C8423B';ctx.textAlign='center';ctx.fillText('?',960,1100+Math.sin(t*8)*8);}}
  // grandma arms
  let gL={t:[200,1110],pose:'rest',ang:0.6},gR={t:[440,1100],pose:'rest',ang:2.2,mirror:false};
  if(lt<2.9){const sp=kp(lt,[[0.4,[540,1060]],[1.4,[500,1110]],[1.9,[470,1150]],[2.5,[540,1110]],[2.9,[560,1150]]]);const sb=kp(lt,[[0.4,[640,1000]],[1.4,[470,1160]],[1.9,[dx+10,dy-10]],[2.5,[480,1160]],[2.9,[620,1210]]]);
    gR={t:sp,pose:'grip',mirror:false,before:(hx,hy)=>spoonBetween(hx,hy,(sb[0]-300)/1.3,(sb[1]-640)/1.3,lt<1.9)};}
  else if(lt<3.2){gR={t:kp(lt,[[2.9,[560,1150]],[3.2,[dx+R+40,dy+10]]]),pose:'flat',ang:Math.PI-0.3,mirror:false};}
  if(lt>=3.0&&lt<4.9){gL={t:[dx-R-50,dy+10],pose:'flat',ang:-0.2};gR={t:kp(lt,[[3.2,[dx+R+40,dy+30]],[4.8,[dx+60,dy-R*0.6]]]),pose:'flat',ang:Math.PI+0.5,mirror:false};}
  else if(lt>=4.9&&lt<6.5){const a=Math.PI+(nc+0.5)/11*Math.PI;const ex=dx+Math.cos(a)*R,ey=dy+R*0.2+Math.sin(a)*R;gL={t:[dx-R-40,dy+30],pose:'flat',ang:-0.15};gR={t:[ex+10,ey-95],pose:'pinch',ang:Math.PI/2+0.15,mirror:false};}
  else if(lt>=12.0&&lt<14){gR={t:kp(lt,[[12,[440,1100]],[12.6,[560,1060]]]),pose:'point',ang:0.25,mirror:true};}
  drawArms(300,640,1.3,{bob:laugh?Math.sin(t*18)*5:0,L:gL,R:gR},ARMCFG.g);
  // boy arms
  let bL={t:[690,1130],pose:'rest',ang:0.7,mirror:true},bR={t:[900,1130],pose:'rest',ang:2.4,mirror:false};
  if(lt>=7.2&&lt<9.8){bL={t:[690,1255],pose:'cup',ang:-0.15,mirror:false};bR={t:[895,1255],pose:'cup',ang:Math.PI+0.15,mirror:true};}
  if(lt>=12.2&&lt<13.9){const k=prog(lt,12.4,13.6);const a=Math.PI+k*Math.PI;bL={t:[680,1215],pose:'flat',ang:-0.1,mirror:false};bR={t:[bdx+Math.cos(a)*100+10,bdy+Math.sin(a)*90-80],pose:'pinch',ang:Math.PI/2+0.2,mirror:true};}
  drawArms(790,700,1.3,{bob:lt>10.5&&lt<13?Math.sin(t*14)*3:0,L:bL,R:bR},ARMCFG.b);
  if(laugh){ctx.font='bold 54px "DejaVu Sans"';ctx.fillStyle='rgba(138,59,43,.85)';ctx.textAlign='left';const k=(lt-9.8);ctx.fillText('ха-ха',60+Math.sin(k*9)*6,260-k*12);}
  vignette();}

/* ---------- growing up (montage end) ---------- */
function m_grow(t){const lt=t-46.1;const g=ctx.createRadialGradient(W/2,900,50,W/2,900,1000);g.addColorStop(0,'#FBE7C0');g.addColorStop(1,'#D9A866');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2+t*0.3;ctx.beginPath();ctx.moveTo(W/2,900);ctx.arc(W/2,900,1400,a,a+0.12);ctx.closePath();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();}
  const k=ease(prog(lt,0.4,1.9));
  ctx.save();ctx.globalAlpha=1-k;boy(540,850,1.9+k*0.2,{t,happy:true});drawArms(540,850,1.9+k*0.2,{L:{t:[300,1650],pose:'relaxed'},R:{t:[780,1650],pose:'relaxed'}},ARMCFG.b);ctx.restore();
  ctx.save();ctx.globalAlpha=k;man(540,820,1.7,{t,blink:blinking(t,.5),smile:0.7});drawArms(540,820,1.7,{L:{t:[260,1700],pose:'relaxed'},R:{t:[820,1700],pose:'relaxed'}},ARMCFG.m);ctx.restore();
  for(let i=0;i<10;i++){const a=i*0.63+t;star(540+Math.cos(a)*(330+k*60),900+Math.sin(a)*420,18*Math.sin(prog(lt,0,2.5)*Math.PI));}
  tableFront(1500);rowsOn(140,1600,800,260,'v');}

/* ---------- SCENE 5: the perfect dumpling ---------- */
function s5(t){const lt=t-48.6;const z=lerp(1,1.07,ease(prog(lt,0,11)));ctx.save();ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);
  kitchen(t,{night:true,garland:true});
  const talking=t>49.8&&t<54.1;
  grandma(270,880,1.15,{t,blink:blinking(t,.3),talk:talk(t,49.8,54.0),happyEyes:lt>6.2,look:[0.85,0.1],tilt:talking?0.06:0.03,brow:talking?0.5:0});
  const mLook=t<53.6?[-0.5,0.75]:[-0.85,0.15];
  man(770,850,1.22,{t,blink:blinking(t,.9),smile:ease(prog(t,54.6,56)),snow:true,look:mLook,tilt:t>53.6?-0.06:0.02,soft:t>55});
  tableFront(1330);
  ell(560,1420,140,24,'rgba(0,0,0,.12)');
  // man: left hand palm-up holding the dumpling
  drawArms(770,850,1.22,{L:{t:[690,1395],pose:'cup',view:'palm',ang:Math.PI-0.35,mirror:false,
      after:(hx,hy,ha)=>{varenyk(hx+Math.cos(ha)*62,hy+Math.sin(ha)*62-30,92,-0.05,{});}},
    R:{t:[930,1420],pose:'rest',ang:2.5}},ARMCFG.m);
  const sp=Math.sin(prog(lt,1.0,4.5)*Math.PI);for(let i=0;i<5;i++){const a=t*2+i*1.25;star(620+Math.cos(a)*150,1330+Math.sin(a)*70,18*sp);}
  // grandma: raised finger while she speaks, then rests her hand near him
  const gR=t<49.4?{t:[440,1380],pose:'rest',ang:2.0,mirror:false}:(t<54.4?{t:kp(t,[[49.4,[440,1380]],[50.0,[455,1040]]]),pose:'point',ang:-Math.PI/2-0.15,mirror:true}:{t:kp(t,[[54.4,[455,1040]],[55.2,[470,1385]]]),pose:'flat',ang:0.3,mirror:false});
  drawArms(270,880,1.15,{L:{t:[150,1395],pose:'rest',ang:0.8},R:gR},ARMCFG.g);
  ctx.restore();vignette();}
