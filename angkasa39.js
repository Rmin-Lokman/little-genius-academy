// Curated solar-system and mission questions. A fact key survives release
// changes, language switching, and answer-order shuffling.
Object.assign(bundle23,audioSpace39);
prompts16.space39='Pilih jawapan yang betul.|Choose the correct answer.';
const labels39=['Matahari|Sun','Utarid|Mercury','Zuhrah|Venus','Bumi|Earth','Marikh|Mars','Musytari|Jupiter','Zuhal|Saturn','Uranus|Uranus','Neptun|Neptune','Bulan|Moon','Asteroid|Asteroid','Komet|Comet','Pluto|Pluto','Galaksi|Galaxy','Bintang|Star','Teleskop|Telescope','Angkasawan|Astronaut','Robot perayau|Rover','Satelit|Satellite','Payung terjun|Parachute','Roket|Rocket','Panel suria|Solar panel'];
const space39pictures=new Map(labels39.map((s,i)=>[s.toLowerCase(),i]));
const space39art=i=>'<i class="space39art" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
const space39prior=pool20,space39cache=new WeakMap();
pool20=function(m){
 const base=space39prior(m);
 if(!skyGames22.has(m.id))return base;
 let memo=space39cache.get(base);if(!memo){memo=new Map();space39cache.set(base,memo)}
 const ageLang=age()+'-'+state.lang;if(memo.has(ageLang))return memo.get(ageLang);
 const rows=space39rows.filter(r=>r[0]===m.id&&age()>=r[1]).map(([id,min,key,art,line,...opts])=>{
  const pict=opts.every(x=>space39pictures.has(x.toLowerCase())),wide=opts.some(x=>tx9(x).length>26);
  const q=card24('space39','space39:'+key,'<span class="space39scene">'+space39art(art)+'</span>',[line],opts.map(label=>['<span class="space39choice'+(wide?' wide39':'')+'">'+(pict?space39art(space39pictures.get(label.toLowerCase())):'')+'<b>'+esc(tx9(label))+'</b></span>',[label]]),Math.max(0,min-3));
  q.space39={key,min,art};return q
 });
 const merged=base.concat(rows);memo.set(ageLang,merged);return merged
};
const priorPrompt39=prompt30;
prompt30=function(m,q){return q.space39?tx9(q.voice[0]):priorPrompt39(m,q)};
