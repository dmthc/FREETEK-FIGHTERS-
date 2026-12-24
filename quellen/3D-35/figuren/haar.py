# Frisuren der Crew: feine Strähnen-Karten auf Bahnen über der Kopfhaut. Richtungen in kanonischen Koordinaten um die Schädelmitte O (θ 0 = vorn, + = linke Körperseite; φ Höhe über O), Abstände in mm
import numpy as np,mh,mt,rig,head,paint,numba as nb
from kit import P,BV
from paint import ss,srgb,mix,noise,fbm,cells
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc
from scipy.spatial import cKDTree
O=np.array([0,7.55,.15]);_t={}
def richt(th,ph): th,ph=np.radians(th),np.radians(ph);return np.stack([np.sin(th)*np.cos(ph),np.sin(ph),np.cos(th)*np.cos(ph)],-1)
def _tab():
    if 'R' in _t: return
    ids=[i for k,i in enumerate(mh.GI['body']) if head.ISL[k]==0];C=mh.V0;F=[mh.F[i][0] for i in ids];c=np.array([C[f].mean(0) for f in F]);ear=(np.abs(c[:,0])>.735)&(c[:,2]<.62)&(c[:,1]>6.8)&(c[:,1]<7.62);F=[f for f,e in zip(F,ear) if not e];u=np.unique(np.concatenate(F));q=np.full(len(C),-1);q[u]=np.arange(len(u));bv=BV(C[u],[[int(q[a]) for a in f] for f in F]);n,m=181,91;R=np.full((m,n),np.nan)
    for i,ph in enumerate(np.linspace(-90,90,m)):
        for j,th in enumerate(np.linspace(-180,180,n)): d=richt(th,ph);h=bv.ray_cast(tuple(O+d*3),tuple(-d));R[i,j]=3-h[3] if h[0] is not None else np.nan
    from scipy.ndimage import distance_transform_edt as edt
    R[R<.40]=np.nan;lo=np.isnan(R)   # Strahl ging durch Augen-/Ohröffnung auf die Gegenseite: Loch, wird glatt überbrückt
    k=edt(lo,return_distances=False,return_indices=True);R=R[tuple(k)]
    for _ in range(600):
        G=gf(np.concatenate([R[:,-9:-1],R,R[:,1:9]],1),1.6,mode='nearest')[:,8:-8];R=np.where(lo,G,R)
    _t['R']=gf(np.concatenate([R[:,-9:-1],R,R[:,1:9]],1),1.1,mode='nearest')[:,8:-8]
def kanon(D):
    """Richtung → kanonischer Punkt auf der Kopfhaut (ohne Ohren)"""
    _tab();D=np.asarray(D,float);D=D/np.linalg.norm(D,axis=-1,keepdims=True);th=np.degrees(np.arctan2(D[...,0],D[...,2]));ph=np.degrees(np.arcsin(np.clip(D[...,1],-1,1)));r=mc(_t['R'],[(ph+90)/2,(th+180)/2],order=1,mode='nearest');return O+D*r[...,None]
class Kopf:
    """Kopfhaut der Figur: kanonischer Punkt → Körperkoordinaten (m) + Normale"""
    def __init__(s,b,hd):
        C=hd.A['C'];k=(C[:,1]>6.0)&~((np.abs(C[:,0])>.735)&(C[:,2]<.62)&(C[:,1]>6.8)&(C[:,1]<7.62));s.C=C[k];s.V=hd.V[k];N=hd.A['N'][k];s.N=N/np.linalg.norm(N,axis=1,keepdims=True);s.t=cKDTree(s.C);s.b=b;s.dm=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616;s.o=s(O[None]+[[0,0,0]],roh=True)
    def __call__(s,c,roh=False):
        c=np.asarray(c,float);q=c.reshape(-1,3)
        if roh:   # Mittelpunkt: Ähnlichkeit
            A=np.linalg.lstsq(np.c_[s.C[s.C[:,1]>7.4],np.ones((s.C[:,1]>7.4).sum())],s.V[s.C[:,1]>7.4],rcond=None)[0];return (np.c_[q,np.ones(len(q))]@A)[0]
        d,i=s.t.query(q,k=6);w=1/(d+.004)**2;w/=w.sum(1,keepdims=True);p=(s.V[i]*w[...,None]).sum(1);dc=q-(s.C[i]*w[...,None]).sum(1);p=p+np.stack([dc[:,2],dc[:,0],dc[:,1]],1)*s.dm;n=(s.N[i]*w[...,None]).sum(1);n/=np.linalg.norm(n,axis=1,keepdims=True);return p.reshape(c.shape),n.reshape(c.shape)
    def bahn(s,D,off):
        """D n×k×3 Richtungen, off n×k mm → Punkte n×k×3, Normalen (weich nach außen)"""
        p,n=s(kanon(D));a=p-s.o;a/=np.linalg.norm(a,axis=-1,keepdims=True);n=n*.45+a*.55;n/=np.linalg.norm(n,axis=-1,keepdims=True);return p+n*(np.asarray(off)[...,None]*.001),n
