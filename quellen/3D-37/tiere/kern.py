# Tier-Baukasten: Körper als glatte Verbindung von Lofts (Achse mit Halbmessern vorn/hinten/seitlich) -> Netz -> Gewichte
import numpy as np
from scipy.interpolate import PchipInterpolator
V=np.array
def nrm(v,ax=-1):
    l=np.linalg.norm(v,axis=ax,keepdims=True);return v/np.maximum(l,1e-9)
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
class Loft:
    """nodes: (x,y,z, r1, r2, rs) · ref 'y': r1 oben, r2 unten · ref 'x': r1 vorn, r2 hinten · p: Rundungsexponent"""
    def __init__(s,nodes,ref='y',k=2.,p=2.,n=None,name='',sm=True):
        N=V(nodes,float);s.k=k;s.p=p;s.name=name;s.ref=ref
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(N[:,:3],axis=0),axis=1))];n=n or max(6,int(L[-1]/1.1));u=np.linspace(0,L[-1],n+1)
        if len(N)>2 and sm:C=PchipInterpolator(L,N,axis=0)(u)
        else:C=np.stack([np.interp(u,L,N[:,i]) for i in range(N.shape[1])],1)
        s.P=C[:,:3];s.R=np.maximum(C[:,3:6],.05);s.L=L;s.u=u
        A,B=s.P[:-1],s.P[1:];T=nrm(B-A);X=V([0,1.,0]) if ref=='y' else V([1.,0,0]);E2=np.where((np.abs(T@X)>.97)[:,None],V([1.,0,0]) if ref=='y' else V([0,1.,0]),X);F=nrm(E2-np.sum(E2*T,1)[:,None]*T);S=np.cross(T,F);s.A=A;s.B=B;s.T=T;s.F=F;s.S=S;s.len=np.linalg.norm(B-A,axis=1)
        m=s.R.max()+4;s.lo=s.P.min(0)-m;s.hi=s.P.max(0)+m
    def d(s,P,mit=False):
        """Abstand (radial), auf Wunsch Lage entlang der Achse (0..Länge)"""
        n=len(P);best=np.full(n,1e3);par=np.zeros(n)
        for j in range(len(s.A)):
            v0=P-s.A[j];t=np.clip((v0@s.T[j])/s.len[j],0,1);v=v0-np.outer(t*s.len[j],s.T[j]);a=v@s.F[j];b=v@s.S[j];c=v@s.T[j]
            R=s.R[j]*(1-t)[:,None]+s.R[j+1]*t[:,None];ra=np.where(a>0,R[:,0],R[:,1]);rs=R[:,2];rm=np.minimum(ra,rs)
            q=s.p;rho=((np.abs(a)/ra)**q+(np.abs(b)/rs)**q+(np.abs(c)/rm)**q)**(1/q);l=np.sqrt(a*a+b*b+c*c)
            d=np.where(rho>1e-4,l-l/np.maximum(rho,1e-4),-rm);m=d<best;best=np.where(m,d,best)
            if mit:par=np.where(m,s.u[j]+t*s.len[j],par)
        return (best,par) if mit else best
def ell(c,r,rot=0.):
    c=V(c,float);r=V(r,float);cs,sn=np.cos(rot),np.sin(rot)
    def f(P):
        q=P-c;x=q[:,0]*cs+q[:,1]*sn;y=-q[:,0]*sn+q[:,1]*cs;q=np.stack([x,y,q[:,2]],1);k0=np.linalg.norm(q/r,axis=1);k1=np.linalg.norm(q/(r*r),axis=1);return np.where(k1>1e-6,k0*(k0-1)/np.maximum(k1,1e-6),-r.min())
    m=r.max()+4;return f,c-m,c+m
def smin(a,b,k):
    if k<=0:return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k):return -smin(-a,-b,k)
# Rauschen (Wertrauschen) mit festen Zufallszahlen
_rs=np.random.RandomState(7);_G=_rs.rand(64,64,64)
def noise(P):
    i=np.floor(P).astype(int);f=P-i;f=f*f*(3-2*f);r=0
    for dx in(0,1):
        for dy in(0,1):
            for dz in(0,1):
                w=(f[:,0] if dx else 1-f[:,0])*(f[:,1] if dy else 1-f[:,1])*(f[:,2] if dz else 1-f[:,2]);r=r+w*_G[(i[:,0]+dx)%64,(i[:,1]+dy)%64,(i[:,2]+dz)%64]
    return r
