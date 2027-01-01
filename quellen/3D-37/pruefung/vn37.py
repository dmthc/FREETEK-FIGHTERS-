# Vorher/Nachher-Bild 3D-36 → 3D-37
from PIL import Image,ImageDraw,ImageFont
P='../s37/vn/';F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
R=[('kampf',1,1,'Kampf auf dem Tek'),('boss',1,1,'Endgegner'),('sturm',1,1,'Rig-Sturm'),('hak',2,1,'Minispiel Hakken'),('tek',1,1,'Ankunft auf dem Tek')]
def fr(f,i):
    q=Image.open(P+f);n=round(q.height/591);h=q.height/n;return q.crop((0,round(i*h),q.width,round((i+1)*h)))
W=960;L=[]
for a,i,j,t in R:
    x=fr(a+'_hot36.png',i);y=fr(a+'_new32.png',j);L.append((x.resize((W,round(x.height*W/x.width)),Image.LANCZOS),y.resize((W,round(y.height*W/y.width)),Image.LANCZOS),t))
h=L[0][0].height;B=Image.new('RGB',(W*2+30,70+(h+44)*len(L)),(14,8,24));D=ImageDraw.Draw(B);f1=ImageFont.truetype(F,30);f2=ImageFont.truetype(F,20)
D.text((10,18),'VORHER · Stand 3D-36',fill=(190,180,210),font=f1);D.text((W+30,18),'NACHHER · Stand 3D-37',fill=(40,224,122),font=f1);y=70
for a,b,t in L:
    D.text((10,y+6),t,fill=(255,255,255),font=f2)
    B.paste(a,(0,y+36));B.paste(b,(W+30,y+36));
    for x in(0,W+30):D.rectangle((x,y+36,x+200,y+36+20),fill=(14,8,24))
    y+=h+44
B.save('../FREETEK-FIGHTERS-3D_Vorher-Nachher_3D-37.jpg',quality=90);print(B.size)
