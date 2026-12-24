# Frisuren je Person (nach Augenschein): Rückgabe Liste von Teilen; dazu Kopfhaut-Masken für die Bemalung
import numpy as np,mh,rig,head
from haar import *
from kit import BV,buzz,paintbuzz
F_=dict(dimitri=('#4c352b','#806553','#b59c8b'),gio=('#17100b','#2c2018','#4f3d30'),jess=('#7c6856','#c2a88b','#e7d3b8'),al=('#2a211b','#4a3a2e','#7a6248'))
fc=lambda C:(C[...,0],C[...,1],C[...,2])
# ---------- Haaransatz (kanonisch) → 0..1 ----------
def ansatz_dimi(C):
    """Fläche unter den Stacheln (der Rest der Kopfhaut ist rasiert, siehe gesicht_neu)"""
    x,y,z=fc(C);a=np.abs(x);y_=y+(noise(C,40,3)-.5)*.05;return np.clip(ss(7.96,8.09,y_+.30*ss(1.0,.55,z)-.12*ss(.2,.5,a))*ss(.66,.50,a)*ss(-.46,-.22,z+(y-8.0)*.4),0,1)
def ansatz_andi(C,w0=.045,w1=.060,ra=.10,s0=.90,s1=.74):
    x,y,z=fc(C);a=np.abs(x);ohr=ss(.70,.76,a)*ss(.72,.58,z)*ss(-.10,.05,z)*ss(6.75,6.85,y)*ss(7.50,7.38,y);h=np.interp(a,[0,.12,.24,.36,.46,.56,.66,.74],[8.09,8.09,8.11,8.11,8.05,7.94,7.77,7.48]);top=ss(h-w0,h+w1,y+(noise(C,14,3)-.5)*.05+(noise(C,62,8)-.5)*ra)*ss(.2,.5,z)+ss(.5,.2,z)*ss(6.60,6.78,y);seit=ss(s0,s1,z+(noise(C,14,5)-.5)*.05+(noise(C,58,9)-.5)*ra)*ss(7.02,7.12,y+.35*ss(.62,.40,z)-.35*ss(.2,0,z));return np.clip(np.maximum(top,seit)*(1-ohr),0,1)
def ansatz_gio(C):
    x,y,z=fc(C);a=np.abs(x);seit=ss(.90,.80,z+(noise(C,14,5)-.5)*.05)*ss(7.02,7.14,y+.35*ss(.60,.40,z)-.40*ss(.2,0,z));top=np.maximum(ss(7.98,8.06,y),ss(.5,.2,z)*ss(6.62,6.82,y+(noise(C,14,3)-.5)*.05));return np.clip(np.maximum(top,seit),0,1)
def ansatz_jess(C):
    x,y,z=fc(C);a=np.abs(x);h=np.interp(a,[0,.12,.24,.40,.55,.64],[8.17,8.19,8.15,8.05,7.88,7.62]);top=ss(h-.04,h+.05,y+(noise(C,14,3)-.5)*.04)*ss(.2,.5,z)+ss(.5,.2,z)*ss(6.55,6.75,y);seit=ss(.92,.80,z)*ss(7.15,7.30,y);return np.clip(np.maximum(top,seit),0,1)
def ansatz_al(C):
    x,y,z=fc(C);seit=ss(.90,.78,z+(noise(C,14,5)-.5)*.05)*ss(7.10,7.22,y+.35*ss(.60,.40,z)-.35*ss(.2,0,z));return np.clip(np.maximum(seit,ss(8.0,8.1,y)),0,1)
