# Baut ein Tier fertig: Netz, Maul, Ohren, Augen, Zähne, Zunge, Skelett-Gewichte, Farbzonen, Verdeckung -> npz
import numpy as np,sys,time
from kern import *
from hund import hund
from pferd import pferd
from scipy.spatial import cKDTree
BN=['root','lende','brust','hals','hals2','kopf','kiefer','zunge','ohrR','ohrL','rute1','rute2','rute3','scR','huR','raR','mcR','pfR','scL','huL','raL','mcL','pfL','feR','tiR','mtR','phR','feL','tiL','mtL','phL','zueg']
BI={n:i for i,n in enumerate(BN)}
def kette(P,J,bw):
    """Gewichte entlang einer Gelenkkette: Ebenen in den Gelenken mit weichem Übergang"""
    J=[V(j,float) for j in J];n=len(J)-1;t=np.ones((len(P),n+1));T=[nrm(J[i+1]-J[i]) for i in range(n)]
    for i in range(1,n):q=nrm(T[i-1]+T[i]);t[:,i]=ss(-bw[i-1],bw[i-1],(P-J[i])@q)
    W=np.zeros((len(P),n));c=np.ones(len(P))
    for i in range(n):
        nx=t[:,i+1] if i+1<n else np.zeros(len(P));W[:,i]=c*(1-nx);c=c*nx
    return W
def hund_zeug(A,K,ding):
    # Halstuch: Ring mit Falten, Dreieck vor der Brust, Knoten im Nacken
    S=A['S'];c=V([13.4,30.4,0]) if S else V([13.0,29.6,0]);n=nrm(V([.70,.72,0]));q=lambda a:1.9+.5*np.sin(a*5)+.35*np.sin(a*9+1)
    P,T=ring(K,c,n,q,.28,30,12,.45);ding(P,T,11,1)
    nx=7;nv=9;C=[];L=[];u=nrm(V([.72,-.70,0]))
    for i in range(nx):
        t=i/(nx-1)
        for j in range(nv):
            s=(j/(nv-1)*2-1)*(1-t)**.8*1.05;d=nrm(u*np.cos(s)+V([0,0,1.])*np.sin(s));C.append(c-n*(.4+t*7.4*(1-abs(s)*.1)));L.append(d)
    P=strahl(K,V(C),V(L),.55,14);P+=np.outer(.22*np.sin(np.arange(nx*nv)*1.7),u);T=[(i*nv+j,i*nv+j+1,(i+1)*nv+j) for i in range(nx-1) for j in range(nv-1)]+[(i*nv+j+1,(i+1)*nv+j+1,(i+1)*nv+j) for i in range(nx-1) for j in range(nv-1)];T=richten(P,V(T),c-n*4);ding(P,T,11,1)
    # Geschirr des Polizeihunds: Brustriemen, Bauchgurt, Rückenpolster mit Leuchtstreifen und Griff
    P,T=ring(K,V([11.0,25.8,0]),nrm(V([.86,.51,0])),2.3,.22,30,14,.5);ding(P,T,7,2)
    P,T=ring(K,V([.6,22.8,0]),V([1.,.05,0]),2.3,.22,30,14,.5);ding(P,T,7,2)
    xs=np.linspace(-1.6,9.4,9);W=np.stack([np.linspace(-1,1,13)*(1.08+.10*np.sin((x+1.6)/11*np.pi)) for x in xs]);P,T,n0=decke(K,xs,lambda x:(x,24.2,0),W,.30,.75,14);j=np.arange(len(P))%13;m=np.full(len(P),7);m[:n0]=np.where((j[:n0]==2)|(j[:n0]==10),8,7);ding(P,T,m,2)
    P,T,_=weg(K,[(13.0,20.0,0),(8,14.6,0),(1.0,16.2,0)],2.0,.28,.45);ding(P,T,7,2)
    a=np.linspace(0,np.pi,9);C=np.stack([3.9+3.3*np.cos(a),30.9+1.9*np.sin(a),0*a],1);P,T,_=straehnen([(C,.42,.8,(0,0,1.))],6);P=[];T=[]
    for i in range(9):
        for j in range(6):q=2*np.pi*j/6;tg=nrm(np.gradient(C,axis=0))[i];f=np.cross(tg,V([0,0,1.]));P.append(C[i]+V([0,0,1.])*np.cos(q)*.75+f*np.sin(q)*.34)
    for i in range(8):
        for j in range(6):k=(j+1)%6;T+=[(i*6+j,i*6+k,i*6+6+j),(i*6+k,i*6+6+k,i*6+6+j)]
    P=V(P);T=V(T);T=richten(P,T,np.repeat(C[:-1],12,0));ding(P,T,9,2,'brust')
