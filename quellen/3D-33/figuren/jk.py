# Jess-Baukasten: Körper, Haut mit Ausschnitten, Bob, Dutt, Korsett, Faltenrock, Stiefel, Netzstrümpfe
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,paint
from kit import *
from scipy.ndimage import gaussian_filter1d as g1
def jbody(heel=0.,sole=.022,H=78.,arm=None):
    k=dict(arm=arm) if arm else {}
    return rig.Body(dict(gender=0.,age=.50,muscle=.50,weight=.40,height=.56,proportions=.82,cup=.66,firm=.85),{'torso/measure-waist-circ':-.25,'hip/hip-scale-horiz':.12,'breast/nipple-size':-1.,'breast/nipple-point':-1.,'nose/nose-scale-horiz':-.25,'nose/nose-scale-vert':-.12,'nose/nose-point':.15,'chin/chin-width':-.25,'chin/chin-jaw-drop':-.1,'cheek/*-cheek-bones':.35,'eyes/*-eye-scale':.30,'eyes/*-eye-height2':.35,'mouth/mouth-upperlip-volume':.45,'mouth/mouth-lowerlip-volume':.45,'head/head-oval':.3},1.69,H,sole=sole,heel=heel,face=__import__('gesicht').form('jess'),post=lambda v:grow(v,1.11,1.06,1.0),**k)
def marks(b,S):
    """Höhen in Startpose: Taille, Brustspitze"""
    V=S.V;J=b.J0;t=(fld(S,'ta')<0)&(V[:,2]>J['hip'][2]+.18)&(V[:,2]<J['shF'][2]-.03)&(np.abs(V[:,1])>.03)&(np.abs(V[:,1])<.14);i=np.nonzero(t)[0];a=i[np.argmax(V[i,0])];return dict(zb=V[a,2],yb=abs(V[a,1]),xb=V[a,0],zh=J['hip'][2],zs=J['shF'][2],zn=J['neck'][2])
def jskin(b,keep,tri,k2=.62,dens=1.55,lvl=1,name='head',hands_=True):
    """Kopf + sichtbare Körperhaut als ein Teil. keep(V0,C,V,isl)->Skalar >0 behalten (Startpose V0). Rückgabe (Teil, Netz)"""
    sel=[0,2];b2=type('B',(),{})();b2.V=b.V;b2.W=np.c_[b.W,b.V0,np.zeros(len(b.V))]
    m=head.skin(b2,sel,lvl,pre=lambda C,V:C[:,1]>-9);X=m.A['W'];m.A['W']=X[:,:rig.NB];m.A['V0']=X[:,rig.NB:rig.NB+3]
    # Insel je Feld (Kopf/Körper) über UV-Zusammenhang
    import scipy.sparse as sp,scipy.sparse.csgraph as cg
    I=[];J_=[]
    for f in m.F:
        for x,y in zip(f,f[1:]+f[:1]): I.append(x);J_.append(y)
    l=cg.connected_components(sp.coo_matrix((np.ones(len(I)),(I,J_)),shape=(len(m.V),)*2),directed=False)[1];C=m.A['C'];top=l[np.argmax(C[:,1])];body=(l!=top)
    m.A['u0']=m.A['uv']/m.uvk;uv=m.A['uv'].copy();uv[body]*=k2;m.A['uv']=uv;m.A['bd']=body[:,None]*1.;uk=m.uvk
    g=keep(m.A['V0'],C,m.V,m)
    if hands_:
        aw_=m.A['W'][:,[rig.FB[x+q] for q in'FB' for x in('fa','ftw','hd','f1','f2','tm')]].sum(1)
        for q,s in(('F',-1),('B',1)): w,e=b.J['wr'+q],b.J['el'+q];d=rig.nz(w-e);g=np.where((np.sign(C[:,0])==s)&(aw_>.5)&(((m.V-w)**2).sum(1)<.09),np.minimum(g,-((m.V-w)@d+.036)),g)
    m=mt.cut(m,g,keep=1);m.uvk=uk
    # nur zusammenhängende Teile ab 40 Feldern
    p=P(name,m,head.fuv(m),1,m.A['W'],tri,dens,N=m.A['N']/np.maximum(np.linalg.norm(m.A['N'],axis=1,keepdims=True),1e-9));p.uvk=uk;return p,m