BLATT=dict(gio=dict(rk=(.0,.30),tk=(.45,1.),ton=(.72,.92,1.0,.94,1.05,1.,1.,.85),kontrast=.10),jess=dict(rk=(.0,.17),tk=(.30,1.),arten=('dicht','dicht','dicht','dicht','fein','fein','einzel','voll'),ton=(.95,1.0,1.03,.98,1.02,1.0,1.02,.94),kontrast=.045),dimitri=dict(rk=(.02,.36),tk=(.40,1.),ton=(.80,.96,1.04,.96,1.02,1.,1.,.85),kontrast=.10))
ANSW=dict(andi=lambda C:ansatz_andi(C,.42,.05,.07,1.06,.76))
ANS=dict(dimitri=ansatz_dimi,andi=ansatz_andi,gio=ansatz_gio,jess=ansatz_jess,al=ansatz_al)
# ---------- Dimitri: Seiten kurz, oben lang, zur rechten Körperseite geworfen ----------
def dimi(b,hd):
    K=Kopf(b,hd);hx=[0,.10,.25,.40,.52,.62];hy=[8.09,8.12,8.17,8.17,8.10,8.04]
    oben=lambda C:(lambda x,y,z:ss(np.interp(np.abs(x),hx,hy)-.01,np.interp(np.abs(x),hx,hy)+.03,y+.10*ss(.75,.3,z))*ss(-.66,-.48,z)*ss(.60,.53,np.abs(x)))(*fc(C))
    def lage(n,seed,beta,hoch,w,cols,rmin,mask=oben,buesch=.14,kb=.30,k=9,einzel=.05,lang=1.,glatt=.8):
        # Bogen über den Kopf: um die Blickachse zur rechten Körperseite, hinten nach hinten; Nachbarn laufen gleich
        D,C=streu(mask,n,seed,rmin,((-180,180),(20,90)));n=len(D);rs=np.random.RandomState(seed+9);x,y,z=fc(C);t=np.linspace(0,1,k);vorn=ss(.40,1.0,z);re=ss(-.52,.42,x);f1,f2,f3,f4=feld(C,3.,11),feld(C,3.,12),feld(C,4.5,13),feld(C,6.,14)
        ax=np.stack([-(1-vorn)*.75+vorn*.06+f1*.13+rs.randn(n)*.035,.14*vorn+f2*.10+rs.randn(n)*.03,.55+.45*vorn],1);b_=beta*lang*(.34+.74*re)*(.70+.30*vorn)*(1+f3*.09+rs.randn(n)*einzel);Dr=drehen(D,ax,b_[:,None]*t[None]**1.06)
        h=hoch*(.50+.62*vorn)*(.74+.36*np.sin(np.pi*np.clip(re*.75+.18,0,1)))*(1+f4*.13+rs.randn(n)*einzel);pr=np.sin(np.pi*np.clip(t[None]**.62*(.90+.04*rs.randn(n)[:,None]),0,1));X=kanon(Dr);u=einheit(X-O);X=X+u*((-1.5+1.8*ss(0,.08,t)[None]+h[:,None]*pr+1.8*t[None])*.01)[...,None];X=locken(X,buesch,kb,1.7,seed,.006,.25)
        return strang(K,X,w*(1+rs.randn(n)*.12),np.asarray(cols)[rs.randint(len(cols),size=n)],seed,curv=.22,glatt=glatt,rollen=.08,wprof=((0,.12,.30,.65,1),(.30,.75,1,1,.8))),np.where(vorn>.4,.75,1)*rs.rand(n)
    def bahn(q,m,tief=0.,kurz=0.):
        """Wurzelkurve q: Stirnkante (rechts → links), dann linker Rand nach hinten; alle Bahnen enden am rechten Schläfenrand"""
        n=len(q);qs=.54;x0=np.where(q<qs,np.interp(q,[0,qs],[-.42,.53]),.53-.05*ss(.75,1,q));y0=np.interp(np.abs(x0),hx,hy)+.012;z0=np.interp(q,[qs,1],[.80,-.52]);st=q<qs;u=einheit(np.stack([x0,np.where(st,y0,8.2)-O[1],np.where(st,1.,z0)-O[2]],1))
        for _ in range(14): P_=O+u*radius(u)[:,None];u=einheit(np.stack([x0,np.where(st,y0,P_[:,1]),np.where(st,P_[:,2],z0)],1)-O)
        from scipy.ndimage import gaussian_filter1d as g1;u=einheit(g1(u,n*.022,axis=0,mode='nearest'));t=np.linspace(0,1,26);a0=np.degrees(np.arctan2(-u[:,0],u[:,1]));vorn=ss(.95,.45,q);a1=60+8*vorn+4*welle(q,41,3.)-kurz;ax=np.stack([.04+.05*welle(q,42,2.)+.10*(1-vorn),.10*vorn+.05*welle(q,43,2.4),np.ones(n)],1);Dr=drehen(u,ax,(a1-a0)[:,None]*(t[None]**1.05))
        h=np.interp(q,[0,.12,.30,.54,.72,1],[7,12,20,27,24,11])*(1+.10*welle(q,44,3.3));pr=np.sin(np.pi*np.clip(t[None]**.60*(.92+.02*welle(q,45,4.)[:,None]),0,1))**.85;X=kanon(Dr);uu=einheit(X-O);wl=1.6*np.sin(t[None]*7.5+q[:,None]*5+1.)*ss(.1,.4,t)[None];X=X+uu*((-1.2+2.*ss(0,.05,t)[None]+(h[:,None]*pr+wl)*(1-tief)+4.2*ss(.35,1,t)[None]*(1-tief*.6))*.01)[...,None];return bahnen(X,m)
    A=[lage(110,1,54,9,.0120,(0,1),5.0)];Z=[lockenblatt('haarD',K,lambda q,m:bahn(q,m),20,19,amp=3.4,cols=(1,2,3,2,3),seed=3,spreiz=.6,kurz=.16,spitz=(.45,.60),tri=(4600,1500,420)),lockenblatt('haarI',K,lambda q,m:bahn(q,m,tief=.42,kurz=3.),12,14,amp=2.4,cols=(0,),seed=7,nq=5,tri=(1300,420,1))]
    # einzelne Strähnen: hängen an der rechten Schläfe und lösen sich oben
    def lose(n,seed,q0,q1,hoch,w,cols,ein=.02):
        rs=np.random.RandomState(seed);q=np.clip(q0+(q1-q0)*(np.arange(n)+rs.rand(n))/n,0,1);X=bahn(np.sort(q),14);uu=einheit(X-O);t=np.linspace(0,1,14)[None];X=X+uu*(((hoch*(.4+.8*rs.rand(n)))[:,None]*ss(.05,.5,t)+(rs.randn(n)*1.5)[:,None]*t)*.01)[...,None];X[...,2]+=(rs.randn(n)*ein)[:,None]*t**2*1.5;X[...,1]-=((.02+.07*rs.rand(n)))[:,None]*ss(.7,1.,t)
        return strang(K,X,w*(1+rs.randn(n)*.2),np.asarray(cols)[rs.randint(len(cols),size=n)],seed,curv=.2,glatt=.8,rollen=.12,wprof=((0,.10,.25,.7,1),(.35,.8,1,1,.8))),rs.rand(n)
    B=[lose(12,11,.02,.50,1.4,.0055,(2,3)),lose(20,12,.0,.75,2.2,.0034,(4,5)),lose(12,13,.05,.8,4.,.0024,(6,5),.05)]
    return Z+[teil('hair',vereint(*[a[0] for a in A+B]),(1.,.50,.18),rang=np.concatenate([a[1]*(.6 if i<1 else 1.) for i,a in enumerate(A+B)]))]
