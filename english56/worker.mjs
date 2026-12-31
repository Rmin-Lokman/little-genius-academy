// Runtime SLT voice. All binaries are same-origin, exact-hash checked.
import {newEnglishVoice} from './adapter.mjs';
import {modelSHA,modelSizes} from './model-info.mjs';
let voice,queue=Promise.resolve();
async function start(){
 if(voice&&!voice.closed)return;
 const data=new Uint8Array(modelSizes.reduce((a,b)=>a+b,0));
 let offset=0;
 for(let i=0;i<modelSizes.length;i++){
  const url=new URL('./model/'+String(i).padStart(2,'0')+'.bin',import.meta.url).href;
  let r;
  try{r=await fetch(url,{headers:{'X-Local-Pack':'1'}})}catch{}
  if(!r?.ok)r=await fetch(url);
  if(!r?.ok)throw Error('English model part '+i);
  const part=new Uint8Array(await r.arrayBuffer());if(part.length!==modelSizes[i])throw Error('English model length');
  data.set(part,offset);offset+=part.length
 }
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
 if(digest!==modelSHA)throw Error('English model integrity');
 voice=await newEnglishVoice(data);
}
self.onmessage=e=>{
 const {id,text}=e.data; queue=queue.then(async()=>{
  try{
   await start();
   if(text===undefined){self.postMessage({id,ok:true});return}
   const result=voice.speak(text);self.postMessage({id,ok:true,...result},[result.data])
  }catch(error){self.postMessage({id,error:String(error?.message||error)})}
 })
};
