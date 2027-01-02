const assert=require('node:assert/strict'),fs=require('node:fs'),pw=require('playwright'),os=require('node:os'),path=require('node:path');
(async()=>{
 const url='http://127.0.0.1:8123/',pristine=fs.readFileSync('sw.js','utf8'),media=pristine.split('\n').filter(x=>x.includes('importScripts')).map(x=>x.slice(0,220));
 console.log('SW exact UTF8 bytes',Buffer.byteLength(pristine),'import statements',JSON.stringify(media));
 fs.writeFileSync('probe130.html','<!doctype html><title>Worker registration diagnostic</title><main>Diagnostic only</main>');
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,150))}}
 const results=[];
 async function probe(name,config={}){
  const {persistent=false,extra=[],app=false,remove=[]}=config;
  let variant=pristine;
  for(const n of remove){variant=variant.replace(new RegExp('^.*self\\.importScripts\\("\\./worker-media'+n+'\\.js"\\).*\\n','m'),'').replace(new RegExp('^if\\(self\\.lgaMedia'+n+'\\).*$','m'),'')}
  fs.writeFileSync('sw.js',variant);
  let browser,ctx,tmp;
  if(persistent){tmp=fs.mkdtempSync(path.join(os.tmpdir(),'lga130-'));ctx=await pw.chromium.launchPersistentContext(tmp,{headless:true,args:extra,viewport:{width:390,height:844},hasTouch:true,isMobile:true})}
  else{browser=await pw.chromium.launch({headless:true,args:extra});ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})}
  const events=[],note=(type,v)=>{if(events.length<45)events.push([type,String(v).slice(0,400)])};
  try{
   await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
   const t=await ctx.newPage();t.on('console',m=>{if(['error','warning'].includes(m.type()))note('console',m.text())});t.on('pageerror',e=>note('pageerror',e.message));ctx.on('requestfailed',r=>note('requestfail',r.url()+' '+r.failure()?.errorText));
   const cdp=await ctx.newCDPSession(t);await cdp.send('ServiceWorker.enable');cdp.on('ServiceWorker.workerErrorReported',x=>note('cdp worker error',JSON.stringify(x)));cdp.on('ServiceWorker.workerVersionUpdated',x=>{for(const v of x.versions)note('worker version',v.runningStatus+' '+v.status+' '+v.scriptURL)});
   const page=await t.goto(url+(app?'test22.html':'probe130.html'),{waitUntil:'domcontentloaded'});assert.ok(page.ok());
   const result=await t.evaluate(async()=>{
    localStorage.setItem('probe130','ok');const est=await navigator.storage.estimate();const bytes=(await(await fetch('./sw.js?probe130=1')).arrayBuffer()).byteLength;
    try{const reg=await navigator.serviceWorker.register('./sw.js');const ready=await Promise.race([navigator.serviceWorker.ready.then(()=>true),new Promise(r=>setTimeout(()=>r(false),40000))]);return {registered:true,ready,storage:est,bytes,installState:reg.installing?.state,waiting:reg.waiting?.state,active:reg.active?.state}}
    catch(e){return {registered:false,error:e.name+': '+e.message,storage:est,bytes,local:localStorage.getItem('probe130')}}
   });
   results.push({name,...result,events});console.log('PROBE130 '+JSON.stringify({name,...result,events}));
  }catch(e){results.push({name,error:e.message,events});console.log('PROBE130 '+JSON.stringify({name,error:e.message,events}))}
  finally{await ctx.close();await browser?.close();if(tmp)fs.rmSync(tmp,{recursive:true,force:true})}
 }
 try{
  await probe('exact-blank-default');
  await probe('exact-app-default',{app:true});
  await probe('exact-blank-persistent',{persistent:true});
  await probe('exact-blank-cache-256mb',{extra:['--disk-cache-size=268435456']});
  await probe('diagnostic-without-128-media',{remove:[128]});
  await probe('diagnostic-without-127-128-media',{remove:[127,128]});
 }finally{fs.writeFileSync('sw.js',pristine);fs.unlinkSync('probe130.html')}
 console.log('PROBE SUMMARY '+JSON.stringify(results.map(({events,...x})=>x)));
})().catch(e=>{console.error(e);process.exitCode=1});
