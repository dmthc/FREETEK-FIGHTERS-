# Strichfiguren in Zeitfenstern: sheet37.py aus.png clip:t0:t1 …   (N Bilder je Zeile)
import h5py,sys,os,numpy as np
from PIL import Image,ImageDraw
f=h5py.File('cmu.h5','r');out=sys.argv[1];cl=sys.argv[2:]
names=[];par=[]
for l in open('body.txt').read().split():
    n,p=l.split(',');names.append(n);par.append(int(p))
N=int(os.environ.get('N','16'));w=92;h=112;W=os.environ.get('WELT')
S=Image.new('RGB',(N*w+96,len(cl)*h),(20,20,26));d=ImageDraw.Draw(S)
for r,c in enumerate(cl):
    q=c.split(':');nm=q[0];t0=float(q[1]) if len(q)>1 else 0
    g=f['CMU_'+nm+'/walkers/walker_0'];P=g['body_positions'][:].T.reshape(-1,31,3);dt=float(f['CMU_'+nm].attrs['dt']);t1=float(q[2]) if len(q)>2 else len(P)*dt
    d.text((3,r*h+4),f"{nm}\n{t0:.2f}\n-{t1:.2f}s",fill=(255,255,0))
    for i in range(N):
        t=t0+(t1-t0)*i/(N-1);k=min(len(P)-1,int(t/dt));q=P[k]-np.array([P[k][0][0],P[k][0][1],0])
        l=q[names.index('lfemur')]-q[names.index('rfemur')];a=np.arctan2(l[1],l[0]);ca,sa=np.cos(-a+.6),np.sin(-a+.6)
        x=q[:,0]*ca-q[:,1]*sa;z=q[:,2];X=96+i*w+w/2+x*50;Y=r*h+h-8-z*50
        for b in range(1,31):
            if par[b]>=0:
                co=(90,200,255) if names[b][0]=='l' and names[b] not in('lowerneck','lowerback') else (255,120,90) if names[b][0]=='r' else (230,230,230)
                d.line((X[par[b]],Y[par[b]],X[b],Y[b]),fill=co,width=2)
        j=names.index('head');d.ellipse((X[j]-5,Y[j]-8,X[j]+5,Y[j]+3),outline=(230,230,230));d.text((96+i*w+2,r*h+2),f'{t:.2f}',fill=(110,110,130))
S.save(out)
