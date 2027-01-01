const blocks73limited=id=>id==='blocks14',blocks73cache=new Map();
const blocks73prompt='Pilih blok yang muat di ruang kosong.|Choose the block that fits the empty space.';
const blocks73hint='Seret blok ke ruang kosong atau sentuh blok yang betul.|Drag a block to the empty space or tap the correct block.';
const blocks73target='Ruang kosong|Empty space';
const blocks73win='Syabas! Blok itu muat dengan tepat.|Well done! The block fits exactly.';
const blocks73again='Cuba lagi. Perhatikan tepi ruang kosong.|Try again. Look at the edges of the empty space.';
const blocks73names=['Kepingan A|Piece A','Kepingan B|Piece B','Kepingan C|Piece C'];
const blocks73cells=s=>s.split('.').map(x=>[+x[0],+x[1]]);
const blocks73dim=s=>{let p=blocks73cells(s);return [1+Math.max(...p.map(x=>x[0])),1+Math.max(...p.map(x=>x[1]))]};
const blocks73list=blocks73rows.map(([min,n,s],i)=>({min,n,s,i,dim:blocks73dim(s)}));
const blocks73groups=new Map();
function blocks73opts(row,a){
 let eligible=blocks73groups.get(a);if(!eligible){eligible=blocks73list.filter(r=>r.min<=a);blocks73groups.set(a,eligible)}
 let match=eligible.filter(r=>r.n===row.n&&r.s!==row.s);
 if(match.length<2)match=eligible.filter(r=>r.s!==row.s&&Math.abs(r.n-row.n)<=1);
 if(match.length<2)match=eligible.filter(r=>r.s!==row.s);
 const j=hash16('blocks73-'+row.s)%match.length;
 return [row,match[j],match[(j+Math.max(1,Math.floor(match.length/3)))%match.length]]
}
const blocks73art=(s,mode,maxW,maxH)=>{
 const [w,h]=blocks73dim(s),tray=mode==='tray',cells=new Set(blocks73cells(s).map(x=>x.join(','))),W=tray?w+2:maxW,H=tray?h+2:maxH;
 const items=Array.from({length:W*H},(_,i)=>{
  let x=i%W-(tray?1:Math.floor((W-w)/2)),y=Math.floor(i/W)-(tray?1:Math.floor((H-h)/2)),has=cells.has(x+','+y);
  return has?'<i class="blocks73cell '+(tray?'blocks73hole':'blocks73raised')+'" data-cell="'+(i%W)+','+Math.floor(i/W)+'" style="grid-column:'+(i%W+1)+';grid-row:'+(Math.floor(i/W)+1)+'"></i>':''
 }).join('');
 return '<span class="blocks73art blocks73'+mode+'" data-model="'+s+'" style="--bw:'+W+';--bh:'+H+'" aria-hidden="true">'+items+'</span>'
};
const blocks73oldPool=pool20;
pool20=function(m){
 if(!blocks73limited(m.id))return blocks73oldPool(m);
 const a=age(),key=a+'-'+state.lang;if(blocks73cache.has(key))return blocks73cache.get(key);
 const reviewed=blocks73oldPool(m).filter(q=>q.spatial57),bank=blocks73list.filter(r=>r.min<=a).map(r=>{
  const options=blocks73opts(r,a),W=Math.max(...options.map(x=>x.dim[0])),H=Math.max(...options.map(x=>x.dim[1])),rot=hash16(r.s)%3;
  const q=card24('blocks73','blocks73:'+r.s,blocks73art(r.s,'tray'),[blocks73prompt],options.map((x,i)=>{
   let label=(i+rot)%3;return ['<span class="blocks73choice">'+blocks73art(x.s,'piece',W,H)+'<b>'+['A','B','C'][label]+'</b></span>',[blocks73names[label]]]
  }),Math.max(0,r.min-2));
  q.blocks73={min:r.min,i:r.i,n:r.n,s:r.s,options:options.map(x=>x.s)};return q
 });
 const result=reviewed.concat(bank);blocks73cache.set(key,result);if(blocks73cache.size>3)blocks73cache.delete(blocks73cache.keys().next().value);return result
};
const blocks73OldBook=book19;
book19=function(m){let d=blocks73OldBook(m);if(blocks73limited(m.id))d.bank16.sort((a,b)=>Number(!!b.spatial57)-Number(!!a.spatial57)||((a.blocks73?.min||2)-(b.blocks73?.min||2)));return d};
const blocks73OldProm=prompt30;
prompt30=(m,q)=>q.blocks73?tx9(blocks73prompt):blocks73OldProm(m,q);
const blocks73OldTexts=texts9;
const blocks73texts=()=>[blocks73prompt,blocks73hint,blocks73target,blocks73win,blocks73again,...blocks73names];
texts9=()=>[...blocks73OldTexts(),...blocks73texts()];
const blocks73English=new Set(blocks73texts().map(x=>x.split('|')[1]));
prompts16.blocks73=blocks73prompt;
const blocks73OldStart=start9;start9=id=>blocks73limited(id)?begin17(id):blocks73OldStart(id);
const blocks73OldEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.blocks73)return blocks73OldEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 blocks73stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="blocks73board"><button class="cue16 blocks73target" type="button" data-t="hole" aria-label="'+esc(tx9(blocks73target))+'">'+q.cue+'<b class="blocks73caption">'+esc(tx9(blocks73target))+'</b><span class="blocks73tick" hidden aria-hidden="true">✓</span></button><div class="choices16 blocks73choices" style="--options:'+opts.length+'">'+opts.map((s,i)=>'<div class="blocks73tile"><button type="button" class="answer16 blocks73answer" data-v="'+i+'">'+s+'</button><button type="button" class="blocks73listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.blocks73stage'),target=root.querySelector('.blocks73target'),buttons=[...root.querySelectorAll('.blocks73answer')],hears=[...root.querySelectorAll('.blocks73listen')];
 const listen=words=>{if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}};
 target.onclick=()=>listen([blocks73prompt,blocks73target]);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+tx9(words[0]));hears[i].onclick=()=>listen(words)});
 function check(el){
  if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([blocks73again],el);return true}
  locked=true;root.classList.add('blocks73complete');el.classList.add('hit16');target.querySelector('.blocks73tick').hidden=false;
  target.querySelector('.blocks73caption').textContent=tx9(blocks73win);
  saveCard17(g,q);g.at16++;c.good([blocks73win]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(blocks73prompt,[blocks73prompt,blocks73hint]);c.demo=()=>[buttons[correct],target]
};
