// Warm at most one art pack while the child chooses a game. No blocking of navigation,
// no remote images, and no additional persistent storage. Reuse normal service-worker URLs.
const warm92Packs={pack10:['pack84-scene.webp','pack84-correct.webp','pack84-wrong.webp'],bentukCari:['shape85-scene.webp','shape85-correct.webp','shape85-wrong.webp'],sense14:['sense86-scene.webp','sense86-correct.webp','sense86-wrong.webp'],float:['float89-scene.webp','float89-correct.webp','float89-wrong.webp'],jam:['clock91-scenes-a.webp','clock91-scenes-b.webp'],kerjaSiapa:['kerja93-scene.webp','kerja93-correct.webp','kerja93-wrong.webp']};
let warm92Current=null,warm92Images=[],warm92Generation=0;
function warm92Start(id){
 if(quality15||typeof Image==='undefined'||document.hidden)return;
 const urls=(warm92Packs[id]||[]).map(p=>'./'+p).filter(p=>OFFLINE_ASSETS.includes(p));
 if(!urls.length||warm92Current===id)return;
 warm92Current=id;warm92Images=[];const generation=++warm92Generation;
 for(const src of urls){
  const img=new Image();img.decoding='async';img.src=src;warm92Images.push(img);
  // A failed prefetch can be retried next time. An asset's own offline fallback remains in charge.
  const failed=()=>{if(generation===warm92Generation)warm92Current=null};
  if(typeof img.decode==='function')img.decode().catch(failed);else img.addEventListener('error',failed,{once:true});
 }
}
function warm92Menu(cat){
 if(cat===true||quality15)return;
 const item=catalog16.find(m=>m.cat===cat&&m.min<=age()&&warm92Packs[m.id]?.some(p=>OFFLINE_ASSETS.includes('./'+p)));
 if(item){const id=item.id;const idle=()=>{if(screen==='hub'&&menu16===cat)warm92Start(id)};if(typeof requestIdleCallback==='function')requestIdleCallback(idle,{timeout:350});else setTimeout(idle,100)}
}
const warm92BeforeMenu=warmMenu17;warmMenu17=function(cat){warm92BeforeMenu(cat);warm92Menu(cat)};
const warm92BeforeBegin=begin17;begin17=function(id,...args){warm92Start(id);return warm92BeforeBegin(id,...args)};
// A touch or keyboard focus gives the chosen pack priority even before the click dispatches.
function warm92Candidate(e){const b=e.target?.closest?.('button.game9');if(!b)return;const raw=b.getAttribute('onclick')||'';const id=Object.keys(warm92Packs).find(k=>raw.includes("'"+k+"'")||raw.includes('"'+k+'"'));if(id)warm92Start(id)}
document.addEventListener('pointerdown',warm92Candidate,{passive:true,capture:true});
document.addEventListener('focusin',warm92Candidate,{passive:true,capture:true});
