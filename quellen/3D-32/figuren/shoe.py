# Schuhe: Oberteil aus dem Fuß des Anzugs (Leisten), Sohle aus dem Umriss, Schnürsenkel auf der Oberfläche
import numpy as np, mt, garm, rig
from garm import fld,smoothstep
from mathutils.bvhtree import BVHTree
from scipy.ndimage import gaussian_filter1d as g1
def hull(P):
    from scipy.spatial import ConvexHull
    return P[ConvexHull(P).vertices]
def outline(P2,n=48,off=0.,sm=1.2,hollow=.0):
    """glatter Umriss (gegen den Uhrzeigersinn) um Punkte P2: Stützfunktion → geglättet"""
    c=(P2.min(0)+P2.max(0))/2;h=hull(P2);k=len(h);D=[]
    for i in range(k): a,b=h[i],h[(i+1)%k];m=max(1,int(np.linalg.norm(b-a)/.003));D.append(a+(b-a)*np.arange(m)[:,None]/m)
    D=np.concatenate(D);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[D,D[:1]],axis=0),axis=1))];t=np.linspace(0,s[-1],n*4,endpoint=False);Q=np.stack([np.interp(t,s,np.r_[D[:,i],D[:1,i]]) for i in(0,1)],1)
    Q=np.stack([g1(Q[:,i],sm*4,mode='wrap') for i in(0,1)],1);T=np.roll(Q,-1,0)-np.roll(Q,1,0);N=np.stack([T[:,1],-T[:,0]],1);N/=np.linalg.norm(N,axis=1,keepdims=True)
    if ((Q-c)*N).sum()<0: N=-N
    Q=Q+N*off;return Q[::4],N[::4],c
def loft(rings,closed=True,cap0=False,cap1=False):
    """rings: Liste gleich langer Punktringe → Netz"""
    n=len(rings[0]);V=np.concatenate(rings);F=[];m=n if closed else n-1
    for i in range(len(rings)-1):
        for j in range(m): a=i*n+j;b=i*n+(j+1)%n;F.append([a,b,b+n,a+n])
    if cap0: V=np.r_[V,[rings[0].mean(0)]];c=len(V)-1;F+=[[ (j+1)%n,j,c] for j in range(n)]
    if cap1: V=np.r_[V,[rings[-1].mean(0)]];c=len(V)-1;o=(len(rings)-1)*n;F+=[[o+j,o+(j+1)%n,c] for j in range(n)]
    return mt.M(V,F)
def tube(P,r,seg=6,flat=1.,up=None,cap=True):
    """Schlauch/Band entlang P (n×3); flat<1 = flaches Band, up = Normalen je Punkt (für Bänder)"""
    P=np.asarray(P,float);n=len(P);T=np.gradient(P,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9)
    if up is None:
        u=np.array([0,0,1.]) if abs(T[0,2])<.9 else np.array([1.,0,0]);U=[]
        for i in range(n): u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u);U.append(u)
        U=np.array(U)
    else: U=np.asarray(up,float);U=U-T*(U*T).sum(1,keepdims=True);U/=np.maximum(np.linalg.norm(U,axis=1,keepdims=True),1e-9)
    S=np.cross(T,U);r=np.broadcast_to(np.asarray(r,float),(n,));a=np.arange(seg)/seg*2*np.pi+np.pi/seg
    R=[P[i]+r[i]*(np.cos(a)[:,None]*S[i]+np.sin(a)[:,None]*U[i]*flat) for i in range(n)]
    m=loft(R,True,cap,cap);m.A['along']=np.r_[np.repeat(np.linspace(0,1,n),seg),([0,1] if cap else [])][:,None]
    # Außenseite prüfen
    N=m.normals();c=np.repeat(P,seg,0)
    if ((m.V[:n*seg]-c)*N[:n*seg]).sum()<0: m.F=[f[::-1] for f in m.F]
    return m
def upper(S,q,t0,off=.006,toe=.004,collar=.004,sole=.025,lvl=1,shaft=None,toebox=.006):
    """Schuh-Oberteil als feines Netz in Ruhepose; t0 Öffnung (Längsmaß Bein 1..2)"""
    sd=-1 if q=='F' else 1;m=mt.cut(S,np.where(fld(S,'sd')*sd>0,fld(S,'tl'),-1)-t0,keep=1);m.V=m.A['P1'].copy()
    m,_=mt.subdiv(m,lvl);V=m.V;an=V[:,2].max();x0,x1=V[:,0].min(),V[:,0].max();L=x1-x0;tx=(V[:,0]-x0)/L;N=m.normals()
    tl=fld(m,'tl');o=off+toe*smoothstep(.72,.95,tx)+collar*smoothstep(t0+.09,t0,tl)
    if shaft is not None: o=o+shaft(tl,m)
    V=V+N*o[:,None]
    # Zehenkappe höher und runder, Unterseite eben
    k=smoothstep(.7,.97,tx);z=V[:,2];V[:,2]=z+toebox*k*smoothstep(sole+.004,sole+.03,z)
    zl=sole-.001;NN=m.normals(V);V[:,2]=np.where((V[:,2]<zl+.004)|((V[:,2]<sole+.04)&(NN[:,2]<-.3)),zl,V[:,2])
    m.V=V;V=mt.lap(m,V,.5,3,lock=(V[:,2]<zl+.0005)*1.);V[:,2]=np.maximum(V[:,2],zl);m.V=V
    # verdeckte Unterseite weg (Rand 6 mm bleibt)
    bot=V[:,2]<zl+.0006;E=m.edges();rim=set(a for f in m.F if not all(bot[x] for x in f) for a in f);m.F=[f for f in m.F if not all(bot[x] for x in f) or any(x in rim for x in f)];return m.compact()
