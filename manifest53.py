from pathlib import Path
import json,re,hashlib
a=Path('assets9.js').read_text()
arr=re.search(r'(?m)^const OFFLINE_ASSETS=(\[[^\n]+?\]);',a).group(1)
assets=json.loads(arr);assert len(set(assets))==len(assets)
p=Path('sw.js');s=p.read_text().replace('?build=play052','?build=play053')
assert 'const nativePut37=' not in s, 'CI-only quota hook in production worker; abort'
# With a literal anchor, do not rewrite embedded source strings by accident.
s=re.sub(r'(?m)^const OFFLINE_CACHE="[^"]+";', 'const OFFLINE_CACHE="lga-v11-play053";',s)
s=re.sub(r'(?m)^// Kampung Bijak release \d+', '// Kampung Bijak release 53', s)
s=re.sub(r'(?m)^const OFFLINE_ASSETS=\[[^\n]+?\];','const OFFLINE_ASSETS='+arr+';',s)
m=re.search(r'(?m)^const bundled20=(\{[^\n]+\});$',s)
b=json.loads(m.group(1))
for f in ['assets9.js','index.html','test22.html','test22.js','topik22.js','sound11.js','adab38.js','history38.js','hidup33.css','main27.js','angkasa39-data.js','audioSpace39.js','angkasa39.js','angkasa39.css','cuaca40-data.js','audioWeather40.js','cuaca40.js','cuaca40.css','bentuk41-data.js','audioShape41.js','bentuk41.js','bentuk41.css','haiwan42-data.js','audioCare42.js','haiwan42.js','haiwan42.css','kebun43-data.js','audioPlant43.js','kebun43.js','kebun43.css','body44-data.js','audioBody44.js','body44.js','body44.css','app8.js','pack45-data.js','audioPack45.js','pack45.js','pack45.css','quiz46-data.js','audioQuiz46.js','quiz46.js','quiz46.css','share47-data.js','audioShare47.js','share47.js','share47.css','odd49-data.js','audioOdd49.js','odd49.js','odd49.css','storage50.js','misi51-data.js','audioMission51.js','misi51.js','misi51.css','pasar52-data.js','audioProduce52.js','pasar52.js','pasar52.css','pasar53-data.js','audioMarket53.js','pasar53.js','pasar53.css']:
 b[f]=Path(f).read_text()
s=s[:m.start(1)]+json.dumps(b,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
paths=['./assets9.js','./index.html','./','./test22.html','./test22.js','./tumbuh36.js','./sahabat36.webp','./topik22.js','./sound11.js','./adab38.js','./history38.js','./adab38.webp','./hidup33.css','./main27.js','./angkasa39-data.js','./audioSpace39.js','./angkasa39.js','./angkasa39.css','./angkasa39.webp','./cuaca40-data.js','./audioWeather40.js','./cuaca40.js','./cuaca40.css','./cuaca40-0.webp','./cuaca40-1.webp','./bentuk41-data.js','./audioShape41.js','./bentuk41.js','./bentuk41.css','./bentuk41-0.webp','./bentuk41-1.webp','./bentuk41-2.webp','./haiwan42-data.js','./audioCare42.js','./haiwan42.js','./haiwan42.css','./haiwan42.webp','./kebun43-data.js','./audioPlant43.js','./kebun43.js','./kebun43.css','./kebun43-0.webp','./kebun43-1.webp']+['./body44-data.js', './audioBody44.js', './body44.js', './body44.css', './body44-aksi.webp', './body44-back.webp', './body44-dorsal.webp', './body44-face.webp', './body44-foot.webp', './body44-front.webp', './body44-kenal.webp', './body44-mouth.webp', './body44-palm.webp']+['./'+str(x) for x in sorted(Path('bekal23').glob('44*.bin'))]
paths += ['./app8.js']+['./pack45-data.js', './audioPack45.js', './pack45.js', './pack45.css', './pack45-scene.webp', './pack45-item.webp', './bekal23/450.bin', './bekal23/451.bin']
paths += ['./quiz46-data.js', './audioQuiz46.js', './quiz46.js', './quiz46.css', './quiz46.webp', './bekal23/460.bin', './bekal23/461.bin', './bekal23/462.bin']
paths += ['./share47-data.js', './audioShare47.js', './share47.js', './share47.css', './share47-scene.webp', './share47-item.webp', './bekal23/470.bin', './bekal23/471.bin']
paths += ['./odd49-data.js', './audioOdd49.js', './odd49.js', './odd49.css', './odd49-a.webp', './odd49-b.webp', './odd49-c.webp', './bekal23/490.bin', './bekal23/491.bin', './bekal23/492.bin']
paths += ['./storage50.js','./misi51-data.js','./audioMission51.js','./misi51.js','./misi51.css','./misi51.webp']+['./'+str(f) for f in sorted(Path('bekal23').glob('51*.bin'))]
paths += ['./pasar52-data.js', './audioProduce52.js', './pasar52.js', './pasar52.css', './buah52-a.webp', './buah52-b.webp', './sayur52-a.webp', './sayur52-b.webp', './bekal23/520.bin', './bekal23/521.bin', './bekal23/522.bin', './bekal23/523.bin', './bekal23/524.bin']
paths += ['./pasar53-data.js', './audioMarket53.js', './pasar53.js', './pasar53.css', './market53-a.webp', './market53-b.webp', './bekal23/530.bin', './bekal23/531.bin', './bekal23/532.bin']
remote=json.loads(Path('repository49-sizes.json').read_text())
for name,func in [('sizes',lambda v:len(v)),('hashes',lambda v:hashlib.sha256(v).hexdigest())]:
 m=re.search(r'(?m)^    const '+name+r'=(\{[^\n]+\});$',s);d=json.loads(m.group(1))
 if name=='sizes':
  for path in assets:
   if path in paths:continue
   d[path]=remote['index.html' if path=='./' else path[2:]]
 for path in paths:d[path]=func(Path('index.html' if path=='./' else path).read_bytes())
 s=s[:m.start(1)]+json.dumps(d,ensure_ascii=False,separators=(',',':'))+s[m.end(1):]
s=re.sub(r"(?m)^(\s*target\.search=n%2\?'\?build=)play[0-9a-z]+",r"\g<1>play053",s)
assert re.search(r'(?m)^const OFFLINE_CACHE="([^"]+)"\;',s).group(1)==re.search(r'(?m)^const OFFLINE_CACHE="([^"]+)"\;',a).group(1),"cache version mismatch"
p.write_text(s)
print('asset count',len(assets),'manifest',len(s.encode()), 'package bytes',sum(json.loads(re.search(r'(?m)^    const sizes=(\{[^\n]+\});$',s)[1])[x] for x in assets))
