const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const {ix,bytes}=vm.runInNewContext(fs.readFileSync('guru90-index.js','utf8')+';({ix:guru90Index,bytes:guru90Bytes})');
const bin=fs.readFileSync('guru90.bin'),hex=b=>crypto.createHash('sha256').update(b).digest('hex'),audit=JSON.parse(fs.readFileSync('clone/guru90-audio-audit.json','utf8'));
assert.equal(bytes,bin.length);assert.equal(hex(bin),audit.sha256);assert.equal(Object.keys(ix).length,7);let at=0,seen=new Set(),pcmSeen=new Set();
for(const [phrase,[offset,n,ms]] of Object.entries(ix)){
 const r=audit.cues.find(x=>x.phrase===phrase);assert.ok(r);assert.equal(offset,at);assert.equal(ms,r.ms);assert.ok(n>1000);const clip=bin.subarray(offset,offset+n);at+=n;assert.equal(hex(clip),r.mp3_sha256);seen.add(hex(clip));
 const pcm=cp.execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-f','mp3','-i','pipe:0','-f','s16le','-ac','1','-ar','24000','pipe:1'],{input:clip});let rms=0,peak=0;
 // ffmpeg decoding from a non-seekable input may include the final MP3 padding.
 for(let i=0;i<pcm.length;i+=2){const v=pcm.readInt16LE(i)/32768;rms+=v*v;peak=Math.max(peak,Math.abs(v));}
 rms=Math.sqrt(rms/(pcm.length/2));assert.ok(Math.abs(pcm.length/48-ms)<90,phrase);assert.ok(peak>.2&&peak<.98&&rms>.04&&rms<.13,phrase);pcmSeen.add(hex(pcm));
}
assert.equal(at,bin.length);assert.equal(seen.size,7);assert.equal(pcmSeen.size,7);
console.log('Guru90 audio technical checks',JSON.stringify({clips:seen.size,distinctPCM:pcmSeen.size,bytes,peakRange:audit.cues.map(r=>r.peak)}));
