/* Resilient local speech: a bounded recovery after a worker/session resource failure. */
const voice104stats={reopens:0,retries:0,failures:0};
function voice104recoverable(error){return /memory|bounds|allocate|wasm|OrtCreateSession|worker timeout|synthesis timeout|voice session closed|english voice closed|RuntimeError|^Error:\s*\d+$/i.test(String(error))}
async function voice104session(factory,{release=()=>{},pause=ms=>new Promise(r=>setTimeout(r,ms))}={}){
 let raw=null,closed=false,tail=Promise.resolve();
 function ensureOpen(){if(closed)throw Error('Voice session closed')}
 function dispose(){let m=raw;raw=null;try{m?.close()}catch{}}
 async function open(){ensureOpen();const m=await factory();if(closed){m.close();ensureOpen()}raw=m;return m}
 async function recover(error,attempt){
  if(closed||!voice104recoverable(error)||attempt>=2){voice104stats.failures++;throw error}
  dispose();release();voice104stats.retries++;
  await pause(attempt?900:300);ensureOpen()
 }
 for(let i=0;;i++){try{await open();break}catch(e){await recover(e,i)}}
 function speak(text){
  const result=tail.then(async()=>{
   ensureOpen();
   for(let i=0;;i++){
    try{if(!raw||raw.closed){dispose();await open();voice104stats.reopens++}return await raw.speak(text)}
    catch(e){await recover(e,i)}
   }
  });
  tail=result.catch(()=>{});return result
 }
 return {speak,close(){if(!closed){closed=true;dispose()}},get closed(){return closed}}
}
if(typeof window!=='undefined'){
 const rawMalay104=yatiKerja9;
 yatiKerja9=async (cacheOnly=false)=>voice104session(()=>rawMalay104(cacheOnly||navigator.onLine===false),{release:release27});
 englishModel56=async function(){
  if(english56){try{const m=await english56;if(!m.closed)return m}catch{}}
  const current=voice104session(englishSession56,{release:()=>{release27();englishAudio56.clear()}});
  english56=current;
  try{return await current}catch(e){if(english56===current)english56=null;throw e}
 }
}
if(typeof module!=='undefined')module.exports={voice104session,voice104recoverable,voice104stats};
