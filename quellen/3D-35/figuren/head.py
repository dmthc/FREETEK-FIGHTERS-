# Haut (Kopf, Hals, Hände, Arme …), Augen, Zähne, Wimpern, Haare, Bart-Büschel, Brillen, Mützen-Hilfen
import numpy as np,mh,mt,blu,rig
import scipy.sparse as sp,scipy.sparse.csgraph as cg
from garm import smoothstep
from scipy.spatial import cKDTree
from mathutils.bvhtree import BVHTree
_fb=mh.GI['body']
def _isl():
    n=len(mh.VT);I=[];J=[]
    for i in _fb:
        f=mh.F[i][1]
        for a,b in zip(f,f[1:]+f[:1]): I.append(a);J.append(b)
    nc,l=cg.connected_components(sp.coo_matrix((np.ones(len(I)),(I,J)),shape=(n,n)),directed=False);return np.array([l[mh.F[i][1][0]] for i in _fb])
ISL=_isl()    # 0 Kopf, 1 Mundhöhle, 2 Körper, 3/6 Augenhöhlen, 4 Hand rechts, 5 Fuß rechts, 7 Hand links, 8 Fuß links
def _vs(*k): return set(int(x) for i in np.nonzero(np.isin(ISL,k))[0] for x in mh.F[_fb[i]][0])
MLINE=np.array(sorted(_vs(0)&_vs(1)));RIMR=np.array(sorted(_vs(0)&_vs(3)));RIML=np.array(sorted(_vs(0)&_vs(6)))
_ku={}
def vt2(k):
    """Kopf-Abwicklung mit mehr Fläche für Augen, Nase, Mund (kopfuv.npz, dm → m), übrige Punkte wie MH"""
    if 'b' not in _ku: import os;d=np.load(os.path.dirname(os.path.abspath(__file__))+'/kopfuv.npz');_ku['i'],_ku['b']=d['i'].astype(int),d['b']
    v=mh.VT*k;v[_ku['i']]=_ku['b']*.1+np.array([3.,0]);return v
def _uvk(b,ids):
    """mittlerer Maßstab MH-UV → Meter"""
    a3=a2=0
    for i in ids:
        v,u=mh.F[_fb[i]];p=b.V[v];q=mh.VT[u]
        for k in range(1,len(v)-1): a3+=np.linalg.norm(np.cross(p[k]-p[0],p[k+1]-p[0]));a=q[k]-q[0];c=q[k+1]-q[0];a2+=abs(a[0]*c[1]-a[1]*c[0])
    return float(np.sqrt(a3/a2))
def skin(b,isl,lvl=1,keep=(),pre=None,uvk=None):
    """Haut-Netz aus UV-Inseln. pre(C,V)->bool je Punkt (grobe Vorauswahl), keep: Liste von Feldfunktionen f(m)->Skalar, behalten f>=0. Attribute: W,C,uv,N,eyed,mline"""
    ids=np.nonzero(np.isin(ISL,isl))[0];C=mh.V0
    if pre is not None: ok=pre(C,b.V);ids=np.array([i for i in ids if any(ok[v] for v in mh.F[_fb[i]][0])])
    k=uvk or _uvk(b,ids);F=[mh.F[_fb[i]][0] for i in ids];nu=getattr(b,'neu',0) and 0 in list(isl);U=[np.c_[vt2(k)[mh.F[_fb[i]][1]] if ISL[i]==0 and nu else mh.VT[mh.F[_fb[i]][1]]*k,mh.VT[mh.F[_fb[i]][1]]] for i in ids]
    e=np.minimum(cKDTree(C[RIMR]).query(C)[0],cKDTree(C[RIML]).query(C)[0]);ml=cKDTree(C[MLINE]).query(C)[0]
    m=mt.M(b.V,F,{'W':b.W,'C':C,'eyed':e,'mline':ml});m.compact();m,U=mt.subdiv(m,lvl,U)
    # Lidrand/Mundlinie nach dem Unterteilen genauer
    m.A['eyed']=np.minimum(cKDTree(_rim(RIMR)).query(m.A['C'])[0],cKDTree(_rim(RIML)).query(m.A['C'])[0])[:,None]
    m.A['N']=m.normals();s,u=tosplit(m,U);s.A['uv']=u[:,:2];s.A['u0']=u[:,2:]
    for f in keep: s=mt.cut(s,f(s),keep=1)
    s.uvk=k;return s
