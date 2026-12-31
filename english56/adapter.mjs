// Nonproduction test adapter of the same US-English SLT voice as pack generation.
// Preserve Malaysian terms, real sounds, and existing recordings when shipped.
// A worker owns this class so speech synthesis does not block the UI.
import createVoice from './voice54.mjs';
export async function newEnglishVoice(wasmBinary){
 const mod=await createVoice({wasmBinary});
 if(!mod._lga_voice_init())throw Error('English init');
 let closed=false;
 return {
  speak(text){
   if(closed)throw Error('Voice closed');
   const sentence=String(text).normalize('NFKC').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').trim();
   if(!sentence||sentence.length>320)throw Error('Invalid utterance');
   const bytes=new TextEncoder().encode(sentence),ptr=mod._malloc(bytes.length+1);
   if(!ptr)throw Error('Text allocation');
   let pcm,rate;
   try{
    mod.HEAPU8.set(bytes,ptr);mod.HEAPU8[ptr+bytes.length]=0;
    const count=mod._lga_speak(ptr),offset=mod._lga_samples()>>1;
    rate=mod._lga_rate();
    if(!count||rate!==16000||mod._lga_channels()!==1||count>rate*60)throw Error('Invalid PCM');
    pcm=new Int16Array(mod.HEAP16.subarray(offset,offset+count));
   }finally{mod._free(ptr);mod._lga_release()}
   // WAV little endian. Normalize up to +2 dB, but never clip.
   const view=new DataView(new ArrayBuffer(44+2*pcm.length));
   const write=(p,v)=>[...v].forEach((c,i)=>view.setUint8(p+i,c.charCodeAt(0)));
   write(0,'RIFF');view.setUint32(4,36+pcm.length*2,true);write(8,'WAVEfmt ');
   view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
   view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
   write(36,'data');view.setUint32(40,pcm.length*2,true);
   let max=1;for(const v of pcm)max=Math.max(max,Math.abs(v));
   if(max<100)throw Error('Voice silent');
   const gain=Math.min(1.2589,31000/max);
   pcm.forEach((v,i)=>view.setInt16(44+2*i,Math.round(v*gain),true));
   return {data:view.buffer,ms:Math.round(pcm.length/rate*1000),type:'audio/wav'}
  },
  close(){if(!closed){closed=true;mod._lga_close()}},
  get closed(){return closed}
 };
}
