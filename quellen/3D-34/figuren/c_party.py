# FEIERNDE BULLEN: pm (Mann: Herzchen-Boxershorts, Krawatte als Stirnband, Tennissocken, Stiefel, Koppel), pw (Frau: Sport-Top, Hotpants, Dienstmütze, Pferdeschwanz)
import c_cop
from c_cop import *
from jk import facebits,jskin,marks,mirpart,wlike
from ravkit import crop,cen,wring,shades,slickcap,ponytail,fcrop
import c_rave
sfr=c_rave.sfr
CP=dict(pm='cm',pw='cw');NP_='pm'
def cf(): return c_cop.CF[CP[NP_]]
def boxer():
    blu.reset();b=c_cop.CF['cm']['body']();S=wear.suit(b)
    g_pants('pm_boxer',b,S,(.008,.012,.026,.036,.040),.56,.066,'cotton',otl=(-1,-.05,.15,.40,.56),ln=1.02,frames=36,move=14,shrink=-.02,pinw=.022)
def tie(b,sf):
    """Krawatte als Stirnband: Band, Knoten an der Seite, zwei hängende Enden"""
    c=cen(b);bv=BV(sf.V,sf.F);f=np.linspace(0,2*np.pi,44,endpoint=False);zf=c[2]+.040+.016*np.cos(f)-.004*np.sin(f);r=np.array([radial(bv,c,z,np.array([g]))[0] for z,g in zip(zf,f)]);r=gf(r,1.4,mode='wrap')+.0035;Q=np.stack([c[0]+np.cos(f)*r,np.sin(f)*r,zf],1);sh=[(-.12,-1),(.12,-1),(.12,1),(-.12,1)];L=[head.tubeuv(Q,.0165*(1+.10*np.sin(3*f+1)),shape=sh,up=np.tile([0,0,1.],(44,1)),closed=True)]
    fa=-1.92;j=np.argmin(np.abs(((f-fa+np.pi)%(2*np.pi))-np.pi));o=Q[j];n=rig.nz([np.cos(f[j]),np.sin(f[j]),0]);kn=head.box((.024,.030,.034),o+n*.010,frame(n),.010);L.append(kn);t=np.linspace(0,1,14)
    for ln,w0,w1,dx,dy in((.225,.012,.034,-.030,-.060),(.150,.010,.020,.034,-.040)):
        P_=o+n*.014+np.stack([dx*t**.8,dy*np.sin(np.minimum(t*2.2,1.57))+.030*t**2*np.sign(-dy)*.0,-ln*t**1.15+.012*np.sin(t*3.1)],1);w=np.interp(t,[0,.12,.84,.97,1],[w0,w0*1.1,w1,w1*.35,.0015]);L.append(head.tubeuv(P_,w,shape=[(-.10,-1),(.10,-1),(.10,1),(-.10,1)],up=np.tile(rig.nz([1.,.12*np.sign(dx),.15]),(14,1))))
    m=head.solid(head.jn(*L),'head');return m
def rcubes(b,at,n=(3,3),s=.036,seed=1,W='pelv'):
    """Mosaik-Zensur (der alte Witz): grobe Würfel mit flachen Seiten, darunter ist immer Kleidung"""
    rs=np.random.RandomState(seed);V=[];F=[];N=[];K=[];U=[];q=0
    for i in range(n[0]):
        for j in range(n[1]):
            c=at+np.array([rs.uniform(-.006,.008),(i-(n[0]-1)/2)*s,(j-(n[1]-1)/2)*s]);h=s*.496
            for ax in range(3):
                for sg in(-1,1):
                    a,b_=(ax+1)%3,(ax+2)%3;Q=[(-1,-1),(1,-1),(1,1),(-1,1)]
                    if sg<0: Q=Q[::-1]
                    for x,y in Q: v=np.zeros(3);v[ax]=sg;v[a]=x;v[b_]=y;V.append(c+v*h);e=np.zeros(3);e[ax]=sg;N.append(e);K.append(i*n[1]+j)
                    F.append([q,q+1,q+2,q+3]);U.append(np.array([[x*h+q*.2,y*h] for x,y in Q]));q+=4
    m=head.solid(mt.M(np.array(V),F,{'kx':np.array(K,float)[:,None],'N':np.array(N)}),W);return m,U
