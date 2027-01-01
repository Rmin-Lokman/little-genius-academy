// Retain full challenge banks while protecting early learners from high-level
// facts. Settings are per profile and never reset solved-fact history.
const enrich36=i=>get17('enrich36.'+i,false);
const language36=m=>m.cat==='abc'||wordGames20.has(m.id)||m.id==='listen15'||m.id.startsWith('abc');
let sharedHistory36=!quality15;
function alternateHistory36(m){
 // Suku kata is a Malay target even with English-language navigation.
 if(!sharedHistory36||(language36(m)&&m.cat!=='suku'))return [];
 const lang=state.lang==='ms'?'en':'ms',key='facts20.'+active+'.'+lang+'.'+m.id;
 let h=cache17.get(key)||[];
 if(!quality15)try{const raw=localStorage.getItem(key);if(raw)h=[...new Set([...h,...readMarks19(raw)])]}catch{}
 return h
}
function basic36(m,q,a){
 if(mathGames34.has(m.id))return true; // independently controlled by math setting
 const f=q.fact20||'',text=q.voice?.[0]?.split('|')[0]||'';
 // Exoplanet catalogue is enrichment, not a prerequisite for solar-system literacy.
 if(f.startsWith('exo:'))return false;
 if(a>=9)return true;
 // Classification and actual calls of familiar animals come before rare species.
 if(q.logic26?.kind==='field29')return a>=8;
 if(q.species22&&wild22.get(q.species22)?.img===-2)return a>=8;
 if(q.geom27)return q.geom27[0].length<=(a<=3?4:a<=5?5:a<=7?7:9);
 if(f.startsWith('tile:'))return f.slice(5).length<=(a<=5?9:a<=7?13:18);
 if(q.rule27)return q.rule27.code.length<=(a<=5?5:a<=7?7:9);
 if(q.real27){
  const id=q.real27[1];
  if(a<=3)return q.art32!==undefined||id>=700||!!familiar27[id];
  if(a<=5)return q.art32!==undefined||id>=700||!!familiar27[id]||(!flag27[id]&&(q.level22||0)<=1);
  return !/bendera|litmus|sulfat|kalium|sulfur|natrium|klorofil|olimpik/i.test(text)
 }
 if(language36(m)){
  const w=q.word20||q.whole21;
  if(w)return w.length<=(a<=3?4:a<=5?6:a<=7?9:12);
  return true
 }
 if(q.observation30!==undefined){
  if(a<=3)return q.observation30>=500&&q.observation30<600||q.observation30%100<8;
  if(a<=5)return q.observation30>=500&&q.observation30<600||q.observation30%100<18;
  if(a<=7)return q.observation30>=500||q.observation30%100<50;
 }
 if(q.job23!==undefined){
  const at=tugas23[q.job23]?.indexOf(q.voice[0]);
  if(a<=4)return !!q.art33||at>=0&&at<3;
  if(a<=6)return !!q.art33||at>=0&&at<9;
  if(a<=8)return !!q.art33||at>=0&&at<17
 }
 if(q.positive23!==undefined){
  // Prefer simple, illustrated actions. Avoid complex hazard vocabulary for preschool.
  if(a<=5)return !!q.art33||text.length<=38&&!/siber|akaun|kata laluan|elektrik|golf|kimia|lontar|meriam|kontrak|tangki|stadium|penerbangan/i.test(text);
  if(a<=7)return !!q.art33||text.length<=62
 }
 if(q.play28?.kind){
  if(a<=3&&['rideKenal','rideCari'].includes(m.id))return false;
  if(a<=5)return q.play28.a<20&&q.play28.b<20 && (q.play28.c<0||q.play28.c<20);
  if(a<=7)return q.play28.a<30&&q.play28.b<30
 }
 if(q.play28?.list&&a<=3&&['pack10','buahKenal','sayurKenal','makanCari'].includes(m.id))return false;
 if(['weather10','plant14'].includes(m.id)&&a<=5&&/^(measure:|°C:|cm:|mm:)/.test(f))return false;
 if(m.id==='duitKenal'&&a<=5)return q.type==='rm17';
 if(m.id==='jam'&&a<=6&&f.startsWith('clock:'))return /:(00|30)$/.test(f);
 if(m.id==='old:jawi'&&a<=6&&f.startsWith('jawi:'))return f.slice(5).length<=5;
 if(m.id==='memory'&&a<=5&&q.type==='remember22')return false;
 return true
}
const earlierBook36=book19;
book19=function(m){
 const d=earlierBook36(m),past=new Set(alternateHistory36(m));
 const restricted=!enrich36(active)&&!mathGames34.has(m.id),a=age();
 const filter=q=>!restricted||basic36(m,q,a);
 const total=restricted?pool20(m).filter(filter).length:d.total17;
 const bank=d.bank16.filter(q=>filter(q)&&!past.has(identity17(m,q)));
 const position=total-bank.length;
 return {...d,bank16:bank,total17:total,at16:position,base17:position}
};
function toggle36(i,on){store17('enrich36.'+i,!!on);toast(T('Tetapan pembelajaran disimpan.','Learning level saved.'));render()}
const parentBefore36=parentsPage;
parentsPage=function(){
 return parentBefore36()+'<section class="panel parent34"><h2>'+T('Aras pembelajaran','Learning level')+'</h2><p>'+T('Permainan asas mengutamakan fakta, perkataan dan situasi yang lebih mudah mengikut umur anak. Buka bank pengayaan jika anak sudah bersedia; kemajuan lama tidak dipadam.','Basic games prioritise simpler, age-appropriate facts, words and situations. Enable enrichment when your child is ready; earlier progress is preserved.')+'</p>'+state.profiles.map((q,i)=>'<label class="enrich34"><input type="checkbox" '+(enrich36(i)?'checked':'')+' onchange="toggle36('+i+',this.checked)"><span>'+esc(q.name)+' · '+T('Bank pengayaan','Enrichment bank')+'</span></label>').join('')+'</section>'
};

