# JESS C: Club-Outfits als wechselbare Teile (k_…): Neon mit Fluffies, Latex-Anzug mit Gurten und Flügeln, Punk mit Karorock. Farben kommen aus dem Spiel (Zonen)
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from copkit import Surf,frame,zp
from jk import *
import c_jess as cj,c_jessA as cA,c_rave as cr,ravkit as rk
N_='jessC'
Z=dict(top=1,hot=2,mini=3,boot=4,hair=5,fluff=6,neon=7,suit=8,acc=9)
GR='#808080'
def body(): return cj.body()
LOCK=lambda h:np.isin(np.arange(len(h.V)),[a for l in h.boundary() for a in l])*1.
def nk(M):
    """Oberteil: runder Ausschnitt, schmale Träger, gerader Rücken"""
    def f(x,y,z):
        a=np.abs(y);fr=smoothstep(.02,.07,x);zc=(M['zb']+.036+4.0*a*a)*fr+(M['zb']+.020+2.4*a*a)*(1-fr);A=np.minimum(zc-z,.03);zc9=(M['zb']+.036+4.0*.0081)*fr+(M['zb']+.020+2.4*.0081)*(1-fr);A=np.minimum(A,np.where(a>.084,zc9+.006-1.05*np.maximum(a-.090,0)-z,.03));st=.0108-np.abs(a-(.078+.10*np.maximum(z-M['zs']+.02,0)));B=np.where(z>M['zb']+.010,st,-1);k=.022;h_=np.clip(.5+.5*(A-B)/k,0,1);return np.where(z>M['zb']+.010,B*(1-h_)+A*h_+k*h_*(1-h_),A)
    return f
CHZ=.030
def csplit(b,V):
    c=b.J['neck'];d=V[:,:2]-[c[0]+.018,0];return V[:,2]-(c[2]+CHZ-.28*.05*d[:,0]/np.maximum(np.linalg.norm(d,axis=1),1e-6))
def neckband(b,hd,z,w,th,tilt=.28,n=40):
    """Halsband: Ring liegt auf der Halshaut auf"""
    c=b.J['neck'];bv=BV(hd.V,hd.F);a=np.linspace(0,2*np.pi,n,endpoint=False);r=np.zeros(n);d=np.stack([np.cos(a),np.sin(a),0*a],1);cz=z-tilt*.05*np.cos(a)
    for i in range(n):
        q=bv.ray_cast(tuple(np.array([c[0]+.018,0,cz[i]])+d[i]*.3),tuple(-d[i]));r[i]=.3-q[3] if q[0] is not None else np.nan
    m=np.isnan(r);r[m]=np.interp(np.nonzero(m)[0],np.nonzero(~m)[0],r[~m]);r=g1(r,1.2,mode='wrap')+th*.5+.0010;P_=np.array([c[0]+.018,0,0])+d*r[:,None]+np.c_[0*a,0*a,cz];return head.solid(head.tubeuv(P_,w,closed=True,up=d,shape=[(-1,-th/w*.5),(1,-th/w*.5),(1,th/w*.5),(-1,th/w*.5)]),'neck' if 'neck' in rig.FB else 'torso'),P_,d
def fluffy(b,q='F',seed=3):
    """Fluffies: Fellstulpe vom Wadenansatz bis über den Fuß, unten weit"""
    kn,an,to=b.J['kn'+q],b.J['an'+q],b.J['to'+q];rs=np.random.RandomState(seed);ks=np.linspace(0,1,10);z=np.interp(ks,[0,1],[.385,.022]);ax=np.stack([np.interp(z,[.022,.125,.537],[an[0]+.018,an[0]+.004,kn[0]]),np.interp(z,[.022,.125,.537],[an[1],an[1],kn[1]]),z],1)
    R=np.interp(ks,[0,.12,.35,.7,.92,1],[.067,.072,.082,.104,.116,.106]);ex=np.interp(ks,[0,.6,1],[1.,1.06,1.22]);n=26;a=np.arange(n)/n*2*np.pi;V=[]
    for i in range(10): V.append(np.stack([ax[i,0]+R[i]*ex[i]*np.cos(a)*(1+.03*np.sin(3*a+i)),ax[i,1]+R[i]*np.sin(a)*(1+.03*np.sin(2*a+i*1.7)),np.full(n,z[i])],1))
    sh=shoe.loft(V,True,True,False);c=np.repeat(ax,n,0);sh.A['t']=np.r_[np.repeat(ks,n),np.zeros(len(sh.V)-10*n)][:,None]
    nn=sh.normals()
    if ((sh.V[:10*n]-c)*nn[:10*n]).sum()<0: sh.F=[f[::-1] for f in sh.F]
    def wt(z_): k=smoothstep(.13,.03,z_)*.55;W=np.zeros((len(z_),rig.NB));W[:,rig.FB['sh'+q]]=1-k;W[:,rig.FB['ft'+q]]=k;return W
    sh.A['W']=wt(sh.V[:,2]);P_=[];D=[];L=[];rows=13;U_=[]
    for r in range(rows):
        t=(r+.35)/rows;m=int(19+r*1.15)
        for j in range(m):
            f=(j+.5*(r%2)+rs.rand()*.5)/m*2*np.pi;tt=np.clip(t+rs.randn()*.02,0.01,.97);p0=np.array([np.interp(tt,ks,ax[:,k]) for k in range(3)]);ra=np.interp(tt,ks,R);e=np.interp(tt,ks,ex);o=np.array([np.cos(f)*e,np.sin(f),0]);P_.append(p0+o*ra*.94);D.append(o*(.42+.28*rs.rand())+np.array([0,0,-1.+.25*rs.rand()])+rs.randn(3)*.15);L.append(.056+.034*rs.rand());U_.append(o)
    P_=np.array(P_);D=np.array(D);D/=np.linalg.norm(D,axis=1,keepdims=True);tt=np.linspace(0,1,4)[None,:,None];Q=P_[:,None]+D[:,None]*tt*np.array(L)[:,None,None]+np.array([0,0,-.026])*(tt**2)+(np.array(U_)*.010*(rs.rand(len(P_))[:,None]))[:,None]*np.sin(tt*np.pi);Q[...,2]=np.maximum(Q[...,2],.004+.004*rs.rand(len(P_))[:,None])
    tu=rk.tubes(Q,.0100*(1+rs.randn(len(P_))*.18),3,seed=seed,flat=.55,up=np.array(U_),prof=lambda t:np.interp(t,[0,.25,.6,1],[.75,1.,.70,.05]),vr=(.24,.97));tu.A['W']=wt(tu.V[:,2]);return sh,tu