def facebits(b):
    pp=[];mo=head.skin(b,[1],0);p=P('mouth',mo,head.fuv(mo),1,mo.A['W'],(160,40,4),.35,N=mo.A['N']);p.uvk=mo.uvk;pp.append(p)
    e=head.eyes(b);pp+=[P('eyeF',e[0],head.fuv(e[0]),5,e[0].A['W'],(160,48,12),4.2),P('eyeB',e[1],head.fuv(e[1]),5,e[1].A['W'],(160,48,12),4.2,stack='eyeF')]
    for x,n in zip(head.teeth(b),('tu','tl','tg')): pp.append(P(n,x,head.fuv(x),3 if n!='tg' else 0,x.A['W'],(260,60,8) if n!='tg' else (60,16,4),1.5 if n!='tg' else .5,N=x.A['N']))
    return pp
def strips(Q,No,w,seed=0,cols=(4,8),size=(.012,.05),taper=.75,W=None,bone='head',v0=None,nb=.5,two=True,tr=1.):
    """Haarstreifen entlang vorgegebener Wege Q (n×k×3), Normalen No (n×k×3), Breite w (halb, n); v0: Anfang im Strähnenbild je Streifen"""
    rs=np.random.RandomState(seed);n,k,_=Q.shape;w=np.broadcast_to(np.asarray(w,float),(n,));V=[];N=[];U=[];AL=[];F=[];CI=[];T=np.gradient(Q,axis=1);T/=np.maximum(np.linalg.norm(T,axis=2,keepdims=True),1e-9);ts=np.linspace(0,1,k);a=0;WW=[]
    for i in range(n):
        c=rs.randint(*cols);fl=rs.rand()<.5;o=0 if v0 is None else v0[i]
        for j in range(k):
            u=No[i,j]-T[i,j]*(No[i,j]@T[i,j]);u/=max(np.linalg.norm(u),1e-9);s=np.cross(T[i,j],u);r=w[i]*(1-(1-taper)*ts[j])*(tr+(1-tr)*min(1.,ts[j]*4))
            for q in(-1,1): V.append(Q[i,j]+s*q*r);nn=u+s*q*.35;N.append(nn/np.linalg.norm(nn));AL.append(ts[j]);x=(c+((q+1)/2*.96+.02 if not fl else (1-q)/2*.96+.02))*size[0];U.append([x,(o+(1-o)*ts[j])*size[1]*.985+.0002])
        for j in range(k-1): q=[a+2*j,a+2*j+1,a+2*j+3,a+2*j+2];F.append(q);CI.append(i);(F.append(q[::-1]),CI.append(i)) if two else None
        a+=2*k
    if not two:
        V_=np.array(V);N_=np.array(N);Q_=np.array(F);nn=np.cross(V_[Q_[:,1]]-V_[Q_[:,0]],V_[Q_[:,3]]-V_[Q_[:,0]]);fl_=(nn*N_[Q_].mean(1)).sum(1)<0;F=[q[::-1] if x else q for q,x in zip(F,fl_)]
    m=mt.M(np.array(V),F,{'along':np.array(AL),'N':np.array(N),'uv':np.array(U)})
    if W is None: W=np.zeros((len(V),rig.NB));W[:,rig.FB[bone]]=1
    m.A['W']=W;U=np.array(U);m.cuv=[U[f] for f in F];m.ci=np.array(CI);return m