class Koerper:
    """Teile werden der Reihe nach glatt vereinigt; spiegelt über z (|z|)"""
    def __init__(s):s.T=[];s.post=None;s.g=''
    def add(s,o,k=None,op='+'):
        if isinstance(o,Loft):s.T.append((o.d,o.lo,o.hi,o.k if k is None else k,op,s.g))
        else:s.T.append((o[0],o[1],o[2],k if k is not None else 2.,op,s.g))
        return o
    def teil(s,*gr):
        q=Koerper();q.T=[t for t in s.T if t[5] in gr];return q
    def f(s,P0):
        P=P0.copy();P[:,2]=np.abs(P[:,2]);D=np.full(len(P),50.)
        for g,lo,hi,k,op,_ in s.T:
            m=np.all((P>lo)&(P<hi),axis=1)
            if not m.any():continue
            d=g(P[m]);D[m]=smin(D[m],d,k) if op=='+' else smax(D[m],-d,k)
        if s.post:D=s.post(P,D)
        return D
    def fchunk(s,P,n=200000):return np.concatenate([s.f(P[i:i+n]) for i in range(0,len(P),n)])
    def grad(s,P,h=.05):
        g=np.zeros_like(P)
        for i in range(3):
            e=np.zeros(3);e[i]=h;g[:,i]=(s.fchunk(P+e)-s.fchunk(P-e))/(2*h)
        return g
def netz(K,lo,hi,h):
    """Surface Nets"""
    lo=V(lo,float);hi=V(hi,float);n=np.ceil((hi-lo)/h).astype(int)+1;ax=[lo[i]+h*np.arange(n[i]) for i in range(3)]
    G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3);F=K.fchunk(G).reshape(n);s=F<0
    nc=n-1;cnt=np.zeros(nc,int);acc=np.zeros((*nc,3))
    I=np.stack(np.meshgrid(*[np.arange(c) for c in nc],indexing='ij'),-1).astype(float)
    ec=[((0,0,0),(1,0,0)),((0,1,0),(1,1,0)),((0,0,1),(1,0,1)),((0,1,1),(1,1,1)),((0,0,0),(0,1,0)),((1,0,0),(1,1,0)),((0,0,1),(0,1,1)),((1,0,1),(1,1,1)),((0,0,0),(0,0,1)),((1,0,0),(1,0,1)),((0,1,0),(0,1,1)),((1,1,0),(1,1,1))]
    def C(o,A):return A[o[0]:o[0]+nc[0],o[1]:o[1]+nc[1],o[2]:o[2]+nc[2]]
    for a,b in ec:
        fa,fb=C(a,F),C(b,F);m=(fa<0)!=(fb<0);t=np.where(m,fa/np.where(m,fa-fb,1),0);cnt+=m
        for i in range(3):acc[...,i]+=np.where(m,a[i]+t*(b[i]-a[i]),0)
    act=cnt>0;idx=-np.ones(nc,int);idx[act]=np.arange(act.sum());Vt=lo+h*(I[act]+acc[act]/cnt[act][:,None]);Q=[]
    for d in range(3):
        e=[0,0,0];e[d]=1;a=(d+1)%3;b=(d+2)%3
        sl0=[slice(1,-1)]*3;sl0[d]=slice(0,-1);S0=s[tuple(sl0)];sl1=[slice(1,-1)]*3;sl1[d]=slice(1,None);S1=s[tuple(sl1)]
        m=S0!=S1;p=np.argwhere(m);p0=p.copy();p0[:,a]+=1;p0[:,b]+=1
        def g(da,db):
            q=p0.copy();q[:,a]-=da;q[:,b]-=db;return idx[q[:,0],q[:,1],q[:,2]]
        q=np.stack([g(1,1),g(0,1),g(0,0),g(1,0)],1);fl=S0[m];q=np.where(fl[:,None],q,q[:,::-1]);Q.append(q)
    Q=np.concatenate(Q);Q=Q[(Q>=0).all(1)];return Vt,Q
def anlegen(K,P,it=4,h=.05,mx=.6):
    P=P.copy()
    for _ in range(it):
        f=K.fchunk(P);g=K.grad(P,h);l=np.maximum((g*g).sum(1),1e-4);s=(f/l)[:,None]*g;n=np.linalg.norm(s,axis=1,keepdims=True);P-=s*np.minimum(1,mx/np.maximum(n,1e-9))
    return P
