// ===== cast =====
const HERO={skin:'light',hair:'#6A3E22',hs:'short',top:'#D9A43B',ts:'hoodie',bot:'#2E4A78',shoes:'#F4F4F0',id:'hero'};
const DAVE={skin:'old',hair:'#CFCFD6',hs:'grey',top:'#5A8FC8',ts:'polo',bot:'#C9B58A',shorts:1,shoes:'#F4F4F0',mustache:'#CFCFD6',glass:1,belly:20,id:'dave',seed:.4};
const MIA={skin:'tan',hair:'#2A1A12',hs:'long',top:'#E86A8A',ts:'jacket',tee:'#fff',bot:'#3A5A98',shoes:'#E8E8EE',id:'mia',seed:.9};
const TONY={skin:'light',hair:'#3A2414',hs:'short',hat:'cowboy',top:'#B3262E',ts:'shirt',bot:'#2E3A58',shoes:'#6A4A2C',beard:'#3A2414',belly:26,belt:1,head:98,id:'tony',seed:.2};
const RICK={skin:'tan',hair:'#2A1A12',hs:'short',hat:'cap',hatCol:'#2A5AA8',top:'#2E4A78',ts:'jacket',tee:'#2E4A78',bot:'#2E4A78',shoes:'#3A3A42',beard:'#2A1A12',id:'rick',seed:.6};
const HANK={skin:'light',hair:'#8A6A3A',hs:'short',hat:'cap',hatCol:'#7A8A3A',top:'#C9B58A',ts:'overalls',bibs:'#3A5A8C',bot:'#3A5A8C',shoes:'#5A3A22',mustache:'#8A6A3A',belly:14,id:'hank',seed:1.3};
const BETTY={skin:'old',hair:'#D8D8E0',hs:'bun',top:'#9A6AA8',ts:'jacket',tee:'#F4E8F0',bot:'#6A4A6A',shoes:'#4A3A3A',cane:1,glass:1,id:'betty',seed:1.7};
const STER={skin:'light',hair:'#16131b',hs:'slick',hat:'fedora',top:'#2A2E3C',ts:'suit',bot:'#2A2E3C',shoes:'#16131b',mustache:'#16131b',glass:1,id:'ster',seed:2.1};
const GR_=905; // ground line for chars/cars
const mk=(base,o)=>fig({...base,...o});
const hero=o=>mk(HERO,o);
const tk=(tags,g)=>[].concat(tags).some(k=>g>=T[k]&&g<=TE[k]);
function grp(list,endT){list.forEach((x,k)=>S(x[0],k<list.length-1?list[k+1][0]:endT,(t,g)=>x[1](t,g,x[0])))}
const zoom=(t,dur,a=1,b=1.08,fx=960,fy=560)=>({s:lerp(a,b,clamp(t/dur)),fx,fy});
// ===== cash timeline =====
const CASH_EV=[[()=>T.sold1+1.0,-1500],[()=>T.fix+1.2,-45],[()=>T.detail+3.5,-205],[()=>T.mia3+0.6,3100],[()=>T.drive+3.0,-2300],[()=>T.hank+4.5,1800],[()=>T.offer+1.6,-2300],[()=>T.secret+1.5,-200],[()=>T.ster2+2.0,7200]];
function cashAt(g){let v=2000,d=null;for(const [f,dv] of CASH_EV){const a=f();if(g>=a){v+=dv*clamp((g-a)/0.7);if(g<a+2.2)d=[dv,clamp((g-a)/2.2)]}}return [v,d]}
const DAYS=[[0,1],[()=>T.d2,6],[()=>T.d3,12],[()=>T.choice,19]];
function dayAt(g){let d=1;for(const [a,v] of DAYS){const aa=typeof a==='function'?a():a;if(g>=aa)d=v}return d}
const HUD=g=>{const [v,d]=cashAt(g);return hud(v,d,dayAt(g))};
