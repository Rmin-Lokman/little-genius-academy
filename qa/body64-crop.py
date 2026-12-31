from PIL import Image,ImageOps
im=Image.open('body64-atlas-source.png').convert('RGB')
assert im.size==(1254,1254)
x=[6,256,506,756,1007];xr=[247,498,748,998,1249]
y=[6,277,532,793,1016];ym=[184,438,704,939,1169];yb=[269,524,784,1008,1250]
sc=Image.new('RGB',(1200,850),'#f8eedb');obj=Image.new('RGB',(1200,400),'#f8eedb')
for n in range(25):
 c=n%5;r=n//5;mid=(x[c]+xr[c])//2
 tile=im.crop((x[c],y[r],xr[c],ym[r]-1))
 scene=ImageOps.pad(tile,(240,170),method=Image.Resampling.LANCZOS,color=tile.getpixel((1,1)))
 sc.paste(scene,(n%5*240,n//5*170))
 for side,(l,rr) in enumerate([(x[c],mid),(mid,xr[c])]):
  cut=im.crop((l,ym[r]+1,rr,yb[r]-1))
  choice=ImageOps.pad(cut,(120,80),method=Image.Resampling.LANCZOS,color=cut.getpixel((1,1)))
  obj.paste(choice,((n%5*2+side)*120,n//5*80))
sc.save('body64-scenes.webp',quality=86,method=6)
obj.save('body64-items.webp',quality=90,method=6)