def drehen(D,ax,a):
    """Richtungen D (n×3) um Achsen ax (n×3) um Winkel a (n×k, Grad) → n×k×3"""
    ax=np.broadcast_to(np.asarray(ax,float),D.shape);ax=ax/np.linalg.norm(ax,axis=1,keepdims=True);a=np.radians(a);c,s_=np.cos(a)[...,None],np.sin(a)[...,None];D=D[:,None];ax=ax[:,None];return D*c+np.cross(np.broadcast_to(ax,np.broadcast_shapes(D.shape,c.shape[:2]+(3,))),np.broadcast_to(D,c.shape[:2]+(3,)))*s_+ax*(ax*D).sum(-1,keepdims=True)*(1-c)
def streu(maske,n,seed,rmin=2.2,box=((-180,180),(-20,90))):
    """n Haarwurzeln: Richtungen gleichmäßig auf der Kugel, maske(C)->0..1, Mindestabstand Grad"""
    rs=np.random.RandomState(seed);m=n*40;u=rs.uniform(np.sin(np.radians(box[1][0])),np.sin(np.radians(box[1][1])),m);th=rs.uniform(*box[0],m);D=richt(th,np.degrees(np.arcsin(u)));C=kanon(D);ok=np.nonzero(rs.rand(m)<maske(C))[0];r=2*np.sin(np.radians(rmin)/2);keep=[];g={}
    for i in ok:
        k=tuple(np.floor(D[i]/r).astype(int));h=False
        for dx in(-1,0,1):
            for dy in(-1,0,1):
                for dz in(-1,0,1):
                    for j in g.get((k[0]+dx,k[1]+dy,k[2]+dz),()):
                        if ((D[i]-D[j])**2).sum()<r*r: h=True
        if not h: g.setdefault(k,[]).append(i);keep.append(i)
        if len(keep)>=n: break
    return D[keep],C[keep]
def einheit(v): return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def radius(u):
    """Abstand der Kopfhaut von O in Richtung u (dm)"""
    _tab();th=np.degrees(np.arctan2(u[...,0],u[...,2]));ph=np.degrees(np.arcsin(np.clip(u[...,1],-1,1)));return mc(_t['R'],[(ph+90)/2,(th+180)/2],order=1,mode='nearest')
def normale(C):
    """Außenrichtung der Kopfhaut (weich)"""
    u=einheit(C-O);e=.06;a=einheit(np.cross(u,[0,1.,.01]));b=np.cross(a,u);f=lambda v:einheit(v)*radius(einheit(v))[...,None];n=np.cross(f(u+a*e)-f(u-a*e),f(u+b*e)-f(u-b*e));n=einheit(n);return n*np.sign((n*u).sum(-1,keepdims=True))
def ohrb(u,dicke=.15):
    """Ohren als Hindernis: zusätzlicher Abstand (dm)"""
    th=np.degrees(np.arctan2(np.abs(u[...,0]),u[...,2]));ph=np.degrees(np.arcsin(np.clip(u[...,1],-1,1)));return dicke*np.exp(-((th-101)/17)**2-((ph+16)/23)**2)
