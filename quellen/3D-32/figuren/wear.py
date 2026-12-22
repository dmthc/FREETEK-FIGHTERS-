# Kleidungsstücke: Schnittlinien, UV, Schlitz, Säume, Oberteile/Hosen aus dem Anzug, Simulation, Teile bauen
import numpy as np,mh,rig,blu,mt,garm,pickle,os
from garm import fld,smoothstep
from scipy.ndimage import gaussian_filter1d as g1
OUT='/tmp/ftf/bl/out/'
BF=[mh.F[i][0] for i in mh.GI['body']]
def suit(b):
    """Anzug + Vorne/Hinten-Maß fb (Startpose), Umfangswinkel an Bein/Arm"""
    S=garm.suit(b);V=S.V;J=b.J0;tl=fld(S,'tl');ta=fld(S,'ta');X=V[:,0];Z=V[:,2];fb=np.zeros(len(V));ang=np.zeros(len(V))
    z=np.linspace(Z.min(),Z.max(),160);t=(ta<.0)&(np.abs(V[:,1])<abs(J['shF'][1])*1.02);c=np.zeros(160);c[:]=np.nan
    for i,a in enumerate(z):
        q=t&(np.abs(Z-a)<.03)
        if q.sum()>3: c[i]=(X[q].min()+X[q].max())/2
    ok=~np.isnan(c);c=np.interp(z,z[ok],c[ok]);c=g1(c,3);xc=np.interp(Z,z,c);fb=X-xc
    for q,sg in(('F',-1),('B',1)):
        h,k,a=J['hip'+q],J['kn'+q],J['an'+q];i=(tl>-.5)&(V[:,1]*sg>0);xa=np.interp(Z,[a[2],k[2],h[2]],[a[0],k[0],h[0]]);w=smoothstep(-.05,.35,tl);fb=np.where(i,fb*(1-w)+(X-xa)*w,fb)
        ya=np.interp(Z,[a[2],k[2],h[2]],[a[1],k[1],h[1]]);ang=np.where(i,np.arctan2((V[:,1]-ya)*sg,X-xa),ang)
        s,e,wr=J['sh'+q],J['el'+q],J['wr'+q];i=(ta>-.5)&(V[:,1]*sg>0);tt=np.clip(ta,0,2);p=np.where(tt[:,None]<1,s+(e-s)*tt[:,None],e+(wr-e)*(tt[:,None]-1));d=np.where(tt[:,None]<1,rig.nz(e-s)[None],rig.nz(wr-e)[None]);f=np.array([1.,0,0])-d*d[:,:1];f/=np.linalg.norm(f,axis=1,keepdims=True);v=((V-p)*f).sum(1);u=np.cross(d,f)*sg;w=smoothstep(-.12,.12,ta);fb=np.where(i,fb*(1-w)+v*w,fb);ang=np.where(i,np.arctan2(((V-p)*u).sum(1),v),ang)
    S.A['fb']=fb[:,None];S.A['cs']=np.stack([np.cos(ang),np.sin(ang)],1);return S
def slit(m,path):
    """Netz entlang Kantenmenge path auftrennen (innere Endpunkte bleiben verbunden)"""
    path={tuple(sorted(e)) for e in path};vs={}
    for a,b in path: vs.setdefault(a,[]).append(b);vs.setdefault(b,[]).append(a)
    vf={}
    for i,f in enumerate(m.F):
        for a in f:
            if a in vs: vf.setdefault(a,[]).append(i)
    F=[list(f) for f in m.F];add=[];n=len(m.V)
    for a,fs in vf.items():
        # Fächer: Felder verbunden über gemeinsame Kanten an a, die nicht im Pfad liegen
        nb={i:[] for i in fs};ed={}
        for i in fs:
            f=m.F[i];k=f.index(a)
            for o in(f[k-1],f[(k+1)%len(f)]): ed.setdefault(o,[]).append(i)
        for o,l in ed.items():
            if len(l)==2 and tuple(sorted((a,o))) not in path: nb[l[0]].append(l[1]);nb[l[1]].append(l[0])
        seen={};g=0
        for i in fs:
            if i in seen: continue
            st=[i]
            while st:
                x=st.pop()
                if x in seen: continue
                seen[x]=g;st+=nb[x]
            g+=1
        for k in range(1,g):
            j=n+len(add);add.append(a)
            for i in fs:
                if seen[i]==k: F[i]=[j if x==a else x for x in F[i]]
    add=np.array(add,int);r=mt.M(np.r_[m.V,m.V[add]],F,{k:np.r_[a,a[add]] for k,a in m.A.items()});r.seam=set(m.seam)|{tuple(sorted(e)) for e in()}
    # Nähte an neuen Punkten übernehmen
    mp={}
    for j,a in enumerate(add): mp.setdefault(int(a),[]).append(n+j)
    E=r.edges();ex=set()
    for a,b in m.seam:
        for x in [a]+mp.get(a,[]):
            for y in [b]+mp.get(b,[]):
                k=(x,y) if x<y else (y,x)
                if k in E: ex.add(k)
    r.seam=ex;return r
