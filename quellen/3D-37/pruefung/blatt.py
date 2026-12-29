# Bildfolge → Blätter: blatt.py <prefix> <spalten> <zeilen>
import sys,glob,json
from PIL import Image,ImageDraw,ImageFont
S='/tmp/ftf/s36/'
n,c,r=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
f=sorted(glob.glob(S+n+'_[0-9][0-9][0-9].jpg'));I=json.load(open(S+n+'.json'))
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13) if glob.glob('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else ImageFont.load_default()
for b in range(0,len(f),c*r):
    im=[Image.open(x) for x in f[b:b+c*r]];w,h=im[0].size;rr=-(-len(im)//c);o=Image.new('RGB',(c*w+c-1,rr*h+rr-1),(255,0,255))
    for i,q in enumerate(im):
        d=ImageDraw.Draw(q);t='%d · %.1f'%(I[b+i][1],I[b+i][2]);d.rectangle((0,0,56,16),fill=(0,0,0));d.text((3,1),t,font=F,fill=(255,255,0));o.paste(q,(i%c*(w+1),i//c*(h+1)))
    o.save(S+n+'_blatt%d.png'%(b//(c*r)));print(n+'_blatt%d.png'%(b//(c*r)),o.size,len(im))
