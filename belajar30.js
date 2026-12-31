// New observation problems have their own recordings, independent of answer order or illustrations.
Object.assign(bundle23,voice30);
Object.assign(prompts16,{organ30:say30.use,sense30:say30.detect,short30:say30.low,dry30:say30.dry,later30:say30.later,float30:say30.raft});
const icon30=(i,s='deria',n=3)=>'<i class="art30 '+s+'30" aria-hidden="true" style="background-image:url(./'+s+'30.webp);background-size:'+n*100+'%;background-position:'+i%n*100/(n-1)+'% '+Math.floor(i/n)*100/(n-1)+'%"></i>';
const oldTopics30=pool20,attic30=new WeakMap(),organGames30=ids21('badanKenal badanSentuh badanLabel bodyPair12 sense sense14 science');
const names30=[say30.eye,say30.ear,say30.nose,say30.tongue,say30.skin];
const faculties30=['Penglihatan|sight','Pendengaran|hearing','Bau|smell','Rasa|taste','Sentuhan|touch'];
const reserved30=new Set([16,36,42,91,99,108,109,112,177,196,202,203,212,251,434,459,464,471,481]);
const oldSituations30=deria23.flatMap((g,k)=>g.map((line,j)=>[k,line,k*100+j])).filter(([k,line,n])=>!reserved30.has(n)&&(k!==3||[300,301,302,303,308,309,314].includes(n)));
const featured30=cases30.map(([k,line],i)=>[k,line,500+i]);
const imageEntries30=[...contentPics17].filter(([p,v])=>v.ms&&v.ms.length>2).map(([p,v])=>[v.ms.toLowerCase(),p]).concat([...food28,...kit28].map(x=>[x.label.split('|')[0],x.pic])).sort((a,b)=>b[0].length-a[0].length);
function picture30(line){
 const words=' '+line.split('|')[0].toLowerCase().replace(/[^a-z -]/g,' ')+' ';
 return imageEntries30.find(x=>words.includes(' '+x[0]+' '))?.[1]||''
}
function observations30(m){
 const sense=m.id==='sense'||m.id==='science',labels=sense?faculties30:names30;
 const opts=labels.map((word,i)=>['<span class="senseTile30">'+icon30(i)+'<b>'+esc(tx9(word))+'</b></span>',[word]]);
 return oldSituations30.concat(featured30).map(([k,line,n])=>{
  const art=n>=500&&n<600?icon30(n%25,['lihat','sound','taste','touch'][Math.floor((n-500)/25)],5):picture30(line);
  const key='sense:'+line.split('|')[0];
  const cue='<span class="example30">'+art+'<span class="say23">'+esc(tx9(line))+'</span></span>';
  let q=card24(sense?'sense30':'organ30',key,cue,[line],[opts[k],...opts.filter((_,i)=>i!==k)],(art?0:3)+Math.floor(tx9(line).length/18));
  q.sense23=k;q.observation30=n;return q
 })
}
const repeats30=new Set([249,256,285,424,139,272,283,409,456,466,475,487,189,351,367,200,224,241,322]);
const habitsBefore30=habits23;
habits23=function(safe){
 const old=habitsBefore30(safe);
 if(safe)return old;
 return old.filter((_,i)=>!repeats30.has(i)).concat(courtesy30.map(s=>{
  const line=s.slice(1),yes=s[0]==='+',sample=old.find(q=>q.positive23===yes);
  return {...sample,key:'action:'+line.split('|')[0],fact20:'action:'+line.split('|')[0],cue:'<span class="say23">'+esc(tx9(line))+'</span>',voice:[line],level22:Math.ceil(tx9(line).length/15)}
 }))
};
// Two actual readings. Reverse the goal on separate pairs, never reuse a pair.
function observationScale30(m,q){
 let [a,b]=q.fact20.split(':')[1].split('/').map(Number);
 const plant=q.type==='stalk24',floating=q.type==='raft24',clock=q.type==='clock24';
 const flip=(a+b)% (clock?120:4)===0;
 const higher=false;
 const target=clock?'later30':plant?'short30':'dry30';
 if(floating){
  const cue=q.cue.replace('>'+tx9(kata24.load24), '>'+tx9(kata24.load24)+' '+a+' kg').replace('>'+tx9(kata24.lift24),'>'+tx9(kata24.lift24)+' '+b+' kg');
  return {...q,type:'float30',cue:'<span class="raft30">'+icon30(8)+cue+'</span>',voice:[say30.weight,num9(b),say30.kg,say30.load,num9(a),say30.kg]}
 }
 const type=flip?target:q.type;
 const old=clock?q.opts:q.opts.slice().reverse(),unit=plant?'cm':'mm';
 const opts=clock?old:old.map((art,i)=>'<span class="measure30">'+art+'<b>'+[a,b][i]+' '+unit+'</b></span>');
 const right=opts[clock?Number(flip):Number(!flip)];
 const audio21=v=>clock?q.audio21(v):[num9([a,b][opts.indexOf(v)]),say30[unit]];
 const voice=clock?old.flatMap(q.audio21):[num9(a),say30[unit],num9(b),say30[unit]];
 const gauge24=clock?q.gauge24:'<span class="garden30">'+icon30(plant?6:7)+(higher?'<b>'+a+' '+unit+' · '+b+' '+unit+'</b>':'')+'</span>';
 return {...q,type,opts,right,audio21,voice,gauge24}
}
const regular30=ids21('stalk24 moreRain24 raft24 clock24');
pool20=function(m){
 const bank=oldTopics30(m);
 if(attic30.has(bank))return attic30.get(bank);
 let rows=bank;
 if(organGames30.has(m.id)){
  rows=rows.filter(q=>q.sense23===undefined&&!(['task17','word'].includes(q.type)&&m.id.startsWith('sense'))&&![48,79,81].includes(moves27.findIndex(x=>x[1]===q.voice[0]))).concat(observations30(m))
 }
 if(m.id==='world:doa')rows=rows.filter(q=>!['Beri salam apabila bertemu kawan.','Ketuk pintu sebelum masuk.'].includes(q.voice[0].split('|')[0]));
 if(['plant14','weather10','jam','float'].includes(m.id))rows=rows.map(q=>regular30.has(q.type)?observationScale30(m,q):q);
 attic30.set(bank,rows);return rows
};
// A child hears the situation first, then the decision, using the offline speech already supplied.
// Do not reveal a hidden spelling, a quiz answer, or an animal name on a listening card.
function prompt30(m,q){
 const t=q.type,f=q.fact20||'',s=q.voice[0]||'',v=tx9(s)||s.split('|')[0],w=q.whole21||q.word20;
 const bm=state.lang==='ms',pick=(ms,en)=>bm?ms:en;
 if(q.play28){
  const p=q.play28;
  if(p.kind){
   const a=tx9(title28(p.a)),b=tx9(title28(p.b));
   const dest=a+' → '+b;
   return dest+'\n'+tx9(prompts16[t])
  }
  const basket=p.list.filter(i=>i!==p.except).map(i=>tx9(p.items[i].label)).join(', ');
  return tx9(prompts16[t])+'\n'+basket
 }
 if(q.type==='spot22')return pick('Cari planet ','Find planet ')+q.pair22[q.sky22][0]+'.';
 if(t==='map21')return pick('Ikut jejak ','Follow the trail for ')+v+'\n'+[...q.cue].map(x=>'→↓←↑'[+x]).join(' ');
 if(q.type==='solid22')return tx9(prompts16[t])+'\n'+q.fact20.slice(6).split('.').join(' · ');
 if(q.type==='remember22')return tx9(prompts16[t]);
 if(q.real27)return tx9(prompts16[t]);
 if(q.jawi22)return pick('Apakah huruf Jawi pertama bagi “'+v+'”?','Which Jawi letter starts “'+v+'”?');
 if(w){
  if(t==='first17')return pick('“'+w+'” bermula dengan huruf apa?','What letter starts “'+w+'”?');
  if(t==='q18n31')return pick('Huruf apa di hujung “'+w+'”?','What letter ends “'+w+'”?');
  if(t==='case21')return pick('Cari “'+w+'” dalam huruf besar.','Find “'+w+'” in capital letters.');
  if(t.startsWith('syllable'))return pick('Pilih suku kata '+(t==='syllableStart17'?'pertama':'terakhir')+' bagi “'+w+'”.','Find the '+(t==='syllableStart17'?'first':'last')+' syllable of “'+w+'”.');
  if(t==='spell'&&m.id==='eja'&&age()<7)return pick('Jom eja “'+w+'”.','Spell “'+w+'”.');
  if(t==='spell'&&m.id!=='eja'&&age()<7)return pick('Lengkapkan “'+w+'”.','Complete “'+w+'”.')
 }
 if(t==='code21'||t==='trace24')return tx9(prompts16[t]).replace(/\.$/,'')+' '+q.right+'.';
 if(q.pair22&&t!=='spot22')return tx9(prompts16[t])+'\n'+q.pair22.map(x=>x[0]).join(' / ');
 if(q.geom27)return tx9(prompts16[t]);
 if(q.stack22)return pick('Berapa jumlah bongkah dalam ','How many blocks in ')+q.stack22.join(' + ')+'?';
 if(t==='clock24'||t==='later30'){
  const time=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  return tx9(prompts16[t])+'\n'+f.slice(8).split('/').map(Number).map(time).join('  ·  ')
 }
 if(t==='moreRain24'||t==='dry30'||t==='short30'||t==='stalk24')return tx9(prompts16[t])+'\n'+f.slice(8).split('/').join('  ·  ')+(m.id==='plant14'?' cm':' mm');
 if(t==='float30')return pick('Beban '+f.slice(9).split('/')[0]+' kg. Rakit terapung atau tenggelam?','Load of '+f.slice(9).split('/')[0]+' kg. Float or sink?');
 if(t==='q18n16'){
  const [start,off,on]=f.slice(4).split('.');
  return pick(start+' orang naik bas. '+off+' turun, '+on+' naik. Berapa orang sekarang?',start+' on the bus. '+off+' get off, '+on+' get on. How many now?')
 }
 if(['add','sub','product17','share'].includes(t)){
  let [x,y]=f.slice(2).split('.');
  if(t==='share')return pick('Kongsi '+x+' sama rata antara '+y+' orang. Seorang dapat berapa?','Share '+x+' equally among '+y+'. How many each?');
  let op=t==='sub'?'−':t==='add'?'+':'×';
  const raw=q.cue.replace(/<[^>]+>/g,' ').match(/(\d+)\s*[+−×]\s*(\d+)/);
  if(raw)[x,y]=raw.slice(1);
  return pick('Berapakah ','What is ')+x+' '+op+' '+y+'?'
 }
 if(t==='before'&&f.startsWith('?:'))return f.slice(2).split('.').join(' + ? = ');
 if(t==='q18n7'){
  const [cash,x,y]=f.slice(3).split('.');
  return pick('Bayar RM'+cash+' untuk belian RM'+x+' dan RM'+y+'. Berapa baki?','Pay RM'+cash+' for RM'+x+' and RM'+y+'. How much change?')
 }
 if(['pay24','price24','keep24'].includes(t))return tx9(prompts16[t])+'\n'+q.cue.replace(/<[^>]*>/g,'');
 return ''
}
// Spread visual subjects in the upcoming deck without resetting the completed card history.
const orderBefore30=book19;
const subject30=q=>q.sense23!==undefined?'sense'+q.sense23:q.real27?'colour'+q.real27[0]:q.job23!==undefined?'job'+q.job23:q.motor27!==undefined?'body'+q.motor27:q.play28?.kind?'stop'+q.play28.b:q.play28?'item'+q.play28.list[0]:q.whole21?'word'+q.right:q.word20?'word'+q.word20[0]:q.type;
book19=function(m){
 const d=orderBefore30(m),deck=d.bank16;
 const last=[];
 for(let i=0;i<deck.length;i++){
  let j=i,current=subject30(deck[i]);
  if(last.includes(current)){
   for(let h=i+1;h<Math.min(i+12,deck.length);h++){
    if(!last.includes(subject30(deck[h]))&&(deck[h].level22||0)<=(deck[i].level22||0)+1){j=h;break}
   }
  }
  if(i!==j)deck.splice(i,0,deck.splice(j,1)[0]);
  last.push(subject30(deck[i]));if(last.length>2)last.shift()
 }
 return d
};
const stepBefore30=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const ask=c.ask;
 c.ask=function(label,voice){
  const q=g.current17;
  if(!q)return ask.call(this,label,voice);
  const copy=prompt30(g,q);
  const scenario=q.observation30!==undefined||q.real27||q.motor27!==undefined||q.job23!==undefined||q.positive23!==undefined;
  // Keep the decision and its concrete subject together; avoid duplicating a long story.
  const sound=scenario?[...q.voice,label]:voice;
  const shown=copy?copy+'|'+copy:label;
  return ask.call(this,shown,sound)
 };
 stepBefore30(b,c,g);
 const q=g.current17;
 if(!q)return;
 const cue=b.querySelector('.cue16 strong');
 if(cue&&(q.positive23!==undefined||q.job23!==undefined||q.motor27!==undefined)){
  const pic=picture30(q.voice[0]);
  if(pic&&q.job23===undefined)cue.insertAdjacentHTML('afterbegin','<span class="sceneObj30">'+pic+'</span>')
 }
 if(q.type==='code21'&&age()<6){
  const keys=b.querySelectorAll('.code25 b');
  keys.forEach((el,i)=>el.style.setProperty('--step30',i))
 }
};
// These are optional explorations, not curriculum attainment ratings.
const meterBase30=showCount17;
showCount17=function(g,q,part){
 const result=meterBase30(g,q,part);
 const extra=q.pair22||q.type==='code21'&&+q.right>(age()<4?3:age()===4?5:age()===5?10:age()===6?20:100)||age()<7&&['add','sub','share','trace24'].includes(q.type)&&q.level22>0;
 if(!extra&&age()>=4)return result;
 return result.replace(/<b class="session19">[^<]*<\/b>/,'<b class="session19">'+(age()<4?T('Bersama','Together'):T('Teroka','Explore'))+'</b>')
};
