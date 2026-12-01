const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const d=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+d+'/chat2.html');await p.waitForTimeout(400);fs.mkdirSync(d+'/f',{recursive:true});
for(let i=0;i<162;i++){const T=i/30;await p.evaluate(T=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=T*1000}),T);await p.screenshot({path:`${d}/f/${String(i).padStart(4,'0')}.png`});}
await b.close();})();
