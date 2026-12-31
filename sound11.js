// One audio channel. Unlock on a real gesture and cancel stale instructions.
let audioContext11,stop11=null;
function openSound11(){
 try{
  if(!audioContext11||audioContext11.state==='closed')audioContext11=new (window.AudioContext||window.webkitAudioContext)();
  let a=audioContext11;
  if(a.state!=='running')a.resume().catch(()=>{});
  let s=a.createBufferSource();s.buffer=a.createBuffer(1,100,a.sampleRate);s.connect(a.destination);s.start(0)
 }catch{}
}
document.addEventListener('pointerup',()=>{if(audioContext11?.state!=='running')openSound11()},{capture:true,passive:true});
document.addEventListener('click',()=>{if(audioContext11?.state!=='running')openSound11()},true);
const hushBefore11=hush9;
hush9=function(){hushBefore11();stop11?.()};
async function playBuffer11(data,type,ms,opt,tok,max=0){
 if(tok!==voiceTok9)return false;
 let a=audioContext11,buffer;
 if(a?.state==='running')try{buffer=await decode15(a,data)}catch{}
 if(tok!==voiceTok9)return false;
 return new Promise(resolve=>{
  let done=false,node,url,timer;
  function finish(ok){
   if(done)return;done=true;clearTimeout(timer);
   if(node){node.onended=null;try{node.stop()}catch{}node.disconnect()}
   if(url){audio9.onended=audio9.onerror=null;audio9.pause();URL.revokeObjectURL(url)}
   stop11=null;resolve(ok)
  }
  stop11=()=>finish(false);
  timer=setTimeout(()=>finish(!!max),max||Math.max(12000,(buffer?.duration*1000||ms||0)+4000));
  try{
   if(buffer&&a.state==='running'){
    node=a.createBufferSource();node.buffer=buffer;node.connect(a.destination);node.onended=()=>finish(true);
    node.start(0);opt.start?.(buffer.duration*1000)
   }else{
    unlock9();url=URL.createObjectURL(new Blob([data],{type}));audio9.src=url;
    audio9.onended=()=>finish(true);audio9.onerror=()=>finish(false);
    audio9.play().then(()=>{if(!done)opt.start?.(ms)}).catch(()=>finish(false))
   }
  }catch{finish(false)}
 })
}
let dailyPack11;
function dailyBytes11(){return dailyPack11||=fetch('./daily.bin').then(r=>{if(!r.ok)throw Error('daily');return r.arrayBuffer()}).catch(()=>{dailyPack11=null;return null})}
clip9=function(l,t,buf,opt,tok){
 let entry=dailyClips[t]||CLIPS9.en[t];if(!entry)return null;
 return (async()=>{let b=dailyClips[t]?await dailyBytes11():buf;if(!b)return false;
 let [o,n,d]=entry;return playBuffer11(b.slice(o,o+n),'audio/mpeg',d,opt,tok)})()
};
play9=async function(src,ms,opt,tok,max){
 try{let blob=await(await fetch(src)).blob();return await playBuffer11(await blob.arrayBuffer(),blob.type,ms,opt,tok,max)}catch{return false}
};
const voiceCache11='kb-suara';
const localSpecies11=new Set(Object.keys(BUNYI9));
const rawAnimal11=bunyiUrl9;
bunyiUrl9=k=>localSpecies11.has(k)?rawAnimal11(k):'';
const baseSet11=set9;
set9=id=>id==='faunaBunyi'?['x',ANIMALS9.filter(x=>localSpecies11.has(x.ms)&&(lv9()>=2||MUDAH9.includes(x.ms)))]:baseSet11(id);
async function optionalAnimals11(){
 if(!window.caches||!offlineReady)return;
 let cache=await caches.open('kb-foto');
 for(let k of Object.keys(BUNYIWM9)){
  try{
   let u=rawAnimal11(k);if(!u)continue;
   let r=await cache.match(u);
   if(!r&&navigator.onLine!==false&&!navigator.connection?.saveData){
    let controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
    try{r=await fetch(u,{credentials:'omit',signal:controller.signal})}finally{clearTimeout(timer)}
   }
   if(!r?.ok||!r.headers.get('content-type')?.startsWith('audio/'))continue;
   let b=await r.blob();if(b.size<500)continue;
   await cache.put(u,new Response(b));localSpecies11.add(k);bunyiMem9[k]=URL.createObjectURL(b)
  }catch{}
 }
}
let check11='loading',verified11=false,checking11=null;
const msg11=()=>updateRelease46?T('Versi baharu sedia. Muat semula aplikasi.','A new version is ready. Reload the app.'):check11==='ok'?T('Permainan dan suara BM + EN sedia di luar talian','Games and BM + EN voices ready offline')+' · v'+OFFLINE_CACHE.split('play').pop():check11==='failed'?(offlineProblem45==='update'?T('Kemas kini belum selesai. Sambung ke Internet dan cuba lagi.','Update incomplete. Connect and retry.'):offlineProblem45==='files'&&missingCount45?T(missingCount45+' fail offline belum tersedia. Sambung ke Internet dan cuba lagi.',missingCount45+' offline files unavailable. Connect and retry.'):T('Suara belum sedia. Tekan Cuba lagi.','Voice not ready. Tap Retry.')):T('Menyediakan permainan dan suara BM + EN…','Preparing games and BM + EN voices…');
function panel11(){
 return '<section class="status11 '+check11+'"><div role="status"><b>'+msg11()+'</b></div><div class="samples11">'+(updateRelease46?'<button onclick="location.reload()">'+T('Muat semula','Reload')+'</button>':check11==='failed'?'<button onclick="retry11()">'+T('Cuba lagi','Retry')+'</button>':'')+'<button onclick="sample11(0)">🔊 BM</button><button onclick="sample11(1)">🔊 EN</button></div></section>'
}
function show11(){document.querySelectorAll('.status11').forEach(e=>e.outerHTML=panel11())}
function sample11(n){
 if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on voice first.'));return}
 openSound11();let l=state.lang;state.lang=n?'en':'ms';say9(U9.go);state.lang=l
}
function retry11(){if(!offlineReady){location.reload();return}yatiGagal9=0;checkSound11()}
const previousNotice11=notice;
notice=()=>previousNotice11().replace(/<div class="notice">.*?<\/div>/,panel11());
async function localAsset37(path){
 if(await caches.match(path))return true;
 if(!navigator.serviceWorker?.controller)return false;
 try{let r=await fetch(path,{headers:{'X-Local-Pack':'1'}});let ok=r.ok;await r.body?.cancel().catch(()=>{});return ok}catch{return false}
}
async function prepare11(){
 check11='loading';show11();
 try{
  if(!offlineReady){if(!offlineProblem45)offlineProblem45='files';throw Error('offline files incomplete')}
  offlineProblem45='voice';
  let c=await caches.open(OFFLINE_CACHE),sc=await caches.open(voiceCache11);
  let [en,daily,model,books]=await Promise.all([pack9('en'),dailyBytes11(),loadYati9(),booksAudio13()]);
  if(!model||!en||!daily)throw Error('audio');
  for(let [buf,map] of [[en,CLIPS9.en],[daily,dailyClips],[books,readingMap13]]){
   for(let [o,n] of Object.values(map))if(o+n>buf.byteLength||!n)throw Error('short audio')
  }
  for(let v of texts9()){let t=v.split('|')[1];if(t&&!(typeof bundle23!=="undefined"&&bundle23[t])&&!(typeof voiceMap22!=="undefined"&&voiceMap22[t])&&!CLIPS9.en[t]&&!dailyClips[t]&&!readingMap13[t])throw Error('clip')}
  const test=await model.speak('Selamat pagi.');
  if(test.blob.size<2000)throw Error('voice');
  if(!await localAsset37(new URL('./yati/ort-wasm-simd-threaded.wasm',location.href).href))throw Error('wasm');
  if(!model)throw Error('model');
  if(!offlineReady||!navigator.serviceWorker.controller||!await localAsset37('./daily.bin'))throw Error('cache');
  offlineProblem45='';missingCount45=0;verified11=true;check11='ok';setTimeout(()=>warm15(model).catch(()=>{}),200)
 }catch(err){console.warn('Pack check',err.message);check11='failed'}finally{show11()}
}
function checkSound11(){return checking11||=prepare11().finally(()=>checking11=null)}
window.addEventListener('online',()=>{if(check11==='failed'&&offlineReady)checkSound11()});
const initBefore11=init;
init=async function(){await initBefore11();if(offlineReady)checkSound11();else{check11='failed';show11()}};