def seamed(S,f,off,lvl=1):
    """Ganzkörperteil mit Nähten an Seiten, Schultern und Schritt (saubere Abwicklung)"""
    m=wear.seams(mt.cut(S,f,keep=1),arm=True,mid=True);uv=garm.unwrap(m);h,uv=mt.subdiv(m,lvl,uv);P1=h.A['P1'];return h,P1+h.normals(P1)*off,uv
def pigtail(b,hd,surf,s,seed=4,n=90,L=.38):
    """langer seitlicher Zopf, hoch angesetzt"""
    c=rk.cen(b);d=rig.nz([-.22,s*.74,.62]);bv=BV(hd.V,hd.F);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0])+d*.012;u=rig.nz(np.cross(d,[1.,0,0]));v=np.cross(d,u);rs=np.random.RandomState(seed);a=rs.rand(n)*2*np.pi;h=np.sqrt(rs.rand(n));dr=u*np.cos(a)[:,None]+v*np.sin(a)[:,None];P_=o+dr*(.0100*h)[:,None];D=d+dr*(.40*h)[:,None]+rs.randn(n,3)*.05
    Q=rk.drape(BV(*surf),P_,D,L*(.78+.28*rs.rand(n)),9,(-.06,s*.03,-.56),.008+.016*h,1.);Q+=rs.randn(n,1,3)*.006*np.linspace(0,1,9)[None,:,None]**2;W=lambda t:rk.hang(t,.05,.36,.22);nz_=np.arange(n)%4==0;r=[]
    for m_ in(~nz_,nz_): r.append(rk.tubes(Q[m_],.0058*(1+rs.randn(m_.sum())*.18),3,seed=seed+int(m_[0]),flat=.55,up=dr[m_],prof=lambda t:np.interp(t,[0,.12,.55,.85,1],[.55,.95,1,.60,.08]),vr=(.26,.98),W=W))
    k=np.linspace(0,2*np.pi,18,endpoint=False);ti=[head.solid(head.tubeuv(o+d*e+(u*np.cos(k)[:,None]+v*np.sin(k)[:,None])*.0132,.0052,6,closed=True),'head') for e in(.002,.012)];return d,r,head.solid(head.jn(*ti),'head')
def wing(b,s):
    """kleiner Fledermausflügel (Latex) am Rücken"""
    zs=b.J['shF'][2];r0=np.array([-.070,s*.026,zs-.034]);bt=np.array([-.076,s*.024,zs-.150]);T=[r0+np.array([-.085,s*.105,.150]),r0+np.array([-.190,s*.235,.055]),r0+np.array([-.185,s*.205,-.085]),r0+np.array([-.120,s*.115,-.180])];el=T[0];S_=[np.linspace(r0,el,7)]+[np.linspace(el,t,7) for t in T[1:]]+[np.linspace(el,bt,7)];V=[];F=[];N=0;m_=[]
    def patch_(A,B,sc):   # Haut zwischen zwei Streben, Unterkante eingezogen
        nonlocal N
        g=np.zeros((7,7,3));w=np.linspace(0,1,7)
        for i in range(7):
            for j in range(7): x=A[i]*(1-w[j])+B[i]*w[j];x=x-(x-el)*sc*(i/6)**2*np.sin(w[j]*np.pi);x=x+np.array([-.012,0,0])*np.sin(w[j]*np.pi)*(i/6);g[i,j]=x
        k=N;V.extend(g.reshape(-1,3));N+=49
        for i in range(6):
            for j in range(6): F.append([k+i*7+j,k+i*7+j+1,k+(i+1)*7+j+1,k+(i+1)*7+j])
    patch_(S_[1],S_[2],.20);patch_(S_[2],S_[3],.20);patch_(S_[3],S_[4],.26);x=mt.M(np.array(V),F);mt.clean(x)
    P1=garm.unwrap(x);nn=x.normals();n=len(x.V);bk=mt.M(np.concatenate([x.V+nn*.0012,x.V-nn*.0012]),x.F+[[a+n for a in f[::-1]] for f in x.F]);uv=[u for u in P1]+[u[::-1]+[.6,0] for u in P1]
    st=[head.tubeuv(q,.0050*np.linspace(1.,.45,7),6) for q in S_[1:4]]+[head.tubeuv(S_[0],.0064,6),head.tubeuv(S_[4],.0036,6)]
    return bk,uv,head.jn(*st)
