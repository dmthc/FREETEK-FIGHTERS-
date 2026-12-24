# Raver-Baukasten: Frisuren, Bart, Hüte, Brillen, Zubehör
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,paint
from kit import *
from copkit import dome,plate,ringloft,radial,cap_base,Surf,frame,boxes,zp
from jk import strips,bob,bobmesh,looptube,wlike,domes
from scipy.ndimage import gaussian_filter as gf,gaussian_filter1d as g1
def fcrop(C,hi=0.,back=0.):
    """Kopfhaar-Bereich (>0 = Haar) in Kopfkoordinaten"""
    x,y,z=C[:,0],C[:,1],C[:,2];ax=np.abs(x);return np.minimum(np.minimum(y-(7.93+hi-.10*ss(.25,.5,ax)*1.4-1.0*ss(.95,.62,z+.28*(7.7-y))),y-(6.35+back+.85*ss(.05,.6,z))),np.where((ax>.70)&(z>.2)&(z<.95),y-7.62-.25*ss(.75,.95,z),1.))
def cen(b): return np.array([b.J['neck'][0]+.012,0,b.J['eyF'][2]+.012])
def hdm(b): return np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616
def tubes(Q,r,sides=5,cols=8,ncol=4,size=(.012,.05),seed=0,vr=(0.,.9),W=None,tip=.35,wob=.10,flat=1.,up=None,prof=None):
    """Röhren entlang Wegen Q (n×k×3), alle teilen sich das Strähnenbild (Dreads, Locken)"""
    rs=np.random.RandomState(seed);n,k,_=Q.shape;r=np.broadcast_to(np.asarray(r,float),(n,));V=[];N=[];F=[];U=[];AL=[];nv=0
    for i in range(n):
        T=np.gradient(Q[i],axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9);u=np.cross(T[0],[.3,.9,.1]) if up is None else up[i].copy();u/=max(np.linalg.norm(u),1e-9);col=rs.randint(ncol);ph=rs.rand()*6.28
        for j in range(k):
            u=u-T[j]*(u@T[j]);u/=max(np.linalg.norm(u),1e-9);s=np.cross(T[j],u);t=j/(k-1);rr=r[i]*((1-(1-tip)*np.clip((t-.72)/.28,0,1)**1.6)*(1+wob*np.sin(j*2.4+ph)) if prof is None else prof(t))
            for q in range(sides): a=(q+.5)/sides*2*np.pi;nn=s*np.cos(a)+u*np.sin(a)*flat;V.append(Q[i,j]+nn*rr);N.append(nn);AL.append(t)
        for j in range(k-1):
            for q in range(sides):
                a=nv+j*sides+q;b_=nv+j*sides+(q+1)%sides;F.append([a,b_,b_+sides,a+sides]);x0=(col+q/sides)*size[0];x1=(col+(q+1)/sides)*size[0];v0,v1=[(vr[0]+(vr[1]-vr[0])*(j+e)/(k-1))*size[1] for e in(0,1)];U.append(np.array([[x0,v0],[x1,v0],[x1,v1],[x0,v1]]))
        F.append([nv+(k-1)*sides+q for q in range(sides)]);cx=(col+.5)*size[0];U.append(np.array([[cx+1e-4*np.cos(q),vr[1]*size[1]+1e-4*np.sin(q)] for q in range(sides)]));nv+=k*sides
    V=np.array(V);N=np.array(N);N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);m=mt.M(V,F,{'along':np.array(AL),'N':N});nn=m.normals()
    if (nn*N).sum(1).mean()<0: m.F=[f[::-1] for f in m.F];U=[u[::-1] for u in U]
    t=np.array(AL);w=np.zeros((len(V),rig.NB))
    if W is None: w[:,rig.FB['head']]=1
    else:
        for kk,v in W(t).items(): w[:,rig.FB[kk]]=v
    m.A['W']=w;m.cuv=U;return m
def hang(t,a=.05,b_=.38,tk=.45):
    k=smoothstep(a,b_,t);q=smoothstep(.25,.9,t)*tk;return {'head':1-k,'hair':k*(1-q),'torso':k*q}
