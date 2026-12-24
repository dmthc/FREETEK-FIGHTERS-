# Gesichter malen: Karte rund um den Kopf (Zylinder in kanonischen MH-Koordinaten), Falten, Härchen und Flecken per Hand gesetzt bzw. nach Formel. Einheit dm, x<0 = rechte Körperseite (im Bild links)
import numpy as np,numba as nb,mh
from scipy.ndimage import gaussian_filter as gf
PX=560;Z0=.35;Y0,Y1=5.70,8.95;W=int(2*np.pi*PX);H=int((Y1-Y0)*PX)
def _tiefe(q=80):
    """vorderste Hautfläche z(x,y) des Grundkopfs"""
    import head
    X0,X1=-1.05,1.05;w,h=int((X1-X0)*q),int((Y1-Y0)*q);Z=np.full((h,w),np.nan);C=mh.V0
    for k,i in enumerate(mh.GI['body']):
        if head.ISL[k]!=0: continue
        f=mh.F[i][0];p=C[f]
        if p[:,2].max()<.1 or p[:,1].min()<Y0-.1: continue
        for t in((0,1,2),(0,2,3)):
            a,b,c=p[list(t)];d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
            if abs(d)<1e-10: continue
            xa,xb=int(np.ceil((min(a[0],b[0],c[0])-X0)*q)),int(np.floor((max(a[0],b[0],c[0])-X0)*q));ya,yb=int(np.ceil((Y1-max(a[1],b[1],c[1]))*q)),int(np.floor((Y1-min(a[1],b[1],c[1]))*q))
            for yy in range(max(ya,0),min(yb,h-1)+1):
                for xx in range(max(xa,0),min(xb,w-1)+1):
                    px,py=X0+xx/q,Y1-yy/q;l0=((b[1]-c[1])*(px-c[0])+(c[0]-b[0])*(py-c[1]))/d;l1=((c[1]-a[1])*(px-c[0])+(a[0]-c[0])*(py-c[1]))/d;l2=1-l0-l1
                    if min(l0,l1,l2)<-1e-6: continue
                    z=l0*a[2]+l1*b[2]+l2*c[2]
                    if not Z[yy,xx]>z: Z[yy,xx]=z
    from scipy.ndimage import distance_transform_edt as edt
    i=edt(np.isnan(Z),return_distances=False,return_indices=True);Z=Z[tuple(i)];Z=gf(Z,q*.02);return Z,X0,q
import os,pickle
_f='/tmp/ftf/bl/out/tiefe.pkl'
if not os.path.exists(_f): pickle.dump(_tiefe(),open(_f,'wb'),protocol=4)
_Z,_X0,_q=pickle.load(open(_f,'rb'))
def zf(x,y):
    from scipy.ndimage import map_coordinates as mc
    return mc(_Z,[np.clip((Y1-np.asarray(y,float))*_q,0,_Z.shape[0]-1),np.clip((np.asarray(x,float)-_X0)*_q,0,_Z.shape[1]-1)],order=1)
def pix(x,y,z=None):
    """Vorderansicht (x,y) oder Raumpunkt (x,y,z) → Bildpunkt der Karte"""
    x=np.asarray(x,float);y=np.asarray(y,float);z=zf(x,y) if z is None else z;return (np.arctan2(x,z-Z0)+np.pi)*PX,(Y1-y)*PX
def seite(t,y): return (np.asarray(t,float)+np.pi)*PX,(Y1-np.asarray(y,float))*PX     # Winkel (rad, 0 = vorn, + = linke Körperseite)
def kurve(P,n=60):
    """Catmull-Rom durch die Stützpunkte, gleichmäßig verteilt"""
    P=np.asarray(P,float)
    if len(P)==2: t=np.linspace(0,1,n)[:,None];return P[0]+(P[1]-P[0])*t
    Q=np.r_[[2*P[0]-P[1]],P,[2*P[-1]-P[-2]]];o=[]
    for i in range(1,len(Q)-2):
        t=np.linspace(0,1,24,endpoint=False)[:,None];a,b,c,d=Q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    o=np.concatenate(o+[P[-1:]]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(o,axis=0),axis=1))];q=np.linspace(0,s[-1],n);return np.stack([np.interp(q,s,o[:,k]) for k in range(o.shape[1])],1)