def bob(b,hd,zend,face=.98,off=(.010,.016),fr=None,nphi=72,nv=17,seed=2,inw=.012,back=.0):
    """glatter Bob: Schale vom Scheitel über den Kopf bis zend(phi); |phi|<face: Pony bis zur Braue. Rückgabe (Schale mit Saum, UV, Wegefeld G nphi×nv×3)"""
    H=b.J['eyF'][2]+.012;dm=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616;c=np.array([b.J['neck'][0]+.010,0,H]);f=(np.arange(nphi)+.5)/nphi*2*np.pi-np.pi;bv=BV(hd.V,hd.F);nt=11;G=np.zeros((nphi,nv,3));from scipy.ndimage import gaussian_filter as gf
    T=np.linspace(np.pi/2,0.02,nt);R=np.zeros((nphi,nt))
    for i in range(nphi):
        for j in range(nt):
            d=np.array([np.cos(f[i])*np.cos(T[j]),np.sin(f[i])*np.cos(T[j]),np.sin(T[j])]);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));R[i,j]=.4-q[3] if q[0] is not None else .09
    R=gf(np.concatenate([R[-10:],R,R[:10]]),(3.,.8),mode='nearest')[10:-10];R[:,0]=R[:,0].mean();af=np.abs(f);side=smoothstep(face-.05,face+.35,af);O=off[0]+(off[1]-off[0])*np.sin(np.linspace(0,1,nt)*np.pi/2)[None]*(.35+.65*side[:,None])
    zf=b.J['eyF'][2]+.215*dm if fr is None else fr;ze=np.where(af<face,zf,zend(f)) ;
    P_=[]
    for i in range(nphi):
        d=np.stack([np.cos(f[i])*np.cos(T),np.sin(f[i])*np.cos(T),np.sin(T)],1);p=c+d*(R[i]+O[i])[:,None]
        z0=ze[i];w=p[-1].copy();dr=np.array([np.cos(f[i]),np.sin(f[i]),0]);
        if z0<w[2]:   # gerade nach unten, Spitzen leicht nach innen
            h=np.linspace(0,1,10)[1:];dz=w[2]-z0;p=np.r_[p,w-np.array([0,0,1.])*(dz*h)[:,None]-dr*(inw*h**2)[:,None]]
        else: k=np.argmax(p[:,2]<z0);t=(p[k-1,2]-z0)/max(p[k-1,2]-p[k,2],1e-9);p=np.r_[p[:k],[p[k-1]+(p[k]-p[k-1])*t]]
        s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];q=np.linspace(0,s[-1],nv);P_.append(np.stack([np.interp(q,s,p[:,a]) for a in range(3)],1))
    G=np.array(P_);return dict(G=G,f=f,c=c,face=face,dm=dm)
def bobmesh(B,cutface=True,th=.004,depth=.022):
    """Schalennetz aus dem Wegefeld; Gesichtsöffnung zwischen Pony und Seiten bleibt offen"""
    G,f=B['G'],B['f'];n,m,_=G.shape;V=G.reshape(-1,3);F=[];ln=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(G,axis=1),axis=2),1)],1);jump=np.abs(np.diff(np.r_[ln[:,-1],ln[:1,-1]]))>.05
    for i in range(n):
        i2=(i+1)%n
        for j in range(m-1):
            if j==0: F.append([i*m,i*m+1,i2*m+1])
            elif not jump[i] or True: F.append([i*m+j,i*m+j+1,i2*m+j+1,i2*m+j])
    A={'s':ln.reshape(-1),'v':np.tile(np.arange(m)/(m-1),n),'fi':np.stack([np.cos(np.repeat(f,m)),np.sin(np.repeat(f,m))],1),'jp':np.repeat((jump|np.roll(jump,1)).astype(float),m)}
    # Scheitelpunkte verschmelzen
    top=[i*m for i in range(n)];mp=np.arange(n*m);mp[top]=0;F=[[int(mp[a]) for a in q] for q in F];x=mt.M(V,F,A);x.V[0]=G[:,0].mean(0);x.compact()
    nn=x.normals()
    if ((x.V-B['c'])*nn).sum()<0: x.F=[q[::-1] for q in x.F]
    return x