def drape(bv,P0,D0,L,k,g=(-.10,0,-.62),gap=.006,sm=1.0,stiff=1.):
    """Wege, die von P0 aus in Richtung D0 starten, der Schwerkraft folgen und außen auf Kopf/Kleidung liegen bleiben"""
    n=len(P0);Q=np.zeros((n,k,3));g=np.asarray(g,float);L=np.broadcast_to(np.asarray(L,float),(n,));gap=np.broadcast_to(np.asarray(gap,float),(n,))
    for i in range(n):
        p=P0[i].copy();d=D0[i]/np.linalg.norm(D0[i]);st=L[i]/(k-1);Q[i,0]=p
        for j in range(1,k):
            for _ in range(2):
                d=d+g*(.5/stiff);d/=np.linalg.norm(d);p2=p+d*st*.5;q=bv.find_nearest(tuple(p2))
                if q[0] is not None:
                    n_=np.array(q[1]);s=(p2-np.array(q[0]))@n_
                    if s<gap[i]: p2=p2+n_*(gap[i]-s)
                d2=p2-p;l=np.linalg.norm(d2);d=d2/max(l,1e-9);p=p+d*st*.5
            Q[i,j]=p
    return np.concatenate([Q[:,:1],g1(Q,sm,axis=1,mode='nearest')[:,1:]],1) if sm else Q
# ---------- Frisuren ----------
def crop(b,hd,n=400,Lt=.036,Ls=.021,seed=1,fwd=.55,up=.75,part=0.):
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];P_,N,c=scat(m,ss(.0,.08,fcrop(C)),n,.0078,seed);ax=np.abs(c[:,0]);rs=np.random.RandomState(seed);n=len(P_);sd=ss(.38,.64,ax)[:,None];bk=ss(.15,-.35,c[:,2])[:,None];wv=(noise(P_,34,3)-.5)[:,None];wv2=(noise(P_,34,9)-.5)[:,None]
    top=N*.35+np.array([fwd,0,up])+np.concatenate([wv*.7,wv2*.9,0*wv],1);side=N*.62+np.array([.10,0,-.80]);back=N*.62+np.array([-.10,0,-.80]);D=top*(1-sd)*(1-bk)+side*sd*(1-bk)+back*bk+rs.randn(n,3)*.10;L=(Lt*(1-sd[:,0])*(1-bk[:,0])+Ls*np.maximum(sd,bk)[:,0])*(1+rs.randn(n)*.18)
    return head.clumps(P_+N*.0012,D,np.clip(L,.008,.07),.0066*(1+rs.randn(n)*.15),2,3,.55,bend=np.stack([-.1-.3*(1-sd[:,0]),wv2[:,0]*.8,-.30+0*L],1),up=np.cross(D,rs.randn(n,3)*.4+np.array([0,1,.2])),seed=seed,tipw=.12)
def mohawk(b,hd,seed=1,n=13,per=15,L=.094):
    c=cen(b);bv=BV(hd.V,hd.F);rs=np.random.RandomState(seed);P_=[];D=[];Ln=[];th=np.linspace(np.radians(38),np.radians(186),n)
    for i,t in enumerate(th):
        d=np.array([np.cos(t),0,np.sin(t)]);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0]);l=L*(.80+.28*np.sin(np.clip((t-.6)/2.4,0,1)*np.pi)-.22*ss(2.6,3.2,t))*(1+.06*np.sin(i*2.1));tip=o+d*l+np.array([.006*np.cos(i),.005*np.sin(i*1.7),0])
        for j in range(per):
            a=t+(rs.rand()-.5)*(th[1]-th[0])*1.05;y=(rs.rand()-.5)*.030;dd=np.array([np.cos(a),y*9,np.sin(a)]);dd/=np.linalg.norm(dd);q=bv.ray_cast(tuple(c+dd*.4),tuple(-dd))
            if q[0] is None: continue
            p=np.array(q[0]);v=tip-p;P_.append(p);D.append(v);Ln.append(np.linalg.norm(v)*(.90+.12*rs.rand()))
    P_=np.array(P_);D=np.array(D);return head.clumps(P_,D,np.array(Ln),.0052*(1+rs.randn(len(P_))*.12),3,4,.6,bend=np.zeros((len(P_),3)),up=np.cross(D,np.array([0,1.,0])),seed=seed,tipw=.08,prof=lambda t:(1-t)**.8*.92+.08)
