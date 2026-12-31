import fs from 'node:fs';
import assert from 'node:assert/strict';
import createVoice54 from './dist/voice54.mjs';
const start=performance.now(),mod=await createVoice54({wasmBinary:fs.readFileSync(new URL('./dist/voice54.wasm',import.meta.url))});
assert.equal(mod._lga_voice_init(),1);
const initMs=Math.round(performance.now()-start);
const phrases=['Well done! You found the right answer.','Which fruit has a crown of green leaves?','What is seven plus three?','Choose one and put it into the basket.','Ibu wants pandan leaves to add fragrance to rice.','Look at the picture and choose the best answer.'];
const timings=[];
for(const phrase of phrases){
 const t=performance.now(),bytes=new TextEncoder().encode(phrase),p=mod._malloc(bytes.length+1);
 mod.HEAPU8.set(bytes,p);mod.HEAPU8[p+bytes.length]=0;
 const samples=mod._lga_speak(p);mod._free(p);
 const rate=mod._lga_rate(),nch=mod._lga_channels(),offset=mod._lga_samples()>>1;
 assert.ok(samples>rate/4&&samples<rate*30,phrase);
 assert.equal(nch,1);assert.ok(rate>=8000&&rate<=48000);
 const pcm=new Int16Array(mod.HEAP16.subarray(offset,offset+samples));
 assert.ok(pcm.some(x=>Math.abs(x)>100),phrase);
 timings.push({phrase,generateMs:Math.round(performance.now()-t),duration:Math.round(samples/rate*100)/100});
 if(phrase===phrases[0]){
  const header=Buffer.alloc(44);header.write("RIFF",0);header.writeUInt32LE(36+pcm.byteLength,4);header.write("WAVEfmt ",8);header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);header.writeUInt32LE(rate,24);header.writeUInt32LE(rate*2,28);header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);header.write("data",36);header.writeUInt32LE(pcm.byteLength,40);fs.writeFileSync(new URL('./dist/sample.wav',import.meta.url),Buffer.concat([header,Buffer.from(pcm.buffer)]));
 }
 mod._lga_release();
}
mod._lga_close();
const report={wasmBytes:fs.statSync(new URL('./dist/voice54.wasm',import.meta.url)).size,initMs,timings};console.log(JSON.stringify(report,null,2));fs.writeFileSync(new URL('./dist/report.json',import.meta.url),JSON.stringify(report,null,2));assert.ok(report.wasmBytes<12*1024*1024);
