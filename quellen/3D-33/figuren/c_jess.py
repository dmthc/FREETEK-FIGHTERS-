# JESS (Lack und Leder): blonder Bob mit Pony, goldene Pilotenbrille, schwarzes Korsett mit rosa Kante und Schnürung, Faltenrock, Overknee-Stiefel, Beinholster
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from jk import *
N_='jess'
def body(): return jbody(.36,.015,78.)
def ztop(M):
    def f(x,y): a=np.abs(y);fr=M['zb']+.004+.032*np.exp(-((a-M['yb'])/.040)**2)+.026*smoothstep(M['yb']+.01,.15,a);bk=M['zb']-.030+.02*smoothstep(.05,.13,a);t=smoothstep(.0,.07,x);return bk*(1-t)+fr*t
    return f
def parts(b):
    S=wear.suit(b);J0,J=b.J0,b.J;M=marks(b,S);zt=ztop(M);zh=M['zh'];pp=[];P0=S.A['P0'];tl=fld(S,'tl');ta=fld(S,'ta');kz=J0['hip'][2]-J0['knF'][2]
    # Haut: Kopf bis Dekolleté/Rücken, Arme, Oberschenkel
    def keep(V0,C,V,m):
        W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);g1_=np.maximum(V0[:,2]-(zt(V0[:,0],V0[:,1])-.014),(aw-.5)*.12);t=(J0['hip'][2]-V0[:,2])/kz;g2=np.where(aw<.3,np.minimum(t-.13,.70-t)*kz,-1);return np.maximum(g1_,g2)
    hp,hm=jskin(b,keep,(7600,2500,700));pp.append(hp);pp+=facebits(b);pp+=stdhands(b,(1500,520,160),1.0)
    # Bob
    dm=np.linalg.norm(J['eyF']-J['eyB'])/.616;ze=J['eyF'][2]-1.02*dm;B=bob2(b,hm,lambda f:ze-.006*(f>0)*smoothstep(1.8,1.,abs(f))+.016*smoothstep(2.0,3.1,abs(f)));x=bobmesh2(B);cutv=x;U=garm.unwrap(_seamback(x));hh,V2,U=wear.hem(x,x.V,U,x.boundary(),.004,.030);hh.V=V2;pp.append(P('bob',hh,U,2,_hw(hh,B),(2300,800,240),1.35));pp.append(hairsheet(6.));bs_=bobstr(B,250,5);pp.append(clumppart('strands',bs_,(8200,2300,420),N=bs_.A['N']))
    pp+=brillen(brilleoben(b,aviator(b),[(x.V,x.F),(hm.V,hm.F)]),aviator(b))
    # Korsett
    zbt=lambda x,y:zh+.098-.034*np.exp(-(y/.05)**2)*smoothstep(.0,.07,x);f=np.where((ta<.0)|(P0[:,2]<M['zs']-.04),np.minimum(zt(P0[:,0],P0[:,1])-P0[:,2],P0[:,2]-zbt(P0[:,0],P0[:,1])),-1);f=np.where((ta>.12),-1,f)
    cs,Vc,Uc=suitpart(b,S,f,.0030,1);z=cs.A['P0'][:,2];wz=M['zh']+.19;Vc=mt.lap(cs,Vc,.5,4,lock=np.isin(np.arange(len(Vc)),[a for l in cs.boundary() for a in l])*1.);ci=np.exp(-((z-wz)/.075)**2)*.055;cx=(J['hip'][0]+J['neck'][0])/2+.02;Vc[:,0]=cx+(Vc[:,0]-cx)*(1-ci*.8);Vc[:,1]*=1-ci;cs.V=Vc;L=wear.loops(cs);h2,V3,U3=wear.hem(cs,Vc,Uc,cs.boundary(),.0026,.010);h2.V=V3;pp.append(P('corset',h2,U3,3,h2.A['W'],(2600,900,280),1.05,zone=1))
    tb=[looptube(Vc,l,.0030) for l in L];pi=wlike(head.jn(*tb),cs,Vc);pp.append(P('piping',pi,head.fuv(pi),0,pi.A['W'],(620,180,50),.5,N=pi.A['N']))
    # Schnürung vorn
    bv=BV(Vc,cs.F);zc0=zbt(.1,0.)+.022;zc1=M['zb']-.006;zq=np.linspace(zc0,zc1,9);r=[];dz=J['shF'][2]-J0['shF'][2];ey=[];en=[];w0=.017
    onf=lambda y,z:bv.ray_cast((.6,y,z),(-1,0,0))
    zfin=np.interp(zq,[zh,M['zs']],[J['hip'][2],J['shF'][2]])
    for a in range(len(zq)):
        for s in(-1,1):
            q=onf(s*w0,zfin[a])
            if q[0] is not None: ey.append(np.array(q[0]));en.append(np.array(q[1]))
        if a<len(zq)-1:
            for s,lf in((1,.0022),(-1,.0040)):
                t=np.linspace(0,1,7);pt=[]
                for u in t:
                    q=onf(s*w0*(1-2*u),zfin[a]+(zfin[a+1]-zfin[a])*u)
                    if q[0] is not None: pt.append(np.array(q[0])+np.array(q[1])*(lf*np.sin(np.pi*u)+.0012))
                if len(pt)>4: r.append(head.tubeuv(np.array(pt),.0016,5))
    q=onf(0,zfin[-1]+.004);ct=np.array(q[0])
    for s in(-1,1):   # Schleife
        t=np.linspace(0,1,11);P_=ct+np.stack([.004+.010*np.sin(t*np.pi),s*.034*np.sin(t*np.pi)*(1-.15*t),.010*np.sin(t*2*np.pi)-.004*t],1);r.append(head.tubeuv(P_,.0017,5));t=np.linspace(0,1,8);P_=np.stack([np.full(8,.6),s*(.004+.020*t),ct[2]-.060*t],1);r.append(head.tubeuv(onsurf(bv,P_,.0026),.0016,5))
    la=wlike(head.jn(*r),cs,Vc);pp.append(P('lace',la,head.fuv(la),0,la.A['W'],(1300,260,40),.45,N=la.A['N']));dm_=wlike(domes(ey,en,.0036,.0014),cs,Vc);pp.append(P('eyelets',dm_,head.fuv(dm_),4,dm_.A['W'],(300,90,0),.6,N=dm_.A['N']))
    # Rock + Höschen darunter
    zt_=np.interp(zh+.100,[zh,M['zs']],[J['hip'][2],J['shF'][2]]);ta_=fld(S,'ta');bs=BV(S.A['P1'],[q for q in S.F if ta_[q].max()<0]);x0=J['hip'][0]+.012
    def rad(z):
        def f_(f):
            o=[]
            for a in f: d=np.array([np.cos(a),np.sin(a),0]);q=bs.ray_cast(tuple(np.array([x0,0,z])+d*.5),tuple(-d));o.append(.5-q[3] if q[0] is not None else .12)
            return g1(np.array(o),4,mode='wrap')
        return f_
    rows=9;ln=.225;sk=pleats(b,rad(zt_),zt_,ln,24,(.004,.105),.017,rows,x0=x0);nc=len(sk.V)//rows
    for r_ in range(rows):   # Hüfte freihalten
        z=zt_-ln*r_/(rows-1);R=rad(max(z,J['hip'][2]-.06))(np.arange(nc)/nc*2*np.pi)+.007;i=np.arange(r_*nc,(r_+1)*nc);d=sk.V[i,:2]-[x0,0];l=np.linalg.norm(d,axis=1);pl=(sk.V[i,2]*0+l);k=np.maximum(1,(R+.012*r_/(rows-1)*0)/np.maximum(l,1e-6));sk.V[i,:2]=[x0,0]+d*k[:,None]
    t=sk.A['t'][:,0];sd=smoothstep(-.05,.05,sk.V[:,1]);W=np.zeros((len(sk.V),rig.NB));k=.62*smoothstep(.0,1.,t);W[:,rig.FB['pelv']]=1-k-.16*t;W[:,rig.FB['cloth']]=.16*t;W[:,rig.FB['thF']]=k*(1-sd);W[:,rig.FB['thB']]=k*sd;sk.A['W']=W;US=garm.unwrap(sk);hs_,V4,U4=wear.hem(sk,sk.V,US,[min(sk.boundary(),key=lambda l:sk.V[l][:,2].mean())],.0018,.030);hs_.V=V4;pp.append(P('skirt',hs_,U4,3,hs_.A['W'],(3000,1100,340),.75,zone=2))
    bt=looptube(sk.V,min(sk.boundary(),key=lambda l:sk.V[l][:,2].mean()),.0021,5,n=sk.V[sk.A['t'][:,0]>.99].shape[0]);wlike(bt,sk,sk.V);pp.append(P('skhem',bt,head.fuv(bt),0,bt.A['W'],(900,300,90),.4,N=bt.A['N']))
    f=np.where(tl>-.95,np.minimum(.20-tl,zh+.115-P0[:,2]),zh+.115-P0[:,2]);pa,Vp,Up=suitpart(b,S,f,.0026,1,sm=2);pa.V=Vp;pp.append(P('panty',pa,Up,3,pa.A['W'],(620,220,70),.6,zone=2))
    # Nietengürtel
    zg=zt_-.004;R=rad(zg);a=np.arange(64)/64*2*np.pi;Rg=R(a)+.0105;C_=np.stack([x0+np.cos(a)*Rg,np.sin(a)*Rg,zg+.004-.012*np.cos(a)],1);be=head.tubeuv(C_,.0125,closed=True,up=np.stack([np.cos(a),np.sin(a),0*a],1),shape=[(-1,-.14),(1,-.14),(1,.14),(-1,.14)]);head.solid(be,'pelv');pp.append(P('belt',be,head.fuv(be),3,be.A['W'],(420,160,50),.8,N=be.A['N']))
    a2=np.arange(30)/30*2*np.pi+.02;R2=np.interp(a2,np.r_[a,2*np.pi],np.r_[Rg,Rg[0]])+.0016;st=domes(np.stack([x0+np.cos(a2)*R2,np.sin(a2)*R2,zg+.004-.012*np.cos(a2)],1),np.stack([np.cos(a2),np.sin(a2),0*a2],1),.0048,.0032,6);head.solid(st,'pelv');pp.append(P('studs',st,head.fuv(st),4,st.A['W'],(620,200,0),.5,N=st.A['N']))
    # Stiefel
    m,so,hl=boot(b,S,'F',.615);u=garm.unwrap(_bootseam(m));top=max(m.boundary(),key=lambda l:m.V[l][:,2].mean());hb,V5,U5=wear.hem(m,m.V,u,[top],.0026,.014);hb.V=V5;bp=P('bootF',hb,U5,3,hb.A['W'],(2100,760,240),.85,zone=4);pp+=[bp,mirpart(bp,'bootB')]
    W=np.zeros((len(so.V),rig.NB));k=smoothstep(-.02,.02,so.V[:,0]-J['toF'][0]);W[:,rig.FB['ftF']]=1-k;W[:,rig.FB['toF']]=k;so.A['W']=W;sp_=P('soleF',so,soleuv(so),3,W,(260,100,40),.5);head.solid(hl,'ftF');hp_=P('heelF',hl,boxuv(hl),3,hl.A['W'],(200,80,30),.5);pp+=[sp_,mirpart(sp_,'soleB'),hp_,mirpart(hp_,'heelB')]
    # Beinholster rechts, Armband
    for k_,(t0,t1) in enumerate(((.415,.455),(.525,.555))): hb,u=legband(b,S,'F',t0,t1,.0036);pp.append(P('strap%d'%k_,hb,u,3,hb.A['W'],(260,100,34),.8))
    bv2=BV(S.A['P1'],S.F);zz=J['hipF'][2]+(J['knF'][2]-J['hipF'][2])*.485;q=bv2.ray_cast((J['hipF'][0]+.01,-.5,zz),(0,1,0));o=np.array(q[0])+[0,-.016,0];ax=rig.nz(J['hipF']-J['knF']);Rm=np.stack([rig.nz(np.cross([0,1.,0],ax)),[0,1.,0],ax],1)
    ho_=[head.box((.050,.022,.105),o,Rm,.006),head.box((.030,.010,.030),o+[.0,-.013,-.028],Rm,.003)];ho_=head.solid(head.jn(*ho_),'thF');pp.append(P('holster',ho_,head.fuv(ho_),3,ho_.A['W'],(220,90,30),.7,N=ho_.A['N']))
    g=[head.box((.026,.017,.052),o+Rm@np.array([-.016,-.001,.066]),Rm@rig.rot([0,1,0],-.32),.004),head.box((.050,.018,.020),o+Rm@np.array([.004,-.001,.050]),Rm,.003)];g=head.solid(head.jn(*g),'thF');pp.append(P('gun',g,head.fuv(g),4,g.A['W'],(160,60,20),.6,N=g.A['N']))
    for q,t0,t1,n in(('F',1.70,1.90,'wrist'),('B',1.815,1.885,'wrist2')): wb,u=armband(b,S,q,t0,t1,.0036);pp.append(P(n,wb,u,3,wb.A['W'],(240,90,30),.8))
    return pp