def dreads(b,hd,surf,n=78,L=.27,seed=3,back=1.05,r=.0062,k=10,Lj=.12):
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];dn=ss(.02,.10,fcrop(C));R=.0155
    for _ in range(6):
        P_,N,A=head.scatter(m,dn,R,seed,('C',))
        if len(P_)<n*.92: R*=.93
        elif len(P_)>n*1.12: R*=1.05
        else: break
    c=A['C'];rs=np.random.RandomState(seed);n=len(P_);fr=ss(-.3,.9,c[:,2]);sd=np.sign(c[:,0])*ss(.1,.6,np.abs(c[:,0]));D=N*.55+np.stack([-back*(.35+.65*fr),-sd*.55,.18*fr-.25*(1-fr)],1)+rs.randn(n,3)*.07;bv=BV(*surf);ln=L*(1+rs.randn(n)*Lj)*(.80+.20*ss(6.8,7.9,c[:,1]))+.05*fr;Q=drape(bv,P_-N*.002,D,ln,k,(-.12,0,-.60),r*(.9+.9*rs.rand(n)),1.0)
    return tubes(Q,r*(1+rs.randn(n)*.12),5,seed=seed,W=lambda t:hang(t,.10,.50),tip=.45,wob=.12)
def scat(m,dn,n,R,seed):
    for _ in range(7):
        P_,N,A=head.scatter(m,dn,R,seed,('C',))
        if len(P_)<n*.92: R*=.94
        elif len(P_)>n*1.10: R*=1.05
        else: break
    return P_,N,A['C']
def mop(b,hd,n=165,seed=5,Lt=.082,Ls=.066,w=.0076):
    """verwuscheltes mittellanges Haar: breite Strähnen vom Wirbel nach außen, Pony fällt in die Stirn"""
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];P_,N,c=scat(m,ss(.0,.08,fcrop(C,-.02)),n,.0108,seed);rs=np.random.RandomState(seed);n=len(P_);o=np.array([-.10,8.35,-.35]);f=c-o;f=np.stack([f[:,2],f[:,0],f[:,1]],1);f/=np.maximum(np.linalg.norm(f,axis=1,keepdims=True),1e-6)
    fr=ss(.55,1.15,c[:,2])*ss(7.3,7.7,c[:,1]);sd=ss(.40,.70,np.abs(c[:,0]));wv=np.stack([noise(P_,30,3)-.5,noise(P_,30,9)-.5,noise(P_,30,17)-.5],1);D=N*.62+f*np.array([.7,.8,.5])+wv*1.25+np.array([.45,.18,.10])*fr[:,None]+rs.randn(n,3)*.14;L=(Lt*(1-sd)+Ls*sd)*(1+rs.randn(n)*.16)*np.where(c[:,1]<6.9,.80,1.);Q=drape(BV(hd.V,hd.F),P_-N*.001,D,L,7,(0,0,-.34),.0050+.0150*rs.rand(n)**1.2,.8)
    Q[:,4:]+=(wv*.010)[:,None]*np.linspace(.3,1.3,3)[None,:,None];return tubes(Q,w*(1+rs.randn(n)*.16),4,seed=seed,flat=.40,up=N,prof=lambda t:np.interp(t,[0,.25,.6,.85,1],[.62,1,.92,.52,.06]),vr=(.05,.98))
def fbeard(C):
    x,y,z=C.T;ax=np.abs(x);top=6.98-.42*np.maximum(.72-ax,0)-.10*ss(.9,1.3,z);d=np.minimum(top+.10-y,y-5.98);lip=np.hypot(x/.30,(y-6.60)/.150);d=np.where((z>.95)&(lip<1.),-1,d);return np.minimum(np.minimum(d,(z+.04)*.8),(.86-ax)*1.2)
def beard(b,hd,L=.030,seed=4,r=.0043):
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];x,y,z=C.T;ax=np.abs(x);top=6.98-.42*np.maximum(.72-ax,0)**1.0-.10*ss(.9,1.3,z);d=np.minimum(top+.12-y,y-5.98);lip=np.hypot(x/.30,(y-6.60)/.155);d=np.where((z>.95)&(lip<1.),-1,d);dn=ss(.0,.10,d)*ss(-.05,.12,z)*(ax<.86);P_,N,A=head.scatter(m,dn,r,seed,('C',));c=A['C'];rs=np.random.RandomState(seed);n=len(P_);ch=ss(6.75,6.25,c[:,1])*ss(.5,1.0,c[:,2]);D=N*.50+np.array([.10,0,-1.])+rs.randn(n,3)*.08;ln=L*(.45+.75*ch)*(1+rs.randn(n)*.16)*np.clip(d_(top,m,A)*4+.45,.35,1.) if False else L*(.45+.75*ch)*(1+rs.randn(n)*.16)
    return head.clumps(P_,D,ln,.0046*(1+rs.randn(n)*.14),3,4,.5,bend=np.stack([-.25+0*ln,-np.sign(c[:,0])*.18,-.25+0*ln],1),up=N,seed=seed,tipw=.15)
