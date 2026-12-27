# saubere Schritt-Zyklen suchen: gait.py src… → bestes Fenster (gerader Weg, Anfang≈Ende)
import sys,numpy as np,h5py
from exp import f,I
from concurrent.futures import ThreadPoolExecutor
def T(v):return np.stack([v[...,0],v[...,2],-v[...,1]],-1)
import os
def find(src,vmin,vmax,Lmin=float(os.environ.get("LMIN",".5")),Lmax=2.6):
    g=f['CMU_'+src+'/walkers/walker_0'];P=T(g['body_positions'][:].T.reshape(-1,31,3).astype(float));dt=.03;n=len(P);best=None
    H=P[:,0];R=P-H[:,None]*[1,0,1]
    for i in range(0,n-20,3):
        for j in range(i+int(Lmin/dt),min(n-1,i+int(Lmax/dt))):
            d=H[j]-H[i];D=np.hypot(d[0],d[2]);T_=(j-i)*dt;v=D/T_
            if not(vmin<v<vmax):continue
            # gleiche Pose am Ende (ohne Drehung), Geschwindigkeit ähnlich
            e=np.linalg.norm(R[i]-R[j],axis=1).mean()
            if e>.12:continue
            seg=H[i:j+1]-H[i];u=np.array([d[0],0,d[2]])/D;off=seg-np.outer(seg@u,u);lat=np.abs(off[:,[0,2]]).max()
            k=(i+j)//2;mv=np.linalg.norm(P[i:j,3]-P[i:j,8],axis=1).max()
            if mv<.25:continue
            c=e+lat*.4
            if best is None or c<best[0]:best=(round(c,3),round(i*dt,2),round(j*dt,2),round(v,2))
    return best
if __name__=='__main__':
    a,b=float(sys.argv[1]),float(sys.argv[2])
    for s in sys.argv[3:]:
        r=find(s,a,b)
        if r:print(s,r)
