# Netz-Werkzeuge (numpy/scipy): schneiden entlang Skalarfeld, Catmull-Clark mit Attributen, Normalen, Ränder, Abstände
import numpy as np, scipy.sparse as sp, scipy.sparse.csgraph as cg
class M:
    """V n×3; F Liste von Ecken-Listen; A: dict Name → n×k Attribute (linear interpoliert); seam: Menge {(a,b)} für UV-Nähte"""
    def __init__(s,V,F,A=None,seam=None): s.V=np.asarray(V,float);s.F=[list(map(int,f)) for f in F];s.A={k:np.asarray(a,float).reshape(len(s.V),-1) for k,a in(A or {}).items()};s.seam=set(tuple(sorted(e)) for e in(seam or ()))
    def copy(s): return M(s.V.copy(),s.F,{k:a.copy() for k,a in s.A.items()},s.seam)
    def compact(s):
        u=np.unique(np.concatenate([np.asarray(f) for f in s.F]));m=-np.ones(len(s.V),int);m[u]=np.arange(len(u));s.V=s.V[u];s.F=[[int(m[i]) for i in f] for f in s.F];s.A={k:a[u] for k,a in s.A.items()}
        s.seam={(int(m[a]),int(m[b])) if m[a]<m[b] else (int(m[b]),int(m[a])) for a,b in s.seam if m[a]>=0 and m[b]>=0};s.last=u;return s
    def tri(s):
        T=[]
        for f in s.F:
            for i in range(1,len(f)-1): T.append((f[0],f[i],f[i+1]))
        return np.array(T,dtype=np.int64)
    def normals(s,V=None):
        V=s.V if V is None else V;T=s.tri();n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);N=np.zeros_like(V)
        for i in range(3): np.add.at(N,T[:,i],n)
        l=np.linalg.norm(N,axis=1,keepdims=True);return N/np.maximum(l,1e-12)
    def edges(s):
        e={}
        for fi,f in enumerate(s.F):
            for i in range(len(f)):
                a,b=f[i],f[(i+1)%len(f)];e.setdefault((a,b) if a<b else (b,a),[]).append(fi)
        return e
    def boundary(s):
        """Randschleifen (Listen von Punkten)"""
        nx={}
        ed=s.edges()
        for f in s.F:
            for i in range(len(f)):
                a,b=f[i],f[(i+1)%len(f)]
                if len(ed[(a,b) if a<b else (b,a)])==1: nx.setdefault(a,[]).append(b)
        L=[];used=set()
        for a in list(nx):
            if a in used: continue
            l=[a];used.add(a);c=nx[a][0]
            while c!=a and c not in used and c in nx: l.append(c);used.add(c);c=nx[c][0]
            L.append(l)
        return L
    def dist(s,src,V=None,maxd=np.inf):
        """Abstand über Kanten + Flächendiagonalen zu den Punkten src"""
        V=s.V if V is None else V;I=[];J=[]
        for f in s.F:
            n=len(f)
            for i in range(n):
                for j in range(i+1,n): I.append(f[i]);J.append(f[j])
        I=np.array(I);J=np.array(J);d=np.linalg.norm(V[I]-V[J],axis=1);G=sp.coo_matrix((d,(I,J)),shape=(len(V),len(V))).tocsr();G=G.maximum(G.T)
        return cg.dijkstra(G,directed=False,indices=np.asarray(list(src)),min_only=True,limit=maxd)
def clean(m):
    """entartete und doppelte Felder entfernen"""
    F=[];S=set()
    for f in m.F:
        g=[a for i,a in enumerate(f) if a!=f[i-1]]
        if len(g)<3 or len(set(g))<len(g): continue
        k=tuple(sorted(g))
        if k in S: continue
        S.add(k);F.append(g)
    m.F=F;return m