@nb.njit(cache=True)
def _falte(F,L,Hh,X,Y,A,B,T,w,sd,ws,wl,kn):
    """Kerbe entlang X,Y (px). A Stärke dunkel, B hell, T Tiefe je Stützpunkt; w Kernbreite px; sd Seite des breiten Schattens (+1 links/-1 rechts/0 beide), ws/wl Breite Schatten/Licht"""
    h,W_=F.shape;n=len(X);r=max(ws,wl)*2.6+2
    x0=max(0,int(X.min()-r));x1=min(W_-1,int(X.max()+r));y0=max(0,int(Y.min()-r));y1=min(h-1,int(Y.max()+r))
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            bd=1e18;bi=0;bt=0.;s=0.
            for i in range(n-1):
                dx=X[i+1]-X[i];dy=Y[i+1]-Y[i];l=dx*dx+dy*dy
                if l<1e-9: continue
                t=((x-X[i])*dx+(y-Y[i])*dy)/l;t=min(1.,max(0.,t));ex=x-X[i]-t*dx;ey=y-Y[i]-t*dy;d=ex*ex+ey*ey
                if d<bd: bd=d;bi=i;bt=t;s=dx*(y-Y[i])-dy*(x-X[i])
            d=np.sqrt(bd)
            if d>r: continue
            a=A[bi]*(1-bt)+A[bi+1]*bt;b=B[bi]*(1-bt)+B[bi+1]*bt;c=T[bi]*(1-bt)+T[bi+1]*bt;g=1. if s>0 else -1.
            k=np.exp(-(d/w)**2);sh=np.exp(-(d/ws)**2)*(1. if sd==0 else (1. if g*sd>0 else 0.));li=np.exp(-((d-wl*.75)/(wl*.6))**2)*(0. if sd==0 else (0. if g*sd>0 else 1.))
            v=a*(.62*kn*k+.42*sh)
            F[y,x]=1-(1-F[y,x])*(1-min(v,.95));L[y,x]=max(L[y,x],b*li);Hh[y,x]-=c*k
