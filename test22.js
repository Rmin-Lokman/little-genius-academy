// Isolated test page. No profile database, score synchronisation or local saves.
(()=>{
const out=$('result'),log=s=>out.textContent+=s+'\n',wait=ms=>new Promise(r=>setTimeout(r,ms));
save=flushTime=award=ding9=ding5=wait9=boom9=tune9=preFoto9=()=>{};
let timings=[];let wide=new Set,high=new Set,missed=new Set,spoken=new Set;
say9=async list=>{for(let v of [].concat(list||[])){
 if(typeof v!=='string')continue;
 let t=v.split('|')[1];if(state.lang==='en'&&t){spoken.add(t);if(!bundle23[t]&&!voiceMap22[t]&&!CLIPS9.en[t]&&!dailyClips[t]&&!readingMap13[t]&&!spatial57English.has(t)&&!colour58English.has(t)&&!pack59English.has(t)&&!young60English.has(t)&&!crayon132English.has(t)&&!body131English.has(t)&&!match128English.has(t)&&!lantern127English.has(t)&&!sense124English.has(t)&&!save123English.has(t)&&!kitchen122English.has(t)&&!work121English.has(t)&&!route119English.has(t)&&!pattern117English.has(t)&&!ride114English.has(t)&&!plant111English.has(t)&&!odd110English.has(t)&&!shadow109English.has(t)&&!twin108English.has(t)&&!missing107English.has(t)&&!help105English.has(t)&&!train102English.has(t)&&!pay101English.has(t)&&!listen100English.has(t)&&!pair99English.has(t)&&!box98English.has(t)&&!count97English.has(t)&&!weather96English.has(t)&&!animal95English.has(t)&&!eja94English.has(t)&&!kerja93English.has(t)&&!clock91English.has(t)&&!float89English.has(t)&&!sense86English.has(t)&&!shape85English.has(t)&&!pack84English.has(t)&&!science83English.has(t)&&!pop80English.has(t)&&!paint79English.has(t)&&!foot78English.has(t)&&!wau77English.has(t)&&!jar76English.has(t)&&!body75English.has(t)&&!sense74English.has(t)&&!blocks73English.has(t)&&!shape72English.has(t)&&!solid71English.has(t)&&!memory70English.has(t)&&!maze69English.has(t)&&!puzzle68English.has(t)&&!draw63English.has(t)&&!science65English.has(t)&&!body64English.has(t)&&!shape62English.has(t)&&!colour61English.has(t))missed.add(t)}
}return true};
win9=(c,v)=>{say9(v);game.testPass=true};
function point(el,x,y){let v=new DOMPoint(x,y).matrixTransform(el.getScreenCTM());return {clientX:v.x,clientY:v.y}}
function clock91TestDemo(){let q=game.current17;for(let i=0;i<18&&!game.testPass&&game.current17===q;i++){const el=ctx9.demo()[0];if(!el||!el.isConnected)throw Error('clock demo');el.click()}}
function solve(id){
 start9(id);let g=game;if(id==='abcTulis'&&age()%2===0)document.querySelector('[data-tr=lo]').click();
 if(g.mode==='k9'&&ctx9){
 let r=ctx9.b.getBoundingClientRect();
 if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)wide.add(id);
 if(ctx9.b.querySelector('[data-v]')&&r.height>innerHeight)high.add(id)
 }
 if(g.mode==='learn'){for(let i=0;i<g.items.length;i++){g.index=i;render();if(!$('app').textContent.trim())throw Error('card')}return}
 if(g.mode==='studio'){planet7(1);return}
 if(id==='faunaKenal'){for(let key of Object.keys(FAUNA9)){v9.cat=key;g.testPass=false;render();for(let i=0;!g.testPass&&i<110;i++)$('nx9').click();if(!g.testPass)throw Error(key)}return}
 if(['planet','scale'].includes(g.eng)){for(let i=0;i<PLANETS9.length;i++)document.querySelector('.strip9 [data-j="'+i+'"]').click();return}
 for(let k=0;k<125&&!g.testPass;k++){
 let c=ctx9;c.miss=2;
 if(g.eng==='trace'){let sv=$('tr9'),path=$('ink9').lastElementChild;sv.setPointerCapture=()=>{};for(let n=0;n<path.getTotalLength()+2&&!g.testPass&&path===$('ink9').lastElementChild;n+=2){
 let p=path.getPointAtLength(n);sv[n?'onpointermove':'onpointerdown'](point(sv,p.x,p.y))}
 }else if(g.eng==='bodytap'){c.demo();let r=c.b.querySelector('.ring9'),sv=r.ownerSVGElement;sv.onclick(point(sv,+r.getAttribute('cx'),+r.getAttribute('cy')))}
 else{let pair=c.demo?.();if(!pair?.[0])throw Error('no hint '+k);for(let e of pair)if(e&&e.isConnected&&!g.testPass)e.click()}
 }
 if(!g.testPass)throw Error('unfinished '+g.eng)
}
$('run').onclick=async()=>{
 $('run').disabled=true;out.textContent='';let errors=[],all=0,ids=new Set;
 for(let lang of ['ms','en'])for(let a of [2,3,4,5,6,7,8,9,10]){
 state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,true);store17('enrich36.'+active,true);
 function check(id,f){ids.add(id);all++;game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};try{f()}catch(e){errors.push(id+' '+lang+a+' '+e.message.slice(0,85))}}
 for(let m of MODS9)for(let g of m.games||[])if(g[4]<=a)check(g[0],()=>solve(g[0]));
 check('jig',()=>solve('jig'));
 for(let m of catalog16)if(m.min<=a)check('mission-'+m.id,()=>{
  // Each age/language regression starts independently for the deliberately small reviewed banks.
  // The separate young60 layout test explicitly verifies consumed history and exhaustion.
  if((((((((((((((((((((((((((((((((((((((((((((((((young60limited(m.id,a)||crayon132limited(m.id))||body131limited(m.id))||match128limited(m.id))||lantern127limited(m.id))||sense124limited(m.id))||save123limited(m.id))||kitchen122limited(m.id))||work121limited(m.id))||route119limited(m.id))||pattern117limited(m.id))||ride114limited(m.id))||plant111limited(m.id))||odd110limited(m.id))||shadow109limited(m.id))||twin108limited(m.id))||missing107limited(m.id))||help105limited(m.id))||train102limited(m.id))||pay101limited(m.id))||listen100limited(m.id))||pair99limited(m.id))||box98limited(m.id))||count97limited(m.id))||weather96limited(m.id))||kerja93limited(m.id))||clock91limited(m.id))||float89limited(m.id))||sense86limited(m.id))||shape85limited(m.id))||pack84limited(m.id))||science83limited(m.id))||pop80limited(m.id))||paint79limited(m.id))||foot78limited(m.id))||wau77limited(m.id))||jar76limited(m.id))||body75limited(m.id))||sense74limited(m.id))||blocks73limited(m.id))||shape72limited(m.id))||solid71limited(m.id))||memory70limited(m.id))||puzzle68limited(m.id))||draw63limited(m.id,a))||science65limited(m.id,a))||body64limited(m.id,a))||shape62limited(m.id,a))||colour61limited(m.id))keep20(m.id,[]);
  let now=performance.now();begin16(m.id);timings.push(performance.now()-now);
  if(m.id==='eja'||m.id==='post14'){
   const template=document.createElement('template');
   for(const q of game.bank16){if(q.duo)continue;
    template.innerHTML=q.cue;
    const word=template.content.textContent.replace('_',q.right);
    if(word!==tx9(q.voice[0]).toUpperCase())throw Error('spelling '+word);
   }
  }
  for(let t=0;t<(m.id==="memory"?20:(m.id==="maze"?26:(puzzle68limited(m.id)?20:box98limited(m.id)?40:pay101limited(m.id)?40:train102limited(m.id)?24:12)))&&!game.testPass;t++){
   let el=ctx9.demo()[0];if(!el)throw Error('no choice');
   if(t===0){let wrong=[...document.querySelectorAll('.answer16')].find(x=>x!==el&&(m.id!=='eja'||x.textContent!==el.textContent));if(wrong){wrong.click();if(ctx9.miss!==1||game.testPass)throw Error('wrong accepted')}}
   if(document.documentElement.scrollWidth>innerWidth+2){wide.add(m.id);if(m.id==='bentukLukis')(window.draw63Wide??=[]).push(JSON.stringify({lang,a,w:innerWidth,sw:document.documentElement.scrollWidth,boxes:[...document.querySelectorAll('.draw63stage,.draw63layout,.draw63picture,.draw63board,.draw63dot,.play9,.k9,.ask9')].map(e=>{const r=e.getBoundingClientRect();return [e.className,r.left,r.right,r.width,e.scrollWidth,e.clientWidth]})}))}
   if(ctx9.b.querySelector('.choices16').getBoundingClientRect().bottom-document.querySelector('.play9').getBoundingClientRect().top>innerHeight+10)high.add(m.id);
   if(game.current17?.clock91?.mode==='set'){clock91TestDemo()}else if(game.current17?.share47){for(const e of ctx9.demo())if(e?.isConnected&&!game.testPass)e.click()}else el.click()
  }
  if(!game.testPass)throw Error('unfinished')
 });
 for(let m of catalog16)if(m.min<=a)check('fresh-'+m.id,()=>{
  if((((((((((((((((((((((((((((((((((((((((((((((((young60limited(m.id,a)||crayon132limited(m.id))||body131limited(m.id))||match128limited(m.id))||lantern127limited(m.id))||sense124limited(m.id))||save123limited(m.id))||kitchen122limited(m.id))||work121limited(m.id))||route119limited(m.id))||pattern117limited(m.id))||ride114limited(m.id))||plant111limited(m.id))||odd110limited(m.id))||shadow109limited(m.id))||twin108limited(m.id))||missing107limited(m.id))||help105limited(m.id))||train102limited(m.id))||pay101limited(m.id))||listen100limited(m.id))||pair99limited(m.id))||box98limited(m.id))||count97limited(m.id))||weather96limited(m.id))||kerja93limited(m.id))||clock91limited(m.id))||float89limited(m.id))||sense86limited(m.id))||shape85limited(m.id))||pack84limited(m.id))||science83limited(m.id))||pop80limited(m.id))||paint79limited(m.id))||foot78limited(m.id))||wau77limited(m.id))||jar76limited(m.id))||body75limited(m.id))||sense74limited(m.id))||blocks73limited(m.id))||shape72limited(m.id))||solid71limited(m.id))||memory70limited(m.id))||puzzle68limited(m.id))||draw63limited(m.id,a))||science65limited(m.id,a))||body64limited(m.id,a))||shape62limited(m.id,a))||colour61limited(m.id))keep20(m.id,[]);
  five19=true;begin17(m.id,true);
  if(game.n!==Math.min(5,game.total17-game.at16)||game.bank16.some(q=>q.duo)||game.total17<(m.id==='pack10'?pack59rows.filter(r=>r[0]<=a).length:((((((((((((((((((((((((((((((((((((((((((((((((young60limited(m.id,a)||crayon132limited(m.id))||body131limited(m.id))||match128limited(m.id))||lantern127limited(m.id))||sense124limited(m.id))||save123limited(m.id))||kitchen122limited(m.id))||work121limited(m.id))||route119limited(m.id))||pattern117limited(m.id))||ride114limited(m.id))||plant111limited(m.id))||odd110limited(m.id))||shadow109limited(m.id))||twin108limited(m.id))||missing107limited(m.id))||help105limited(m.id))||train102limited(m.id))||pay101limited(m.id))||listen100limited(m.id))||pair99limited(m.id))||box98limited(m.id))||count97limited(m.id))||weather96limited(m.id))||kerja93limited(m.id))||clock91limited(m.id))||float89limited(m.id))||sense86limited(m.id))||shape85limited(m.id))||pack84limited(m.id))||science83limited(m.id))||pop80limited(m.id))||paint79limited(m.id))||foot78limited(m.id))||wau77limited(m.id))||jar76limited(m.id))||body75limited(m.id))||sense74limited(m.id))||blocks73limited(m.id))||shape72limited(m.id))||solid71limited(m.id))||memory70limited(m.id))||puzzle68limited(m.id))||draw63limited(m.id,a))||science65limited(m.id,a))||body64limited(m.id,a))||shape62limited(m.id,a))||colour61limited(m.id))?1:500))throw Error('length');
  if(m.id==='pack10'&&game.bank16.some(q=>q.type==='pack1028'))throw Error('old list permutations');
  const artwork33=game.bank16.some(q=>q.art33&&q.extra21);
  const at=game.bank16.findIndex(q=>artwork33?q.art33&&q.extra21:modes26[m.id]?.startsWith('colour')?q.art32!==undefined:m.id==='numTulis'&&a===10?q.trace24===358:organGames30.has(m.id)?q.observation30>=500&&q.observation30<600:field29.has(m.id)?q.logic26?.kind==='field29':q.play28||q.real27||q.rule27||q.geom27||q.motor27||q.logic26||q.job23!==undefined||(!modes26[m.id]&&q.extra21));
  if(at>=0&&!game.bank16[at]?.draw63&&!game.bank16[at]?.puzzle68&&!game.bank16[at]?.maze69&&!game.bank16[at]?.memory70&&!game.bank16[at]?.solid71&&!game.bank16[at]?.shape72&&!game.bank16[at]?.blocks73&&!game.bank16[at]?.sense74&&!game.bank16[at]?.body75&&!game.bank16[at]?.jar76&&!game.bank16[at]?.wau77&&!game.bank16[at]?.foot78&&!game.bank16[at]?.paint79&&!game.bank16[at]?.pop80&&!game.bank16[at]?.science83&&!game.bank16[at]?.pack84&&!game.bank16[at]?.shape85&&!game.bank16[at]?.sense86&&!game.bank16[at]?.float89&&!game.bank16[at]?.clock91&&!game.bank16[at]?.kerja93&&!game.bank16[at]?.weather96&&!game.bank16[at]?.count97&&!game.bank16[at]?.box98&&!game.bank16[at]?.pair99&&!game.bank16[at]?.listen100&&!game.bank16[at]?.pay101&&!game.bank16[at]?.train102&&!game.bank16[at]?.help105&&!game.bank16[at]?.missing107&&!game.bank16[at]?.twin108&&!game.bank16[at]?.shadow109&&!game.bank16[at]?.odd110&&!game.bank16[at]?.plant111&&!game.bank16[at]?.ride114&&!game.bank16[at]?.pattern117&&!game.bank16[at]?.route119&&!game.bank16[at]?.work121&&!game.bank16[at]?.kitchen122&&!game.bank16[at]?.save123&&!game.bank16[at]?.sense124&&!game.bank16[at]?.lantern127&&!game.bank16[at]?.match128&&!game.bank16[at]?.body131&&!game.bank16[at]?.crayon132){
   let target=game.bank16.splice(at,1)[0];game.bank16.unshift(target);game.part16=null;render();
   if(document.documentElement.scrollWidth>innerWidth+2)wide.add(m.id+'-new');
   if(ctx9.b.querySelector('.choices16').getBoundingClientRect().bottom-document.querySelector('.play9').getBoundingClientRect().top>innerHeight+10)high.add(m.id+'-new');
   if(!game.current17.extra21)throw Error('wrong set');
   if(game.current17.art32!==undefined||game.current17.art33){
    const img=ctx9.b.querySelector('.art32');
    if(!img||img.getBoundingClientRect().width<45)throw Error('colour illustration unavailable');
   }
   if(spatial31(game.current17)||animals31(game.current17).length){
    const controls=ctx9.b.querySelectorAll('.steps31 button');
    if(controls.length!==(spatial31(game.current17)?2:1))throw Error('clue count');
    for(const button of controls){button.click();if(!button.classList.contains('active31')||game.testPass)throw Error('clue action')}
   }
   if(game.current17.share47){
    const [source]=ctx9.demo(),wrong=[...ctx9.b.querySelectorAll('.share47plate')].find(el=>el.dataset.t!==source.dataset.v&&Number(el.querySelector('.share47number').textContent)>=game.current17.share47.size);
    if(wrong){source.click();wrong.click();if(ctx9.miss!==1||game.testPass)throw Error('wrong accepted')}
   }else{
    let el=ctx9.demo()[0],wrong=[...document.querySelectorAll('.answer16')].find(x=>x!==el);
    if(!wrong)throw Error('no wrong choice');
    wrong.click();if(ctx9.miss!==1||game.testPass)throw Error('wrong accepted');
   }
  }
  if(game.current17?.type==='draw23'||game.current17?.trace24){
   const before=game.at16,svg=ctx9.b.querySelector('.cue16 svg.design21,.cue16 svg.digit24');
   if(!svg||!svg.querySelector('circle'))throw Error('dots');
   svg.setPointerCapture=()=>{};
   for(const dot of Array.from(svg.querySelectorAll("circle"))){
    const e={...point(svg,+dot.getAttribute('cx'),+dot.getAttribute('cy')),pointerId:5,stopPropagation(){}};
    svg.onpointerdown(e);svg.onpointermove(e);if(game.testPass)break
   }
   if(!game.testPass&&game.at16===before)throw Error('trace');
  }
  if(game.current17?.path21&&m.id!=='maze')throw Error('trail');
  let q=game.current17;
  if(!q||!ctx9.voice.length)throw Error('voice');
  if(!Array.from(ctx9.b.querySelectorAll('.answer16')).every(el=>el.hear17?.length))throw Error('option audio');
  let key=signature17(m,q);
  for(let i=0;i<(m.id==="memory"?20:(m.id==="maze"?26:(puzzle68limited(m.id)?20:box98limited(m.id)?40:pay101limited(m.id)?40:train102limited(m.id)?24:12)))&&!game.testPass;i++){const pair=ctx9.demo();if(game.current17?.clock91?.mode==='set'){clock91TestDemo()}else if(game.current17?.share47){for(const e of pair)if(e?.isConnected&&!game.testPass)e.click()}else pair[0].click()}
  if(!game.testPass)throw Error('pass');
  let d=initDeck17(m,true);if(d.bank16.some(x=>signature17(m,x)===key))throw Error('repeat');
 });
 for(let id of KEEP9)if(games7[id].min<=a)check(id,()=>{
 v9.old=true;play7(id);let g=game;
 if(g.mode==='trail')g.path.slice(1).forEach(step5);
 else if(g.mode==='memory'){for(let x of new Set(g.cards))g.cards.forEach((v,i)=>{if(x===v)flip(i)});if(g.matched.length===g.cards.length)return}
 else if(g.a.mode==='feed'){for(let i=0;i<g.q.goal;i++)select7(i)}
 else if(g.q.parts)g.q.parts.forEach((v,i)=>{select7(g.q.opts.indexOf(v));target7(i)});
 else select7(g.q.ans);
 if(!g.answered&&!g.finished)throw Error(g.mode)
 });
 if(a===6){
 STORIES9.forEach((s,i)=>check('book'+i,()=>{story9(i);s.pages.forEach((pg,j)=>{game.pg=j;render();let btn=document.querySelector('.options13 [data-right=true]');if(btn){document.querySelector('.options13 [data-right=false]').click();btn.click();if(!btn.disabled)throw Error('answer')}else if(pg.k&&!['view','tell'].includes(pg.k))throw Error(pg.k);if(document.documentElement.scrollWidth>innerWidth+5)wide.add('page'+j);document.querySelectorAll('#words9 button').forEach(e=>e.click())})}));
 THEMES9.forEach((t,i)=>t[1].forEach((v,j)=>check('paint'+i+'-'+j,()=>{paint9(i,j);let ln=$('ln9'),r=ln.getBoundingClientRect();game.tool='brush';ln.setPointerCapture=()=>{};ln.onpointerdown({clientX:r.left+30,clientY:r.top+30});if(!game.strokes)throw Error('brush')})))
 }
 out.textContent=lang+' '+a+' · '+all+' / '+errors.length;await wait(15)
 }
 // Check the default age-limited deck and the parental enrichment toggle without
 // touching any real profile. Every numeric card in the basic deck must fit the cap.
 for(const lang of ['ms','en'])for(let a=2;a<=7;a++){
  state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);
  for(const m of catalog16.filter(m=>m.min<=a&&mathGames34.has(m.id))){
   try{
    keep20(m.id,[]);const bank=pool20(m),deck=book19(m),expected=bank.filter(q=>appropriate34(m,q,a)).length;
    if(deck.bank16.length!==expected||deck.total17!==expected||!expected)throw Error('age deck');
    if(expected<bank.length){
     game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
     if(!game||game.total17!==expected||!appropriate34(m,game.current17,a))throw Error('age play');
     let key=identity17(m,game.current17);
     if(game.current17.share47){
      // A share47 answer needs multiple transfers. A source tap is not a
      // completed question and must not add a history record.
      for(let move=0;move<12&&!game.testPass;move++){
       const [source,dest]=ctx9.demo();if(!source||!dest)throw Error('age share move');source.click();dest.click()
      }
      if(!game.testPass)throw Error('age share incomplete');
     }else if(game.current17?.kitchen122){for(let move=0;move<5&&!game.testPass;move++)ctx9.demo()[0].click();if(!game.testPass)throw Error('kitchen order incomplete')}else ctx9.demo()[0].click();
     if(book19(m).bank16.some(q=>identity17(m,q)===key))throw Error('age repeat');
     store17('mathEnrich34.'+active,true);if(book19(m).total17!==bank.length)throw Error('enrichment');
     store17('mathEnrich34.'+active,false);
    }
   }catch(e){errors.push(m.id+' '+lang+a+' '+e.message)}
   all++;
  }
 }
 log('Age-appropriate and enrichment checks complete');
 log(' · '+ids.size+' activities');log(errors.length+' errors '+[...new Set(errors.map(e=>e.replace(/ (en|ms)\d+ /,' ')))].slice(0,22).join('; '));log(spoken.size+' speech · missing '+JSON.stringify([...missed].slice(0,30)));log('Wide '+[...wide]+' · Tall '+[...high]);timings.sort((x,y)=>x-y);log('Board ms p50/p95/max '+[.5,.95,1].map(p=>timings[Math.floor((timings.length-1)*p)].toFixed(1)).join('/'));log('END');$('app').replaceChildren();$('run').disabled=false
};
$('testaudio').onclick=async()=>{
 out.textContent='';let A=new AudioContext(),worker;await A.resume();
 try{
 release27();worker=await yatiKerja9(true);let count=0;let cache=await caches.open(OFFLINE_CACHE);
 const cached=async file=>{let r=await cache.match(file)||await caches.match(file)||await fetch(file,{headers:{'X-Local-Pack':'1'}});if(!r?.ok)throw Error("not cached "+file);return r.arrayBuffer()};
 const missing=await unavailable21();
 log('Cache '+OFFLINE_ASSETS.length+' · missing '+JSON.stringify(missing.slice(0,4)));
 
 for(let [file,map] of [['daily.bin',dailyClips],['guru18.bin',guru18]]){
  const buf=await cached(file);
  for(const [name,[o,l]] of Object.entries(map)){const clip=await A.decodeAudioData(buf.slice(o,o+l));if(!clip.duration)throw Error('silent '+name);count++}
 }
 let kept=0;
 for(const [name,[part,o,n]] of Object.entries(retained56)){
  const raw=await retainedBytes56(part),a=await A.decodeAudioData(raw.slice(o,o+n));
  if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent '+name);
  kept++;count++
 }
 englishAudio56.clear();
 const engine=await englishModel56();
 const dynamic=[...new Set([...Object.keys(CLIPS9.en),...Object.keys(readingMap13),...Object.keys(bundle23)])].filter(x=>!retained56[x]&&!dailyClips[x]&&!voiceMap22[x]);
 let generated=0;
 for(let i=0;i<100;i++){
  const phrase=dynamic[Math.floor(i*dynamic.length/100)],r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);
  if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent English '+phrase);
  generated++;count++
 }
 let spatialCount=0;for(const phrase of spatial57English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent spatial English '+phrase);spatialCount++}
 log('Spatial English '+spatialCount+' / '+spatial57English.size);
 let colourCount=0;for(const phrase of colour58English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent colour English '+phrase);colourCount++}log('Colour English '+colourCount+' / '+colour58English.size);
 let packCount=0;for(const phrase of pack59English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent pack English '+phrase);packCount++}log('Pack English '+packCount+' / '+pack59English.size);
 let youngCount=0;for(const phrase of young60English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent young English '+phrase);youngCount++}log('Young English '+youngCount+' / '+young60English.size);
 let colour61Count=0;for(const phrase of colour61English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent additional colour English '+phrase);colour61Count++}log('Daily colour English '+colour61Count+' / '+colour61English.size);
 let shapeCount=0;for(const phrase of shape62English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);shapeCount++}log('Shape English '+shapeCount+' / '+shape62English.size);
 let bodyCount=0;for(const phrase of body64English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent body English '+phrase);bodyCount++}log('Body English '+bodyCount+' / '+body64English.size);
 let scienceCount=0;for(const phrase of science65English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent science English '+phrase);scienceCount++}log('Science English '+scienceCount+' / '+science65English.size);
 let drawCount=0;for(const phrase of draw63English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent draw English '+phrase);drawCount++}log('Draw English '+drawCount+' / '+draw63English.size);
 let puzCount=0;for(const phrase of puzzle68English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent puzzle English '+phrase);puzCount++}log('Puzzle English '+puzCount+' / '+puzzle68English.size);
 let mazeCount=0;for(const phrase of maze69English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent maze English '+phrase);mazeCount++}log('Maze English '+mazeCount+' / '+maze69English.size);
 let memoryCount=0;for(const phrase of memory70English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent maze English '+phrase);memoryCount++}log('Memory English '+memoryCount+' / '+memory70English.size);
 let solidCount=0;for(const phrase of solid71English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent solid English '+phrase);solidCount++}log('Solid English '+solidCount+' / '+solid71English.size);
 let geo72Count=0;for(const phrase of shape72English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);geo72Count++}log('Geometry72 English '+geo72Count+' / '+shape72English.size);
 let block73Count=0;for(const phrase of blocks73English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent blocks English '+phrase);block73Count++}log('Blocks73 English '+block73Count+' / '+blocks73English.size);
 let senseCount=0;for(const phrase of sense74English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);senseCount++}log('Sense74 English '+senseCount+' / '+sense74English.size);
 let body75Count=0;for(const phrase of body75English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);body75Count++}log('Body75 English '+body75Count+' / '+body75English.size);
 let jar76Count=0;for(const phrase of jar76English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent jar English '+phrase);jar76Count++}log('Jar76 English '+jar76Count+' / '+jar76English.size);
 let wau77Count=0;for(const phrase of wau77English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent wau English '+phrase);wau77Count++}log('Wau77 English '+wau77Count+' / '+wau77English.size);
 let foot78Count=0;for(const phrase of foot78English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);foot78Count++}log('Foot78 English '+foot78Count+' / '+foot78English.size);
 let paint79Count=0;for(const phrase of paint79English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent paint English '+phrase);paint79Count++}log('Paint79 English '+paint79Count+' / '+paint79English.size);
 let pop80Count=0;for(const phrase of pop80English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);pop80Count++}log('Pop80 English '+pop80Count+' / '+pop80English.size);
 let science83Count=0;for(const phrase of science83English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent science English '+phrase);science83Count++}log('Science83 English '+science83Count+' / '+science83English.size);
 let pack84Count=0;for(const phrase of pack84English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);pack84Count++}log('Pack84 English '+pack84Count+' / '+pack84English.size);
 let shape85Count=0;for(const phrase of shape85English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);shape85Count++}log('Shape85 English '+shape85Count+' / '+shape85English.size);
 let sense86Count=0;for(const phrase of sense86English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);sense86Count++}log('Sense86 English '+sense86Count+' / '+sense86English.size);
 let float89Count=0;for(const phrase of float89English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent float English '+phrase);float89Count++}log('Float89 English '+float89Count+' / '+float89English.size);
 let clock91Count=0;for(const phrase of clock91English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent clock English '+phrase);clock91Count++}log('Clock91 English '+clock91Count+' / '+clock91English.size);
 let kerja93Count=0;for(const phrase of kerja93English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent job English '+phrase);kerja93Count++}log('Kerja93 English '+kerja93Count+' / '+kerja93English.size);
 let eja94Count=0;for(const phrase of eja94English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent spelling clue English '+phrase);eja94Count++}log('Eja94 English '+eja94Count+' / '+eja94English.size);
 let animal95Count=0;for(const phrase of animal95English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent animal listening English '+phrase);animal95Count++}log('Animal95 English '+animal95Count+' / '+animal95English.size);
 let weather96Count=0;for(const phrase of weather96English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent weather English '+phrase);weather96Count++}log('Weather96 English '+weather96Count+' / '+weather96English.size);
 let count97Count=0;for(const phrase of count97English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent counting English '+phrase);count97Count++}log('Count97 English '+count97Count+' / '+count97English.size);
 let box98Count=0;for(const phrase of box98English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent lunch English '+phrase);box98Count++}log('Box98 English '+box98Count+' / '+box98English.size);
 let pair99Count=0;for(const phrase of pair99English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent number matching English '+phrase);pair99Count++}log('Pair99 English '+pair99Count+' / '+pair99English.size);
 let listen100Count=0;for(const phrase of listen100English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent contextual listening English '+phrase);listen100Count++}log('Listen100 English '+listen100Count+' / '+listen100English.size);
 let pay101Count=0;for(const phrase of pay101English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent payment English '+phrase);pay101Count++}log('Pay101 English '+pay101Count+' / '+pay101English.size);
 let train102Count=0;for(const phrase of train102English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent train ordering English '+phrase);train102Count++}log('Train102 English '+train102Count+' / '+train102English.size);
 let help105Count=0;for(const phrase of help105English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent practical help English '+phrase);help105Count++}log('Help105 English '+help105Count+' / '+help105English.size);
 let missing107Count=0;for(const phrase of missing107English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent missing number English '+phrase);missing107Count++}log('Missing107 English '+missing107Count+' / '+missing107English.size);
 let twin108Count=0;for(const phrase of twin108English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);twin108Count++}log('Twin108 English '+twin108Count+' / '+twin108English.size);
 let shadow109Count=0;for(const phrase of shadow109English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);shadow109Count++}log('Shadow109 English '+shadow109Count+' / '+shadow109English.size);
 let odd110Count=0;for(const phrase of odd110English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);odd110Count++}log('Odd110 English '+odd110Count+' / '+odd110English.size);
 let plant111Count=0;for(const phrase of plant111English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);plant111Count++}log('Plant111 English '+plant111Count+' / '+plant111English.size);
 let ride114Count=0;for(const phrase of ride114English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);ride114Count++}log('Ride114 English '+ride114Count+' / '+ride114English.size);
 let pattern117Count=0;for(const phrase of pattern117English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);pattern117Count++}log('Pattern117 English '+pattern117Count+' / '+pattern117English.size);
 let route119Count=0;for(const phrase of route119English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);route119Count++}log('Route119 English '+route119Count+' / '+route119English.size);
 let work121Count=0;for(const phrase of work121English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);work121Count++}log('Work121 English '+work121Count+' / '+work121English.size);
 let kitchen122Count=0;for(const phrase of kitchen122English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent kitchen English '+phrase);kitchen122Count++}log('Kitchen122 English '+kitchen122Count+' / '+kitchen122English.size);
 let save123Count=0;for(const phrase of save123English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent savings English '+phrase);save123Count++}log('Save123 English '+save123Count+' / '+save123English.size);
 let sense124Count=0;for(const phrase of sense124English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent sensory English '+phrase);sense124Count++}log('Sense124 English '+sense124Count+' / '+sense124English.size);
 let lantern127Count=0;for(const phrase of lantern127English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent lantern English '+phrase);lantern127Count++}log('Lantern127 English '+lantern127Count+' / '+lantern127English.size);
 let match128Count=0;for(const phrase of match128English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);match128Count++}log('Match128 English '+match128Count+' / '+match128English.size);
 let body131Count=0;for(const phrase of body131English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);body131Count++}log('Body131 English '+body131Count+' / '+body131English.size);
 let crayon132Count=0;for(const phrase of crayon132English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);crayon132Count++}log('Crayon132 English '+crayon132Count+' / '+crayon132English.size);
 engine.close();
 log('English '+kept+' preserved / '+generated+' generated');
 for(let file of OFFLINE_ASSETS.filter(f=>/\.mp3$/.test(f)&&!f.includes('music'))){try{await A.decodeAudioData(await cached(file));count++}catch{log('error '+file)}}

 let photoCount=0;
 for(let [key,[part,o,n,pic]] of [...allSpecies22.map(row=>[row[0],row[3]]),...Object.entries(voiceMap22)]){
  const raw=await bytes22(part);
  let a=await A.decodeAudioData(raw.slice(o,o+n));if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent '+key);
  count++;
  if(pic){let im=new Image(),url=URL.createObjectURL(new Blob([raw.slice(o+n,o+n+pic)],{type:'image/webp'}));im.src=url;await im.decode();URL.revokeObjectURL(url);photoCount++}
 }
 let cars23=0;for(const [id,,,p,o,n] of angkut23){let d=await raw23(p);let im=new Image(),url=URL.createObjectURL(new Blob([d.slice(o,o+n)],{type:'image/webp'}));im.src=url;await im.decode();URL.revokeObjectURL(url);cars23++}
 log('Decoded '+count+' / photos '+photoCount+' / vehicles '+cars23);
 let words=new Set([...Object.values(U9).filter(t=>typeof t==='string'&&t.includes('|')).map(t=>t.split('|')[0]).filter(Boolean),...Object.values(lines17).concat(itemWords17).map(t=>t.split('|')[0]),...Object.values(prompts16).concat(RETRY9).map(t=>t.split('|')[0]),...PRAISE9.map(t=>t.split('|')[0]),...MODS9.flatMap(m=>(m.games||[]).filter(g=>g[3]==='adventure14').map(g=>g[1])),...JOBS9.map(x=>x.ms),'Selamat pagi.','Alif','ba','ha pedas','ha simpul','Kemas beg ikut gambar.',...MODS9.map(m=>m.hi.split('|')[0]),...SUKU9.flatMap(x=>[x.a,x.b]),...D.jawi.items.map(x=>x[1]),...D.doa.items.map(x=>x[1])]);for(const group of [little27,real27,moves27])for(const row of group.filter((_,i)=>i%33===0))words.add(row[1].split('|')[0]);for(const [,t] of places28)words.add(t.split('|')[0]);for(const [,s] of cases30)words.add(s.split('|')[0]);for(const s of Object.values(say30))words.add(s.split('|')[0]);for(const s of courtesy30)words.add(s.slice(1).split('|')[0]);for(const s of Object.values(cue31))words.add(s.split('|')[0]);for (const line of [...ride55rows.flatMap(row=>row.slice(3)),prompts16.ride55,'Hantar kenderaan|Send the vehicle','Bagus, jom jalan!|Great, off it goes!'])words.add(line.split('|')[0]);for(const text of [...spatial57texts(),...colour58texts(),...pack59texts(),...young60texts(),...crayon132texts(),...body131texts(),...match128texts(),...lantern127texts(),...sense124texts(),...save123texts(),...kitchen122texts(),...work121texts(),...route119texts(),...pattern117texts(),...ride114texts(),...plant111texts(),...odd110texts(),...shadow109texts(),...twin108texts(),...missing107texts(),...help105texts(),...train102texts(),...pay101texts(),...listen100texts(),...pair99texts(),...box98texts(),...count97texts(),...weather96texts(),...animal95texts(),...eja94texts(),...kerja93texts(),...clock91texts(),...float89texts(),...sense86texts(),...shape85texts(),...pack84texts(),...science83texts(),...pop80texts(),...paint79texts(),...foot78texts(),...wau77texts(),...jar76texts(),...body75texts(),...sense74texts(),...blocks73texts(),...shape72texts(),...solid71texts(),...memory70texts(),...maze69texts(),...puzzle68texts(),...draw63texts(),...science65texts(),...body64texts(),...shape62texts(),...colour61texts()])words.add(text.split('|')[0]);words.delete(''); // An English-only token such as |oh has no Malay utterance; English inventory still tests it.
 let samples=0;
 for(let word of words){let x=await worker.speak(normalizeMalay18(word));let a=await A.decodeAudioData(await x.blob.arrayBuffer());if(a.duration<.17||!a.getChannelData(0).some(n=>Math.abs(n)>.001))throw Error('silent '+word);samples++;if(samples%10===0)log(samples+' BM');if(samples===words.size)log('BM '+samples+' / '+words.size)}
 }catch(e){log('Error '+e.message)}finally{worker?.close();release27();await A.close();log('END')}
};
})();
if(window.self===window.top){
 let screens=document.createElement('aside');
 screens.innerHTML='<button id="phone11">375 × 667</button> <button id="pad11">820 × 1080</button><div id="slot11"></div>';
 document.body.insertBefore(screens,document.body.firstChild);
 for(let [k,w,h] of [['phone',375,667],['pad',820,1080]])$(k+'11').onclick=()=>{$('slot11').innerHTML='<iframe title="Test" width="'+w+'" height="'+h+'" src="./test22.html"></iframe>'};
}