def buns2(b,hd):
    c=cen(b);bv=BV(hd.V,hd.F);r=[];O=[]
    for s in(-1,1):
        d=rig.nz([-.06,s*.66,.78]);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0])+d*.013;O.append((o,d));u=rig.nz(np.cross(d,[1.,0,0]));v=np.cross(d,u)
        for k,(R,h,tr,ph) in enumerate(((.0215,-.004,.0128,0.),(.0150,.009,.0122,1.7),(.0065,.019,.0104,3.6))): a=np.linspace(0,2*np.pi,20,endpoint=False)+ph;P_=o+d*h+(u*np.cos(a)[:,None]+v*np.sin(a)[:,None])*(R*(1+.09*np.sin(3*a+k+s))[:,None])+d*(.003*np.sin(2*a+k))[:,None];r.append(head.tubeuv(P_,tr*(1+.12*np.sin(5*a+k)),8,closed=True))
    return O,head.solid(head.jn(*r),'head')
def slickcap(b,hd,dirs,name,part=True,tri=(1000,340,130),dens=1.15,off=.0060,hi=0.):
    """streng gekämmtes Haar zu einem oder zwei Zielpunkten; wa/wd = Winkel/Abstand um das Ziel"""
    zz=[-.4,0,.2,.40,.60,.74,.82,.92,1.05,1.25,1.7];yy=np.array([6.60,6.62,6.68,6.80,6.95,7.06,7.24,7.52,7.76,7.88,7.90])+hi
    def f(C):
        x,y,z=C[:,0],C[:,1],C[:,2];t=sum(np.interp(z+q,zz,yy) for q in(-.05,0,.05))/3;sl=np.abs(np.interp(z+.04,zz,yy)-np.interp(z-.04,zz,yy))/.08;g=(y-t+.03*np.cos(np.abs(x)*6)*ss(.9,1.2,z))/np.sqrt(1+sl*sl);return np.minimum(g,np.where(np.abs(x)>.55,(np.hypot((y-7.12)/.36,(z-.52)/.21)-1)*.22,1.))
    p=haircap(b,hd,f,off,tri,dens,name);p.cls=2;m=p.m;c=cen(b);v=m.V-c;v/=np.linalg.norm(v,axis=1,keepdims=True);wa=np.zeros((len(v),2));wd=np.zeros(len(v));best=np.full(len(v),9.)
    for d in dirs:
        w=np.arccos(np.clip(v@d,-1,1));u=rig.nz(np.cross(d,[.2,1.,.1]));k=np.cross(d,u);a=np.arctan2(v@k,v@u);q=w<best;best=np.where(q,w,best);wa[q]=np.stack([np.cos(a),np.sin(a)],1)[q];wd[q]=w[q]
    m.A['wa']=wa;m.A['wd']=wd[:,None];m.A['pt']=(np.abs(m.A['C'][:,0]) if part else np.full(len(v),9.))[:,None];return p
def ponytail(b,hd,surf,seed=2,n=54,L=.31):
    c=cen(b);d=rig.nz([-.74,0,.66]);bv=BV(hd.V,hd.F);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0])+d*.012;u=np.array([0,1.,0]);v=np.cross(d,u);rs=np.random.RandomState(seed);a=rs.rand(n)*2*np.pi;h=np.sqrt(rs.rand(n));dr=u*np.cos(a)[:,None]+v*np.sin(a)[:,None];P_=o+dr*(.0100*h)[:,None];D=d+dr*(.42*h)[:,None]+rs.randn(n,3)*.05;Q=drape(BV(*surf),P_,D,L*(.80+.25*rs.rand(n)),11,(-.05,0,-.36),.006+.016*h,1.2)
    s=tubes(Q,.0088*(1+rs.randn(n)*.12),4,seed=seed,flat=.42,up=dr,prof=lambda t:np.interp(t,[0,.12,.55,.85,1],[.55,.95,1,.60,.08]),vr=(.05,.98),W=lambda t:hang(t,.06,.40,.30))
    tie=head.solid(head.tubeuv(o+d*.002+(u*np.cos(np.linspace(0,2*np.pi,16,endpoint=False))[:,None]+v*np.sin(np.linspace(0,2*np.pi,16,endpoint=False))[:,None])*.0125,.0055,6,closed=True),'head');return d,s,tie
