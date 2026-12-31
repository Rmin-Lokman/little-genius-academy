from pathlib import Path
from voice23 import pack
import json
rows=[]
for i,l in enumerate(Path('pasar53.tsv').read_text().splitlines()):
    age,tag,*words=l.split('\t')
    assert 3<=int(age)<=10 and len(words)==4 and all(w.count('|')==1 for w in words)
    rows.append([int(age),i,tag,*words])
assert len(rows)==25 and len({r[2] for r in rows})==len({r[3] for r in rows})==25
Path('pasar53-data.js').write_text('const market53rows='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
pack([w.split('|')[1] for r in rows for w in r[3:]]+['Shop for the ingredient. Drag it to the trolley or tap its picture.','Trolley','Great, you found what we need!'],530,'audioMarket53')
