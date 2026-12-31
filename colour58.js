
const colour58cols=[0,252,502,753,1003,1254],colour58ys=[0,261,516,752,998,1254];
function colour58art(i){
 const x=i%5,y=Math.floor(i/5),l=colour58cols[x]+7,t=colour58ys[y]+7,w=colour58cols[x+1]-l-7,h=colour58ys[y+1]-t-7;
 return '<i class="spatial57art colour58art" aria-hidden="true" style="aspect-ratio:'+w+'/'+h+';background-size:'+(1254/w*100).toFixed(4)+'% '+(1254/h*100).toFixed(4)+'%;background-position:'+(l/(1254-w)*100).toFixed(4)+'% '+(t/(1254-h)*100).toFixed(4)+'%"></i>'
}
const colour58palette={red:'#d63237',blue:'#1c74cd',yellow:'#ffcf23',green:'#31a74e',navy:'#183d83',white:'#fffdf5',sky:'#75c4f2',orange:'#f77c20',purple:'#8a53b3'};
const c58=(type,key)=>'<i class="c58-'+type+'" style="--tone:'+colour58palette[key]+'"></i>';

const colour58cropped={
 greenfrog:[4,0,15,50,85],redfrog:[4,48,15,52,85],
 yellowbanana:[17,0,12,65,88],greenbanana:[17,64,12,36,88],
 navymat:[3,0,15,50,85],whitemat:[3,50,15,50,85],
 bluelid:[9,50,70,50,30],redlid:[9,0,70,50,30],
 yellowsocks:[1,0,8,65,85],mixedsocks:[1,34,8,66,85]
};
function crop58(key){
 const [i,x,y,w,h]=colour58cropped[key],col=i%5,row=Math.floor(i/5),cw=colour58cols[col+1]-colour58cols[col]-14,ch=colour58ys[row+1]-colour58ys[row]-14;
 const l=colour58cols[col]+7+cw*x/100,t=colour58ys[row]+7+ch*y/100,ww=cw*w/100,hh=ch*h/100;
 return '<i class="c58-crop" style="aspect-ratio:'+ww+'/'+hh+';background-size:'+(1254/ww*100).toFixed(4)+'% '+(1254/hh*100).toFixed(4)+'%;background-position:'+(l/(1254-ww)*100).toFixed(4)+'% '+(t/(1254-hh)*100).toFixed(4)+'%"></i>'
}

function colour58choiceArt(k){
 const one=colour58palette[k],p=k==='redpair'?['red','red']:k==='yellowpair'?['yellow','yellow']:k==='yellowblue'?['yellow','blue']:k==='redblue'?['red','blue']:null;
 let v=colour58cropped[k]?crop58(k):k==='redballs'?c58('ball','red')+c58('ball','red'):k==='redblueballs'?c58('ball','red')+c58('ball','blue'):one?c58('cube',k):p?p.map((n,i)=>c58(i?'ball':'cube',n)).join(''):k==='shapePair'?c58('cube','blue')+c58('cube','green'):k==='redcircle'?c58('ball','red'):k==='stop'?c58('stop','red'):k==='go'?c58('go','green'):k.endsWith('bin')?c58('bin',k==='bluebin'?'blue':'orange'):k.endsWith('tag')?c58('bag',k==='greentag'?'green':'red'):'';
 if(k==='shapePair')v=c58('cube','blue')+c58('cube','yellow');
 return '<span class="spatial57mini colour58mini" aria-hidden="true">'+v+'</span>'
}
const colour58choice=(label,key)=>'<span class="spatial57choice">'+colour58choiceArt(key)+'<b>'+esc(tx9(label))+'</b></span>';
const colour58before=pool20,colour58memo=new WeakMap();
prompts16.colour58='Sentuh atau seret pilihan ke gambar.|Tap or drag a choice to the picture.';
pool20=function(m){
 const base=colour58before(m);if(!colour58rows.some(r=>r[0]===m.id))return base;
 let memo=colour58memo.get(base);if(!memo){memo=new Map();colour58memo.set(base,memo)}
 const key=m.id+'-'+age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const add=colour58rows.filter(r=>r[0]===m.id&&r[1]<=age()).map(([id,min,i,tag,prompt,a,b,why,ak,bk])=>{
  const q=card24('colour58','colour-mission58:'+tag,colour58art(i),[prompt],[[colour58choice(a,ak),[a]],[colour58choice(b,bk),[b]]],Math.max(0,min-2));
  q.colour58={id,min,i,tag,why,ak};return q
 });
 const merged=base.concat(add);memo.set(key,merged);return merged
};
const colour58book=book19;
book19=function(m){const v=colour58book(m);if(colour58rows.some(r=>r[0]===m.id))v.bank16.sort((a,b)=>Number(!!b.colour58)-Number(!!a.colour58));return v};
const colour58prompt=prompt30;
prompt30=function(m,q){return q.colour58?tx9(q.voice[0]):colour58prompt(m,q)};
const colour58textsBefore=texts9;
const colour58texts=()=>[...colour58rows.flatMap(r=>r.slice(4,8)),prompts16.colour58,'Syabas! Pilihan tepat.|Well done! Correct choice.'];
texts9=()=>[...colour58textsBefore(),...colour58texts()];
const colour58English=new Set(colour58texts().map(t=>t.split('|')[1]).filter(Boolean));
const colour58engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.colour58)return colour58engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage colour58stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="colour" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.spatial57stage'),target=root.querySelector('.spatial57target'),buttons=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.spatial57hear')];
 target.onclick=()=>{if(!locked&&c.alive()&&game===g&&voiceOn9()){wait9();say9(q.voice)}};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));
  hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+tx9(words[0]));
  hear[i].onclick=async()=>{if(locked||busy9||!c.alive()||game!==g)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}hear[i].classList.add('speaking42');wait9();await say9(words);hear[i].classList.remove('speaking42')}
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('spatial57done');
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=colour58choiceArt(q.colour58.ak)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.colour58.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.colour58.why,'Syabas! Pilihan tepat.|Well done! Correct choice.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.colour58]);c.demo=()=>[buttons[correct],target]
};