def fstrands(b,L=(.150,.125),seed=5):
    """zwei Strähnen je Seite, die das Gesicht rahmen"""
    J=b.J;Q=[];No=[]
    for s in(-1,1):
        for j in range(2):
            x0=J['eyF'][0]-.016-.018*j;t=np.linspace(0,1,9);P_=np.stack([x0+.022*np.sin(t*2.3)-.012*t,s*(.056+.006*j+.024*np.sin(np.minimum(t*2.6,1.57))-.010*t**2+.003*np.sin(t*7+j)),J['eyF'][2]+.082-.005*j-L[j]*t],1);Q.append(P_);No.append(np.tile([.55,s*1.,.1],(9,1)))
    return tubes(np.array(Q),.0050,4,seed=seed,flat=.35,up=np.array(No)[:,0],prof=lambda t:np.interp(t,[0,.2,.6,.9,1],[.5,1,.9,.45,.05]),vr=(.05,.98))
# ---------- Kopfbedeckungen ----------
def buckethat(b,hd,gap=.0075,top=.012):
    H,c,f,r0_=cap_base(b,hd);r=lambda dz:r0_(dz)+gap-.0070;zt=hd.V[:,2].max()+top;r0=np.maximum(np.maximum(r(.040),r(.055)),r(.028))+.0070;fr=.5+.5*np.cos(f);z0=H+.053-.008*(1-fr);wv=.0028*np.sin(5*f+1)+.002*np.sin(9*f);pp=[]
    br=ringloft([(r0-.004,z0+.010),(r0+.0015,z0+.004),(r0+.018,z0-.009+wv*.3),(r0+.036,z0-.022+wv*.7),(r0+.052+.003*fr,z0-.035+wv),(r0+.0535+.003*fr,z0-.0375+wv),(r0+.050+.003*fr,z0-.0368+wv),(r0+.030,z0-.020+wv*.7),(r0+.010,z0-.007),(r0-.006,z0+.004)],c,caps=(False,False))
    cr=ringloft([(r0-.001,z0+.001),(r0+.0025,z0+.004),(r0*.990+.001,z0+(zt-z0)*.38),(r0*.962,z0+(zt-z0)*.74),(r0*.938,zt-.0085+0*z0),(r0*.885,zt-.0025+0*z0),(r0*.60,zt+.0005+0*z0),(r0*.25,zt+.0010+0*z0)],c,caps=(False,True));return br,cr