def _seamback(x):
    fi=x.A['fi'];a=np.arctan2(fi[:,1],fi[:,0]);E=x.edges();v=x.A['v'][:,0];s=set()
    for i,j in E:
        if v[i]>1e-6 and v[j]>1e-6 and abs(a[i]-a[j])<1e-6 and any(abs(((a[i]-c+np.pi)%(2*np.pi))-np.pi)<.045 for c in(np.pi,1.15,-1.15)): s.add((i,j))
        elif (v[i]<1e-6 or v[j]<1e-6):
            k=j if v[i]<1e-6 else i
            if any(abs(((a[k]-c+np.pi)%(2*np.pi))-np.pi)<.045 for c in(np.pi,1.15,-1.15)): s.add((i,j))
    x.seam=s;return x
def bob2(b,hd,zend,face=.80,off=(.0016,.0135),part=-.30,nphi=84,nv=17,seed=2,inw=.010):
    """Bob mit Seitenscheitel und freier Stirn: Haare laufen vom Scheitel über die Seiten nach unten; offener Streifen, Scheitel verschweißt"""
    from scipy.ndimage import gaussian_filter as gf
    H=b.J['eyF'][2]+.012;c=np.array([b.J['neck'][0]+.010,0,H]);dm=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616;h2=nphi//2;a=np.linspace(face,np.pi,h2+1);a=(a[1:]+a[:-1])/2;a[0]=face;ph=np.r_[a,(-a)[::-1]];bv=BV(hd.V,hd.F);nt=13;rs=np.random.RandomState(seed)
    sp=lambda p,t:np.array([np.cos(p)*np.cos(t),np.sin(p)*np.cos(t),np.sin(t)]);A=sp(part,.445);C_=sp(np.pi+part*.3,1.22);sl=lambda p,q,t:(np.sin((1-t)*(w:=np.arccos(np.clip(p@q,-1,1))))*p+np.sin(t*w)*q)/np.sin(w)
    D=np.zeros((nphi,nt,3));O=np.zeros((nphi,nt))
    for i,p in enumerate(ph):
        u=np.clip((abs(p)-face)/(2.25-face),0,1);d0=sl(A,C_,min(u,.999));d1=sp(p,.02);fr=smoothstep(1.6,.80,abs(p))
        for j,t in enumerate(np.linspace(0,1,nt)):
            d=sl(d0,d1,t);d=d+np.array([-.06,0,.13])*fr*np.sin(t*np.pi)*.8;D[i,j]=d/np.linalg.norm(d);O[i,j]=off[0]+(off[1]-off[0])*np.sin(min(1,t*1.5)*np.pi/2)*(1-.35*fr*(1-t))
    R=np.zeros((nphi,nt))
    for i in range(nphi):
        for j in range(nt): q=bv.ray_cast(tuple(c+D[i,j]*.4),tuple(-D[i,j]));R[i,j]=.4-q[3] if q[0] is not None else .09
    R=gf(R,(2.2,.7),mode='nearest');R[:,0]=(R[:,0]+R[::-1,0])/2;P_=[];jt=gf(rs.randn(nphi),1.2,mode='nearest')*.010
    for i,p in enumerate(ph):
        q=c+D[i]*(R[i]+O[i])[:,None];w=q[-1].copy();z0=zend(p)+jt[i];h=np.linspace(0,1,10)[1:];dr=np.array([np.cos(p),np.sin(p),0]);q=np.r_[q,w-np.array([0,0,1.])*((w[2]-z0)*h)[:,None]-dr*((inw+.010*smoothstep(1.6,.80,abs(p)))*h**2)[:,None]+dr*(.006*np.sin(h*np.pi))[:,None]]
        s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];t=np.linspace(0,s[-1],nv);P_.append(np.stack([np.interp(t,s,q[:,k]) for k in range(3)],1))
    return dict(G=np.array(P_),f=ph,c=c,face=face,dm=dm)
