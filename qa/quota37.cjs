const fs=require('node:fs');
if(process.env.GITHUB_ACTIONS!=='true')throw Error('Quota injection is CI-only; refusing to modify production worker');
const old=fs.readFileSync('sw.js','utf8');
if(old.includes('const nativePut37='))throw Error('Quota injection already in worker');
const prefix=`// CI-only injection; production worker is unmodified.
const nativePut37=Cache.prototype.put;
Cache.prototype.put=function(key,res){
 const url=typeof key==='string'?key:key.url||String(key);
 if(/(?:deria30\\.webp|sahabat36\\.webp|daily\\.bin)$/.test(url))return Promise.reject(new DOMException('Simulated CacheStorage limit','QuotaExceededError'));
 return nativePut37.call(this,key,res)
};
`;
fs.writeFileSync('sw.js',prefix+old);
