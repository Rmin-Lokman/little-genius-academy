"""Prepare classroom listening material. No token, accounts or unverified URLs."""
import urllib.error, threading
import json, pathlib, subprocess, urllib.request as ur, urllib.parse as up, time, re, html, sys, collections
root=pathlib.Path('wildlife')
dest=root/'pack'
dest.mkdir(exist_ok=True)
ua='LittleGeniusFamily/1.0 (https://github.com/Rmin-Lokman/little-genius-academy; educational animal sounds)'
gates={}
guard=threading.Lock()
def read(url,maxsize=16000000):
 host=up.urlsplit(url).hostname
 for attempt in range(3):
  with guard:
   wait=max(0,gates.get(host,0)-time.monotonic())
   gates[host]=time.monotonic()+wait+1.75
  if wait:time.sleep(wait)
  try:return fetch_file(url,maxsize)
  except urllib.error.HTTPError as err:
   if err.code not in (429,503):raise
   after=err.headers.get('Retry-After','')
   delay=max(int(after) if after.isdigit() else 0,20*2**attempt)
   print('Pause',host,delay,flush=True)
   with guard:gates[host]=max(gates.get(host,0),time.monotonic()+delay)
 raise ValueError('rate limit reached')
def fetch_file(url,maxsize=16000000):
 if up.urlsplit(url).hostname not in ['upload.wikimedia.org','thumb.wikimedia.org','commons.wikimedia.org','query.wikidata.org']:raise ValueError('host')
 req=ur.Request(url,headers={'User-Agent':ua})
 with ur.urlopen(req,timeout=25) as r:
  data=r.read(maxsize+1)
 if len(data)>maxsize:raise ValueError('too large')
 return data
def meta(titles):
 args=dict(action='query',format='json',formatversion=2,prop='imageinfo',iiprop='url|extmetadata|size|mime',iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription',iiurlwidth=330,titles='|'.join('File:'+t for t in titles))
 obj=json.loads(read('https://commons.wikimedia.org/w/api.php?'+up.urlencode(args)))
 if 'query' not in obj:raise ValueError(str(obj)[:190])
 return {x['title'][5:].replace(' ','_'):x['imageinfo'][0] for x in obj['query']['pages'] if x.get('imageinfo')}
def plain(x):return ' '.join(html.unescape(re.sub('<[^>]+>',' ',x)).split())
def credit(info):
 fields=info['extmetadata']
 vals=[plain(fields.get(k,{}).get('value','')) for k in ('Artist','LicenseShortName','LicenseUrl')]
 author,license,url=vals
 if not re.fullmatch(r'(CC BY(-SA)? (?:[1-4]\.0|2\.5)|CC0|Public domain)',license):raise ValueError('licence '+license)
 if not author and license not in ['CC0','Public domain']:raise ValueError('no author')
 if not url.startswith('https://creativecommons.org/'):url=''
 return [info['descriptionurl'],author,license,url]
def audio(info,out):
 if not info['mime'].startswith('audio/') and info['mime']!='application/ogg':raise ValueError('media')
 if info['size']>16000000:raise ValueError('oversize')
 data=read(info['url'])
 if not data.startswith((b'OggS',b'RIFF',b'ID3',b'fLaC',b'\xff')):raise ValueError('unknown format')
 ff=['ffmpeg','-loglevel','error','-nostdin','-protocol_whitelist','pipe','-i','pipe:0','-vn','-t','4','-ac','1','-ar','32000','-af','highpass=f=45,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,loudnorm=I=-19:TP=-3:LRA=8,afade=in:d=.04,afade=out:st=3.65:d=.35'.replace('d=.','d=0.'),'-b:a','64k','-f','mp3','pipe:1']
 res=subprocess.run(ff,input=data,stdout=subprocess.PIPE,timeout=18,check=True)
 if len(res.stdout)<4000:raise ValueError('short')
 out.write_bytes(res.stdout)
def catalog():
 query="""SELECT ?item ?name ?ms ?sci ?photo ?call WHERE {
  ?item wdt:P51 ?call; wdt:P18 ?photo; wdt:P225 ?sci; wdt:P3444 ?ebird; rdfs:label ?name.
  FILTER (LANG(?name) = "en") OPTIONAL { ?item rdfs:label ?ms FILTER(LANG(?ms) = "ms") }
 } LIMIT 6500"""
 results=json.loads(read('https://query.wikidata.org/sparql?'+up.urlencode({'format':'json','query':query})))['results']['bindings']
 names={}
 for row in results:
  d={k:v['value'] for k,v in row.items()}
  for attr in ['photo','call']:d[attr]=up.unquote(d[attr].split('/')[-1]).replace(' ','_')
  if not re.search(r'\.(jpg|jpeg|png)$',d['photo'],re.I) or not re.search(r'\.(ogg|oga|wav|mp3)$',d['call'],re.I):continue
  if len(d['sci'].split())!=2:continue
  names.setdefault(d['sci'],d)
 return sorted(names.values(),key=lambda x:('ms' not in x,x['sci']))
def main():
 out={}
 sources=json.loads((root/'sources.json').read_text())
 try:
  info=meta(list(sources.values()))
  print('Commons metadata:',len(info),flush=True)
  for k,v in sources.items():
   try:
    attr=credit(info[v]);time.sleep(.7)
    audio(info[v],dest/(k+'.mp3'))
    out[k]=attr;print('Processed',k,attr[2],flush=True)
   except Exception as e:print('Skipped',k,str(e)[:115],flush=True)
 except Exception as e:print('Commons metadata error',str(e)[:130])
 (dest/'credits.json').write_text(json.dumps(out,ensure_ascii=False))
 try:
  birds=catalog();print('Birds with photo and call',len(birds),'Malay names',sum('ms' in d for d in birds),flush=True)
  (dest/'candidates.json').write_text(json.dumps(birds,ensure_ascii=False))
 except Exception as e:print('Catalogue error',str(e)[:130])
if __name__=='__main__':main()
