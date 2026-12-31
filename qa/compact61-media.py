"""Prototype media compaction: retain all record IDs, dimensions and duration.
Only replace a clip if it passes measured spectral/duration guards. No new audio is synthesized.
Run in a checked-out candidate; original historical assets remain in git.
"""
import argparse, collections, concurrent.futures, io, json, math, pathlib, re, subprocess, os
import numpy as np
from scipy.signal import stft,correlate
from PIL import Image
P=pathlib.Path

def ff(args,data):
 p=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error',*args],input=data,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
 if p.returncode:raise ValueError(p.stderr.decode(errors='replace'))
 return p.stdout

def decode(raw):return np.frombuffer(ff(['-f','mp3','-i','pipe:0','-ac','1','-ar','32000','-f','f32le','pipe:1'],raw),dtype='<f4')

def score(a,b):
 if abs(len(a)-len(b))>3200 or min(len(a),len(b))<1000:return False,None
 v=correlate(b,a,mode='full',method='fft');lag=int(np.argmax(v))-(len(a)-1)
 if abs(lag)>3200:return False,None
 if lag>=0:b=b[lag:]
 else:a=a[-lag:]
 n=min(len(a),len(b));a=a[:n];b=b[:n];
 _,_,x=stft(a,fs=32000,nperseg=512,noverlap=256);_,_,y=stft(b,fs=32000,nperseg=512,noverlap=256)
 x=np.abs(x)**2;y=np.abs(y)**2;freq=np.arange(x.shape[0])*32000/512;p=x.sum(axis=1);q=y.sum(axis=1);bands=[]
 for low,high in [(0,1000),(1000,2000),(2000,4000),(4000,6000),(6000,8000),(8000,12000),(12000,16001)]:
  mask=(freq>=low)&(freq<high);v=p[mask].sum();w=q[mask].sum()
  if v>p.sum()*.02:bands.append(float(10*np.log10((w+1e-15)/(v+1e-15))))
 if not bands:return False,None
 corr=float(np.corrcoef(a,b)[0,1]);rms=float(20*np.log10((np.sqrt(np.mean(b*b))+1e-15)/(np.sqrt(np.mean(a*a))+1e-15)))
 stats={'corr':round(corr,4),'bandMin':round(min(bands),3),'bandMax':round(max(bands),3),'rmsDb':round(rms,3)}
 # Conservative acoustic guard, not a human listening certification.
 return bool(corr>=.90 and min(bands)>=-2.5 and max(bands)<=2.5 and abs(rms)<=1.5),stats

def compact_audio(raw):
 a=decode(raw)
 for rate in (32,40,48):
  b=ff(['-f','mp3','-i','pipe:0','-ac','1','-ar','32000','-c:a','libmp3lame','-b:a',f'{rate}k','-f','mp3','pipe:1'],raw)
  if len(b)>=len(raw):break
  ok,stats=score(a,decode(b))
  if ok:return b,{'rate':rate,**stats}
 return raw,{'rate':'original'}

def compact_image(raw,photo):
 im=Image.open(io.BytesIO(raw));im.load();mode='RGBA' if 'A' in im.mode else 'RGB';im=im.convert(mode);orig=np.asarray(im,dtype=np.float32)
 for quality in ([65,73,80] if photo else [73,80,86]):
  b=io.BytesIO();im.save(b,'WEBP',quality=quality,method=5);data=b.getvalue()
  if len(data)>=len(raw):break
  decoded=Image.open(io.BytesIO(data)).convert(mode);assert decoded.size==im.size
  diff=float(np.mean((orig-np.asarray(decoded,dtype=np.float32))**2));psnr=99 if diff==0 else 10*math.log10(255**2/diff)
  if psnr>=(30 if photo else 32):return data,{'quality':quality,'psnr':round(psnr,3),'width':im.width,'height':im.height}
 return raw,{'quality':'original','width':im.width,'height':im.height}

def js_table(root,name):
 s=(root/(name+'.js')).read_text();prefix=s[:s.index('[')];suffix=s[s.rindex(']')+1:];return json.loads(s[len(prefix):s.rindex(']')+1]),prefix,suffix

