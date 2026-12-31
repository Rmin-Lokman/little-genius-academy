import fs from 'node:fs';
import assert from 'node:assert/strict';
import {newEnglishVoice} from '../english56/adapter.mjs';
const inv=JSON.parse(fs.readFileSync('qa/voice56-inventory.json'));
const keep=new Set([...JSON.parse(fs.readFileSync('qa/retained56-list.json')).map(x=>x[0]),...Object.keys(inv.dailyClips),...Object.keys(inv.voiceMap22)]);
const all=[...new Set([...Object.keys(inv.core),...Object.keys(inv.readingMap13),...Object.keys(inv.bundle23),...(inv.extra||[])])].filter(x=>!keep.has(x));
const parts=fs.readdirSync('english56/model').sort().map(x=>fs.readFileSync('english56/model/'+x)),model=Buffer.concat(parts);
const voice=await newEnglishVoice(model),failures=[],timings=[];
for(let i=0;i<all.length;i++){
 const p=all[i],t=performance.now();
 try{const r=voice.speak(p);assert.ok(r.data.byteLength>=44+3200&&r.ms>=100&&r.ms<=60000);timings.push(performance.now()-t)}
 catch(e){failures.push([p,e.message])}
 if((i+1)%1000===0)console.log('Generated speech',i+1,'/',all.length,'errors',failures.length);
}
voice.close();timings.sort((a,b)=>a-b);const report={total:all.length,generated:timings.length,failures,p50:Math.round(timings[Math.floor(timings.length*.5)]),p95:Math.round(timings[Math.floor(timings.length*.95)]),max:Math.round(timings.at(-1))};
fs.writeFileSync('lean56-speech-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({...report,failures:failures.slice(0,20)}));assert.equal(failures.length,0);
