const fs=require('node:fs'),assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const results=[];
 for(const engine of ['webkit','chromium']){
  const browser=await pw[engine].launch({headless:true});
  try{
   const c=await browser.newContext({isMobile:true,hasTouch:true,viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080}});
   await c.route('https://**/*',r=>r.abort('internetdisconnected'));
   const t=await c.newPage(),errors=[];
   t.on('pageerror',e=>errors.push(e.message));await t.goto('http://127.0.0.1:8254/');
   const initial=await t.evaluate(async()=>{
    const t=performance.now(),{default:create}=await import('/dist/voice54.mjs'),mod=await create();
    if(!mod._lga_voice_init())throw Error('init');
    window.mod54=mod;return Math.round(performance.now()-t)
   });
   await c.setOffline(true);
   const phrases=['Good job! Keep trying.','Choose the picture of the mangosteen.','What is nine plus one?','Where does a fish live?','Find the ingredient for nasi lemak.','Choose one and put it into the trolley.'];
   const result=await t.evaluate(phrases=>phrases.map(s=>{
    const m=window.mod54,t=performance.now(),bytes=new TextEncoder().encode(s),p=m._malloc(bytes.length+1);
    m.HEAPU8.set(bytes,p);m.HEAPU8[p+bytes.length]=0;const n=m._lga_speak(p);m._free(p);
    const r=m._lga_rate(),channels=m._lga_channels(),at=m._lga_samples()>>1;
    const pcm=new Int16Array(m.HEAP16.subarray(at,at+n)),ok=pcm.some(v=>Math.abs(v)>100);m._lga_release();
    return {s,ms:Math.round(performance.now()-t),seconds:Math.round(n/r*100)/100,rate:r,channels,ok}
   }),phrases);
   assert.equal(errors.length,0);assert.equal(result.length,6);
   assert.ok(result.every(x=>x.ok&&x.seconds>.25&&x.seconds<30&&x.channels===1&&x.ms<2000));
   results.push({engine,initial,result});await c.close();
  }finally{await browser.close()}
 }
 console.log(JSON.stringify(results,null,2));
 fs.writeFileSync('prototype54/dist/browser-report.json',JSON.stringify(results,null,2));
})().catch(e=>{console.error(e);process.exitCode=1})