def bobstr(B,n,seed,r=.0025,k=8):
    """feine Einzelsträhnen über der Schale, vom Scheitel bis über die Spitzen; vorn dichter, einzelne lösen sich"""
    import ravkit as rk
    G,f=B['G'],B['f'];rs=np.random.RandomState(seed);N,m,_=G.shape;Q=[];U=[];q0=np.linspace(0,1,m)
    for i in range(n):
        a=rs.rand()*(N-1);a=a if rs.rand()<.62 else (rs.rand()**1.5*N*.16 if rs.rand()<.5 else N-1-rs.rand()**1.5*N*.16);i0=int(a);t=a-i0;g=G[i0]*(1-t)+G[min(i0+1,N-1)]*t;q=np.linspace(rs.rand()*.10 if rs.rand()<.6 else rs.rand()*.5,1,k);p=np.stack([np.interp(q,q0,g[:,c]) for c in range(3)],1);o=p-B['c'];o[:,2]*=(p[:,2]>B['c'][2])*1.;o/=np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-9)
        w=np.linspace(0,1,k);e=min(a,N-1-a);p=p+o*(.0006+.0030*rs.rand()*np.sin(np.minimum(w*2,1)*np.pi/2)+(.0040*rs.rand()*w**2))[:,None];sd=np.cross(o,[0,0,1.]);p=p+sd*(rs.randn()*.007*w**1.5+rs.randn()*.0025*np.sin(w*5+rs.rand()*6))[:,None]
        if e<2.5: p[:,0]+=.006*rs.rand()*np.sin(w*np.pi)
        dn=p[-1]-p[-2];p[-1]+=dn/np.linalg.norm(dn)*(.016*rs.rand()-.002);Q.append(p);U.append(o[k//3])
    Q=np.array(Q);c=rk.tubes(Q,r*(1+rs.randn(n)*.2),3,seed=seed,wob=0.,flat=.45,up=np.array(U),prof=lambda t:np.interp(t,[0,.12,.7,.9,1],[.25,1,.95,.6,.06]),vr=(.03,.98));z=c.V[:,2];z0=B['c'][2]-.01;ang=np.arctan2(c.V[:,1],c.V[:,0]-B['c'][0]);kk=smoothstep(z0,z0-.14,z)*.75*smoothstep(1.0,1.5,np.abs(ang));W=np.zeros((len(c.V),rig.NB));W[:,2]=1-kk;W[:,rig.FB['hair']]=kk;c.A['W']=W;return c
def bobmesh2(B):
    G,f=B['G'],B['f'];n,m,_=G.shape;V=G.reshape(-1,3).copy();ln=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(G,axis=1),axis=2),1)],1);mp=np.arange(n*m)
    from scipy.spatial import cKDTree
    st=np.arange(n)*m
    for i in range(n):
        for k in range(i):
            if np.linalg.norm(V[st[i]]-V[mp[st[k]]])<.0012: mp[st[i]]=mp[st[k]];break
    F=[]
    for i in range(n-1):
        for j in range(m-1):
            q=[int(mp[x]) for x in(i*m+j,i*m+j+1,(i+1)*m+j+1,(i+1)*m+j)];q=[x for k,x in enumerate(q) if x!=q[k-1]];F.append(q)
    x=mt.M(V,F,{'s':ln.reshape(-1),'v':np.tile(np.arange(m)/(m-1),n),'fi':np.stack([np.cos(np.repeat(f,m)),np.sin(np.repeat(f,m))],1),'jp':np.zeros(n*m)});x.compact();nn=x.normals()
    if ((x.V-B['c'])*nn).sum()<0: x.F=[q[::-1] for q in x.F]
    return x
