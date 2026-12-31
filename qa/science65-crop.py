
from PIL import Image, ImageOps
first=Image.open('science65-atlas-source.png').convert('RGB')
second=Image.open('science65-repair-source.png').convert('RGB')
assert first.size==(1254,1254),first.size
assert second.size==(1536,1024),second.size
# Re-crop carefully verified answer fields. The second sheet replaced 5 rejected or mismatched candidate cards and adds a sixth.
replace={2:0,9:1,14:2,17:3,21:4,25:5}
xs=[5,256,506,756,1007];xe=[246,497,748,998,1250]
ys=[3,256,507,755,997];ym=[186,438,677,915,1166];ye=[249,501,745,991,1250]
rx=[6,519,1031];rxe=[505,1017,1530]
ry=[6,518];rm=[322,830];re=[506,1018]
sc=Image.new('RGB',(1200,1020),'#f8eedb');ob=Image.new('RGB',(1200,480),'#f8eedb')
for n in range(26):
 if n in replace:
  k=replace[n];c=k%3;r=k//3;im=second;l=rx[c];right=rxe[c];top=ry[r];mid=rm[r];bottom=re[r]
 else:
  c=n%5;r=n//5;im=first;l=xs[c];right=xe[c];top=ys[r];mid=ym[r];bottom=ye[r]
 tile=im.crop((l,top,right,mid-2))
 scene=ImageOps.pad(tile,(240,170),method=Image.Resampling.LANCZOS,color=tile.getpixel((1,1)))
 sc.paste(scene,(n%5*240,n//5*170))
 center=(l+right)//2
 for side,(left,rgt) in enumerate([(l,center-2),(center+2,right)]):
  cut=im.crop((left,mid+2,rgt,bottom-1))
  choice=ImageOps.pad(cut,(120,80),method=Image.Resampling.LANCZOS,color=cut.getpixel((1,1)))
  ob.paste(choice,((n%5*2+side)*120,n//5*80))
sc.save('science65-scenes.webp',quality=86,method=6);ob.save('science65-items.webp',quality=90,method=6)