def _rim(r):
    P=mh.V0[r];c=P.mean(0);a=np.argsort(np.arctan2(P[:,1]-c[1],P[:,0]-c[0]));Q=P[a];return np.concatenate([Q+(np.roll(Q,-1,0)-Q)*t for t in(0,.25,.5,.75)])
def tosplit(m,U):
    key={};pi=[];uv=[];F=[]
    for f,u in zip(m.F,U):
        q=[]
        for a,c in zip(f,u):
            k=(a,round(float(c[0])*1e6),round(float(c[1])*1e6));i=key.get(k)
            if i is None: i=key[k]=len(pi);pi.append(a);uv.append(c)
            q.append(i)
        F.append(q)
    pi=np.array(pi);return mt.M(m.V[pi],F,{k:a[pi] for k,a in m.A.items()}),np.array(uv,float)
def fuv(m): u=m.A['uv'];return[u[f] for f in m.F]
def blick(b,q,cc,rad):
    """Blickrichtung aus der Mitte der Lidspalte (nur neue Köpfe)"""
    if not getattr(b,'neu',0): return np.array([1.,0,0])
    P=b.V[RIMR if q=='F' else RIML]-cc;o=np.array([0,(P[:,1].min()+P[:,1].max())/2,(P[:,2].min()+P[:,2].max())/2+.0004])/rad;o=np.clip(o,-.20,.20);o[0]=np.sqrt(1-o[1]**2-o[2]**2);return o
def eyes(b,grow=1.0):
    """beide Augäpfel als eigene Teile; UV = Blick von vorn (Iris in der Mitte)"""
    r=[]
    for g,q in(('helper-r-eye','F'),('helper-l-eye','B')):
        F=[mh.F[i][0] for i in mh.GI[g]];C=mh.V0;v=np.unique(np.concatenate(F));c=(C[v].min(0)+C[v].max(0))/2;m=mt.M(b.V,F,{'C':C});m.compact();m,_=mt.subdiv(m,1)
        ce=b.J['ey'+q];cc=(m.V.min(0)+m.V.max(0))/2;rad=(m.V.max(0)-m.V.min(0)).max()/2;d=m.V-cc;d/=np.linalg.norm(d,axis=1,keepdims=True)
        # Kugel mit leichter Hornhaut-Wölbung
        ca=d[:,0];m.V=cc+d*rad*grow*(1+.055*smoothstep(.86,.97,ca))[:,None]
        W=np.zeros((len(m.V),rig.NB),np.float32);W[:,rig.FB['ey'+q]]=1
        ang=np.arccos(np.clip(d[:,0],-1,1))/np.pi*2;az=np.arctan2(d[:,2],d[:,1]);k=rad*1.5;au=ang**.62 if getattr(b,'neu',0) else ang;m.A['uv']=np.stack([np.cos(az)*au,np.sin(az)*au],1)*k
        m.A['ang']=ang[:,None];m.A['az']=np.stack([np.cos(az),np.sin(az)],1);m.rad=rad;m.A['ce']=np.tile(cc,(len(m.V),1));m.A['N']=d.copy();m.A['fw']=np.tile(blick(b,q,cc,rad),(len(m.V),1));m.F=[f for f in m.F if m.A['ang'][f].min()<1.12]
        keep=np.unique(np.concatenate(m.F));mm=mt.M(m.V,m.F,m.A);mm.A['W']=W.astype(float);mm.compact();mm.rad=rad;mm.c=cc;r.append(mm)
    return r
def teeth(b):
    r=[]
    for g,k in(('helper-upper-teeth','head'),('helper-lower-teeth','jaw'),('helper-tongue','jaw')):
        F=[mh.F[i][0] for i in mh.GI[g]];U=[mh.VT[mh.F[i][1]] for i in mh.GI[g]];m=mt.M(b.V,F,{'C':mh.V0});m.compact();s=.05
        W=np.zeros((len(m.V),rig.NB));W[:,rig.FB[k]]=1;m.A['W']=W;kk=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616*10*.1;m.V=m.V+(0 if getattr(b,'neu',0) else 1)*(np.array([-.0060,0,-.0072]) if 'upper' in g else np.array([-.0085,0,.0062]) if 'lower' in g else np.array([-.0045,0,-.0005]))*kk*10/1.;xc=m.V[:,0].min()*.55+m.V[:,0].max()*.45;an=np.arctan2(m.V[:,1],m.V[:,0]-xc);R_=.021;m.A['ua']=(an*R_)[:,None];zz=m.V[:,2];tz=(zz-zz.min())/(zz.max()-zz.min());m.A['tz']=((1-tz) if k=='head' else tz)[:,None];Q=np.stack([an*R_,zz-zz.mean()],1) if 'teeth' in g else np.stack([m.V[:,1],m.V[:,0]],1);U=[Q[np.asarray(f)] for f in m.F];m.A['N']=m.normals();q,u=tosplit(m,U);q.A['uv']=u;q.nm=g;r.append(q)
    return r
