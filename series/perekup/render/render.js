// Рендер видео: node render.js out.mp4
const {chromium}=require('playwright');const path=require('path');const {spawn}=require('child_process');
(async()=>{const out=process.argv[2];const FPS=24;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(process.env.SCENE||path.join(__dirname,'scene.html')));await p.evaluate(()=>document.fonts.ready);
const total=await p.evaluate(()=>window.TOTAL);const N=Math.round(total*FPS);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<N;f++){await p.evaluate(t=>window.draw(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%120===0)console.log('frame',f,'/',N);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done');})();