def wachse(C,d0,L,off=.02,steif=1.,schwer=.05,wind=None,ohr=0.,m=26,k=9,halt=None):
    """Haare wachsen lassen (kanonisch, dm): Wurzeln C, Startrichtung d0, Länge L (mm), off Mindestabstand (dm, Skalar oder n), schwer Biegung je mm nach unten, wind(p,t)->Richtung je mm"""
    n=len(C);L=np.broadcast_to(np.asarray(L,float),(n,));off=np.broadcast_to(np.asarray(off,float),(n,));schwer=np.broadcast_to(np.asarray(schwer,float),(n,));ds=L/(m-1);d=einheit(d0);p=C.copy();P_=[p]
    for j in range(1,m):
        t=j/(m-1);d=d*steif;d=d+np.array([0,-1.,0])*(schwer*ds)[:,None]
        if wind is not None: d=d+wind(p,t)*ds[:,None]
        d=einheit(d);q=p+d*(ds*.01)[:,None];v=q-O;r=np.linalg.norm(v,axis=1);u=v/r[:,None];R=radius(u)+off*min(1,t*4)+(ohrb(u)*ohr if ohr else 0.);b=r<R;q=np.where(b[:,None],O+u*R[:,None],q);d=einheit(q-p);p=q;P_.append(q)
    X=np.stack(P_,1);s_=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(X,axis=1),axis=2),1)],1);o=np.zeros((n,k,3))
    for i in range(n):
        e=s_[i,-1]
        if halt is not None: e=min(e,halt(X[i],s_[i],i))
        t=np.linspace(0,max(e,1e-3),k);o[i]=np.stack([np.interp(t,s_[i],X[i,:,a]) for a in range(3)],1)
    return o
