// Parent-only status: genuine local availability and approximate browser quota.
function mb50(n){return (n/1048576).toFixed(1)+' MiB'}
async function updateStorage50(){
 const root=document.getElementById('storage50');if(!root)return;
 const report=root.querySelector('.report50'),quota=root.querySelector('.quota50'),r=offlineReport50;
 report.textContent=r?T('Pakej: ','Package: ')+mb50(r.totalBytes)+' · '+(r.totalFiles-r.missingFiles)+' / '+r.totalFiles+' '+T('fail tersedia','files available')+(r.missingFiles?' · '+T('Belum disimpan: ','Not saved: ')+mb50(r.missingBytes):''):T('Menunggu semakan fail versi semasa.','Waiting for the current release file check.');
 try{
  const q=await navigator.storage?.estimate?.();
  if(!root.isConnected)return;
  quota.textContent=q&&Number.isFinite(q.quota)&&Number.isFinite(q.usage)?T('Anggaran penggunaan / had storan laman: ','Estimated site usage / storage quota: ')+mb50(q.usage)+' / '+mb50(q.quota)+'. '+T('Had pelayar bukan ruang kosong peranti.','Browser quota is not device free space.'):T('Anggaran had storan tidak tersedia pada pelayar ini.','Storage quota estimate is unavailable on this browser.');
 }catch{if(root.isConnected)quota.textContent=T('Anggaran storan tidak tersedia.','Storage estimate unavailable.')}
}
const installBefore50=installPage;
installPage=function(){
 setTimeout(updateStorage50,0);
 return installBefore50()+'<section class="panel install" id="storage50" aria-labelledby="storage50title"><h2 id="storage50title">'+T('Semakan storan offline','Offline storage check')+'</h2><p class="report50" role="status">'+T('Sedang menyemak…','Checking…')+'</p><p class="quota50"></p><p>'+T('Jika fail belum lengkap, cuba lagi apabila online. Pembaikan membuang salinan fail yang sama. Jika ruang masih tidak cukup dan Internet tersedia, fail suara atau media versi lama yang telah diganti dan disahkan boleh dibuang. Profil, sejarah dan markah anak tidak dipadamkan.','If files are incomplete, retry while online. Repair removes byte-identical duplicates. If storage is still insufficient and the network is available, obsolete audio or media with verified replacements may be removed. Profiles, history and scores are not deleted.')+'</p><button type="button" class="btn" onclick="updateStorage50()">'+T('Semak storan','Check storage')+'</button></section>'
};
const showBefore50=show11;
show11=function(){showBefore50();if(screen==='install')updateStorage50()};
