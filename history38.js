// Opt-in family history (all three profile slots, existing random family key).
// Keep local history authoritative while offline. Never replace, reset, or
// remove previously solved facts when a different device responds.
const historyURL38=scoreURL8.replace(/\/stars$/,'/history'),optKey38='family-history38';
const historyKeys38=/^facts20\.([012])\.((?:ms|en)\.[a-zA-Z0-9:_+.-]{1,64})$/;
let historyPhase38='off',historyBusy38=false,historyDirty38=false,historyTimer38;
const enabled38=()=>!quality15&&get17(optKey38,false)===true;
const historyMessage38=()=>{
 if(!enabled38())return T('Rekod soalan: peranti ini sahaja.','Question history: this device only.');
 if(!navigator.onLine)return T('Rekod di peranti. Akan disegerakkan apabila online.','History saved here. Syncs when online.');
 if(historyPhase38==='done')return T('Rekod soalan disegerakkan.','Question history synced.');
 if(historyPhase38==='storage')return T('Ruang simpanan tidak cukup. Rekod awan belum dipulihkan sepenuhnya.','Device storage is full. Cloud history not fully restored.');
 if(historyPhase38==='retry')return T('Akan cuba segerakkan semula.','History sync will retry.');
 return T('Menyegerakkan rekod soalan…','Syncing question history…')
};
function historyStatus38(s){historyPhase38=s;document.querySelectorAll('.history38').forEach(el=>el.textContent=historyMessage38())}
function checkMap38(map){return map&&typeof map==='object'&&!Array.isArray(map)&&Object.entries(map).every(([key,s])=>historyKeys38.test('facts20.0.'+key)&&typeof s==='string'&&s.length%4===0)}
function localPacked38(key){
 const raw=localStorage.getItem(key)||'',cached=cache17.get(key)||[];
 return [...new Set([...readMarks19(raw),...cached])].map(packId19).join('')
}
function snapshot38(profile){
 const keys=new Set([...cache17.keys(),...Array.from({length:localStorage.length},(_,i)=>localStorage.key(i))]);
 const marks={};for(const key of keys){const m=historyKeys38.exec(key);if(m&&Number(m[1])===profile){const raw=localPacked38(key);if(raw)marks[m[2]]=raw}}
 return marks
}
function queueHistory38(delay=4500){
 if(!enabled38())return;
 historyDirty38=true;
 clearTimeout(historyTimer38);historyTimer38=setTimeout(()=>syncHistory38(),delay)
}
async function syncHistory38(){
 if(!enabled38()||!sync8||!navigator.onLine||historyBusy38)return;
 const {code,id}=sync8;historyBusy38=true;historyDirty38=false;historyStatus38('pending');
 try{
  for(let profile=0;profile<3;profile++){
   if(!enabled38()||sync8?.code!==code||sync8?.id!==id)return;
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),25000);
   let result;
   try{result=await fetch(historyURL38,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({code,id,profile,marks:snapshot38(profile)})});if(!result.ok)throw Error('network');result=await result.json()}finally{clearTimeout(timer)}
   if(!checkMap38(result.marks))throw Error('response');
   if(!enabled38()||sync8?.code!==code||sync8?.id!==id)return;
   for(const [key,s] of Object.entries(result.marks)){
    const k='facts20.'+profile+'.'+key,raw=localPacked38(k),combined=[...new Set([...readMarks19(raw),...readMarks19(s)])],packed=combined.map(packId19).join('');
    try{if(packed!==localStorage.getItem(k))localStorage.setItem(k,packed)}catch{cache17.set(k,combined);throw Error('storage')}
    cache17.set(k,combined);
   }
  }
  historyStatus38('done');
 }catch(e){historyStatus38(e.message==='storage'?'storage':'retry')}
 finally{historyBusy38=false;if(historyDirty38)queueHistory38(1500)}
}
const savedKeep38=keep20;
keep20=function(id,h){savedKeep38(id,h);queueHistory38()};
const savedSend38=send8;
send8=async function(join){
 await savedSend38(join);
 if(enabled38()&&(phase8==='done'||phase8==='pending'))queueHistory38(500);
};
function toggleHistory38(on){
 if(!parentOK)return;
 if(on&&!confirm(T('Kongsi kod soalan yang telah dijawab bagi ketiga-tiga profil melalui kod keluarga? Pastikan turutan anak sama pada semua peranti.','Sync solved-question codes for all three profiles using the family code? Keep profile order the same on all devices.'))){render();return}
 store17(optKey38,!!on);clearTimeout(historyTimer38);historyStatus38(on?'pending':'off');render();if(on){send8();queueHistory38(1000)}
}
const parentBefore38=parentsPage;
parentsPage=function(){
 let h=parentBefore38();
 h=h.replace('Hanya bintang dikongsi.','Bintang dikongsi.').replace('Only stars sync.','Stars sync.');
 return h+'<section class="panel cloud8"><h2>'+T('Elak soalan berulang pada peranti lain','Avoid repeated questions on other devices')+'</h2><div class="history38" role="status">'+historyMessage38()+'</div><p>'+T('Sambungkan kod keluarga yang sama dan hidupkan pilihan ini pada setiap peranti. Kod rekod soalan (bukan nama, umur atau teks jawapan) disimpan dalam awan. Mematikan pilihan menghentikan penyegerakan pada peranti ini; rekod yang telah disegerakkan kekal. Jika dua peranti digunakan serentak ketika offline, soalan mungkin bertindih sehingga internet kembali.','Pair using the same family code and enable this on each device. Question history codes (not names, ages or answer text) are stored in the cloud. Disabling stops syncing on this device; previously synced records remain. Simultaneous offline devices may overlap until they reconnect.')+'</p><label class="enrich34"><input type="checkbox" '+(enabled38()?'checked':'')+' onchange="toggleHistory38(this.checked)"><span>'+T('Segerakkan rekod soalan keluarga','Sync family question history')+'</span></label>'+(enabled38()?'<button class="secondary" onclick="syncHistory38()">'+T('Segerakkan rekod sekarang','Sync history now')+'</button>':'')+'</section>'
};