def parts(b):
    S=wear.suit(b);fem=cf()['fem'];J0,J=b.J0,b.J;zs=J0['shF'][2];zh=J0['hip'][2];nx=J0['neck'][0];zn=J0['neck'][2]
    hd=head.skin(b,[0,2],1,pre=lambda C,V:(C[:,1]>4.8)&(np.abs(C[:,0])<2.),keep=[lambda m:sfr(m.A['C'])]);p=P('head',hd,head.fuv(hd),1,hd.A['W'],(4200,1400,400),1.5,N=hd.A['N'],flags=['LockBorder']);p.uvk=hd.uvk;pp=[p]+facebits(b);H=stdhands(b,(1050,360,110),.85);pp+=H;pp.append(hairsheet(6.))
    # Schuhe, Socken, Beine
    pp+=boots(b,S,off=.0065);sk,V5,U5=suitpart(b,S,[lambda m:np.where(fld(m,'sd')<0,fld(m,'tl')-1.36,-1),lambda m:1.72-fld(m,'tl')],.0042,1);sk.V=V5;hs_,V6,U6=wear.hem(sk,V5,U5,[max(sk.boundary(),key=lambda l:V5[l][:,2].mean())],.0028,.008);hs_.V=V6;ps=P('sockF',hs_,U6,0,hs_.A['W'],(300,104,30),.8);pp+=[ps,mirpart(ps,'sockB')]
    an,kn=J['anF'][2],J['knF'][2];L_=legskin(b,an+.52*(kn-an),J['hip'][2]-.010,tri=(1100,380,110),dens=.85,name='leg');pp+=L_
    zp_=zh+.050
    if not fem:
        def ks(V0,C,Vv,m): W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);g=np.maximum(V0[:,2]-(zh+.020),(aw-.5)*.12);return np.where(C[:,1]>5.0,np.minimum(g,-sfr(C)),g)
        ap,_=jskin(b,ks,(3400,1150,320),k2=.62,dens=1.0,name='body');ap.flags=['LockBorder'];pp.append(ap)
        hh,U,h,V=finish('pm_boxer',.0028,.012);pp.append(P('boxer',hh,U,0,hh.A['W'],(1700,600,170),1.5));f=np.minimum(h.A['P0'][:,2]-(zh+.036),(zh+.074)-h.A['P0'][:,2]);wb,Uw=layer(h,V,f,.0030,sm=1);pp.append(P('waist',wb,Uw,0,wb.A['W'],(420,150,44),.8))
        cr=crop(b,hd);pp.append(clumppart('hair',cr,(4600,1300,340),N=cr.A['N'] if 'N' in cr.A else None));cp=haircap(b,hd,lambda C:fcrop(C),.0012,(620,220,80),.95,'hcap');cp.cls=2;pp.append(cp);pp.append(clumppart('mo',moustache(b,hd),(1000,340,110)))
        t=tie(b,one([(hd.V,hd.V,hd.F)]) if False else mt.M(hd.V+hd.normals()*.006,hd.F));pp.append(P('tie',t,head.fuv(t),0,t.A['W'],(560,200,60),.95,N=t.A['N'] if 'N' in t.A else None))
        zb=zp(b,zh+.006);cu,Uc_=rcubes(b,np.array([V[np.abs(V[:,2]-zb)<.03][:,0].max()+.008,0,zb-.030]),(3,3),.044);pp.append(P('k_mos',cu,Uc_,0,cu.A['W'],(108,108,108),.12,N=cu.A['N']))
        VT,FT=V,h.F
    else:
        M=marks(b,S);nf=cA.nk(M);zu=M['zb']-.078;S1,_=mt.subdiv(S,1)
        tk,V1,U1=suitpart(b,S1,[lambda m:np.where((fld(m,'ta')<.25),nf(*m.A['P0'].T),-1),lambda m:m.A['P0'][:,2]-zu],.0032,1,sm=12,lock=lambda h:np.isin(np.arange(len(h.V)),[a for l in h.boundary() for a in l])*1.);h2_,V2_,U2_=wear.hem(tk,V1,U1,tk.boundary(),.0026,.012);h2_.V=V2_;pp.append(P('top',h2_,U2_,0,h2_.A['W'],(1500,520,150),1.1,zone=Z['uni']))
        def ks(V0,C,Vv,m):
            W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);x,y,z=V0.T;up=np.where(z>M['zb']-.02,-nf(x,y,z)+.012,-1);up=np.where((z>M['zb']+.02)&(np.abs(y)<.10)&(np.abs(y)>.06),np.maximum(up,.004),up);g=np.maximum(up,(aw-.5)*.12);belly=np.minimum(z-(zp_-.040),(zu+.016)-z);g=np.maximum(g,np.where(aw<.3,belly,-1));return np.where(C[:,1]>5.0,np.where(sfr(C)>-.35,np.minimum(np.maximum(g,np.where((z>M['zb']+.05)&(sfr(C)>-.12),.01,-1)),-sfr(C)),g),g)
        ap,_=jskin(b,ks,(3000,1000,280),k2=.62,dens=1.0,name='body');ap.flags=['LockBorder'];pp.append(ap)
        hem=lambda m:.180+.030*ss(.03,-.07,fld(m,'fb'))-fld(m,'tl');pa,V3,U3=suitpart(b,S,[lambda m:zp_+.026-m.A['P0'][:,2],lambda m:np.where(fld(m,'tl')>-.95,hem(m),1.)],lambda h:.0045+.0060*smoothstep(-.05,.12,fld(h,'tl')),2,sm=3);h3,V4,U4=wear.hem(pa,V3,U3,pa.boundary(),.0030,.012);h3.V=V4;pp.append(P('hot',h3,U4,0,h3.A['W'],(1500,520,150),.95,zone=Z['pants']))
        surf=one([(hd.V,hd.V,hd.F),(tk.V*0+V1,V1,tk.F),(ap.m.V,ap.m.V,ap.m.F)]);d,ta_,ti=ponytail(b,hd,(surf[1],surf[2]));sc=slickcap(b,hd,[d],'hcap',part=False);pp.append(sc);pp.append(clumppart('tail',ta_,(2300,760,220),N=ta_.A['N'] if 'N' in ta_.A else None));pp.append(P('htie',ti,head.fuv(ti),0,ti.A['W'],(160,50,14),.6,N=ti.A['N']))
        pp+=servicecap(b,hd)+kepi(b,hd);zb=zp(b,zh+.006);cu,Uc_=rcubes(b,np.array([V3[np.abs(V3[:,2]-zb)<.03][:,0].max()+.010,0,zb-.026]),(3,3),.038);pp.append(P('k_mos',cu,Uc_,0,cu.A['W'],(108,108,108),.12,N=cu.A['N']));VT,FT=V3,pa.F
    # Koppel mit leerem Holster, Party-Brille, Knicklichter
    bl,_=beltset(b,S,zh+(.040 if not fem else .046),.034 if not fem else .013);pp+=[p for p in bl if p.name!='pistol']
    ln,fr=shades(b,hd);pp.append(P('k_shade_lens',ln,garm.unwrap(ln),5,ln.A['W'],(420,150,44),1.,zone=8));pp.append(P('k_shade_fr',fr,head.fuv(fr),3,fr.A['W'],(420,140,36),.6,N=fr.A['N']))
    sk_={q:[p for p in pp if p.name in('hand'+q,'body')] for q in'FB'};ne=[wring(b,sk_[q],q,t0,w_) for q,t0,w_ in(('F',1.925,.013),('B',1.925,.013),('B',1.855,.010))];nm_=mt.join([x for x,_ in ne]);uu=[];[uu.extend(np.asarray(u_)+[i*.25,0] for u_ in u) for i,(x,u) in enumerate(ne)];p=P('neon',nm_,uu,0,nm_.A['W'],(660,200,60),.5,zone=10);p.emis=1.1;pp.append(p)
    for p in pp:
        if p.name in('head','handF','handB','body','legF','legB'): p.zone=Z['skin']
    return pp
