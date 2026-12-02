const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const d=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+d+'/chat4.html');await p.waitForTimeout(500);fs.rmSync(d+'/f4',{recursive:true,force:true});fs.mkdirSync(d+'/f4',{recursive:true});
for(let i=0;i<210;i++){await p.evaluate(T=>window.upd(T),i/30);await p.screenshot({path:`${d}/f4/${String(i).padStart(4,'0')}.png`});}
await b.close();})();
