// Optional lean offline English model: all source audio retained in GitHub.
// Select recordings where exact local pronunciation/praise matters, otherwise
// synthesize on a worker with cancellation handled by the existing audio channel.
let english56=null;
async function englishSession56(){
 const sizes=[380000,380000,380000,380000,380000,380000,380000,380000,195965],model=new Uint8Array(sizes.reduce((a,b)=>a+b,0));
 // Control all offline fetches in the document. Older WebKit can fail to
 // start a new module worker from the local cache.
 async function get(path){
  const r=await fetch('./english56/'+path,{headers:{'X-Local-Pack':'1'}});
  if(!r.ok)throw Error('English offline file '+path);return r
 }
 const code=await (await get('packed-worker.js')).text();
 let offset=0;
 for(let i=0;i<sizes.length;i++){
  const part=new Uint8Array(await (await get('model/'+String(i).padStart(2,'0')+'.bin')).arrayBuffer());
  if(part.length!==sizes[i])throw Error('English model part '+i);
  model.set(part,offset);offset+=part.length
 }
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
  let w;try{w=new Worker(url,{name:'english-offline'})}catch(e){URL.revokeObjectURL(url);reject(e);return}
  const pending=new Map();let seq=0,closed=false;
  const close=(reason=new Error('English voice closed'))=>{
   if(closed)return;closed=true;w.onmessage=w.onerror=null;w.terminate();URL.revokeObjectURL(url);
   for(const [,q] of pending){clearTimeout(q[2]);q[1](reason)}pending.clear()
  };
  const ask=(text,model)=>new Promise((yes,no)=>{
   if(closed){no(new Error('English voice closed'));return}
   const id=++seq,timer=setTimeout(()=>close(new Error('English synthesis timeout')),60000);
   pending.set(id,[yes,no,timer]);
   try{w.postMessage({id,text,model},model?[model]:[])}catch(e){close(e)}
  });
  w.onmessage=e=>{
   const p=pending.get(e.data.id);if(!p)return;
   pending.delete(e.data.id);clearTimeout(p[2]);
   e.data.error?p[1](new Error(e.data.error)):p[0](e.data)
  };
  w.onerror=e=>{const error=new Error(e.message||'English worker');close(error);reject(error)};
  ask(undefined,model.buffer).then(()=>{URL.revokeObjectURL(url);resolve({speak:ask,close,get closed(){return closed}})},e=>{close(e);reject(e)})
 })
}
async function englishModel56(){
 if(english56){
  try{const m=await english56;if(!m.closed)return m}catch{}
  english56=null
 }
 let promise=englishSession56();english56=promise;
 try{return await promise}catch(e){if(english56===promise)english56=null;throw e}
}
async function sayEnglish56(t,opt,tok){
 try{
  if(tok!==voiceTok9)return false;
  const m=await englishModel56();if(tok!==voiceTok9)return false;
  const r=await m.speak(t);if(tok!==voiceTok9)return false;
  return playBuffer11(r.data,r.type,r.ms,opt,tok)
 }catch(e){console.warn('English offline voice',e.message);return false}
}
const englishAudio56=new Map();
function retainedBytes56(part){
 if(!englishAudio56.has(part)){
  if(englishAudio56.size>=2)englishAudio56.delete(englishAudio56.keys().next().value);
  englishAudio56.set(part,fetch('./english56/recordings/'+part+'.bin').then(r=>{if(!r.ok)throw Error('retained');return r.arrayBuffer()}).catch(e=>{englishAudio56.delete(part);throw e}))
 }
 return englishAudio56.get(part)
}
const priorPack56=pack9;
pack9=l=>l==='en'?Promise.resolve(null):priorPack56(l);
const priorClip56=clip9;
clip9=function(l,t,buf,opt,tok){
 if(l!=='en')return priorClip56(l,t,buf,opt,tok);
 return (async()=>{
  if(tok!==voiceTok9)return false;
  try{
   const keep=retained56[t],daily=dailyClips[t],nature=voiceMap22[t];
   let data,o,n,d;
   if(keep){[data,o,n,d]=[await retainedBytes56(keep[0]),keep[1],keep[2],keep[3]]}
   else if(daily){data=await dailyBytes11();[o,n,d]=daily}
   else if(nature){data=await bytes22(nature[0]);[,o,n]=nature;d=n/4}
   if(data&&n>0&&o+n<=data.byteLength&&await playBuffer11(data.slice(o,o+n),'audio/mpeg',d,opt,tok))return true
  }catch{}
  if(tok!==voiceTok9)return false;
  return sayEnglish56(t,opt,tok)
 })()
};
prepare11=async function(){
 check11='loading';show11();
 try{
  if(!offlineReady){if(!offlineProblem45)offlineProblem45='files';throw Error('offline files incomplete')}
  offlineProblem45='voice';
  const [english,malay,daily]=await Promise.all([englishModel56(),loadYati9(),dailyBytes11()]);
  if(!english||!malay||!daily)throw Error('audio');
  const [en,bm]=await Promise.all([english.speak('Good morning!'),malay.speak('Selamat pagi.')]);
  if(en.data.byteLength<2000||bm.blob.size<2000)throw Error('voice');
  if(!await localAsset37(new URL('./yati/ort-pack56.mjs',location.href).href))throw Error('BM model');
  // Check retained recording ranges one file at a time and release buffers.
  const parts=new Set(Object.values(retained56).map(r=>r[0]));
  for(const part of parts){
   const bytes=await retainedBytes56(part);
   for(const [p,o,n] of Object.values(retained56))if(p===part&&(o<0||n<=0||o+n>bytes.byteLength))throw Error('short retained recording')
  }
  englishAudio56.clear();
  if(!offlineReady||!navigator.serviceWorker.controller||!await localAsset37('./daily.bin'))throw Error('cache');
  offlineProblem45='';missingCount45=0;verified11=true;check11='ok';retireAudio56(true);setTimeout(()=>warm15(malay).catch(()=>{}),200)
 }catch(err){console.warn('Lean pack check',err.message);check11='failed'}finally{show11()}
};