// Each cell was reviewed against the actual task. Leave unverified cells unused.
// The 3D sheet is a visual aid, not a new fact or a reset of question history.
const atlas36=[
 'work:Kawal lintasan sekolah','work:Periksa tekak yang sakit','work:Periksa alat pemadam api','work:Bimbing murid membaca','work:Tuai jagung',
 'work:Bentuk roti kecil','work:Periksa pertumbuhan gigi susu','work:Pantau suhu badan di wad','work:Masukkan surat ke peti surat','work:Masak bubur dalam periuk besar',
 null,null,null,null,'work:Buka pintu bas untuk penumpang',
 'task17:basuh tangan dengan sabun.','action:Pakai tali pinggang keledar dengan betul',null,'task17:kemas mainan selepas bermain.',null,
 null,'task17:buang sampah ke dalam tong.','task17:tutup paip selepas mencuci tangan.',null,null
];
const scenes36=new Map(atlas36.flatMap((key,i)=>key?[[key,i]]:[]));
const illustrationBefore36=illustration33;
illustration33=function(key){
 if(!scenes36.has(key))return illustrationBefore36(key);
 const i=scenes36.get(key);
 return '<i class="art32 art33" aria-hidden="true" style="background-image:url(./sahabat36.webp);background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>'
};
const promptBefore36=prompt30;
prompt30=function(m,q){
 if(scenes36.has(q.fact20)&&q.type==='task17')return tx9(q.voice[0]);
 return promptBefore36(m,q)
};

// Quiz navigation is no-repeat by default. Creative colouring and stories
// remain directly accessible; parents can voluntarily unlock free practice.
const repeats36=i=>get17('repeats36.'+i,false);
const tabsBefore36=barTabs17;
barTabs17=function(){
 const html=tabsBefore36();
 return repeats36(active)?html:html.replace(/<button aria-pressed="(?:true|false)" onclick="tab17\(0\)">[\s\S]*?<\/button>/,'')
};
const toggleBefore36=tab17;
tab17=function(n){return toggleBefore36(n===0&&!repeats36(active)?2:n)};
function repeatSetting36(i,on){store17('repeats36.'+i,!!on);toast(T('Tetapan disimpan.','Setting saved.'));render()}
const repeatParent36=parentsPage;
parentsPage=function(){
 return repeatParent36()+'<section class="panel parent34"><h2>'+T('Latihan ulangan pilihan','Optional repeat practice')+'</h2><p>'+T('Dimatikan secara lalai. Mod ini membenarkan latihan lama diulang. Mewarna dan cerita kekal tersedia.','Off by default. This mode allows previous exercises to be repeated. Colouring and stories remain available.')+'</p>'+state.profiles.map((q,i)=>'<label class="enrich34"><input type="checkbox" '+(repeats36(i)?'checked':'')+' onchange="repeatSetting36('+i+',this.checked)"><span>'+esc(q.name)+' · '+T('Main bebas','Free practice')+'</span></label>').join('')+'</section>'
};