def run(src,out,ui_manifest,include_ui=True):
 out.mkdir(parents=True,exist_ok=True);counts=collections.Counter();total=collections.Counter();stats=[];touched=[]
 local,lp,ls=js_table(src,'local22');flock,fp,fs=js_table(src,'flock22');vehicles,vp,vs=js_table(src,'angkut23');
 assert len(local)+len(flock)==516 and len(vehicles)==500
 orig_ids=[r[0] for r in local+flock], [r[0] for r in vehicles]
 # Individual records are never recreated or renamed. Preserve unrelated bytes between records.
 arrays={'local22':local,'flock22':flock,'angkut23':vehicles};groups=collections.defaultdict(list)
 for table in ('local22','flock22'):
  for idx,row in enumerate(arrays[table]):
   part,o,n,*extra=row[3];b=extra[0] if extra else 0;groups[f'nature22/{part:03}.bin'].append((o,n,b,table,idx))
 for idx,row in enumerate(vehicles):
  part,o,b=row[3:];groups[f'bekal23/{part}.bin'].append((o,0,b,'angkut23',idx))
 # VoiceMap22 currently uses parts 2 and 3; ensure no untracked offset is moved.
 vtext=(src/'voice22.js').read_text();voice=json.loads(vtext[vtext.index('{'):vtext.rindex('}')+1]);voiceparts={f'nature22/{r[0]:03}.bin' for r in voice.values()};assert not voiceparts.intersection(groups),voiceparts.intersection(groups)
 def convert_pack(item):
  name,records=item;raw=(src/name).read_bytes();new=bytearray();cursor=0;localstats=[];updates=[]
  for offset,n,b,table,idx in sorted(records):
   assert cursor<=offset<=len(raw) and offset+n+b<=len(raw),(name,offset,n,b,cursor,len(raw))
   new.extend(raw[cursor:offset]);start=len(new)
   if n:
    result,d=compact_audio(raw[offset:offset+n]);new.extend(result);localstats.append(('animalAudio',n,len(result),d))
   else:result=b''
   if b:
    photo,d=compact_image(raw[offset+n:offset+n+b],True);new.extend(photo);localstats.append(('photo',b,len(photo),d))
   else:photo=b''
   updates.append((table,idx,start,len(result),len(photo)));cursor=offset+n+b
  new.extend(raw[cursor:]);assert len(new)<=len(raw)
  return name,bytes(new),updates,localstats,len(raw)
 with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
  for name,new,updates,localstats,old_size in ex.map(convert_pack,groups.items()):
   p=out/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(new);touched.append(name)
   for table,idx,offset,n,b in updates:
    row=arrays[table][idx]
    if table=='angkut23':row[4:6]=[offset,b]
    else:row[3][1:3]=[offset,n];row[3][3:]=[b] if len(row[3])>3 else []
   for kind,old,new_size,d in localstats:
    counts[kind]+=1;total[kind+'Original']+=old;total[kind+'New']+=new_size;stats.append([kind,old,new_size,d])
 for table,rows,prefix,suffix in [('local22',local,lp,ls),('flock22',flock,fp,fs),('angkut23',vehicles,vp,vs)]:
  (out/(table+'.js')).write_text(prefix+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+suffix);touched.append(table+'.js')
 assert orig_ids==([r[0] for r in local+flock],[r[0] for r in vehicles]);assert counts['animalAudio']==516 and counts['photo']==1000
 if include_ui:
  for path,size in ui_manifest.items():
   if not path.endswith('.webp'):continue
   name=path[2:];p=src/name
   if not p.exists() or p.stat().st_size!=size:continue
   raw=p.read_bytes();new,d=compact_image(raw,False);(out/name).write_bytes(new);touched.append(name);counts['uiArt']+=1;total['uiArtOriginal']+=len(raw);total['uiArtNew']+=len(new);stats.append(['uiArt',len(raw),len(new),d])
 report={'counts':dict(counts),'bytes':dict(total),'touched':touched,'measurements':stats};(out/'compact61-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps({'counts':counts,'bytes':total,'files':len(touched)}))

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--source',default='.');p.add_argument('--out',required=True);p.add_argument('--manifest',required=True);p.add_argument('--no-ui',action='store_true');args=p.parse_args();run(P(args.source),P(args.out),json.loads(P(args.manifest).read_text()),not args.no_ui)
