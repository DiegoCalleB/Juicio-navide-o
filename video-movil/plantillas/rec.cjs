const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const dir=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const items=JSON.parse(fs.readFileSync(dir+'/items.json'));
for(const [name,k,t] of items){await p.goto('file://'+dir+'/ov.html?k='+k+'&t='+encodeURIComponent(t));await p.waitForTimeout(150);await p.screenshot({path:dir+'/'+name+'.png',omitBackground:true});}
await p.goto('file://'+dir+'/end.html');await p.waitForTimeout(400);
fs.mkdirSync(dir+'/end',{recursive:true});
const N=process.env.NOEND?0:135;for(let i=0;i<N;i++){const T=i/30;await p.evaluate(T=>{document.getAnimations().forEach(a=>{a.pause();a.currentTime=T*1000});window.draw(T)},T);await p.screenshot({path:`${dir}/end/${String(i).padStart(4,'0')}.png`});}
await b.close();})();
