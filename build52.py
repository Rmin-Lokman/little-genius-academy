from pathlib import Path
from voice23 import pack
import json
rows=[]
counts={}
for l in Path('pasar52.tsv').read_text().splitlines():
    kind,a,tag,*words=l.split('\t')
    assert kind in ('buah','sayur') and 2<=int(a)<=10
    assert len(words)==4 and all(w.count('|')==1 for w in words)
    i=counts.get(kind,0);counts[kind]=i+1
    rows.append([kind,int(a),i,tag,*words])
assert counts=={'buah':25,'sayur':25}
assert len(set(r[3] for r in rows))==len(set(r[4] for r in rows))==50
Path('pasar52-data.js').write_text('const produce52rows='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
pack([w.split('|')[1] for row in rows for w in row[4:]]+['Choose one and put it into the basket.','Great, it is in the basket!','Basket'],520,'audioProduce52')
