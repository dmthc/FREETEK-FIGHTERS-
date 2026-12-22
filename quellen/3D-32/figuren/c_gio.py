# GEO: braune Kappe verkehrt herum mit silbernem Emblem, dunkelbraunes Haar mit Pony, drei lange Zöpfe mit bunten Perlen, brauner Hoodie mit rotem Kapuzenfutter und roten Kordeln, schwarze 3/4-Hose, Socken in Sandalen, Pilz-Beutel
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from scipy.ndimage import gaussian_filter1d as g1,minimum_filter1d as mn1
N_='gio';OUT=wear.OUT
def body(): return rig.Body(dict(gender=1.,age=.50,muscle=.44,weight=.42,height=.56,proportions=.62),{'head/head-oval':.35,'nose/nose-hump':-.1,'nose/nose-scale-vert':.15,'chin/chin-height':.2,'cheek/*-cheek-bones':.25,'eyes/*-eye-height2':.35,'eyes/*-eye-scale':.12,'head/head-angle':0},1.74,80.5,sole=.022,post=lambda v:grow(v,1.09,1.10,1.0))
def zh_(b): return b.J0['hip'][2]-.012
def hoodie():
    blu.reset();b=body();S=wear.suit(b);g_top('gio_hoodie',b,S,zh_(b),1.90,[(0,.016),(.09,.026),(.3,.030),(.7,.026),(1,.018),(1.3,.012)],[(-.2,.020),(.3,.026),(1.,.028),(1.6,.027),(1.79,.010),(1.9,.008)],'hoodie',neck=(.040,.14),pins=('hem','cuff','neck'),pinw=dict(hem=.050,cuff=.035,neck=.04),frames=42,move=18,shrink=-.05)
def pants():
    blu.reset();b=body();S=wear.suit(b);g_pants('gio_pants',b,S,(.005,.012,.024,.036,.042,.046,.046),1.45,.085,'cotton',ln=1.02,frames=38,move=16,shrink=-.03)
def fc(C): return C[:,0],C[:,1],C[:,2]
def hairset(b,hd,bvall):
    m=mt.M(hd.V,hd.F,hd.A);x,y,z=fc(hd.A['C']);ax=np.abs(x);fr=ss(.50,.75,z)*ss(7.74,7.80,y)*ss(8.02,7.96,y)*ss(.66,.56,ax);sd=ss(.60,.68,ax)*ss(7.36,7.44,y)*ss(7.95,7.86,y)*ss(-.25,-.1,z)*ss(.98,.88,z);bk=ss(6.62,6.72,y+.0*z)*ss(7.66,7.56,y)*ss(.12,.0,z);r=[]
    for k,(dn,rad,sdn) in enumerate(((fr,.0060,2),(sd,.0066,3),(bk,.0078,4))):
        P_,N,A=head.scatter(m,dn+1e-9,rad,sdn,('C',));c=A['C'];rs=np.random.RandomState(sdn);n=len(P_);cx=c[:,0]
        if k==0: D=N*.55+np.array([.25,0,-.75])+np.stack([0*cx,-np.sign(cx+.12)*(.10+.35*np.abs(cx+.12))+rs.randn(n)*.16,rs.randn(n)*.08],1);L=.040*(1+rs.randn(n)*.18);bd=np.stack([-.55+rs.randn(n)*.08,rs.randn(n)*.12,-.35+0*cx],1);w=.0085;sg=4
        elif k==1: D=N*.16+np.array([-.30,0,-1.])+rs.randn(n,3)*.07;L=.030*(1+rs.randn(n)*.2);bd=np.stack([-.15+0*cx,-np.sign(-cx)*.10,-.1+0*cx],1);w=.0085;sg=3
        else: D=N*.28+np.array([-.05,0,-1.])+rs.randn(n,3)*.08;L=(.052+.012*rs.rand(n))*np.clip((c[:,1]-6.35)/.7,.35,1.);bd=np.stack([.35+0*cx,rs.randn(n)*.06,-.2+0*cx],1);w=.0105;sg=3
        r.append((P_,D,L,w*(1+rs.randn(n)*.15),N,sg,bd,np.stack([rs.randn(n)*.3,rs.randn(n),rs.randn(n)*.2],1)))
    return[head.cards(P_,D,L,w,N*.8+outward(P_,b)*.4,sg,bd,None,taper=.7,seed=7+i) for i,(P_,D,L,w,N,sg,bd,sv) in enumerate(r)]
