// node render.js out.mp4 [startSec endSec]
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const out=process.argv[2];const FPS=24;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve(__dirname,'scene.html'));await p.evaluate(()=>document.fonts.ready);
const total=await p.evaluate(()=>window.TOTAL);
const a=process.argv[3]?Math.round(+process.argv[3]*FPS):0,e=process.argv[4]?Math.round(+process.argv[4]*FPS):Math.round(total*FPS);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let f=a;f<e;f++){await p.evaluate(t=>window.draw(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((f-a)%240===0)console.log('frame',f-a,'/',e-a);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done');})();
