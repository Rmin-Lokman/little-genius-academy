from PIL import Image,ImageOps
im=Image.open('colour61-atlas-source.png').convert('RGB')
assert im.size==(1254,1254)
ids=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]
x=[4,255,505,756,1006];xr=[247,498,749,998,1250]
y=[5,290,565,813,1045];ym=[187,454,713,954,1181];yb=[280,557,804,1036,1250]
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
sc.save('colour61-scenes.webp',quality=86,method=6)
obj.save('colour61-items.webp',quality=90,method=6)