def pferd_zeug(A,K,ding):
    kp=A['kp'];o,ax,up=A['kopf']['o'],A['kopf']['ax'],A['kopf']['up'];ach=lambda x:(x,60.5,0)
    # Schabracke mit Leuchtstreifen, Sattel, Gurt, Vorderzeug
    xs=np.linspace(-15,8.5,13);W=np.stack([np.linspace(-1,1,21)*(1.60+.06*np.sin((x+15)/23.5*np.pi)) for x in xs]);P,T,n0=decke(K,xs,ach,W,.30,.75,30);j=np.arange(len(P))%21;i=np.arange(len(P))//21;m=np.full(len(P),7);m[:n0]=np.where((j[:n0]==1)|(j[:n0]==19)|(i[:n0]==0),8,7);ding(P,T,m,1)
    # Sattel: Sitz als eigener Körper über dem Rücken, Blätter an den Seiten
    S=Koerper();S.add(Loft([(-12.4,80.6,0,1.5,3.0,5.6),(-9.6,79.0,0,1.6,3.4,7.6),(-4.0,76.9,0,1.5,2.6,6.6),(1.4,77.4,0,1.5,2.6,4.7),(5.6,79.6,0,1.5,3.6,3.9),(7.6,80.4,0,1.0,3.2,3.2)],'y',k=1.0));S.add(ell((-10.4,76.4,5.0),(4.6,2.5,3.4)),2.0);S.add(ell((3.4,75.4,5.2),(4.6,2.6,2.8)),2.0)
    P,Q=netz(S,(-17,68,-12),(12,85,12),.8);P,T=dezi(P,Q,720);P=anlegen(S,P,2,mx=.3);ding(P,T,9,1,'brust')
    for sd in(1,-1):
        xs=np.linspace(-6.5,8.0,8);W=np.stack([sd*np.linspace(.50,1.52-.20*abs((x-.8)/7.2)**3,9) for x in xs]);P,T,n0=decke(K,xs,ach,W,1.15,.55,30);ding(P,T,9,1)
        # Steigbügelriemen und Bügel
        P,T,C=weg(K,[(1.6,73.6,7.5*sd),(1.8,64,13.2*sd),(2.0,56.6,15.0*sd)],1.0,2.0,.30);ding(P,T,9,1,'brust')
        c=V([2.2,48.8,16.4*sd]);a=np.linspace(-.25*np.pi,1.25*np.pi,13);C=np.stack([c[0]+2.75*np.cos(a),c[1]+.4+3.5*np.sin(a),c[2]+0*a],1);C=np.concatenate([C,C[:1]]);P=[];T=[]
        for i in range(len(C)):
            tg=nrm(C[min(len(C)-1,i+1)]-C[max(0,i-1)]);f=np.cross(tg,V([0,0,1.]))
            for j in range(5):q=2*np.pi*j/5;P.append(C[i]+V([0,0,1.])*np.cos(q)*(1.05 if i in(0,len(C)-2,len(C)-1) else .42)+f*np.sin(q)*.30)
        for i in range(len(C)-1):
            for j in range(5):k=(j+1)%5;T+=[(i*5+j,i*5+k,i*5+5+j),(i*5+k,i*5+5+k,i*5+5+j)]
        P=V(P);T=richten(P,V(T),np.repeat(C[:-1],10,0));ding(P,T,10,1,'brust')
        P,T,_=weg(K,[(2.0,56.6,15.0*sd),(2.2,53.1,16.4*sd)],1.0,1.6,.30,n=3);ding(P,T,9,1,'brust')
    P,T=ring(K,V([7.4,59,0]),V([1.,0,0]),4.2,.30,34,30,.5,von=1.35,bis=2*np.pi-1.35);ding(P,T,9,1)
    P,T=ring(K,V([20.5,64.5,0]),nrm(V([.78,.62,0])),2.2,.28,40,34,.45);m=np.full(len(P),9);n_=len(P)//5;m[2*n_:3*n_]=8;ding(P,T,m,1)
    # Zaumzeug
    e3=V([*ax,0]);u3=V([*up,0]);P,T=ring(K,V(kp(18.0,-1.4)),e3,1.35,.16,26,12,.32);ding(P,T,9,1,'kopf')
    P,T=ring(K,V(kp(3.4,-.6)),nrm(e3*.90+u3*.44),1.2,.16,26,14,.32,ref=(*up,0),von=-1.75,bis=1.75);ding(P,T,9,1,'kopf')
    P,T=ring(A['K'].teil('kopf'),V(kp(1.6,-1.4)),nrm(e3*.95-u3*.32),1.2,.30,28,14,.32);ding(P,T,9,1,'kopf')
    for sd in(1,-1):
        P,T,_=weg(K,[kp(3.2,.4,4.6*sd),kp(10.5,-1.6,4.7*sd),kp(17.6,-1.7,3.1*sd),kp(24.2,-2.4,2.8*sd)],1.05,.16,.32);ding(P,T,9,1,'kopf')
        c=V(kp(24.9,-2.7,3.25*sd));P=[];T=[]
        for i in range(12):
            a=2*np.pi*i/12;d=e3*np.cos(a)+u3*np.sin(a)
            for j in range(5):q=2*np.pi*j/5;P.append(c+d*(1.35+.27*np.cos(q))+V([0,0,1.])*np.sin(q)*.27)
        for i in range(12):
            for j in range(5):k=(j+1)%5;ii=(i+1)%12;T+=[(i*5+j,i*5+k,ii*5+j),(i*5+k,ii*5+k,ii*5+j)]
        P=V(P);cc=np.repeat(V([c+(e3*np.cos(2*np.pi*(i+.5)/12)+u3*np.sin(2*np.pi*(i+.5)/12))*1.35 for i in range(12)]),10,0);ding(P,richten(P,V(T),cc),10,1,'kopf')
        # Zügel: vom Ring am Hals entlang bis über den Widerrist (Hand des Reiters)
        C=PchipInterpolator([0,.28,.62,1],V([tuple(c),(48.5,79.5,6.6*sd),(33.0,81.5,6.8*sd),(15.5,87.0,2.2*sd)]),axis=0)(np.linspace(0,1,13))
        for _ in range(6):
            f=K.fchunk(C)-.9;g=K.grad(C,.2);C[1:]-=(np.minimum(0,f)/np.maximum((g*g).sum(1),1e-3))[1:,None]*g[1:]
        P=[];T=[]
        for i in range(13):
            tg=nrm(C[min(12,i+1)]-C[max(0,i-1)]);s=nrm(np.cross(tg,V([0,0,1.])))
            for a,b_ in((-.5,-.12),(.5,-.12),(.5,.12),(-.5,.12)):P.append(C[i]+s*a+V([0,0,1.])*b_)
        for i in range(12):
            for j in range(4):k=(j+1)%4;T+=[(i*4+j,i*4+k,i*4+4+j),(i*4+k,i*4+4+k,i*4+4+j)]
        P=V(P);n0=len(P);ding(P,richten(P,V(T),np.repeat((C[:-1]+C[1:])/2,8,0)),9,1)
        # Gewichte der Zügel: Kopf -> Hals -> Brust
        import builtins
        q=ding.__closure__;TE=[c_.cell_contents for c_ in q if isinstance(c_.cell_contents,list) and len(c_.cell_contents) and isinstance(c_.cell_contents[-1],dict)][0];t=np.repeat(np.linspace(0,1,13),4);W=np.zeros((52,len(BN)));W[:,BI['kopf']]=1-ss(0,.45,t);zu=ss(.42,1,t);W[:,BI['hals2']]=ss(0,.45,t)*(1-ss(.35,.70,t))*(1-zu);W[:,BI['hals']]=ss(.35,.70,t)*(1-zu);W[:,BI['zueg']]=zu;TE[-1]['W']=W/W.sum(1,keepdims=True)
    # Beinschützer mit Leuchtstreifen
    for sd in(1,-1):
        for x,z,y0,y1,b in((19.9,8.0*sd,12.4,22.4,'mc'),(-36.0,8.2*sd,13.4,27.4,'mt')):
            y=np.linspace(y1,y0,7);P=[];
            for yy in y:P.append(strahl(K,np.tile([x,yy,z],(12,1)),V([(np.cos(a),0,np.sin(a)) for a in np.arange(12)/12*2*np.pi]),.55,6,30))
            P=[strahl(K,np.tile([x,y1,z],(12,1)),V([(np.cos(a),0,np.sin(a)) for a in np.arange(12)/12*2*np.pi]),.08,6,30)]+P+[strahl(K,np.tile([x,y0,z],(12,1)),V([(np.cos(a),0,np.sin(a)) for a in np.arange(12)/12*2*np.pi]),.08,6,30)]
            P=np.concatenate(P);T=[]
            for i in range(8):
                for j in range(12):k=(j+1)%12;T+=[(i*12+j,i*12+k,i*12+12+j),(i*12+k,i*12+12+k,i*12+12+j)]
            m=np.full(len(P),7);m[4*12:5*12]=8;T=V(T);c=P[T].mean(1);c[:,0]=x;c[:,2]=z;ding(P,richten(P,T,c),m,1,b+('R' if sd>0 else 'L'))
    # Klarsicht-Visier vor den Augen
    ss_=np.linspace(4.6,13.4,6);P=[]
    for s in ss_:
        c=V(kp(s,-1.2));A_=np.linspace(-1.62,1.62,13);D=np.outer(np.cos(A_),u3)+np.outer(np.sin(A_),V([0,0,1.]));P.append(strahl(K,np.tile(c,(13,1)),D,1.5+.9*np.sin((s-4.6)/8.8*np.pi),16))
    P=np.concatenate(P);T=[(i*13+j,i*13+j+1,i*13+13+j) for i in range(5) for j in range(12)]+[(i*13+j+1,i*13+14+j,i*13+13+j) for i in range(5) for j in range(12)];ding(P,richten(P,V(T),V(kp(9,-1.2))),12,3,'kopf')