def _hw(m,B):
    """Haarspitzen schwingen über den Haar-Knochen"""
    z=m.V[:,2];z0=B['c'][2]-.01;k=smoothstep(z0,z0-.14,z)*.75*smoothstep(1.0,1.5,np.abs(np.arctan2(m.A['fi'][:,1],m.A['fi'][:,0])));W=np.zeros((len(m.V),rig.NB));W[:,2]=1-k;W[:,rig.FB['hair']]=k;m.A['W']=W;return W
def bobcards(B,n,seed,k=6,off=.0022,ext=.010,w=.0095):
    G,f=B['G'],B['f'];rs=np.random.RandomState(seed);N,m,_=G.shape;Q=[];No=[];v0=[]
    for i in range(n):
        a=rs.rand()*N;i0=int(a)%N;i1=(i0+1)%N;t=a-int(a)
        if np.linalg.norm(G[i0,-1]-G[i1,-1])>.03: t=round(t)
        g=G[i0]*(1-t)+G[i1]*t;s=.16+rs.rand()**.8*.52;q=np.linspace(s,1,k);p=np.stack([np.interp(q,np.linspace(0,1,m),g[:,c]) for c in range(3)],1);o=p-B['c'];o[:,2]*=(p[:,2]>B['c'][2])*1.;o/=np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-9);dn=p[-1]-p[-2];p=p+o*(off*(.6+rs.rand())*np.r_[.2,np.ones(k-1)])[:,None];p[-1]+=dn/np.linalg.norm(dn)*ext*rs.rand()+rs.randn(3)*.0015;Q.append(p);No.append(o);v0.append(s*.35)
    Q=np.array(Q);c=strips(Q,np.array(No),w*(1+rs.randn(n)*.2),seed,W=None,v0=np.zeros(n),two=False,tr=.45);z=c.V[:,2];z0=B['c'][2]-.01;ang=np.arctan2(c.V[:,1],c.V[:,0]-B['c'][0]);kk=smoothstep(z0,z0-.14,z)*.75*smoothstep(1.0,1.5,np.abs(ang));W=np.zeros((len(c.V),rig.NB));W[:,2]=1-kk;W[:,rig.FB['hair']]=kk;c.A['W']=W;return c