def lashes(b,up=True,low=True,scale=1.):
    r=[]
    for g,q in(('helper-r-eyelashes-1','F'),('helper-r-eyelashes-2','F'),('helper-l-eyelashes-1','B'),('helper-l-eyelashes-2','B')):
        F=[mh.F[i][0] for i in mh.GI[g]];U=[mh.VT[mh.F[i][1]] for i in mh.GI[g]];m=mt.M(b.V,F,{'C':mh.V0});m.compact();r.append((g,m,U))
    return r
# ---------- Haare ----------
def surf(m): return BVHTree.FromPolygons([tuple(v) for v in m.V],[tuple(f) for f in m.F])
def scatter(m,dens,r,seed=1,A=('C',)):
    """Blaurausch-Punkte auf Netz m mit Dichte dens(je Punkt 0..1), Mindestabstand r (m). → Positionen, Normalen, Attribute"""
    rs=np.random.RandomState(seed);T=m.tri();V=m.V;a=np.linalg.norm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]),axis=1)/2;w=a*dens[T].mean(1);n=int(w.sum()/(r*r)*6)+10
    t=rs.choice(len(T),n,p=w/w.sum());u=rs.rand(n,2);f=u.sum(1)>1;u[f]=1-u[f];B=np.c_[1-u.sum(1),u];ip=lambda X:(X[T[t]]*B[...,None]).sum(1)
    P=ip(V);N=ip(m.normals());N/=np.linalg.norm(N,axis=1,keepdims=True);D={k:ip(m.A[k]) for k in A};ok=[];g={}
    for i in range(n):
        k=tuple(np.floor(P[i]/r).astype(int));hit=False
        for dx in(-1,0,1):
            for dy in(-1,0,1):
                for dz in(-1,0,1):
                    for j in g.get((k[0]+dx,k[1]+dy,k[2]+dz),()):
                        if((P[i]-P[j])**2).sum()<r*r: hit=True
        if not hit: g.setdefault(k,[]).append(i);ok.append(i)
    ok=np.array(ok);return P[ok],N[ok],{k:v[ok] for k,v in D.items()}