def parts(b):
    S=wear.suit(b);J0,J=b.J0,b.J;M=marks(b,S);zh=M['zh'];pp=[];P0=S.A['P0'];tl=fld(S,'tl');ta=fld(S,'ta');nf=nk(M);zu=M['zb']-.070;zp_=zh+.052;kz=J0['hip'][2]-J0['knF'][2]
    # ---------- Haut: Kopf/Hals | Arme, Schultern, Bauch | Beine (Netzstrumpf aufgemalt)
    hd=head.skin(b,[0,2],1,pre=lambda C,V:(C[:,1]>4.8)&(np.abs(C[:,0])<2.),keep=[lambda m:np.where(m.A['C'][:,1]>4.8,csplit(b,m.V),-1)]);p=P('head',hd,head.fuv(hd),1,hd.A['W'],(4600,1500,420),1.5,N=hd.A['N'],flags=['LockBorder']);p.uvk=hd.uvk;pp=[p]+facebits(b);pp+=stdhands(b,(1300,460,140),1.0)
    def ks(V0,C,Vv,m):
        W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);x,y,z=V0.T;up=np.where(z>M['zb']-.02,-nf(x,y,z)+.010,-1);up=np.where((z>M['zb']+.02)&(np.abs(y)<.11)&(np.abs(y)>.06),np.maximum(up,.004),up);g=np.maximum(up,(aw-.5)*.12);belly=np.minimum(z-(zp_-.040),(zu+.014)-z);g=np.maximum(g,np.where(aw<.3,belly,-1));f=csplit(b,Vv);return np.where(C[:,1]>4.8,np.where(f>-.05,np.minimum(np.maximum(g,np.where((z>M['zb']+.05)&(f>-.03),.01,-1)),-f),g),g)
    ap,am=jskin(b,ks,(3400,1150,330),k2=.62,dens=1.15,name='k_arm');ap.flags=['LockBorder'];pp.append(ap);pp+=legskin(b,J['anF'][2]+.10,J['hip'][2]-.010,tri=(1200,420,120),dens=1.0,name='k_leg')
    # ---------- Haare: Mittelscheitel, zwei lange Zöpfe mit Neonsträhnen
    pp.append(hairsheet(6.));su=one([(hd.V,hd.V,hd.F),(S.A['P1'],S.A['P1'],S.F)]);sf=(su[1],su[2]);R=[pigtail(b,hd,sf,s,4+(s>0)) for s in(-1,1)];hc=rk.slickcap(b,hd,[x[0] for x in R],'hair',tri=(1200,400,150),dens=1.2);pp.append(hc)
    for j,(q,x) in enumerate(zip('FB',R)): pp.append(clumppart('tail'+q,x[1][0],(2300,760,220),N=x[1][0].A['N']));pp.append(clumppart('neon'+q,x[1][1],(760,250,72),zone=Z['hair'],N=x[1][1].A['N']))
    ti=head.jn(*[x[2] for x in R]);pp.append(P('tie',ti,head.fuv(ti),0,ti.A['W'],(360,120,30),.6,N=ti.A['N'],zone=Z['neon']));fs=rk.fstrands(b,L=(.150,.120),seed=7);pp.append(clumppart('strandsF',fs,(180,70,24),N=fs.A['N']))
    av=aviator(b);rm=head.jn(*[m for n,m in av if n=='rim']);ln=[m for n,m in av if n!='rim'];pp+=[P('lensF',ln[0],head.fuv(ln[0]),3,ln[0].A['W'],(150,50,14),1.5,N=ln[0].A['N']),P('lensB',ln[1],head.fuv(ln[1]),3,ln[1].A['W'],(150,50,14),1.5,N=ln[1].A['N'],stack='lensF'),P('rim',rm,head.fuv(rm),4,rm.A['W'],(700,160,30),.55,N=rm.A['N'])]
    # ---------- Halsband mit Ring
    hd_=head.skin(b,[0,2],1,pre=lambda C,V:(C[:,1]>4.8)&(np.abs(C[:,0])<2.),keep=[lambda m:cr.sfr(m.A['C'])])
    cb,cP,cd=neckband(b,hd_,J['neck'][2]+CHZ,.0088,.0030);pp.append(P('chok',cb,head.fuv(cb),3,cb.A['W'],(320,120,40),.8,N=cb.A['N']));f0=cP[0]+[.0030,0,-.0125];a=np.linspace(0,2*np.pi,18,endpoint=False);rg=head.tubeuv(f0+np.stack([.0022+0*a,np.cos(a)*.0105,np.sin(a)*.0105],1),.0019,5,closed=True);ii=np.arange(4,37,4);sp=domes(cP[ii]+cd[ii]*.0022,cd[ii],.0036,.0060,6);x=wlike(head.jn(rg,sp),cb,cb.V);pp.append(P('chokr',x,head.fuv(x),4,x.A['W'],(320,100,24),.6,N=x.A['N']))
    # ---------- Oberteil (Lack) mit Reißverschluss
    S1,_=mt.subdiv(S,1);tk,V1,U1=suitpart(b,S1,[lambda m:np.where((fld(m,'ta')<.25),nf(*m.A['P0'].T),-1),lambda m:m.A['P0'][:,2]-zu],.0034,1,sm=12,lock=LOCK);h2,V2,U2=wear.hem(tk,V1,U1,tk.boundary(),.0026,.009);h2.V=V2;pp.append(P('k_top',h2,U2,3,h2.A['W'],(1900,660,190),1.15,zone=Z['top']))
    bv=BV(V1,tk.F);zq=np.linspace(zp(b,zu)-.03,zp(b,M['zb'])+.09,60);hh_=[bv.ray_cast((.6,0,z_),(-1,0,0))[0] for z_ in zq];zq=zq[[q is not None and q[0]>.05 for q in hh_]];zq=np.linspace(zq[0]+.002,zq[-1]-.003,9);pt=onsurf(bv,np.c_[np.full(9,.6),0*zq,zq],.0032);print('  Reißverschluss',np.round(pt,3)[[0,-1]].tolist());zz_=wlike(head.jn(head.tubeuv(pt,.0030,6,flat=.6),head.tubeuv(np.array([pt[-1]+[.002,0,.0],pt[-1]+[.0045,0,-.012],pt[-1]+[.0045,0,-.026]]),.0022,6)),tk,V1);pp.append(P('k_zip',zz_,head.fuv(zz_),4,zz_.A['W'],(220,80,20),.7,N=zz_.A['N']))
    # ---------- Hotpants (Lack)
    hem=lambda m:.112+.050*ss(.03,-.07,fld(m,'fb'))-fld(m,'tl');pa,V3,U3=suitpart(b,S,[lambda m:zp_-m.A['P0'][:,2],lambda m:np.where(fld(m,'tl')>-.95,hem(m),1.)],.0042,2,sm=4,lock=LOCK);h3,V4,U4=wear.hem(pa,V3,U3,pa.boundary(),.0028,.009);h3.V=V4;pp.append(P('k_hot',h3,U4,3,h3.A['W'],(1700,600,170),1.0,zone=Z['hot']))
    # ---------- Karorock (Minirock mit Falten), Nietengürtel, Kette
    zt_=zp(b,zp_+.002);ta_=fld(S,'ta');bs=BV(S.A['P1'],[q for q in S.F if ta_[q].max()<0]);x0=J['hip'][0]+.012
    def rad(z):
        def f_(f):
            o=[]
            for a in f: d=np.array([np.cos(a),np.sin(a),0]);q=bs.ray_cast(tuple(np.array([x0,0,z])+d*.5),tuple(-d));o.append(.5-q[3] if q[0] is not None else .12)
            return g1(np.array(o),4,mode='wrap')
        return f_
    rows=8;lg=.185;sk=pleats(b,rad(zt_),zt_,lg,24,(.007,.085),.015,rows,x0=x0);nc=len(sk.V)//rows
    for r_ in range(rows):
        z=zt_-lg*r_/(rows-1);R_=rad(max(z,J['hip'][2]-.06))(np.arange(nc)/nc*2*np.pi)+.010;i=np.arange(r_*nc,(r_+1)*nc);d=sk.V[i,:2]-[x0,0];l=np.linalg.norm(d,axis=1);k=np.maximum(1,R_/np.maximum(l,1e-6));sk.V[i,:2]=[x0,0]+d*k[:,None]
    t=sk.A['t'][:,0];sd=smoothstep(-.05,.05,sk.V[:,1]);W=np.zeros((len(sk.V),rig.NB));k=.60*smoothstep(.0,1.,t);W[:,rig.FB['pelv']]=1-k-.18*t;W[:,rig.FB['cloth']]=.18*t;W[:,rig.FB['thF']]=k*(1-sd);W[:,rig.FB['thB']]=k*sd;sk.A['W']=W;US=garm.unwrap(sk);hs_,Vq,Uq=wear.hem(sk,sk.V,US,[min(sk.boundary(),key=lambda l:sk.V[l][:,2].mean())],.0018,.022);hs_.V=Vq;pp.append(P('k_mini',hs_,Uq,0,hs_.A['W'],(2600,960,300),.95,zone=Z['mini']))
    zg=zt_-.004;a=np.arange(64)/64*2*np.pi;Rg=rad(zg)(a)+.0125;C_=np.stack([x0+np.cos(a)*Rg,np.sin(a)*Rg,zg+.004-.010*np.cos(a)],1);be=head.tubeuv(C_,.0125,closed=True,up=np.stack([np.cos(a),np.sin(a),0*a],1),shape=[(-1,-.14),(1,-.14),(1,.14),(-1,.14)]);head.solid(be,'pelv');pp.append(P('k_belt',be,head.fuv(be),3,be.A['W'],(400,150,46),.8,N=be.A['N']))
    a2=np.arange(26)/26*2*np.pi+.02;R2=np.interp(a2,np.r_[a,2*np.pi],np.r_[Rg,Rg[0]])+.0016;st=domes(np.stack([x0+np.cos(a2)*R2,np.sin(a2)*R2,zg+.004-.010*np.cos(a2)],1),np.stack([np.cos(a2),np.sin(a2),0*a2],1),.0052,.0070,6);th=np.linspace(0,1,40);f_=np.interp(th,[0,1],[-.35,-2.0]);Rc=np.interp(f_%(2*np.pi),np.r_[a,2*np.pi],np.r_[Rg,Rg[0]])+.010;kc=np.stack([x0+np.cos(f_)*(Rc+.016*np.sin(th*np.pi)),np.sin(f_)*(Rc+.016*np.sin(th*np.pi)),zg-.006-.075*np.sin(th*np.pi)**.8],1);x=head.solid(head.jn(st,head.tubeuv(kc,.0026,5)),'pelv');pp.append(P('k_beltr',x,head.fuv(x),4,x.A['W'],(760,240,20),.5,N=x.A['N']))
    # ---------- Latex-Anzug
    zc=J0['neck'][2]+.040;cx=J0['neck'][0]+.012;fs_=np.minimum(np.minimum(.70-tl,1.955-ta),np.where(ta<0,(zc+.10*(P0[:,0]-cx))-P0[:,2],1.));su_,Vs,Us=seamed(S,fs_,.0036,1);Lb=su_.boundary();hz,V6,U6=wear.hem(su_,Vs,Us,Lb,.0022,.006);hz.V=V6;pp.append(P('k_suit',hz,U6,3,hz.A['W'],(5200,1850,540),.80,zone=Z['suit']))
    bs2=BV(Vs,su_.F);zq=np.linspace(zp(b,zh+.10),J['neck'][2]-.004,22);pt=onsurf(bs2,np.c_[np.full(22,.6),0*zq,zq],.0030);print('  Reißverschluss Anzug',np.round(pt,3).tolist());x=wlike(head.jn(head.tubeuv(pt,.0030,6,flat=.6),head.tubeuv(np.array([pt[-1]+[.002,0,.0],pt[-1]+[.0045,0,-.014],pt[-1]+[.0045,0,-.030]]),.0022,6)),su_,Vs);pp.append(P('k_suitzip',x,head.fuv(x),4,x.A['W'],(360,120,30),.6,N=x.A['N']))
    # Gurte: Ring auf dem Brustbein, Träger zu den Schultern, Band unter der Brust, X im Rücken, Hüftgurt
    p0=su_.A['P0'];y,z=p0[:,1],p0[:,2];fb=fld(su_,'fb');ta2=fld(su_,'ta');tl2=fld(su_,'tl');zr=M['zb']+.045;zs=M['zs'];tors=ta2<.02;w=.0115
    seg=lambda y0,z0,y1,z1,w=w:w-np.hypot(y-(y0+(y1-y0)*(q_:=np.clip(((y-y0)*(y1-y0)+(z-z0)*(z1-z0))/((y1-y0)**2+(z1-z0)**2),0,1))),z-(z0+(z1-z0)*q_))
    fr=np.max([seg(0,zr,s*.085,zs+.09) for s in(-1,1)]+[seg(0,zr,s*.19,zu-.012) for s in(-1,1)]+[seg(0,zr,0,zh+.075,.0085)],0);bk=np.max([seg(s*.085,zs+.09,-s*.10,zu-.012) for s in(-1,1)],0);ff=np.where(tors,np.maximum(np.where(fb>0,fr,bk),np.maximum(.0125-np.abs(z-(zu-.012)),.0125-np.abs(z-(zh+.075-.02*np.clip(fb/.1,-1,1))))),-1);hm,Uh=layer(su_,Vs,ff,.0034,sm=1);pp.append(P('k_har',hm,Uh,3,hm.A['W'],(1500,560,170),.8,zone=Z['acc']))
    SF=Surf(Vs,su_.F);r=[]
    for (yy,z_),R_ in(((0,zr),.0190),((0,zh+.075),.0165)): o,n=SF.at(yy,zp(b,z_));Q_=frame(n);a=np.linspace(0,2*np.pi,24,endpoint=False);r.append(head.tubeuv(o+n*.0070+np.cos(a)[:,None]*Q_[:,1]*R_+np.sin(a)[:,None]*Q_[:,2]*R_,.0030,6,closed=True))
    x=wlike(head.jn(*r),su_,Vs);pp.append(P('k_harr',x,head.fuv(x),4,x.A['W'],(560,180,40),.6,N=x.A['N']))
    # Flügel
    wm=[];ws=[]
    for s in(-1,1): x,u,t_=wing(b,s);wm.append((x,u));ws.append(t_)
    x=mt.join([q[0] for q in wm]);uu=list(wm[0][1])+[np.asarray(q)+[1.3,0] for q in wm[1][1]];head.solid(x,'torso');pp.append(P('k_wing',x,uu,3,x.A['W'],(760,300,110),.55,zone=Z['acc']));x=head.solid(head.jn(*ws),'torso');pp.append(P('k_wingst',x,head.fuv(x),3,x.A['W'],(520,170,50),.5,N=x.A['N'],zone=Z['acc']))
    # ---------- Stiefel (Schaft abnehmbar), Fluffies
    m,so,hl=boot(b,S,'F',.615);u=garm.unwrap(cj._bootseam(m));top=max(m.boundary(),key=lambda l:m.V[l][:,2].mean());hb,V5,U5=wear.hem(m,m.V,u,[top],.0026,.014);hb.V=V5;tq=fld(hb,'tl');lo,ul=cr.cutf_(hb,U5,lambda f:max(tq[f])>1.60);up,uu=cr.cutf_(hb,U5,lambda f:max(tq[f])<=1.60)
    for n,x,q_,tr in(('boot',lo,ul,(1300,470,150)),('k_shaft',up,uu,(1100,400,120))): bp=P(n+'F',x,q_,3,x.A['W'],tr,.85,zone=Z['boot'],flags=['LockBorder']);pp+=[bp,mirpart(bp,n+'B')]
    W=np.zeros((len(so.V),rig.NB));k=smoothstep(-.02,.02,so.V[:,0]-J['toF'][0]);W[:,rig.FB['ftF']]=1-k;W[:,rig.FB['toF']]=k;so.A['W']=W;sp_=P('soleF',so,soleuv(so),3,W,(260,100,40),.5);head.solid(hl,'ftF');hp_=P('heelF',hl,boxuv(hl),3,hl.A['W'],(200,80,30),.5,zone=Z['boot']);pp+=[sp_,mirpart(sp_,'soleB'),hp_,mirpart(hp_,'heelB')]
    sh,tu=fluffy(b);x=P('k_flsF',sh,garm.unwrap(sh),0,sh.A['W'],(420,160,60),.5,zone=Z['fluff']);pp+=[x,mirpart(x,'k_flsB')];x=clumppart('k_fluF',tu,(3600,1200,330),zone=Z['fluff'],N=tu.A['N']);tb=head.mirror(tu);tb.cuv=tu.cuv if not hasattr(tb,'cuv') else tb.cuv;pp+=[x,clumppart('k_fluB',tb,(3600,1200,330),zone=Z['fluff'],N=tb.A['N'])]
    # ---------- Handstulpen, Neonringe
    for q,n in(('F','k_gloF'),('B','k_gloB')): wb,u=armband(b,S,q,1.16,1.93,.0034);pp.append(P(n,wb,u,3,wb.A['W'],(520,190,60),.8,zone=Z['top']))
    H={q:[p for p in pp if p.name in('hand'+q,'k_arm')] for q in'FB'};ne=[wring(b,H,q,t0) for q,t0 in(('F',1.945),('B',1.945))] if False else [rk.wring(b,H[q],q,t0,w_) for q,t0,w_ in(('F',1.905,.013),('B',1.905,.013),('B',1.835,.010),('F',1.845,.008))]
    nm_=mt.join([x for x,_ in ne]);uu=[];[uu.extend(np.asarray(u_)+[i*.25,0] for u_ in u) for i,(x,u) in enumerate(ne)];p=P('k_ring',nm_,uu,0,nm_.A['W'],(700,220,64),.5,zone=Z['neon']);p.emis=1.1;pp.append(p)
    return pp