def boot(b,S,q,t0,off=.0038,toe=.022,narrow=.40,plat=.014,lvl=1,hs=.0085):
    """Overknee-Stiefel mit Absatz: Schaft + Fuß aus einem Stück, spitze Kappe, Plateau, Absatz. Rückgabe (Schaft-Netz, UV), Sohle, Absatz"""
    sd=-1 if q=='F' else 1;m=mt.cut(S,np.where(fld(S,'sd')*sd>0,fld(S,'tl'),-1)-t0,keep=1);m.V=m.A['P1'].copy();m,_=mt.subdiv(m,lvl);tl=fld(m,'tl');V=m.V;x0,x1=V[tl>1.9][:,0].min(),V[:,0].max();L=x1-x0;tx=(V[:,0]-x0)/L*(tl>1.88);N=m.normals();V=V+N*(off+.0010*smoothstep(1.9,2.1,tl)+.0012*smoothstep(t0+.06,t0,tl))[:,None]
    ft=smoothstep(1.92,2.05,tl);V=V*(1-ft[:,None])+mt.lap(m,V,.5,8)*ft[:,None];k=smoothstep(.60,1.,(V[:,0]-x0)/L)*ft;yc=b.J['to'+q][1]*1.;V[:,1]=yc+(V[:,1]-yc)*(1-narrow*k**1.4);V[:,0]+=toe*k**1.5;zt=plat+.022;V[:,2]=np.where(k>0,V[:,2]*(1-.35*k)+zt*.35*k,V[:,2]);V=mt.lap(m,V,.5,3,lock=1-ft);fl=smoothstep(.50,.62,(V[:,0]-x0)/L)*ft;zl=plat-.001;V[:,2]=np.where((V[:,2]<zl+.007)&(fl>.3),zl,np.maximum(V[:,2],zl));m.V=V
    # Plateau vorn
    P2=V[(fl>.5)&(V[:,2]<zl+.012)][:,:2];so,_=shoe.sole(mt.M(np.c_[P2,np.full(len(P2),.0)],[]),h=plat,flare=.0016,n=36,toe_spring=.004);head_=None
    # Absatz
    hb=V[(tl>1.9)&(V[:,0]<x0+.075)];zb=hb[:,2].min();cy=hb[:,1].mean();cx=x0+.030;up=[]
    R=[]
    for z,rx,ry,dx in((zb+.018,.034,.030,.006),(zb+.004,.031,.027,.004),(zb*.72,.019,.017,.0),(zb*.40,.0125,.0120,.0),(.006,.0100,.0100,.001),(.0,.0105,.0105,.001)): a=np.arange(18)/18*2*np.pi;R.append(np.stack([cx+dx+rx*np.cos(a)*np.where(np.cos(a)>0,.72,1.),cy+ry*np.sin(a),np.full(18,z)],1))
    hl=shoe.loft(R[::-1],True,True,False);nn=hl.normals()
    if ((hl.V-hl.V.mean(0))*nn).sum()<0: hl.F=[f[::-1] for f in hl.F]
    bot=(V[:,2]<zl+.0004);rim=set(a for f in m.F if not all(bot[x] for x in f) for a in f);m.F=[f for f in m.F if not all(bot[x] for x in f) or any(x in rim for x in f)];m.compact();return m,so,hl