def lineseam(m,f,where=None):
    """Kanten auf f=0 suchen (nach cut) → Menge"""
    z=np.abs(f)<1e-9;s=set()
    for a,b in m.edges():
        if z[a] and z[b] and (where is None or (where[a] and where[b])): s.add((a,b))
    return s
def hem(h,V,uv,loops,thick=.003,depth=.02,step=2,dk=None):
    """Säume nach innen umschlagen: Dicke + Innenseite. uv: je Feld Liste. Rückgabe (Netz, V, uv, 'lip' Attribut)"""
    N=h.normals(V);F=list(h.F);U=list(uv);A={k:[a] for k,a in h.A.items()};VV=[V];n=len(V);lip=[np.zeros(len(V))];nb={}
    for a,b in h.edges(): nb.setdefault(a,[]).append(b);nb.setdefault(b,[]).append(a)
    off=np.array([10.,0])
    for l in loops:
        l=list(l);S=set(l);inw=np.array([np.mean([V[x] for x in nb[a] if x not in S] or [V[a]],axis=0)-V[a] for a in l]);inw-=N[l]*(inw*N[l]).sum(1,keepdims=True);inw=g1(inw,2,axis=0,mode='wrap');inw/=np.maximum(np.linalg.norm(inw,axis=1,keepdims=True),1e-9)
        dp=depth*(np.ones(len(l)) if dk is None else g1(np.asarray(dk)[l],2,mode='wrap'))[:,None];tk=thick*np.clip(dp/max(depth,1e-9)*1.5,.15,1)
        P=V[l];nn=g1(N[l],1.5,axis=0,mode='wrap');nn/=np.linalg.norm(nn,axis=1,keepdims=True);R=[P-nn*tk*.35-inw*tk*.3,P-nn*tk+inw*.0005]+[P-nn*(tk*(1.2+.5*(k+1)/step))+inw*dp*(k+1)/step for k in range(step)];k0=n;m=len(l)
        s=np.r_[0,np.cumsum(np.linalg.norm(np.roll(P,-1,0)-P,axis=1))];d=[0,thick*.6,thick*1.4]+[thick*1.4+depth*(k+1)/step for k in range(step)]
        for r in R: VV.append(r);n+=m;lip.append(np.ones(m));[A[k].append(h.A[k][l]) for k in A]
        ring=[l]+[list(range(k0+i*m,k0+(i+1)*m)) for i in range(len(R))]
        for i in range(len(ring)-1):
            for j in range(m):
                j2=(j+1)%m;F.append([ring[i][j2],ring[i][j],ring[i+1][j],ring[i+1][j2]]);U.append(np.array([[s[j+1],d[i]],[s[j],d[i]],[s[j],d[i+1]],[s[j+1],d[i+1]]])+off)
        off=off+[0,depth+thick*4]
    V2=np.concatenate(VV);r=mt.M(V2,F,{k:np.concatenate(a) for k,a in A.items()});r.A['lip']=np.concatenate(lip)[:,None];return r,V2,U
def cloth(tag,m,off,fabric,pinf,b,body=None,rest=None,frames=46,move=20,shrink=-.03,quality=6,lvl=2,v1f=None,**k):
    """Simulation: m grober Schnitt mit Nähten; off Weite je Punkt; pinf(h)->Gewichte; rest(h,V0)->Schnittform"""
    blu_uv=garm.unwrap(m);m.A['off']=np.asarray(off,float)[:,None];h,uv=mt.subdiv(m,lvl,blu_uv);o=fld(h,'off')[:,None];V0=h.V+h.normals()*o;P1=h.A['P1'];V1=P1+h.normals(P1)*o
    if v1f is not None: V0,V1=v1f(h,V0,V1)
    pin=pinf(h);R=rest(h,V0) if rest else None;V=garm.sim(tag,V0,V1,h.F,pin,fabric,body if body is not None else (b.V0,b.V,BF),frames=frames,move=move,shrink=shrink,quality=quality,rest=R,**k)
    pickle.dump(dict(h=h,uv=uv,V=V,off=o[:,0]),open(OUT+tag+'.pkl','wb'));return h,uv,V
def load(tag):
    d=pickle.load(open(OUT+tag+'.pkl','rb'))   # ältere Simulationen: fehlende Knochenspalten ergänzen
    for q in d.values():
        if hasattr(q,'A') and 'W' in q.A and q.A['W'].shape[1]<rig.NB: q.A['W']=np.c_[q.A['W'],np.zeros((len(q.A['W']),rig.NB-q.A['W'].shape[1]))]
    return d