class Gitter:
    """Abstandsfeld auf ein Gitter gelegt (spiegelgleich in z) – für viele grobe Abfragen"""
    def __init__(s,K,lo,hi,h):
        s.lo=V([lo[0],lo[1],-h],float);s.h=h;n=np.ceil((V([hi[0],hi[1],hi[2]],float)-s.lo)/h).astype(int)+1;ax=[s.lo[i]+h*np.arange(n[i]) for i in range(3)];s.F=K.fchunk(np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)).reshape(n)
    def fchunk(s,P,n=0):
        from scipy.ndimage import map_coordinates
        Q=P.copy();Q[:,2]=np.abs(Q[:,2]);return map_coordinates(s.F,((Q-s.lo)/s.h).T,order=1,mode='nearest')
def verdeckung(K,P,N,R=6.,n=48,st=8,h=None):
    """Umgebungsverdeckung über das Abstandsfeld: 1 = frei"""
    if h:K=Gitter(K,P.min(0)-R-1,np.r_[P[:,:2].max(0),np.abs(P[:,2]).max()]+R+1,h)
    i=np.arange(n)+.5;ph=np.arccos(1-2*i/n);th=np.pi*(1+5**.5)*i;D=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1);O=np.zeros(len(P));W=np.zeros(len(P))
    for d in D:
        c=N@d;m=c>.05
        if not m.any():continue
        p=P[m]+N[m]*(.25 if not h else .6*h);vis=np.ones(m.sum())
        for s in range(1,st+1):
            t=R*(s/st)**1.5;f=K.fchunk(p+d*t);vis=np.minimum(vis,np.clip(.5+f/(.30*t+.05),0,1))
        O[m]+=vis*c[m];W[m]+=c[m]
    return O/np.maximum(W,1e-6)

# ---------- Netz-Werkzeuge ----------
def dezi(Vt,Q,ziel,gew=None):
    """Blender-Vereinfachung auf 'ziel' Dreiecke; gew (0..1) = hier mehr sparen"""
    import bpy
    m=bpy.data.meshes.new('d');m.from_pydata(Vt.tolist(),[],[list(map(int,q)) for q in Q]);m.update();o=bpy.data.objects.new('d',m);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o
    n=sum(len(p.vertices)-2 for p in m.polygons);d=o.modifiers.new('d','DECIMATE');d.ratio=min(1,ziel/n);d.use_collapse_triangulate=True
    if gew is not None:
        g=o.vertex_groups.new(name='g')
        for lv in range(0,11):
            ix=np.nonzero(np.round(gew*10).astype(int)==lv)[0]
            if len(ix):g.add(ix.tolist(),lv/10,'REPLACE')
        d.vertex_group='g';d.vertex_group_factor=1.0
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();V2=np.zeros(len(me.vertices)*3);me.vertices.foreach_get('co',V2);T=np.array([list(p.vertices) for p in me.polygons]);bpy.data.objects.remove(o);return V2.reshape(-1,3),T
def nachbarn(n,T):
    from scipy.sparse import coo_matrix
    E=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]);E=np.concatenate([E,E[:,::-1]]);A=coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(n,n)).tocsr();A.data[:]=1;d=np.maximum(np.asarray(A.sum(1)).ravel(),1);return A,d
def glatt(W,T,n,it=4,a=.5):
    A,d=nachbarn(n,T);W=W.astype(float)
    for _ in range(it):W=W*(1-a)+a*(A@W)/(d[:,None] if W.ndim>1 else d)
    return W
def flnorm(Vt,T):
    n=np.cross(Vt[T[:,1]]-Vt[T[:,0]],Vt[T[:,2]]-Vt[T[:,0]]);N=np.zeros_like(Vt)
    for i in range(3):np.add.at(N,T[:,i],n)
    return nrm(N)
def kugel(c,r,blick,ring=6,seg=12):
    """Kugel mit Pol in Blickrichtung -> V,T,ring-nummer"""
    b=nrm(V(blick,float));u=nrm(np.cross(b,V([0,1.,0])));v=np.cross(u,b);P=[V(c)+b*r];R=[0]
    for i in range(1,ring):
        a=np.pi*i/ring
        for j in range(seg):t=2*np.pi*j/seg;P.append(V(c)+r*(b*np.cos(a)+(u*np.cos(t)+v*np.sin(t))*np.sin(a)));R.append(i)
    P.append(V(c)-b*r);R.append(ring);T=[]
    for j in range(seg):
        k=(j+1)%seg;T.append((0,1+j,1+k))
        for i in range(ring-2):a0=1+i*seg;T+=[(a0+j,a0+seg+j,a0+k),(a0+k,a0+seg+j,a0+seg+k)]
        a0=1+(ring-2)*seg;T.append((a0+j,len(P)-1,a0+k))
    P=V(P);T=V(T);n=np.cross(P[T[0,1]]-P[T[0,0]],P[T[0,2]]-P[T[0,0]])
    if n@b<0:T=T[:,::-1]
    return P,T,V(R)
