const START=1200;
function W_(G){return wallet(START)}
seq([
[0,(t)=>({svg:BG('#BFD3E6')+`<rect x="-100" y="1450" width="1300" height="700" fill="#7A7E88"/>`+carHD({x:760,y:1500,s:0.82,model:'w124',col:'#C9CED6'})+fig({x:240,y:1650,s:0.95,look:'mamut',pose:'walk',t,face:{mouth:'smile'}}),cam:{s:1,fx:540,fy:1000},fixed:W_(t)}) ],
[5,(t)=>({svg:BG('#BFD3E6')+`<rect x="-100" y="1450" width="1300" height="700" fill="#7A7E88"/>`+moto({x:760,y:1620,s:1.0,col:'#C62828',type:'cruiser',t})+fig({x:240,y:1650,s:0.95,look:'mikh',pose:'talk',t}),cam:{s:1,fx:540,fy:1000},fixed:W_(t)})],
[9,(t)=>({svg:BG('#BFD3E6')+`<rect x="-100" y="1450" width="1300" height="700" fill="#7A7E88"/>`+moto({x:300,y:1640,s:0.85,col:'#2A6AFF',type:'sport',t})+fig({x:820,y:1660,s:0.95,look:'boss',pose:'cheer',t}),cam:{s:1,fx:540,fy:1000},fixed:W_(t)})]
]);