def cut(m,f,keep=0,snap=.22,seam=False):
    """Entlang f=0 schneiden. keep=+1: nur f>=0 behalten, −1: nur f<=0, 0: nur Kanten einfügen (seam=True: als Naht merken). Rückgabe neues Netz (Feld nicht enthalten)"""
    V=m.V.copy();f=np.asarray(f,float).copy();f[np.abs(f)<2e-6]=0;A={k:a.copy() for k,a in m.A.items()};E=m.edges()
    # nahe Punkte auf die Linie ziehen
    mv={}
    for(a,b) in E:
        fa,fb=f[a],f[b]
        if fa*fb<0:
            t=fa/(fa-fb)
            if t<snap: 
                if a not in mv or mv[a][1]>t: mv[a]=(b,t)
            elif t>1-snap:
                if b not in mv or mv[b][1]>1-t: mv[b]=(a,1-t)
    V1=V.copy();A1={k:a.copy() for k,a in A.items()}
    for a,(b,t) in mv.items():
        V1[a]=V[a]*(1-t)+V[b]*t
        for k in A1: A1[k][a]=A[k][a]*(1-t)+A[k][b]*t
    for a in mv: f[a]=0
    V=V1;A=A1;nv=[];na={k:[] for k in A};ed={};n0=len(V);seams=set(m.seam)
    def ev(a,b):
        k=(a,b) if a<b else (b,a)
        if k in ed: return ed[k]
        a,b=k;t=f[a]/(f[a]-f[b]);i=n0+len(nv);nv.append(V[a]*(1-t)+V[b]*t)
        for q in A: na[q].append(A[q][a]*(1-t)+A[q][b]*t)
        ed[k]=i
        if k in seams: seams.discard(k);seams.add((a,i));seams.add((b,i))
        return i
    F=[]
    for q in m.F:
        s=[f[i] for i in q];hp=any(x>0 for x in s);hn=any(x<0 for x in s)
        if not(hp and hn):
            if keep==0 or (keep>0 and hp) or (keep<0 and hn): F.append(q)
            if seam and keep==0:
                for i in range(len(q)):
                    a,b=q[i],q[(i+1)%len(q)]
                    if f[a]==0 and f[b]==0: seams.add((a,b) if a<b else (b,a))
            continue
        P=[];N=[];L=[]
        for i in range(len(q)):
            a,b=q[i],q[(i+1)%len(q)];fa,fb=f[a],f[b]
            if fa>=0: P.append(a)
            if fa<=0: N.append(a)
            if fa==0: L.append(a)
            if fa*fb<0: c=ev(a,b);P.append(c);N.append(c);L.append(c)
        if keep>=0 and len(P)>2: F.append(P)
        if keep<=0 and len(N)>2: F.append(N)
        if seam and len(L)==2: seams.add((L[0],L[1]) if L[0]<L[1] else (L[1],L[0]))
    if nv:
        V=np.concatenate([V,np.array(nv)]);A={k:np.concatenate([A[k],np.array(na[k])]) for k in A}
    r=clean(M(V,F,A,seams));return r.compact()
