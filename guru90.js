// Offline, explicitly selected Malaysian teacher cues. The seven recordings
// supplement, never replace, the bundled offline voice for other phrases.
(()=>{
 let pending90=null;
 const keys90=t=>String(t||'').replace(/^~/,'').trim().normalize('NFC');
 const get90=()=>pending90||=(fetch('./guru90.bin').then(r=>{if(!r.ok)throw Error('teacher audio');return r.arrayBuffer()}).then(data=>{if(data.byteLength!==guru90Bytes)throw Error('invalid teacher pack size');return data}).catch(()=>{pending90=null;return null}));
 const has90=t=>Object.hasOwn(guru90Index,keys90(t));
 async function try90(t,opt,tok){
  if(!has90(t))return false;
  if(tok!==voiceTok9)return true;
  const [offset,size,ms]=guru90Index[keys90(t)],data=await get90();
  if(tok!==voiceTok9)return true;
  if(!data||offset<0||size<1||offset+size>data.byteLength)return false;
  try{const played=await playBuffer11(data.slice(offset,offset+size),'audio/mpeg',ms,opt||{},tok);return played||tok!==voiceTok9}catch{return tok!==voiceTok9}
 }
 const speechBefore90=sayYati9,phoneBefore90=tts9;
 sayYati9=async function(t,opt,tok){
  if(has90(t)&&await try90(t,opt,tok))return true;
  return tok!==voiceTok9||speechBefore90(t,opt,tok);
 };
 tts9=async function(l,t,v,opt){
  const tok=voiceTok9;
  if(l==='ms'&&has90(t)&&await try90(t,opt,tok))return true;
  return tok!==voiceTok9||phoneBefore90(l,t,v,opt);
 };
 // Keep the corresponding established English reward lines available offline.
 const bm=(arr,i,t)=>{if(typeof arr[i]==='string'&&arr[i].includes('|'))arr[i]=t+'|'+arr[i].split('|')[1]};
 bm(PRAISE9,0,'Tahniah, anda bijak.');
 bm(PRAISE9,4,'Bagus! Teruskan usaha!');
 bm(RETRY9,1,'Hampir betul! Cuba lagi.');
 bm(RETRY9,3,'Bagus mencuba. Lihat dan cuba lagi.');
 bm(FIN9,0,'Tahniah! Awak sudah berjaya!');
 bm(FIN9,1,'Hebatnya! Awak memang juara!');
})();