def clumps(P,D,L,w,seg=4,sides=4,flat=.45,bend=None,up=None,cols=8,ncol=4,tipw=.12,seed=0,prof=None,root=.004,size=(.012,.05),W=None,bone='head'):
    """Haarbüschel: Wurzeln P, Startrichtung D, Länge L, Breite w (halb), bend = Beschleunigung je Büschel (n×3, z. B. Schwerkraft/Wirbel), up = Normale der flachen Seite. Alle teilen sich `cols` Strähnen-Streifen im Atlas"""
    rs=np.random.RandomState(seed);n=len(P);D=D/np.linalg.norm(D,axis=1,keepdims=True);L=np.broadcast_to(np.asarray(L,float),(n,));w=np.broadcast_to(np.asarray(w,float),(n,));bend=np.zeros((n,3)) if bend is None else np.broadcast_to(bend,(n,3))
    V=[];F=[];U=[];AL=[];RD=[];nv=0;ts=np.linspace(0,1,seg+1);prof=prof or (lambda t:(1-t**2.2)*(1-tipw)+tipw)
    for i in range(n):
        S=[];c=P[i]-D[i]*root;d=D[i].copy();st=(L[i]+root)/seg;pts=[c.copy()];dr=[d.copy()]
        for k in range(seg): d=d+bend[i]*(k+.5)/seg;d/=np.linalg.norm(d);c=c+d*st;pts.append(c.copy());dr.append(d.copy())
        u=up[i] if up is not None else np.cross(D[i],[.3,.9,.1]);col=rs.randint(ncol);fl=rs.rand()<.5;rr=rs.rand()
        for k,t in enumerate(ts):
            d=dr[k];u=u-d*(u@d);u/=max(np.linalg.norm(u),1e-9);s=np.cross(d,u);r=w[i]*prof(t)
            for j in range(sides):
                a=(j+.5)/sides*2*np.pi;V.append(pts[k]+s*np.cos(a)*r+u*np.sin(a)*r*flat);RD.append(rr);AL.append(t)
        for k in range(seg):
            for j in range(sides):
                a=nv+k*sides+j;b_=nv+k*sides+(j+1)%sides;F.append([a,b_,b_+sides,a+sides]);x0=(col+(j/sides))/cols;x1=(col+((j+1)/sides))/cols
                if fl: x0,x1=(2*col+1)/cols-x0,(2*col+1)/cols-x1
                U.append(np.array([[x0*size[0]*cols,ts[k]*size[1]],[x1*size[0]*cols,ts[k]*size[1]],[x1*size[0]*cols,ts[k+1]*size[1]],[x0*size[0]*cols,ts[k+1]*size[1]]]))
        # Spitze schließen
        a=nv+seg*sides;F.append([a+j for j in range(sides)]);cx=(col+.5)/cols*size[0]*cols;U.append(np.array([[cx,size[1]]]*sides)+np.array([[0,0],[1e-4,0],[1e-4,1e-4],[0,1e-4],[0,0],[0,0]])[:sides]);nv+=(seg+1)*sides
    V=np.array(V);m=mt.M(V,F,{'along':np.array(AL),'rnd':np.array(RD)})
    if ((m.normals()*(V-np.repeat(np.array([V[i*(seg+1)*sides:(i+1)*(seg+1)*sides].reshape(seg+1,sides,3).mean(1) for i in range(n)]).reshape(-1,3),sides,0))).sum(1)).mean()<0: m.F=[f[::-1] for f in m.F];U=[u[::-1] for u in U]
    if W is None: W=np.zeros((nv,rig.NB));W[:,rig.FB[bone]]=1
    m.A['W']=W;m.cuv=U;return m
def cards(P,D,L,w,Nout,seg=3,bend=None,up=None,cols=(4,8),total=8,size=(.012,.05),taper=.75,seed=0,W=None,bone='head',root=.003,curv=0.,nb=.35):
    """Haar-Karten: flache Streifen mit Strähnen-Alpha, doppelseitig. Nout = Richtung nach außen (weiche Normalen)"""
    rs=np.random.RandomState(seed);n=len(P);D=D/np.linalg.norm(D,axis=1,keepdims=True);L=np.broadcast_to(np.asarray(L,float),(n,));w=np.broadcast_to(np.asarray(w,float),(n,));bend=np.zeros((n,3)) if bend is None else np.broadcast_to(bend,(n,3))
    ts=np.linspace(0,1,seg+1);V=[];N=[];U=[];F=[];AL=[];nv=0;CI=[];m3=3 if curv else 2
    for i in range(n):
        c=P[i]-D[i]*root;d=D[i].copy();st=(L[i]+root)/seg;u=(up[i] if up is not None else Nout[i]).copy();col=rs.randint(cols[0],cols[1]);fl=rs.rand()<.5;row=[]
        for k,t in enumerate(ts):
            if k: d=d+bend[i]*(k-.5)/seg;d/=np.linalg.norm(d);c=c+d*st
            u=u-d*(u@d);u/=max(np.linalg.norm(u),1e-9);s_=np.cross(d,u);r=w[i]*(1-(1-taper)*t);no=u*nb*np.sign(u@Nout[i]+1e-9)+Nout[i];no=no-d*(no@d)*.6;no/=np.linalg.norm(no)
            for j in range(m3):
                q=(j/(m3-1))*2-1;V.append(c+s_*q*r-u*curv*r*q*q);N.append(no+s_*q*.35);AL.append(t);x=(col+((q+1)/2*.96+.02 if not fl else (1-q)/2*.96+.02))*size[0];U.append([x,t*size[1]*.985+.0002])
        a=nv
        for k in range(seg):
            for j in range(m3-1): q=[a+k*m3+j,a+k*m3+j+1,a+(k+1)*m3+j+1,a+(k+1)*m3+j];F.append(q);CI.append(i);F.append(q[::-1]);CI.append(i)
        nv+=(seg+1)*m3
    V=np.array(V);N=np.array(N);N/=np.linalg.norm(N,axis=1,keepdims=True);U=np.array(U);m=mt.M(V,F,{'along':np.array(AL),'N':N,'uv':U})
    if W is None: W=np.zeros((nv,rig.NB));W[:,rig.FB[bone]]=1
    m.A['W']=W;m.cuv=[U[f] for f in F];m.ci=np.array(CI);return m
