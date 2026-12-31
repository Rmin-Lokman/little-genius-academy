const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('kid9.js','utf8').split('function yatiKerja9(')[1].split('let yatiGagal9=')[0];
let last,mode='ok';
class Worker{
 constructor(){last=this;this.terminated=0}
 terminate(){this.terminated++}
 postMessage({id,t}){
  const m=mode;
  if(m==='hang')return;
  queueMicrotask(()=>this.onmessage?.({data:m==='error'?{id,err:'23308480'}:{id,ok:1,blob:t}}))
 }
}
const ctx=vm.createContext({Worker,setTimeout,clearTimeout,Error});
vm.runInContext('function yatiKerja9('+code,ctx);
(async()=>{
 const open=()=>vm.runInContext('yatiKerja9(true)',ctx);
 const a=await open();const w=last;assert.equal(a.closed,false);
 assert.equal((await a.speak('Selamat pagi.')).blob,'Selamat pagi.');
 mode='hang';const pending=a.speak('Sedang menunggu');const rejection=assert.rejects(pending,/closed/);
 a.close();await rejection;a.close();assert.equal(w.terminated,1);assert.equal(a.closed,true);
 await assert.rejects(a.speak('Tidak boleh selepas tutup'),/closed/);
 mode='error';await assert.rejects(open(),/23308480/);assert.equal(last.terminated,1);
 mode='ok';const b=await open(),other=last;assert.equal((await b.speak('Cuba lagi.')).blob,'Cuba lagi.');b.close();assert.equal(other.terminated,1);
 console.log('Voice54 PASS: session disposal, rejection of pending synthesis, numeric init failure cleanup and successful reopening');
})().catch(e=>{console.error(e);process.exitCode=1});
