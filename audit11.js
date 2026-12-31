// Isolated test page. No profile database, score synchronisation or local saves.
(()=>{
const out=$('result'),log=s=>out.textContent+=s+'\n',wait=ms=>new Promise(r=>setTimeout(r,ms));
save=flushTime=award=ding9=ding5=wait9=boom9=tune9=preFoto9=()=>{};
let missed=new Set,spoken=new Set;
say9=async list=>{for(let v of [].concat(list||[])){
 if(typeof v!=='string')continue;
 let t=v.split('|')[1];if(state.lang==='en'&&t){spoken.add(t);if(!CLIPS9.en[t]&&!dailyClips[t])missed.add(t)}
}return true};
win9=(c,v)=>{say9(v);game.testPass=true};
function point(el,x,y){let v=new DOMPoint(x,y).matrixTransform(el.getScreenCTM());return {clientX:v.x,clientY:v.y}}
function solve(id){
 start9(id);let g=game;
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
 state=defaults();state.lang=lang;p().age=a;
 function check(id,f){ids.add(id);all++;game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};try{f()}catch(e){errors.push(id+' '+lang+a+' '+e.message.slice(0,85))}}
 for(let m of MODS9)for(let g of m.games||[])if(g[4]<=a)check(g[0],()=>solve(g[0]));
 check('jig',()=>solve('jig'));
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
 STORIES9.forEach((s,i)=>check('book'+i,()=>{story9(i);s.pages.forEach((pg,j)=>{game.pg=j;render();document.querySelectorAll('#words9 button').forEach(e=>e.click())})}));
 THEMES9.forEach((t,i)=>t[1].forEach((v,j)=>check('paint'+i+'-'+j,()=>{paint9(i,j);let ln=$('ln9'),r=ln.getBoundingClientRect();game.tool='brush';ln.setPointerCapture=()=>{};ln.onpointerdown({clientX:r.left+30,clientY:r.top+30});if(!game.strokes)throw Error('brush')})))
 }
 out.textContent=lang+' '+a+' · '+all+' / '+errors.length;await wait(15)
 }
 log(' · '+ids.size+' activities');log(errors.length+' errors '+[...new Set(errors.map(e=>e.replace(/ (en|ms)\d+ /,' ')))].slice(0,22).join('; '));log(spoken.size+' speech · missing '+JSON.stringify([...missed].slice(0,30)));log('END');$('app').replaceChildren();$('run').disabled=false
};
$('testaudio').onclick=async()=>{
 out.textContent='';let A=new AudioContext();await A.resume();
 try{
 let count=0;
 for(let [file,map] of [['voice9-en.bin',CLIPS9.en],['daily.bin',dailyClips]]){
 let buf=await(await fetch(file)).arrayBuffer();let bad=[];
 for(let [name,[o,l]] of Object.entries(map)){try{let clip=await A.decodeAudioData(buf.slice(o,o+l));if(!clip.duration)throw Error();count++}catch{bad.push(name)}}
 log(file+' '+count+' · errors '+JSON.stringify(bad.slice(0,8)))
 }
 for(let file of OFFLINE_ASSETS.filter(f=>/\.mp3$/.test(f)&&!f.includes('music'))){try{await A.decodeAudioData(await(await fetch(file)).arrayBuffer());count++}catch{log('error '+file)}}
 log('Decoded '+count);
 let worker=await yatiKerja9();for(let word of ['Selamat pagi.','Alif','ba','Kemas beg ikut gambar.']){let x=await worker.speak(word);let a=await A.decodeAudioData(await x.blob.arrayBuffer());log(word+' '+a.duration.toFixed(2))}
 }catch(e){log('Error '+e.message)}finally{await A.close();log('END')}
};
})();