def capfringe(b,hd):
    """Haar unter der Kappe: Pony in die Stirn, Seiten über die Schläfen, hinten in den Nacken (breite, flache Strähnen)"""
    import ravkit as rk
    m=mt.M(hd.V,hd.F,hd.A);x,y,z=fc(hd.A['C']);ax=np.abs(x);fr=ss(.50,.75,z)*ss(7.72,7.80,y)*ss(8.06,7.98,y)*ss(.70,.58,ax);sd=ss(.55,.66,ax)*ss(7.40,7.50,y)*ss(8.02,7.92,y)*ss(-.25,-.1,z)*ss(1.02,.90,z);bk=ss(6.62,6.72,y)*ss(7.80,7.68,y)*ss(.16,.02,z);out=[]
    for k,(dn,n,rad,sdn) in enumerate(((fr,34,.0072,2),(sd,44,.0070,3),(bk,64,.0088,4))):
        P_,N,c=rk.scat(m,dn+1e-9,n,rad,sdn);rs=np.random.RandomState(sdn);n=len(P_);cx=c[:,0]
        if k==0: D=N*.42+np.array([.10,0,-.85])+np.stack([0*cx,-np.sign(cx+.10)*(.05+.30*np.abs(cx+.10)),0*cx],1)+rs.randn(n,3)*.10;L=.046*(1+rs.randn(n)*.16);w=.0062
        elif k==1: D=N*.30+np.array([.02,0,-1.])+rs.randn(n,3)*.09;L=np.where(c[:,2]>.70,.056,.040)*(1+rs.randn(n)*.16);w=.0062
        else: D=N*.34+np.array([-.04,0,-1.])+rs.randn(n,3)*.09;L=(.058+.016*rs.rand(n))*np.clip((c[:,1]-6.30)/.8,.40,1.);w=.0072
        Q=rk.drape(BV(hd.V,hd.F),P_-N*.001,D,L,6,(0,0,-.30),.0035+.0060*rs.rand(n),.6);t=rk.tubes(Q,w*(1+rs.randn(n)*.15),4,seed=sdn,flat=.34,up=N,prof=lambda t:np.interp(t,[0,.2,.6,.85,1],[.75,1,.90,.52,.06]),vr=(.05,.98));out.append(t)
    r=head.jn(*out);r.cuv=[u for t in out for u in t.cuv];return r
def braids(b,hd,surf):
    bv=BV(*surf);bh=BV(hd.V,hd.F);H=b.J['neck'];dm=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.616;ztop=b.J['eyF'][2]-.34*dm;o=[];bead=[]
    for i,(y0,y1,L,sd) in enumerate(((-.030,-.052,.40,1),(.002,.008,.45,2),(.034,.060,.37,3))):
        t=np.linspace(0,1,40);z=ztop-L*t;y=y0+(y1-y0)*smoothstep(0,.5,t)+.004*np.sin(t*7+sd);x=[]
        for a,c in zip(y,z): q=bv.ray_cast((-.7,a,c),(1,0,0));x.append(q[0][0] if q[0] is not None else np.nan)
        x=np.array(x);ok=~np.isnan(x);x=np.interp(t,t[ok],x[ok]);x=mn1(x,7);xh=[]
        for a,c in zip(y,z): q=bh.ray_cast((-.7,a,c),(1,0,0));xh.append(q[0][0] if q[0] is not None else np.nan)
        xh=np.array(xh);ok=~np.isnan(xh);xh=np.interp(t,t[ok],xh[ok]);k_=smoothstep(.02,.24,t);x=xh*(1-k_)+x*k_;x=g1(x,2.4,mode='nearest')-.0065;P_=np.stack([x,y,z],1);n0=P_[0]+[.014,0,.010];P_=np.r_[[n0],P_];B=braid(P_,.0052,seg=5,turns=L/.036,n=int(L/.0056));m=mt.join(B);tt=m.A['along'][:,0];W=np.zeros((len(m.V),rig.NB));k=smoothstep(.02,.35,tt);tk=smoothstep(.25,.9,tt)*.45;W[:,2]=1-k;W[:,rig.FB['hair']]=k*(1-tk);W[:,1]=k*tk;m.A['W']=W;m.A['bi']=np.full((len(m.V),1),float(i));o.append(m)
        s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P_,axis=0),axis=1))];s/=s[-1]
        for j,(q,ci) in enumerate(((.60+.03*i,i),(.66+.03*i,i+2),(.90,i+1),(.945,i+4),(1.0,i+3))):
            p=np.array([np.interp(q,s,P_[:,a]) for a in range(3)]);p2=np.array([np.interp(min(1,q+.02),s,P_[:,a]) for a in range(3)]);p1=np.array([np.interp(q-.02,s,P_[:,a]) for a in range(3)]);d=rig.nz(p2-p1);rr=.0092-.0022*q;e=head.lathe([(rr*.55,-.0045),(rr*.95,-.0032),(rr,0),(rr*.95,.0032),(rr*.55,.0045)] if q<1 else [(0,-.006),(rr*.9,-.004),(rr,.001),(rr*.7,.005),(0,.007)],10,p,d,(1,0,0));e.A['ci']=np.full((len(e.V),1),float(ci%6));k=smoothstep(.02,.35,q);tk=smoothstep(.25,.9,q)*.45;head.solid(e,{'head':1-k,'hair':k*(1-tk),'torso':k*tk});bead.append(e)
    return head.jn(*o),head.jn(*bead)