def bauen(art,ziel=6800,vor=False):
    if art=='pferd':return bauen_pferd()
    t0=time.time();A=hund(art);K=A['K'];G=A['G'];S=A['S'];kp=A['kp'];LL=A['LL'];o,ax,up=A['kopf']['o'],A['kopf']['ax'],A['kopf']['up']
    hs=lambda P:((P[:,:2]-o)@ax,(P[:,:2]-o)@up)
    # Maul: Schnittfläche vom Winkel bis zur Schnauzenspitze, leicht geschwungen
    sc=LL-6.15;linie=lambda s:-1.62+.34*ss(sc,LL-1.2,s)-.16*np.exp(-((s-LL+3.6)/1.5)**2)+.30*ss(LL-1.6,LL+.3,s)+.34*np.exp(-((s-sc)/.95)**2)
    def keil(P):
        s,h=hs(P);return smax(h-linie(s),sc-s+.35*np.abs(P[:,2])*.4,.5)
    class Oben:
        def fchunk(q,P,n=200000):return smax(K.fchunk(P),-keil(P),.10)
    class Unten:
        def fchunk(q,P,n=200000):
            s,h=hs(P);return smax(K.fchunk(P)+.17+.12*ss(LL-2.2,LL,s),np.maximum(h-linie(s)-.14,sc-2.0-s),.14)
    OB=Oben();OB.grad=Koerper.grad.__get__(OB);UN=Unten();UN.grad=Koerper.grad.__get__(UN)
    lo,hi=(-28,-.6,-8.6),(35,47,8.6)
    Vt,Q=netz(OB,lo,hi,.42);Vt=anlegen(OB,Vt,2)
    s,h=hs(Vt);kopf=ss(-3,2,s)*ss(-7,-3,h);pf=1-ss(4,7,Vt[:,1]);ea=V(A['auge']);de=np.linalg.norm(np.stack([Vt[:,0]-ea[0],Vt[:,1]-ea[1],np.abs(Vt[:,2])-ea[2]],1),axis=1);gew=np.clip(1-.78*kopf-.45*pf-.30*(Vt[:,0]<-18)-.25*np.exp(-(de/1.7)**4),0,1);Vt,T=dezi(Vt,Q,ziel,gew);Vt=anlegen(OB,Vt,3,mx=.25);print('Körper',len(Vt),len(T),round(time.time()-t0,1))
    KV,KQ=netz(UN,(*V(kp(sc-2.4,-5.5))[:2]-V([1,1]),-3.4),(*V(kp(LL+1.4,0))[:2]+V([1,1]),3.4),.26);KV=anlegen(UN,KV,2);KV,KT=dezi(KV,KQ,420);KV=anlegen(UN,KV,2,mx=.2)
    # --- Teile sammeln: V,T,N,Material,Gewichte,Farbe(fest) · Material 0 Fell 1 Nase 2 Maul 3 Auge 4 Horn/Zahn
    TE=[]
    def eins(P,b):
        W=np.zeros((len(P),len(BN)));W[:,BI[b]]=1;return W
    N=nrm(OB.grad(Vt,.22));W=np.zeros((len(Vt),len(BN)));P=Vt;R=P[:,2]>0;Pa=P.copy();Pa[:,2]=np.abs(P[:,2])
    mitte=kette(P,[(-22,24.6,0),G['lende'],G['brust'],G['hals'],G['hals2'],G['kopf'],(*A['nase'][:2],0)],[4.6,4.6,3.6,3.0,2.2]);W[:,[0,1,2,3,4,5]]=mitte
    dm=K.teil('rumpf','hals','kopf').fchunk(P)
    for g,kt,bw,tau in(('vorn',['sc','hu','ra','mc','pf'],[2.2,1.9,1.25,.8],2.2),('hinten',['fe','ti','mt','ph'],[2.4,1.2,.8],2.6)):
        dl=K.teil(g).fchunk(P);J=[G[k] for k in kt];e=V(J[-1])+V([3.2,-1.6,0]);J=J+[tuple(e)]
        if g=='hinten':J[0]=(-13.2,26.6,3.2)
        Wk=kette(Pa,J,bw);w=ss(-tau*.55,tau,dm-dl)
        if g=='vorn':w*=ss(29.8,24.5,Pa[:,1])*.45+.55
        w=np.where(Pa[:,1]<12.5,1,w);w*=(P[:,0]>-1) if g=='vorn' else(P[:,0]<-2.5)
        for sd,m in(('R',R),('L',~R)):
            for i,k in enumerate(kt):W[m,BI[k+sd]]=Wk[m,i]*w[m]
        for i in range(6):W[:,i]*=1-w
    dr=K.teil('rute').fchunk(P);dq=K.teil('rumpf','hinten').fchunk(P);Wr=kette(P,[G['rute1'],G['rute2'],G['rute3'],(-22,5,0) if S else(-21.5,42,0)],[2.4,2.4]);w=ss(-.5,1.6,dq-dr)*(P[:,0]<-13.5);W*=1-w[:,None]
    for i in range(3):W[:,BI['rute%d'%(i+1)]]+=Wr[:,i]*w
    W=glatt(W,T,len(P),3,.45);W/=W.sum(1,keepdims=True)
    s,h=hs(P);nz=np.linalg.norm((P-V(A['nase']))/V([1.35,1.0,1.25]),axis=1);mat=np.where((nz<1)&(s>LL-.55)&(h>-.35),1,0);innen=(np.abs(h-linie(s))<.16)&(N[:,:2]@up<-.72)&(s>sc+.2)&(s<LL+.2);mat=np.where(innen,2,mat)
    TE.append(dict(V=P,T=T,N=N,m=mat,W=W))
    s,h=hs(KV);Nk=nrm(UN.grad(KV,.15));mk=np.where((np.abs(h-linie(s)-.14)<.14)&(Nk[:,:2]@up>.6),2,0);TE.append(dict(V=KV,T=KT,N=Nk,m=mk,W=eins(KV,'kiefer')))
    # --- Augen
    for sd in(1,-1):
        e=V(A['auge']);e[2]*=sd;bl=nrm(V([.74,.04,.67*sd]));E,ET,ER=kugel(e,A['ar'],bl,7,12);TE.append(dict(V=E,T=ET,N=nrm(E-e),m=np.full(len(E),3),W=eins(E,'kopf'),ring=ER))
    # --- Ohren
    for sd in(1,-1):
        if S:
            b=V(kp(1.5,2.75,2.25));q=lambda s,h,z:V([*(ax*s+up*h),z]);sp=[b+q(-.1,-.7,-.2),b+q(.05,.55,.15),b+q(.25,1.65,.45),b+q(.48,2.75,.66),b+q(.66,3.75,.72),b+q(.78,4.6,.68),b+q(.82,5.2,.60)];vo=[q(.80,.0,.60)]*7;br=[1.75,1.98,1.92,1.58,1.08,.56,.12];oe=[1.45,1.25,1.05,.88,.75,.62,.5]
        else:
            b=V(kp(1.25,2.55,2.45));q=lambda s,h,z:V([*(ax*s+up*h),z]);sp=[b+q(-.1,-.7,-.4),b+q(.05,.35,.05),b+q(.30,1.05,.42),b+q(.70,1.30,.86),b+q(1.16,.98,1.24),b+q(1.52,.20,1.46),b+q(1.74,-.80,1.50),b+q(1.86,-1.85,1.40),b+q(1.90,-2.75,1.20)];vo=[q(.7,.1,.6),q(.6,-.1,.65),q(.3,-.7,.4),q(-.1,-1,-.1),q(-.45,-.7,-.55),q(-.62,-.2,-.75),q(-.66,0,-.75),q(-.64,.05,-.77),q(-.62,.1,-.78)];br=[1.45,1.80,2.0,2.10,2.08,1.92,1.60,1.12,.40];oe=[1.2,1.0,.85,.72,.62,.55,.5,.45,.4]
        sp=V(sp);sp[:,2]*=sd;vo=V(vo);vo[:,2]*=sd;E,ET,EI=schale(sp,vo,br,oe,.42,9);n0=len(E)//2;
        # äußere Seite = von der Öffnung weg
        Nn=flnorm(E,ET);nn_=len(sp);mv=np.repeat(nrm(vo),9,0);mv=np.concatenate([mv,mv]);f=np.sign(np.sum(Nn[:n0]*mv[:n0],1).mean());
        if f>0:ET=ET[:,::-1];Nn=-Nn
        TE.append(dict(V=E,T=ET,N=Nn,m=np.zeros(len(E),int),W=eins(E,'ohrR' if sd>0 else 'ohrL'),ohr=EI,oben=np.tile(np.repeat(np.linspace(0,1,nn_),9),2)))
    # --- Zähne (Eckzähne und Reihe) und Zunge
    def kegel(c,d,r,l,b):
        d=nrm(V(d,float));u=nrm(np.cross(d,V([.3,.2,1.])));v=np.cross(d,u);p=[V(c)+r*(u*np.cos(a)+v*np.sin(a)) for a in np.arange(5)/5*2*np.pi]+[V(c)+d*l];t=[(i,(i+1)%5,5) for i in range(5)];p=V(p);t=richten(p,V(t),V(c)+d*l*.3);TE.append(dict(V=p,T=t,N=flnorm(p,t),m=np.full(6,4),W=eins(p,b)))
    ub=V([*up,0]);wz=.86 if S else .95
    for sd in(1,-1):
        c=V(kp(LL-1.05,linie(LL-1.05)+.10,wz*sd));kegel(c,-ub+V([0,0,.12*sd]),.24,1.0,'kopf');c=V(kp(LL-.62,linie(LL-.62)-.15,.86*sd));kegel(c,ub+V([0,0,.1*sd]),.22,.92,'kiefer')
        for i in range(5):
            x=LL-1.95-i*.74;c=V(kp(x,linie(x)+.10,(wz+.02+i*.08)*sd));kegel(c,-ub,.25,.34+.05*i,'kopf');c=V(kp(x-.3,linie(x-.3)-.16,(wz-.06+i*.08)*sd));kegel(c,ub,.23,.30+.05*i,'kiefer')
        for i in range(2):c=V(kp(LL-.35,linie(LL-.3)+.06,(.20+i*.32)*sd));kegel(c,-ub,.16,.34,'kopf')
    zl=Loft([(*kp(sc+.4,linie(sc+.4)-.30),0,.34,.45,.95),(*kp(LL-3.4,linie(LL-3.4)-.10),0,.32,.42,1.20),(*kp(LL-1.7,linie(LL-1.7)-.08),0,.28,.34,1.12),(*kp(LL-.7,linie(LL-.7)-.06),0,.20,.22,.72)],'y',k=0,p=3.2);Z=Koerper();Z.add(zl);ZV,ZQ=netz(Z,zl.lo+3.0,zl.hi-3.0,.2);ZV,ZT=dezi(ZV,ZQ,260);zs,_=hs(ZV);zw=ss(LL-3.0,LL-1.6,zs);ZW=eins(ZV,'zunge')*(1-zw[:,None])+eins(ZV,'zueg')*zw[:,None];TE.append(dict(V=ZV,T=ZT,N=nrm(Z.grad(ZV)),m=np.full(len(ZV),5),W=ZW))
    G['zueg']=(*kp(LL-2.3,linie(LL-2.3)-.10)[:2],0);G['zunge']=(*kp(sc+1.0,linie(sc+1.0)-.3)[:2],0);oR=V(kp(1.5,2.75,2.25)) if S else V(kp(1.35,2.6,2.55));G['ohr']=tuple(oR)
    # --- Ausrüstung (eigene Gruppen): Gewichte vom nächsten Punkt des Körpers
    baum=cKDTree(TE[0]['V'])
    def ding(P,T,mat,gr,b=None,frei=None):
        d,ix=baum.query(P,k=6);w=1/(d+.15)**2;w/=w.sum(1,keepdims=True);Wq=eins(P,b) if b else np.einsum('ij,ijk->ik',w,TE[0]['W'][ix]);m=np.full(len(P),mat) if np.isscalar(mat) else mat;TE.append(dict(V=P,T=T,N=flnorm(P,T),m=m,W=Wq,gr=gr))
    hund_zeug(A,OB,ding) if art!='pferd' else pferd_zeug(A,OB,ding)
    # --- zusammenlegen
    n=0;VV=[];TT=[];NN=[];MM=[];WW=[];OO=[];RR=[];UU=[];GG=[]
    for q in TE:VV.append(q['V']);TT.append(q['T']+n);NN.append(q['N']);MM.append(q['m']);WW.append(q['W']);OO.append(q.get('ohr',np.full(len(q['V']),-1)));RR.append(q.get('ring',np.full(len(q['V']),-1)));UU.append(q.get('oben',np.zeros(len(q['V']))));GG.append(np.full(len(q['T']),q.get('gr',0)));n+=len(q['V'])
    VV,TT,NN,MM,WW,OO,RR,UU,GG=[np.concatenate(x) for x in(VV,TT,NN,MM,WW,OO,RR,UU,GG)]
    ao=verdeckung(OB,VV,NN,7.,40,7,.5);ao=np.where(MM>=3,.9,ao)
    # Bodennähe/Innenseiten weich
    # ---------- Farbzonen ----------
    P=VV;x,y,z=P.T;s,h=hs(P);nq=noise(np.stack([x*.32+3,y*.32+9,np.abs(z)*.32+5],1));nf=noise(np.stack([x*.9+13,y*.9+2,np.abs(z)*.9+8],1));k=ss(-2.5,1.0,s)*ss(-5.6,-3.2,h);az=np.abs(z)
    beinv=np.clip(WW[:,[BI[a+b] for a in('ra','mc','pf') for b in 'RL']].sum(1),0,1);beinh=np.clip(WW[:,[BI[a+b] for a in('ti','mt','ph') for b in 'RL']].sum(1),0,1);ru=WW[:,[10,11,12]].sum(1)
    # Sattel: Rücken und Flanken oben, Hals oben
    sat=ss(23.2,26.2,y+(nq-.5)*4.5+(nf-.5)*1.6-ss(4,-14,x)*1.2)*ss(20,14,x+(nq-.5)*3)*(1-ru);halsob=ss(-.8,1.6,(P-V([12.4,29.6,0]))@nrm(V([-.62,.78,0]))+(nq-.5)*3)*ss(8,13,x)*(1-k);sat=np.maximum(sat,halsob);sat=np.maximum(sat,k*(OO<0)*ss(.9,2.2,h)*ss(6.4,3.5,s+(nf-.5)*2)*(.62 if S else .9))
    ruob=ru*ss(.15,-.5,NN[:,0]*(-1)+.25-(nq-.5)*1.2) if S else ru*ss(.2,.8,nq+.3);sat=np.maximum(sat*(1-ru),ruob*ru)
    hell=np.clip(ss(19.5,15.8,y+(nq-.5)*2)*ss(-14,-9,x)*(1-beinv)*(1-beinh)+ss(.0,-.65,NN[:,1])*.7+ss(13.5,16.5,x)*ss(31,26,y)*(1-k)*ss(3.4,1.8,az+(nq-.5)*2),0,1)*(1-ru)
    pfw=ss(4.6,2.6,y+(nq-.5)*2.2);blesse=k*np.exp(-(az/.75)**2)*ss(2.5,5.5,s)*ss(-.5,1.0,h)
    maske=k*ss(LL-6.4,LL-4.0,s+(nf-.5)*1.4)*ss(2.2,.2,h-ss(LL-6,LL-8,s)*2);lid=k*np.exp(-(np.linalg.norm(P-V(A['auge'])*V([1,1,0])-np.stack([0*z,0*z,np.sign(z)*V(A['auge'])[2]],1),axis=1)/1.20)**6);maske=np.clip(np.maximum(maske,lid*1.0),0,1);lipp=k*ss(sc-.5,sc+.5,s)*np.exp(-((h-linie(s)-.02)/.34)**4);maske=np.maximum(maske,lipp*.96)
    ohr=np.where(OO>=0,1.,0.);maske=np.where(OO==0,.80-.30*UU,np.where(OO==1,.12+.5*UU**4,maske));MM=np.where(OO==1,6,MM)
    # Zunge/Maul bekommen im Spiel feste Farben über das Material
    # Wuchsrichtung des Fells
    f=np.zeros_like(P);ax3=V([*ax,0]);f+=np.outer(1-k,V([-.80,-.60,0]));f+=np.outer(k,-ax3*.9+V([0,-.12,0]));lg=np.maximum(beinv,beinh);f=f*(1-lg)[:,None]+np.outer(lg,V([-.10,-1,0]));f=np.where((ru>.5)[:,None],(V([-.35,-.94,0]) if S else V([-.55,.35,0])),f);f[:,2]+=np.sign(z)*.18*(1-k);f=f-np.sum(f*NN,1)[:,None]*NN;f=nrm(f)
    laenge=np.clip(.35+.65*np.exp(-((x-13.5)/5)**2-((y-26)/8)**2)+.6*ru+.45*np.exp(-((x+15.5)/2.8)**2-((y-18)/5)**2)-.55*k*ss(3,6,s)-.45*lg,0.05,1)
    J=np.zeros((len(BN),3))
    for i,nm in enumerate(BN):
        if nm in G:J[i]=G[nm]
        elif nm=='zueg':J[i]=(15.5,87.,0) if art=='pferd' else(0,0,0)
        elif nm[:3]=='ohr':J[i]=V(G['ohr'])*V([1,1,1 if nm[-1]=='R' else -1])
        else:J[i]=V(G[nm[:2]])*V([1,1,1 if nm[-1]=='R' else -1])
    np.savez(art+'.npz',G=GG,V=VV,T=TT,N=NN,m=MM,W=WW,ao=ao,Z=np.stack([sat,hell,maske],1),pfw=pfw*(np.maximum(beinv,beinh)>.3),blesse=blesse,ring=RR,ohr=OO,fl=f,lg=laenge,J=J,auge=V(A['auge']),nase=V(A['nase']))
    print(art,'Punkte',len(VV),'Dreiecke',len(TT),round(time.time()-t0,1),'s');return art