def _bootseam(m):
    """Naht hinten vom Schaft bis zur Sohle"""
    m.seam=set();import scipy.sparse as sp,scipy.sparse.csgraph as cg;V=m.V;e=np.array(list(m.edges()));cs_=m.A['cs'];fb=m.A['fb'][:,0];tl=fld(m,'tl');cost=np.linalg.norm(V[e[:,0]]-V[e[:,1]],axis=1)*(1+60*np.clip(cs_[e].mean(1)[:,0]+1,0,2)*(tl[e].mean(1)<1.95));G=sp.coo_matrix((cost,(e[:,0],e[:,1])),shape=(len(V),)*2).tocsr();G=G.maximum(G.T);L=m.boundary();top=max(L,key=lambda l:V[l][:,2].mean());a=min(top,key=lambda i:V[i,0]);bo=min(L,key=lambda l:V[l][:,2].mean());c_=min(bo,key=lambda i:V[i,0]);d,pr=cg.dijkstra(G,directed=False,indices=a,return_predecessors=True);c=c_
    while c!=a and c>=0: p=pr[c];m.seam.add((min(c,p),max(c,p)));c=p
    return m
import gesicht as gs
SK=gs.HAUT['jess']
def facepaint(c,nm): 
    stdpaint(c,nm,SK,gs.AUGE['jess'],dict(base=SK['base'],red=.35,nailc='#d8407f',nailk=.9,body=1.),teeth='#efe6d6')