def pleats(b,h0,zt,ln=.235,n=26,flare=(.022,.105),amp=.017,rows=9,seed=1,sag=.0,x0=0.):
    """Faltenrock: Ring auf Höhe zt um den Körper (h0 = Ringfunktion phi->Radiuspunkt), Falten als Zickzack"""
    per=6;nc=n*per;f=np.arange(nc)/nc*2*np.pi;base=h0(f);d=np.stack([np.cos(f),np.sin(f)],1);V=[];tri=np.array([0,.55,1.,.92,.35,.02])
    for r in range(rows):
        t=r/(rows-1);w=np.tile(tri,n)-.5;R=base+flare[0]*np.sin(min(1,t*3)*np.pi/2)*1.+(flare[1]-flare[0])*t**1.05+amp*(.12+.88*t)*w+sag*0;tw=(.10*np.pi*2/n)*0;V.append(np.c_[d*R[:,None]+[x0,0],np.full(nc,zt-ln*t+.006*np.cos(f*2+.6)*t)])
    V=np.concatenate(V);F=[[r*nc+i,r*nc+(i+1)%nc,(r+1)*nc+(i+1)%nc,(r+1)*nc+i] for r in range(rows-1) for i in range(nc)];m=mt.M(V,F,{'t':np.repeat(np.arange(rows)/(rows-1),nc),'fi':np.tile(np.stack([np.cos(f),np.sin(f)],1),(rows,1)),'pl':np.tile(np.tile(np.arange(per)/per,n),rows)});N=m.normals()
    if ((V[:,:2]-[x0,0])*N[:,:2]).sum()<0: m.F=[q[::-1] for q in m.F]
    m.seam={(r*nc,(r+1)*nc) for r in range(rows-1)};return m
def wlike(m,h,V):
    """Gewichte vom nächstgelegenen Punkt eines fertigen Teils"""
    from scipy.spatial import cKDTree
    d,i=cKDTree(V).query(m.V,k=3);w=1/np.maximum(d,1e-5);w/=w.sum(1,keepdims=True);m.A['W']=(h.A['W'][i]*w[...,None]).sum(1);return m
def mirpart(p,name):
    """linkes Gegenstück mit gleicher UV"""
    m=head.mirror(p.m);r=P(name,m,[np.asarray(u)[::-1] for u in p.uv],p.cls,m.A['W'],p.tri,p.dens,zone=p.zone,N=None if p.N is None else p.N*[1,-1,1],stack=p.name)
    if hasattr(p,'uvk'): r.uvk=p.uvk
    return r
def looptube(V,l,r,seg=6,n=None,off=None):
    from scipy.interpolate import interp1d
    Q=V[list(l)];s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.r_[Q,Q[:1]],axis=0),axis=1))];n=n or int(s[-1]/.010);Q=interp1d(s,np.r_[Q,Q[:1]],axis=0)(np.linspace(0,s[-1],n,endpoint=False));Q=g1(Q,1.2,axis=0,mode='wrap')
    if off is not None: Q=Q+off
    return head.tubeuv(Q,r,seg,closed=True)
def domes(P_,N_,r=.004,h=.0025,seg=7):
    return head.jn(*[head.lathe([(0,h),(r*.7,h*.75),(r,0),(r,-.001)][::-1],seg,p,n,(0,0,1) if abs(n[2])<.9 else (1,0,0)) for p,n in zip(P_,N_)])
def legband(b,S,q,t0,t1,off=.003,lvl=1,mx=.0022):
    """Band um Bein (q F/B) zwischen tl t0..t1 mit Dicke"""
    s=-1 if q=='F' else 1;m,V1,u=suitpart(b,S,[lambda m:np.where(fld(m,'sd')*s>0,fld(m,'tl')-t0,-1),lambda m:t1-fld(m,'tl')],off,lvl);m.V=V1;hm,V2,u2=wear.hem(m,V1,u,m.boundary(),mx,.004);hm.V=V2;return hm,u2
def armband(b,S,q,t0,t1,off=.003,lvl=1,mx=.0022):
    s=-1 if q=='F' else 1;m,V1,u=suitpart(b,S,[lambda m:np.where(fld(m,'sd')*s>0,fld(m,'ta')-t0,-1),lambda m:t1-fld(m,'ta')],off,lvl);m.V=V1;hm,V2,u2=wear.hem(m,V1,u,m.boundary(),mx,.004);hm.V=V2;return hm,u2