def sole(m,h=.027,flare=.004,n=44,inset=.004,toe_spring=.006,groove=True,heelh=0.):
    V=m.V;P2=V[V[:,2]<h+.022][:,:2];Q,N,c=outline(P2,n,flare);x0,x1=Q[:,0].min(),Q[:,0].max();tx=(Q[:,0]-x0)/(x1-x0);sp=toe_spring*smoothstep(.75,1.,tx)**1.3
    def ring(d,z): return np.c_[Q+N*d,np.full(len(Q),z)+ (sp*(1-z/h*.35))]
    R=[ring(-inset*1.6,0.),ring(-inset*.3,.0025),ring(0,.008),ring(.0004,h*.55),ring(0,h*.9),ring(-.0012,h),ring(-.005,h+.0006),ring(-.02,h-.002)]
    s=loft(R,True,True,False);nr=len(R);
    s.A['ring']=np.r_[np.repeat(np.arange(nr),len(Q)),[0]][:,None].astype(float);s.A['ang']=np.r_[np.tile(np.arange(len(Q))/len(Q),nr),[0]][:,None]
    N_=s.normals()
    if (N_[len(Q)*3:len(Q)*4,:2]*N).sum()<0: s.F=[f[::-1] for f in s.F]
    return s,(Q,N)
def bvh(m): return BVHTree.FromPolygons([tuple(v) for v in m.V],[tuple(f) for f in m.F])
def drop(bv,x,y,z=.5,d=(0,0,-1)):
    r=bv.ray_cast((x,y,z),d);return(np.array(r[0]),np.array(r[1])) if r[0] is not None else (None,None)
def laces(m,q,x0,x1,n=6,w0=.022,w1=.015,r=.0026,yc=None,lift=.002,bow=False,z=.6):
    """Kreuzschnürung auf dem Rist zwischen x0 (oben) und x1 (Zehen), x in Fußlänge 0..1"""
    b=bvh(m);V=m.V;lo=V[V[:,2]<V[:,2].min()+.09];X0,X1=lo[:,0].min(),lo[:,0].max();L=X1-X0;out=[]
    ax=lambda t:X0+L*t
    def cy(x):
        s=V[(abs(V[:,0]-x)<.012)&(V[:,2]>V[:,2].min()+.02)];return s[np.argmax(s[:,2]),1]*.3+ (s[:,1].min()+s[:,1].max())/2*.7 if len(s) else V[:,1].mean()
    ts=np.linspace(x0,x1,n);pt=[]
    for t in ts: x=ax(t);pt.append((x,cy(x),w0+(w1-w0)*(t-x0)/(x1-x0)))
    def strip(p0,p1,lf):
        P=[];U=[]
        for s in np.linspace(0,1,9):
            x=p0[0]+(p1[0]-p0[0])*s;y=p0[1]+(p1[1]-p0[1])*s;h,nn=drop(b,x,y,z)
            if h is None: continue
            P.append(h+nn*(lf*np.sin(np.pi*min(1,max(0,s*1.0)))*1.+.0006));U.append(nn)
        return tube(np.array(P),r,6,.45,np.array(U)) if len(P)>3 else None
    for i in range(n-1):
        a,c=pt[i],pt[i+1]
        for sg,lf in((1,lift),(-1,lift*1.9)):
            t=strip((a[0],a[1]+sg*a[2]),(c[0],c[1]-sg*c[2]),lf)
            if t: out.append(t)
    e=pt[-1];t=strip((e[0]+.004,e[1]+e[2]),(e[0]+.004,e[1]-e[2]),lift)
    if t: out.append(t)
    if bow:
        a=pt[0];h,nn=drop(b,a[0],a[1],z)
        for sg in(1,-1):
            s=np.linspace(0,1,15);P=h+nn*.004+np.stack([.012*np.sin(s*np.pi*2)*.9+.006*s*0,sg*(.03*np.sin(s*np.pi)),.004*np.sin(s*np.pi)-.012*np.sin(s*np.pi)**2],1);out.append(tube(P,r*.9,6,.6))
            s=np.linspace(0,1,8);P=h+nn*.004+np.stack([.018*s,sg*.028*s,-.02*s*s-.004*s],1);out.append(tube(P,r*.9,6,.6))
    return out,pt