def farbe(D,F):
    """wie im Spiel: Grundfarben nach Zonen"""
    c=lambda h:V([int(h[i:i+2],16)/255 for i in(1,3,5)])**2.2
    Z=D['Z'];C=np.tile(c(F['grund']),(len(Z),1));mx=lambda C,q,w:C*(1-w[:,None])+q*w[:,None]
    C=mx(C,c(F['hell']),Z[:,1]*F.get('kh',1));C=mx(C,c(F['sattel']),Z[:,0]*F.get('ks',1));C=mx(C,c(F['maske']),Z[:,2]*F.get('km',1))
    if F.get('pfw'):C=mx(C,c('#cfc6b8'),D['pfw']*F['pfw'])
    if F.get('bl'):C=mx(C,c('#cfc6b8'),D['blesse']*F['bl'])
    m=D['m'];r=D['ring'];C[m==1]=c('#17120f');C[m==2]=c('#5a1c20');C[m==4]=c('#e6dcc4') if F.get('huf') is None else c(F['huf']);C[m==5]=c('#c4596a') if F.get('haar') is None else c(F['haar']);q=m==6;C[q]=C[q]*.62+c('#a87a66')*.38
    C[m==7]=c('#141c34');C[m==8]=c('#c9d238');C[m==9]=c('#1d1512');C[m==10]=c('#9aa0aa');C[m==11]=c('#c81f94');C[m==12]=c('#9fc4dd');e=m==3;C[e]=c('#0c0705');C[e&(r==2)]=c('#5a3210');C[e&(r==1)]=c('#120a06');C[e&(r>=3)]=c('#1a120e');return C*np.clip(D['ao'],.25,1)[:,None]
