# schnelle Rauschfunktionen (numba, parallel)
import numpy as np
from numba import njit,prange
_rs=np.random.RandomState(7);PM=_rs.permutation(4096).astype(np.int64);RV=_rs.rand(4096).astype(np.float32)
@njit(cache=True,inline='always')
def _h(i,j,k,s,PM,RV): return RV[PM[(PM[(PM[(i+s*131)&4095]+j)&4095]+k)&4095]]
@njit(parallel=True,cache=True,fastmath=True)
def _fbm(P,f,o,seed,g,PM,RV):
    n=P.shape[0];R=np.empty(n,np.float32)
    for q in prange(n):
        r=0.;a=1.;s=0.;ff=f
        for w in range(o):
            x=P[q,0]*ff+1000.;y=P[q,1]*ff+1000.;z=P[q,2]*ff+1000.;i=int(np.floor(x));j=int(np.floor(y));k=int(np.floor(z));tx=x-i;ty=y-j;tz=z-k;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);tz=tz*tz*(3-2*tz);v=0.;sd=seed+w*17
            for e in range(2):
                for h in range(2):
                    for l in range(2): v+=_h(i+e,j+h,k+l,sd,PM,RV)*(tx if e else 1-tx)*(ty if h else 1-ty)*(tz if l else 1-tz)
            r+=a*v;s+=a;a*=g;ff*=2
        R[q]=r/s
    return R
@njit(parallel=True,cache=True,fastmath=True)
def _cells(P,f,seed,PM,RV):
    n=P.shape[0];R=np.empty(n,np.float32)
    for q in prange(n):
        x=P[q,0]*f+500.;y=P[q,1]*f+500.;z=P[q,2]*f+500.;i=int(np.floor(x));j=int(np.floor(y));k=int(np.floor(z));d=81.
        for a in range(-1,2):
            for b in range(-1,2):
                for c in range(-1,2):
                    dx=i+a+_h(i+a,j+b,k+c,seed+1,PM,RV)-x;dy=j+b+_h(i+a,j+b,k+c,seed+2,PM,RV)-y;dz=k+c+_h(i+a,j+b,k+c,seed+3,PM,RV)-z;e=dx*dx+dy*dy+dz*dz
                    if e<d: d=e
        R[q]=np.sqrt(d)
    return R
def noise(P,f=1.,seed=0): return _fbm(np.ascontiguousarray(P,np.float64),float(f),1,int(seed),1.,PM,RV)
def fbm(P,f=1.,o=4,seed=0,g=.5): return _fbm(np.ascontiguousarray(P,np.float64),float(f),int(o),int(seed),float(g),PM,RV)
def cells(P,f,seed=0): return _cells(np.ascontiguousarray(P,np.float64),float(f),int(seed),PM,RV)
