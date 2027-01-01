/* Original, individually reviewed real-life help scenarios. Prior safety bank remains available. */
const help105limited=id=>id==='sos',help105memo=new Map();
const help105hint='Pilih pembantu. Seret atau sentuh gambarnya.|Choose a helper. Drag or tap their picture.';
const help105hear='Dengar pilihan|Listen to the choice',help105again='Dengar semula|Listen again';
const help105good='Syabas! Kamu memilih bantuan yang sesuai.|Well done! You chose the right help.';
const help105retry='Bagus mencuba. Lihat situasi dan cuba lagi.|Good try. Look at the situation and try again.';
const help105art=(i,scene=false)=>'<span class="help105art '+(scene?'help105sceneart':'help105roleart')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const help105choice=i=>'<span class="help105choice">'+help105art(i)+'<b>'+esc(tx9(help105roles[i]))+'</b></span>';
const help105before=pool20;
pool20=function(m){
 if(!help105limited(m.id))return help105before(m);const key=age()+'-'+state.lang;if(help105memo.has(key))return help105memo.get(key);
 const next=help105rows.map((r,i)=>[r,i]).filter(([r])=>r[0]<=age()).map(([[min,tag,correct,wrong,line,why,display],i])=>{
  const ids=[correct,...wrong.slice(0,age()<=4?1:2)],q=card24('help105','help105:help:'+tag,help105art(i,true),[line],ids.map(j=>[help105choice(j),[help105roles[j]]]),0);
  q.fact20='help105:help:'+tag;q.help105={i,min,tag,correct,ids,line,why,display};return q
 });
 // Keep older, unverified safety skills; discard exact legacy wording duplicates.
 const seen=new Set();const older=help105before(m).filter(q=>{const s=JSON.stringify([q.voice,q.cue,q.right]);if(seen.has(s))return false;seen.add(s);return true});
 const rows=[...next,...older];if(help105memo.size>=6)help105memo.delete(help105memo.keys().next().value);help105memo.set(key,rows);return rows
};
const help105oldA=appropriate34;appropriate34=(m,q,a)=>q.help105?q.help105.min<=a:help105oldA(m,q,a);
const help105oldB=book19;book19=function(m){const b=help105oldB(m);if(help105limited(m.id))b.bank16.sort((x,y)=>Number(!!y.help105)-Number(!!x.help105));return b};
const help105oldPrompt=prompt30;prompt30=(m,q)=>q.help105?tx9(q.help105.display):help105oldPrompt(m,q);
const help105texts=()=>[...new Set([...help105roles,...help105rows.flatMap(r=>r.slice(4,6)),help105hint,help105hear,help105again,help105good,help105retry])];
const help105English=new Set(help105texts().map(x=>x.split('|')[1]));const help105oldTexts=texts9;texts9=()=>[...help105oldTexts(),...help105texts()];
prompts16.help105=help105hint;const help105start=start9;start9=id=>help105limited(id)?begin17(id):help105start(id);
const help105engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.help105;if(!r)return help105engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 help105stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="help105board"><button type="button" class="help105target" data-t="help" aria-label="'+esc(tx9(help105again))+'">'+help105art(r.i,true)+'<span class="help105speaker">'+vIcon9()+'</span><span class="help105check" hidden>✓</span></button><div class="choices16 help105choices">'+opts.map((v,i)=>'<div class="help105tile"><button type="button" class="answer16 help105answer" data-v="'+i+'">'+v+'</button><button type="button" class="help105hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.help105stage'),target=root.querySelector('.help105target'),els=[...root.querySelectorAll('.help105answer')],hears=[...root.querySelectorAll('.help105hear')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 async function read(words,el){if(!can())return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el.classList.add('speaking42');wait9();await say9(words);el.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 els.forEach((e,i)=>{const w=option17(q,opts[i]);prepareAudio17(e,w);e.setAttribute('aria-label',tx9(w[0]));hears[i].setAttribute('aria-label',tx9(help105hear)+': '+tx9(w[0]));hears[i].onclick=()=>read(w,hears[i])});
 function check(el){if(!can())return true;if(+el.dataset.v!==correct){c.bad([help105retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('help105complete');target.querySelector('.help105check').hidden=false;saveCard17(g,q);g.at16++;c.good([help105good,r.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[els[correct],target];c.ask(r.display,[...q.voice,help105hint])
};