def beanie(b,hd,rim=None,eng=0.):
    H=b.J['eyF'][2];c=np.array([b.J['neck'][0]+.012,0,H+.012]);rim=rim or (lambda f:ip_(f,[0,.7,1.3,1.8,3.15],[.030,.024,.004,-.006,-.024]));of=lambda f,u:.0085-.0045*eng+.020*np.clip(-np.cos(f),0,1)*u**1.5+.010*u**2
    m,(f,T,R)=dome(b,hd,c,rim,of,44,11,4.-2.4*eng,gap=.007-.0035*eng);nn=len(f);D0=np.stack([np.cos(f)*np.cos(T[:,0]),np.sin(f)*np.cos(T[:,0]),np.sin(T[:,0])],1);e=c+D0*(R[:,0]+.0035-.0022*eng)[:,None];up=np.stack([-np.cos(f)*np.sin(T[:,0]),-np.sin(f)*np.sin(T[:,0]),np.cos(T[:,0])],1);prof=[(-.0030,.000),(.0030,-.003),(.0062,.004),(.0068,.016),(.0060,.030),(.0030,.0345),(-.0030,.033)];prof=[(a*(1-.35*eng),h) for a,h in prof]
    R_=[e+D0*a+up*h for a,h in prof];ro=shoe.loft(R_,True,False,False);
    if ((ro.V-c)*ro.normals()).sum()<0: ro.F=[q[::-1] for q in ro.F]
    k=len(R_);ro.A['fi']=np.stack([np.tile(np.cos(f),k),np.tile(np.sin(f),k)],1);ro.seam={(j*nn+nn//2,(j+1)*nn+nn//2) for j in range(k-1)};head.solid(ro,'head');return m,ro,(c,f,e,D0,up)
def ip_(f,x,y): return np.interp(np.abs(((f+np.pi)%(2*np.pi))-np.pi),x,y)
def headlamp(b,sf,off=.0035):
    c=cen(b);f=np.linspace(0,2*np.pi,40,endpoint=False);bv=BV(sf.V,sf.F);zf=c[2]+.0540+.0270*np.cos(f);r=np.array([radial(bv,c,zz_,np.array([g_]))[0] for zz_,g_ in zip(zf,f)]);r=gf(r,1.2,mode='wrap')+off;P_=np.stack([c[0]+np.cos(f)*r,np.sin(f)*r,zf],1);z=zf[0];st=head.solid(head.tubeuv(P_,.0125,shape=[(-.12,-1),(.12,-1),(.12,1),(-.12,1)],up=np.tile([0,0,1.],(40,1)),closed=True),'head');o=np.array([c[0]+r[0],0,z]);n=rig.nz([1,0,-.10]);bx=head.solid(head.jn(head.box((.022,.050,.034),o+n*.010,frame(n),.006),head.lathe([(.0155,-.004),(.0165,.004),(.0150,.007),(.0130,.006)],18,o+n*.020,n,(0,0,1))),'head');ln=head.solid(head.lathe([(0,.0062),(.0132,.0045)][::-1],16,o+n*.020,n,(0,0,1)),'head');return st,bx,ln
def shades(b,hd):
    """schmale Rundum-Brille (90er-Rave)"""
    J=b.J;e=(J['eyF']+J['eyB'])/2;k=hdm(b)*10;bv=BV(hd.V,hd.F);xn=max(hd.V[(np.abs(hd.V[:,1])<.006)&(np.abs(hd.V[:,2]-e[2]+.004)<.012)][:,0].max(),e[0]+.012);a=np.linspace(-1,1,25);G=np.zeros((25,6,3));yw=.0735*k;hh=(.0195-.0085*np.abs(a)**2.2)*k
    nose=.010*np.exp(-(a/.13)**2)*k
    for j,v in enumerate(np.linspace(-1,1,6)): x=xn+.0075-.060*k*np.abs(a)**2.4-.0035*v**2;zz=e[2]+.001+np.where(v>0,v*hh*1.0,v*hh)+np.where(v<0,-v*nose,0)*1.0+.006*np.abs(a)**2;G[:,j]=np.stack([x,a*yw,zz],1)
    ln=plate(G,np.array([e[0]-.05,0,e[2]]),th=.0018);top=G[:,-1]+[.0004,0,.0008];fr=[head.tubeuv(top,.0021,6),head.tubeuv(G[:,0]-[0,0,.0006],.0014,5)]
    for s in(-1,1): i=0 if s<0 else -1;p=G[i,3];er=np.array([J['neck'][0]+.010,s*.092*k,e[2]+.008]);fr.append(head.tubeuv(np.array([p,p+[-.018,s*.004,.001],er+[.03,s*.001,0],er,er+[-.016,-s*.003,-.012]]),[.0030,.0030,.0024,.0022,.0018],6,.6))
    return ln,head.solid(head.jn(*fr),'head')
def glasses(b,hd,r=.0215):
    J=b.J;e=(J['eyF']+J['eyB'])/2;k=hdm(b)*10;r*=k;fr=[];xn=hd.V[(np.abs(hd.V[:,1])<.006)&(np.abs(hd.V[:,2]-e[2]+.004)<.010)][:,0].max();c=[]
    for s in(-1,1):
        a=np.linspace(0,2*np.pi,24,endpoint=False);o=np.array([xn+.004,s*J['eyB'][1]*1.05,e[2]-.004]);P_=np.stack([o[0]-.004*np.abs(np.cos(a))*0-.10*(np.abs(np.sin(a)*r*1.12*np.sign(1)+o[1]*s)-.03)**1*0-.12*np.maximum(np.abs(o[1]+np.cos(a)*r*1.10)-.022,0),o[1]+np.cos(a)*r*1.10,o[2]+np.sin(a)*r*.86],1);fr.append(head.tubeuv(P_,.0015,6,closed=True));c.append(P_);p=P_[0 if s>0 else 12];er=np.array([J['neck'][0]+.010,s*.092*k,e[2]+.008]);fr.append(head.tubeuv(np.array([p,p+[-.012,s*.006,.001],er+[.03,s*.001,0],er,er+[-.016,-s*.003,-.012]]),[.0017,.0018,.0016,.0016,.0014],6,.7))
    i=12;P0=c[1][12];P1=c[0][0];fr.append(head.tubeuv(np.array([P0+[0,0,.004],(P0+P1)/2+[.002,0,.007],P1+[0,0,.004]]),.0014,6));return head.solid(head.jn(*fr),'head')
def chain(b,V,F,z=-.050,r=.0021,y=.075):
    """Kugelkette um den Hals, liegt vorn auf dem Shirt"""
    n=b.J['neck'];a=np.linspace(0,2*np.pi,46,endpoint=False);P_=np.stack([n[0]+.012+np.cos(a)*.105,np.sin(a)*y,n[2]+.028-.0*a+(z-.028)*np.clip(np.cos(a),0,1)**1.3],1);bv=BV(V,F)
    for i in range(len(P_)):
        d=np.array([np.cos(a[i]),np.sin(a[i]),0.]);q=bv.ray_cast(tuple(np.array([n[0]+.012,0,P_[i,2]])+d*.4),tuple(-d));
        if q[0] is not None: P_[i]=np.array(q[0])+d*(r*1.3)
    P_=g1(P_,1.2,axis=0,mode='wrap');return head.solid(head.tubeuv(P_,r,6,closed=True),'torso'),P_[0]

def wring(b,src,q,ta,w=.012,off=.0030,th=.0030,n=22):
    """Armband: glatter Ring um das Handgelenk, Querschnitt an die Haut angepasst. src = Hautteile (Hand, Arm) für Form und Gewichte"""
    from scipy.spatial import cKDTree
    e,h=b.J['el'+q],b.J['wr'+q];L=np.linalg.norm(h-e);d=(h-e)/L;c0=e+(h-e)*(ta-1);V=np.concatenate([p.m.V for p in src]);W=np.concatenate([np.asarray(p.W) for p in src])
    t=(V-c0)@d;k=(np.abs(t)<.022)&(np.linalg.norm(V-c0-t[:,None]*d,axis=1)<.06);P=V[k]-c0;t=t[k];u=np.cross(d,[1.,0,0]);u/=np.linalg.norm(u);v=np.cross(d,u);x,y=P@u,P@v;cx,cy=(x.min()+x.max())/2,(y.min()+y.max())/2;x-=cx;y-=cy;c0=c0+u*cx+v*cy
    f=np.arctan2(y,x);r=np.hypot(x,y);B=lambda f,t:np.stack([1+0*f,np.cos(f),np.sin(f),np.cos(2*f),np.sin(2*f),t*40,t*40*np.cos(f),t*40*np.sin(f)],1);co=np.linalg.lstsq(B(f,t),r,rcond=None)[0];res=np.quantile(r-B(f,t)@co,.97)
    F=np.linspace(0,2*np.pi,n,endpoint=False);pr=[(-w/2,-.0010),(-w/2,off+th*.6),(-w*.3,off+th),(w*.3,off+th),(w/2,off+th*.6),(w/2,-.0010)];G=[]
    for tt,o in pr: R=B(F,np.full(n,tt))@co+max(res,0)*.7+o;G.append(c0+d*tt+u*(np.cos(F)*R)[:,None]+v*(np.sin(F)*R)[:,None])
    m_=len(pr);VV=np.stack(G,1).reshape(-1,3);FF=[[i*m_+j,((i+1)%n)*m_+j,((i+1)%n)*m_+j+1,i*m_+j+1] for i in range(n) for j in range(m_-1)];m=mt.M(VV,FF,{});nn=m.normals();oo=VV-c0-((VV-c0)@d)[:,None]*d
    if (nn*oo).sum()<0: m.F=[q_[::-1] for q_ in m.F]
    D,I=cKDTree(V).query(VV,k=3);wq=1/np.maximum(D,1e-5);wq/=wq.sum(1,keepdims=True);m.A['W']=(W[I]*wq[...,None]).sum(1);sv=np.r_[0,np.cumsum(np.hypot(np.diff([p[0] for p in pr]),np.diff([p[1] for p in pr])))]
    U=[np.array([[(i+(a in(1,2)))*.0085,sv[j+(a in(2,3))]] for a in range(4)]) for i in range(n) for j in range(m_-1)]
    if (nn*oo).sum()<0: U=[x_[::-1] for x_ in U]
    return m,U
