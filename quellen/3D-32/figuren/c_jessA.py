# JESS (Alltag): zurückgebundenes blondes Haar mit wildem Dutt, goldene Pilotenbrille, olivgraues Tanktop, hellblaue ausgefranste Jeans-Hotpants, schwarze Sneaker
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from jk import *
import c_jess as cj
import ravkit as rk
N_='jessA'
def body(): return jbody(0.,.025,76.)
def nk(M):
    """Ausschnitt/Träger: >0 = Stoff (y,z in Startpose, vorn/hinten nach x)"""
    def f(x,y,z):
        a=np.abs(y);fr=smoothstep(.02,.07,x);zc=(M['zb']+.040+4.2*a*a)*fr+(M['zb']+.028+3.0*a*a)*(1-fr);A=np.minimum(zc-z,.03);zc9=(M['zb']+.040+4.2*.0081)*fr+(M['zb']+.028+3.0*.0081)*(1-fr);A=np.minimum(A,np.where(a>.084,zc9+.006-1.05*np.maximum(a-.090,0)-z,.03));st=.0125-np.abs(a-(.078+.10*np.maximum(z-M['zs']+.02,0)));B=np.where(z>M['zb']+.012,st,-1);k=.022;h_=np.clip(.5+.5*(A-B)/k,0,1);return np.where(z>M['zb']+.012,B*(1-h_)+A*h_+k*h_*(1-h_),A)
    return f
def bun(b,hd):
    H=b.J['eyF'][2]+.012;c=np.array([b.J['neck'][0]+.012,0,H]);d=rig.nz([-.74,0,.60]);bv=BV(hd.V,hd.F);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0])+d*.020;u=np.array([0,1.,0]);v=np.cross(d,u);r=[]
    for k,(R,h,tr,ph) in enumerate(((.026,-.004,.0150,0.),(.018,.012,.0140,1.7),(.008,.024,.0120,3.6))):
        a=np.linspace(0,2*np.pi,22,endpoint=False)+ph;P_=o+d*h+(u*np.cos(a)[:,None]+v*np.sin(a)[:,None])*(R*(1+.10*np.sin(3*a+k))[:,None])+d*(.004*np.sin(2*a+k))[:,None];r.append(head.tubeuv(P_,tr*(1+.12*np.sin(5*a+k)),9,closed=True))
    return o,d,head.solid(head.jn(*r),'head')
def slick(b,hd,o,d):
    """zurückgekämmtes Haar: Schale auf dem Kopf, Attribute wa/wd (Winkel/Abstand um den Dutt) für die Strähnenrichtung"""
    zz=[-.4,0,.2,.40,.60,.74,.82,.92,1.05,1.25,1.7];yy=[6.60,6.62,6.68,6.80,6.95,7.06,7.24,7.52,7.76,7.88,7.90]
    def f(C):
        x,y,z=C[:,0],C[:,1],C[:,2];t=sum(np.interp(z+q,zz,yy) for q in(-.05,0,.05))/3;sl=np.abs(np.interp(z+.04,zz,yy)-np.interp(z-.04,zz,yy))/.08;g=(y-t+.03*np.cos(np.abs(x)*6)*ss(.9,1.2,z))/np.sqrt(1+sl*sl);return np.minimum(g,np.where(np.abs(x)>.55,(np.hypot((y-7.12)/.36,(z-.52)/.21)-1)*.22,1.))
    p=haircap(b,hd,f,.0062,(1100,380,150),1.25,'hair');p.cls=2;p.nobake=False;m=p.m;c=np.array([b.J['neck'][0]+.012,0,b.J['eyF'][2]+.012]);v=m.V-c;v/=np.linalg.norm(v,axis=1,keepdims=True);w=np.arccos(np.clip(v@d,-1,1));u=np.array([0,1.,0]);k=np.cross(d,u);a=np.arctan2(v@k,v@u);m.A['wa']=np.stack([np.cos(a),np.sin(a)],1);m.A['wd']=w[:,None];return p,f
