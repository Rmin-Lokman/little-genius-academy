from PIL import Image,ImageOps
im=Image.open('young60-atlas-source.png').convert('RGB')
assert im.size==(1254,1254)
ids=[0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,17,19,20,21,22,23]
x=[4,255,506,756,1007];xr=[247,498,748,998,1250]
y=[4,277,533,768,1006];ym=[196,443,683,923,1176];yb=[269,526,761,999,1250]
sc=Image.new('RGB',(1200,850),'#f8eedb');obj=Image.new('RGB',(1200,400),'#f8eedb')
for n,i in enumerate(ids):
 c=i%5;r=i//5;mid=(x[c]+xr[c])//2
 tile=im.crop((x[c],y[r],xr[c],ym[r]-1))
 scene=ImageOps.pad(tile,(240,170),method=Image.Resampling.LANCZOS,color=tile.getpixel((1,1)))
 sc.paste(scene,(n%5*240,n//5*170))
 for side,(l,rr) in enumerate([(x[c],mid),(mid,xr[c])]):
  cut=im.crop((l,ym[r]+1,rr,yb[r]-1))
  cut=ImageOps.pad(cut,(120,80),method=Image.Resampling.LANCZOS,color=cut.getpixel((1,1)))
  obj.paste(cut,((n%5*2+side)*120,n//5*80))
sc.save('young60-scenes.webp',quality=86,method=6)
obj.save('young60-items.webp',quality=90,method=6)