FARB={'pferd':dict(grund='#6b3c1e',hell='#a06a3a',sattel='#4a2814',maske='#120d0b',huf='#2b2622',haar='#0f0b0a',bl=1),'schaefer':dict(grund='#8f5f34',hell='#b8915e',sattel='#17120f',maske='#1a1310'),'misch0':dict(grund='#7a4a26',hell='#d8c4a4',sattel='#3c2414',maske='#2c1a10',km=.8,pfw=1,bl=1)}
def bauen_pferd(ziel=8200):
    t0=time.time();A=pferd();K=A['K'];G=A['G'];kp=A['kp'];LL=A['LL'];o,ax,up=A['kopf']['o'],A['kopf']['ax'],A['kopf']['up'];art='pferd';S=False
    hs=lambda P:((P[:,:2]-o)@ax,(P[:,:2]-o)@up);sc,linie=A['maul']
    def keil(P):
        s,h=hs(P);return np.maximum(smax(h-linie(s),sc-s+.10*np.abs(P[:,2]),.7),np.maximum(-10.-h,s-LL-5))
    class Oben:
        def fchunk(q,P,n=200000):return smax(K.fchunk(P),-keil(P),.18)
    class Unten:
        def fchunk(q,P,n=200000):
            s,h=hs(P);return smax(K.fchunk(P)+.22+.2*ss(LL-3,LL,s),np.maximum(h-linie(s)-.25,sc-3.5-s),.25)
    OB=Oben();OB.grad=Koerper.grad.__get__(OB);UN=Unten();UN.grad=Koerper.grad.__get__(UN)
    Vt,Q=netz(OB,(-49,1.5,-15.5),(77,111,15.5),.62);Vt=anlegen(OB,Vt,2,mx=.6);s,h=hs(Vt);kopf=ss(-3,3,s)*ss(-14,-8,h);pf=1-ss(34,42,Vt[:,1]);gew=np.clip(1-.80*kopf-.35*pf,0,1);Vt,T=dezi(Vt,Q,ziel,gew);Vt=anlegen(OB,Vt,3,mx=.4);print('Körper',len(Vt),len(T),round(time.time()-t0,1))
    a=V(kp(sc-4,-9))[:2];c=V(kp(LL+1.5,1))[:2];lo=np.minimum(a,c)-2;hi=np.maximum(a,c)+2;KV,KQ=netz(UN,(*lo,-4.4),(*hi,4.4),.45);KV=anlegen(UN,KV,2);KV,KT=dezi(KV,KQ,360);KV=anlegen(UN,KV,2,mx=.3);TE=[]
    def eins(P,b):
        W=np.zeros((len(P),len(BN)));W[:,BI[b]]=1;return W
    N=nrm(OB.grad(Vt,.35));P=Vt;W=np.zeros((len(P),len(BN)));R=P[:,2]>0;Pa=P.copy();Pa[:,2]=np.abs(P[:,2])
    W[:,[0,1,2,3,4,5]]=kette(P,[(-60,64,0),G['lende'],G['brust'],G['hals'],G['hals2'],G['kopf'],(*kp(LL,-1)[:2],0)],[9,9,8,8,5.5]);dm=K.teil('rumpf','hals','kopf').fchunk(P)
    for g,kt,bw,tau in(('vorn',['sc','hu','ra','mc','pf'],[5.5,4.8,3.0,1.9],5.),('hinten',['fe','ti','mt','ph'],[6.0,3.4,2.0],6.)):
        dl=K.teil(g).fchunk(P);J=[G[k] for k in kt];J=J+[tuple(V(J[-1])+V([5.5,-7.5,0]))]
        if g=='hinten':J[0]=(-27,68,6.6)
        Wk=kette(Pa,J,bw);w=ss(-tau*.55,tau,dm-dl)
        if g=='vorn':w*=ss(75,60,Pa[:,1])*.45+.55
        w=np.where(Pa[:,1]<37,1,w);w*=(P[:,0]>-4) if g=='vorn' else(P[:,0]<-9)
        for sd,m in(('R',R),('L',~R)):
            for i,k in enumerate(kt):W[m,BI[k+sd]]=Wk[m,i]*w[m]
        for i in range(6):W[:,i]*=1-w
    dr=K.teil('rute').fchunk(P);dq=K.teil('rumpf','hinten').fchunk(P);w=ss(-1,2.5,dq-dr)*(P[:,0]<-36)*(P[:,1]>30);kr=[G['rute1'],G['rute2'],G['rute3'],(-44,20,0)];Wr=kette(P,kr,[5,6]);W*=1-w[:,None]
    for i in range(3):W[:,BI['rute%d'%(i+1)]]+=Wr[:,i]*w
    W=glatt(W,T,len(P),4,.45);W/=W.sum(1,keepdims=True);s,h=hs(P);innen=(np.abs(h-linie(s))<.25)&(N[:,:2]@up<-.72)&(s>sc+.3)&(s<LL+.3);TE.append(dict(V=P,T=T,N=N,m=np.where(innen,2,0),W=W))
    s,h=hs(KV);Nk=nrm(UN.grad(KV,.25));TE.append(dict(V=KV,T=KT,N=Nk,m=np.where((np.abs(h-linie(s)-.25)<.2)&(Nk[:,:2]@up>.6),2,0),W=eins(KV,'kiefer')))
    for sd in(1,-1):
        e=V(A['auge']);e[2]*=sd;bl=nrm(V([.42,.05,.90*sd]));E,ET,ER=kugel(e,A['ar'],bl,7,12);TE.append(dict(V=E,T=ET,N=nrm(E-e),m=np.full(len(E),3),W=eins(E,'kopf'),ring=ER))
        b=V(kp(.2,2.9,2.4));q=lambda x,y,z:V([x,y,z]);sp=[b+q(-.6,-1.2,-.3),b+q(-.25,.6,.15),b+q(.2,2.3,.45),b+q(.7,4.0,.58),b+q(1.25,5.6,.5),b+q(1.8,6.9,.3),b+q(2.15,7.6,.12)];vo=[q(.86,-.2,.46)]*7;br=[1.25,1.66,1.92,1.86,1.42,.76,.12];oe=[1.5,1.4,1.2,1.0,.85,.7,.5];sp=V(sp);sp[:,2]*=sd;vo=V(vo);vo[:,2]*=sd;E,ET,EI=schale(sp,vo,br,oe,.45,9);n0=len(E)//2;Nn=flnorm(E,ET);mv=np.repeat(nrm(vo),9,0);f=np.sign(np.sum(Nn[:n0]*mv,1).mean())
        if f>0:ET=ET[:,::-1];Nn=-Nn
        TE.append(dict(V=E,T=ET,N=Nn,m=np.zeros(len(E),int),W=eins(E,'ohrR' if sd>0 else 'ohrL'),ohr=EI,oben=np.tile(np.repeat(np.linspace(0,1,7),9),2)))
        # Hufe
        for (c1,c0),bn in zip(A['hufe'],('pf','ph')):
            c1=V(c1);c0=V(c0);c1[2]*=sd;c0[2]*=sd;P=[];na=16
            for y,r1,r2,r3 in((5.3,2.35,2.25,2.35),(4.9,2.6,2.35,2.6),(2.6,3.25,2.7,2.95),(.35,3.95,3.05,3.3),(0,3.8,2.95,3.2),(0,.1,.1,.1)):
                t=1-min(1,y/5);c=c1+(c0-c1)*t
                for j in range(na):a=2*np.pi*j/na;ca,sa=np.cos(a),np.sin(a);P.append((c[0]+(r1 if ca>0 else r2)*ca,y,c[2]+r3*sa))
            T=[]
            for i in range(5):
                for j in range(na):k=(j+1)%na;T+=[(i*na+j,i*na+k,i*na+na+j),(i*na+k,i*na+na+k,i*na+na+j)]
            P=V(P);T=richten(P,V(T),(c1+c0)/2);TE.append(dict(V=P,T=T,N=flnorm(P,T),m=np.full(len(P),4),W=eins(P,bn+('R' if sd>0 else 'L'))))
    G['zunge']=G['kiefer'];G['ohr']=tuple(V(kp(.2,2.9,2.4)))
    # Mähne, Schopf, Schweif als Strähnen
    rs=np.random.RandomState(5);L=[];hx=[(16,77.6),(24,82.4),(33,91.0),(41,100.5),(46.5,106.6),(49.2,107.6)];kamm=PchipInterpolator([0,.2,.42,.68,.88,1],V(hx),axis=0)
    NQ=8;qs=np.linspace(0,1,NQ);CC=[];IN=[]
    for i in range(58):
        links=False;t=.02+.96*i/57;c=kamm(t);tg=kamm(min(1,t+.02))-kamm(max(0,t-.02));tg/=np.linalg.norm(tg);nn=V([tg[1],-tg[0]]);le=((10.6+4.2*rs.rand()) if not links else (3.4+2.4*rs.rand()))*(1-.22*ss(.8,1,t));dr=(.2+.9*rs.rand())*(1 if not links else .5)
        CC.append([(c[0]+nn[0]*(-1.0+q*le*.62)-q*(1.0+dr),c[1]+nn[1]*(-1.0+q*le*.62)-q*(2.0+.6*le*.16),0) for q in qs]);IN.append((c,tg,nn,-1 if links else 1,.22+.55*rs.rand(),(1.0+.34*rs.rand())*(1 if not links else .8)))
    CC=V(CC);sg=V([q[3] for q in IN],float);of=V([q[4] for q in IN]);H=strahl(OB,CC.reshape(-1,3),np.tile([0,0,1.],(len(CC)*NQ,1)),.32,13,46)[:,2].reshape(len(CC),NQ)
    for i,(c,tg,nn,s_,o_,b_) in enumerate(IN):
        C=CC[i].copy();C[:,2]=(H[i]+o_-.2)*ss(-.03,.17,qs);C[0]=(c[0]-nn[0]*.35,c[1]-nn[1]*.35,-.25);C[1]=(c[0]+nn[0]*.55,c[1]+nn[1]*.55+.35,max(.85,C[1,2]*.55));C[:,2]*=s_;L.append((C,b_,.34,(tg[0],tg[1],0)))
    MP,MT,MU=straehnen(L);nm_=len(MP)
    for i in range(9):
        z=(i/8*2-1)*1.7;b=V(kp(.6,3.6,z));C=[b+V([*(ax*q*8.2+up*(.9*np.sin(q*2.2)-.2*q)),z*q*.35+rs.rand()*.3]) for q in np.linspace(0,1,6)];C=V(C);f=OB.fchunk(C);g=nrm(OB.grad(C,.2));C-=np.minimum(0,f-.45)[:,None]*g;P_,T_,U_=straehnen([(C,.95,.34,(0,0,1.))]);MT=np.concatenate([MT,T_+len(MP)]);MP=np.concatenate([MP,P_]);MU=np.concatenate([MU,U_])
    ms=len(MP);d,ix=cKDTree(TE[0]['V']).query(MP,k=4);Wm=TE[0]['W'][ix].mean(1);Wm[nm_:]=0;Wm[nm_:,BI['kopf']]=1;Nm=nrm(MP-np.stack([MP[:,0],MP[:,1],MP[:,2]*0],1)*1+V([0,0,1e-3]));Nm=nrm(OB.grad(MP,.5)*.8+flnorm(MP,MT)*.5);TE.append(dict(V=MP,T=MT,N=Nm,m=np.full(ms,5),W=Wm,oben=MU))
    L=[]
    for i in range(34):
        a=2*np.pi*i*.618;r=np.sqrt((i+.5)/34);x0=-41.0-2.2*r*np.cos(a)*.6;z0=2.0*r*np.sin(a);le=34+13*rs.rand()-6*(1-r);C=[]
        for q in np.linspace(0,1,9):
            aus=1+1.5*np.sin(min(1,q*1.5)*np.pi*.62)*(1-.55*q);C.append((x0-3.6*np.sin(min(1,q*3)*np.pi/2)-1.6*r*np.cos(a)*aus*.8+1.3*q,69.6-1.0*r*np.cos(a)-q*le+3.0*(1-min(1,q*3))**2*0,z0*aus*1.05))
        L.append((V(C),1.35+.5*rs.rand(),.42,(-np.sin(a),0,np.cos(a)) if True else(0,0,1)))
    SP,ST,SU=straehnen(L);Ws=np.zeros((len(SP),len(BN)));Wr=kette(SP,kr,[6,7]);
    for i in range(3):Ws[:,BI['rute%d'%(i+1)]]=Wr[:,i]
    cen=np.stack([-44.4+0*SP[:,0],SP[:,1],0*SP[:,0]],1);TE.append(dict(V=SP,T=ST,N=nrm(nrm(SP-cen)*.9+flnorm(SP,ST)*.5),m=np.full(len(SP),5),W=Ws,oben=SU))
    baum=cKDTree(TE[0]['V'])
    def ding(P,T,mat,gr,b=None,frei=None):
        d,ix=baum.query(P,k=6);w=1/(d+.15)**2;w/=w.sum(1,keepdims=True);Wq=eins(P,b) if b else np.einsum('ij,ijk->ik',w,TE[0]['W'][ix]);m=np.full(len(P),mat) if np.isscalar(mat) else mat;TE.append(dict(V=P,T=T,N=flnorm(P,T),m=m,W=Wq,gr=gr))
    pferd_zeug(A,OB,ding)
    n=0;VV=[];TT=[];NN=[];MM=[];WW=[];OO=[];RR=[];UU=[];GG=[]
    for q in TE:VV.append(q['V']);TT.append(q['T']+n);NN.append(q['N']);MM.append(q['m']);WW.append(q['W']);OO.append(q.get('ohr',np.full(len(q['V']),-1)));RR.append(q.get('ring',np.full(len(q['V']),-1)));UU.append(q.get('oben',np.zeros(len(q['V']))));GG.append(np.full(len(q['T']),q.get('gr',0)));n+=len(q['V'])
    VV,TT,NN,MM,WW,OO,RR,UU,GG=[np.concatenate(x) for x in(VV,TT,NN,MM,WW,OO,RR,UU,GG)]
    ao=verdeckung(OB,VV,NN,14.,40,7,1.);ao=np.where(MM==3,.9,np.where((MM==5),.55+.45*ao,ao))
    P=VV;x,y,z=P.T;s,h=hs(P);nq=noise(np.stack([x*.12+3,y*.12+9,np.abs(z)*.12+5],1));nf=noise(np.stack([x*.4+13,y*.4+2,np.abs(z)*.4+8],1));k=ss(-4,1.0,s)*ss(-14,-9,h);az=np.abs(z)
    beinv=np.clip(WW[:,[BI[a+b] for a in('mc','pf') for b in 'RL']].sum(1),0,1);beinh=np.clip(WW[:,[BI[a+b] for a in('mt','ph') for b in 'RL']].sum(1),0,1);ru=WW[:,[10,11,12]].sum(1);bein=np.maximum(ss(33,24,y)*(x>0),ss(40,29,y)*(x<=0))*(1-ru)*(MM!=5)
    sat=np.clip(ss(68,78,y+(nq-.5)*8)*.55*(1-k)+ss(-.35,-.9,-NN[:,1])*.0,0,1);hell=np.clip(ss(52,43,y+(nq-.5)*6)*ss(.1,-.8,NN[:,1])*.9+k*ss(LL-9,LL-4,s)*ss(-1.5,-4,h)*.5,0,1)*(1-bein)
    lid=k*np.exp(-(np.linalg.norm(P-V(A['auge'])*V([1,1,0])-np.stack([0*z,0*z,np.sign(z)*V(A['auge'])[2]],1),axis=1)/2.0)**6);nu=k*np.exp(-(np.linalg.norm((P-V(A['nuester'])*V([1,1,0])-np.stack([0*z,0*z,np.sign(z)*V(A['nuester'])[2]],1)),axis=1)/1.35)**6);maske=np.clip(np.maximum.reduce([bein*1.,k*ss(LL-10,LL-3,s+(nf-.5)*3)*.80,lid*.9,nu]),0,1);maske=np.where(OO==0,.25+.6*UU**2,np.where(OO==1,.55,maske));MM=np.where(OO==1,6,MM)
    stern=k*np.exp(-((s-8.6)/2.2)**2-(az/1.15)**2)*ss(1.5,3.0,h)
    f=np.zeros_like(P);ax3=V([*ax,0]);f+=np.outer(1-k,V([-.86,-.50,0]));f+=np.outer(k,-ax3);lg=np.maximum(beinv,beinh);f=f*(1-lg)[:,None]+np.outer(lg,V([-.05,-1,0]));f=np.where((MM==5)[:,None],V([0,-1.,0]),f);f=f-np.sum(f*NN,1)[:,None]*NN;f=nrm(f)
    J=np.zeros((len(BN),3))
    for i,nm in enumerate(BN):
        if nm in G:J[i]=G[nm]
        elif nm=='zueg':J[i]=(15.5,87.,0) if art=='pferd' else(0,0,0)
        elif nm[:3]=='ohr':J[i]=V(G['ohr'])*V([1,1,1 if nm[-1]=='R' else -1])
        else:J[i]=V(G[nm[:2]])*V([1,1,1 if nm[-1]=='R' else -1])
    np.savez('pferd.npz',G=GG,V=VV,T=TT,N=NN,m=MM,W=WW,ao=ao,Z=np.stack([sat,hell,maske],1),pfw=0*x,blesse=stern,ring=RR,ohr=OO,fl=f,lg=np.where(MM==5,.6,.10),J=J,auge=V(A['auge']),nase=V(kp(LL,-1)),oben=UU)
    print('pferd Punkte',len(VV),'Dreiecke',len(TT),'davon Ausrüstung',int((GG>0).sum()),round(time.time()-t0,1),'s');return 'pferd'
if __name__=='__main__':
    a=sys.argv[1];bauen(a);D=dict(np.load(a+'.npz'));g=[int(x) for x in(sys.argv[2] if len(sys.argv)>2 else '0,1,2').split(',')];np.savez('_v_'+a+'.npz',V=D['V'],Q=D['T'][np.isin(D['G'],g)],C=farbe(D,FARB[a if a in FARB else 'misch0']))