def sheet(cols=8,size=(.012,.05),at=(0,0,3.)):
    """Vorbild-Fläche für den Strähnen-Atlas (wird nur gebacken/bemalt, nicht gezeichnet)"""
    w=size[0]*cols;V=np.array([[0,0,0],[0,w,0],[0,w,size[1]],[0,0,size[1]]])+np.array(at);m=mt.M(V,[[0,1,2,3]],{'uv':np.array([[0,0],[w,0],[w,size[1]],[0,size[1]]])});m.A['W']=np.eye(rig.NB)[[2]*4];return m
# ---------- Dreh- und Rohrkörper ----------
def lathe(prof,seg=24,o=(0,0,0),ax=(0,0,1),ref=(1,0,0),cap=True):
    """prof: (r,h)-Liste entlang Achse ax. UV: Abwicklung (u = Winkel·r_mittel, v = Bogenlänge); Deckel gehören zum Profil (r→0)"""
    ax=rig.nz(ax);x=np.asarray(ref,float);x=rig.nz(x-ax*(x@ax));y=np.cross(ax,x);p=np.asarray(prof,float);n=len(p);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];rm=max(p[:,0].max(),1e-4);V=[];U=[]
    for k in range(n):
        for j in range(seg+1): a=j/seg*2*np.pi;V.append(np.asarray(o)+ax*p[k,1]+(x*np.cos(a)+y*np.sin(a))*p[k,0]);U.append([a*rm*.8,s[k]])
    F=[]
    for k in range(n-1):
        for j in range(seg):
            a=k*(seg+1)+j;q=[a,a+1,a+seg+2,a+seg+1]
            if p[k,0]<1e-6: q=[a,a+seg+2,a+seg+1]
            elif p[k+1,0]<1e-6: q=[a,a+1,a+seg+1]
            F.append(q)
    V=np.array(V);m=mt.M(V,F,{'uv':np.array(U),'s':np.repeat(s,seg+1),'an':np.tile(np.arange(seg+1)/seg,n)})
    # weiche Normalen über die Naht
    N=m.normals();N2=N.reshape(n,seg+1,3);e=N2[:,0]+N2[:,-1];e/=np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-9);N2[:,0]=N2[:,-1]=e
    for k in range(n):
        if p[k,0]<1e-6: q=N2[k].sum(0);l=np.linalg.norm(q);N2[k]=q/l if l>1e-9 else ax
    # Außenseite
    c=np.asarray(o)+ax*p[:,1].mean();d=((V-c)*N2.reshape(-1,3)).sum(1).mean()
    if d<0: m.F=[f[::-1] for f in m.F];N2=-N2
    m.A['N']=N2.reshape(-1,3).copy();return m
def crease_n(m,ang=40):
    """Normalen mit harten Kanten: Punkte an Kanten > ang trennen → neues Netz (uv bleibt)"""
    V=m.V;T=[np.array(f) for f in m.F];fn=[]
    for f in T:
        n=np.zeros(3)
        for i in range(1,len(f)-1): n+=np.cross(V[f[i]]-V[f[0]],V[f[i+1]]-V[f[0]])
        fn.append(n)
    fn=np.array(fn);fu=fn/np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-15);c=np.cos(np.radians(ang))
    key=np.unique(np.round(V*1e6).astype(np.int64),axis=0,return_inverse=True)[1].ravel();vf={}
    for i,f in enumerate(T):
        for a in f: vf.setdefault(int(key[a]),[]).append(i)
    pi=[];F=[];N=[];kk={}
    for i,f in enumerate(T):
        q=[]
        for a in f:
            n=sum(fn[j] for j in vf[int(key[a])] if fu[j]@fu[i]>=c);n=n/max(np.linalg.norm(n),1e-15);k=(int(a),tuple(np.round(n,3)));j=kk.get(k)
            if j is None: j=kk[k]=len(pi);pi.append(int(a));N.append(n)
            q.append(j)
        F.append(q)
    pi=np.array(pi);r=mt.M(V[pi],F,{k:a[pi] for k,a in m.A.items()});r.A['N']=np.array(N);return r