def hearts(u,v,sz=.058):
    """Herzchen im versetzten Raster → 0..1"""
    r=np.floor(v/sz);uu=u/sz+.5*(r%2);x=np.abs(uu-np.floor(uu)-.5)*2.7;y=(v/sz-r-.5)*2.7;d=np.hypot(x-.44,y-.34)-.50;t=np.maximum((x-(y+.98)*.72)*.81,y-.36);f=np.minimum(d,t);return ss(.03,-.03,f)
def paintf(c,nm):
    b=BODY;J0=b.J0;zs,zh=J0['shF'][2],J0['hip'][2];q=cf();fem=q['fem'];sk=q['sk'];stdpaint(c,nm,sk,q['eye'],dict(base=sk['base']));paint.skin(c,nm['body'],dict(base=sk['base'],head=False,red=.45,vein=.5,body=1.));paint.skin(c,nm['legF'],dict(base=sk['base'],head=False,red=.35,vein=.4,body=1.))
    paint.hair(c,nm['_haar'],*(('#2a1a10','#3a2416','#5a3a22') if not fem else ('#3a2414','#6a4424','#8a5e34')))
    k=nm['shoeF'];i=leather(c,k,'#141417',rough=.30,var=.10);p,t,dy=shoecoord(c,k,i);tl=c.attr(k,'tl',i)[:,0];cap=ss(.77,.775,t+dy*dy*10);paint.seamline(c,i,(t+dy*dy*10-.772)*.28,.0014);c.rough[i]=np.where(cap>.5,.20,c.rough[i]);paint.stitch(c,i,(t+dy*dy*10-.772)*.28,dy,off=.0045,col='#3a3a40',k=.8);rubbersole(c,nm['soleF'],'#18181b',tread='#101012',dirt=.4);paint.cloth(c,nm['laceF'],'#1c1c20',rough=.7,var=.1)
    k=nm['sockF'];i=paint.cloth(c,k,'#e9e7e0',rough=.95,var=.08);tl=c.attr(k,'tl',i)[:,0];cs_=c.attr(k,'cs',i);a=np.arctan2(cs_[:,1],cs_[:,0]);rb=np.cos(a*.050/.0030*np.pi);c.h[i]+=rb*.0004;c.col[i]*=(1+rb*.07)[:,None]
    z=c.attr(k,'P0',i)[:,2];zt=np.percentile(z,98)
    for t0,cc in((.022,'#c8202a'),(.038,'#2440a8')): c.col[i]=mix(c.col[i],srgb(cc)*np.ones((len(i),1)),ss(.0050,.0040,np.abs(z-zt+t0)))
    leather(c,nm['belt'],'#17171b',rough=.55);leather(c,nm['pouches'],'#18181d',rough=.5);i=c.sel(nm['buckle']);c.col[i]=[.72,.72,.76];c.rough[i]=.25;paint.cloth(c,nm['baton'],'#141417',rough=.35,var=.06)
    i=c.sel(nm['neon']);c.col[i]=[.5,.5,.5];c.rough[i]=.4;i=c.sel(nm['k_shade_lens']);U=c.uv0(nm['k_shade_lens'],i);v=ss(-.02,.02,c.P[i][:,2]-b.J['eyF'][2]);c.col[i]=mix(np.tile([.30]*3,(len(i),1)),np.tile([.68]*3,(len(i),1)),v);c.rough[i]=.06;flat(c,nm['k_shade_fr'],'#ececf0',.3)
    k=nm['k_mos'];i=c.sel(k);kx=np.round(c.attr(k,'kx',i)[:,0]).astype(int);pal=np.array([srgb(h) for h in('#d8a080','#c08a6a','#f0c0a0','#a87050','#e8b090','#b98060','#dcae90')]);c.col[i]=pal[(kx*5+kx//3)%7];c.rough[i]=.9
    if not fem:
        i=c.sel(nm['body']);V0=c.attr(nm['body'],'V0',i);x,y,z=V0.T;n=noise(V0*[220,900,260],1.,4);d=np.exp(-((np.abs(y)-.045)/.050)**2-((z-(zs-.125))/.055)**2)+.55*np.exp(-(y/.012)**2)*ss(zh+.03,zh+.10,z)*ss(zs-.10,zs-.20,z);c.col[i]=mix(c.col[i],srgb('#3a2618')*np.ones((len(i),1)),np.clip(d*1.1*ss(.42,.70,n),0,.8)*(x>nx_(b)))
        k=nm['boxer'];i=paint.cloth(c,k,'#f1eee8',rough=.9,var=.06,seed=2);P0=c.attr(k,'P0',i);cs_=c.attr(k,'cs',i);tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];a=np.arctan2(cs_[:,1],cs_[:,0]);u=np.where(np.abs(cs_[:,0])>np.abs(cs_[:,1]),P0[:,1],P0[:,0]+.2);h_=hearts(u,P0[:,2]);c.col[i]=mix(c.col[i],srgb('#e01a3a')*np.ones((len(i),1)),h_*.96);paint.seamline(c,i,np.where(tl>-.8,fb,9),.0012);paint.seamline(c,i,np.where(tl<.10,P0[:,1],9),.0010);paint.stitch(c,i,(tl-.54)*.42,fb,off=.004,col='#c8b8b0',k=.6);c.aox[i]*=1-lip*.35
        k=nm['waist'];i=paint.cloth(c,k,'#c8202a',rough=.8,var=.06);z=c.attr(k,'P0',i)[:,2];c.col[i]=mix(c.col[i],srgb('#f1eee8')*np.ones((len(i),1)),ss(.0050,.0040,np.abs(z-zh-.055)));e=c.attr(k,'edge',i)[:,0];c.aox[i]*=1-e*.45;p=c.P[i];c.h[i]+=np.sin(p[:,1]*2600)*.0002
        k=nm['hcap'];i=c.sel(k);C=c.attr(k,'C',i);g=c.attr(k,'g',i)[:,0];f=noise(C*[1,.45,1],62,9);c.col[i]=srgb('#2e2018')*(.6+.7*f)[:,None];c.rough[i]=.85;c.aox[i]*=.45+.25*f;stk=noise(C*[70,16,70],1.,5)*.65+noise(C*[130,40,130],1.,6)*.35;c.alpha[i]=np.clip(.42+(g-.08+(stk-.5)*.42)*3.2,0,1)*ss(-.02,.03,g)
        k=nm['tie'];i=paint.cloth(c,k,'#1c2a6a',rough=.45,var=.06,seed=4);p=c.P[i];d=((p[:,2]*.75+p[:,1]*.6+p[:,0]*.6)/.026)%1;c.col[i]=mix(c.col[i],srgb('#c8202a')*np.ones((len(i),1)),ss(.32,.28,np.abs(d-.5)));c.col[i]=mix(c.col[i],srgb('#e8e2d4')*np.ones((len(i),1)),ss(.045,.030,np.abs(np.abs(d-.5)-.33)))
    else:
        k=nm['top'];i=nylon(c,k,3,.8);P0=c.attr(k,'P0',i);lip=c.attr(k,'lip',i)[:,0];zb=marks(b,wear.suit(b))['zb'];st=ss(.0125,.0115,np.abs(P0[:,2]-zb-.030));c.col[i]=mix(c.col[i],np.array([.86,.88,.90])*np.ones((len(i),1)),st*.95);c.rough[i]=np.where(st>.5,.35,c.rough[i]);c.col[i]=mix(c.col[i],c.col[i]*.55,ss(.018,.014,P0[:,2]-P0[:,2].min())*.6);c.aox[i]*=1-lip*.35
        k=nm['hot'];i=nylon(c,k,5,.8);P0=c.attr(k,'P0',i);lip=c.attr(k,'lip',i)[:,0];fb=c.attr(k,'fb',i)[:,0];s_=ss(.0075,.0065,np.abs(fb+.002));c.col[i]=mix(c.col[i],np.array([.86,.88,.90])*np.ones((len(i),1)),s_*.95);c.aox[i]*=1-lip*.35;paint.seamline(c,i,np.where(np.abs(fb)>.03,P0[:,1],9),.0010)
        r,m_,t=[srgb(h) for h in('#3a2414','#7a5230','#a87a48')];k=nm['hcap'];i=c.sel(k);w=c.attr(k,'wa',i);d=c.attr(k,'wd',i)[:,0];g=c.attr(k,'g',i)[:,0];n1=fbm(np.c_[w*9,d*2.],1.,3,3);n2=noise(np.c_[w*46,d*5],1.,5);n3=noise(np.c_[w*120,d*6],1.,8);n=.4*n1+.35*n2+.25*n3;o_=np.ones((len(i),1));c.col[i]=np.clip(mix(mix(r*o_,m_*o_,ss(1.9,1.1,d)),t*o_,ss(.5,.9,n)*.6)*(.66+.62*n)[:,None],0,1);c.h[i]+=(n2-.5)*.0011+(n3-.5)*.0006;c.alpha[i]=ss(.0,.13,g+(n3-.5)*.10+(n2-.5)*.05);paint.cloth(c,nm['htie'],'#ff3a9a',rough=.7,var=.1)
        i=paint.cloth(c,nm['k_cap_band'],GR,rough=.75,var=.06,seed=3);i=nylon(c,nm['k_cap_top'],11,.80);row=c.attr(nm['k_cap_top'],'row',i)[:,0];paint.seamline(c,i,(row-5)*.012,.0016,.0010)
        for n in('k_cap_brim','k_kepi_brim'): flat(c,nm[n],'#0c0c0f',.12)
        i=c.sel(nm['k_cap_cord']);c.col[i]=[.80,.78,.70];c.rough[i]=.3;U=c.uv0(nm['k_cap_cord'],i);c.h[i]+=np.sin(U[:,1]*1400+U[:,0]*300)*.0006;badge(c,nm['k_cap_badge']);badge(c,nm['k_kepi_badge']);nylon(c,nm['k_kepi_top'],12,.8)
        for n in('k_kepi_band0','k_kepi_band1'): paint.cloth(c,nm[n],GR,rough=.7,var=.05)
def nx_(b): return b.J0['neck'][0]
BODY=None
def groups(nm):
    B=[k for k,n in enumerate(nm) if not n.startswith('k_')];g=[(B,B)]
    for v in(('k_cap_',),('k_kepi_',),('k_shade',),('k_mos',)):
        t=[k for k,n in enumerate(nm) if n.startswith(v)]
        if t: g.append((t,B+t))
    return g
def make(S='1024'):
    global BODY
    blu.reset();b=BODY=cf()['body']();c_cop.BODY=b;fig.make(NP_,parts(b),paintf,b,int(S),groups=groups)