def parts(b):
    S=wear.suit(b);J=b.J0;Jv=b.J;zn=J['neck'][2];zs=J['shF'][2];zh=zh_(b);pp,hd=stdhead(b,vneck=.05);pp+=stdhands(b);dm=np.linalg.norm(Jv['eyF']-Jv['eyB'])/.616
    # Kappe
    rim=lambda f:(7.715+.235*np.cos(f)-.045*np.cos(2*f)-7.284)*dm-.012;C=cap6(b,hd,True,rim,.0070,.009,False,.066,panel=.008);cp,U=C['cap'];pp.append(P('cap',cp,U,0,cp.A['W'],(1100,420,130),1.25));br,U=C['brim'];pp.append(P('brim',br,U,0,br.A['W'],(300,110,40),1.));pp.append(P('btn',C['btn'],head.fuv(C['btn']),0,C['btn'].A['W'],(50,20,0),1.,N=C['btn'].A['N']))
    G,f=C['G'],C['f'];sv=np.r_[0,np.cumsum(np.linalg.norm(np.diff(G[0],axis=0),axis=1))];gp=lambda q:np.array([np.interp(q,sv,G[0][:,a]) for a in range(3)]);p=gp(.061);tv=gp(.066)-gp(.056);nn=rig.nz(np.cross(np.array([0,1.,0]),-tv));nn=nn*np.sign(nn[0]);e=head.lathe([(0,.0026),(.0085,.0026),(.0098,.0020),(.0106,.0004),(.0107,-.003)][::-1],22,p+nn*.0004,nn,(0,0,1));pp.append(P('emb',head.solid(e,'head'),head.fuv(e),4,e.A['W'],(110,40,14),1.6,N=e.A['N']))
    # Hoodie, Kapuze, Tasche, Kordeln
    hh,U,h,V=finish('gio_hoodie',.0040,.016);pp.append(P('hoodie',hh,U,0,hh.A['W'],(4200,1500,460),1.));P0=h.A['P0'];fb=h.A['fb'][:,0]
    ho,Uh=hood(b,h,V);pp.append(P('hood',ho,Uh,0,ho.A['W'],(1500,520,160),1.))
    y=np.abs(P0[:,1]);zz=P0[:,2]-zh;fk=np.minimum(np.minimum(zz-.055,.225-zz),np.minimum(.118-y,.118-y-(zz-.10)*.50));fk=np.where(fb>.0,fk,-.01);pk,Up=layer(h,V,fk,lambda m:.0042+.004*smoothstep(.0,.05,np.abs(m.A['P0'][:,1])),sm=0);pp.append(P('pocket',pk,Up,0,pk.A['W'],(700,240,70),1.))
    co,ce=cords(b,h,V,.030,-.045,.165);pp.append(P('cord',co,head.fuv(co),0,co.A['W'],(300,90,24),.8,N=co.A['N']));pp.append(P('cordend',ce,head.fuv(ce),4,ce.A['W'],(70,30,0),.8,N=ce.A['N']))
    # Haare + Zöpfe
    pp.append(hairsheet(6.))
    cf_=capfringe(b,hd);pp.append(clumppart('hairc',cf_,(5200,1500,420),N=cf_.A['N']))
    su=one([(hd.V,hd.V,hd.F),(V,V,h.F),(ho.V,ho.V,ho.F)]);bm,bd=braids(b,hd,(su[1],su[2]));pp.append(P('braid',bm,head.fuv(bm),0,bm.A['W'],(2600,800,200),.8,N=bm.A['N']));pp.append(P('bead',bd,head.fuv(bd),3,bd.A['W'],(900,260,60),.7,N=bd.A['N']))
    # Hose
    hh,U,h2,V2=finish('gio_pants',.0032,.012,loops=lambda h:wear.loops(h)[1:]);kp=[i for i,f_ in enumerate(hh.F) if hh.V[f_][:,2].min()<J['hip'][2]+.045];hh.F=[hh.F[i] for i in kp];U=[U[i] for i in kp];hh.compact();pp.append(P('pants',hh,U,0,hh.A['W'],(2400,860,260),.9))
    za,zk=Jv['anF'][2],Jv['knF'][2];pp+=legskin(b,za+.06,zk+.06,tri=(420,160,50))
    # Socken + Sandalen
    for q in'FB':
        m=shoe.upper(S,q,1.50,off=.0032,toe=.001,collar=.001,sole=.022,toebox=.0);m.V=mt.lap(m,m.V,.4,2,lock=(m.V[:,2]<.0225)*1.);hm,V3,u3=wear.hem(m,m.V,garm.unwrap(seam_shoe(m)),[max(m.boundary(),key=lambda l:m.V[l][:,2].mean())],.0022,.010);pp.append(P('sock'+q,hm,u3,0,hm.A['W'],(620,230,80),.9))
        so,_=shoe.sole(m,h=.022,flare=.0055,toe_spring=.003);W=np.zeros((len(so.V),rig.NB));k=smoothstep(-.015,.02,so.V[:,0]-Jv['to'+q][0]);W[:,rig.FB['ft'+q]]=1-k;W[:,rig.FB['to'+q]]=k;so.A['W']=W;pp.append(P('sole'+q,so,soleuv(so),0,W,(300,120,50),.8))
        lo=m.V[m.V[:,2]<.10];x0,x1=lo[:,0].min(),lo[:,0].max();t=(m.V[:,0]-x0)/(x1-x0);z=m.V[:,2]-.022;f1=.052-np.abs(t-.72-z*.20);f2=.050-np.abs(t-.44+z*.45);f3=np.minimum(.040-np.abs(z-.052-t*.10)*1.0,.42-t)-.027;f4=np.where(t<.50,.012-np.abs(z-.050-.12*t),-1);zc=.082-z;g=np.maximum(np.minimum(np.maximum(f1,f2)*.25,np.where(t>.30,zc*.6,-1)),np.where(z<.080,f4,-1))
        st,Us=layer(m,m.V,g,.0032,sm=1);pp.append(P('strap'+q,st,Us,3,st.A['W'],(620,220,60),.9))
        bv=BV(st.V,st.F);bx=[]
        for tt,zz_ in((.72,.034),(.44,.050)):
            sy=-1 if q=='F' else 1;p0=np.array([x0+(x1-x0)*tt,Jv['an'+q][1]+sy*.2,zz_]);q_=bv.ray_cast(tuple(p0),(0,-sy,0))
            if q_[0] is None: continue
            n_=np.array(q_[1]);c_=np.array(q_[0]);tx=rig.nz(np.cross([0,0,1.],n_));up=np.cross(n_,tx);r_=np.stack([tx*c1*.0085+up*c2*.0110 for c1,c2 in((-1,-1),(1,-1),(1,1),(-1,1))]);pth=np.concatenate([np.linspace(r_[i],r_[(i+1)%4],4,endpoint=False) for i in range(4)])+c_+n_*.0018;bx.append(head.tubeuv(pth,.0013,5,closed=True))
        if bx: bb=head.jn(*bx);head.solid(bb,'ft'+q);pp.append(P('buck'+q,bb,head.fuv(bb),4,bb.A['W'],(160,50,0),.6,N=bb.A['N']))
    # Pilz-Beutel an der rechten Hüfte
    bv=BV(V2,h2.F);z0=Jv['hip'][2]-.010;q_=bv.ray_cast((Jv['hip'][0]+.015,-.6,z0),(0,1,0));o=np.array(q_[0])+[0,-.030,-.070] if q_[0] is not None else np.array([Jv['hip'][0],-.20,z0-.07]);ax=rig.nz([.04,-.06,1.]);bag=head.lathe([(0,0),(.020,.002),(.031,.012),(.0355,.028),(.033,.046),(.025,.060),(.019,.066),(.0205,.071),(.017,.073),(0,.0735)],20,o,ax,(1,0,0));bag.V=o+(bag.V-o)*[1.05,.82,1.];bag.A['N']=bag.normals();sh=head.lathe([(.007,.070),(.0065,.082),(.018,.0835),(.0245,.087),(.0255,.092),(.0225,.1005),(.014,.1075),(0,.1105)],20,o,ax,(1,0,0));sg=head.tubeuv(np.array([o+[0,.010,.070],o+[0,.022,.085],o+[0,.030,.105]]),.0022,6)
    Wp={'pelv':.45,'thF':.55}
    for n,m,c_,tr in(('bag',bag,3,(420,140,40)),('shroom',sh,3,(320,110,34)),('bagcord',sg,0,(40,16,0))): head.solid(m,Wp);pp.append(P(n,m,head.fuv(m),c_,m.A['W'],tr,1.1,N=m.A['N']))
    return pp
