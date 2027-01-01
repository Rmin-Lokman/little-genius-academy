// A spatial game with distinct 3-D arrangements, not renamed or recoloured copies.
// Outer columns are non-empty; reversal-equivalent silhouettes are used only once.
const solid71limited=id=>id==='solid';
const solid71prompt='Cari binaan blok yang sama.|Find the matching block model.';
const solid71read='Bilangan blok dari kiri ke kanan.|Number of blocks from left to right.';
const solid71hint='Sentuh atau seret model yang sama.|Tap or drag the matching model.';
const solid71win='Syabas! Binaan kamu sepadan.|Well done! Your model matches.';
const solid71retry='Bandingkan tinggi setiap menara.|Compare the height of each tower.';
const solid71target='Model contoh|Example model';
const solid71select='Dengar susunan blok|Listen to the block arrangement';
const solid71palette=['#138f85','#2872b6','#db8f25','#8459b4'];
function solid71canonical(s){return s<[...s].reverse().join('')?s:[...s].reverse().join('')}
function solid71build(){
 const rows=[],seen=new Set();
 for(const [min,n,max] of [[4,3,3],[5,3,4],[6,4,6],[8,4,7]]){
  function visit(a){if(a.length===n){if(a.every(x=>x===a[0]))return;const s=a.join('');if(s!==solid71canonical(s)||seen.has(n+':'+s))return;seen.add(n+':'+s);rows.push([min,s]);return}for(let h=a.length===0||a.length===n-1?1:0;h<=max;h++)visit([...a,h])}
  visit([])
 }
 return rows
}
const solid71rows=solid71build(),solid71cache=new Map();
function solid71shape(s){
 const height=Math.max(...[...s].map(Number));
 return '<span class="solid71shape" data-model="'+s+'" style="--solid-cols:'+s.length+';--solid-height:'+height+'" aria-hidden="true">'+[...s].map((v,i)=>'<span class="solid71tower" style="--solid-col:'+solid71palette[i]+'"><span class="solid71pile">'+Array.from({length:+v},()=>'<i class="solid71cube"></i>').join('')+'</span><span class="solid71base"><b>'+(i+1)+'</b></span></span>').join('')+'</span>'
}
function solid71words(s){return [solid71read,...[...s].map(v=>num9(+v))]}
function solid71desc(s){return tx9(solid71read)+' '+[...s].join(', ')}
function solid71options(s,max){
 let options=[s];const variants=[];
 for(let i=0;i<s.length;i++)for(const d of [-1,1]){let a=[...s].map(Number),v=a[i]+d;if(v<((i===0||i===s.length-1)?1:0)||v>max)continue;a[i]=v;let k=a.join('');if(k!==s&&!variants.includes(k))variants.push(k)}
 for(const k of variants.sort((a,b)=>a.localeCompare(b)))if(solid71canonical(k)!==solid71canonical(s)&&options.length<3)options.push(k);
 if(options.length<3){for(const [_,k] of solid71rows){if(k.length===s.length&&Math.max(...[...k].map(Number))<=max&&!options.includes(k)&&solid71canonical(k)!==solid71canonical(s))options.push(k);if(options.length===3)break}}
 return options
}
const solid71oldPool=pool20;
pool20=function(m){
 if(!solid71limited(m.id))return solid71oldPool(m);
 const key=age()+'-'+state.lang;if(solid71cache.has(key))return solid71cache.get(key);
 const bank=solid71rows.flatMap(([min,s],i)=>{
  if(min>age())return [];
  const max=s.length===3?age()<5?3:4:age()<8?6:7,opts=solid71options(s,max);
  const q=card24('solid71','solid71:'+s.length+':'+s,solid71shape(s),[solid71prompt,...solid71words(s)],opts.map(v=>[solid71shape(v),solid71words(v)]),Math.max(0,min-4));
  q.solid71={min,s,i,opts};return[q]
 });solid71cache.set(key,bank);return bank
};
const solid71oldBook=book19;
book19=function(m){let d=solid71oldBook(m);if(solid71limited(m.id))d.bank16.sort((a,b)=>b.solid71.min-a.solid71.min);return d};
const solid71oldPrompt=prompt30;
prompt30=(m,q)=>q.solid71?tx9(solid71prompt)+' '+solid71desc(q.solid71.s):solid71oldPrompt(m,q);
const solid71oldTexts=texts9;
const solid71texts=()=>[solid71prompt,solid71read,solid71hint,solid71win,solid71retry,solid71target,solid71select,...Array.from({length:8},(_,i)=>num9(i))];
texts9=()=>[...solid71oldTexts(),...solid71texts()];
const solid71English=new Set(solid71texts().map(s=>s.split('|')[1]).filter(Boolean));
prompts16.solid71=solid71prompt;
const solid71oldStart=start9;start9=id=>solid71limited(id)?begin17(id):solid71oldStart(id);
const solid71oldEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.solid71)return solid71oldEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;const opts=choices17(q,g),right=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 solid71stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="solid71board"><button class="cue16 solid71target" type="button" data-t="model" aria-label="'+esc(tx9(solid71target)+'. '+solid71desc(q.solid71.s))+'">'+q.cue+'<span class="solid71tag">'+esc(tx9(solid71target))+'</span><span class="solid71tick" hidden aria-hidden="true">✓</span></button><div class="choices16 solid71choices" style="--solid-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="solid71choice"><button type="button" class="answer16 solid71answer" data-v="'+i+'">'+s+'</button><button type="button" class="solid71listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.solid71stage'),target=root.querySelector('.solid71target'),buttons=[...root.querySelectorAll('.solid71answer')],hears=[...root.querySelectorAll('.solid71listen')];
 const listen=words=>{if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}};
 target.onclick=()=>listen(q.voice);
 for(const [i,el] of buttons.entries()){const words=option17(q,opts[i]),s=el.querySelector('.solid71shape').dataset.model;el.setAttribute('aria-label',solid71desc(s));prepareAudio17(el,words);hears[i].setAttribute('aria-label',tx9(solid71select)+': '+solid71desc(s));hears[i].onclick=()=>listen(words)}
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==right){c.bad([solid71retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('solid71complete');target.querySelector('.solid71tick').hidden=false;
  saveCard17(g,q);g.at16++;c.good([solid71win]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(solid71prompt,[solid71prompt,...solid71words(q.solid71.s),solid71hint]);c.demo=()=>[buttons[right],target]
};
