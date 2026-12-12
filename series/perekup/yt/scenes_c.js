// ===== DEAL 2: F-150 =====
const F150={model:'f150',col:'#2A4A78',outline:1,rust:.35,shine:.4};
function rainCloud(x,y,s,t,bolt){let g=`<g transform="translate(${x},${y}) scale(${s})"><g fill="#4A4E5E" ${OL(7)}><ellipse cx="0" cy="0" rx="190" ry="70"/><ellipse cx="-110" cy="-34" rx="100" ry="70"/><ellipse cx="80" cy="-60" rx="120" ry="80"/></g><g fill="#4A4E5E"><ellipse cx="0" cy="4" rx="186" ry="64"/><ellipse cx="-108" cy="-32" rx="96" ry="66"/><ellipse cx="80" cy="-58" rx="116" ry="76"/></g>`;
 for(let i=0;i<14;i++){const k=((t*1.6+i/14)%1);g+=`<path d="M${-160+i*24},${60+k*520} l-8,34" stroke="#7FB4FF" stroke-width="6" stroke-linecap="round" opacity="${1-k*0.6}"/>`}
 if(bolt&&Math.sin(t*9)>0.2)g+=`<path d="M20,60 L-30,200 L10,200 L-40,360 L60,170 L14,170 L60,60Z" fill="#FFD23F" ${OL(5)}/>`;return g+`</g>`}
function towTruck(x,y,s,load){return `<g transform="translate(${x},${y}) scale(${s})">${load||''}<g>${R_(-520,-130,640,40,'#3A3E48',OL(7),8)}${R_(110,-300,250,220,'#E8C14E',OL(8),18)}${R_(150,-280,150,100,'#9CC8F0',OL(6),10)}${R_(360,-210,90,130,'#E8C14E',OL(7),14)}${R_(-540,-210,26,90,'#C62828',OL(5))}<circle cx="230" cy="-40" r="64" fill="#1C1C21" ${OL(7)}/><circle cx="230" cy="-40" r="30" fill="#8E929A" ${OL(5)}/><circle cx="-340" cy="-40" r="64" fill="#1C1C21" ${OL(7)}/><circle cx="-340" cy="-40" r="30" fill="#8E929A" ${OL(5)}/><circle cx="-190" cy="-40" r="64" fill="#1C1C21" ${OL(7)}/><circle cx="-190" cy="-40" r="30" fill="#8E929A" ${OL(5)}/>${txt(-150,-100,'TOW',{size:28,weight:900,fill:'#fff'})}</g></g>`}