def bartkarten(b,hd,K):
    """Kinnbart: feine gelockte Härchen über dem gemalten Grund, brechen die Kinnkante auf"""
    Wk=hd.A['W'];tw=cKDTree(hd.A['C']);A=[]
    def feldb(n,seed,maske,L,w,cols,rmin,box,loc,ab=.2):
        D,C=streu(maske,n,seed,rmin,box);n=len(C);rs=np.random.RandomState(seed);N=normale(C);ph,ph2=rs.rand(n)*6.3,rs.rand(n)*6.3;d0=einheit(np.stack([rs.randn(n)*.45-.10*C[:,0],-1+.4*rs.randn(n),.15+0*C[:,0]],1)+N*(.25+.35*rs.rand(n))[:,None]);wd=lambda p,t:np.stack([np.sin(t*8+ph)*.20*loc,np.cos(t*7+ph2)*.10*loc,np.cos(t*8+ph)*.16*loc],1)
        X=wachse(C-N*.004,d0,L*(.6+.8*rs.rand(n)),.002,1.,.02,wd,k=6,m=16);W=lambda V:np.repeat(Wk[tw.query(C)[1]],len(V)//n,0);return karten(*koerper(K,X),w*(1+rs.randn(n)*.2),np.asarray(cols)[rs.randint(len(cols),size=n)],seed,curv=.0,glatt=.35,rollen=.8,W=W,nq=2,v0=np.full(n,ab),v1=np.full(n,ab+.5),wprof=((0,.2,.7,1),(.8,1,.8,.15))),rs.rand(n)
    ks=lambda C:bartmaske(C)*(C[...,1]<6.42)
    us=lambda C:bartmaske(C)*(C[...,1]>6.36)
    kante=lambda C:ks(C)*ss(6.24,6.14,C[...,1]);A+=[feldb(210,71,kante,4.6,.00045,(4,5),1.1,((-48,48),(-66,-38)),1.5,.05),feldb(50,72,kante,6.5,.0004,(4,5),2.6,((-48,48),(-66,-40)),2.2,.2)]
    return teil('bart',vereint(*[a[0] for a in A]),(1.,.30,0.),rang=np.concatenate([a[1] for a in A]))
def bartmaske(C):
    """Dimitri: Kinnbart (U-Form am Kieferrand) und Bärtchen unter der Lippe"""
    x,y,z=fc(C);a=np.abs(x);n=(noise(C,17,3)-.5)*.05;ob=np.interp(a,[0,.12,.25,.38,.50,.62],[6.315,6.325,6.375,6.445,6.52,6.60]);k=ss(ob+.045,ob-.045,y+n)*ss(5.99,6.07,y+n)*ss(.66,.46,a+n)*ss(.86,1.02,z);k=k*(1-ss(1.18,1.04,z)*ss(.52,.38,a));u=ss(.170,.110,a+n)*ss(6.515,6.485,y+n*.5)*ss(6.375,6.41,y+n*.5)*ss(1.1,1.2,z);return np.clip(np.maximum(k,.8*u),0,1)
def kinnhaar(b,hd,n=620,seed=5):
    """Dimitri: einzelne kurze Härchen am Kinn (Umriss), je drei Dreiecke, bewegen sich mit dem Kiefer"""
    import ravkit as rk
    from scipy.spatial import cKDTree
    m=mt.M(hd.V,hd.F,hd.A);x,y,z=fc(hd.A['C']);a=np.abs(x);dn=ss(6.36,6.24,y-.22*np.clip(a-.12,0,.4))*ss(5.93,6.02,y)*ss(.44,.26,a)*ss(.78,1.0,z)
    P_,N,c=rk.scat(m,dn+1e-9,n,.0021,seed);rs=np.random.RandomState(seed);n=len(P_);u=ss(6.30,6.05,c[:,1]);D=N*(.30+.22*rs.rand(n))[:,None]+np.array([.10,0,-1.])+rs.randn(n,3)*np.array([.16,.22,.10]);D/=np.linalg.norm(D,axis=1,keepdims=True);L=(.0042+.0052*u)*(1+rs.randn(n)*.22);w=.00030*(1+rs.randn(n)*.18)
    S=np.cross(D,N);S/=np.maximum(np.linalg.norm(S,axis=1,keepdims=True),1e-9);W_=hd.A['W'][cKDTree(hd.V).query(P_)[1]];V=[];F=[];U=[];A={k:[] for k in('along','ci','N','W')}
    for i in range(n):
        o=len(V);g=int(rs.randint(8));p=P_[i]-N[i]*.0004;q=p+D[i]*L[i]*.55;r=p+D[i]*L[i]+np.array([.0006,0,-.0010])*rs.rand()
        V+=[p-S[i]*w[i],p+S[i]*w[i],q-S[i]*w[i]*.85,q+S[i]*w[i]*.85,r];F+=[[o,o+1,o+3,o+2],[o+2,o+3,o+4]];x0=g*.0030;U+=[np.array([[x0,0],[x0+.0024,0],[x0+.0024,.006],[x0,.006]]),np.array([[x0,.006],[x0+.0024,.006],[x0+.0012,.011]])];A['along']+=[0,0,.55,.55,1.];A['ci']+=[g]*5;nn=rig.nz(N[i]+rs.randn(3)*.22);A['N']+=[nn]*5;A['W']+=[W_[i]]*5
    k=mt.M(np.array(V),F,{'along':np.array(A['along'],float)[:,None],'ci':np.array(A['ci'],float)[:,None],'N':np.array(A['N']),'W':np.array(A['W'])});return[P('kinnh',k,U,2,k.A['W'],(3*n,0,0),1.2,N=k.A['N'],nobake=True,double=True)]
def mal_kinnhaar(c,nm):
    k=nm['kinnh'];i=c.sel(k);t=c.attr(k,'along',i)[:,0];g=c.attr(k,'ci',i)[:,0];o=np.ones((len(i),1));h=(np.round(g)*.37)%1;col=mix(mix(srgb('#4a392c')*o,srgb('#7d6856')*o,h),mix(srgb('#a18b77')*o,srgb('#d2c3b2')*o,h),ss(.10,.80,t));c.col[i]=col;c.alpha[i]=1;c.aox[i]=.80+.20*t;c.h[i]=0;c.rough[i]=.6
# ---------- Geo: dunkler Pony in Zacken unter der Kappe, kurze Seiten vor den Ohren ----------
def geo(b,hd):
    K=Kopf(b,hd);A=[]
    def punkt(x,y):
        u=einheit(np.stack([x,y-O[1],np.sqrt(np.maximum(.2,1.1-x**2))],-1))
        for _ in range(16): P_=O+u*radius(u)[...,None];z=np.maximum(P_[...,2],.3);u=einheit(np.stack([x,y,z],-1)-O)
        return u
    def bahn(p,m,dl=0.,tief=0.,schr=0.):
        """p links → rechts im Bild; Wurzeln unter dem Mützenrand, Spitzen vor der Stirn"""
        x0=-.60+1.22*p;y0=8.40-.24*(np.abs(x0)/.6)**2.2;x1=x0*.97+.07+.05*welle(p,61,2.6)+schr;y1=np.interp(x1,[-.56,-.43,-.30,-.14,.0,.12,.26,.42,.55,.66],[7.86,7.86,7.76,7.66,7.59,7.56,7.60,7.60,7.48,7.28])+dl
        a,b_=punkt(x0,y0),punkt(x1,y1);w_=np.arccos(np.clip((a*b_).sum(1),-1,1));t=np.linspace(0,1,14);U=(np.sin((1-t)[None]*w_[:,None])[...,None]*a[:,None]+np.sin(t[None]*w_[:,None])[...,None]*b_[:,None])/np.maximum(np.sin(w_),1e-3)[:,None,None];h=(.050+.012*welle(p,62,3.4))[:,None]*np.sin(np.pi*np.clip(t[None]*1.05,0,1)**.75)*(1-tief)+.018+.020*t[None]*(1-tief);X=O+U*(radius(U)+h-.03*ss(.12,0,t)[None])[...,None];X[...,0]+=(.022*np.sin(t[None]*3.6+p[:,None]*23)*t[None]);return bahnen(X,m)
    Z=[lockenblatt('haarG',K,lambda p,m:bahn(p,m),14,13,amp=3.6,cols=(1,2,3,2),seed=4,spreiz=.7,kurz=.18,spitz=(.40,.92),tri=(2600,900,260)),lockenblatt('haarGi',K,lambda p,m:bahn(p,m,dl=.05,tief=.75,schr=-.03),10,11,amp=1.8,cols=(0,1),seed=9,nq=5,kurz=.18,spitz=(.35,.80),tri=(800,300,1))]
    def lose(n,seed,w,cols,wirr):
        rs=np.random.RandomState(seed);p=np.sort(.04+.92*rs.rand(n));X=bahn(p,12,dl=-.03+rs.randn(n)*.035,schr=rs.randn(n)*.05*wirr);t=np.linspace(0,1,12)[None];X=X+einheit(X-O)*((.4+rs.rand(n)*1.2)[:,None]*np.sin(np.pi*np.clip(t,0,.85))*.02)[...,None];return strang(K,X,w*(1+rs.randn(n)*.2),np.asarray(cols)[rs.randint(len(cols),size=n)],seed,curv=.2,glatt=.8,rollen=.12,wprof=((0,.12,.4,.75,1),(.5,1,.95,.70,.40))),rs.rand(n)
    A+=[lose(18,11,.0060,(2,3),1.),lose(14,12,.0044,(4,5),1.1)]
    def seiten(C):
        x,y,z=fc(C);a=np.abs(x);ohr=ss(.70,.76,a)*ss(.72,.58,z)*ss(-.10,.05,z)*ss(6.75,6.85,y)*ss(7.50,7.38,y);return ansatz_gio(C)*ss(8.10,7.98,y+.06*ss(.3,.75,z))*(1-ohr)
    return Z+stoppel(b,hd,seiten,.0034,4,ab=.30,tri=(2600,800,240))+[teil('hairc',vereint(*[a[0] for a in A]),(1.,.45,.14),rang=np.concatenate([a[1] for a in A]))]
def mal_gio(c,nm): mal_andi(c,nm,'#3a2a1f','#6a5140',.55)
# ---------- Jess: hellblonder Bob, Scheitel auf ihrer rechten Seite, über die Stirn zur linken Seite gelegt ----------
SCH=-.33    # Scheitel (kanonisch x) am Ansatz
def jess(b,hd):
    K=Kopf(b,hd);W=lambda V:_schwing(b,V);sx=lambda z:SCH*np.clip((z+.35)/1.2,0,1)
    def grosskreis(D,D1,m=16):
        w_=np.arccos(np.clip((D*D1).sum(1),-1,1));t=np.linspace(0,1,m);return (np.sin((1-t)[None]*w_[:,None])[...,None]*D[:,None]+np.sin(t[None]*w_[:,None])[...,None]*D1[:,None])/np.maximum(np.sin(w_),1e-3)[:,None,None],t
    def bahn(p,seite,m,dick,lang=0.,tief=0.,z1=0.,z2=0.):
        """p 0 vorn … 1 hinten am Scheitel; über den Kopf gekämmt, dann freier Fall bis zur Spitze"""
        n=len(p);z1=z1+0*p;z2=z2+0*p;psi=np.radians(35+97*p);u=np.stack([0*p,np.sin(psi),np.cos(psi)],1);r=radius(u)
        for _ in range(4): z=O[2]+u[:,2]*r;u=einheit(np.stack([(sx(z)+seite*(.004+.010*tief))/np.maximum(r,.5),np.sin(psi),np.cos(psi)],1));r=radius(u)
        f1,f2,f3=welle(p,51+seite,2.2),welle(p,53+seite,3.),welle(p,55+seite,4.4);th1=np.interp(p,[0,.16,.45,.75,1],[59,75,104,141,181]) if seite>0 else -np.interp(p,[0,.16,.45,.75,1],[57,74,103,141,181]);th1=th1+f2*2.5+z1*3;U,t=grosskreis(u,richt(th1,-3+f1*1.5));vorn=ss(.32,.0,p);U[...,1]-=((.125+.02*f3)*vorn*(seite>0))[:,None]*np.sin(np.pi*t)[None];U=einheit(U);re=ss(20,60,np.abs(th1))
        d=dick*(1+.10*f2)*(1.+.28*(seite>0)*vorn);auf=np.sin(np.minimum(t[None]*3.0,1)*np.pi/2);kuppe=.10*ss(8.1,8.8,(O+U*radius(U)[...,None])[...,1]);o=-.010+(.010+d[:,None]+kuppe)*auf*(1.-.20*ss(.55,1.,t))[None];X=O+U*(radius(U)+o+ohrb(U,.28 if seite>0 else .20))[...,None]
        e=X[:,-1];r1=np.hypot(e[:,0],e[:,2]-.10);a=np.arctan2(e[:,0],e[:,2]-.10)
        if seite<0: a=np.where(a>1.6,a-2*np.pi,a)
        else: a=np.where(a<-1.6,a+2*np.pi,a)
        ad=np.abs(np.degrees(a));yl=(np.interp(ad,[55,70,90,130,180],[6.64,6.50,6.44,6.40,6.38]) if seite>0 else np.interp(ad,[60,72,88,105,140,180],[6.80,6.70,6.58,6.50,6.42,6.38]))+lang+f1*.02+z2*.03;q=np.linspace(0,1,10)[1:];yy=e[:,1:2]+(yl-e[:,1])[:,None]*q[None]
        ein=np.where(ad<150,(.17 if seite>0 else .06),.12)*(1+.25*f3);bauch=.045 if seite>0 else .022;rr=r1[:,None]+bauch*np.sin(np.pi*q)[None]-ein[:,None]*q[None]**2.2;aa=a[:,None]+(f2*.04+z1*.03)[:,None]*q[None];Y=np.stack([rr*np.sin(aa),yy,.10+rr*np.cos(aa)],-1);v=Y-O;R=np.linalg.norm(v,axis=-1);uu=v/R[...,None];mi=radius(uu)+.020+ohrb(uu,.28 if seite>0 else .20)*(1-.35*tief);R_=np.maximum(R,mi);Y=O+uu*R_[...,None]
        return bahnen(np.concatenate([X,Y],1),m)
    g=lambda n:np.linspace(0,1,n);Z=[]
    for s_,nm,nl in((1,'haarL',24),(-1,'haarR',20)):
        Z.append(lockenblatt(nm,K,lambda p,m,s_=s_:bahn(p,s_,m,.172 if s_>0 else .150),26,nl,amp=2.4,cols=(0,1,2,3),W=W,seed=5+s_,spreiz=.5,kurz=.05,spitz=(.80,.42),tri=(5600,1800,500)));Z.append(lockenblatt(nm+'i',K,lambda p,m,s_=s_:bahn(p,s_,m,.085,lang=.05,tief=1.),14,14,amp=1.4,cols=(0,1),W=W,seed=15+s_,nq=5,kurz=.05,tri=(1500,480,1)))
    def lose(n,seed,s_,dick,w,cols,p0,p1,wirr):
        rs=np.random.RandomState(seed);p=np.sort(p0+(p1-p0)*rs.rand(n));X=bahn(p,s_,14,dick,lang=.03*rs.randn(n),z1=rs.randn(n)*wirr,z2=rs.randn(n)*wirr);t=np.linspace(0,1,14)[None];X=X+einheit(X-O)*((rs.rand(n)*wirr*1.4)[:,None]*t*.01)[...,None];return strang(K,X,w*(1+rs.randn(n)*.2),np.asarray(cols)[rs.randint(len(cols),size=n)],seed,curv=.2,W=W,glatt=.8,rollen=.12,wprof=((0,.10,.28,.75,1),(.30,.75,1,1,.8))),rs.rand(n)
    B=[lose(18,23,1,.200,.0036,(4,5),0,1,.9),lose(12,24,-1,.176,.0034,(4,5),0,1,.9),lose(9,25,1,.215,.0024,(5,6),0,1,1.6),lose(7,26,-1,.190,.0024,(5,6),0,1,1.6)]
    return Z+[teil('hair',vereint(*[a[0] for a in B]),(1.,.35,.0),rang=np.concatenate([a[1] for a in B]))]
def _schwing(b,V):
    """Haarspitzen schwingen über den Haar-Knochen"""
    z=V[:,2];dm=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616;z0=b.J['eyF'][2]-.10*dm;k=ss(z0,z0-1.0*dm,z)*.70;W=np.zeros((len(V),rig.NB));W[:,2]=1-k;W[:,rig.FB['hair']]=k;return W
# ---------- Andi: Millimeterschnitt mit Geheimratsecken, an den Seiten grau ----------
def andi(b,hd): return stoppel(b,hd,lambda C:ansatz_andi(C,.24,.20,.0,.97,.62),.0038,4,rand=.34)
def ohne_krumen(m,anteil=.03):
    """einzelne Schnipsel weg, die beim Zuschneiden abseits der eigentlichen Haarfläche übrig bleiben"""
    import scipy.sparse as sp,scipy.sparse.csgraph as cg
    a=np.concatenate([np.asarray(f) for f in m.F]);b=np.concatenate([np.roll(np.asarray(f),1) for f in m.F]);l=cg.connected_components(sp.coo_matrix((np.ones(len(a)),(a,b)),shape=(len(m.V),len(m.V))),directed=False)[1];q=np.array([l[f[0]] for f in m.F]);c=np.bincount(q);ok=c[q]>=anteil*len(q)
    if not ok.all(): print('  Haarschnipsel entfernt:',int((~ok).sum()),'Felder');m.F=[f for f,o in zip(m.F,ok) if o];m.compact()
    return m
def ohrmaske(u):
    import paint;return paint.mask('ears',u)
def stoppel(b,hd,f,th,n,ab=.35,tri=(5200,1500,420),name='buzz',mitte=None,neig=None,rand=.05):
    """Kurzhaar: n Schalen mit eigener, gleichmäßiger Abwicklung um den Wirbel; Haarhöhe steckt im Alpha"""
    import mt,build
    m=mt.M(hd.V,hd.F,hd.A);g=f(hd.A['C']);g=(np.minimum(g,1-1.7*ohrmaske(hd.A['u0'])) if 'u0' in hd.A else g)-ab;m.A['g']=g[:,None];m.A['go']=(1-1.7*ohrmaske(hd.A['u0']) if 'u0' in hd.A else np.ones(len(g)))[:,None];m=ohne_krumen(mt.cut(m,g+rand,keep=1));N=einheit(m.A['N']);C=m.A['C'];u=einheit(C-(O+[0,.05,-.25]));w=einheit(np.array([0,.86,-.50]) if mitte is None else np.array(mitte,float));e1=np.array([1.,0,0]);e2=np.cross(w,e1);r_=np.arccos(np.clip(u@w,-1,1));a=np.arctan2(u@e2,u@e1);R=np.linalg.norm(C-(O+[0,.05,-.25]),axis=1).mean()*.1;U=np.stack([r_*np.cos(a),r_*np.sin(a)],1)*R;L=einheit(np.stack([N[:,0]*.7+.25*(m.V[:,0]>0),N[:,1]*.7,N[:,2]*.7+.35],1)) if neig is None else einheit(np.stack([N[:,0]*.7+neig[0],N[:,1]*.7,N[:,2]*.7+neig[1]],1));out=[]
    for i in range(n):
        t=i/(n-1);q=mt.M(m.V+L*(th*t+.0004),m.F,m.A);q.A['N']=N.copy();p=P(name+('' if i==0 else str(i)),q,[U[fc_] for fc_ in q.F],2,q.A['W'],tri if i==0 else (tri[0],tri[1] if i==n-1 else 1,1),1.15,N=N,stack=None if i==0 else name,nobake=True);p.emis=[.10,.34,.55,.74,.86][i]*4;out.append(p)
    return out
def mal_andi(c,nm,dkl='#4a4038',grau='#bab4ad',mk=1.,fein=None):
    k=nm['buzz'];i=c.sel(k);C=c.attr(k,'C',i);g=c.attr(k,'g',i)[:,0];g=np.minimum(fein(C),c.attr(k,'go',i)[:,0])-.35 if fein is not None else g;q=einheit(C-O);d=cells(C,74,31);n=fbm(C,6,3,3);hh=np.clip(1.10-d*1.05,0,1)*(.80+.40*n);e=ss(-.04,.62,g+(noise(C,46,8)-.5)*.30);ax=np.abs(C[:,0]);gr=np.maximum(ss(.46,.66,ax)*ss(8.18,7.85,C[:,1]),.45*ss(7.7,7.3,C[:,1])*ss(.3,-.2,C[:,2]))
    col=mix(np.tile(srgb(dkl),(len(i),1)),np.tile(srgb(grau),(len(i),1)),np.clip(gr*mk*(.66+.60*noise(C,64,9)),0,.95));a_=hh*(.02+.98*e)
    if fein is not None: r_=ss(-.24,.44,g+(noise(C,46,8)-.5)*.16);d2=.35*d+.65*cells(C,40,77);a_=hh*np.clip((-.10+1.25*r_-d2)/.20+.5,0,1)*(.30+.70*r_);s_=ss(.50,.66,ax)*ss(8.05,7.75,C[:,1]);col=mix(mix(np.tile(srgb('#94745a'),(len(i),1)),np.tile(srgb('#b48b70'),(len(i),1)),s_),col,ss(.16+.10*s_,.92+.16*s_,r_+(n-.5)*.16))
    c.alpha[i]=np.clip(a_,0,1);c.col[i]=np.clip(col*(.70+.55*hh+.30*(n-.5))[:,None],0,1);c.aox[i]=.75+.25*hh;c.h[i]=0
