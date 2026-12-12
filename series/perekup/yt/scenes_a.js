// ===== HOOK + SETUP =====
function burst(x,y,r,k,col='#FFD23F'){if(k<=0)return '';let s=`<g transform="translate(${x},${y}) scale(${k*r/100})" opacity="${1-k*0.6}">`;
 const pts=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,rr=i%2?60:110;pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}
 s+=`<path d="M${pts.map(p=>p.join(',')).join(' L')}Z" fill="${col}" ${OL(8)}/><path d="M${pts.map(p=>[p[0]*.55,p[1]*.55].join(',')).join(' L')}Z" fill="#fff"/>`;return s+`</g>`}
function smokeCol(x,y,t,n=7,sz=60,col='#6A6A72'){let s='';for(let i=0;i<n;i++){const k=((t*0.5+i/n)%1);s+=`<circle cx="${x+Math.sin(i*2.1+t*2)*40+k*60}" cy="${y-k*340}" r="${sz*(0.5+k*1.2)}" fill="${col}" opacity="${(1-k)*0.8}" ${OL(4)}/>`}return s}
function sparkPlug(x,y,rot,s=1){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-14" y="-58" width="28" height="74" rx="6" fill="#F4F0E4" ${OL(5)}/><rect x="-18" y="14" width="36" height="22" fill="#9AA3B5" ${OL(5)}/><rect x="-10" y="36" width="20" height="26" fill="#6A6E78" ${OL(4)}/><circle cy="-66" r="9" fill="#FFB84A" ${OL(3)}/></g>`}
function hellcat(x,y,s,t){return carHD({x,y,s,model:'charger',col:'#7A2AA8',outline:1,shine:1,badge:'HELLCAT'})}
function calendar(x,y,s,day,flip=0){let g=`<g transform="translate(${x},${y}) scale(${s})">${R_(-180,-170,360,340,'#fff',OL(8),22)}${R_(-180,-170,360,76,'#E04A3A',OL(8),22)}${txt(0,-116,'30 DAYS',{size:44,weight:900})}`;
 for(let r=0;r<5;r++)for(let c=0;c<6;c++){const n=r*6+c+1,done=n<=day;g+=`<rect x="${-150+c*52}" y="${-70+r*46}" width="44" height="38" rx="8" fill="${done?'#5AE07A':'#E8ECF2'}"/>${txt(-128+c*52,-42+r*46,n,{size:22,fill:done?'#0E3A1A':'#8A93A6'})}`}
 return g+`</g>`}
function ruleCard(x,y,n,title,icon,k,col='#FFD23F'){const e=easeOut(k);return `<g opacity="${clamp(k*3)}" transform="translate(${x+lerp(380,0,e)},${y})">${R_(-390,-80,780,160,'#0E1224',OL(6),26)}${R_(-390,-80,26,160,col,'',10)}${txt(-330,-6,'RULE '+n,{size:32,weight:900,anchor:'start',fill:col})}${txt(-330,48,title,{size:46,weight:900,anchor:'start'})}<g transform="translate(320,0)">${icon}</g></g>`}
const iPrice=`<circle r="44" fill="#E04A3A" ${OL(5)}/><text y="16" font-family="Inter" font-weight="900" font-size="50" fill="#fff" text-anchor="middle">$</text><path d="M-40,40 L40,-40" stroke="#fff" stroke-width="9"/>`;
const iWrench=`<g transform="rotate(40)"><rect x="-10" y="-54" width="20" height="110" rx="8" fill="#9AA3B5" ${OL(5)}/><circle cy="-56" r="26" fill="#9AA3B5" ${OL(5)}/><rect x="-10" y="-84" width="20" height="30" fill="#0E1224"/></g>`;
const iEye=`<ellipse rx="52" ry="34" fill="#fff" ${OL(5)}/><circle r="20" fill="#2B1B10"/><circle cx="6" cy="-6" r="6" fill="#fff"/>`;
// hook scene (also used reversed for rewind)
function hookScene(u,withHud=true){ // u = seconds since start
 const bang=u<0.35?0:clamp((u-0.35)/0.8);let s=bgSuburb({});
 const shake=u>0.35&&u<0.9?Math.sin(u*90)*10:0;
 s+=`<g transform="translate(${shake},0)">`+carHD({x:1240,y:GR_+10,s:.92,model:'f150',col:'#2A4A78',outline:1,smoke:u>0.4?1:0})+`</g>`;
 if(u>0.35){s+=smokeCol(1560,700,u,8,70);}
 // spark plug flight
 if(u>0.35){const k=clamp((u-0.35)/1.8),px=1500-k*900,py=700-Math.sin(k*Math.PI)*520+k*k*320;s+=sparkPlug(px,py,k*900,1.4)}
 s+=u<1.3?burst(1560,720,170,clamp((u-0.35)/0.5),'#FFD23F'):'';
 // hood dent flash
 s+=hero({x:520,y:GR_+20,s:1.25,pose:u>0.35?'up':'idle',mouth:u>0.35?'shock':'smile',look:[-6,-8],talk:0,t:u});
 // bills flying from pocket
 if(u>0.9)for(let i=0;i<8;i++){const k=((u-0.9)*0.5+i*0.13)%1;s+=`<g transform="translate(${560+i*28+k*260},${640-k*260+Math.sin(i)*40}) rotate(${k*360+i*40}) scale(.45)"><rect x="-90" y="-44" width="180" height="88" rx="8" fill="#6FBF73" ${OL(6)}/><text y="12" font-family="Inter" font-weight="900" font-size="34" fill="#2A5A32" text-anchor="middle">$</text></g>`}
 return s}
grp([
[T.hook,(t,g)=>{const u=t;let f=(withHudFix(g))+stamp(t,0.45,'BANG!','#FFD23F',960,380,150,-6)+stamp(t,2.3,'−$2,300','#FF5A4E',960,560,110,-4);
 return {svg:hookScene(u),cam:zoom(t,6,1.0,1.08,1100,600),fixed:f,flash:t<0.5&&t>0.35?['#fff',0.6]:null}}],
[T.rewind,(t,g)=>{const u=Math.max(0,3.2-t*1.7);const flick=Math.sin(t*60)>0.2;let s=hookScene(u);
 let f=HUDfixed(g)+`<g opacity=".35">${[...Array(40)].map((_,i)=>R_(0,i*27,1920,3,'#000')).join('')}</g><rect width="1920" height="1080" fill="#fff" opacity="${flick?0.05:0}"/>${R_(0,0,1920,1080,'none','stroke="#6AB4FF" stroke-width="0"')}`;
 f+=`<g transform="translate(160,170)">${R_(0,0,380,100,'#000','',14)}<path d="M40,50 L80,24 L80,76Z M70,50 L110,24 L110,76Z" fill="#fff"/>${txt(130,66,'REWIND',{size:44,weight:900,anchor:'start',fill:'#FFD23F'})}</g>`;
 return {svg:s,cam:{s:1.02,fx:960,fy:540},fixed:f,noSubs:false}}],
],T.setup);
function withHudFix(g){return hud(2000,null,1)}
function HUDfixed(g){return hud(2000,null,1)}
// setup
grp([
[T.setup,(t,g)=>{let s=bgRoom();
 // poster with hellcat
 s+=`<g transform="translate(1180,470)">${R_(-440,-300,880,520,'#1B1030',OL(12))}${R_(-420,-280,840,480,'#3A1A60','',0)}<circle cx="0" cy="40" r="260" fill="#FF8A3A" opacity=".35"/>${hellcat(40,150,.62,t)}${txt(0,-205,'DODGE HELLCAT',{size:60,weight:900,fill:'#FFD23F'})}${txt(0,-150,'707 HP',{size:40,weight:800,fill:'#fff'})}</g>`;
 s+=tag(1180,880,'DREAM CAR  $45,000','#FFD23F',-2,.9,K,640,52);
 s+=R_(-100,760,820,40,'#3A2A22')+`<g transform="translate(250,560)">${R_(-160,-130,320,200,'#F4F6FA',OL(7),12)}${txt(0,-74,'BANK ACCOUNT',{size:30,weight:900,fill:'#3A5A98'})}${txt(0,-4,'$2,000',{size:78,weight:900,fill:K})}${R_(-120,24,240,10,'#C9CED6')}${R_(-120,44,170,10,'#C9CED6')}</g>`;
 s+=hero({x:700,y:GR_+40,s:1.3,pose:'point',talk:tk('setup',g),mouth:tk('setup',g)?'open':'smile',t:g,look:[10,-4]});
 return {svg:s,cam:zoom(t,7,1,1.07,1000,540),fixed:HUD(g)}}],
[T.setup+7.4,(t,g)=>{let s=bgRoom();s+=`<g transform="translate(960,420)">${calendar(0,0,1.7,Math.floor(clamp(t/3.8)*30))}</g>`;
 s+=hero({x:420,y:GR_+40,s:1.3,pose:'shrug',mouth:'sad',t:g,look:[8,0]});
 s+=`<g transform="translate(1500,520)"><circle r="130" fill="#0E1224" ${OL(7)}/>${bills(0,40,.9,3)}<path d="M-100,-100 L100,100" stroke="#FF5A4E" stroke-width="22" stroke-linecap="round"/></g>`+bubble(560,520,'No sponsor. No rich dad.',{w:420,size:34});
 return {svg:s,cam:zoom(t,7,1,1.05,960,540),fixed:HUD(g)}}],
],T.r1);
// rules
const rulesBase=(g,t,showN)=>{let s=bgRoom();s+=hero({x:420,y:GR_+40,s:1.35,pose:'point',talk:1,t:g});
 const k=n=>n<=showN?easeOut((g-[T.r1,T.r2,T.r3][n-1]+0.1)/0.5):0;
 s+=ruleCard(1330,330,1,'Never pay the asking price',iPrice,k(1))+(showN>=2?ruleCard(1330,540,2,"Can't fix it? Don't buy it",iWrench,k(2),'#5AB4FF'):'')+(showN>=3?ruleCard(1330,750,3,'Every win AND loss on screen',iEye,k(3),'#5AE07A'):'');
 return {svg:s,cam:{s:1,fx:960,fy:540},fixed:HUD(g)}};
grp([[T.r1,(t,g)=>rulesBase(g,t,1)],[T.r2,(t,g)=>rulesBase(g,t,2)],[T.r3,(t,g)=>rulesBase(g,t,3)]],T.pick);
// pick teaser
grp([
[T.pick,(t,g)=>{let s=bgCity();const k=prog(t,0,.5);
 s+=`<g transform="translate(560,520)">${R_(-250,-190,500,380,'#16203F',OL(8),30)}${txt(0,40,'A',{size:300,weight:900,fill:'#FF8A3A'})}${txt(0,150,'???',{size:70,weight:900,fill:'#fff'})}</g><g transform="translate(1360,520)">${R_(-250,-190,500,380,'#16203F',OL(8),30)}${txt(0,40,'B',{size:300,weight:900,fill:'#5AB4FF'})}${txt(0,150,'???',{size:70,weight:900,fill:'#fff'})}</g>`;
 s+=`<g transform="translate(960,520)"><circle r="76" fill="#FFD23F" ${OL(8)}/>${txt(0,22,'VS',{size:64,weight:900,fill:K})}</g>`;
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)+stamp(t,0.3,'YOU PICK THE NEXT CAR','#FFD23F',960,200,90,-2)}}],
[T.teaser,(t,g)=>{let s=bgCity();s+=hero({x:960,y:GR_+30,s:1.4,pose:'shrug',mouth:'shock',t:g,look:[0,-6]});
 s+=`<g opacity="${.6+Math.sin(t*6)*.2}">${R_(0,0,1920,1080,'#FF0000','',0)}</g>`.replace('opacity="','opacity="0.0*');
 return {svg:s,cam:zoom(t,3,1,1.12,960,640),fixed:HUD(g)+stamp(t,0.3,'ONE DEAL ALMOST ENDED ME','#FF5A4E',960,260,84,-3)}}],
],T.d1);