def tubeuv(P,r,seg=8,flat=1.,up=None,closed=False,caps=True,shape=None):
    """Rohr mit UV (u = Umfang, v = Länge) und Normalen; shape: Querschnitt (k×2, Einheitsmaß) statt Kreis"""
    P=np.asarray(P,float);n=len(P)
    if closed: T=np.roll(P,-1,0)-np.roll(P,1,0)
    else: T=np.gradient(P,axis=0)
    T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9)
    if up is None:
        u=np.array([0,0,1.]) if abs(T[0,2])<.9 else np.array([1.,0,0]);Q=[]
        for i in range(n): u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u);Q.append(u)
        Q=np.array(Q)
        if closed:   # Restverdrehung verteilen
            a=np.arctan2(np.dot(np.cross(Q[-1],Q[0]),T[0]),Q[-1]@Q[0]);
            for i in range(n): c,s=np.cos(a*i/n),np.sin(a*i/n);Q[i]=Q[i]*c+np.cross(T[i],Q[i])*s
    else: Q=np.broadcast_to(np.asarray(up,float),(n,3));Q=Q-T*(Q*T).sum(1,keepdims=True);Q=Q/np.maximum(np.linalg.norm(Q,axis=1,keepdims=True),1e-9)
    S=np.cross(T,Q);r=np.broadcast_to(np.asarray(r,float),(n,));a=(np.arange(seg+1)/seg)*2*np.pi+np.pi/seg
    X=np.stack([np.cos(a),np.sin(a)*flat],1) if shape is None else np.r_[np.asarray(shape,float),np.asarray(shape,float)[:1]];seg=len(X)-1;per=np.r_[0,np.cumsum(np.linalg.norm(np.diff(X,axis=0),axis=1))]
    PP=np.r_[P,P[:1]] if closed else P;ln=np.r_[0,np.cumsum(np.linalg.norm(np.diff(PP,axis=0),axis=1))];m_=n+1 if closed else n;V=[];U=[]
    for i in range(m_):
        j=i%n
        for k in range(seg+1): V.append(P[j]+r[j]*(S[j]*X[k,0]+Q[j]*X[k,1]));U.append([per[k]*r.mean(),ln[i]])
    F=[[i*(seg+1)+k,i*(seg+1)+k+1,(i+1)*(seg+1)+k+1,(i+1)*(seg+1)+k] for i in range(m_-1) for k in range(seg)];V=np.array(V);U=np.array(U);L=np.repeat(ln/ln[-1],seg+1)
    if caps and not closed:
        for e in(0,n-1):
            b0=len(V);ring=V[e*(seg+1):e*(seg+1)+seg];V=np.r_[V,ring];U=np.r_[U,np.array([[X[k,0],X[k,1]] for k in range(seg)])*r[e]+[per[-1]*r.mean()*1.5+r.max()*2,ln[e]*.0+(r.max()*2.5 if e else 0)]];L=np.r_[L,np.full(seg,e/(n-1))];f=[b0+k for k in range(seg)];F.append(f if e else f[::-1])
    m=mt.M(V,F,{'uv':U,'along':L});N=m.normals();c=np.repeat(P[np.arange(m_)%n],seg+1,0)
    if ((V[:len(c)]-c)*N[:len(c)]).sum()<0: m.F=[f[::-1] for f in m.F]
    if shape is None:   # rundes Rohr: Normalen direkt aus der Mittellinie, nichts auftrennen (sonst reißt der Atlas-Packer Inseln auseinander)
        k=m_*(seg+1);N=np.zeros((len(V),3));N[:k]=V[:k]-c;N[:k]/=np.maximum(np.linalg.norm(N[:k],axis=1,keepdims=True),1e-12)
        if len(V)>k: q=(len(V)-k)//2;N[k:k+q]=-T[0];N[k+q:]=T[-1]
        m.A['N']=N;return m
    return crease_n(m,50)