def schale(sp,vor,br,oef,dick=.35,na=9):
    """Ohr: sp Punkte der Mittellinie, vor Richtung der Öffnung je Punkt, br halbe Breite, oef halber Öffnungswinkel; geschlossene Schale"""
    sp=V(sp,float);n=len(sp);Tg=nrm(np.gradient(sp,axis=0));F=nrm(V(vor,float)-(np.sum(V(vor,float)*Tg,1))[:,None]*Tg);S=np.cross(Tg,F);P=[];I=[]
    for s,off in((0,0),(1,dick)):
        for i in range(n):
            for j in range(na):
                a=(j/(na-1)*2-1)*oef[i];r=br[i]/max(np.sin(min(oef[i],1.57)),.2);d=off*(1-.75*abs(j/(na-1)*2-1)**3)*(1-.7*(i/(n-1))**3);q=sp[i]+S[i]*np.sin(a)*(r-d)-F[i]*(np.cos(a)*(r-d)-r*np.cos(oef[i])*.0-r*.55);P.append(q);I.append(s)
    T=[];g=lambda s,i,j:s*n*na+i*na+j
    for i in range(n-1):
        for j in range(na-1):
            T+=[(g(0,i,j),g(0,i,j+1),g(0,i+1,j)),(g(0,i,j+1),g(0,i+1,j+1),g(0,i+1,j)),(g(1,i,j),g(1,i+1,j),g(1,i,j+1)),(g(1,i,j+1),g(1,i+1,j),g(1,i+1,j+1))]
        for j,f in((0,0),(na-1,1)):
            a,b,c,d=g(0,i,j),g(0,i+1,j),g(1,i,j),g(1,i+1,j);T+=[(a,b,c),(b,d,c)] if not f else [(a,c,b),(b,c,d)]
    for j in range(na-1):a,b,c,d=g(0,n-1,j),g(0,n-1,j+1),g(1,n-1,j),g(1,n-1,j+1);T+=[(a,b,c),(b,d,c)]
    return V(P),V(T),V(I)
def richten(Vt,T,c):
    """Dreiecke so drehen, dass sie von Punkt/Punkten c weg zeigen"""
    n=np.cross(Vt[T[:,1]]-Vt[T[:,0]],Vt[T[:,2]]-Vt[T[:,0]]);m=Vt[T].mean(1);f=np.sum(n*(m-c),1)<0;T=T.copy();T[f]=T[f][:,::-1];return T

def straehnen(L,na=5):
    """Haarsträhnen: Liste von (Punkte (m,3), Breite, Dicke, Seite-Vektor) -> flache, spitz zulaufende Röhren"""
    P=[];T=[];U=[];n0=0
    for C,b,d,s in L:
        C=V(C,float);m=len(C);Tg=nrm(np.gradient(C,axis=0));S=nrm(V(s,float)-(Tg@V(s,float))[:,None]*Tg);F=np.cross(Tg,S);u=np.linspace(0,1,m);w=b*np.minimum(1,(1-u)**.55*1.05)*(.75+.25*np.sin(np.pi*np.minimum(1,u*2.2)));w[-1]=.02
        for i in range(m):
            for j in range(na):a=2*np.pi*j/na;P.append(C[i]+S[i]*np.cos(a)*w[i]+F[i]*np.sin(a)*w[i]*d);U.append(u[i])
        for i in range(m-1):
            for j in range(na):
                k=(j+1)%na;a0=n0+i*na;T+=[(a0+j,a0+k,a0+na+j),(a0+k,a0+na+k,a0+na+j)]
        n0+=m*na
    P=V(P);T=V(T);return P,T,V(U)
def strahl(K,c,d,off,mx,n=60):
    """vom Punkt c (innen) in Richtung d bis zum Abstand off über der Haut"""
    c=V(c,float).reshape(-1,3);d=V(d,float).reshape(-1,3);c,d=np.broadcast_arrays(c,d);t=np.linspace(0,mx,n);f=np.stack([K.fchunk(c+d*q) for q in t],1);r=np.full(len(c),mx,float)
    for i in range(len(c)):
        k=np.nonzero(f[i]>off)[0]
        if len(k) and k[0]>0:j=k[0];a,b=f[i,j-1]-off,f[i,j]-off;r[i]=t[j-1]+(t[j]-t[j-1])*(-a)/(b-a+1e-9)
        elif len(k):r[i]=0
    return c+d*r[:,None]