// Migrate only after the same-version offline worker has local replacements,
// both voices have been verified, and no other app window can use old audio.
let retiring56=null;
function retireAudio56(proven=false){
 if(retiring56)return retiring56;
 if(navigator.onLine===false||screen!=='profiles'&&screen!=='install')return Promise.resolve(null);
 let marker='lga-retired:'+OFFLINE_CACHE;
 if(localStorage.getItem(marker)==='1')return Promise.resolve(null);
 return retiring56=(async()=>{
  const sw=navigator.serviceWorker?.controller;if(!sw)return;
  const state=await probeWorker45(sw,{retireLegacy56:'check'},30000);
  if(state?.release!==OFFLINE_CACHE||!state.ready)return;
  if(!state.old){localStorage.setItem(marker,'1');return state}
  if(!proven){
   let bm;
   try{
    const en=await englishModel56();
    bm=await yatiKerja9(true);
    const [e,m]=await Promise.all([en.speak('Well done!'),bm.speak('Tahniah, anda bijak.')]);
    if(e.data.byteLength<2000||m.blob.size<2000)return;
    let total=0;
    for(const [part,o,n] of Object.values(retained56)){
     const b=await retainedBytes56(part);if(o<0||n<=0||o+n>b.byteLength)return;total++
    }
    if(total!==384)return
   }finally{bm?.close();englishAudio56.clear()}
  }
  if(sw!==navigator.serviceWorker.controller)return;
  const result=await probeWorker45(sw,{retireLegacy56:'retire'},60000);
  if(result?.release===OFFLINE_CACHE&&result.ready&&result.removed===result.old)localStorage.setItem(marker,'1');
  return result
 })().catch(e=>{console.warn('Offline migration',e.message);return null}).finally(()=>retiring56=null)
}
const retryPrior56=retry11;
retry11=async function(){
 if(saving22)return;
 await retireAudio56(false);
 return retryPrior56()
};