def locken(X,anteil=.16,k=.6,pot=1.6,seed=0,wirr=.0,ab=0.):
    """benachbarte Strähnen laufen zu Locken zusammen; ab: ab welchem Anteil der Länge"""
    rs=np.random.RandomState(seed);n,m,_=X.shape;t=np.clip((np.linspace(0,1,m)-ab)/(1-ab),0,1)[None,:,None];s_=rs.permutation(n)[:max(3,int(n*anteil))];_,i=cKDTree(X[s_][:,m//2]).query(X[:,m//2]);d=X[s_][i]-X;return X+d*t**pot*k*(.7+.6*rs.rand(n))[:,None,None]+rs.randn(n,1,3)*wirr*t
def koerper(K,X):
    """kanonische Bahnen → Körper (m) + weiche Außenrichtung"""
    p,_=K(X);c=X.copy();c[...,0]=0;c[...,2]=.12;c[...,1]=np.minimum(X[...,1],O[1]);u=einheit(X-c);return p,einheit(np.stack([u[...,2],u[...,0],u[...,1]],-1))
def strang(K,X,w,cols,seed=0,**kw):
    Q,N=koerper(K,X);return karten(Q,N,w,cols,seed,**kw)
def buendel(Q,anteil=.16,k=.6,pot=1.6,seed=0,streu_=.001):
    """Spitzen benachbarter Strähnen laufen zusammen"""
    rs=np.random.RandomState(seed);n,m,_=Q.shape;t=np.linspace(0,1,m)[None,:,None];s=rs.permutation(n)[:max(4,int(n*anteil))];_,i=cKDTree(Q[s,-1]).query(Q[:,-1]);d=Q[s][i][:,-1]-Q[:,-1];return Q+d[:,None]*t**pot*k+rs.randn(n,1,3)*streu_*t
def karten(Q,N,w,cols,seed=0,curv=.28,two=False,size=(.012,.05),W=None,bone='head',v0=None,v1=None,wprof=((0,.12,.7,1),(.55,1,1,.85)),nq=3,quer=None,glatt=.0,rollen=.22):
    """Strähnenkarten: Q n×k×3 Bahnen, N Normalen, w halbe Breite (m), cols Spalten im Haarblatt je Karte"""
    rs=np.random.RandomState(seed);n,k,_=Q.shape;w=np.broadcast_to(np.asarray(w,float),(n,));cols=np.asarray(cols);T=np.gradient(Q,axis=1);T/=np.maximum(np.linalg.norm(T,axis=2,keepdims=True),1e-9);u=N-T*(N*T).sum(2,keepdims=True);u/=np.maximum(np.linalg.norm(u,axis=2,keepdims=True),1e-9);s=np.cross(T,u);roll=(rs.randn(n)*rollen if quer is None else quer)[:,None,None];u,s=u*np.cos(roll)+s*np.sin(roll),s*np.cos(roll)-u*np.sin(roll)
    t=np.linspace(0,1,k);r=w[:,None]*np.interp(t,*wprof)[None];qq=np.linspace(-1,1,nq);V=Q[:,:,None]+s[:,:,None]*(qq[None,None,:,None]*r[...,None,None])-u[:,:,None]*(curv*(qq**2)[None,None,:,None]*r[...,None,None]);NN=u[:,:,None]*(.55*(1-glatt))+N[:,:,None]*(.45+.55*glatt)+s[:,:,None]*(qq*(.42-.30*glatt))[None,None,:,None];NN/=np.linalg.norm(NN,axis=-1,keepdims=True)
    fl=rs.rand(n)<.5;x=(qq+1)/2*.95+.025;X=np.where(fl[:,None],1-x[None],x[None]);v0=np.zeros(n) if v0 is None else v0;v1=np.ones(n) if v1 is None else v1;vv=v0[:,None]+(v1-v0)[:,None]*t[None];U=np.stack([np.broadcast_to(((cols[:,None]+X)*size[0])[:,None],(n,k,nq)),np.broadcast_to((vv*size[1]*.985+.0002)[:,:,None],(n,k,nq))],-1)
    F=[];CI=[];nv=k*nq;V=V.reshape(-1,3);NN=NN.reshape(-1,3);U=U.reshape(-1,2)
    for i in range(n):
        for j in range(k-1):
            for q in range(nq-1): a=i*nv+j*nq+q;f=[a,a+1,a+nq+1,a+nq];F.append(f);CI.append(i)
    F_=np.array(F);nn=np.cross(V[F_[:,1]]-V[F_[:,0]],V[F_[:,3]]-V[F_[:,0]]);bad=(nn*NN[F_].mean(1)).sum(1)<0;F=[f[::-1] if x else f for f,x in zip(F,bad)]
    if two: F=F+[f[::-1] for f in F];CI=CI+CI
    m=mt.M(V,F,{'along':np.repeat(np.tile(t,n),nq)[:,None],'N':NN,'uv':U})
    if W is None: W=np.zeros((len(V),rig.NB));W[:,rig.FB[bone]]=1
    elif callable(W): W=W(V)
    m.A['W']=W;m.cuv=[U[f] for f in F];m.ci=np.array(CI);return m
def vereint(*ms):
    r=head.jn(*ms);r.cuv=[u for m in ms for u in m.cuv];o=0;c=[]
    for m in ms: c.append(m.ci+o);o+=m.ci.max()+1
    r.ci=np.concatenate(c);return r
def teil(name,m,keep=(1.,.42,0.),seed=0,zone=0,rang=None):
    """Karten-Teil: gröbere Stufen lassen ganze Karten weg (rang 0..1: kleine Werte bleiben länger)"""
    n=m.ci.max()+1;r=np.random.RandomState(seed).rand(n) if rang is None else rang;lo=[(r<k)[m.ci] for k in keep];return P(name,m,m.cuv,2,m.A['W'],(1,1,1),1.,stack='_haar',nobake=True,N=m.A['N'],lodf=lo,zone=zone)
# ---------- Haarblatt ----------
@nb.njit(cache=True)
def _str(u,v,ns,O0,WI,LE,ST,AM,PH,SH,EN,al,sh,hh):
    for i in range(len(u)):
        a=0.;s=.5;h=0.;x=u[i];y=v[i]
        for j in range(ns):
            if y>LE[j] or y<ST[j]: continue
            q=y/LE[j];e=EN[0]*(1-q)**3+3*EN[1]*(1-q)**2*q+3*EN[2]*(1-q)*q*q+EN[3]*q**3
            c=.5+O0[j]*e+AM[j]*np.sin(y*5.+PH[j]);w=WI[j]*(1-q**3)**.5*(1.+.35*(1-q))*min(1.,.25+(y-ST[j])*14.);d=abs(x-c)/max(w,1e-6)
            if d<1.: a=1.;s=SH[j]*(1-.16*d*d);h=1-d*d
        al[i]=a;sh[i]=s;hh[i]=h
ART=('dicht','dicht','locke','locke','fein','fein','einzel','voll')
def malblatt(c,k,root,mid,tip,seed=0,cw=.012,ln=.05,hell=(.80,1.16),rk=(.06,.42),tk=(.45,1.),kontrast=.09,relief=.00003,arten=None,ton=None):
    """feine Haare mit Alpha: 0/1 dichte Strähne mit ausgefranster Spitze, 2/3 spitz zulaufende Locke, 4/5 lose Strähne, 6 einzelne Haare, 7 deckend"""
    i=c.sel(k);U=c.uv0(k,i);u,v=U[:,0]/cw,np.clip(U[:,1]/ln,0,1);ci=np.clip(np.floor(u).astype(int),0,7);x=u-ci;rs=np.random.RandomState(11+seed);al=np.ones(len(i));sh=np.full(len(i),.8);hh=np.zeros(len(i));a_,b_,t_=srgb(root),srgb(mid),srgb(tip)
    for q in range(8):
        m=np.nonzero(ci==q)[0]
        if not len(m): continue
        art=(arten or ART)[q];ns,EN,LE,wi=dict(dicht=(80,(.98,.98,.95,.92),(.84,1.),(.022,.036)),locke=(60,(.96,.98,.74,.16),(.84,1.),(.021,.033)),fein=(32,(.80,.98,.86,.40),(.66,1.),(.018,.028)),einzel=(8,(.5,.9,.95,.8),(.60,1.),(.021,.030)),voll=(130,(1.08,1.08,1.08,1.08),(1.2,1.3),(.016,.026)))[art];o0=np.linspace(-.5,.5,ns)+rs.randn(ns)*.35/ns;p=rs.permutation(ns);L_=rs.uniform(*LE,ns);L_=np.where(np.abs(o0)>.42,L_*rs.uniform(.75,1,ns),L_) if art!='voll' else L_;S_=np.clip(rs.normal(1,kontrast,ns)+(np.interp(o0,np.linspace(-.5,.5,9),rs.randn(9))*kontrast*.7),.66,1.36);a=np.zeros(len(m));s=np.zeros(len(m));h=np.zeros(len(m))
        S_*=(ton[q] if ton is not None else (np.array([.80,.92])[q%2] if q<2 else .85) if art in('dicht','voll') else 1.)
        _str(x[m].astype(np.float64),v[m].astype(np.float64),ns,o0[p],rs.uniform(*wi,ns),L_[p],(rs.rand(ns)**1.3*(.0 if art=='voll' else .13)),rs.randn(ns)*.016,rs.rand(ns)*6.3,S_[p],np.array(EN,float),a,s,h);al[m]=a;sh[m]=np.where(a>0,s,.8);hh[m]=h
    n=fbm(np.stack([u*3,v*2.2,u*0+seed],1),1.,3,seed+5);col=mix(np.tile(a_,(len(i),1)),np.tile(b_,(len(i),1)),ss(*rk,v+(n-.5)*.25));col=mix(col,np.tile(t_,(len(i),1)),np.clip(ss(*tk,v+(n-.5)*.4)*.85+ss(1.06,1.34,sh)*.50,0,1));col=col*np.clip(sh,hell[0]*.8,hell[1])[:,None]*(.93+.14*n)[:,None];c.col[i]=np.clip(col,0,1);c.rough[i]=.42;c.h[i]=hh*relief;c.aox[i]=.62+.38*ss(.0,.35,v);c.alpha[i]=al

def feld(C,f,seed): return (fbm(C,f,2,seed)-.5)*2.4
def bahnen(X,k):
    """Bahnen gleichmäßig auf k Punkte umtasten"""
    n=len(X);s_=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(X,axis=1),axis=2),1)],1);T=np.linspace(0,1,k);return np.stack([np.stack([np.interp(T*s_[i,-1],s_[i],X[i,:,c]) for c in range(3)],1) for i in range(n)])