def goldrim(c,nm,col=(.88,.66,.28)): i=c.sel(nm['rim']);c.col[i]=col;c.rough[i]=.2
def tats(c,nm,b):
    k=nm['head'];J=b.J;a,e=J['shF'],J['elF'];ax=rig.nz(a-e);L=np.linalg.norm(a-e);C=lambda i:c.attr(k,'V0',i)
    paint.decal(c,'orn',k,lambda i:-c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(c.P[i][:,0]<.0)&(c.P[i][:,1]<-.02)&(c.P[i][:,1]>-.128)&(c.P[i][:,2]>J['shF'][2]-.11)&(c.P[i][:,2]<J['shF'][2]+.03),.076,J['shF'][2]-.040,.072,.088)
    paint.decal(c,'tttI',k,lambda i:c.P[i][:,0]-(a[0]+(e[0]-a[0])*.40)+(c.P[i]-a)@ax*0,lambda i:(c.P[i]-a)@ax,lambda i:((c.P[i]-a)@-ax>.02)&((c.P[i]-a)@-ax<L*.8)&(c.P[i][:,1]<a[1]+(e[1]-a[1])*np.clip(((c.P[i]-a)@-ax)/L,0,1)-.012),0.,-L*.42,.062,.062)
def latex(c,k,col='#121216',seed=1,var=.10,rough=.17):
    i=paint.cloth(c,k,col,rough=rough,var=var,seed=seed);p=c.P[i];w=fbm(p*[1,1,.6],24,3,seed+3);c.h[i]+=(w-.5)*.0016;c.rough[i]+=(fbm(p,46,2,seed+5)-.5)*.10;return i
