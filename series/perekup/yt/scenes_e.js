// ===== FINALE: ledger, A/B choice, CTA =====
const CHG={model:'charger',col:'#E8742A',outline:1,shine:1.1};
const TAC={model:'tacoma',col:'#4E8A5A',outline:1,rust:.1,shine:.6};
function chart(x,y,w,h,k){const pts=[[0,2000],[0.12,3350],[0.3,3350],[0.42,2850],[0.5,2850],[1,7550]];const px=p=>x+p[0]*w,py=p=>y+h-(p[1]-1500)/(8000-1500)*h;
 let s=`<g>${R_(x-40,y-40,w+80,h+120,'#0E1224',OL(8),30)}`;for(let i=0;i<5;i++)s+=`<path d="M${x},${y+i*h/4} L${x+w},${y+i*h/4}" stroke="#2A3558" stroke-width="3"/>`;
 let d='';const n=60;for(let i=0;i<=n;i++){const u=i/n*k;let a=pts[0],b=pts[1];for(let j=0;j<pts.length-1;j++)if(u>=pts[j][0]&&u<=pts[j+1][0]){a=pts[j];b=pts[j+1]}const f=(u-a[0])/(b[0]-a[0]||1);const v=lerp(a[1],b[1],clamp(f));d+=(i?'L':'M')+(x+u*w)+','+(y+h-(v-1500)/(8000-1500)*h)}
 s+=`<path d="${d}" fill="none" stroke="#5AE07A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
 const lab=[[0,'$2,000'],[0.12,'$3,350'],[0.42,'$2,850'],[1,'$7,550']];lab.forEach(l=>{if(k>=l[0]){const p=pts.find(q=>q[0]===l[0]);s+=`<circle cx="${px(p)}" cy="${py(p)}" r="12" fill="#FFD23F" ${OL(4)}/>${txt(px(p),py(p)-26,l[1],{size:34,weight:900})}`}});
 return s+`${txt(x+w/2,y+h+70,'DAY 1  →  DAY 19',{size:30,weight:800,fill:'#9FB4D8'})}</g>`}
function ledgerRow(y,name,val,col,k){const e=easeOut(k);return `<g opacity="${clamp(k*3)}" transform="translate(${lerp(-120,0,e)},${y})">${R_(0,-50,900,100,'#0E1224',OL(6),24)}${R_(0,-50,18,100,col,'',8)}${txt(46,14,name,{size:42,weight:800,anchor:'start'})}${txt(860,14,val,{size:54,weight:900,anchor:'end',fill:col})}</g>`}
function meter(x,y,label,v,col,k,w=520){return `<g transform="translate(${x},${y})">${txt(0,-14,label,{size:30,weight:800,anchor:'start',fill:'#9FB4D8'})}${R_(0,0,w,34,'#2A3558',OL(4),17)}${R_(0,0,Math.max(34,w*v*k),34,col,OL(4),17)}</g>`}
function card(x,y,letter,col,title,sub,k){const e=easeOut(k);return `<g opacity="${clamp(k*3)}" transform="translate(${x},${y+lerp(80,0,e)})">${R_(-420,-90,840,180,'#0E1224',OL(8),30)}<circle cx="-340" cy="0" r="62" fill="${col}" ${OL(7)}/>${txt(-340,30,letter,{size:90,weight:900,fill:K})}${txt(-250,-6,title,{size:50,weight:900,anchor:'start'})}${txt(-250,48,sub,{size:32,weight:700,anchor:'start',fill:'#9FB4D8'})}</g>`}
function commentRow(x,y,name,msg,col,k){const e=easeOut(k);return `<g opacity="${clamp(k*3)}" transform="translate(${x},${y+lerp(30,0,e)})">${R_(-440,-48,880,96,'#fff',OL(5),24)}<circle cx="-390" cy="0" r="30" fill="${col}" ${OL(4)}/>${txt(-338,-8,name,{size:26,weight:900,anchor:'start',fill:K})}${txt(-338,26,msg,{size:30,weight:700,anchor:'start',fill:'#333'})}</g>`}
grp([
[T.total,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+chart(380,260,1160,520,prog(t,0.3,7)),cam:zoom(t,8,1,1.04),fixed:HUD(g)})],
[T.ledger,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+`<g transform="translate(510,0)">`+ledgerRow(300,'Deal 1 · Civic','+$1,350','#5AE07A',(t-.2)/.5)+ledgerRow(430,'Deal 2 · F-150','−$500','#FF5A4E',(t-1.0)/.5)+ledgerRow(560,'Deal 3 · Jeep','+$4,700','#5AE07A',(t-1.8)/.5)+`</g>`;
 return {svg:s,cam:zoom(t,4,1,1.04),fixed:HUD(g)}}],
[T.ledger2,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+`<g transform="translate(510,0)">`+ledgerRow(300,'Deal 1 · Civic','+$1,350','#5AE07A',1)+ledgerRow(430,'Deal 2 · F-150','−$500','#FF5A4E',1)+ledgerRow(560,'Deal 3 · Jeep','+$4,700','#5AE07A',1)+`</g>`+`<g opacity="${prog(t,6,6.4)}">`+'' +`</g>`;
 const k=prog(t,5.2,5.8);s+=`<g opacity="${k}" transform="translate(960,${760})">${R_(-430,-80,860,160,'#5AE07A',OL(9),34)}${txt(0,34,'TOTAL  +$5,550',{size:90,weight:900,fill:K})}</g>`;
 return {svg:s,cam:zoom(t,8,1,1.04),fixed:HUD(g)}}],
[T.choice,(t,g)=>{let s=bgCity()+hero({x:960,y:GR_+40,s:1.5,pose:'shrug',mouth:'smile',talk:tk('choice',g),t:g,look:[0,-4]});
 s+=`<g transform="translate(400,420)" opacity=".9">${txt(0,0,'A',{size:300,weight:900,fill:'#FF8A3A',stroke:'#000',sw:14})}</g><g transform="translate(1520,420)">${txt(0,0,'B',{size:300,weight:900,fill:'#5AB4FF',stroke:'#000',sw:14})}</g>`;
 return {svg:s,cam:zoom(t,4,1,1.05),fixed:HUD(g)+stamp(t,0.3,'$7,550 · TWO CARS','#FFD23F',960,200,80,-2)}}],
[T.optA,(t,g)=>{let s=bgCity()+`<rect x="-100" y="${GR_-6}" width="2200" height="300" fill="#2A2E40"/>`+smokeCol(380,GR_-40,t*2,8,70,'#C9CED6')+carHD({x:900+Math.sin(t*40)*3,y:GR_+20,s:1.0,...CHG,spin:t*24,smoke:1});
 s+=card(960,150,'A','#FF8A3A','2012 DODGE CHARGER R/T','Hemi V8 · $7,200',(t-.2)/.5);
 s+=meter(1180,340,'PROFIT POTENTIAL',.85,'#5AE07A',prog(t,1.2,3),520)+meter(1180,430,'SPEED TO SELL',.95,'#5AB4FF',prog(t,1.8,3.6),520);
 return {svg:s,cam:zoom(t,6,1,1.05),fixed:HUD(g)+stamp(t,3.0,'+$3,000?','#5AE07A',1440,540,90,-3)}}],
[T.optA2,(t,g)=>{let s=bgCity()+carHD({x:900,y:GR_+20,s:1.0,...CHG,crash:.8});
 s+=card(960,150,'A','#FF8A3A','2012 DODGE CHARGER R/T','Hemi V8 · $7,200',1);
 s+=`<g transform="translate(1400,480) rotate(-4)">${R_(-260,-60,520,120,'#FF5A4E',OL(8),24)}${txt(0,18,'ACCIDENT ON RECORD',{size:44,weight:900,fill:'#fff'})}</g>`+(t>1.5?`<g transform="translate(1400,640) rotate(3)">${R_(-260,-60,520,120,'#FFD23F',OL(8),24)}${txt(0,18,'HEMI TICK  🔊',{size:48,weight:900,fill:K})}</g>`:'');
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)}}],
[T.optB,(t,g)=>{let s=bgCity()+`<rect x="-100" y="${GR_-6}" width="2200" height="300" fill="#2A2E40"/>`+carHD({x:960,y:GR_+20,s:.95,...TAC,spin:t*6});
 s+=card(960,150,'B','#5AB4FF','2005 TOYOTA TACOMA 4x4','Clean title · $7,000',(t-.2)/.5);
 s+=meter(1180,340,'RELIABILITY',.95,'#5AE07A',prog(t,1.2,3),520)+`<g transform="translate(300,420)">${R_(-240,-60,480,120,'#5AB4FF',OL(8),24)}${txt(0,18,'ZERO DRAMA',{size:50,weight:900,fill:K})}</g>`;
 return {svg:s,cam:zoom(t,6,1,1.05),fixed:HUD(g)}}],
[T.optB2,(t,g)=>{let s=bgCity()+carHD({x:960,y:GR_+20,s:.95,...TAC});
 s+=card(960,150,'B','#5AB4FF','2005 TOYOTA TACOMA 4x4','Clean title · $7,000',1);
 s+=meter(1180,340,'PROFIT POTENTIAL',.22,'#FFD23F',prog(t,.3,2),520)+stamp(t,1.2,'~ $900','#FFD23F',1440,470,100,-3)+`<g transform="translate(360,540)" opacity="${prog(t,2,2.4)}">${txt(0,0,'😴 BORING',{size:70,weight:900})}</g>`;
 return {svg:s,cam:zoom(t,4,1,1.05),fixed:HUD(g)}}],
[T.vs,(t,g)=>{let s=bgCity()+`<rect x="-100" y="${GR_-6}" width="2200" height="300" fill="#2A2E40"/>`+carHD({x:500,y:GR_+20,s:.62,...CHG})+carHD({x:1440,y:GR_+20,s:.6,...TAC});
 s+=`<g transform="translate(960,520)"><circle r="76" fill="#FFD23F" ${OL(8)}/>${txt(0,22,'VS',{size:64,weight:900,fill:K})}</g>`;
 s+=card(560,190,'A','#FF8A3A','FAST · RISKY · HUGE','',1)+card(1440,190,'B','#5AB4FF','SAFE · BORING · SMALL','',1);
 return {svg:s,cam:zoom(t,3,1,1.04),fixed:HUD(g)}}],
[T.cta,(t,g)=>{let s=bgCity();
 s+=`<g transform="translate(960,330)">${txt(0,0,'COMMENT  A  or  B',{size:140,weight:900,fill:'#FFD23F',stroke:'#000',sw:18})}</g>`;
 s+=`<g transform="translate(960,440)">${txt(0,0,'WINNER = EPISODE 2',{size:60,weight:900})}</g>`;
 s+=commentRow(960,560,'@carguy_mike','A!! Send the Charger 🔥','#FF8A3A',(t-.8)/.4)+commentRow(960,670,'@sarah.drives','B. Please. Be safe.','#5AB4FF',(t-1.8)/.4)+commentRow(960,780,'@flipfan88','A. Hemi tick is character 😂','#FF8A3A',(t-2.8)/.4);
 return {svg:s,cam:zoom(t,6,1,1.04),fixed:HUD(g)}}],
[T.cta2,(t,g)=>{let s=bgCity();
 s+=hero({x:420,y:GR_+40,s:1.4,pose:'point',flip:1,talk:tk('cta2',g),t:g,mouth:undefined,look:[10,-2]});
 s+=`<g transform="translate(1260,260)">${R_(-440,-70,880,140,'#FFD23F',OL(9),34)}${txt(0,18,'WORST CAR DEAL EVER?',{size:68,weight:900,fill:K})}</g>`;
 s+=`<g transform="translate(1260,500)">${R_(-440,-48,880,96,'#fff',OL(5),24)}<circle cx="-390" cy="0" r="30" fill="#5AE07A" ${OL(4)}/>${txt(-338,-8,'📌 Pinned by creator',{size:22,weight:800,anchor:'start',fill:'#8A93A6'})}${txt(-338,26,'Bought a "garage kept" Mustang…',{size:30,weight:700,anchor:'start',fill:'#333'})}</g>`;
 return {svg:s,cam:zoom(t,6,1,1.04),fixed:HUD(g)}}],
[T.sub,(t,g)=>{let s=bgCity()+hero({x:520,y:GR_+40,s:1.5,pose:'up',mouth:'grin',t:g,look:[0,-4]});
 const k=prog(t,0.3,0.8);s+=`<g transform="translate(1320,380) scale(${lerp(.6,1,k)})" opacity="${k}">${R_(-330,-90,660,180,'#E5262E',OL(9),40)}${txt(0,28,'SUBSCRIBE',{size:96,weight:900})}</g><g transform="translate(1320,610) rotate(${Math.sin(t*8)*10})"><path d="M0,-70 C60,-70 70,0 80,40 L-80,40 C-70,0 -60,-70 0,-70Z" fill="#FFD23F" ${OL(8)}/><circle cx="0" cy="62" r="18" fill="#FFD23F" ${OL(6)}/></g>`;
 s+=`<g opacity="${prog(t,2,2.6)}" transform="translate(1320,820)">${R_(-330,-60,660,120,'#0E1224',OL(8),28)}${txt(0,18,'EP.2 → YOU DECIDE',{size:54,weight:900,fill:'#FFD23F'})}</g>`;
 return {svg:s,cam:zoom(t,8,1,1.04),fixed:HUD(g)}}],
[TE.sub+0.3,(t,g)=>{let s=bgCity()+hero({x:960,y:GR_+40,s:1.2,pose:'wave',mouth:'grin',t:g,look:[0,-2]});
 s+=`<g transform="translate(470,330)">${R_(-300,-170,600,340,'#0E1224',OL(10),30)}${R_(-270,-140,540,230,'#1B2547','',14)}${txt(0,-10,'EP.2',{size:110,weight:900,fill:'#FFD23F'})}${txt(0,130,'YOU DECIDE: A or B',{size:36,weight:800})}</g>`;
 s+=`<g transform="translate(1450,330)">${R_(-300,-170,600,340,'#0E1224',OL(10),30)}<circle cx="0" cy="-30" r="90" fill="#E5262E" ${OL(8)}/><path d="M-30,-70 L50,-30 L-30,10Z" fill="#fff"/>${txt(0,130,'SUBSCRIBE',{size:48,weight:900})}</g>`;
 return {svg:s,cam:{s:1,fx:960,fy:540},fixed:HUD(g),noSubs:true}}],
],TOTAL_);