@nb.njit(cache=True)
def _haare(A,S,Hh,X,Y,W0,AL,SH,tip,hh):
    """n Haare als Linienzüge (n×k, px): Halbbreite W0, Deckung AL, Farbwert SH; nach außen spitz. Mischt in A (Deckung) und S (Farbwert·Deckung)"""
    h,W_=A.shape;n,k=X.shape
    for i in range(n):
        r=W0[i]+1.5;x0=max(0,int(X[i].min()-r));x1=min(W_-1,int(X[i].max()+r)+1);y0=max(0,int(Y[i].min()-r));y1=min(h-1,int(Y[i].max()+r)+1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                bd=1e18;bt=0.
                for j in range(k-1):
                    dx=X[i,j+1]-X[i,j];dy=Y[i,j+1]-Y[i,j];l=dx*dx+dy*dy+1e-12;t=((x-X[i,j])*dx+(y-Y[i,j])*dy)/l;t=min(1.,max(0.,t));ex=x-X[i,j]-t*dx;ey=y-Y[i,j]-t*dy;d=ex*ex+ey*ey
                    if d<bd: bd=d;bt=(j+t)/(k-1)
                w=W0[i]*(1-(1-tip)*bt**1.5);a=min(1.,max(0.,w-np.sqrt(bd)+.5))*min(1.,w*2+.0)
                if a<=0: continue
                a*=AL[i]*(1-.35*bt);A[y,x]=A[y,x]+a*(1-A[y,x]);S[y,x]=S[y,x]*(1-a)+SH[i]*a;Hh[y,x]=max(Hh[y,x],hh*a)
@nb.njit(cache=True,parallel=True)
def abtasten(M,px,py):
    h,w=M.shape;n=len(px);o=np.empty(n,np.float32)
    for i in nb.prange(n):
        x=px[i];y=py[i];x0=int(np.floor(x));y0=int(np.floor(y));fx=x-x0;fy=y-y0;xa=x0%w;xb=(x0+1)%w;ya=min(h-1,max(0,y0));yb=min(h-1,max(0,y0+1));o[i]=(M[ya,xa]*(1-fx)+M[ya,xb]*fx)*(1-fy)+(M[yb,xa]*(1-fx)+M[yb,xb]*fx)*fy
    return o
class Karte:
    def __init__(s):
        z=lambda:np.zeros((H,W),np.float32);s.F,s.L,s.Hh=z(),z(),z();s.lay={};s.fl=[];s.vf=np.ones((H,W),np.float32)
    def falte(s,P,w=.9,k=.6,hell=.25,tief=.5,sd=0,ws=2.6,wl=2.6,ein=.25,aus=.35,n=70,kern=.62):
        """P Stützpunkte (x,y) Vorderansicht; w Kernbreite mm; ws/wl Schatten-/Lichtbreite mm; sd +1/-1 Schattenseite; ein/aus = Anteil, über den Anfang/Ende auslaufen; tief mm"""
        Q=kurve(P,n);X,Y=pix(Q[:,0],Q[:,1]);t=np.linspace(0,1,n);e=np.clip(t/max(ein,1e-3),0,1)*np.clip((1-t)/max(aus,1e-3),0,1);e=e*e*(3-2*e);m=PX/100;_falte(s.F,s.L,s.Hh,X,Y,(k*e).astype(np.float64),(hell*e).astype(np.float64),(tief*e).astype(np.float64),w*m,float(sd),ws*m,wl*m,float(kern))
    def beid(s,P,**k): s.falte(P,**k);q=dict(k);q['sd']=-q.get('sd',0);s.falte([(-x,y) for x,y in P],**q)
    def haare(s,name,X,Y,w,al,sh,tip=.35,hh=.12):
        """X,Y px-Koordinaten n×k; w Halbbreite mm"""
        if name not in s.lay: s.lay[name]=[np.zeros((H,W),np.float32) for _ in range(2)]
        n=len(X);b=lambda v:np.broadcast_to(np.asarray(v,float),(n,)).astype(np.float64).copy();_haare(s.lay[name][0],s.lay[name][1],s.Hh,X.astype(np.float64),Y.astype(np.float64),b(w)*PX/100,b(al),b(sh),tip,hh)
    def fleck(s,x,y,rx,ry,mul,k=1.,rot=0.,both=False,pw=2.):
        """weicher Farbfleck: mul = Farbfaktor (r,g,b)"""
        s.fl.append((x,y,rx,ry,np.asarray(mul,float),k,rot,pw))
        if both: s.fl.append((-x,y,rx,ry,np.asarray(mul,float),k,-rot,pw))
def braue(K,P,seed=1,n=230,ln=7.,w=.16,al=.85,dicht=1.,wirr=.12,name='brau',weich=2.6,rand=.24):
    """Augenbraue aus Härchen. P: (|x| oder x, y, halbe Dicke) von innen nach außen in Vorderansicht; ln mm"""
    rs=np.random.RandomState(seed);P=np.asarray(P,float);Q=kurve(P,80);sg=np.sign(Q[len(Q)//2,0]);T=np.gradient(Q[:,:2],axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);t=np.sort(rs.rand(n)**.92);i=t*79;f=lambda A:np.stack([np.interp(i,np.arange(80),A[:,k]) for k in range(A.shape[1])],1);q=f(Q);tt=f(T);tt/=np.linalg.norm(tt,axis=1,keepdims=True);nn=np.stack([-tt[:,1]*sg,tt[:,0]*sg],1);nn*=np.sign(nn[:,1:2]+1e-9)
    e=rs.uniform(-1,1,n);e=np.where(rs.rand(n)<rand,rs.randn(n)*.72,np.sign(e)*np.abs(e)**1.05*.90);o=q[:,:2]+nn*(e*q[:,2])[:,None]
    # Wuchsrichtung: innen steil nach oben, Mitte nach außen, oberer Rand nach unten außen, unterer Rand nach oben außen
    up=np.interp(t,[0,.08,.25,.55,1],[1.6,1.15,.62,.20,-.02])-e*np.interp(t,[0,.2,.6,1],[.0,.30,.42,.30]);d=tt+nn*(up+rs.randn(n)*wirr)[:,None];d/=np.linalg.norm(d,axis=1,keepdims=True)
    L=ln/100*np.interp(t,[0,.12,.5,1],[.62,.9,1.,.72])*rs.uniform(.65,1.15,n);u=np.linspace(0,1,6);cv=rs.uniform(-.10,.10,n)-.18*np.interp(t,[0,.3,1],[.8,.3,.1]);G=o[:,None]-d[:,None]*(L*.30)[:,None,None]+d[:,None]*(L[:,None]*u[None])[...,None]+np.stack([tt[:,0],tt[:,1]],1)[:,None]*0+(-nn[:,None])*((u[None]**2)*(L*(.22+cv))[:,None])[...,None]*np.sign(up)[:,None,None]
    X,Y=pix(G[...,0],G[...,1]);fade=np.interp(t,[0,.06,.9,1],[.55,1,1,.6]);K.haare(name,X,Y,w*rs.uniform(.7,1.25,n),al*fade*rs.uniform(.6,1.,n),rs.rand(n),tip=.3,hh=.10)
    # weicher Untergrund
    s=np.zeros((H,W),np.float32);Xq,Yq=pix(Q[:,0],Q[:,1]);m=PX/100;_l=np.zeros_like(s);_h=np.zeros_like(s);fd=np.interp(np.linspace(0,1,80),[0,.12,.85,1],[.25,1,.9,.2])
    _band(s,Xq,Yq,(Q[:,2]*PX*.84).astype(np.float64),fd.astype(np.float64),m*weich);K.lay.setdefault(name+'_u',[np.zeros((H,W),np.float32)]);K.lay[name+'_u'][0]=np.maximum(K.lay[name+'_u'][0],s*dicht)
@nb.njit(cache=True)
def _band(F,X,Y,R,A,so):
    """weiches Band mit veränderlicher Halbbreite R (px) und Stärke A"""
    h,W_=F.shape;n=len(X);r=R.max()+so*2.5
    for y in range(max(0,int(Y.min()-r)),min(h-1,int(Y.max()+r))+1):
        for x in range(max(0,int(X.min()-r)),min(W_-1,int(X.max()+r))+1):
            bv=-1e18;ba=0.
            for i in range(n-1):
                dx=X[i+1]-X[i];dy=Y[i+1]-Y[i];l=dx*dx+dy*dy+1e-9;t=((x-X[i])*dx+(y-Y[i])*dy)/l;t=min(1.,max(0.,t));ex=x-X[i]-t*dx;ey=y-Y[i]-t*dy;v=(R[i]*(1-t)+R[i+1]*t)-np.sqrt(ex*ex+ey*ey)
                if v>bv: bv=v;ba=A[i]*(1-t)+A[i+1]*t
            q=min(1.,max(0.,(bv+so)/(2*so)));q=q*q*(3-2*q)*ba
            if q>F[y,x]: F[y,x]=q
def bart(K,maske,seed=1,ab=1.05,ln=(3.,5.),w=.13,al=.75,wirr=.35,richt=None,name='bart',sh=(0,1),th=None,ybereich=(5.75,7.35),breite=1.75):
    """Barthaare: maske(x,y,z,t)->0..1 Dichte (t Winkel), Mindestabstand ab mm, ln Länge mm, richt(x,y,t)->(du,dy) Wuchsrichtung"""
    rs=np.random.RandomState(seed);st=ab/100;ny=int((ybereich[1]-ybereich[0])/st);nt=int(2*breite/st);G=np.stack(np.meshgrid(np.arange(nt),np.arange(ny),indexing='ij'),-1).reshape(-1,2)+rs.rand(nt*ny,2);t=-breite+G[:,0]*st;y=ybereich[0]+G[:,1]*st
    x,z=oberfl(t,y);m=maske(x,y,z,t);k=rs.rand(len(t))<m;t,y,x,m=t[k],y[k],x[k],m[k];n=len(t);d=np.stack(richt(x,y,t),1) if richt is not None else np.stack([np.sign(t)*.18*np.clip(np.abs(t)*2,0,1),-np.ones(n)],1);a=rs.randn(n)*wirr;c,s_=np.cos(a),np.sin(a);d=np.stack([d[:,0]*c-d[:,1]*s_,d[:,0]*s_+d[:,1]*c],1);d/=np.linalg.norm(d,axis=1,keepdims=True)
    L=rs.uniform(ln[0],ln[1],n)/100*(.55+.45*m);u=np.linspace(0,1,4);cv=rs.randn(n)*.18;q=np.stack([-d[:,1],d[:,0]],1);T=t[:,None]+d[:,0:1]*L[:,None]*u+q[:,0:1]*(cv*L)[:,None]*u*u;Yy=y[:,None]+d[:,1:2]*L[:,None]*u+q[:,1:2]*(cv*L)[:,None]*u*u;X,Y=seite(T,Yy);K.haare(name,X,Y,w*rs.uniform(.7,1.3,n),al*rs.uniform(.55,1.,n)*(.6+.4*m),rs.uniform(sh[0],sh[1],n),tip=.4,hh=.08)
_ob={}
def oberfl(t,y):
    """Punkt der Haut bei Winkel t, Höhe y (kanonisch): x,z – aus einer Radiustabelle"""
    if 'R' not in _ob:
        import head
        ids=[i for k,i in enumerate(mh.GI['body']) if head.ISL[k]==0];C=mh.V0;c=np.array([C[mh.F[i][0]].mean(0) for i in ids]);c=np.r_[c,C[np.unique(np.concatenate([mh.F[i][0] for i in ids]))]];c=c[~((np.abs(c[:,0])>.70)&(c[:,2]<.62)&(c[:,1]>6.85)&(c[:,1]<7.6)&(np.abs(c[:,0])>.76))];a=np.arctan2(c[:,0],c[:,2]-Z0);r=np.hypot(c[:,0],c[:,2]-Z0);from scipy.interpolate import griddata
        A=np.r_[a,a-2*np.pi,a+2*np.pi];gx,gy=np.meshgrid(np.linspace(-np.pi,np.pi,181),np.linspace(Y0,Y1,120));_ob['R']=gf(griddata((A,np.r_[c[:,1]]*1. if False else np.r_[c[:,1],c[:,1],c[:,1]]),np.r_[r,r,r],(gx,gy),method='nearest'),1.2)
    from scipy.ndimage import map_coordinates as mc
    R=mc(_ob['R'],[np.clip((np.asarray(y)-Y0)/(Y1-Y0)*119,0,119),(np.asarray(t)+np.pi)/(2*np.pi)*180],order=1,mode='nearest');return R*np.sin(t),R*np.cos(t)+Z0