def subdiv(m,n=1,uv=None,smooth=True,crease=None):
    """Catmull-Clark (Ränder als Kurven, crease: Kanten bleiben scharf); uv: je Feld Liste von UV-Paaren (linear). Attribute linear mitgeglättet. Rückgabe (Netz, uv)"""
    for _ in range(n):
        nv=len(m.V);E=m.edges();ek=list(E);ei={k:i for i,k in enumerate(ek)};ne=len(ek);nf=len(m.F)
        r=[];c=[];d=[]
        def ad(i,j,w): r.append(i);c.append(j);d.append(w)
        fo=nv+ne;val=np.zeros(nv);bd={}
        cr=crease or set();hard=lambda k:len(E[k])!=2 or k in cr
        # Feldpunkte
        FP=sp.lil_matrix((nf,nv))
        fr=[];fc=[];fd=[]
        for i,f in enumerate(m.F):
            for a in f: fr.append(i);fc.append(a);fd.append(1/len(f))
        FP=sp.csr_matrix((fd,(fr,fc)),shape=(nf,nv))
        EMr=np.repeat(np.arange(ne),2);EMc=np.array(ek).ravel();EM=sp.csr_matrix((np.full(2*ne,.5),(EMr,EMc)),shape=(ne,nv))
        H=np.array([hard(k) for k in ek])
        # Kantenpunkte: weich = Mittel aus Kantenmitte und Feldpunkten
        er=[];ec=[]
        for i,k in enumerate(ek):
            if not H[i] and len(E[k])==2:
                for q in E[k]: er.append(i);ec.append(q)
        EF=sp.csr_matrix((np.full(len(er),.25),(er,ec)),shape=(ne,nf));D=sp.diags(np.where(H,1.,.5))
        EP=D@EM+EF@FP if smooth else EM
        # Punkte
        if smooth:
            vf=[[] for _ in range(nv)];
            for i,f in enumerate(m.F):
                for a in f: vf[a].append(i)
            ve=[[] for _ in range(nv)];vh=[[] for _ in range(nv)]
            for i,k in enumerate(ek):
                for a in k: ve[a].append(i);(vh[a].append(i) if H[i] else None)
            r=[];c=[];d=[];r2=[];c2=[];d2=[];r3=[];c3=[];d3=[]
            for a in range(nv):
                h=vh[a]
                if len(h)==2:
                    r.append(a);c.append(a);d.append(.5)
                    for e in h: r2.append(a);c2.append(e);d2.append(.25)
                elif len(h)>2 or len(h)==1 and False: r.append(a);c.append(a);d.append(1.)
                else:
                    k=len(ve[a]);
                    if k<3: r.append(a);c.append(a);d.append(1.);continue
                    r.append(a);c.append(a);d.append((k-3)/k)
                    for e in ve[a]: r2.append(a);c2.append(e);d2.append(2/k/k)
                    for q in vf[a]: r3.append(a);c3.append(q);d3.append(1/k/len(vf[a]))
            VP=sp.csr_matrix((d,(r,c)),shape=(nv,nv))+sp.csr_matrix((d2,(r2,c2)),shape=(nv,ne))@EM+sp.csr_matrix((d3,(r3,c3)),shape=(nv,nf))@FP
        else: VP=sp.identity(nv,format='csr')
        S=sp.vstack([VP,EP,FP]).tocsr();L=sp.vstack([sp.identity(nv),EM,FP]).tocsr()
        F=[];U=[] if uv is not None else None;se=set()
        for i,f in enumerate(m.F):
            n_=len(f);mid=[nv+ei[(f[j],f[(j+1)%n_]) if f[j]<f[(j+1)%n_] else (f[(j+1)%n_],f[j])] for j in range(n_)]
            if uv is not None:
                u=np.asarray(uv[i],float);um=(u+np.roll(u,-1,0))/2;uc=u.mean(0)
            for j in range(n_):
                F.append([f[j],mid[j],fo+i,mid[j-1]])
                if uv is not None: U.append([u[j],um[j],uc,um[j-1]])
        def sp2(k): i=nv+ei[k];return[(min(k[0],i),max(k[0],i)),(min(k[1],i),max(k[1],i))]
        for k in m.seam:
            if k in ei: se.update(sp2(k))
        if crease: crease={x for k in crease if k in ei for x in sp2(k)}
        m2=M(S@m.V,F,{k:L@a for k,a in m.A.items()},se);m2.S=S;m=m2;uv=U
    m.crease=crease;return m,uv
def lap(m,V,k=.5,it=1,lock=None):
    """einfaches Glätten"""
    n=len(m.V);E=np.array(list(m.edges()));A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),shape=(n,n)).tocsr();d=np.asarray(A.sum(1)).ravel();D=sp.diags(1/np.maximum(d,1))
    V=V.copy()
    for _ in range(it):
        q=D@(A@V)-V
        if lock is not None: q=q*(1-np.asarray(lock).reshape(-1,1)) if V.ndim>1 else q*(1-np.asarray(lock))
        V=V+k*q
    return V
def join(ms):
    V=[];F=[];n=0;A={};keys=set().union(*[set(m.A) for m in ms]);se=set()
    for m in ms:
        V.append(m.V);F+=[[i+n for i in f] for f in m.F];se|={(a+n,b+n) for a,b in m.seam};n+=len(m.V)
    for k in keys:
        w=max(m.A[k].shape[1] for m in ms if k in m.A);A[k]=np.concatenate([m.A[k] if k in m.A else np.zeros((len(m.V),w)) for m in ms])
    return M(np.concatenate(V),F,A,se)