def paintshell(c,k,root,mid,tip,seed=0,fine=1.):
    """glatte Haarschale: Strähnen entlang der Wuchsrichtung (Attribute fi, s, v), ausgefranste Spitzen über Alpha"""
    i=c.sel(k);fi=c.attr(k,'fi',i);a=np.arctan2(fi[:,1],fi[:,0]);s=c.attr(k,'s',i)[:,0];v=c.attr(k,'v',i)[:,0];p=np.stack([np.cos(a)*30*fine,np.sin(a)*30*fine,s*7],1);n1=fbm(p,1.,3,seed+1);n2=noise(np.stack([np.cos(a)*150*fine,np.sin(a)*150*fine,s*10],1),1.,seed+2);n3=noise(np.stack([np.cos(a)*420*fine,np.sin(a)*420*fine,s*12],1),1.,seed+3);kr=ss(.012,.060,s);n1=.5+(n1-.5)*(.5+.5*kr);n2=.5+(n2-.5)*kr;n3=.5+(n3-.5)*ss(.03,.10,s);n=.45*n1+.33*n2+.22*n3
    r,m_,t=[srgb(h)*np.ones((len(i),1)) for h in(root,mid,tip)];col=mix(mix(r,m_,ss(.02,.35,v)),t,ss(.40,1.,v));col=col*(.74+.50*(.25*n1+.45*n2+.30*n3))[:,None];c.col[i]=np.clip(col,0,1);c.rough[i]=.40;c.h[i]=(n2-.5)*.0010+(n3-.5)*.0006+(n1-.5)*.0012;lip=c.attr(k,'lip',i)[:,0] if 'lip' in c.parts[k].m.A else 0*v
    c.aox[i]*=(1-.45*lip)*(.80+.2*n);fr=ss(1.05,.85,np.abs(a));e=ss(.955-.035*fr,1.+.02*fr,v+.03*(n2-.5)+.03*(n3-.5));c.alpha[i]=np.where(lip>.35,ss(.62,.40,n2*.5+n3*.5+.25*fr-.1),1-e*ss(.38-.02*fr,.62,n3*(.6+.28*fr)+n2*(.4-.28*fr)));c.col[i]*=(1-.35*lip)[:,None];return i,a,s,v
def lens(c,k,cols=('#2a1040','#8a4fd0','#e7b8ff','#1a0b2c')):
    i=c.sel(k);U=c.uv0(k,i);u,v=U[:,0]/.03,U[:,1]/.026;g=np.clip(v*.5+.5,0,1);o=np.ones((len(i),1));col=mix(srgb(cols[0])*o,srgb(cols[1])*o,g);col=mix(col,srgb(cols[2])*o,np.exp(-((v-.62+u*.25)/.20)**2)*.6);col=mix(col,srgb(cols[3])*o,ss(-.05,-.35,v+.12*np.sin(u*5))*.55);col=mix(col,o*[1.,1,1],(np.exp(-(((u-v*.55+.42)/.10)**2))+.6*np.exp(-(((u-v*.55+.18)/.045)**2)))*.55*ss(-.8,.2,v));col[U[:,0]>.05]=[.03,.03,.05];c.col[i]=col;c.rough[i]=.06

def brilleoben(b,av,surf,th=.98,gap=.0020,dn=0.):
    """Brille ins Haar geschoben: um den Drehpunkt über den Ohren kippen und vorn auf die Haare setzen. surf = [(V,F)…]"""
    p0=np.array([b.J['neck'][0]+.018,0,(b.J['eyF'][2]+b.J['eyB'][2])/2+.012]);c,s=np.cos(th),np.sin(th);R=np.array([[c,0,-s],[0,1,0],[s,0,c]]);d=np.array([c,0,s]);bv=[BV(V,F) for V,F in surf];mv=-9.
    for n,m in av:
        m.V=(m.V-p0)@R.T+p0;m.A['N']=m.A['N']@R.T
    P_=np.concatenate([m.V for n,m in av if n!='rim']);
    for p in P_[::3]:
        for q in bv:
            h=q.ray_cast(tuple(p+d*.35),tuple(-d))
            if h[0] is not None: mv=max(mv,.35-h[3])
    for n,m in av: m.V=m.V+d*(mv+gap)+np.array([0,0,dn])
    return av