def box(sz,o=(0,0,0),R=None,bev=.0015,uvs=1.):
    """abgerundete Kiste (Fase) mit einfacher Kisten-UV"""
    s=np.asarray(sz,float)/2;b=min(bev,s.min()*.6);V=[];F=[];U=[];R=np.eye(3) if R is None else np.asarray(R)
    ax=[(0,1,2),(1,2,0),(2,0,1)];ofs=0
    P=[];
    # 8 Ecken × 3 Punkte
    idx={}
    for sx in(-1,1):
        for sy in(-1,1):
            for sz_ in(-1,1):
                for k in range(3):
                    p=np.array([sx,sy,sz_])*(s-b);p[k]=[sx,sy,sz_][k]*s[k];idx[(sx,sy,sz_,k)]=len(P);P.append(p)
    P=np.array(P)
    for k,(a,c,d) in enumerate(ax):
        for sg in(-1,1):
            q=[]
            for u,v in((-1,-1),(1,-1),(1,1),(-1,1)): t=[0,0,0];t[a]=sg;t[c]=u;t[d]=v;q.append(idx[(t[0],t[1],t[2],a)])
            F.append(q if sg>0 else q[::-1])
    for a,c,d in ax:   # Kanten (parallel zu d)
        for sa in(-1,1):
            for sc in(-1,1):
                def g(sd,k): t=[0,0,0];t[a]=sa;t[c]=sc;t[d]=sd;return idx[(t[0],t[1],t[2],k)]
                q=[g(-1,a),g(-1,c),g(1,c),g(1,a)];n=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]]);F.append(q if n@(P[q].mean(0))>0 else q[::-1])
    for sx in(-1,1):
        for sy in(-1,1):
            for sz_ in(-1,1): q=[idx[(sx,sy,sz_,k)] for k in range(3)];n=np.cross(P[q[1]]-P[q[0]],P[q[2]]-P[q[0]]);F.append(q if n@P[q].mean(0)>0 else q[::-1])
    # UV: Projektion je Feld auf Hauptachse, nebeneinander
    V2=[];F2=[];U2=[];cell={};cx=0
    lay={(0,1):(0,0),(0,-1):(1,0),(1,1):(2,0),(1,-1):(3,0),(2,1):(4,0),(2,-1):(5,0)};wmax=max(sz)*1.1
    for f in F:
        n=np.zeros(3)
        for i in range(1,len(f)-1): n+=np.cross(P[f[i]]-P[f[0]],P[f[i+1]]-P[f[0]])
        k=int(np.argmax(np.abs(n)));sg=1 if n[k]>0 else -1;a,c=[(1,2),(0,2),(0,1)][k];q=[];o_=lay[(k,sg)]
        for i in f: q.append(len(V2));V2.append(P[i]);U2.append([(P[i][a]*(sg if k!=1 else -sg)+wmax*o_[0]),P[i][c]])
        F2.append(q)
    V2=np.array(V2);V2=V2@R.T+np.asarray(o);m=mt.M(V2,F2,{'uv':np.array(U2)*uvs});
    # Punkte mit gleicher Lage+UV verschmelzen
    k=np.unique(np.round(np.c_[m.V,m.A['uv']]*1e6).astype(np.int64),axis=0,return_index=True,return_inverse=True);inv=k[2].ravel();r=mt.M(m.V[k[1]],[[int(inv[i]) for i in f] for f in m.F],{'uv':m.A['uv'][k[1]]});return crease_n(r,28)
def solid(m,W): 
    """starre Gewichte: Knochenname(n) → m"""
    w=np.zeros((len(m.V),rig.NB))
    for k,v in(W if isinstance(W,dict) else {W:1.}).items(): w[:,rig.FB[k]]=v
    m.A['W']=w;return m
def xf(m,R=np.eye(3),t=(0,0,0),s=1.): m.V=(m.V*s)@np.asarray(R).T+np.asarray(t);m.A['N']=(m.A['N']@np.asarray(R).T) if 'N' in m.A else m.normals();return m
def mirror(m):
    r=mt.M(m.V*[1,-1,1],[f[::-1] for f in m.F],{k:a.copy() for k,a in m.A.items()})
    if 'N' in r.A: r.A['N']=r.A['N']*[1,-1,1]
    if 'W' in r.A:
        W=r.A['W'];W2=W.copy()
        for k,i in rig.FB.items():
            if k.endswith('F') and k[:-1]+'B' in rig.FB: j=rig.FB[k[:-1]+'B'];W2[:,i]=W[:,j];W2[:,j]=W[:,i]
        r.A['W']=W2
    return r
def jn(*ms):
    k=set.intersection(*[set(m.A) for m in ms])
    for m in ms: m.A={a:m.A[a] for a in k}
    return mt.join(list(ms))
