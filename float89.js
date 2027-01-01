const float89limited=id=>id==='float',float89memo=new Map();
const float89hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const float89testHint='Sentuh gambar untuk lihat ujian. Kemudian pilih.|Tap the picture to see the test. Then choose.';
const float89good='Syabas! Kamu bijak.|Well done! You did it.';
const float89retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const float89hear='Dengar pilihan|Listen to the choice';
const float89testLabel='Lihat ujian air|See the water test';
const float89previews={surface:['duck','float'],sinker:['metal','sink'],marker:['cork','float'],'clay-boat':['clay','float'],'ice-density':['ice','float'],bubbles:['bubble','float'],neutral:['cube','neutral']};
const float89diagram=(i,cls)=>'<span class="float89art float89diagram '+cls+'" data-art="'+i+'" aria-hidden="true"><i class="f89water"></i><i class="f89thing"></i></span>';
const float89art=i=>{
 const special={20:'f89cube f89neutral',45:'f89cube f89neutral',70:'f89cube f89sink',35:'f89berg f89berg-low',60:'f89berg f89berg-high'};
 if(special[i])return float89diagram(i,special[i]);
 // The exact volume and density quantities are read from the text, never inferred from an unlabelled illustration.
 return '<span class="float89art '+(i>=50?'float89wrongart':i>=25?'float89optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>'
};
const float89choice=(t,i)=>'<span class="float89choice">'+float89art(i)+'<b>'+esc(tx9(t))+'</b></span>';
const float89oldPool=pool20;
pool20=function(m){
 if(!float89limited(m.id))return float89oldPool(m);
 const enrich=age()>=9&&enrich36(active),key=m.id+'-'+age()+'-'+state.lang+'-'+Number(enrich);
 if(float89memo.has(key))return float89memo.get(key);
 // Old object-only guesses were ambiguous (e.g. a ball may be solid or hollow).
 // The repetitive numerical density comparison stays available only as parent-enabled enrichment.
 // Old solved identities remain stored; we do not rewrite or reset them.
 const base=enrich?float89oldPool(m).filter(q=>q.type==='tank22'):[];
 const next=float89rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong,outcome])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('float89','float89:'+id+':'+tag,float89art(i),[line],[[float89choice(answer,artRight),[answer]],[float89choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.float89={id,min,i,tag,answer,wrong,why,artRight,artWrong,outcome};return [q]
 });
 const merged=base.concat(next);float89memo.set(key,merged);return merged
};
const float89oldBook=book19;
book19=function(m){const b=float89oldBook(m);if(float89limited(m.id))b.bank16.sort((a,b)=>Number(!!b.float89)-Number(!!a.float89));return b};
const float89oldPrompt=prompt30;
prompt30=(m,q)=>q.float89?tx9(q.voice[0]):float89oldPrompt(m,q);
const float89oldTexts=texts9;
const float89texts=()=>[...new Set([...float89rows.flatMap(r=>r.slice(4,8)),float89hint,float89testHint,float89good,float89retry,float89hear,float89testLabel])];
texts9=()=>[...float89oldTexts(),...float89texts()];
const float89English=new Set(float89texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.float89=float89hint;
const float89start=start9;start9=id=>float89limited(id)?begin17(id):float89start(id);
const float89engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.float89)return float89engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 const preview=float89previews[q.float89.tag],hint=preview?float89testHint:float89hint;
 b.innerHTML='<div class="stage16 float89stage" data-game="'+q.float89.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="float89board"><button class="cue16 float89target" type="button" data-t="float" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+(preview?'<span class="float89testBadge">'+vIcon9()+esc(tx9(float89testLabel))+'</span><span class="float89preview" hidden aria-hidden="true"><i class="f89water"></i><i class="f89thing f89-'+preview[0]+' f89-end-'+preview[1]+'"></i></span>':'')+'<span class="float89result" hidden aria-hidden="true"></span><span class="float89check" hidden aria-hidden="true">✓</span></button><div class="choices16 float89choices">'+opts.map((s,i)=>'<div class="float89tile"><button type="button" class="answer16 float89answer" data-v="'+i+'">'+s+'</button><button type="button" class="float89listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.float89stage'),target=root.querySelector('.float89target'),buttons=[...root.querySelectorAll('.float89answer')],hears=[...root.querySelectorAll('.float89listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 function showTest(){const panel=target.querySelector('.float89preview');if(!panel||locked)return;panel.hidden=false;panel.classList.remove('f89run');void panel.offsetWidth;panel.classList.add('f89run');target.dataset.tested='yes'}
 target.onclick=()=>{if(preview&&!locked&&!busy9&&c.alive()&&g===game)showTest();read(q.voice,target)};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(float89hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([float89retry],el);return true}
  if(preview)showTest();
  locked=true;el.classList.add('hit16');root.classList.add('float89complete');target.querySelector('.float89check').hidden=false;const result=target.querySelector('.float89result');result.innerHTML=float89art(q.float89.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.float89.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.float89.why,float89good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,hint]);c.demo=()=>[buttons[correct],target]
};
