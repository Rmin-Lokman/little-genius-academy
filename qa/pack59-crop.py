from PIL import Image, ImageOps
im=Image.open('pack59-atlas-source.png').convert('RGB')
assert im.size==(1247,1261)
ids=[0,1,2,3,4,5,6,7,8,10,11,12,13,14,17,19,20,22,23,24]
x=[7,261,504,751,996];xr=[251,496,742,987,1241]
y=[6,260,512,760,1003];ym=[182,429,680,918,1180];yb=[251,503,752,994,1254]
sc=Image.new('RGB',(1200,680),'#f5eedf');obj=Image.new('RGB',(1200,320),'#f5eedf')
for n,i in enumerate(ids):
 c=i%5;r=i//5;mid=(x[c]+xr[c])//2
 scene=ImageOps.fit(im.crop((x[c],y[r],xr[c],ym[r]-1)),(240,170),method=Image.Resampling.LANCZOS)
 sc.paste(scene,(n%5*240,n//5*170))
 for side,(l,rr) in enumerate([(x[c],mid),(mid,xr[c])]):
  cut=im.crop((l,ym[r]+1,rr,yb[r]-1))
  cut=ImageOps.pad(cut,(120,80),method=Image.Resampling.LANCZOS,color=cut.getpixel((1,1)))
  obj.paste(cut,((n%5*2+side)*120,n//5*80))
sc.save('pack59-scenes.webp',quality=86,method=6)
obj.save('pack59-items.webp',quality=90,method=6)