def paintf(c,nm):
    b=BODY;J0,J=b.J0,b.J;facepaint(c,nm);tats(c,nm,b);paint.hair(c,nm['_haar'],'#b48d58','#dcbd86','#f3e2ba',rootfade=.22);i,a_,s_,v_=paintshell(c,nm['bob'],'#b08c5a','#dcbd84','#f4e2b8',2);ex=ss(.93,.80,np.abs(a_));n_=.6*noise(np.stack([np.cos(a_)*95,np.sin(a_)*95,s_*9],1),1.,41)+.4*noise(np.stack([np.cos(a_)*260,np.sin(a_)*260,s_*12],1),1.,42);c.alpha[i]=np.minimum(c.alpha[i],ss(.02,.16,n_-.72*ex+.10));lens(c,nm['lensF']);goldrim(c,nm)
    k=nm['corset'];i=latex(c,k,'#131318',rough=.20);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];a=np.arctan2(p[:,1],p[:,0]-J0['hip'][0]-.02);pk=srgb('#ff3d9a')
    for a0 in(.42,.95,1.45,1.95,2.5): d=(np.abs(a)-a0)*.125;c.h[i]+=ss(.0050,.0030,np.abs(d))*.0011;paint.seamline(c,i,np.abs(np.abs(d)-.0052),.0008);paint.stitch(c,i,np.abs(d),p[:,2],off=.0040,col='#4a4a58',k=.6)
    d=np.abs(p[:,1]);fr=(fb>0);pl=ss(.0275,.0265,d)*fr;c.col[i]=mix(c.col[i],srgb('#26262e'),pl*.8);c.h[i]+=pl*.0007;gp=ss(.0085,.0075,d)*fr;c.col[i]=mix(c.col[i],srgb('#050507'),gp);c.h[i]-=gp*.0016;paint.seamline(c,i,np.where(fr,d-.0270,9),.0008)
    paint.decal(c,'seal',k,lambda i:c.P[i][:,0],lambda i:c.P[i][:,2],lambda i:(c.P[i][:,1]<-.05),.045,J['hip'][2]+.215,.082,.096)
    for n in('piping','lace','skhem'): i=paint.cloth(c,nm[n],'#ff3d9a',rough=.42,var=.10);c.col[i]*=(.86+.24*noise(c.P[i],300,2))[:,None]
    i=c.sel(nm['eyelets']);c.col[i]=[.86,.84,.86];c.rough[i]=.22
    k=nm['skirt'];i=latex(c,k,'#121217',rough=.16,seed=4);pl=c.attr(k,'pl',i)[:,0];t=c.attr(k,'t',i)[:,0];lip=c.attr(k,'lip',i)[:,0];c.col[i]*=(.80+.35*ss(.0,.6,pl)*ss(1.,.8,pl))[:,None];c.col[i]=mix(c.col[i],srgb('#0b0b0e'),lip*.8);i=latex(c,nm['panty'],'#0e0e12',rough=.24,seed=6)
    i=leather(c,nm['belt'],'#1a1a1f',rough=.35);i=c.sel(nm['studs']);c.col[i]=[.82,.82,.86];c.rough[i]=.2
    k=nm['bootF'];i=latex(c,k,'#111116',rough=.15,seed=8);p=c.P[i];tl=c.attr(k,'tl',i)[:,0];cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0]);lip=c.attr(k,'lip',i)[:,0];cr=ss(.24,.05,np.abs(tl-1.95))+.55*ss(.22,.05,np.abs(tl-1.02));wv=np.sin(tl*150+np.sin(an*2)*2.4+fbm(p,20,2,4)*5);c.h[i]+=wv*.0010*cr*(np.cos(an)*.5+.6);zd=np.abs(((an-np.pi/2+np.pi)%(2*np.pi))-np.pi)*.045;on=(tl>.7)*(tl<1.9);paint.seamline(c,i,np.where(on>0,np.abs(zd-.0040),9),.0010);tk=ss(.0022,.0015,zd)*on;zg=(p[:,2]/.0045)%1;c.col[i]=mix(c.col[i],srgb('#b9b9c2')*(.5+.6*(zg>.5))[:,None],tk*.9);c.rough[i]=np.where(tk>.5,.3,c.rough[i]);paint.seamline(c,i,np.where(tl<.9,(tl-.655)*.39,9),.0011);c.col[i]=mix(c.col[i],srgb('#ff3d9a'),ss(.0020,.0010,np.abs((tl-.640)*.39))*.0)
    i=latex(c,nm['soleF'],'#0c0c10',rough=.3);p=c.P[i];c.col[i]=mix(c.col[i],pk,ss(.0016,.0008,np.abs(p[:,2]-.0095))*.85);i=latex(c,nm['heelF'],'#101015',rough=.14)
    for n in('strap0','strap1','holster','wrist','wrist2'): i=leather(c,nm[n],'#19191e',rough=.36);p=c.P[i];paint.seamline(c,i,np.where(np.abs(p[:,2]-c.P[i][:,2].mean())<9,9,9))
    i=c.sel(nm['gun']);c.col[i]=[.20,.20,.23];c.rough[i]=.34
BODY=None
def groups(nm):   # Haare schatten nicht auf Stirn und Ansatz
    N=[k for k,n in enumerate(nm) if n.endswith('_n')];A=[k for k in range(len(nm)) if k not in N];h=nm.index('head');H=[k for k in A if nm[k] in('bob','strands','lensF','lensB','rim')];return [([k for k in A if k!=h],A),([h],[k for k in A if k not in H]),(N,A)]
def make(S='1536'):
    global BODY
    blu.reset();b=BODY=body();fig.make(N_,zones(parts(b),dict(piping=5,lace=5,skhem=5)),paintf,b,int(S),groups=groups)
