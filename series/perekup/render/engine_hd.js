// ---------- Детальные машины (вид сбоку), серия 8+ ----------
// carHD({x,y,s,model,col,flip,spin,low,rust,dirt,shine,smoke,steam,puddle,fog,lights})
// y — линия земли под колёсами; машина смотрит вправо.
let _hd=0;
const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return '#'+[m(r),m(g),m(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
const HD={
 tesla:{wb:[-330,340],r:88,clr:42,calip:'#C62828',rim:'tele',rimCol:'#3A3E46',
  body:'M580,-78 C592,-108 590,-150 572,-168 C490,-188 380,-206 270,-222 C200,-292 130,-338 40,-350 C-100,-356 -250,-338 -380,-292 C-460,-262 -520,-236 -560,-210 C-584,-176 -588,-126 -580,-84 L-556,-58 L556,-58 Z',
  dlo:'M252,-230 C184,-290 122,-332 40,-342 C-100,-346 -250,-330 -372,-288 C-220,-262 40,-246 252,-230 Z',
  glass:['M234,-234 C176,-286 118,-322 44,-332 L-50,-334 L-50,-250 Z','M-70,-250 L-70,-334 C-170,-332 -270,-316 -350,-290 Z'],
  doors:'M258,-226 L262,-60 M-60,-250 L-60,-58 M-360,-276 L-364,-140 C-360,-100 -334,-72 -300,-62',handles:[[150,-212],[-180,-218]],
  mirror:'M242,-238 L290,-246 C304,-240 304,-222 288,-218 L248,-220 Z',head:'M572,-168 C540,-178 500,-186 462,-188 L472,-160 C510,-158 548,-156 578,-150 Z',
  tail:'M-560,-210 L-510,-222 L-506,-190 L-566,-180 Z',belt:-236,exhaust:[-520,-62],badgePos:[-480,-160],badge:'TESLA'},
 a4:{wb:[-320,330],r:84,clr:44,calip:'#4A4E56',rim:'five',rimCol:'#D8DCE2',
  body:'M560,-80 C570,-112 566,-160 548,-180 C470,-196 360,-210 250,-222 C190,-290 130,-336 50,-348 L-200,-350 C-270,-336 -320,-296 -360,-240 C-440,-234 -500,-224 -540,-206 C-562,-180 -568,-130 -560,-84 L-536,-58 L536,-58 Z',
  decal:'<g transform="translate(-440,-120)" fill="none" stroke="#E8ECF2" stroke-width="6"><circle cx="-36" r="16"/><circle cx="-12" r="16"/><circle cx="12" r="16"/><circle cx="36" r="16"/></g>',
  dlo:'M234,-226 C178,-286 124,-326 50,-338 L-196,-340 C-260,-326 -306,-290 -344,-244 Z',
  glass:['M216,-230 C166,-282 118,-316 54,-328 L-40,-329 L-40,-236 Z','M-60,-236 L-60,-329 L-190,-330 C-246,-318 -290,-286 -326,-246 Z'],
  doors:'M238,-222 L242,-60 M-50,-236 L-52,-58 M-340,-240 L-342,-130 C-338,-96 -316,-72 -290,-62',handles:[[130,-208],[-170,-212]],
  mirror:'M226,-236 L272,-244 C286,-238 286,-220 270,-216 L232,-218 Z',head:'M548,-180 C520,-190 486,-196 450,-198 L460,-164 C496,-162 528,-160 554,-158 Z',
  tail:'M-540,-206 L-498,-216 L-496,-176 L-552,-170 Z',intake:'M568,-150 L538,-150 L536,-92 L568,-92 Z',belt:-228,exhaust:[-546,-60],twin:true,badgePos:[-480,-170],badge:'A4'},
 prius:{wb:[-320,330],r:80,clr:44,calip:'#4A4E56',rim:'five',rimCol:'#B8BEC8',
  body:'M560,-80 C570,-110 566,-150 548,-168 C470,-190 380,-210 280,-228 C200,-300 120,-350 20,-362 C-120,-366 -260,-340 -380,-290 C-460,-262 -520,-240 -548,-216 C-566,-180 -570,-130 -560,-84 L-536,-58 L536,-58 Z',
  dlo:'M262,-236 C190,-300 120,-342 24,-352 C-110,-356 -250,-332 -370,-286 L-360,-262 C-200,-258 40,-248 262,-236Z',
  glass:['M244,-240 C180,-296 116,-334 30,-343 L-60,-344 L-60,-256 Z','M-80,-256 L-80,-344 C-180,-338 -270,-318 -350,-284 L-344,-264 Z'],
  doors:'M268,-232 L272,-60 M-70,-256 L-70,-58 M-380,-266 L-382,-140 C-376,-100 -350,-72 -320,-62',handles:[[150,-220],[-190,-226]],
  mirror:'M250,-244 L298,-252 C312,-246 312,-228 296,-224 L256,-226 Z',head:'M548,-168 C520,-180 480,-192 440,-198 L452,-166 C490,-162 524,-158 556,-150 Z',
  tail:'M-548,-216 L-512,-236 L-506,-190 L-556,-176 Z',intake:'M562,-118 L536,-116 L536,-92 L562,-92 Z',belt:-240,exhaust:[-548,-60],badgePos:[-480,-160],badge:'HYBRID'},
 mini:{wb:[-300,300],r:76,clr:42,calip:'#4A4E56',rim:'five',rimCol:'#E8ECF2',
  body:'M470,-70 C480,-110 478,-160 462,-182 C420,-196 340,-206 250,-214 C230,-280 205,-334 180,-350 L-330,-354 C-360,-334 -380,-284 -390,-230 C-440,-222 -470,-200 -478,-170 C-484,-130 -482,-96 -474,-70 L-446,-55 L446,-55 Z',
  decal:'<path d="M184,-346 L-330,-350 C-334,-358 -330,-366 -322,-368 L176,-366 C186,-362 188,-354 184,-346Z" fill="#F4F4F0" stroke="#16131b" stroke-width="5"/>',
  dlo:'M238,-218 C220,-276 198,-322 176,-336 L-322,-340 C-348,-318 -364,-276 -374,-228 Z',
  glass:['M222,-222 C206,-272 188,-312 170,-326 L20,-328 L20,-226 Z','M0,-226 L0,-328 L-180,-330 L-180,-228 Z','M-200,-228 L-200,-330 L-316,-330 C-340,-310 -352,-274 -360,-232 Z'],
  doors:'M230,-212 L236,-60 M-190,-226 L-192,-60',handles:[[120,-196]],mirror:'M226,-226 L270,-234 C284,-228 284,-210 268,-206 L232,-208 Z',
  head:'M462,-182 C440,-190 410,-196 384,-198 C380,-180 386,-160 400,-154 C430,-154 452,-160 466,-166 Z',tail:'M-478,-196 L-446,-210 L-444,-160 L-480,-150 Z',
  intake:'M480,-128 L460,-128 L460,-98 L480,-98 Z',belt:-222,exhaust:[-470,-58],badgePos:[-430,-150],badge:'MINI'},
 sl:{wb:[-330,360],r:86,clr:44,calip:'#4A4E56',rim:'five',rimCol:'#C9CED6',strip:-120,
  body:'M600,-74 C610,-104 606,-146 590,-160 C500,-178 380,-192 230,-200 C190,-250 150,-286 90,-298 L-120,-300 C-170,-290 -210,-260 -240,-216 C-340,-214 -460,-208 -540,-192 C-574,-178 -586,-140 -582,-96 L-560,-60 L570,-58 Z',
  dlo:'M214,-204 C176,-246 140,-278 88,-288 L-114,-290 C-160,-280 -196,-254 -226,-216 Z',
  glass:['M198,-208 C164,-244 132,-270 88,-278 L-20,-279 L-20,-212 Z','M-40,-212 L-40,-280 L-110,-280 C-150,-270 -182,-248 -208,-218 Z'],
  doors:'M220,-198 L232,-62 M-200,-214 L-206,-70',handles:[[120,-180]],mirror:'M210,-210 L256,-218 C270,-212 270,-194 254,-190 L216,-192 Z',
  head:'M590,-160 C560,-168 520,-172 486,-174 L490,-140 C530,-138 570,-138 596,-136 Z',tail:'M-560,-190 L-520,-196 L-520,-150 L-570,-144 Z',
  intake:'M606,-132 L582,-132 L582,-96 L606,-96 Z',belt:-206,exhaust:[-570,-60],twin:true,badgePos:[-480,-160],badge:'SL500'},
 boxster:{wb:[-290,300],r:88,clr:44,calip:'#C62828',rim:'five',rimCol:'#D8DCE2',
  body:'M540,-80 C552,-110 550,-150 532,-168 C450,-190 340,-206 220,-220 L150,-232 C100,-300 50,-318 -30,-320 C-120,-318 -180,-296 -230,-250 L-300,-240 C-420,-232 -500,-214 -540,-190 C-560,-160 -566,-120 -560,-82 L-534,-58 L520,-58 Z',
  decal:'<path d="M150,-232 C100,-300 50,-318 -30,-320 C-120,-318 -180,-296 -230,-250 L-212,-246 C-166,-288 -110,-308 -28,-310 C48,-308 95,-290 140,-230Z" fill="#26262C"/><path d="M-262,-176 L-176,-186 L-186,-118 L-262,-112Z" fill="#1E1E22" stroke="#16131b" stroke-width="4"/><path d="M-250,-170 L-188,-178 M-252,-150 L-190,-156 M-254,-130 L-192,-134" stroke="#3A3A42" stroke-width="4"/>',
  dlo:'M140,-230 C95,-290 48,-308 -28,-310 C-110,-308 -166,-288 -212,-246 Z',
  glass:['M124,-234 C86,-284 46,-300 -10,-302 L-10,-240 Z','M-30,-240 L-30,-302 C-100,-298 -150,-282 -192,-250 Z'],
  doors:'M160,-226 L176,-60 M-200,-236 L-206,-70',handles:[[70,-204]],mirror:'M150,-238 L196,-246 C210,-240 210,-222 194,-218 L156,-220 Z',
  head:'M532,-168 C510,-178 482,-186 452,-190 L462,-158 C494,-156 522,-154 538,-152 Z',tail:'M-540,-190 L-496,-204 L-492,-168 L-548,-158 Z',intake:'M556,-120 L530,-118 L530,-92 L556,-92 Z',
  belt:-226,exhaust:[-545,-62],badgePos:[-470,-150],badge:'S'},
 p911:{wb:[-300,310],r:90,clr:46,calip:'#C62828',rim:'five',rimCol:'#D8DCE2',
  body:'M560,-80 C572,-110 570,-150 552,-170 C470,-196 360,-214 250,-232 C180,-300 110,-340 20,-352 C-90,-356 -200,-330 -300,-280 C-400,-240 -480,-210 -540,-180 C-566,-160 -572,-120 -566,-82 L-540,-58 L540,-58 Z',
  dlo:'M232,-240 C170,-296 110,-332 24,-342 C-80,-346 -180,-322 -280,-276 C-150,-262 50,-250 232,-240 Z',
  glass:['M214,-244 C160,-292 108,-324 30,-334 L-40,-334 L-40,-254 Z','M-60,-254 L-60,-333 C-140,-326 -210,-304 -270,-278 Z'],
  doors:'M236,-238 L246,-60 M-100,-256 L-110,-60',handles:[[110,-226]],mirror:'M220,-248 L268,-256 C282,-250 282,-232 266,-228 L226,-230 Z',
  head:'M552,-170 C530,-180 500,-188 470,-192 L480,-160 C510,-158 540,-156 556,-154 Z',tail:'M-540,-180 L-500,-196 L-496,-160 L-548,-150 Z',intake:'M566,-120 L540,-118 L540,-92 L566,-92 Z',
  belt:-236,exhaust:[-550,-62],twin:true,badgePos:[-470,-150],badge:'911'},
 w124:{wb:[-330,335],r:84,clr:42,calip:'#4A4E56',rim:'five',rimCol:'#C9CED6',clad:[-118],
  body:'M560,-70 L566,-122 L561,-190 L542,-206 L330,-216 L205,-230 C155,-292 115,-332 84,-346 L-212,-350 C-262,-332 -302,-292 -340,-234 L-540,-224 L-561,-206 L-566,-132 L-556,-70 L-520,-55 L520,-55 Z',
  dlo:'M194,-234 C148,-292 110,-328 80,-340 L-207,-342 C-252,-324 -290,-286 -330,-238 Z',
  glass:['M178,-238 C138,-290 104,-322 76,-332 L-40,-333 L-40,-240 Z','M-60,-240 L-60,-333 L-200,-334 C-240,-318 -278,-284 -314,-242 Z'],
  doors:'M202,-232 L206,-60 M-50,-238 L-52,-58 M-322,-234 L-324,-120 C-322,-90 -302,-70 -282,-60',
  handles:[[122,-206],[-160,-206]],mirror:'M184,-240 L232,-246 C248,-240 248,-222 230,-218 L190,-220 Z',
  head:'M563,-190 L512,-192 L514,-150 L565,-150 Z',tail:'M-563,-202 L-516,-204 L-516,-150 L-565,-148 Z',intake:'M566,-146 L544,-146 L544,-128 L566,-128 Z',
  blinker:[536,-140],belt:-218,exhaust:[-538,-58],badgePos:[-470,-176],badge:'E300',drip:-226},
 cayenne:{wb:[-345,370],r:100,clr:55,rails:[-330,40,-436],calip:'#D8322C',rim:'twin',rimCol:'#C9CED6',
  body:'M598,-95 C612,-130 612,-172 598,-198 L585,-226 C520,-250 380,-262 250,-276 C200,-330 140,-395 80,-415 C0,-428 -230,-425 -370,-408 C-460,-394 -535,-352 -572,-300 L-590,-252 C-601,-200 -606,-150 -600,-102 L-585,-62 L585,-60 Z',
  dlo:'M232,-290 C175,-342 122,-392 84,-404 C0,-414 -230,-412 -366,-396 C-440,-384 -500,-350 -532,-312 L-528,-300 C-300,-300 0,-296 232,-290 Z',
  glass:['M212,-293 C168,-336 122,-380 88,-394 L-8,-398 L-8,-295 Z','M-32,-296 L-32,-399 L-282,-402 L-300,-298 Z','M-326,-298 L-306,-398 L-366,-392 C-432,-380 -488,-350 -516,-314 L-512,-302 Z'],
  doors:'M232,-286 L242,-210 C248,-150 250,-100 252,-68 M-20,-292 L-20,-66 M-302,-296 L-300,-210 C-296,-175 -272,-140 -228,-112',
  handles:[[110,-262],[-170,-262]],mirror:'M214,-300 L270,-306 C288,-300 288,-279 268,-274 L222,-278 Z',
  head:'M585,-226 C560,-250 520,-264 468,-262 C468,-238 480,-214 498,-200 C540,-196 575,-196 598,-198 Z',fender:'M250,-272 C330,-285 420,-282 500,-262',
  tail:'M-590,-252 L-556,-258 L-552,-214 L-596,-208 Z',
  intake:'M604,-150 L560,-148 L556,-104 L600,-100 Z',fogl:[578,-122],marker:[560,-182],
  belt:-288,clad:[-80,-55],exhaust:[-590,-70],badge:'PORSCHE'},
 gclass:{wb:[-350,362],r:98,clr:60,calip:'#5A5E68',rim:'five',rimCol:'#B8BEC8',boxy:true,
  body:'M572,-75 L578,-250 L560,-264 L300,-272 L286,-288 L216,-455 L204,-470 L-560,-473 L-576,-460 L-582,-80 L-562,-64 L560,-64 Z',
  dlo:'M212,-294 L218,-452 L-556,-456 L-556,-294 Z',
  glass:['M198,-300 L204,-442 L-40,-444 L-40,-300 Z','M-64,-300 L-64,-444 L-300,-445 L-300,-300 Z','M-324,-300 L-324,-446 L-544,-447 L-544,-300 Z'],
  doors:'M216,-290 L220,-66 M-52,-296 L-52,-66 M-312,-296 L-312,-170',
  handles:[[150,-268],[-112,-268]],mirror:'M196,-304 L250,-308 L252,-262 L198,-266 Z',
  head:'M560,-262 L582,-258 L586,-200 L572,-196 Z',tail:'M-584,-250 L-570,-250 L-570,-150 L-584,-150 Z',
  bumperF:'M572,-150 L612,-150 L612,-80 L572,-76 Z',bumperR:'M-582,-150 L-612,-150 L-612,-84 L-582,-82 Z',
  spare:[-626,-300],strip:-205,flare:true,blinker:[505,-278],belt:-292,drip:-466,exhaust:[-560,-66],badge:'G'},
 rs6:{wb:[-345,367],r:92,clr:58,calip:'#2E2E33',rim:'twin',rimCol:'#8E949C',rails:[-470,20,-386],
  body:'M610,-70 C622,-100 622,-150 608,-178 L590,-205 C500,-226 380,-240 250,-254 C180,-305 120,-350 60,-366 C-40,-376 -350,-376 -520,-366 C-560,-360 -590,-330 -600,-280 L-608,-200 C-616,-160 -616,-110 -606,-72 L-585,-58 L590,-58 Z',
  dlo:'M232,-266 C170,-312 118,-350 64,-358 C-40,-366 -350,-366 -515,-357 C-548,-348 -572,-320 -580,-282 L-575,-268 C-300,-268 0,-267 232,-266 Z',
  glass:['M215,-270 C165,-308 118,-342 68,-350 L-20,-354 L-20,-271 Z','M-44,-271 L-44,-355 L-290,-357 L-300,-271 Z','M-322,-271 L-312,-357 L-510,-352 C-540,-344 -560,-320 -566,-286 L-562,-272 Z'],
  doors:'M238,-262 L246,-190 C250,-140 254,-100 256,-62 M-32,-268 L-32,-60 M-310,-270 L-310,-200 C-306,-170 -282,-140 -240,-118',
  handles:[[110,-240],[-175,-240]],mirror:'M218,-274 L270,-280 C286,-274 286,-256 268,-252 L224,-254 Z',
  head:'M590,-205 C555,-212 520,-218 488,-218 L494,-186 C540,-182 585,-180 608,-178 Z',tail:'M-600,-280 L-566,-286 L-564,-236 L-606,-232 Z',
  intake:'M616,-140 L570,-138 L566,-96 L612,-94 Z',belt:-262,exhaust:[-600,-64],twin:true,badge:'RS6',badgePos:[540,-150],fender:'M260,-250 C340,-262 430,-258 500,-232'},
 lc100:{wb:[-350,362],r:100,clr:62,calip:'#5A5E68',rim:'five',rimCol:'#C9CED6',rails:[-520,120,-468],
  body:'M590,-80 L598,-210 L585,-245 C500,-258 380,-266 270,-272 C230,-330 190,-400 160,-440 C100,-452 -350,-455 -560,-450 L-590,-420 L-600,-260 L-604,-100 L-585,-66 L585,-66 Z',
  dlo:'M252,-282 C220,-330 185,-395 160,-428 L-555,-435 L-570,-410 L-575,-290 C-300,-288 0,-285 252,-282 Z',
  glass:['M235,-286 C205,-330 178,-385 158,-418 L-10,-422 L-10,-288 Z','M-34,-289 L-34,-423 L-300,-426 L-300,-290 Z','M-324,-290 L-324,-427 L-550,-431 L-562,-408 L-565,-292 Z'],
  doors:'M256,-278 L262,-200 C266,-150 268,-110 270,-72 M-22,-286 L-22,-70 M-312,-290 L-312,-210 C-308,-178 -284,-148 -244,-124',
  handles:[[120,-262],[-165,-262]],mirror:'M236,-294 L292,-300 C308,-294 308,-272 290,-266 L242,-270 Z',
  head:'M585,-245 C560,-250 530,-254 500,-254 L504,-212 L598,-210 Z',tail:'M-600,-300 L-578,-300 L-578,-200 L-602,-200 Z',
  clad:[-108,-66],belt:-284,exhaust:[-590,-70],marker:[570,-190],badge:'LC'},
 sprinter:{wb:[-300,395],r:88,clr:60,calip:'#5A5E68',rim:'five',rimCol:'#B8BEC8',
  body:'M600,-80 L606,-200 C600,-240 560,-270 500,-285 L420,-300 C385,-360 345,-425 300,-470 C285,-520 260,-555 230,-575 L-590,-582 L-606,-560 L-610,-100 L-590,-66 L590,-66 Z',
  dlo:'M410,-306 C375,-360 340,-418 306,-462 L196,-464 L196,-306 Z M-50,-430 L-270,-430 L-270,-310 L-50,-310 Z M-340,-440 L-520,-440 L-520,-330 L-340,-330 Z',
  glass:['M396,-312 C364,-362 332,-414 302,-452 L208,-454 L208,-314 Z','M-62,-420 L-258,-420 L-258,-320 L-62,-320 Z','M-352,-430 L-508,-430 L-508,-340 L-352,-340 Z'],
  doors:'M412,-300 L420,-80 M190,-470 L190,-80 M120,-560 L120,-80 M-160,-560 L-160,-80 M120,-470 L-160,-470',
  handles:[[255,-280],[-120,-260]],mirror:'M396,-330 L466,-340 L468,-250 L398,-262 Z',
  head:'M590,-240 C570,-262 540,-275 505,-282 L510,-235 L602,-228 Z',tail:'M-604,-420 L-588,-420 L-588,-180 L-604,-180 Z',
  clad:[-112,-66],belt:-300,exhaust:[-560,-70],marker:[560,-170],
  decal:'<path d="M-600,-170 C-300,-250 -100,-130 120,-210 C260,-260 360,-210 420,-180" fill="none" stroke="#4FA3FF" stroke-width="22"/><path d="M-600,-140 C-300,-220 -100,-100 120,-180" fill="none" stroke="#FF8A3A" stroke-width="12"/><rect x="-420" y="-640" width="220" height="60" rx="12" fill="#E9ECF1" stroke="#16131b" stroke-width="5"/><rect x="-40" y="-612" width="160" height="30" rx="8" fill="#9CC3E0" stroke="#16131b" stroke-width="4"/>'},
 bentley:{wb:[-330,356],r:96,clr:52,calip:'#2E2E33',rim:'twin',rimCol:'#D8DCE2',
  body:'M600,-70 C615,-105 612,-160 596,-190 L575,-212 C480,-232 360,-246 240,-258 C170,-305 100,-342 30,-352 C-80,-360 -220,-352 -320,-322 C-420,-292 -500,-262 -560,-238 C-590,-225 -605,-190 -608,-150 L-606,-80 L-585,-58 L590,-58 Z',
  dlo:'M222,-266 C160,-308 95,-338 34,-344 C-80,-350 -210,-342 -300,-314 L-330,-300 C-200,-282 0,-272 222,-266 Z',
  glass:['M205,-270 C152,-306 95,-332 38,-338 L-60,-340 L-60,-276 Z','M-82,-276 L-82,-340 C-170,-336 -240,-324 -300,-306 L-310,-298 Z'],
  doors:'M232,-262 L240,-190 C244,-140 248,-100 250,-62 M-110,-280 C-100,-220 -110,-130 -150,-90',
  handles:[[-40,-236]],mirror:'M210,-272 L262,-280 C278,-274 278,-256 260,-252 L216,-254 Z',
  head:'M575,-212 C545,-220 510,-226 482,-226 C478,-210 482,-196 492,-188 C540,-186 580,-188 596,-190 Z',
  tail:'M-560,-238 C-585,-228 -600,-210 -604,-185 L-570,-190 L-548,-228 Z',belt:-262,exhaust:[-595,-62],twin:true,
  fender:'M260,-246 C340,-258 430,-256 500,-232 M-140,-284 C-260,-288 -400,-262 -500,-236',
  decal:'<circle cx="505" cy="-208" r="13" fill="#EEF6FF" stroke="#16131b" stroke-width="3"/><circle cx="540" cy="-204" r="13" fill="#EEF6FF" stroke="#16131b" stroke-width="3"/><rect x="380" y="-150" width="80" height="20" rx="6" fill="#B8BEC8" stroke="#16131b" stroke-width="3"/>'},
 golfr:{wb:[-320,325],r:92,clr:48,calip:'#2E5A8C',rim:'tele',rimCol:'#D8DCE2',
  body:'M535,-62 C547,-95 548,-150 535,-176 L515,-200 C430,-221 330,-236 220,-251 C150,-300 92,-346 40,-362 C-60,-370 -220,-370 -300,-360 C-390,-348 -455,-318 -492,-268 L-506,-200 C-516,-160 -516,-112 -506,-70 L-482,-55 L480,-55 Z',
  dlo:'M202,-260 C142,-308 92,-344 46,-353 L-286,-351 C-312,-330 -330,-300 -340,-262 C-200,-262 0,-261 202,-260 Z',
  glass:['M188,-264 C140,-304 96,-336 52,-346 L-38,-347 L-38,-266 Z','M-60,-266 L-60,-347 L-282,-346 C-312,-330 -330,-300 -336,-268 Z'],
  doors:'M205,-258 L212,-190 C216,-140 222,-100 226,-62 M-50,-262 L-50,-58 M-360,-266 L-362,-200 C-360,-170 -340,-140 -300,-118',
  handles:[[110,-238],[-180,-238]],mirror:'M190,-268 L240,-274 C256,-268 256,-250 238,-246 L196,-248 Z',
  head:'M515,-200 C482,-206 452,-213 425,-213 L432,-184 C470,-181 510,-178 535,-176 Z',
  tail:'M-490,-272 L-458,-266 L-460,-216 L-503,-212 Z',intake:'M540,-130 L505,-128 L502,-90 L538,-88 Z',
  belt:-258,exhaust:[-505,-60],twin:true,badge:'R32'}
};
function rimMulti(cx,cy,R,o,m){const sp=o.spin||0;let s=`<g transform="translate(${cx},${cy})">`;
 s+=`<circle r="${R}" fill="#121216" ${OL(7)}/><circle r="${R*0.9}" fill="none" stroke="#2E2E36" stroke-width="${R*0.04}"/><circle r="${R*0.72}" fill="#B9BEC8" ${OL(3)}/><circle r="${R*0.68}" fill="#15151A"/>`;
 s+=`<circle r="${R*0.5}" fill="#8A8E98"/><circle r="${R*0.5}" fill="none" stroke="#C9CDD6" stroke-width="2" stroke-dasharray="3 5"/>`;
 s+=`<path d="M${R*-0.1},${R*-0.5} A${R*0.5},${R*0.5} 0 0 0 ${R*-0.47},${R*-0.2} L${R*-0.36},${R*-0.12} A${R*0.38},${R*0.38} 0 0 1 ${R*-0.08},${R*-0.36} Z" fill="#E0242B" ${OL(3)}/>`;
 s+=`<g transform="rotate(${sp*57.3})">`;
 for(let i=0;i<14;i++){const a=i*360/14;s+=`<path d="M${-R*0.035},${-R*0.12} L${-R*0.055},${-R*0.68} L${R*0.055},${-R*0.68} L${R*0.035},${-R*0.12}Z" transform="rotate(${a})" fill="#D8DCE4" stroke="#6B707A" stroke-width="1.5"/><path d="M0,${-R*0.2} L0,${-R*0.66}" transform="rotate(${a})" stroke="#fff" stroke-width="2" opacity=".8"/>`}
 s+=`</g><circle r="${R*0.7}" fill="none" stroke="#EEF0F4" stroke-width="${R*0.05}"/><circle r="${R*0.7}" fill="none" ${OL(3)}/><circle r="${R*0.15}" fill="#E4E7EC" ${OL(3)}/><circle r="${R*0.06}" fill="#1A1A20"/><path d="M${-R*0.5},${-R*0.5} A${R*0.7},${R*0.7} 0 0 1 ${R*0.1},${-R*0.72}" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
 return s+`</g>`}
function rimHD(cx,cy,R,o,m){if(o.rimStyle==='multi')return rimMulti(cx,cy,R,o,m);const sp=o.spin||0,rc=o.rimCol||m.rimCol;let s=`<g transform="translate(${cx},${cy})">`;
 s+=`<circle r="${R}" fill="#1C1C21" ${OL(7)}/><circle r="${R*0.86}" fill="none" stroke="#33333A" stroke-width="${R*0.05}"/>`;
 s+=`<circle r="${R*0.66}" fill="#24242A"/><circle r="${R*0.5}" fill="#8E929A"/><circle r="${R*0.5}" fill="none" stroke="#6E727A" stroke-width="3" stroke-dasharray="6 5"/>`;
 s+=`<path d="M${R*-0.18},${R*-0.6} A${R*0.6},${R*0.6} 0 0 0 ${R*-0.52},${R*-0.3} L${R*-0.36},${R*-0.2} A${R*0.42},${R*0.42} 0 0 1 ${R*-0.12},${R*-0.42} Z" fill="${o.calip||m.calip}" ${OL(3)}/>`;
 s+=`<g transform="rotate(${sp*57.3})">`;
 const n=m.rim==='twin'?5:m.rim==='tele'?5:5;
 for(let i=0;i<n;i++){const a=i*360/n;
  if(m.rim==='twin')for(const d of [-7,7])s+=`<path d="M${-R*0.05},${-R*0.15} L${-R*0.07},${-R*0.64} L${R*0.07},${-R*0.64} L${R*0.05},${-R*0.15}Z" transform="rotate(${a+d})" fill="${rc}" stroke="#4A4E56" stroke-width="2"/>`;
  else if(m.rim==='tele')s+=`<path d="M${-R*0.09},${-R*0.15} L${-R*0.2},${-R*0.64} L${R*0.2},${-R*0.64} L${R*0.09},${-R*0.15}Z" transform="rotate(${a})" fill="${rc}" stroke="#4A4E56" stroke-width="2"/><circle cy="${-R*0.46}" r="${R*0.05}" fill="#24242A" transform="rotate(${a})"/>`;
  else s+=`<path d="M${-R*0.12},${-R*0.15} L${-R*0.15},${-R*0.64} L${R*0.15},${-R*0.64} L${R*0.12},${-R*0.15}Z" transform="rotate(${a})" fill="${rc}" stroke="#4A4E56" stroke-width="2"/>`}
 for(let i=0;i<5;i++)s+=`<circle cx="0" cy="${-R*0.1}" r="${R*0.025}" fill="#3A3E46" transform="rotate(${i*72+36})"/>`;
 s+=`</g><circle r="${R*0.67}" fill="none" stroke="${shade(rc,-0.25)}" stroke-width="${R*0.05}"/><circle r="${R*0.67}" fill="none" ${OL(3)}/><circle r="${R*0.17}" fill="${rc}" ${OL(3)}/><circle r="${R*0.07}" fill="#24242A"/>`;
 return s+`</g>`}
function carHD(o){
 const m=HD[o.model||'cayenne'],col=o.col||'#C9CED6',sc=o.s||1,id='hd'+(_hd++),low=o.low||0,R=m.r;
 const dk=shade(col,-0.35),lt=shade(col,0.45);
 let s=`<g transform="translate(${o.x},${o.y}) scale(${o.flip?-sc:sc},${sc})">`;
 s+=`<defs><clipPath id="${id}c"><path d="${m.body}"/></clipPath><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#5A7A9A"/><stop offset=".5" stop-color="#2A3A50"/><stop offset="1" stop-color="#1A2230"/></linearGradient></defs>`;
 if(o.puddle)s+=`<ellipse cx="${m.wb[1]-120}" cy="8" rx="${150*o.puddle}" ry="${24*o.puddle}" fill="#4ADB7A" opacity=".7" ${OL(3)}/><ellipse cx="${m.wb[1]-150}" cy="4" rx="${50*o.puddle}" ry="6" fill="#B8FFD0" opacity=".7"/>`;
 s+=`<ellipse cx="0" cy="6" rx="640" ry="34" fill="#000" opacity=".28"/>`;
 // арки (за кузовом) и колёса
 const wy=-R;
 s+=`<g transform="translate(0,${low})">`;
 if(m.spare)s+=`<rect x="${m.spare[0]-20}" y="${m.spare[1]-95}" width="60" height="190" rx="14" fill="${dk}" ${OL(6)}/>`;
 if(o.outline)s+=`<path d="${m.body}" fill="none" stroke="#F4F4F0" stroke-width="20" stroke-linejoin="round"/>`;
 s+=`<path d="${m.body}" fill="${col}" ${OL(8)}/>`;
 s+=`<g clip-path="url(#${id}c)">`;
 s+=`<rect x="-700" y="-420" width="1400" height="420" fill="url(#${id}v)"/><path d="M-700,-68 L700,-68" stroke="#000" stroke-width="6" opacity=".25"/>`;
 s+=`<rect x="-700" y="-170" width="1400" height="180" fill="#000" opacity=".16"/><rect x="-700" y="-520" width="1400" height="${520+m.belt-20}" fill="#fff" opacity=".07"/>`;
 s+=`<path d="M-700,${m.belt+6} L700,${m.belt+6}" stroke="${lt}" stroke-width="10" opacity=".7"/>`;
 if(m.clad)s+=`<rect x="-700" y="${m.clad[0]}" width="1400" height="40" fill="#2A2A30" opacity=".85"/>`;
 if(m.strip)s+=`<rect x="-700" y="${m.strip}" width="1400" height="20" fill="#1E1E22"/>`;
 if(o.rust){for(let i=0;i<9;i++){const x=[-520,-440,-250,-120,90,280,430,520,-330][i],y=[-90,-110,-80,-140,-75,-100,-120,-85,-250][i];s+=`<ellipse cx="${x}" cy="${y}" rx="${26+rnd(i)*26}" ry="${12+rnd(i+3)*10}" fill="#9A5226" opacity="${o.rust*0.9}"/><circle cx="${x+8}" cy="${y-3}" r="5" fill="#5A2A10" opacity="${o.rust}"/>`}}
 if(o.flood)s+=`<rect x="-700" y="-205" width="1400" height="210" fill="#6A5232" opacity="${0.35*o.flood}"/><path d="M-700,-205 ${[...Array(28)].map((_,i)=>`L${-700+i*52},${-205+(i%2?6:-4)}`).join(' ')}" stroke="#4A3A22" stroke-width="6" fill="none" opacity="${o.flood}"/>`;
 if(o.dust)s+=`<rect x="-700" y="-420" width="1400" height="420" fill="#B8A890" opacity="${o.dust*0.55}"/>${[...Array(30)].map((_,i)=>`<circle cx="${-600+rnd(i)*1200}" cy="${-380+rnd(i+7)*360}" r="${3+rnd(i+2)*6}" fill="#8A7A60" opacity="${o.dust*0.6}"/>`).join('')}`;
 if(o.dirt)s+=`<path d="M-700,0 L700,0 L700,-80 Q300,-110 0,-70 Q-300,-100 -700,-80Z" fill="#6A5A40" opacity="${o.dirt*0.55}"/>`;

 if(o.gloss){s+=`<g clip-path="url(#${id}c)"><rect x="-700" y="-420" width="1400" height="190" fill="#fff" opacity=".16"/><rect x="-700" y="-190" width="1400" height="190" fill="#000" opacity=".22"/><path d="M-640,-150 Q-100,-205 640,-150" stroke="#fff" stroke-width="7" fill="none" opacity=".55"/><path d="M-560,-215 L600,-240" stroke="#fff" stroke-width="12" opacity=".14" stroke-linecap="round"/><path d="M-300,-420 L-180,-420 L-330,-60 L-450,-60Z M60,-420 L110,-420 L-40,-60 L-90,-60Z" fill="#fff" opacity=".07"/><path d="M-700,-20 L700,-20" stroke="#000" stroke-width="22" opacity=".25"/></g>`}
 s+=`</g>`;
 for(const wx of m.wb)s+=`<path d="M${wx-R-22},${-m.clr+2} A${R+22},${R+22} 0 0 1 ${wx+R+22},${-m.clr+2} Z" fill="#141418"/>`;
 for(const wx of m.wb)s+=`<path d="M${wx-R-24},${-m.clr} A${R+24},${R+24} 0 0 1 ${wx+R+24},${-m.clr}" fill="none" stroke="${m.flare?'#1E1E22':dk}" stroke-width="${m.flare?22:8}"/>`;
 if(m.decal)s+=m.decal;
 // окна
 s+=`<path d="${m.dlo}" fill="#16131b" ${OL(5)}/>`;
 m.glass.forEach(g=>{s+=`<path d="${g}" fill="url(#${id}g)"/>`});if(o.gloss)m.glass.forEach(g=>{s+=`<path d="${g}" fill="none" stroke="#D9DDE4" stroke-width="5" stroke-linejoin="round"/>`});
 s+=`<g clip-path="url(#${id}c)" opacity=".28">${[0,1,2].map(i=>`<path d="M${200-i*260},-480 L${260-i*260},-480 L${120-i*260},-250 L${60-i*260},-250Z" fill="#fff"/>`).join('')}</g>`;
 if(o.tint)m.glass.forEach(g=>{s+=`<path d="${g}" fill="#000" opacity="${o.tint}"/>`});
 if(m.rails)s+=`<rect x="${m.rails[0]}" y="${m.rails[2]}" width="${m.rails[1]-m.rails[0]}" height="12" rx="6" fill="#2A2A30" ${OL(4)}/><rect x="${m.rails[0]+20}" y="${m.rails[2]+8}" width="24" height="14" fill="#2A2A30"/><rect x="${m.rails[1]-44}" y="${m.rails[2]+8}" width="24" height="14" fill="#2A2A30"/>`;
 if(m.drip)s+=`<path d="M200,${m.drip} L-560,${m.drip}" stroke="${dk}" stroke-width="6"/>`;
 // швы, ручки, зеркало
 if(m.fender)s+=`<path d="${m.fender}" fill="none" stroke="${lt}" stroke-width="8" stroke-linecap="round"/>`;
 s+=`<path d="${m.doors}" fill="none" stroke="${shade(col,-0.55)}" stroke-width="4"/>`;
 for(const [hx,hy] of m.handles)s+=`<rect x="${hx-32}" y="${hy-7}" width="64" height="15" rx="7" fill="${dk}" ${OL(3)}/>`;
 s+=`<path d="${m.mirror}" fill="${col}" ${OL(5)}/>`;
 // светотехника
 const fog=o.fog||0;
 s+=`<path d="${m.head}" fill="${fog>0.5?'#D8D0B0':'#EEF6FF'}" ${OL(5)}/>`;if(fog>0)s+=`<path d="${m.head}" fill="#B8A870" opacity="${fog*0.7}"/>`;
 if(o.lights)s+=`<path d="M590,-215 L1300,-320 L1300,-40 Z" fill="#FFF6C8" opacity=".3"/>`;
 s+=`<path d="${m.tail}" fill="#D8322C" ${OL(4)}/>`;
 if(o.crash){const c=o.crash;s+=`<g clip-path="url(#${id}c)"><path d="M380,-260 L700,-260 L700,0 L380,0Z" fill="#000" opacity="${0.22*c}"/><path d="M400,-235 L440,-205 L405,-180 L450,-150 L415,-120 L460,-92 L425,-64" stroke="${shade(col,-0.6)}" stroke-width="7" fill="none"/><path d="M480,-225 L515,-190 L488,-160 L530,-130 L500,-100" stroke="${shade(col,-0.6)}" stroke-width="6" fill="none"/></g>`;
  s+=`<path d="${m.head}" fill="#2A2A30" ${OL(5)}/><path d="M${m.wb[1]+40},-210 L${m.wb[1]+220},-262 L${m.wb[1]+236},-246 L${m.wb[1]+60},-196Z" fill="${col}" ${OL(5)}/>`;
  s+=`<path d="M${m.wb[1]+150},-60 Q${m.wb[1]+230},-20 ${m.wb[1]+260},40" stroke="#1E1E22" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  const g0=m.glass[0];s+=`<g clip-path="url(#${id}c)"><path d="M120,-300 l-40,-20 M120,-300 l-10,-40 M120,-300 l30,-30 M120,-300 l40,10 M120,-300 l10,40 M120,-300 l-36,24 M90,-318 l-30,6 M150,-330 l14,-20" stroke="#E8F0FA" stroke-width="4" fill="none"/></g>`}
 if(m.intake)s+=`<path d="${m.intake}" fill="#1E1E22" ${OL(3)}/>`;
 if(m.fogl)s+=`<circle cx="${m.fogl[0]}" cy="${m.fogl[1]}" r="12" fill="#EEF6FF" ${OL(3)}/>`;
 if(m.marker)s+=`<rect x="${m.marker[0]-14}" y="${m.marker[1]-5}" width="28" height="10" rx="4" fill="#F0A030"/>`;
 if(m.blinker)s+=`<rect x="${m.blinker[0]-24}" y="${m.blinker[1]-12}" width="48" height="16" rx="5" fill="#F0A030" ${OL(3)}/>`;
 if(m.bumperF)s+=`<path d="${m.bumperF}" fill="#1E1E22" ${OL(4)}/><path d="${m.bumperR}" fill="#1E1E22" ${OL(4)}/>`;
 if(m.spare)s+=`<circle cx="${m.spare[0]}" cy="${m.spare[1]}" r="20" fill="#9AA3B5" ${OL(3)}/>`;
 const ex=m.exhaust;s+=`<rect x="${ex[0]-30}" y="${ex[1]-8}" width="40" height="16" rx="7" fill="#B8BEC8" ${OL(3)}/>`;if(m.twin)s+=`<rect x="${ex[0]-30}" y="${ex[1]+10}" width="40" height="14" rx="6" fill="#B8BEC8" ${OL(3)}/>`;
 if(m.badgePos)s+=`<g transform="translate(${m.badgePos[0]},${m.badgePos[1]})"><rect x="-26" y="-12" width="52" height="22" rx="4" fill="#16131b"/>${txt(0,5,o.badge||m.badge,{size:14,weight:900,fill:'#E8E8EC'})}</g>`;
 if(m.badge==='R32')s+=`<g transform="translate(470,-150)"><rect x="-22" y="-12" width="44" height="22" rx="4" fill="#16131b"/>${txt(0,5,'R32',{size:14,weight:900,fill:'#E8E8EC'})}</g>`;
 s+=`</g>`;
 for(const wx of m.wb)s+=rimHD(wx,wy,R,o,m);
 if(o.shine){for(let i=0;i<5;i++){const tw=(FRAME*0.07+i*0.2)%1,a=Math.max(0,Math.sin(tw*Math.PI*2))*o.shine,x=[-420,-60,260,470,-250][i],y=[-300,-420,-250,-200,-150][i]+low;s+=`<path d="M${x},${y-30*a} L${x+7*a},${y} L${x},${y+30*a} L${x-7*a},${y}Z M${x-30*a},${y} L${x},${y-7*a} L${x+30*a},${y} L${x},${y+7*a}Z" fill="#fff"/>`}}
 if(o.smoke)for(let i=0;i<4;i++){const k2=(FRAME*0.03+i*0.25)%1;s+=`<circle cx="${m.exhaust[0]-40-k2*200}" cy="${m.exhaust[1]-k2*80}" r="${20+k2*50}" fill="#9A9AA2" opacity="${(1-k2)*0.5}"/>`}
 if(o.steam)for(let i=0;i<5;i++){const k2=(FRAME*0.025+i*0.2)%1;s+=`<circle cx="${380+Math.sin(i*3+k2*4)*60}" cy="${-280-k2*260+low}" r="${30+k2*60}" fill="#F4F8FF" opacity="${(1-k2)*0.6*o.steam}"/>`}
 return s+`</g>`;
}
// развал V8 сверху
function vValley(t,o={}){let s=BG('#2A2E36')+`<rect x="40" y="420" width="1000" height="1180" rx="40" fill="#3A3E48" ${OL(8)}/>`;
 for(const side of [-1,1])s+=`<rect x="${540+side*260-150}" y="560" width="300" height="760" rx="40" fill="#8A9098" ${OL(8)}/>`+[0,1,2,3].map(i=>`<circle cx="${540+side*260}" cy="${650+i*180}" r="40" fill="#5A606C" ${OL(5)}/>`).join('');
 s+=`<rect x="420" y="560" width="240" height="760" fill="#1E1E22"/>`;
 const pc=o.newPipes?'#C9CED6':'#E8DCC0';
 for(let i=0;i<3;i++){const x=470+i*70;s+=`<rect x="${x-18}" y="580" width="36" height="720" rx="18" fill="${pc}" ${OL(5)}/>`;
  if(!o.newPipes&&i===1)s+=`<path d="M${x-14},900 l10,20 l-8,16 l12,18" stroke="#16131b" stroke-width="6" fill="none"/>`}
 if(!o.newPipes&&o.leak){for(let i=0;i<5;i++){const k=(t*0.8+i*0.2)%1;s+=`<ellipse cx="${540+Math.sin(i*2)*20}" cy="${940+k*380}" rx="${10+k*6}" ry="${16+k*10}" fill="#4ADB7A" opacity="${1-k*0.5}"/>`}s+=`<ellipse cx="540" cy="1330" rx="110" ry="26" fill="#4ADB7A" opacity=".8"/>`}
 if(o.intake)s+=`<rect x="${o.intake>0.5?140:330}" y="${o.intake>0.5?380:520}" width="420" height="${o.intake>0.5?120:820}" rx="40" fill="#2A2A30" opacity="${o.intake>0.5?0.9:1}" ${OL(8)}/>`;
 return s}