# ---------- durchgehendes Haarblatt: modellierte Fläche entlang der Bahnen, eigene Bemalung ----------
def welle(p,seed,f,n=4):
    """ruhige 1D-Welle −1..1 (Nachbarn laufen gleich)"""
    rs=np.random.RandomState(seed);r=0*p
    for i in range(n): r=r+np.sin(p*f*(1+i*.73)*2*np.pi+rs.rand()*6.28)*.62**i
    return r/1.9
def rille(p,nl,seed):
    """Locken quer zum Strang: Kuppe 1 … Rille 0, Lockennummer, Lage 0..1"""
    rs=np.random.RandomState(seed);g=np.cumsum(.55+.9*rs.rand(nl));g=np.r_[0,g/g[-1]];i=np.clip(np.searchsorted(g,p,side='right')-1,0,nl-1);s_=np.clip((p-g[i])/(g[i+1]-g[i]),0,1);return np.sin(np.pi*s_)**.55,i,s_
def blatt(name,K,X,nl=18,amp=2.6,W=None,breit=.30,lang=.12,dens=2.2,tri=(5200,1500,420),seed=0,spreiz=.0,zone=0):
    """X n×m×3 (kanonisch, gleichmäßig umgetastet) → Teil mit Locken-Relief. breit/lang: Größe der Abwicklung (m)"""
    n,m,_=X.shape;p=np.linspace(0,1,n);t=np.linspace(0,1,m);pw=p[:,None]+.010*np.sin(t[None]*4.2+p[:,None]*17)*t[None];r,i,s_=rille(np.clip(pw,0,1),nl,seed);rs=np.random.RandomState(seed+1);ho=(.55+.9*rs.rand(nl))[i];ver=(rs.randn(nl)*.6)[i]
    c=X.copy();c[...,0]=0;c[...,2]=.12;c[...,1]=np.minimum(X[...,1],O[1]);u=einheit(X-c);a=ss(.0,.30,t)[None]*(1+spreiz*ss(.5,1,t))[None];X=X+u*(((r-.45)*amp*ho+ver*.8)*a*.01)[...,None]
    Q,H=koerper(K,X);V=Q.reshape(-1,3);F=[];j=np.arange(n*m).reshape(n,m)
    for a_ in range(n-1):
        for b_ in range(m-1): F.append([j[a_,b_],j[a_+1,b_],j[a_+1,b_+1],j[a_,b_+1]])
    F=np.array(F);nn=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]])
    if (nn*H.reshape(-1,3)[F].mean(1)).sum()<0: F=F[:,::-1]
    M=mt.M(V,F.tolist(),{});N=M.normals();N=einheit(N*.8+H.reshape(-1,3)*.2);pp=np.repeat(p,m);tt=np.tile(t,n);U=np.stack([pp*breit,tt*lang],1)
    M.A['N']=N;M.A['p']=pp[:,None];M.A['t']=tt[:,None];M.A['r']=r.reshape(-1,1);M.A['s']=s_.reshape(-1,1);M.A['i']=i.reshape(-1,1).astype(float)
    if W is None: Wg=np.zeros((len(V),rig.NB));Wg[:,rig.FB['head']]=1
    else: Wg=W(V)
    M.A['W']=Wg;q=P(name,M,[U[f] for f in M.F],2,Wg,tri,dens,N=N,nobake=True,wn=.5,wu=.05,zone=zone);q.blatt=dict(breit=breit,lang=lang,nl=nl,seed=seed);return q