def paintf(c,nm):
    b=BODY;J0,J=b.J0,b.J;stdpaint(c,nm,dict(cj.SK,scalp=.35,scalpc='#d9b98a'),'#6fa3bf',dict(base=cj.SK['base'],red=.35,nailc='#d8407f',nailk=.9,body=1.),teeth='#efe6d6');paint.skin(c,nm['k_arm'],dict(base=cj.SK['base'],head=False,red=.4,vein=.4,body=1.));paint.skin(c,nm['k_legF'],dict(base=cj.SK['base'],head=False,red=.3,vein=.2,body=1.));cr.BODY=b;cr.netz(c,nm['k_legF'],.0150,.0012);cj.tats(c,dict(nm,head=nm['k_arm']),b)
    paint.hair(c,nm['_haar'],'#cda56a','#e8cb92','#f8e8c2',rootfade=.18);lens(c,nm['lensF']);cj.goldrim(c,nm);zh=J0['hip'][2];zs=J0['shF'][2]
    r,m_,t=[srgb(h) for h in('#9c7a4c','#dfc28c','#f5e4ba')];k=nm['hair'];i=c.sel(k);w=c.attr(k,'wa',i);d=c.attr(k,'wd',i)[:,0];g=c.attr(k,'g',i)[:,0];pt=c.attr(k,'pt',i)[:,0];n1=fbm(np.c_[w*9,d*2.],1.,3,3);n2=noise(np.c_[w*46,d*5],1.,5);n3=noise(np.c_[w*120,d*6],1.,8);n=.4*n1+.35*n2+.25*n3;o_=np.ones((len(i),1));c.col[i]=np.clip(mix(mix(r*o_,m_*o_,ss(1.9,1.1,d)),t*o_,ss(.5,.9,n)*.6)*(.66+.62*n)[:,None],0,1);c.rough[i]=.4;c.h[i]+=(n2-.5)*.0011+(n3-.5)*.0006+(n1-.5)*.0010;sc=ss(.012,.034,pt+(n3-.5)*.012);c.alpha[i]=ss(.0,.13,g+(n3-.5)*.10+(n2-.5)*.05)*sc;c.aox[i]*=.8+.2*n
    lx=lambda n,col=GR,rough=.17,seed=1,var=.07:cj.latex(c,nm[n],col,rough=rough,seed=seed,var=var)
    leather(c,nm['chok'],'#17171b',rough=.3)
    for n in('chokr','k_zip','k_suitzip','k_beltr','k_harr'): i=c.sel(nm[n]);c.col[i]=[.84,.84,.88];c.rough[i]=.2
    for n in('k_zip','k_suitzip'): i=c.sel(nm[n]);p=c.P[i];zg=(p[:,2]/.0040)%1;c.col[i]*=(.62+.45*(zg>.42))[:,None]
    for n in('tie','k_ring'): i=paint.cloth(c,nm[n],GR,rough=.6,var=.06)
    # Oberteil: Teilungsnähte, abgesetzte Kante
    k=nm['k_top'];i=lx('k_top',rough=.16);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];M=marks(b,wear.suit(b));a=np.abs(p[:,1]);paint.seamline(c,i,np.where((fb>0)&(p[:,2]<M['zb']+.03),a-.0085,9),.0010);q=np.abs(p[:,2]-(M['zb']-.044-.25*np.abs(a-.09)));paint.seamline(c,i,np.where(fb>0,q,9),.0012);paint.stitch(c,i,q,p[:,1],off=.004,col='#c4c4c4',k=.6);c.col[i]=mix(c.col[i],c.col[i]*.55,lip*.7);ub=ss(.016,.014,p[:,2]-(M['zb']-.070));c.col[i]*=(1-.35*ub)[:,None];paint.seamline(c,i,p[:,2]-(M['zb']-.070)-.016,.0012)
    k=nm['k_hot'];i=lx('k_hot',rough=.18,seed=3);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];tl=c.attr(k,'tl',i)[:,0];paint.seamline(c,i,p[:,1],.0011);sd_=np.where(np.abs(p[:,1])>.07,np.abs(fb),9);lc=ss(.0125,.0115,sd_);c.col[i]=mix(c.col[i],np.tile(srgb('#3a3a3a'),(len(i),1)),lc*.8);u_=(p[:,2]/.0200)%1;x_=np.abs(np.abs(u_*2-1)-np.clip(sd_/.0115,0,1));c.col[i]=mix(c.col[i],np.tile(srgb('#e0e0e0'),(len(i),1)),ss(.16,.06,x_)*lc);c.h[i]+=ss(.16,.06,x_)*lc*.0010;paint.seamline(c,i,sd_-.0130,.0012);bd=p[:,2]-(zh+.052-.030);paint.seamline(c,i,bd,.0012);c.col[i]=mix(c.col[i],c.col[i]*.6,lip*.6)
    # Karo
    k=nm['k_mini'];i=paint.cloth(c,k,GR,rough=.82,var=.05,seed=5);t=c.attr(k,'t',i)[:,0];pl=c.attr(k,'pl',i)[:,0];fi=c.attr(k,'fi',i);an=(np.arctan2(fi[:,1],fi[:,0])/(2*np.pi)*24)%1;v=t*3.1;lp=lambda x,c0,w:ss(w,w*.7,np.abs(((x-c0+.5)%1)-.5));bg=np.full(len(i),.50);bg=bg*(1-.62*lp(an,.30,.17))*(1-.62*lp(v,.5,.19));bg=np.where(lp(an,.72,.030)+lp(v,.02,.035)>.5,.95,bg);bg=np.where(lp(an,.56,.018)+lp(v,.86,.020)>.5,.16,bg);tw=np.sin((c.P[i][:,2]+c.P[i][:,1]+c.P[i][:,0])*3600);c.col[i]=np.repeat((bg*(1+.06*tw))[:,None],3,1)*(.72+.42*ss(.0,.6,pl)*ss(1.,.8,pl))[:,None];c.h[i]+=tw*.00005
    leather(c,nm['k_belt'],'#1a1a1f',rough=.35)
    # Anzug: Teilungsnähte, glänzende Seitenbahnen
    k=nm['k_suit'];i=lx('k_suit',rough=.15,seed=6,var=.05);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];tl=c.attr(k,'tl',i)[:,0];ta=c.attr(k,'ta',i)[:,0];lip=c.attr(k,'lip',i)[:,0];tor=ta<.03;ay=np.abs(p[:,1]);sb=np.where(tor|(tl>-.9),np.where(np.abs(p[:,1])>.05,np.abs(fb),9),9);pn=ss(.0260,.0250,sb);c.col[i]=mix(c.col[i],c.col[i]*.42,pn);paint.seamline(c,i,sb-.0255,.0015);paint.seamline(c,i,np.where(tor&(tl<-.5),p[:,2]-(zh+.115-.05*np.exp(-(p[:,1]/.05)**2)*(fb>0)),9),.0013);paint.seamline(c,i,np.where(tor&(fb>0),np.abs(p[:,2]-(M['zb']-.05-.3*np.abs(ay-.09))),9),.0013);paint.seamline(c,i,np.where(np.abs(ta-.08)<.3,(ta-.08)*.28,9),.0014)
    for tt in(.96,1.06): paint.seamline(c,i,(tl-tt)*.4,.0012)
    for tt in(.95,1.05): paint.seamline(c,i,np.where(ta>.3,(ta-tt)*.25,9),.0011)
    fo=np.sin(tl*150+fbm(p,20,2,4)*6)*np.exp(-((tl-1.02)/.13)**2)+np.sin(ta*120+fbm(p,24,2,5)*6)*np.exp(-((ta-1.0)/.14)**2);c.h[i]+=fo*.0008;c.aox[i]*=1-lip*.3
    for n,s in(('k_har',7),('k_wing',8),('k_wingst',9)): i=lx(n,GR,.24,s)
    i=c.sel(nm['k_har']);e=c.attr(nm['k_har'],'edge',i)[:,0];c.aox[i]*=1-e*.4;i=c.sel(nm['k_wing']);n=fbm(c.P[i],60,3,4);c.h[i]+=(n-.5)*.0014;c.col[i]*=(.78+.4*n)[:,None]
    # Stiefel
    for n in('bootF','k_shaftF'):
        k=nm[n];i=lx(n,rough=.14,seed=8);p=c.P[i];tl=c.attr(k,'tl',i)[:,0];cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0]);cr_=ss(.24,.05,np.abs(tl-1.95))+.55*ss(.22,.05,np.abs(tl-1.02));wv=np.sin(tl*150+np.sin(an*2)*2.4+fbm(p,20,2,4)*5);c.h[i]+=wv*.0010*cr_*(np.cos(an)*.5+.6);zd=np.abs(((an-np.pi/2+np.pi)%(2*np.pi))-np.pi)*.045;on=(tl>.7)*(tl<1.9);paint.seamline(c,i,np.where(on>0,np.abs(zd-.0040),9),.0010);tk=ss(.0022,.0015,zd)*on;zg=(p[:,2]/.0045)%1;c.col[i]=mix(c.col[i],np.tile(srgb('#e6e6ea'),(len(i),1))*(.5+.6*(zg>.5))[:,None],tk*.9);c.rough[i]=np.where(tk>.5,.3,c.rough[i]);paint.seamline(c,i,np.where(tl<.9,(tl-.655)*.39,9),.0011)
    lx('soleF','#0c0c10',.3);lx('heelF',rough=.14)
    k=nm['k_flsF'];i=paint.cloth(c,k,'#4e4e4e',rough=.95,var=.2,seed=4);n=fbm(c.P[i]*[1,1,.4],90,3,4);c.col[i]*=(.6+.8*n)[:,None];c.h[i]+=(n-.5)*.004
    for n in('k_gloF','k_gloB'): i=lx(n,rough=.16,seed=11);k=nm[n];ta=c.attr(k,'ta',i)[:,0];paint.seamline(c,i,(ta-1.20)*.25,.0012);lip=c.attr(k,'lip',i)[:,0];c.col[i]=mix(c.col[i],c.col[i]*.6,lip*.5)
BODY=None
def groups(nm):
    B=[k for k,n in enumerate(nm) if not n.startswith('k_')];ix=lambda *v:[k for k,n in enumerate(nm) if n.startswith(v)];H=[k for k in B if nm[k] in('hair','tailF','tailB','neonF','neonB','strandsF')];h0=[nm.index('head')];g=[([k for k in B if k not in h0],B),(h0,[k for k in B if k not in H])]
    A=ix('k_arm','k_leg');T=ix('k_top','k_zip','k_hot','k_ring');g.append((A+T,B+A+T));M_=ix('k_mini','k_belt');g.append((M_,B+M_+ix('k_hot')));t=ix('k_glo');g.append((t,B+A+t));t=ix('k_suit','k_har');g.append((t,B+t));t=ix('k_wing');g.append((t,B+t));t=ix('k_shaft');g.append((t,B+t));t=ix('k_fl');g.append((t,B+t));return [x for x in g if x[0]]
def make(S='1536'):
    global BODY
    blu.reset();b=BODY=body();fig.make(N_,parts(b),paintf,b,int(S),groups=groups)
