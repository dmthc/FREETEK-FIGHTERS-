# Schritt-Zyklen je Tempo suchen, mehrere gute je Quelle: gait37.py vmin vmax Lmin Lmax src…
import sys,numpy as np
from exp import f,I
def T(v):return np.stack([v[...,0],v[...,2],-v[...,1]],-1)
vmin,vmax,Lmin,Lmax=map(float,sys.argv[1:5]);allr=[]
for src in sys.argv[5:]:
    k='CMU_'+src
    if k not in f:continue
    g=f[k+'/walkers/walker_0'];P=T(g['body_positions'][:].T.reshape(-1,31,3).astype(float));dt=float(f[k].attrs['dt']);n=len(P)
    B=lambda b:P[:,I[b]];leg=np.linalg.norm(B('lfemur')-B('ltibia'),axis=1).mean()+np.linalg.norm(B('ltibia')-B('lfoot'),axis=1).mean()
    H=P[:,0];R=(P-H[:,None]*[1,0,1])/leg;st=max(1,int(round(.02/dt)))
    for i in range(0,n-int(Lmin/dt),st*2):
        for j in range(i+int(Lmin/dt),min(n-1,i+int(Lmax/dt)),st):
            d=H[j]-H[i];D=np.hypot(d[0],d[2]);T_=(j-i)*dt;v=D/T_/leg
            if not(vmin<v<vmax):continue
            e=np.linalg.norm(R[i]-R[j],axis=1).mean()
            if e>.16:continue
            seg=H[i:j+1]-H[i];u=np.array([d[0],0,d[2]])/D;off=seg-np.outer(seg@u,u);lat=np.abs(off[:,[0,2]]).max()/leg
            hy=abs(H[j,1]-H[i,1])/leg
            allr.append((round(e+lat*.5+hy,3),src,round(i*dt,3),round(j*dt,3),round(v,2),round(T_,2)))
allr.sort();seen={}
for r in allr:
    if seen.get(r[1],0)>=2:continue
    seen[r[1]]=seen.get(r[1],0)+1;print(r)
    if sum(seen.values())>26:break
