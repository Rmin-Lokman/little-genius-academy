const fs=require('fs'),vm=require('vm');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(x=>x[1]);
const src=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const data=vm.runInContext(src+';({bundle23,readingMap13,core:CLIPS9.en,dailyClips,voiceMap22,praise:PRAISE9,retry:RETRY9,ui:U9,extra:[...(typeof spatial57English==="undefined"?[]:spatial57English),...(typeof colour58English==="undefined"?[]:colour58English),...(typeof pack59English==="undefined"?[]:pack59English),...(typeof young60English==="undefined"?[]:young60English),...(typeof maze69English==="undefined"?[]:maze69English),...(typeof draw63English==="undefined"?[]:draw63English),...(typeof science65English==="undefined"?[]:science65English),...(typeof body64English==="undefined"?[]:body64English),...(typeof shape62English==="undefined"?[]:shape62English),...(typeof colour61English==="undefined"?[]:colour61English)]})',ctx);
fs.writeFileSync('qa/voice56-inventory.json',JSON.stringify(data,null,2));
for(const k of ['bundle23','readingMap13','core','dailyClips','voiceMap22']){console.log(k,Object.keys(data[k]).length);console.log(Object.keys(data[k]).slice(0,10))}
console.log('praise',data.praise);console.log('retry',data.retry);
console.log('Core short',Object.keys(data.core).filter(t=>t.length<4).slice(0,70));