def mal_blatt(c,k,root,mid,tip,spitz=.12,zack=.5,mm=300.,ansatz=.02,rk=(.02,.24),tk=(.35,1.),dunkel=1.,innen=0.):
    """Strähnen in Laufrichtung; spitz: Länge der ausgefransten Spitzen (Anteil), zack: 0 gerade … 1 spitze Locken"""
    i=c.sel(k);g=lambda q:c.attr(k,q,i)[:,0];p,t,r,s_=g('p'),g('t'),g('r'),g('s');sd=c.parts[k].blatt['seed'];x=(p+.0032*np.sin(t*6.5+p*31)+.0016*np.sin(t*14+p*83))*mm;q3=lambda f,tf,o:np.stack([x*f,t*tf,0*x+sd*1.7+o],1)
    a=noise(q3(.07,.9,3.),1.,3);b=noise(q3(.24,1.3,9.),1.,4);d=noise(q3(.75,2.2,5.),1.,5);e=noise(q3(1.7,4.,7.),1.,6);sh=1+.20*(a-.5)+.30*(b-.5)+.34*(d-.5)+.22*(e-.5)
    n=len(i);col=mix(np.tile(srgb(root),(n,1)),np.tile(srgb(mid),(n,1)),ss(*rk,t+(b-.5)*.16));col=mix(col,np.tile(srgb(tip),(n,1)),np.clip(ss(*tk,t+(a-.5)*.7)*.75+ss(.60,.86,d)*.35+ss(.62,.9,b)*.25,0,1));col=col*(sh*(.70+.36*r)*dunkel)[:,None]
    f1=noise(q3(.9,.0,21.),1.,7);f2=noise(q3(2.2,.0,23.),1.,8);f3=noise(q3(.11,.0,25.),1.,9);te=1-spitz*(zack*np.abs(2*s_-1)**1.4+(1-zack)*f3+.55*f1+.35*f2)/1.2;ta=ansatz*(.2+1.2*f1*f2*2);al=np.clip(.5+(te-t)*mm*.12,0,1)*np.clip(.5+(t-ta)*mm*.12,0,1)
    c.col[i]=np.clip(col,0,1);c.alpha[i]=al;c.rough[i]=.40;c.h[i]=0;c.aox[i]=(.60+.40*ss(0,.10,t))*(.72+.28*r)*(1-.45*innen);c.ao[i]=.35+.65*c.ao[i]