def paintf(c,nm):
    b=BODY;J=b.J0;zn=J['neck'][2];zs=J['shF'][2];zh=zh_(b);zc=b.J['eyF'][2]+.012
    stdpaint(c,nm,dict(base='#d6a282',red=.55,beard=.62,beardform='voll',beardc='#4a3222',brow='#35231a',browt=.056,browarc=.60,browy=.0,browk=.95,lips='#b87468',scalp=1.,scalpc='#2c1c14',age=.30),'#6b4a2c',dict(base='#d39f80'))
    k0=nm['head'];i=c.sel(k0);C=c.attr(k0,'C',i);mu=paint.beardmask(C[:,0],C[:,1],C[:,2],'schnurr');n=noise(C*[1.6,.6,1],46,8);c.col[i]=mix(c.col[i],srgb('#4c3323'),np.clip(mu*1.1,0,1)*(.35+.6*ss(.25,.7,n)))
    paint.hair(c,nm['_haar'],'#21130b','#40281a','#664328')
    # ---- Kappe
    for n in('cap','brim','btn'):
        i=paint.cloth(c,nm[n],'#6e4a2a',rough=.86,var=.16,seed=4,dirt=.12);p=c.P[i];tw=np.sin((p[:,2]+np.arctan2(p[:,1],p[:,0]-.03)*.09)*3800);c.h[i]+=tw*.00005;c.col[i]*=(1+tw*.05)[:,None]
    k=nm['cap'];i=c.sel(k);cs_=c.attr(k,'cs',i);a=np.arctan2(cs_[:,1],cs_[:,0]);s=c.attr(k,'s',i)[:,0];rr=c.attr(k,'rr',i)[:,0];lip=c.attr(k,'lip',i)[:,0];d=(((a+np.pi/6)%(np.pi/3)+0)-0);d=np.minimum(d,np.pi/3-d)*rr;paint.seamline(c,i,d,.0012);paint.stitch(c,i,d,s,off=.0045,col='#a67c4e',k=.8);paint.stitch(c,i,s,a*.1,off=.012,col='#a67c4e',k=.7);paint.stitch(c,i,s,a*.1,off=.018,col='#a67c4e',k=.5);c.col[i]=mix(c.col[i],srgb('#2b1c12'),lip*.85)
    for q in range(6):
        ac=q*np.pi/3;w=(a-ac+np.pi)%(2*np.pi)-np.pi;e=np.hypot(w*rr,s-.082);c.h[i]+=ss(.0042,.0034,e)*.0010-ss(.0018,.0012,e)*.003;c.col[i]=mix(c.col[i],srgb('#a67c4e'),ss(.0044,.0038,e)*ss(.0014,.0020,e)*.8);c.col[i]*=(1-ss(.0018,.0012,e)*.9)[:,None]
    ar=np.hypot(a*.105/.034,np.maximum(s-.017,0)/.028);hol=ss(1.02,.98,ar)*(s>.0168);p=c.P[i];hs=noise(np.c_[p[:,1]*900,p[:,2]*60,0*a],1.,3);c.col[i]=mix(c.col[i],mix(srgb('#1c120c')*np.ones((len(i),1)),srgb('#4a3222')*np.ones((len(i),1)),hs),hol);c.h[i]-=hol*.0022;c.rough[i]=np.where(hol>.5,.55,c.rough[i]);c.aox[i]*=1-.55*hol*ss(.70,1.,ar);c.h[i]+=ss(1.16,1.08,ar)*(1-hol)*(s>.0165)*.0010;paint.stitch(c,i,np.where(s>.017,(ar-1.13)*.031,9),a,off=.0,col='#a67c4e',k=.7);bu=np.maximum(np.abs(a*.105-.012)-.006,np.abs(s-.0085)-.0055);c.col[i]=mix(c.col[i],np.array([.70,.70,.72]),ss(.0003,-.0003,bu)*ss(-.0022,-.0016,bu));c.h[i]+=ss(.0003,-.0003,bu)*.0008
    k=nm['brim'];i=c.sel(k);t=c.attr(k,'t',i)[:,0];u=c.attr(k,'u',i)[:,0]
    for q in(.18,.34,.50,.66,.82,.94): c.h[i]-=ss(.022,.004,np.abs(t-q))*.0005;c.col[i]=mix(c.col[i],srgb('#94693f'),ss(.012,.004,np.abs(t-q))*.45*(np.sin(u*240)>-.3))
    k=nm['emb'];i=c.sel(k);U=c.attr(k,'s',i)[:,0];an=c.attr(k,'an',i)[:,0]*2*np.pi;c.col[i]=[.80,.81,.84];c.rough[i]=.24;rd=np.maximum(U.max()-U,0);st=ss(.0009,.0003,np.abs(rd-.0088))+ss(.12,.04,np.abs(((an/(2*np.pi)*3)%1)-.5)*rd/.006)*(rd<.0075)*(rd>.0015);c.h[i]-=np.clip(st,0,1)*.0007;c.col[i]*=(1-.45*np.clip(st,0,1))[:,None]
    # ---- Hoodie
    br='#6f4526'
    def fleece(k,col=br,seed=2):
        i=paint.cloth(c,k,col,rough=.90,var=.13,seed=seed,dirt=.12);p=c.P[i];n=noise(p*[1,1,.45],620,4);c.col[i]*=(.92+.18*n)[:,None];c.h[i]+=(noise(p,520,7)-.5)*.00012;return i
    k=nm['hoodie'];i=fleece(k);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0]);lip=c.attr(k,'lip',i)[:,0];z=p[:,2];tor=ta<.06
    paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0012);paint.stitch(c,i,np.where((ta>-.1)&(ta<.4),(ta-.06)*.28,9),an*.055,off=.0045,col='#8d6038',k=.6);paint.seamline(c,i,np.where(tor,fb,9),.0008)
    hw=(z<zh+.050)&tor;cu=ta>1.785;rib=np.where(hw,np.cos(np.where(np.abs(p[:,1])>.13,p[:,0],p[:,1])/.0034*np.pi),np.where(cu,np.cos(an*.036/.0034*np.pi),0))*(lip<.5);c.h[i]+=rib*.0007;c.col[i]*=(1+rib*.17-.10*(hw|cu))[:,None];paint.seamline(c,i,np.where(tor,z-zh-.050,9),.0012);paint.seamline(c,i,np.where(~tor,(ta-1.785)*.25,9),.0012);c.aox[i]*=1-lip*.4
    zq=b.J['shF'][2]-.145;paint.decal(c,'maskR',k,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(c.attr(k,'fb',i)[:,0]>0)&(c.attr(k,'ta',i)[:,0]<.06),0.,zq,.140,.146)
    k=nm['hood'];i=fleece(k,seed=5);v=c.attr(k,'v',i)[:,0];li=ss(.415,.395,v);p=c.P[i];c.col[i]=mix(c.col[i],srgb('#b3222a')*(.84+.28*fbm(p,60,3,2))[:,None],li);c.rough[i]=np.where(li>.5,.8,c.rough[i]);paint.seamline(c,i,(v-.405)*.25,.0014);paint.stitch(c,i,np.where(v>.4,(v-.405)*.25,9),c.attr(k,'phi',i)[:,0]*.10,off=.016,col='#8d6038',k=.7);ph=c.attr(k,'phi',i)[:,0];paint.seamline(c,i,np.where(v>.45,ph*.12,9),.0010);c.aox[i]*=1-.5*ss(.22,.05,v)
    k=nm['pocket'];i=fleece(k,seed=6);e=c.attr(k,'edge',i)[:,0];p=c.attr(k,'P0',i);y=np.abs(p[:,1]);zz=p[:,2]-zh;sl=(.118-y-(zz-.10)*.50);paint.stitch(c,i,np.minimum(np.minimum(zz-.055,.225-zz),np.minimum(.118-y,sl)),zz+y,off=.006,col='#8d6038',k=.8);c.h[i]+=ss(.018,.013,np.where(zz>.10,sl,9))*.0008;c.aox[i]*=1-e*.55
    i=paint.cloth(c,nm['cord'],'#c3202a',rough=.75,var=.1);p=c.P[i];c.h[i]+=np.cos(p[:,2]*4200+p[:,1]*3000)*.0003;c.col[i]*=(.9+.2*(np.cos(p[:,2]*4200+p[:,1]*3000)>0))[:,None];i=c.sel(nm['cordend']);c.col[i]=[.74,.74,.77];c.rough[i]=.3
    # ---- Zöpfe + Perlen
    k=nm['braid'];i=c.sel(k);U=c.uv0(k,i);al=c.attr(k,'along',i)[:,0];n=noise(np.c_[U[:,0]*5200,U[:,1]*260,0*al],1.,3)*.6+noise(np.c_[U[:,0]*9800,U[:,1]*300,0*al],1.,5)*.4;c.col[i]=np.clip(mix(srgb('#2f1f14')*np.ones((len(i),1)),srgb('#6d4c30')*np.ones((len(i),1)),ss(.25,.8,n)*(.75+.35*al)),0,1);c.rough[i]=.48;c.h[i]+=(n-.5)*.0009
    k=nm['bead'];i=c.sel(k);ci=np.round(c.attr(k,'ci',i)[:,0]).astype(int);pal=np.array([srgb(h) for h in('#d42a2a','#f0b41e','#1f9e58','#1ea6b8','#f1ece0','#7a3fb4')]);c.col[i]=pal[np.clip(ci,0,5)]*(.9+.2*fbm(c.P[i],90,2,2))[:,None];c.rough[i]=.25
    # ---- Hose, Beine, Socken, Sandalen
    i=paint.cloth(c,nm['pants'],'#1c1d23',rough=.82,var=.14,seed=8,dirt=.12);k=nm['pants'];p=c.attr(k,'P0',i);tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];paint.seamline(c,i,np.where(tl>-.8,fb,9),.0011);paint.stitch(c,i,np.where(tl>-.8,np.abs(fb),9),p[:,2],off=.0045,col='#3f414c',k=.8);paint.seamline(c,i,np.where(tl<.25,p[:,1],9),.0010);paint.stitch(c,i,np.where(lip<.5,(1.45-tl)*.40,9),p[:,1]+p[:,0],off=.018,col='#3f414c',k=.8);tw=np.sin((c.P[i][:,2]+c.P[i][:,1]*.7)*3600);c.h[i]+=tw*.00005;c.aox[i]*=1-lip*.4
    for sg in(-1,1):   # aufgesetzte Beintasche (gemalt)
        q=np.maximum(np.abs(fb+.005)-.052,np.abs(tl-.66)-.17)*1.;o=(p[:,1]*sg>.0)*(np.abs(c.attr(k,'cs',i)[:,1])>.5)*(c.attr(k,'cs',i)[:,1]>0);d=np.maximum(np.abs(fb+.005)-.052,(np.abs(tl-.66)-.17)*.42);c.h[i]+=ss(.001,-.001,d)*o*.0011;paint.seamline(c,i,np.where(o>0,d,9),.0010);paint.stitch(c,i,np.where((o>0)&(d<0),-d,9),fb+tl*.4,off=.004,col='#3f414c',k=.8);fl=np.where(o>0,(tl-.565)*.42,9);paint.seamline(c,i,np.where(d<0,fl,9),.0016)
    paint.skin(c,nm['legF'],dict(base='#d3a081',head=False,red=.3,vein=1.1));i=c.sel(nm['legF']);p=c.P[i];hr=ss(.62,.80,noise(p*[1,1,.22],620,4))*ss(.45,.6,fbm(p,16,2,3));c.col[i]=mix(c.col[i],srgb('#3f2b1f'),hr*.40)
    for q in'FB':
        k=nm['sock'+q];i=paint.cloth(c,k,'#33353d',rough=.92,var=.10);cs_=c.attr(k,'cs',i);tl=c.attr(k,'tl',i)[:,0];rb=np.cos(np.arctan2(cs_[:,1],cs_[:,0])*30)*(tl<1.9);c.h[i]+=rb*.0004;c.col[i]*=(1+rb*.10)[:,None];s=ss(.006,.005,np.abs((tl-1.545)*.4))+ss(.003,.002,np.abs((tl-1.58)*.4));c.col[i]=mix(c.col[i],srgb('#b81f26'),np.clip(s,0,1)*.85)
        rubbersole(c,nm['sole'+q],'#4a3220','#1d1612',line_=None,dirt=.35,h=.022);k=nm['strap'+q];i=leather(c,k,'#7a4a26',rough=.5,var=.18,seed=3,dirt=.15);e=c.attr(k,'edge',i)[:,0];c.col[i]*=(1-e*.45)[:,None]
        if 'buck'+q in nm: i=c.sel(nm['buck'+q]);c.col[i]=[.72,.70,.62];c.rough[i]=.3
    # ---- Beutel
    i=leather(c,nm['bag'],'#8a5a2c',rough=.5,var=.22,dirt=.2);k=nm['bag'];an=c.attr(k,'an',i)[:,0]*2*np.pi;s=c.attr(k,'s',i)[:,0];c.h[i]+=np.cos(an*9)*.0012*ss(.052,.078,s);c.col[i]*=(1-.22*(np.cos(an*9)<-.3)*ss(.052,.078,s))[:,None];paint.stitch(c,i,np.abs(np.sin(an))*.03,s,off=.002,col='#d8b070',k=.8);i=paint.cloth(c,nm['bagcord'],'#3b2614',rough=.7)
    k=nm['shroom'];i=c.sel(k);s=c.attr(k,'s',i)[:,0];an=c.attr(k,'an',i)[:,0]*2*np.pi;p=c.P[i];st=ss(.0128,.0118,s);c.col[i]=mix(srgb('#c4161c')*(.86+.25*fbm(p,60,2,3))[:,None],srgb('#efe4cc')*np.ones((len(i),1)),np.clip(st+ss(.0245,.0225,s),0,1));top=s.max()-s
    for a0,r0,w in((0,0,.0050),(1.,.0135,.0038),(2.4,.012,.0044),(3.7,.0150,.0036),(5.1,.0125,.0042),(.3,.0235,.0030),(1.9,.0245,.0034),(3.0,.0235,.0030),(4.4,.0240,.0034),(5.7,.0245,.0030)): d=np.sqrt(np.maximum(top**2+r0**2-2*top*r0*np.cos(an-a0),0));q=ss(w,w-.0008,d)*(s>.026);c.col[i]=mix(c.col[i],srgb('#f6efe0')*np.ones((len(i),1)),q);c.h[i]+=q*.0012
    c.rough[i]=.35
BODY=None
def make(S='1536'):
    global BODY
    blu.reset();b=BODY=body();fig.make(N_,zones(parts(b),dict(hoodie=1,hood=1,pocket=1,pants=2,cap=3,brim=3,btn=3,cord=5)),paintf,b,int(S))