def extrude(m,b,dz,n=4,flare=.0):
    """unterste Randschleife senkrecht nach unten verlängern (Jackenschoß, langes Shirt) – das Netz soll nicht in die Beine laufen"""
    L=min(m.boundary(),key=lambda l:m.V[l][:,2].mean());L=list(L);q=len(L);c=m.V[L].mean(0);d=m.V[L]-c;d[:,2]=0;d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9);VV=[m.V];F=list(m.F);A={k:[a] for k,a in m.A.items()};N0=len(m.V);prev=L;FB=rig.FB;zl=m.V[L][:,2].mean()
    for k in range(1,n+1):
        t=k/n;add=d*flare*t+np.array([0,0,-dz*t]);P0=m.V[L].copy();P0[:,2]=P0[:,2]*(1-min(1,t*2))+zl*min(1,t*2);VV.append(P0+add);r=list(range(N0,N0+q));N0+=q
        for a in A:
            x=m.A[a][L].copy()
            if a in('P1','P0'): z0=x[:,2].mean();x[:,2]=x[:,2]*(1-min(1,t*2))+z0*min(1,t*2);x=x+add
            if a=='W': y=m.V[L][:,1];sd=smoothstep(-.06,.06,y);w=np.zeros_like(x);w[:,FB['pelv']]=1-.45*t;w[:,FB['thF']]=.45*t*(1-sd);w[:,FB['thB']]=.45*t*sd;x=x*(1-t)+w*t if t<1 else w
            if a in('tl',): x[:]=-1
            A[a].append(x)
        for j in range(q): F.append([prev[(j+1)%q],prev[j],r[j],r[(j+1)%q]])
        prev=r
    return mt.M(np.concatenate(VV),F,{k:np.concatenate(a) for k,a in A.items()},m.seam)
def top(b,S,zh=None,ta1=1.93,neck=(.045,.18),sides=True,neckf=None,ext=0.,flare=0.):
    """Oberteil-Schnitt: Rumpf ab Saumhöhe zh, Ärmel bis ta1, Kragenlinie"""
    J=b.J0;zh=J['hip'][2]+.015 if zh is None else zh;m=mt.cut(S,S.V[:,2]-zh,keep=1);m=extrude(m,b,ext,max(2,int(round(ext/.025))),flare) if ext else m;t=fld(m,'ta');m=mt.cut(m,ta1-np.where(t<0,0,t),keep=1);zn=J['neck'][2]
    f=(zn+neck[0]-neck[1]*(m.V[:,0]-J['neck'][0]))-m.V[:,2] if neckf is None else neckf(m,J);m=mt.cut(m,f,keep=1);return seams(m,arm=True) if sides else m
def bottom(b,S,zw=None,tl1=2.0,rise=.095):
    J=b.J0;zw=J['hip'][2]+rise if zw is None else zw;m=mt.cut(S,zw-S.V[:,2],keep=1);t=fld(m,'tl');m=mt.cut(m,tl1-np.where(t<0,0,t),keep=1);return seams(m,mid=True)
def seams(m,arm=False,mid=False):
    if arm: m=mt.cut(m,fld(m,'ta')-.06,seam=True)
    m=mt.cut(m,fld(m,'fb'),seam=True)
    if mid: m=mt.cut(m,fld(m,'mx'),seam=True)
    return m
def loops(h,V=None): 
    V=h.V if V is None else V;return sorted(h.boundary(),key=lambda l:-V[l][:,2].mean())
def zmin_x(V,b): return V
def tuck(V,N,mask,d): return V-N*(mask*d)[:,None]

def decrumple(m,V,a=.10,b=.30,it=10,rounds=4,ring=2,lock=None):
    """zerknüllte Stellen (Achsel, Schritt) glätten: Maß = Streuung der Feldnormalen je Punkt"""
    T=m.tri();n0=len(V);V=V.copy()
    import scipy.sparse as sp
    E=np.array(list(m.edges()));A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),shape=(n0,n0)).tocsr();D=sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1));A=D@A;bd=np.zeros(n0);
    for l in m.boundary(): bd[l]=1
    for r in range(rounds):
        n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);u=n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12);N=np.zeros((n0,3));c=np.zeros(n0)
        for i in range(3): np.add.at(N,T[:,i],u);np.add.at(c,T[:,i],1)
        k=1-np.linalg.norm(N,axis=1)/np.maximum(c,1);w=smoothstep(a,b,k)
        for _ in range(ring): w=np.maximum(w,A@w)
        w=A@w;w*=1-bd
        if lock is not None: w=w*(1-lock)
        if r==0: print('  zerknüllt:',int((w>.3).sum()),'von',n0)
        for _ in range(it): V=V+(w*.6)[:,None]*(A@V-V)
    return V
