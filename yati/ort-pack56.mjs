import {gunzipSync} from './fflate56.mjs';
const parts=["./ort56/00.bin","./ort56/01.bin","./ort56/02.bin","./ort56/03.bin","./ort56/04.bin","./ort56/05.bin","./ort56/06.bin","./ort56/07.bin"],size=2892500,originalSize=11210254,originalSHA="71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4";
export async function localOrt56(read,forceFallback=false){
 const data=new Uint8Array(size);let offset=0;
 for(const part of parts){
  const b=new Uint8Array(await read(part));
  const expected=Math.min(380000,size-offset);
  if(b.length!==expected)throw Error('ORT compressed part length');
  data.set(b,offset);offset+=b.length
 }
 if(offset!==size)throw Error('ORT compressed size');
 let raw;
 if(!forceFallback&&typeof DecompressionStream==='function'){
  try{raw=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}catch{}
 }
 if(!raw){const x=gunzipSync(data);raw=x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength)}
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),x=>x.toString(16).padStart(2,'0')).join('');
 if(raw.byteLength!==originalSize||hash!==originalSHA)throw Error('ORT integrity');
 return raw
}