function moneyBar(x,y,have,need,k){const w=620;return `<g transform="translate(${x},${y})">${R_(-w/2-20,-60,w+40,240,'#0E1224',OL(6),24)}${txt(0,-14,'REPAIR QUOTE vs MY CASH',{size:28,weight:800,fill:'#9FB4D8'})}${R_(-w/2,10,w*(need/1500)*k,40,'#FF5A4E',OL(4),10)}${txt(-w/2+8,42,'$1,400',{size:30,weight:900,anchor:'start'})}${R_(-w/2,70,w*(have/1500)*k,40,'#5AE07A',OL(4),10)}${txt(-w/2+8,102,'$1,050',{size:30,weight:900,anchor:'start',fill:K})}${txt(0,160,'SHORT BY $350',{size:36,weight:900,fill:'#FFD23F'})}</g>`}
function thought(x,y,text,col,fg,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="190" ry="64" fill="${col}" ${OL(6)}/><circle cx="-150" cy="86" r="14" fill="${col}" ${OL(4)}/><circle cx="-176" cy="120" r="8" fill="${col}" ${OL(3)}/>${txt(0,12,text,{size:38,weight:900,fill:fg})}</g>`}
function engineBay(t,tick){const sh=tick?Math.sin(t*38)*4:0;return `<g transform="translate(960,560) translate(${sh},0)">${R_(-640,-320,1280,640,'#2A2E36',OL(10),30)}${R_(-440,-160,520,300,'#6A7080',OL(8),18)}${[0,1,2,3,4].map(i=>`<circle cx="${-380+i*100}" cy="-60" r="34" fill="#3A3E48" ${OL(6)}/>`).join('')}${R_(120,-230,260,120,'#C62828',OL(7),14)}${txt(250,-150,'5.4L V8',{size:38,weight:900})}<g transform="translate(300,60)"><rect x="-14" y="-120" width="28" height="240" rx="8" fill="#E8C14E" ${OL(5)}/>${R_(-32,-150,64,40,'#E8C14E',OL(5),10)}</g></g>`}
function tireSpin(){return ''}
function mouseFig(x,y,s,t,look=1){return `<g transform="translate(${x},${y}) scale(${s*look},${s})"><ellipse cx="0" cy="0" rx="70" ry="46" fill="#9A9AA6" ${OL(6)}/><circle cx="46" cy="-20" r="44" fill="#9A9AA6" ${OL(6)}/><circle cx="30" cy="-56" r="22" fill="#F2A8B8" ${OL(5)}/><circle cx="62" cy="-54" r="22" fill="#F2A8B8" ${OL(5)}/><circle cx="58" cy="-24" r="9" fill="#fff" ${OL(3)}/><circle cx="61" cy="-24" r="4" fill="${K}"/><circle cx="88" cy="-12" r="8" fill="#F2A8B8" ${OL(3)}/><path d="M-70,10 Q-130,${20+Math.sin(t*5)*14} -150,-30" fill="none" stroke="#F2A8B8" stroke-width="8" stroke-linecap="round"/></g>`}
const LOTBG=()=>bgLot({});
grp([
[T.d2,(t,g)=>{let s=bgLot({});s+=carHD({x:1330,y:GR_+10,s:.82,...F150});s+=hero({x:480,y:GR_+30,s:1.25,pose:'hip',mouth:'grin',talk:tk('d2',g),t:g,look:[10,-4]});
 return {svg:s,cam:zoom(t,7,1,1.05,960,560),fixed:HUD(g)+chapter(t,0.2,'2','2007 FORD F-150 · $2,400',4.2)}}],
[T.f150,(t,g)=>{let s=bgLot({});s+=carHD({x:1330,y:GR_+10,s:.86,...F150,shine:1});s+=hero({x:480,y:GR_+30,s:1.25,pose:'up',mouth:'grin',talk:tk('f150',g),t:g,look:[12,-6]});
 return {svg:s,cam:zoom(t,3.5,1,1.06,960,560),fixed:HUD(g)+tag(900,230,'ASKING $2,400','#FFD23F',-3,1,K,520,54)}}],
[T.tony,(t,g)=>({svg:stage(g,t,{bg:bgLot({}),car:F150,carS:.8,carX:1500,other:TONY,ot:tk('tony',g),hp:'idle',hm:'smile',op:'shrug',ox:820}),cam:zoom(t,8,1,1.06,960,600),fixed:HUD(g)+lower(t,0.2,'BIG TONY','Seller · "a little tick"')})],
[T.hood,(t,g)=>({svg:R_(-100,-100,2200,1300,'#1B2547')+engineBay(t,0)+`<g transform="translate(1500,360) rotate(8)">${R_(-190,-50,380,100,'#FFD23F',OL(7),16)}${txt(0,18,'FRESH OIL?!',{size:50,weight:900,fill:K})}</g>`,cam:zoom(t,5,1,1.05),fixed:HUD(g)})],
[T.tick,(t,g)=>{const k=Math.sin(t*10)>0;return {svg:R_(-100,-100,2200,1300,'#1B2547')+engineBay(t,1)+`<g opacity="${k?1:.35}">${txt(560,300,'tick',{size:90,weight:900,fill:'#FFD23F',stroke:'#000',sw:10})}</g><g opacity="${k?.35:1}">${txt(1360,320,'tick',{size:90,weight:900,fill:'#FFD23F',stroke:'#000',sw:10})}</g>`+stamp(t,2.6,'5.4L TRITON','#FF5A4E',960,170,90,-2),cam:zoom(t,8,1,1.06),fixed:HUD(g)}}],
[T.broke,(t,g)=>{let s=bgLot({});s+=carHD({x:1330,y:GR_+10,s:.82,...F150});s+=hero({x:480,y:GR_+30,s:1.25,pose:'point',talk:tk('broke',g),t:g,mouth:undefined,look:[10,0]});
 s+=`<g transform="translate(1000,360)">${R_(-250,-70,500,140,'#0E1224',OL(7),24)}${R_(-250,-70,24,140,'#E04A3A','',10)}${txt(-210,-4,'RULE 2 BROKEN',{size:44,weight:900,anchor:'start',fill:'#FF5A4E'})}${txt(-210,44,"can't fix it → don't buy it",{size:30,weight:700,anchor:'start',fill:'#9FB4D8'})}</g>`;
 return {svg:s,cam:zoom(t,7,1,1.05),fixed:HUD(g)}}],
[T.gut,(t,g)=>{let s=bgLot({});s+=carHD({x:1330,y:GR_+10,s:.82,...F150,shine:1});s+=hero({x:560,y:GR_+30,s:1.3,pose:'hold',mouth:'tense',t:g,look:[0,-6]});
 s+=thought(440,300,'BRAIN: EASY MONEY','#5AE07A',K)+thought(900,240,'GUT: RUN!','#FF5A4E','#fff');
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)}}],
[T.brain,(t,g)=>{let s=bgLot({});s+=carHD({x:1330,y:GR_+10,s:.82,...F150,shine:1});s+=hero({x:560,y:GR_+30,s:1.3,pose:'up',mouth:'grin',t:g,look:[0,-6]});
 s+=thought(440,300,'BRAIN: EASY MONEY','#5AE07A',K,1.2)+`<g transform="translate(940,250)" opacity=".35">${thought(0,0,'GUT: RUN!','#FF5A4E','#fff')}</g>`;
 return {svg:s,cam:zoom(t,3,1,1.05),fixed:HUD(g)}}],
[T.drive,(t,g)=>({svg:bgRoadScene(t,{sp:520})+carHD({x:960,y:GR_+40,s:.9,...F150,spin:t*16}),cam:zoom(t,4,1,1.05),fixed:HUD(g)+tag(960,200,'BOUGHT: $2,300','#FF5A4E',-3,1,'#fff',640,54)})],
[T.boom,(t,g)=>({svg:hookScene(t),cam:zoom(t,3,1,1.07,1100,600),fixed:HUD(g)+stamp(t,0.45,'BOOM','#FFD23F',960,330,170,-6),flash:t<0.6&&t>0.35?['#fff',0.5]:null})],
[T.rick,(t,g)=>{let s=bgShop();
 s+=`<g transform="translate(1180,0)">${R_(-60,420,40,500,'#E8C14E',OL(7))}${R_(560,420,40,500,'#E8C14E',OL(7))}${carHD({x:260,y:GR_-210,s:.78,...F150,smoke:0})}</g>`;
 s+=mk(RICK,{x:560,y:GR_+30,s:1.25,flip:0,pose:'point',talk:tk('rick',g),t:g,look:[12,-4]})+hero({x:240,y:GR_+30,s:1.25,pose:'hip',mouth:'sad',t:g,look:[14,0]});
 return {svg:s,cam:zoom(t,6,1,1.05),fixed:HUD(g)+lower(t,0.2,'RICK','Mechanic · seen it before')}}],
[T.quote,(t,g)=>{let s=bgShop();s+=mk(RICK,{x:520,y:GR_+30,s:1.25,pose:'shrug',mouth:'tense',t:g,talk:tk('quote',g),look:[10,0]})+hero({x:300,y:GR_+30,s:1.25,pose:'hip',mouth:'sad',t:g,look:[14,0]});
 s+=moneyBar(1360,520,1050,1400,prog(t,.4,1.8));
 return {svg:s,cam:zoom(t,6,1,1.04),fixed:HUD(g)+tag(1360,250,'FIX: $1,400','#FF5A4E',-3,1,'#fff',460,54)}}],
[T.sell,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+phone(700,540,1.45,listing('2007 F-150 · FOR PARTS','$1,800',['Engine needs work','Bed & frame solid','Cash, you tow'],'#E04A3A'),-3);
 s+=hero({x:1400,y:GR_+40,s:1.4,pose:'shrug',mouth:'tense',t:g,talk:tk('sell',g),look:[-8,0],flip:1});
 return {svg:s,cam:zoom(t,3.5,1,1.04),fixed:HUD(g)}}],
[T.hank,(t,g)=>{let s=bgFarm({});s+=carHD({x:1430,y:GR_+10,s:.78,...F150,rust:.6});
 s+=hero({x:360,y:GR_+30,s:1.25,pose:'give',t:g,look:[12,0],mouth:'tense'})+mk(HANK,{x:740,y:GR_+30,s:1.25,flip:1,pose:'hip',talk:tk('hank',g),t:g,look:[-12,0]});
 return {svg:s,cam:zoom(t,5,1,1.05),fixed:HUD(g)+lower(t,0.2,'HANK','Farmer · parts buyer')+(t>2?tag(960,230,'$1,800 AS-IS','#FFD23F',-3,1,K,560,54):'')}}],
[T.end2,(t,g)=>{const k=clamp(t/5.5);const cx=lerp(1050,2700,easeOut(clamp((t-1.2)/4)));let s=bgSuburb({})+rainCloud(560,170,1.4,t,1)+`<rect x="-100" y="-100" width="2200" height="1300" fill="#0A1030" opacity=".25"/>`;
 s+=towTruck(cx,GR_+40,.8,carHD({x:-150,y:-126,s:.66,...F150}));
 s+=hero({x:560,y:GR_+30,s:1.35,pose:'cross',mouth:'sad',t:g,look:[8,6]});
 return {svg:s,cam:zoom(t,7,1,1.04,960,560),fixed:HUD(g)+stamp(t,0.4,'−$500','#FF5A4E',960,260,200,-3)+stamp(t,1.6,'FIRST LOSS','#FFD23F',960,350,60,-2)}}],
[T.lesson,(t,g)=>{let s=R_(-100,-100,2200,1300,'#1B2547')+`<g transform="translate(1180,470) scale(.8)">${R_(-640,-170,1280,340,'#0E1224',OL(10),40)}${txt(0,-40,'"A LITTLE TICK"',{size:110,weight:900,fill:'#FFD23F'})}${txt(0,90,'= THE WHOLE STORY',{size:96,weight:900})}</g>`+hero({x:360,y:GR_+40,s:1.2,pose:'point',talk:tk('lesson',g),t:g,mouth:undefined,look:[12,0]});
 return {svg:s,cam:zoom(t,3.5,1,1.04),fixed:HUD(g)}}],
[T.quit,(t,g)=>{let s=bgSuburb({dusk:1})+`<rect x="-100" y="-100" width="2200" height="1300" fill="#0A1030" opacity=".35"/>`+rainCloud(960,150,1.8,t,0);
 s+=`<g transform="translate(960,${GR_+40})"><rect x="-300" y="-10" width="600" height="34" rx="10" fill="#8E929A" ${OL(7)}/></g>`+hero({x:960,y:GR_-40,s:1.2,pose:'think',mouth:'sad',t:g,look:[0,8],bob:0});
 s+=`<g transform="translate(1500,440)" opacity="${.6+Math.sin(t*4)*.3}">${R_(-170,-70,340,140,'#E04A3A',OL(7),30)}${txt(0,18,'QUIT?',{size:80,weight:900})}</g>`;
 return {svg:s,cam:zoom(t,4,1,1.06,960,620),fixed:HUD(g)}}],
],T.d3);
