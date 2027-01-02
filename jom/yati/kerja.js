// Pekerja latar supaya skrin tidak tersekat semasa suara dijana
import {load,speak} from './yati.js';
let q=Promise.resolve();
onmessage=e=>{let {id,t}=e.data;q=q.then(async()=>{try{if(t===undefined){await load();postMessage({id,ok:1})}else{let r=await speak(t);postMessage({id,ok:1,...r})}}catch(x){postMessage({id,err:String(x&&x.message||x)})}})};
