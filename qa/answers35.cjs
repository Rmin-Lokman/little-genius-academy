// Independent oracle for displayed facts, selected answer and spoken labels.
// Run from the application root with Node. Every offered game, age and language.
const fs=require('fs'),vm=require('vm');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,localStorage:{getItem(){},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return {innerHTML:"",style:{}}},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
vm.runInContext(code+`
state=defaults();
const counts={}, errors={}, examples={};
const allEn35=new Set([...Object.keys({...CLIPS9.en,...bundle23,...voiceMap22,...dailyClips,...readingMap13}),...(typeof spatial57English==='undefined'?[]:spatial57English),...(typeof colour58English==='undefined'?[]:colour58English),...(typeof pack59English==='undefined'?[]:pack59English),...(typeof young60English==='undefined'?[]:young60English),...(typeof crayon132English==='undefined'?[]:crayon132English),...(typeof body131English==='undefined'?[]:body131English),...(typeof match128English==='undefined'?[]:match128English),...(typeof lantern127English==='undefined'?[]:lantern127English),...(typeof sense124English==='undefined'?[]:sense124English),...(typeof save123English==='undefined'?[]:save123English),...(typeof kitchen122English==='undefined'?[]:kitchen122English),...(typeof work121English==='undefined'?[]:work121English),...(typeof route119English==='undefined'?[]:route119English),...(typeof pattern117English==='undefined'?[]:pattern117English),...(typeof ride114English==='undefined'?[]:ride114English),...(typeof plant111English==='undefined'?[]:plant111English),...(typeof odd110English==='undefined'?[]:odd110English),...(typeof shadow109English==='undefined'?[]:shadow109English),...(typeof twin108English==='undefined'?[]:twin108English),...(typeof missing107English==='undefined'?[]:missing107English),...(typeof help105English==='undefined'?[]:help105English),...(typeof train102English==='undefined'?[]:train102English),...(typeof pay101English==='undefined'?[]:pay101English),...(typeof listen100English==='undefined'?[]:listen100English),...(typeof pair99English==='undefined'?[]:pair99English),...(typeof box98English==='undefined'?[]:box98English),...(typeof count97English==='undefined'?[]:count97English),...(typeof weather96English==='undefined'?[]:weather96English),...(typeof animal95English==='undefined'?[]:animal95English),...(typeof eja94English==='undefined'?[]:eja94English),...(typeof kerja93English==='undefined'?[]:kerja93English),...(typeof clock91English==='undefined'?[]:clock91English),...(typeof float89English==='undefined'?[]:float89English),...(typeof sense86English==='undefined'?[]:sense86English),...(typeof shape85English==='undefined'?[]:shape85English),...(typeof pack84English==='undefined'?[]:pack84English),...(typeof science83English==='undefined'?[]:science83English),...(typeof pop80English==='undefined'?[]:pop80English),...(typeof paint79English==='undefined'?[]:paint79English),...(typeof foot78English==='undefined'?[]:foot78English),...(typeof wau77English==='undefined'?[]:wau77English),...(typeof jar76English==='undefined'?[]:jar76English),...(typeof body75English==='undefined'?[]:body75English),...(typeof sense74English==='undefined'?[]:sense74English),...(typeof blocks73English==='undefined'?[]:blocks73English),...(typeof shape72English==='undefined'?[]:shape72English),...(typeof solid71English==='undefined'?[]:solid71English),...(typeof memory70English==='undefined'?[]:memory70English),...(typeof maze69English==='undefined'?[]:maze69English),...(typeof puzzle68English==='undefined'?[]:puzzle68English),...(typeof draw63English==='undefined'?[]:draw63English),...(typeof science65English==='undefined'?[]:science65English),...(typeof body64English==='undefined'?[]:body64English),...(typeof shape62English==='undefined'?[]:shape62English),...(typeof colour61English==='undefined'?[]:colour61English)]);
const legs35=new Map([
 ['ular',0],['ikan',0],['jerung',0],['lumba-lumba',0],['paus',0],
 ['itik',2],['burung enggang',2],['burung hantu',2],['merak',2],['flamingo',2],['burung helang',2],['burung merpati',2],['penguin',2],['ayam betina',2],
 ['kucing',4],['anjing',4],['arnab',4],['lembu',4],['kambing',4],['kuda',4],['gajah',4],['harimau',4],['tapir',4],['kuda belang',4],['zirafah',4],['buaya',4],['biri-biri',4],['singa',4],
 ['lebah',6],['rama-rama',6],['semut',6],['kumbang',6],['cengkerik',6],['nyamuk',6]
]);
const living35=new Set(['rama-rama','kucing','gajah','tapir','lembu','harimau','arnab','lebah','anjing','pokok','mawar','rumput']);
const sky35=new Map([
 ['Hujan lebat. Apa perlu dipakai di luar?','baju hujan'],['Hujan. Apa yang boleh dibuka untuk berlindung?','payung'],
 ['Panasnya! Apa yang melindungi kepala?','topi'],['Selepas bersukan, saya dahaga.','air'],
 ['Lihat langit selepas hujan. Cari jalur berwarna-warni.','pelangi'],['Baju basah. Jemur ketika cuaca bagaimana?','matahari'],
 ['Tanah kering. Siram dengan apa?','air'],['Apa yang memberi cahaya kepada pokok pada waktu siang?','matahari'],
 ['Pilih alat untuk menggali tanah.','penyodok'],['Di mana kita boleh menanam benih?','pasu tanaman'],
 ['Apa yang boleh tumbuh daripada biji mangga?','pokok'],['Cari bahagian pokok yang biasanya hijau.','daun'],
 ['Apa yang mencair menjadi air?','ais'],['Apa yang kita lihat di langit pada waktu siang dan memberi haba?','matahari'],
 ['Apa yang menarik paku besi?','magnet'],['Pilih benda hidup.','pokok'],
 ['Cari sumber cahaya di rumah.','lampu'],['Apa yang boleh digunakan untuk melihat objek kecil dengan lebih jelas?','kanta pembesar']
]);
const solar35=new Map([
 ['Planet manakah yang paling besar?','Musytari'],['Planet manakah yang dipanggil planet merah?','Marikh'],
 ['Planet manakah rumah kita?','Bumi'],['Planet manakah yang paling dekat dengan Matahari?','Utarid'],
 ['Planet manakah yang paling jauh daripada Matahari?','Neptun'],['Planet manakah yang paling panas?','Zuhrah']
]);
const help35=new Map([
 ['Ada rumah terbakar!','Bomba'],['Gas memasak bocor di dapur!','Bomba'],['Ada ular masuk ke dalam rumah!','Bomba'],
 ['Banjir! Ada orang terperangkap di dalam rumah!','Bomba'],['Kucing tersangkut di atas pokok yang tinggi!','Bomba'],
 ['Nenek pengsan!','Ambulans'],['Ada orang cedera dalam kemalangan!','Ambulans'],['Adik sakit teruk dan sukar bernafas!','Ambulans'],
 ['Ada orang mencuri beg!','Polis'],['Seorang kanak-kanak sesat di pasar!','Polis'],['Orang tidak dikenali cuba membuka pintu rumah!','Polis'],
 ['Penunggang basikal cedera parah selepas terjatuh.','Ambulans'],['Asap tebal keluar dari rumah jiran.','Bomba'],['Seseorang sedang mencuri kereta.','Polis']
]);
const safe35=new Map(selamat23.map(x=>[x.slice(1).split('|')[0],x[0]==='+']));
const manners35=new Map([...adab23,...courtesy30].map(x=>[x.slice(1).split('|')[0],x[0]==='+']));
const bm35=s=>s?.split('|')[0];
let n=0,banks=0;
const strip=v=>String(v).replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();
const lang=v=>tx9(v)||v.split('|')[0]||v.split('|')[1];
const num=v=>/^RM/.test(v)?Number(v.slice(2)):Number(v.replace(' sen',''));
const nums=v=>strip(v).match(/-?\\d+(?:\\.\\d+)?/g)?.map(Number)||[];
const eq=(x,y)=>String(x)===String(y);
function fail(m,q,reason,wanted){
 const k=m.id+':'+q.type+':'+reason;
 errors[k]=(errors[k]||0)+1;
 if(!examples[k])examples[k]={age:age(),lang:state.lang,f:q.fact20,c:strip(q.cue).slice(0,160),v:q.voice,got:strip(q.right),spoken:option17(q,q.right),exp:wanted};
}
function check(m,q,reason,ok,wanted){
 counts[reason]=(counts[reason]||0)+1;if(!ok)fail(m,q,reason,wanted)
}
for(const l of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=l;p().age=a;
 for(const m of catalog16.filter(x=>x.min<=a)){
  banks++;
  for(const q of pool20(m)){
   n++;
   const t=q.type,k=q.fact20,c=strip(q.cue),sp=option17(q,q.right);
   const question=bm35(q.voice[0]),spoken=bm35(sp[0]);
   const arr=k.includes(':')?k.slice(k.indexOf(':')+1).split(/[./]/).map(Number):[];
   check(m,q,'valid-choice',q.opts.includes(q.right)&&new Set(q.opts).size===q.opts.length&&q.opts.length>=2,q.right);
   if(q.colour61){const row=colour61rows.find(r=>r[0]===m.id&&r[3]===q.colour61.tag);check(m,q,'daily-colour-reviewed-answer',!!row&&q.colour61.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.colour61.why===row[8]&&q.colour61.side===row[7],row?.[5])}
   if(q.shape62){const row=shape62rows.find(r=>r[0]===m.id&&r[3]===q.shape62.tag);check(m,q,'shape-reviewed-answer',!!row&&q.shape62.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.shape62.why===row[8]&&q.shape62.side===row[7],row?.[5])}
   if(q.body64){const row=body64rows.find(r=>r[0]===m.id&&r[3]===q.body64.tag);check(m,q,'body-reviewed-answer',!!row&&q.body64.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.body64.why===row[8]&&q.body64.side===row[7],row?.[5])}
   if(q.science65){const row=science65rows.find(r=>r[0]===m.id&&r[3]===q.science65.tag);check(m,q,'science-reviewed-answer',!!row&&q.science65.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.science65.why===row[8]&&q.science65.side===row[7],row?.[5])}
   if(q.draw63){const row=draw63rows.find(r=>r.tag===q.draw63.tag);check(m,q,'draw-reviewed-answer',!!row&&m.id==='bentukLukis'&&a>=row.min&&q.voice[0]===row.prompt&&option17(q,q.right)[0]===row.label&&q.draw63.path===row.path,row?.label)}
   if(q.puzzle68){const r=puzzle68rows(m.id)[q.puzzle68.i];check(m,q,'puzzle-reviewed-picture',r[0]<=a&&q.puzzle68.tag===r[1]&&q.voice[0]===r[3]&&option17(q,q.right)[0]===r[2],r[2])}
   if(q.maze69){const r=q.maze69.row,p=maze69route(r);check(m,q,'maze-unique-solution',m.id==='maze'&&r[0]<=a&&p.length===r[5]+1&&q.right===maze69steps(r[1],p).map(d=>maze69arrows[d]).join(''),p)}
   if(q.memory70){const r=q.memory70.row,items=memory70deck(r,q.memory70.i);check(m,q,'memory-pair-layout',m.id==='memory'&&r[0]<=a&&q.right===r[3]&&new Set(items.map(x=>x.p)).size===r[1]*r[2]/2,r[3])}
   if(q.solid71){const r=q.solid71;check(m,q,'solid-3d-structure',m.id==='solid'&&r.min<=a&&q.right===solid71shape(r.s)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.s)}
   if(q.shape72){const r=q.shape72;check(m,q,'shape-reviewed-fact',shape72limited(m.id)&&r.min<=a&&q.right.includes('data-shape="'+r.answer+'"')&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.blocks73){const r=q.blocks73;check(m,q,'connected-shape-fit',blocks73limited(m.id)&&r.min<=a&&q.right.includes('data-model="'+r.s+'"')&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.s)}
   if(q.sense74){const r=q.sense74;check(m,q,'sense-reviewed-fact',sense74limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.body75){const r=q.body75;check(m,q,'body-reviewed-fact',body75limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.jar76){const r=q.jar76;check(m,q,'unique-measurement',jar76limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===(r.op==='fill'?r.y-r.x:r.op==='remove'?r.x-r.y:r.x+r.y)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,jar76id(r))}
   if(q.wau77){const r=q.wau77;check(m,q,'unique-progression',wau77limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===r.sequence[r.gap]&&r.sequence.every((v,i)=>i===0||v-r.sequence[i-1]===(r.down?-r.step:r.step))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,wau77id(r))}
   if(q.foot78){const r=q.foot78;check(m,q,'footwear-reviewed-fact',foot78limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.paint79){const r=q.paint79;check(m,q,'unique-paint-recipe',paint79limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===r.n*(r.target==='all'?r.blue+r.white:r.target==='blue'?r.blue:r.white)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,paint79id(r))}
   if(q.pop80){const r=q.pop80;check(m,q,'balloon-colour-fact',pop80limited(m.id)&&(r.replacement||r.min<=a)&&option17(q,q.right)[0]===pop80col[r.answer][0]&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.science83){const r=q.science83;check(m,q,'science-reviewed-fact',science83limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.pack84){const r=q.pack84;check(m,q,'packing-reviewed-fact',pack84limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.shape85){const r=q.shape85;check(m,q,'shape-applied-fact',shape85limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.sense86){const r=q.sense86;check(m,q,'sense-applied-fact',sense86limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.float89){const r=q.float89;check(m,q,'density-applied-fact',float89limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.clock91){const r=q.clock91;check(m,q,'clock-applied',m.id==='jam'&&r.min<=a&&q.opts.length===2&&new Set(q.opts).size===2&&(r.kind!=='addition'||r.target===(r.start+r.dur)%720),r.tag)}
   if(q.kerja93){const r=q.kerja93;check(m,q,'occupational-role-reviewed-fact',kerja93limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.weather96){const r=q.weather96;check(m,q,'weather-reviewed-fact',weather96limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.count97){const r=q.count97;check(m,q,'counting-reviewed-fact',count97limited(m.id)&&(+q.right===r.n)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.n)}
   if(q.box98){const r=q.box98;check(m,q,'lunch-reviewed-fact',box98limited(m.id)&&(+q.right===box98answer(r))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.pair99){const r=q.pair99;check(m,q,'matching-reviewed-fact',pair99limited(m.id)&&(+q.right===r.n)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.n)}
   if(q.listen100){const r=q.listen100;check(m,q,'listening-reviewed-context',listen100limited(m.id)&&(q.right===listen100choice(r.i))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.pay101){const r=q.pay101;check(m,q,'payment-reviewed-fact',pay101limited(m.id)&&(r.due===pay101sum(r.kind,r.values))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.train102){const r=q.train102;check(m,q,'ordering-reviewed-fact',train102limited(m.id)&&(+q.right===r.order[0])&&r.order.every((x,i)=>!i||(r.desc?r.order[i-1]>x:r.order[i-1]<x))&&new Set(q.opts).size===r.order.length,r.order.join('.'))}
   if(q.help105){const r=q.help105;check(m,q,'help-reviewed-context',help105limited(m.id)&&(q.right===help105choice(r.correct))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.missing107){const r=q.missing107;check(m,q,'missing-reviewed-fact',missing107limited(m.id)&&+q.right===r.mid&&r.full.every((n,i)=>!i||n-r.full[i-1]===(r.desc?-r.step:r.step))&&r.shown[r.at]===null&&new Set(q.opts).size===3,r.key)}
   if(q.twin108){const r=q.twin108;check(m,q,'matching-reviewed-object',twin108limited(m.id)&&q.right===twin108art(r.i)&&r.ids[0]===r.i&&new Set(q.opts).size===r.ids.length&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.shadow109){const r=q.shadow109;check(m,q,'shadow-reviewed-shape',shadow109limited(m.id)&&q.right===shadow109art(r.i)&&r.ids[0]===r.i&&new Set(q.opts).size===r.ids.length&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.odd110){const r=q.odd110;check(m,q,'odd-reviewed-property',odd110limited(m.id)&&q.right===q.opts[0]&&q.right.includes(odd110art(r.i,0))&&new Set(q.opts).size===3&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.plant111){const r=q.plant111;check(m,q,'plant-reviewed-practical-use',plant111limited(m.id)&&q.right===q.opts[0]&&q.right.includes(plant111art(r.i,'right'))&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.ride114){const r=q.ride114;check(m,q,'vehicle-reviewed-medium',ride114limited(m.id)&&q.right===q.opts[0]&&q.right.includes(ride114dest(r.medium,r.i))&&r.ids[0]===r.medium&&new Set(r.ids).size===r.ids.length&&new Set(q.opts).size===r.ids.length&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.pattern117){const r=q.pattern117;check(m,q,'pattern-reviewed-rule',pattern117limited(m.id)&&q.right===q.opts[0]&&q.right.includes('data-value="'+r.choices[0]+'"')&&new Set(q.opts).size===3&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.route119){const r=q.route119;check(m,q,'route-reviewed-rule',route119limited(m.id)&&q.right===q.opts[0]&&q.right.includes('data-code="'+r.choices[0].code+'"')&&new Set(q.opts).size===3&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.work121){const r=q.work121;check(m,q,'workplace-reviewed-rule',work121limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.artRight+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.kitchen122){const r=q.kitchen122;check(m,q,'kitchen-order-reviewed-rule',kitchen122limited(m.id)&&q.right===q.opts[0]&&JSON.stringify(option17(q,q.right))===JSON.stringify(r.steps)&&q.right.includes('data-order="complete"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.save123){const r=q.save123;check(m,q,'savings-reviewed-rule',save123limited(m.id)&&q.right===q.opts[0]&&(r.kind==='number'?r.amount===r.goal-r.have&&q.right===save123numeric(r.amount)&&JSON.stringify(option17(q,q.right))===JSON.stringify(save123cashVoice(r.amount)):option17(q,q.right)[0]===save123say(r.answer)&&q.right.includes('data-art="'+r.i+'"'))&&new Set(q.opts).size===q.opts.length&&(r.kind==='number'?q.opts.length===r.vals.length:q.opts.length===2)&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.sense124){const r=q.sense124;check(m,q,'new-sensory-reviewed-rule',sense124limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.i+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.lantern127){const r=q.lantern127;check(m,q,'new-lantern-reviewed-rule',lantern127limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.i+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.match128){const r=q.match128;check(m,q,'new-colour-matching-reviewed-rule',match128limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.i+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.body131){const r=q.body131;check(m,q,'new-body-coordination-reviewed-rule',body131limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.i+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.crayon132){const r=q.crayon132;check(m,q,'new-crayon-technique-reviewed-rule',crayon132limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art="'+r.i+'"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}
   if(q.young60){const row=young60rows.find(r=>r[0]===m.id&&r[3]===q.young60.tag);check(m,q,'young-reviewed-answer',!!row&&q.young60.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.young60.why===row[8]&&q.young60.side===row[7],row?.[5])}
   if(q.pack59){const row=pack59rows.find(r=>r[2]===q.pack59.tag);check(m,q,'pack-reviewed-answer',!!row&&q.pack59.source===row[1]&&m.id==='pack10'&&a>=row[0]&&q.voice[0]===row[3]&&option17(q,q.right)[0]===row[4]&&q.pack59.why===row[7],row?.[4])}
   if(q.colour58){const row=colour58rows.find(r=>r[3]===q.colour58.tag);check(m,q,'colour-reviewed-answer',!!row&&q.colour58.i===row[2]&&m.id===row[0]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.colour58.why===row[7],row?.[5])}
   if(q.spatial57){const row=spatial57rows.find(r=>r[2]===q.spatial57.tag);check(m,q,'spatial-reviewed-answer',!!row&&q.spatial57.i===row[1]&&a>=row[0]&&q.voice[0]===row[3]&&option17(q,q.right)[0]===row[4]&&q.spatial57.why===row[6],row?.[4])}
   check(m,q,'valid-audio',sp.length&&sp.every(x=>typeof x==='string'&&x&&!/undefined|NaN/.test(x)),sp);
   check(m,q,'nonblank',q.opts.every(s=>typeof s==='string'&&s.trim()&&!/undefined|NaN/.test(s)),q.opts.map(strip));
   // All choices, not only the one marked correct. English is stored locally;
   // Malay-only entries deliberately use the offline Malay voice.
   for(const v of [...q.voice,...q.opts.flatMap(v=>option17(q,v))]){
    const english=v?.split('|')[1];
    check(m,q,'all-spoken-tokens',typeof v==='string'&&v.length>0&&!/undefined|NaN/.test(v)&&(!english||allEn35.has(english)),v)
   }
   if(t==='sky')check(m,q,'science-context',sky35.has(question)&&sky35.get(question)===spoken,sky35.get(question));
   if(t==='task17'&&m.cat==='angkasa')check(m,q,'solar-system',solar35.has(question)&&solar35.get(question)===spoken,solar35.get(question));
   if(t==='who')check(m,q,'emergency-service',help35.has(question)&&help35.get(question)===spoken,help35.get(question));
   if(t==='q18n0'){
    const x=bm35(q.voice[0]),y=bm35(q.voice[2]),expected=legs35.get(x)>legs35.get(y)?x:y;
    check(m,q,'animal-legs',legs35.has(x)&&legs35.has(y)&&legs35.get(x)!==legs35.get(y)&&spoken===expected,expected)
   }
   if(t==='q18n1'){
    const x=bm35(q.voice[0]),y=bm35(q.voice[2]),expected=living35.has(x)?x:y;
    check(m,q,'living-thing',living35.has(x)!==living35.has(y)&&spoken===expected,expected)
   }
   if(q.job23!==undefined)check(m,q,'occupation-label',sp[0]===nm9(JOBS9[q.job23]),nm9(JOBS9[q.job23]));
   if(q.positive23!==undefined){
    const map=t==='safe23'?safe35:manners35,source=map.get(question);
    // New/revised source items may be supplied by edit26. The runtime label
    // must always agree with the selected action's explicit classification.
    check(m,q,'action-label',(t==='safe23'?spoken==='Selamat':spoken==='Adab baik')===q.positive23,q.positive23);
    if(source!==undefined)check(m,q,'action-source',source===q.positive23,source)
   }
   if(['word','listen','match','pack','shop','feed17','travel','half17','care17','cook17','letter','shade','colour17','sort','solid17','flockName22'].includes(t)&&q.voice.length===1&&!q.voice[0].startsWith('♪'))
    check(m,q,'literal-name',q.voice[0]===sp[0],q.voice[0]);
   if(t.startsWith('syllable'))check(m,q,'syllable-sound',sp[0]===q.right.toLowerCase()+'|',q.right.toLowerCase()+'|');
   if(/^[+*/-]:\\d+\\.\\d+$/.test(k)&&['add','sub','product17','share','price','change','save17'].includes(t)){
    const [x,y]=arr,op=k[0],wanted=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:x/y;
    check(m,q,'arithmetic',num(q.right)===wanted,wanted);
    const vals=nums(c);
    if(vals.length===2)check(m,q,'arithmetic-cue',op==='+'||op==='*'?eq(vals.sort((x,y)=>x-y),[x,y].sort((x,y)=>x-y)):eq(vals,[x,y]),[x,y])
   }
   if(t==='before'&&k.startsWith('?:'))check(m,q,'missing-addend',num(q.right)===arr[1]-arr[0],arr[1]-arr[0]);
   if(t==='q18n16'&&k.startsWith('bus:'))check(m,q,'bus',num(q.right)===arr[0]-arr[1]+arr[2],arr[0]-arr[1]+arr[2]);
   if(t==='q18n7')check(m,q,'money-change',num(q.right)===arr[0]-arr[1]-arr[2],arr[0]-arr[1]-arr[2]);
   if(t==='q18n9')check(m,q,'money-sen',num(q.right)===arr[0]+arr[1],arr[0]+arr[1]);
   if(t==='q18n35')check(m,q,'money-savings',num(q.right)===arr[0]*arr[1],arr[0]*arr[1]);
   if(t==='q18n28')check(m,q,'money-difference',num(q.right)===Math.abs(arr[1]-arr[0]),Math.abs(arr[1]-arr[0]));
   if(t==='sen21')check(m,q,'money-total',num(q.right)===arr.reduce((x,y)=>x+y,0)/100,arr.reduce((x,y)=>x+y,0)/100);
   if(t==='rm17')check(m,q,'money-value',strip(q.right)===strip(q.cue),strip(q.cue));
   if(t==='q18n6'){
    let ps=nums(c),j=ps.indexOf(Math.min(...ps));
    check(m,q,'money-cheapest',ps.length===2&&ps[0]!==ps[1]&&sp[0]===q.voice[j*3],q.voice[j*3])
   }
   if(['before17','after17','middle17'].includes(t)){
    let ns=nums(c),target=t==='before17'?ns[0]-1:ns[0]+1;
    check(m,q,'consecutive',num(q.right)===target&&(t!=='middle17'||ns[1]===ns[0]+2),target)
   }
   if(t==='q18n10'){
    const ns=nums(c),target=2*ns[2]-ns[1];
    check(m,q,'sequence',ns[1]-ns[0]===ns[2]-ns[1]&&num(q.right)===target,target)
   }
   if(t==='time'){
    let [h,min]=q.right.split(':').map(Number),minute=Number(q.cue.match(/M50 50V20" transform="rotate\\(([^ ]+)/)?.[1]||0),hour=Number(q.cue.match(/M50 50V31".*?rotate\\(([^ ]+)/)?.[1]);
    check(m,q,'time-face',Math.abs((h+min/60)*30-hour)<.001&&min*6===minute,q.right)
   }
   if(t==='tank22')check(m,q,'density',(arr[0]<arr[1])===sp[0].startsWith('Terapung'),arr[0]<arr[1]?'float':'sink');
   if(['growing22','rain22','weather22'].includes(t))check(m,q,'measurement',nums(q.right)[0]===Math.max(...arr),Math.max(...arr));
   if(q.pair22){
    const j=q.opts.indexOf(q.right),v=q.pair22.map(x=>x[q.kind22]);
    check(m,q,'planet-answer',t==='spot22'?c.includes(q.pair22[j][0]):v[j]===(t==='big22'?Math.max(...v):Math.min(...v)),v);
    if(t!=='spot22')check(m,q,'planet-visible-distinction',Number(v[0].toPrecision(3))!==Number(v[1].toPrecision(3)),v)
   }
   if(q.stack22)check(m,q,'stack',num(q.right)===q.stack22.reduce((x,y)=>x+y,0),q.stack22);
   if(q.jawi22)check(m,q,'jawi-initial',q.right===q.jawi22[0],q.jawi22[0]);
   if(q.word20||q.whole21){
    const w=q.word20||q.whole21;
    if(['spell','first17','q18n31'].includes(t)){
      const at=t==='first17'?0:t==='q18n31'?w.length-1:q.at21??q.slot20??c.indexOf('_');
      let target=w.toUpperCase()[Math.max(0,at)];
      check(m,q,'letter-position',q.right===target,[w,at,target])
    }
    if(['case21','hear21'].includes(t))check(m,q,'word-match',q.right.toLowerCase()===w,w);
    if(t.startsWith('syllable')){
      const row=dict20.syl.find(x=>x.replace(/-/g,'')===w),syllables=row?.split('-');
      check(m,q,'syllable-match',syllables&&q.right===(t==='syllableStart17'?syllables[0]:syllables.at(-1)),row)
    }
   }
  }
 }
}
console.log(JSON.stringify({n,banks,counts,errors,examples},null,2));
if(Object.keys(errors).length)throw Error('Answer audit failed');
`,ctx);