def ring(K,c,n,b,off,seg=28,mx=30,dick=.35,ref=(0,1.,0),von=0,bis=2*np.pi):
    """Riemen rund um den Körper: Ebene durch c mit Normale n, Breite b (Zahl oder Funktion des Winkels)"""
    c=V(c,float);n=nrm(V(n,float));u=nrm(V(ref,float)-(V(ref,float)@n)*n);w=np.cross(n,u);zu=abs(bis-von-2*np.pi)<1e-6;A=np.linspace(von,bis,seg+(0 if zu else 1),endpoint=not zu);D=np.outer(np.cos(A),u)+np.outer(np.sin(A),w);B=V([b(a) if callable(b) else b for a in A]);R=[]
    for s,o in((-1,off*.35),(-1,off+dick),(0,off+dick*1.25),(1,off+dick),(1,off*.35)):R.append(strahl(K,c+n*(B*s*.5)[:,None],D,o,mx))
    P=np.concatenate(R);m=len(A);T=[]
    for i in range(4):
        for j in range(m if zu else m-1):
            k=(j+1)%m;a,b_,c_,d_=i*m+j,i*m+k,(i+1)*m+j,(i+1)*m+k;T+=[(a,b_,c_),(b_,d_,c_)]
    P=P;T=V(T);mid=P[:m].mean(0) if zu else c;T=richten(P,T,c);return P,T
def decke(K,xs,ach,wi,off,dick=.5,mx=30):
    """Fläche auf dem Körper: Stationen xs entlang, ach(x) = Achspunkt, Winkel wi(x,v) mit v 0..1 (vom Rücken aus)"""
    nx=len(xs);nv=wi.shape[1];C=[];D=[]
    for i,x in enumerate(xs):
        for j in range(nv):a=wi[i,j];C.append(ach(x));D.append((0,np.cos(a),np.sin(a)))
    P1=strahl(K,V(C),V(D),off+dick,mx);P0=strahl(K,V(C),V(D),off*.3,mx);n=nx*nv;T=[];g=lambda i,j:i*nv+j
    for i in range(nx-1):
        for j in range(nv-1):T+=[(g(i,j),g(i,j+1),g(i+1,j)),(g(i,j+1),g(i+1,j+1),g(i+1,j))]
    rand=[g(0,j) for j in range(nv)]+[g(i,nv-1) for i in range(1,nx)]+[g(nx-1,j) for j in range(nv-2,-1,-1)]+[g(i,0) for i in range(nx-2,0,-1)]
    R0=P0[rand];P=np.concatenate([P1,P1[rand],R0]);m=len(rand)
    for i in range(m):k=(i+1)%m;T+=[(n+i,n+k,n+m+i),(n+k,n+m+k,n+m+i)]
    T=V(T);T=richten(P,T,V([ach(xs[min(nx-1,max(0,0))])]).mean(0)*0+V([np.mean(xs),V(ach(np.mean(xs)))[1],0]));return P,T,n
def weg(K,pts,b,off,dick=.3,h=.05,n=None):
    """Riemen entlang eines Weges: Punkte werden auf die Haut gelegt"""
    P=V(pts,float);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];n=n or max(4,int(L[-1]/2.2));u=np.linspace(0,L[-1],n+1);P=PchipInterpolator(L,P,axis=0)(u) if len(P)>2 else np.stack([np.interp(u,L,P[:,i]) for i in range(3)],1)
    for _ in range(5):
        f=K.fchunk(P)-off;g=K.grad(P,.12);P=P-(f/np.maximum((g*g).sum(1),1e-3))[:,None]*g
    N=nrm(K.grad(P,.3));Tg=nrm(np.gradient(P,axis=0));S=nrm(np.cross(Tg,N));Q=np.concatenate([P-S*b*.5-N*off*.7,P-S*b*.5+N*dick,P+S*b*.5+N*dick,P+S*b*.5-N*off*.7]);m=len(P);T=[]
    for i in range(3):
        for j in range(m-1):a,b_,c_,d_=i*m+j,i*m+j+1,(i+1)*m+j,(i+1)*m+j+1;T+=[(a,b_,c_),(b_,d_,c_)]
    T=V(T);return Q,richten(Q,T,(Q[T].mean(1)-np.repeat(N.mean(0)[None],len(T),0)*3)),P