def parts(b):
    S=wear.suit(b);J0,J=b.J0,b.J;M=marks(b,S);pp=[];P0=S.A['P0'];tl=fld(S,'tl');ta=fld(S,'ta');kz=J0['hip'][2]-J0['knF'][2];za=J0['anF'][2];zh=M['zh'];nf=nk(M);ztb=zh+.140;zp=zh+.092
    def keep(V0,C,V,m):
        W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);x,y,z=V0.T;up=np.where(z>M['zb']-.02,-nf(x,y,z)+.012,-1);up=np.where((z>M['zb']+.02)&(np.abs(y)<.10)&(np.abs(y)>.06),np.maximum(up,.004),up);g=np.maximum(up,(aw-.5)*.12);belly=np.minimum(z-(zp-.014),(ztb+.016)-z);t=(J0['hip'][2]-z)/kz;leg=np.minimum((t-.085)*kz,z-(za+.050));return np.maximum(g,np.where(aw<.3,np.maximum(belly,leg),-1))
    hp,hm=jskin(b,keep,(8600,2800,800),k2=.58);pp.append(hp);pp+=facebits(b);pp+=stdhands(b,(1500,520,160),1.0)
    o,d,bu=bun(b,hm);hs=rk.slickcap(b,hm,[d],'hair',part=False,tri=(1200,400,150),dens=1.25);pp.append(hs);pp.append(P('bun',bu,head.fuv(bu),0,bu.A['W'],(1100,380,120),.95,N=bu.A['N']));pp.append(hairsheet(6.));rs=np.random.RandomState(3)
    # abstehende Strähnen am Dutt, lose Strähnen an den Schläfen, feiner Haaransatz
    n=46;a=rs.rand(n)*2*np.pi;h=rs.rand(n);u=np.array([0,1.,0]);v=np.cross(d,u);dr=u*np.cos(a)[:,None]+v*np.sin(a)[:,None];R0=o+dr*(.030-.014*h)[:,None]+d*(.004+.026*h)[:,None];D=dr*.8+d*(.2+.9*h)[:,None]+rs.randn(n,3)*.25;L_=.034*(1+.5*rs.rand(n));tt=np.linspace(0,1,6)[None,:,None];bend=rs.randn(n,3)*.30+np.array([0,0,-.35]);Q=R0[:,None]+rig_n(D)[:,None]*tt*L_[:,None,None]+bend[:,None]*(tt**2)*L_[:,None,None]*.55
    k1=rk.tubes(Q,.0030*(1+rs.rand(n)*.4),4,seed=4,flat=.4,up=rig_n(dr+d*.4),prof=lambda t:np.interp(t,[0,.3,.7,1],[.7,1,.75,.05]),vr=(.05,.98));k2=rk.fstrands(b,L=(.140,.110),seed=7)
    pp.append(clumppart('strands',k1,(900,260,60),N=k1.A['N']));pp.append(clumppart('strandsF',k2,(180,70,24),N=k2.A['N']))
    av=aviator(b);rm=head.jn(*[m for n,m in av if n=='rim']);ln=[m for n,m in av if n!='rim'];pp+=[P('lensF',ln[0],head.fuv(ln[0]),3,ln[0].A['W'],(150,50,14),1.5,N=ln[0].A['N']),P('lensB',ln[1],head.fuv(ln[1]),3,ln[1].A['W'],(150,50,14),1.5,N=ln[1].A['N'],stack='lensF'),P('rim',rm,head.fuv(rm),4,rm.A['W'],(700,160,30),.55,N=rm.A['N'])]
    # Tanktop
    S1,_=mt.subdiv(S,1);tk,V1,U1=suitpart(b,S1,[lambda m:np.where((fld(m,'ta')<.25),nf(*m.A['P0'].T),-1),lambda m:m.A['P0'][:,2]-ztb],.0030,1,sm=14,lock=lambda h:np.isin(np.arange(len(h.V)),[a for l in h.boundary() for a in l])*1.);z=tk.A['P0'][:,2];wv=(np.sin(z*90+3*fbm(tk.A['P0'],9,3,2))*ss(ztb+.10,ztb,z)*.0022)+(fbm(tk.A['P0'],22,3,5)-.5)*.0030*ss(ztb+.16,ztb+.02,z);V1=V1+tk.normals(V1)*wv[:,None];h2,V2,U2=wear.hem(tk,V1,U1,tk.boundary(),.0022,.009);h2.V=V2;pp.append(P('top',h2,U2,0,h2.A['W'],(2300,800,240),1.1,zone=1))
    # Hotpants
    hem=lambda m:.105+.055*ss(.03,-.07,fld(m,'fb'))+.02*(noise(m.V,55,3)-.5)-fld(m,'tl')
    pa,V3,U3=suitpart(b,S,[lambda m:zp-m.A['P0'][:,2],lambda m:np.where(fld(m,'tl')>-.95,hem(m),1.)],lambda h:.0042+.0060*smoothstep(-.05,.12,fld(h,'tl')),2,sm=3);nn=pa.normals(V3);pz=pa.A['P0'];V3=V3+nn*(((fbm(pz,26,3,7)-.5)*.0060)*ss(-.6,-.1,fld(pa,'tl')))[:,None];h3,V4,U4=wear.hem(pa,V3,U3,pa.boundary(),.0030,.010);h3.V=V4;pp.append(P('hot',h3,U4,0,h3.A['W'],(2200,800,240),1.05,zone=2))
    # Fransen
    Ls=sorted(pa.boundary(),key=lambda l:V3[l][:,2].mean())[:2];Q=[];No=[];WW=[]
    for l in Ls:
        c=V3[l].mean(0);l=list(l);sl=np.r_[0,np.cumsum(np.linalg.norm(np.diff(V3[l+l[:1]],axis=0),axis=1))];n=int(sl[-1]/.0085)
        for j in range(n):
            q=(j+rs.rand()*.7)/n*sl[-1];p=np.array([np.interp(q,sl,V3[l+l[:1]][:,a]) for a in range(3)]);w=np.array([np.interp(q,sl,pa.A['W'][l+l[:1]][:,a]) for a in range(rig.NB)]);out=p-c;out[2]=0;out=out/max(np.linalg.norm(out),1e-6);L=.010+.013*rs.rand();t=np.linspace(0,1,3);sw=rs.randn(3)*.004;Q.append(p+out*.0010+np.array([0,0,.004])-np.array([0,0,1.])*(L+.004)*t[:,None]+sw*(t**2)[:,None]);No.append(np.tile(out,(3,1)));WW+=[w]*6
    fz=strips(np.array(Q),np.array(No),.0042,6,taper=.6,W=np.array(WW),cols=(4,8));pp.append(hairsheet(3.,'_fransen'));pp.append(cardpart('fringe',fz,(1.,.5,0.),sheet='_fransen'))
    # Sneaker + Socken (rechts gebaut, links gespiegelt)
    m=shoe.upper(S,'F',1.93,off=.0052,toe=.003,collar=.004,toebox=.004);so,_=shoe.sole(m,h=.027,flare=.0035);sp_=shoeparts(b,S,'F',m,so,(.40,.70));pp+=sp_+[mirpart(p,p.name[:-1]+'B') for p in sp_]
    sk,V5,U5=suitpart(b,S,[lambda m:np.where(fld(m,'sd')<0,fld(m,'tl')-1.80,-1),lambda m:1.965-fld(m,'tl')],.0032,1);sk.V=V5;hh,V6,U6=wear.hem(sk,V5,U5,[max(sk.boundary(),key=lambda l:V5[l][:,2].mean())],.0022,.008);hh.V=V6;ps=P('sockF',hh,U6,0,hh.A['W'],(260,90,30),.8);pp+=[ps,mirpart(ps,'sockB')]
    for q,t0,t1,n in(('F',1.72,1.90,'wrist'),('B',1.815,1.885,'wrist2')): wb,u=armband(b,S,q,t0,t1,.0036);pp.append(P(n,wb,u,3,wb.A['W'],(240,90,30),.8))
    be,V7,U7=suitpart(b,S,[lambda m:zp-.006-m.A['P0'][:,2],lambda m:m.A['P0'][:,2]-(zp-.036)],.0072,1);be.V=V7;hb,V8,U8=wear.hem(be,V7,U7,be.boundary(),.0024,.004);hb.V=V8;pp.append(P('belt',hb,U8,3,hb.A['W'],(420,150,50),.8))
    bv=BV(V7,be.F);q=bv.ray_cast((.6,0,np.interp(zp-.021,[zh,M['zs']],[J['hip'][2],J['shF'][2]])),(-1,0,0));p=np.array(q[0])+[.0030,0,0];r_=np.array([[0,-.024,-.017],[0,.024,-.017],[0,.024,.017],[0,-.024,.017]]);pth=np.concatenate([np.linspace(r_[i],r_[(i+1)%4],6,endpoint=False) for i in range(4)])+p;bk=head.solid(head.jn(head.tubeuv(pth,.0026,6,closed=True),head.tubeuv(np.array([p+[.001,-.022,0],p+[.002,0,0],p+[.001,.020,0]]),.0018,5)),'pelv');pp.append(P('buckle',bk,head.fuv(bk),4,bk.A['W'],(220,80,20),.6,N=bk.A['N']))
    return pp
