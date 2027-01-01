// Screening measurements, never a claim of semantic or human certification.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const clean=s=>String(s||'').normalize('NFKC').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().toLocaleLowerCase();
const unique=a=>new Set(a).size, rows={}, pairCounts=new Map(), stats={banks:0,raw:0,shortRaw:0,shortPrompts:0,shortSpoken:0,historyVerified:0,historyFail:0,exactCrossGameCandidates:0,answerAmbiguityBanks:0};
for(const m of catalog16)rows[m.id]={id:m.id,title:m.ms,min:m.min,ages:{}};
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
 const seen=new Map();
 for(const m of catalog16.filter(x=>x.min<=a)){
  keep20(m.id,[]);const bank=book19(m).bank16,ids=bank.map(q=>identity17(m,q)),full=new Set(ids);
  const prompts=bank.map(q=>clean(prompt30(m,q))),say=bank.map((q,i)=>prompts[i]+'|'+(q.voice||[]).map(tx9).map(clean).join('/'));
  const answers=bank.map(q=>{try{return (option17(q,q.right)||[]).map(tx9).map(clean).join('/')}catch{return ''}});
  const cues=bank.map(q=>String(q.cue||''));
  let ambiguous=0,missingCorrect=0,emptySpeech=0;
  for(let i=0;i<bank.length;i++){
   const q=bank[i];if(Array.isArray(q.opts)&&q.opts.length){if(q.opts.filter(x=>x===q.right).length!==1)missingCorrect++;const labels=q.opts.map(o=>{try{return (option17(q,o)||[]).map(tx9).map(clean).join('/')}catch{return ''}}).filter(Boolean);if(unique(labels)<labels.length)ambiguous++}if(!say[i].replace(/[|/]/g,''))emptySpeech++;
   if(!prompts[i]||!answers[i])continue;
   const signature=say[i]+'|'+answers[i];let prev=seen.get(signature);
   if(!prev){seen.set(signature,new Set([m.id]));continue}
   if(prev.has(m.id))continue;
   for(const other of prev){const key=[other,m.id].sort().join(' / ');pairCounts.set(key,(pairCounts.get(key)||0)+1);stats.exactCrossGameCandidates++}
   prev.add(m.id)
  }
  const played=ids.slice(0,Math.min(500,ids.length));keep20(m.id,played);
  const after=book19(m).bank16,chosen=new Set(played),remaining=after.map(q=>identity17(m,q)),historyOK=full.size===ids.length&&remaining.every(k=>!chosen.has(k))&&remaining.length===ids.length-played.length;
  keep20(m.id,[]);
  const metrics={records:bank.length,uniqueIds:full.size,distinctPrompt:unique(prompts),distinctSpokenQuestion:unique(say),distinctCueMarkup:unique(cues),nonrepeatingSessions:Math.floor(full.size/5),history500Check:historyOK,missingCorrect,duplicateSpokenChoices:ambiguous,emptySpeech};
  (rows[m.id].ages[a]??={})[lang]=metrics;
  stats.banks++;stats.raw+=bank.length;if(bank.length<500)stats.shortRaw++;if(metrics.distinctPrompt<500)stats.shortPrompts++;if(metrics.distinctSpokenQuestion<500)stats.shortSpoken++;if(historyOK)stats.historyVerified++;else stats.historyFail++;if(ambiguous||missingCorrect)stats.answerAmbiguityBanks++;
 }
}
const games=Object.values(rows),shortGames=games.filter(r=>Object.values(r.ages).some(l=>Object.values(l).some(b=>b.records<500))).length;
const exactPromptGames=games.filter(r=>Object.values(r.ages).every(l=>Object.values(l).every(b=>b.distinctPrompt>=500))).length;
({stats,shortGames,exactPromptGames,topCrossGameCandidates:[...pairCounts].sort((a,b)=>b[1]-a[1]).slice(0,50),games});
`,ctx);
fs.writeFileSync('goal-audit66.json',JSON.stringify(out,null,2));
console.log('AUDIT66_SUMMARY',JSON.stringify({stats:out.stats,shortGames:out.shortGames,exactPromptGames:out.exactPromptGames,topCrossGameCandidates:out.topCrossGameCandidates}));
for(const g of out.games)console.log('AUDIT66_GAME',JSON.stringify(g));
console.log('Screening only: exact text/cue matching, historical ID simulation and answer-label diagnostics do not certify semantic validity, artwork uniqueness, physical devices, language fluency or KPM approval.');
