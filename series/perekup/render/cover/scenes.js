S(0,1,t=>{
 let s=garage()+overlay('#0A1430',0.25);
 s+=person({x:540,y:960,s:1.15,who:'hero',look:[0,6],mouth:'smirk',brow:-8,id:'cv'});
 s+=bills(250,1260,0.9,8,1)+car({x:620,y:1330,s:0.78,kind:'astra',col:'#7FA0C8',shine:1});
 let f=`<rect x="0" y="0" width="1080" height="560" fill="#0A0A10" opacity=".55"/>`;
 f+=`<g font-family="Inter" font-weight="900" text-anchor="middle" stroke="#000" stroke-width="14" paint-order="stroke" stroke-linejoin="round"><text x="540" y="370" font-size="116" fill="#F4F1E8" transform="rotate(-2 540 370)">ПЕРЕКУП</text><text x="540" y="500" font-size="116" fill="#E8C14E" transform="rotate(1 540 500)">С НУЛЯ</text></g>`;
 f+=`<g transform="translate(540,1560) rotate(-3)"><rect x="-470" y="-95" width="940" height="170" rx="34" fill="#16131b" ${OL(10)}/>${txt(-235,30,'1 000 €',{size:84,weight:900,fill:'#FF6A5A'})}${txt(0,28,'→',{size:84,weight:900,fill:'#fff'})}${txt(235,30,'1 500 €',{size:84,weight:900,fill:'#5AE07A'})}</g>`;
 f+=`<g transform="translate(540,1760) rotate(2)"><rect x="-200" y="-62" width="400" height="104" rx="20" fill="#E8C14E" ${OL(8)}/>${txt(0,18,'СЕРИЯ 1',{size:60,weight:900,fill:'#16131b'})}</g>`;
 f+=`<g transform="translate(900,700) rotate(10)"><rect x="-150" y="-60" width="300" height="110" rx="20" fill="#FF5A4E" ${OL(8)}/>${txt(0,20,'А или Б?',{size:56,weight:900})}</g>`;
 return {svg:s,cam:{s:1,fx:540,fy:960},fixed:f,noSubs:true};
});