def paintf(c,nm):
    b=BODY;J0,J=b.J0,b.J;cj.facepaint(c,nm);cj.tats(c,nm,b);paint.hair(c,nm['_haar'],'#cfae78','#e8d09a','#f8eccb',rootfade=.16);paint.hair(c,nm['_fransen'],'#8fa3bd','#c9d2dc','#e6e8ea',seed=4);lens(c,nm['lensF']);cj.goldrim(c,nm);zh=J0['hip'][2]
    r,m_,t=[srgb(h) for h in('#9c7a4c','#dfc28c','#f5e4ba')]
    k=nm['hair'];i=c.sel(k);w=c.attr(k,'wa',i);d=c.attr(k,'wd',i)[:,0];g=c.attr(k,'g',i)[:,0];n1=fbm(np.c_[w*9,d*2.],1.,3,3);n2=noise(np.c_[w*46,d*5],1.,5);n3=noise(np.c_[w*120,d*6],1.,8);n=.4*n1+.35*n2+.25*n3;o_=np.ones((len(i),1));c.col[i]=np.clip(mix(mix(r*o_,m_*o_,ss(1.9,1.1,d)),t*o_,ss(.5,.9,n)*.6)*(.66+.62*n)[:,None],0,1);c.rough[i]=.4;c.h[i]+=(n2-.5)*.0011+(n3-.5)*.0006+(n1-.5)*.0010;e=ss(.0,.13,g+(n3-.5)*.10+(n2-.5)*.05);c.alpha[i]=e;c.aox[i]*=.8+.2*n
    k=nm['bun'];i=c.sel(k);U=c.uv0(k,i);n=fbm(np.c_[U[:,0]*560,U[:,1]*22,0*U[:,0]],1.,3,4);n2=noise(np.c_[U[:,0]*1500,U[:,1]*30,0*U[:,0]],1.,9);n=.55*n+.45*n2;o_=np.ones((len(i),1));c.col[i]=np.clip(mix(r*o_,mix(m_*o_,t*o_,ss(.45,.8,n)),ss(.1,.5,n))*(.80+.55*n)[:,None],0,1);c.rough[i]=.42;c.h[i]+=(n-.5)*.0022
    # Tanktop: feine Rippen
    k=nm['top'];i=tee(c,k,'#6d6e57',var=.10,seed=3);p=c.attr(k,'P0',i);lip=c.attr(k,'lip',i)[:,0];fb=c.attr(k,'fb',i)[:,0];a=np.arctan2(p[:,1],p[:,0]-J0['hip'][0]-.02);rb=np.cos(a*150);c.h[i]+=rb*.00028;c.col[i]*=(1+rb*.07)[:,None];c.col[i]=mix(c.col[i],c.col[i]*.55,lip*.8)
    zt=zh+.140;paint.seamline(c,i,p[:,2]-zt-.012,.0008);paint.stitch(c,i,p[:,2]-zt-.012,a*.13,off=.003,col='#8d8e76',k=.6)
    # Hotpants
    i,p,tl,fb=denim(c,nm['hot'],'#6289b8','#b4cbe4',dirt=.04,worn=.62);k=nm['hot'];lip=c.attr(k,'lip',i)[:,0];tw=noise(p,160,5);c.col[i]=mix(c.col[i],srgb('#f0f4f8')*np.ones((len(i),1)),np.clip(lip*.8+ss(.05,.13,tl+(tw-.5)*.05)*.5,0,1)*.75);paint.seamline(c,i,np.where(np.abs(p[:,1])>.06,fb,9),.0011);paint.stitch(c,i,np.where(np.abs(p[:,1])>.06,np.abs(fb),9),p[:,2],off=.004,col='#c98a3a');paint.seamline(c,i,p[:,1],.0011);zp=zh+.092;paint.stitch(c,i,p[:,2]-(zp-.040),np.arctan2(p[:,1],p[:,0])*.14,off=.0,col='#c98a3a')
    for sg in(-1,1):   # Gesäßtaschen, Vordertaschen
        q=np.maximum(np.abs(p[:,1]-sg*.082)-.052,np.abs(p[:,2]-zh-.005)-.055)+.5*np.maximum(-(p[:,2]-zh+.030),0)*np.abs(p[:,1]-sg*.082)/.05*.35;o_=fb<-.0;c.h[i]+=ss(.001,-.001,q)*o_*.0010;paint.seamline(c,i,np.where(o_,q,9),.0011);paint.stitch(c,i,np.where(o_&(q<0),-q,9),p[:,1]+p[:,2],off=.004,col='#c98a3a')
        e=np.hypot((p[:,1]-sg*.150)/.085,(p[:,2]-zp+.030)/.070)-1;paint.seamline(c,i,np.where((fb>0),e*.075,9),.0014);paint.stitch(c,i,np.where((fb>0),e*.075,9),p[:,1]+p[:,2],off=.004,col='#c98a3a')
    rips=[(.095,-.055,.020),(-.085,-.045,.024)]
    for y0,z0,w in rips: e=np.hypot((p[:,1]-y0)/1.5,p[:,2]-zh-z0)+(tw-.5)*.012;h=ss(w*.5,w*.3,e)*(fb>0);c.col[i]=mix(c.col[i],srgb('#eaf0f7')*(.7+.4*np.abs(np.sin(p[:,2]*1500)))[:,None],h*.85)
    for n in('wrist','wrist2'): leather(c,nm[n],'#19191e',rough=.4)
    leather(c,nm['belt'],'#1c1a1c',rough=.45);i=c.sel(nm['buckle']);c.col[i]=[.80,.80,.84];c.rough[i]=.2
    # Sneaker
    k=nm['shoeF'];i=paint.cloth(c,k,'#1a1a1e',rough=.8,var=.14,dirt=.12,seed=9);p,t_,dy=shoecoord(c,k,i);cap=ss(.80,.805,t_+dy*dy*16);wv=np.sin(p[:,0]*3400)*np.sin(p[:,2]*3400+p[:,1]*3400);c.h[i]+=wv*.0001*(1-cap);c.col[i]=mix(c.col[i],srgb('#e8e5dc')*np.ones((len(i),1)),cap);c.rough[i]=np.where(cap>.5,.45,c.rough[i]);paint.seamline(c,i,(t_+dy*dy*16-.803)*.28,.0012);tn=np.abs(dy)-(.019+.010*(1-t_));paint.seamline(c,i,np.where((t_>.38)&(t_<.79),tn,9),.0012);paint.stitch(c,i,np.where((t_>.38)&(t_<.79),tn,9),p[:,0],off=.004,col='#d8d4ca',k=.8)
    rubbersole(c,nm['soleF'],'#eae6dc',line_='#1a1a1e',dirt=.25);paint.cloth(c,nm['laceF'],'#ece9e2',rough=.8,var=.1);k=nm['sockF'];i=paint.cloth(c,k,'#e6e4e0',rough=.92,var=.08);cs_=c.attr(k,'cs',i);rb=np.cos(np.arctan2(cs_[:,1],cs_[:,0])*30);c.h[i]+=rb*.0004;c.col[i]*=(1+rb*.05)[:,None]
BODY=None
def groups(nm):   # die Haarkappe schattet nicht auf die Stirn
    A=list(range(len(nm)));h=nm.index('head');H=[k for k,n in enumerate(nm) if n in('hair','bun','strands','strandsF')];return [([k for k in A if k!=h],A),([h],[k for k in A if k not in H])]
def make(S='1536'):
    global BODY
    blu.reset();b=BODY=body();fig.make(N_,zones(parts(b),dict(shoeF=3,shoeB=3)),paintf,b,int(S),groups=groups)
