from PIL import Image,ImageOps
im=Image.open('draw63-atlas-source.png').convert('RGB')
assert im.size==(1254,1254)
out=Image.new('RGB',(1200,1200),'#faf3e7')
x=[5,256,506,755,1005];xr=[249,499,749,998,1250]
y=[5,254,505,755,997];yb=[249,499,749,990,1249]
for i in range(25):
 c=i%5;r=i//5;crop=im.crop((x[c]+1,y[r]+1,xr[c]-1,yb[r]-1))
 out.paste(ImageOps.fit(crop,(240,240),method=Image.Resampling.LANCZOS),(c*240,r*240))
out.save('draw63-scenes.webp',quality=86,method=6)