def lockenblatt(name,K,bahn,m,nl,amp=2.6,cols=(0,1,2,3),W=None,seed=0,nq=7,ueber=.07,spreiz=.4,kurz=.05,tri=(5200,1700,460),size=(.012,.05),zone=0,rand=(0.,1.),dreh=0.,spitz=None):
    """geschlossene Haarfläche aus aneinanderliegenden Locken: bahn(p,m) → Bahnen; jede Locke nutzt eine Spalte des Haarblatts, Nähte liegen in den Rillen"""
    rs=np.random.RandomState(seed);g=np.cumsum(.6+.8*rs.rand(nl));g=rand[0]+(rand[1]-rand[0])*np.r_[0,g/g[-1]];q=np.linspace(0,1,nq);s_=q*(1+2*ueber)-ueber;P_=(g[:-1,None]+np.diff(g)[:,None]*s_[None]).ravel();M_=bahn(np.clip(P_,0,1),40).reshape(nl,nq,40,3);t=np.linspace(0,1,m);X=np.zeros((nl,nq,m,3))
    for i in range(nl):
        e=1-kurz*rs.rand()**1.5
        for j in range(nq): X[i,j]=np.stack([np.interp(t*e,np.linspace(0,1,40),M_[i,j,:,c]) for c in range(3)],1)
    if spitz: ce=X[:,nq//2][:,None];X=ce+(X-ce)*(1-spitz[1]*ss(spitz[0],1.,t)**1.3)[None,None,:,None]   # Locke läuft zur Spitze hin zusammen
    c=X.copy();c[...,0]=0;c[...,2]=.12;c[...,1]=np.minimum(X[...,1],O[1]);u=einheit(X-c);r=np.sin(np.pi*np.clip(s_,0,1))**.6;ho=.6+.8*rs.rand(nl);ver=rs.randn(nl)*.35;kp=dreh*(2*np.clip(s_,0,1)-1);a=ss(.0,.28,t)*(1+spreiz*ss(.5,1,t));X=X+u*((((r-.45)[None]*ho[:,None]*amp+ver[:,None]+kp[None])[...,None]*a[None,None])*.01)[...,None]
    Q,H=koerper(K,X);V=Q.reshape(-1,3);H=H.reshape(-1,3);id_=np.arange(len(V)).reshape(nl,nq,m);F=np.stack([id_[:,:-1,:-1],id_[:,1:,:-1],id_[:,1:,1:],id_[:,:-1,1:]],-1).reshape(-1,4);ci=np.repeat(np.arange(nl),(nq-1)*(m-1));nn=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]])
    if (nn*H[F].mean(1)).sum()<0: F=F[:,::-1]
    M=mt.M(V,F.tolist(),{});N=einheit(M.normals()*.72+H*.28);col=np.asarray(cols)[rs.randint(len(cols),size=nl)];fl=rs.rand(nl)<.5;x=q*.95+.025;ux=np.where(fl[:,None],1-x[None],x[None]);U=np.stack([np.broadcast_to(((col[:,None]+ux)*size[0])[...,None],(nl,nq,m)),np.broadcast_to((t*size[1]*.985+.0002)[None,None],(nl,nq,m))],-1).reshape(-1,2)
    if W is None: Wg=np.zeros((len(V),rig.NB));Wg[:,rig.FB['head']]=1
    else: Wg=W(V)
    M.A['N']=N;M.A['W']=Wg;M.cuv=[U[f] for f in M.F];M.ci=ci;return P(name,M,M.cuv,2,Wg,tri,1.,stack='_haar',nobake=True,wn=.35,wu=.10,N=N,zone=zone)
