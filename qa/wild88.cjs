const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const rows=JSON.parse(fs.readFileSync('flock22.js','utf8').match(/^const flock22=(\[[^\n]+\]);$/m)[1]);
assert.equal(rows.length,500);for(const i of [0,1,2])assert.equal(new Set(rows.map(x=>x[i].normalize('NFC').toLowerCase())).size,500);
const expected={'Q26537':'Kunyit Kacat','Q795545':'Mata Putih Timur','Q25402':'Angsa Putih','Q27075597':'Gracupica contra'};
for(const [id,ms] of Object.entries(expected))assert.equal(rows.find(x=>x[0]===id)[1],ms);
const digest=x=>crypto.createHash('sha256').update(x).digest('hex'),audioSet=new Set(),imageSet=new Set(),pcmSet=new Set(),parts=new Map();
let minSeconds=Infinity,maxSeconds=0,minPeak=Infinity,totalSamples=0;
for(const [id,ms,en,[part,offset,audio,photo]] of rows){
 if(!parts.has(part))parts.set(part,fs.readFileSync('nature22/'+String(part).padStart(3,'0')+'.bin'));
 const bin=parts.get(part);assert.ok(offset>=0&&audio>100&&photo>100&&offset+audio+photo<=bin.length,id);
 const mp3=bin.subarray(offset,offset+audio),webp=bin.subarray(offset+audio,offset+audio+photo);
 assert.ok(mp3[0]===255||mp3.subarray(0,3).toString()==='ID3',id+' mp3');
 assert.equal(webp.subarray(0,4).toString(),'RIFF',id);assert.equal(webp.subarray(8,12).toString(),'WEBP',id);
 const md=digest(mp3),wd=digest(webp);assert.ok(!audioSet.has(md),id+' duplicate compressed call');assert.ok(!imageSet.has(wd),id+' duplicate compressed photograph');audioSet.add(md);imageSet.add(wd);
 const f=spawnSync('ffmpeg',['-v','error','-xerror','-f','mp3','-i','pipe:0','-ac','1','-ar','16000','-f','s16le','pipe:1'],{input:mp3,maxBuffer:2e6});
 assert.equal(f.status,0,id+' '+f.stderr.toString());let pcm=f.stdout;assert.ok(pcm.length>=22000&&pcm.length%2===0,id+' sample length');
 let peak=0,active=0;for(let i=0;i<pcm.length;i+=2){let abs=Math.abs(pcm.readInt16LE(i))/32768;peak=Math.max(peak,abs);if(abs>.008)active++}
 assert.ok(peak>=.012&&active>=500,id+' quiet');const pd=digest(pcm);assert.ok(!pcmSet.has(pd),id+' decoded duplicate');pcmSet.add(pd);
 const g=spawnSync('ffmpeg',['-v','error','-xerror','-f','webp_pipe','-i','pipe:0','-frames:v','1','-f','null','-'],{input:webp,maxBuffer:1e6});assert.equal(g.status,0,id+' photo '+g.stderr.toString());
 const duration=pcm.length/32000;minSeconds=Math.min(minSeconds,duration);maxSeconds=Math.max(maxSeconds,duration);minPeak=Math.min(minPeak,peak);totalSamples+=pcm.length/2;
}
assert.equal(audioSet.size,500);assert.equal(pcmSet.size,500);assert.equal(imageSet.size,500);
console.log(JSON.stringify({species:rows.length,uniqueMP3:audioSet.size,uniqueDecodedPCM:pcmSet.size,uniqueWebP:imageSet.size,realBinParts:parts.size,minSeconds,maxSeconds,minPeak,totalSamples},null,2));
