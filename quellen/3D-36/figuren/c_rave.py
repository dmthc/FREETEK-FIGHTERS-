# RAVER: rm (Mann), rw (Frau). Frisuren, Oberteile, Kopfbedeckungen und Zubehör stecken als wechselbare Teile (k_…) in der Figur; Stoffe/Haare neutral in Zonen, Farbe kommt aus dem Spiel
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from copkit import dome,plate,ringloft,radial,cap_base,Surf,frame,boxes,zp,patch,cull,cups,ip
from jk import legband,armband,mirpart,wlike,looptube,domes,jskin,facebits,strips,bob,bobmesh,marks
from scipy.ndimage import gaussian_filter as gf,gaussian_filter1d as g1
Z=dict(top=1,pants=2,shoe=3,hair=4,hat=5,tee=6,lens=8,skin=9)
GR='#808080'
CF=dict(
 rm=dict(body=lambda:rig.Body(dict(gender=1.,age=.44,muscle=.50,weight=.42,height=.58,proportions=.62),{'cheek/*-cheek-bones':.2,'eyes/*-eye-scale':.10,'nose/nose-scale-horiz':.05,'chin/chin-prominent':.10,'head/head-oval':.15},1.78,81.,sole=.028,post=lambda v:grow(v,1.09,1.10,1.0)),fem=0,
   sk=dict(base='#d8a382',red=.60,beard=.30,beardform='voll',beardc='#3a2a20',brow='#2e2019',browt=.052,browarc=.60,browa=-.02,browk=.95,lips='#b56f60',scalp=.42,scalpc='#4a3a32',age=.25),eye='#5a7a8a'),
 rw=dict(body=lambda:rig.Body(dict(gender=0.,age=.42,muscle=.46,weight=.44,height=.48,proportions=.80,cup=.55,firm=.9),{'breast/nipple-size':-1.,'breast/nipple-point':-1.,'cheek/*-cheek-bones':.25,'eyes/*-eye-scale':.30,'eyes/*-eye-height2':.30,'mouth/mouth-upperlip-volume':.35,'mouth/mouth-lowerlip-volume':.35,'chin/chin-width':-.2,'nose/nose-scale-horiz':-.15,'hip/hip-scale-horiz':.10},1.68,77.,sole=.045,post=lambda v:grow(v,1.10,1.06,1.0)),fem=1,
   sk=dict(base='#e2ae8e',red=.55,brow='#3a261c',browt=.032,browarc=.9,browa=.03,browk=1.,lips='#b8406a',lipk=.9,lipr=.22,make='#5a3a8a',makek=.55,liner=1.,age=.05,scalp=0.,lashk=1.),eye='#4a8a7a'))
N_='rm'
def cf(): return CF[N_]
def tee_():
    blu.reset();b=cf()['body']();S=wear.suit(b);g_top(N_+'_tee',b,S,b.J0['hip'][2]-.045,.60,[(0,.026),(.3,.024),(.7,.019),(1,.012),(1.3,.005)],[(-.2,.014),(.3,.024),(.6,.032)],'jersey',coll(b,N_+'_pants'),neck=(-.004,.42),pins=('neck',),pinw=dict(neck=.03),frames=40,move=17,shrink=-.02)
def hoodie():
    blu.reset();b=cf()['body']();S=wear.suit(b);w=1 if not cf()['fem'] else 1.05
    g_top(N_+'_hoodie',b,S,b.J0['hip'][2]-(.010 if not cf()['fem'] else -.02),1.90,[(0,.018*w),(.09,.030*w),(.3,.034*w),(.7,.028*w),(1,.019),(1.3,.012)],[(-.2,.022),(.3,.030),(1.,.032),(1.6,.030),(1.79,.011),(1.9,.008)],'hoodie',coll(b,N_+'_pants'),neck=(.026,.22),pins=('hem','cuff','neck'),pinw=dict(hem=.050,cuff=.035,neck=.04),frames=40,move=17,shrink=-.05)
def pants():
    blu.reset();b=cf()['body']();S=wear.suit(b)
    if cf()['fem']: g_pants(N_+'_pants',b,S,(.004,.008,.026,.044,.054,.060,.040,.010),1.86,.050,'cotton',cuff=.03,otl=(-1,-.05,.25,.6,1.,1.5,1.74,1.86),ln=1.04,frames=38,move=16,shrink=-.03)
    else: g_pants(N_+'_pants',b,S,(.006,.013,.030,.046,.054,.058,.050,.012),1.88,.075,'cotton',cuff=.03,otl=(-1,-.05,.25,.6,1.,1.5,1.76,1.88),ln=1.05,frames=38,move=16,shrink=-.03)
def ow(t): return np.interp(t,[-.6,0,.35,.75,1.,1.15],[.110,.092,.078,.076,.072,.070])
def coat():
    blu.reset();b=cf()['body']();S=wear.suit(b);zn=b.J0['neck'][2]
    def v1f(h,V0,V1): k=(h.A['fb'][:,0]>0)*np.exp(-(np.maximum(np.abs(h.V[:,1])-.05,0)/.06)**2)*smoothstep(zn+.02,zn-.12,h.V[:,2]);d=np.stack([k*.012,np.sign(h.V[:,1])*k*.018,0*k],1);return V0+d,V1+d
    g_top(N_+'_coat',b,S,b.J0['hip'][2]-.045,1.90,[(0,.044),(.2,.038),(.45,.034),(.8,.028),(1,.020),(1.3,.014)],[(-.2,.024),(.2,.030),(1.,.030),(1.9,.026)],'cotton',coll(b,N_+'_tee',N_+'_pants'),ext=.150,flare=.030,neck=(.020,.20),openw=ow,v1f=v1f,pins=('neck','cuff'),pinw=dict(neck=.045,cuff=.03),frames=44,move=18,shrink=-.02)
from ravkit import *
import c_jess as cj
from c_andi import cigpaint
def cutf_(hh,U,ok):
    kp=[i for i,f in enumerate(hh.F) if ok(f)];r=mt.M(hh.V.copy(),[list(hh.F[i]) for i in kp],{k:a.copy() for k,a in hh.A.items()});u=[U[i] for i in kp];r.compact();return r,u
def armt(b,V0):
    """Maß entlang des Arms in Startpose (0 Schulter, 1 Ellenbogen)"""
    r=np.full(len(V0),-9.)
    for q,s in(('F',-1),('B',1)): a,e=b.J0['sh'+q],b.J0['el'+q];d=e-a;t=((V0-a)@d)/(d@d);m=np.sign(V0[:,1])==s;r[m]=t[m]
    return r
def netz(c,k,cell=.0125,w=.0011):
    """Netzstrumpf auf die Haut malen (Rauten)"""
    i=c.sel(k);p=c.P[i];an=np.arctan2(p[:,1]-np.where(p[:,1]<0,BODY.J['knF'][1],BODY.J['knB'][1]),p[:,0]-BODY.J['knF'][0]);u=an*.052;d=np.minimum(*[np.abs(((u*a+p[:,2]*.62)/cell+.5)%1-.5)*cell for a in(1.,-1.)]);m=ss(w,w*.45,d);c.col[i]=mix(c.col[i],srgb('#0d0c12'),m*.92);c.h[i]+=m*.0005
def sfr(C): return np.minimum(C[:,1]-5.52,(1.02-np.abs(C[:,0]))*.8)
def parts(b):
    S=wear.suit(b);fem=cf()['fem'];J0,J=b.J0,b.J;zs=J0['shF'][2];zh=J0['hip'][2];nx=J0['neck'][0];zn=J0['neck'][2]
    if not fem: pp,hd=stdhead(b,tri=(4000,1300,380),vneck=.05)
    else:   # Kopf und Oberkörperhaut aus demselben Netz an genau einer Linie geteilt (keine sichtbare Naht)
        hd=head.skin(b,[0,2],1,pre=lambda C,V:(C[:,1]>4.8)&(np.abs(C[:,0])<2.),keep=[lambda m:sfr(m.A['C'])]);p=P('head',hd,head.fuv(hd),1,hd.A['W'],(4000,1300,380),1.55,N=hd.A['N'],flags=['LockBorder']);p.uvk=hd.uvk;pp=[p]+facebits(b)
    pp[0].zone=Z['skin'];H=stdhands(b,(1050,360,110),.85)
    for p in H: p.zone=Z['skin']
    pp+=H;pp.append(hairsheet(6.))
    # Hose
    hh,U,h2,V2=finish(N_+'_pants',.0032,.012,loops=lambda h:wear.loops(h)[1:] if not fem else h.boundary())
    if not fem: hh,U=cutf_(hh,U,lambda f:hh.V[f][:,2].min()<J['hip'][2]+.030)
    pn='k_baggy' if fem else 'pants';z_=hh.A['P0'][:,2]
    if not fem:
        hh.V=hh.V-hh.normals()*(smoothstep(0,.022,z_-(zh-.045+.020))*.010)[:,None];bk=(fld(hh,'fb')<.004)&(z_>zh-.045-.150+.030)
        a,u=cutf_(hh,U,lambda f:not bk[f].all());pp.append(P(pn,a,u,0,a.A['W'],(2100,720,200),.9,zone=Z['pants'],flags=['LockBorder']));a,u=cutf_(hh,U,lambda f:bk[f].all());pp.append(P('k_pbk',a,u,0,a.A['W'],(520,190,60),.9,zone=Z['pants'],flags=['LockBorder']))
    else: pp.append(P(pn,hh,U,0,hh.A['W'],(2500,850,240),.9,zone=Z['pants']))
    tl=fld(h2,'tl');fb=fld(h2,'fb');yo=np.abs(h2.A['P0'][:,1])-abs(J0['knF'][1])*.9;px='k_baggy_' if fem else '';pq=.44 if fem else .54
    f=np.where((yo>-.01)&(tl>.2),np.minimum(.068-np.abs(fb+.004),np.minimum(tl-pq,pq+.40-tl)*.42),-1);kt,Uk=layer(h2,V2,f,.0080,sm=1);pp.append(P(px+'pocket',kt,Uk,0,kt.A['W'],(420,150,44),.75,zone=Z['pants']));f=np.where((yo>-.01)&(tl>.2),np.minimum(.072-np.abs(fb+.004),np.minimum(tl-pq+.015,pq+.11-tl)*.42),-1);kt,Uk=layer(h2,V2,f,.0118,sm=1);pp.append(P(px+'flap',kt,Uk,0,kt.A['W'],(300,110,32),.7,zone=Z['pants']))
    # Schuhe
    sh=.045 if fem else .030;m=shoe.upper(S,'F',1.93,off=.0065 if fem else .0060,toe=.004,collar=.006,toebox=.005,sole=sh-.002);so,_=shoe.sole(m,h=sh,flare=.0055 if fem else .0045);sp_=shoeparts(b,S,'F',m,so,(.40,.70),tri=((620,240,80),(300,120,46),(400,60,4)));sp_[0].zone=Z['shoe'];pp+=sp_+[mirpart(p,p.name[:-1]+'B') for p in sp_]
    sk,V5,U5=suitpart(b,S,[lambda m:np.where(fld(m,'sd')<0,fld(m,'tl')-(1.76 if not fem else 1.80),-1),lambda m:1.968-fld(m,'tl')],.0036,1);sk.V=V5;hs_,V6,U6=wear.hem(sk,V5,U5,[max(sk.boundary(),key=lambda l:V5[l][:,2].mean())],.0024,.008);hs_.V=V6;ps=P('sockF',hs_,U6,0,hs_.A['W'],(240,84,24),.7);pp+=[ps,mirpart(ps,'sockB')]
    # ---------- Oberteile
    if not fem:
        hh,U,h,V=finish('rm_tee',.0024,.010);ta=fld(hh,'ta');p0=hh.A['P0'];fb0=fld(hh,'fb');t0_=(p0[:,2]-(zh-.045))/(zs-zh+.045);vo=((fb0>-.004)&(np.abs(p0[:,1])<np.maximum(ow(t0_)+.060,.150*(p0[:,2]>zs-.09)))&(ta<-.02))|((np.hypot(p0[:,0]-nx-.01,p0[:,1])<.100)&(p0[:,2]>zs-.01))
        a,u=cutf_(hh,U,lambda f:min(ta[f])<.075 and vo[f].all());pp.append(P('k_tee',a,u,0,a.A['W'],(1000,360,120),1.,zone=Z['tee'],flags=['LockBorder']));a,u=cutf_(hh,U,lambda f:min(ta[f])<.075 and not vo[f].all());pp.append(P('k_tbk',a,u,0,a.A['W'],(1200,420,130),1.,zone=Z['tee'],flags=['LockBorder']));a,u=cutf_(hh,U,lambda f:max(ta[f])>.05);pp.append(P('k_tsl',a,u,0,a.A['W'],(640,240,90),.9,zone=Z['tee'],flags=['LockBorder']));VT,FT,hT=V,h.F,h
        def ka(V0,C,Vv,m): W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);return np.minimum((aw-.5)*.12,(armt(b,V0)-.485)*.28)
        ap,_=jskin(b,ka,(900,320,90),k2=.62,dens=1.0,name='k_arm');ap.zone=Z['skin'];pp.append(ap)
    else:
        M=marks(b,S);import c_jessA as cA;nf=cA.nk(M);zu=M['zb']-.072;S1,_=mt.subdiv(S,1);zp_=zh+.050
        tk,V1,U1=suitpart(b,S1,[lambda m:np.where((fld(m,'ta')<.25),nf(*m.A['P0'].T),-1),lambda m:m.A['P0'][:,2]-zu],.0032,1,sm=12,lock=lambda h:np.isin(np.arange(len(h.V)),[a for l in h.boundary() for a in l])*1.);h2_,V2_,U2_=wear.hem(tk,V1,U1,tk.boundary(),.0024,.010);h2_.V=V2_;pp.append(P('k_top',h2_,U2_,0,h2_.A['W'],(1500,520,150),1.1,zone=Z['tee']));VT,FT,hT=V1,tk.F,tk
        def ks(V0,C,Vv,m):
            W=m.A['W'];aw=W[:,[rig.FB[x+q] for q in'FB' for x in('ua','fa','utw','ftw','hd','f1','f2','tm')]].sum(1);x,y,z=V0.T;up=np.where(z>M['zb']-.02,-nf(x,y,z)+.012,-1);up=np.where((z>M['zb']+.02)&(np.abs(y)<.10)&(np.abs(y)>.06),np.maximum(up,.004),up);g=np.maximum(up,(aw-.5)*.12);belly=np.minimum(z-(zp_-.040),(zu+.016)-z);g=np.maximum(g,np.where(aw<.3,belly,-1));return np.where(C[:,1]>5.0,np.where(sfr(C)>-.35,np.minimum(np.maximum(g,np.where((z>M['zb']+.05)&(sfr(C)>-.12),.01,-1)),-sfr(C)),g),g)
        ap,_=jskin(b,ks,(3000,1000,280),k2=.62,dens=1.0,name='k_arm');ap.zone=Z['skin'];ap.flags=['LockBorder'];pp.append(ap)
        # Hotpants + Netzstrümpfe als zweite Beinkleidung
        hem=lambda m:.172+.030*ss(.03,-.07,fld(m,'fb'))-fld(m,'tl');pa,V3,U3=suitpart(b,S,[lambda m:zp_+.018-m.A['P0'][:,2],lambda m:np.where(fld(m,'tl')>-.95,hem(m),1.)],lambda h:.0045+.0060*smoothstep(-.05,.12,fld(h,'tl')),2,sm=3);h3,V4,U4=wear.hem(pa,V3,U3,pa.boundary(),.0030,.010);h3.V=V4;pp.append(P('k_hot',h3,U4,0,h3.A['W'],(1500,520,150),.95,zone=Z['pants']));L_=legskin(b,J['anF'][2]+.02,J['hip'][2]-.010,tri=(1100,380,110),dens=.85,name='k_leg')
        for p in L_: p.zone=Z['skin']
        pp+=L_
    # Hoodie
    hh,U,h,V=finish(N_+'_hoodie',.0040,.016);pp.append(P('k_hood_body',hh,U,0,hh.A['W'],(3000,1050,300),.95,zone=Z['top']));P0=h.A['P0'];fb=h.A['fb'][:,0];ho,Uh=hood(b,h,V);pp.append(P('k_hood_hood',ho,Uh,0,ho.A['W'],(1100,380,110),.95,zone=Z['top']));z0=P0[:,2].min();y=np.abs(P0[:,1]);zz=P0[:,2]-(zh-.012 if not fem else zh+.02);fk=np.minimum(np.minimum(zz-.055,.215-zz),np.minimum(.112-y,.112-y-(zz-.10)*.50));fk=np.where(fb>.0,fk,-.01);pk,Up=layer(h,V,fk,lambda m:.0042+.004*smoothstep(.0,.05,np.abs(m.A['P0'][:,1])),sm=0);pp.append(P('k_hood_pock',pk,Up,0,pk.A['W'],(420,150,44),.9,zone=Z['top']));co,ce=cords(b,h,V,.028,-.045,.155);pp.append(P('k_hood_cord',co,head.fuv(co),0,co.A['W'],(220,70,18),.7,N=co.A['N']));VH,FH=V,h.F
    su=one([(hd.V,hd.V,hd.F),(V,V,h.F),(ho.V,ho.V,ho.F)]);surf=(su[1],su[2])
    # Mantel/Kittel/Arbeitsjacke
    if not fem:
        hh,U,h,V=finish('rm_coat',.0036,.020);pp.append(P('k_coat_body',hh,U,0,hh.A['W'],(3400,1200,340),.95,zone=Z['top']));
        def lapf(h):
            P0=h.A['P0'];zb0=zh-.045;t=(P0[:,2]-zb0)/(zs-zb0);fb=h.A['fb'][:,0];de=np.abs(h.A['mx'][:,0])*.1*b.k-ow(t);wl=np.interp(t,[.40,.50,.66,.84,.90,1.0,1.1],[-.004,.010,.036,.060,.048,.048,.048]);dn=(zn+.035-.16*(P0[:,0]-nx))-P0[:,2];f=np.where(fb>0,np.maximum(wl-de,.044-dn),.044-dn);return np.where(fld(h,'ta')>.0,-.02,f)
        cull(pp[-1],lapf(pp[-1].m)*1.,.011);P0=h.A['P0'];fb=h.A['fb'][:,0];f=lapf(h);lp,Ul=layer(h,V,f,.0060,sm=1);pp.append(P('k_coat_lap',lp,Ul,0,lp.A['W'],(620,220,64),.95,zone=Z['top']))
        y=np.abs(P0[:,1]);g1_=np.minimum(np.minimum(y-.070,.180-y),np.minimum(P0[:,2]-(zh-.105),(zh+.060)-P0[:,2]));g2_=np.minimum(np.minimum(P0[:,1]-.075,.165-P0[:,1]),np.minimum(P0[:,2]-(zs-.215),(zs-.105)-P0[:,2]));fl=np.where(fb>.0,np.maximum(g1_,g2_),-.01);pk,Up=layer(h,V,fl,.0034);pp.append(P('k_coat_pock',pk,Up,0,pk.A['W'],(420,150,46),.85,zone=Z['top']))
    # ---------- Haare
    bt=buckethat(b,hd,.0085,.011) if not fem else None
    cp=haircap(b,hd,lambda C:fcrop(C),.0012,(620,220,80),.95,'k_h_cap');cp.cls=2;cp.zone=Z['hair'];pp.append(cp)
    def add(n,m,tri): p=clumppart(n,m,tri,zone=Z['hair'],N=m.A['N'] if 'N' in m.A else None);pp.append(p);return p
    def split(m,per,lo):   # Büschel nach Wurzelhöhe teilen (unter Hüten bleibt nur der untere Teil)
        return m
    dr=dreads(b,hd,surf,n=80 if not fem else 86,L=.25 if not fem else .34,r=.0062 if not fem else .0056)
    add('k_h_dread',dr,(3800,1300,380))
    # unter Hüten: nur Haare unterhalb des Hutrands
    zl=J['eyF'][2]+.030
    def low(m,k):   # k = Punkte je Büschel
        n=len(m.V)//k;rt=m.V.reshape(n,k,3)[:,:4].mean(1)[:,2];kp=rt<zl;ok=np.repeat(kp,k);F=[i for i,f in enumerate(m.F) if ok[f[0]]];r=mt.M(m.V,[m.F[i] for i in F],m.A);r.cuv=[m.cuv[i] for i in F];r.compact();return r
    if not fem:
        cr=crop(b,hd);add('k_h_short',cr,(5200,1300,340));add('k_h_lowhair',low(cr,9),(1000,320,90));add('k_h_moh',mohawk(b,hd),(2600,900,260));add('k_h_mop',mop(b,hd),(4000,1300,380));bc=haircap(b,hd,fbeard,.0010,(420,150,50),.9,'k_beard_cap');bc.cls=2;bc.zone=Z['hair'];pp.append(bc);add('k_beard_hair',beard(b,hd),(2300,740,200))
    else:
        O,bu=buns2(b,hd);sc=slickcap(b,hd,[d for o,d in O],'k_h_buncap');sc.zone=Z['hair'];pp.append(sc);pp.append(P('k_h_bun',bu,head.fuv(bu),0,bu.A['W'],(1100,380,110),.8,N=bu.A['N'],zone=Z['hair']))
        d,ta_,ti=ponytail(b,hd,surf);sc=slickcap(b,hd,[d],'k_h_tailcap',part=False);sc.zone=Z['hair'];pp.append(sc);add('k_h_tail',ta_,(2300,760,220));pp.append(P('k_h_tie',ti,head.fuv(ti),0,ti.A['W'],(160,50,14),.6,N=ti.A['N'],zone=Z['hat']));fs=fstrands(b);add('k_h_face',fs,(160,60,20))
        dm=hdm(b);ze=J['eyF'][2]-1.05*dm;B=bob(b,hd,lambda f:ze+.010*smoothstep(2.2,3.1,np.abs(f)),face=.98);x=bobmesh(B);U=garm.unwrap(cj._seamback(x));hh,V2b,U=wear.hem(x,x.V,U,x.boundary(),.004,.030);hh.V=V2b;pp.append(P('k_h_bob',hh,U,2,cj._hw(hh,B),(1800,620,180),1.05,zone=Z['hair']));bc=cj.bobcards(B,190,5);pp.append(cardpart('k_h_bobs',bc,(1.,.35,0.),zone=Z['hair']))
    # ---------- Kopfbedeckungen, Brillen
    if fem:   # Hut sitzt über dem Bob
        bt=buckethat(b,hd,.0185,.026)
    for n,m,tr in(('k_hat_brim',bt[0],(700,240,70)),('k_hat_crown',bt[1],(520,180,54))): pp.append(P(n,m,garm.unwrap(m),0,m.A['W'],tr,.95,zone=Z['hat']))
    if not fem:
        rim=lambda f:(7.715+.235*np.cos(f)-.045*np.cos(2*f)-7.284)*hdm(b)-.012;C=cap6(b,hd,False,rim,.0100,.012,False,.066,panel=.012);x,U=C['cap'];pp.append(P('k_cap_top',x,U,0,x.A['W'],(900,320,96),1.,zone=Z['hat']));x,U=C['brim'];pp.append(P('k_cap_brim',x,U,0,x.A['W'],(280,100,32),.9,zone=Z['hat']))
        m,ro,_=beanie(b,hd);pp.append(P('k_bean_top',m,garm.unwrap(m),0,m.A['W'],(760,260,76),.95,zone=Z['hat']));pp.append(P('k_bean_roll',ro,garm.unwrap(ro),0,ro.A['W'],(520,180,50),.95,zone=Z['hat']));s_,bx,ln=headlamp(b,one_([m,ro,hd]));pp.append(P('k_lamp_strap',s_,head.fuv(s_),0,s_.A['W'],(260,90,26),.6,N=s_.A['N']));pp.append(P('k_lamp_box',bx,head.fuv(bx),3,bx.A['W'],(260,90,26),.7,N=bx.A['N']));p=P('k_lamp_lens',ln,head.fuv(ln),0,ln.A['W'],(50,20,8),.8,N=ln.A['N']);p.emis=3.;pp.append(p)
        ph=cups(b);ph.name='k_phones';ph.tri=(900,300,80);pp.append(ph)
    ln,fr=shades(b,hd);pp.append(P('k_shade_lens',ln,garm.unwrap(ln),5,ln.A['W'],(420,150,44),1.,zone=Z['lens']));pp.append(P('k_shade_fr',fr,head.fuv(fr),3,fr.A['W'],(420,140,36),.6,N=fr.A['N']))
    if not fem: gl=glasses(b,hd);pp.append(P('k_glass',gl,head.fuv(gl),3,gl.A['W'],(620,200,50),.55,N=gl.A['N']))
    # ---------- Zubehör
    pz=hT.A['P0'];vy,vz=pz[:,1],pz[:,2];ST=Surf(VT,FT)
    if not fem:
        dg=np.abs((vy+.01)*.80+(vz-(zs-.17))*.60);sg,Ug=layer(hT,VT,np.where(fld(hT,'ta')<.05,.0165-dg,-1),.0040,sm=1);pp.append(P('k_bag_strap',sg,Ug,0,sg.A['W'],(420,150,46),.7));o,n=ST.at(-.012,zp(b,zs-.165));R=frame(n,(0,.60,.80));bg=head.jn(head.box((.050,.115,.215),o+n*.020,R,.016),head.box((.012,.090,.120),o+n*.049+R@np.array([0,0,-.020]),R,.006));head.solid(bg,'torso');wlike(bg,hT,VT);pp.append(P('k_bag_box',bg,head.fuv(bg),0,bg.A['W'],(420,150,46),.8,N=bg.A['N'],zone=Z['hat']))
        o,n=ST.at(0,zp(b,zs-.130));R=frame(n);cm=head.jn(head.box((.030,.060,.044),o+n*.018,R,.005),head.lathe([(.0145,-.004),(.0155,.006),(.0125,.009),(0,.0085)],16,o+n*.034+R@np.array([0,.010,.002]),n,(0,0,1)));head.solid(cm,'torso');wlike(cm,hT,VT);pp.append(P('k_cam_box',cm,head.fuv(cm),3,cm.A['W'],(260,90,26),.8,N=cm.A['N']));dg=np.minimum(np.abs(vz-(zs-.130)),np.minimum(np.abs(vy-.095+.12*(vz-(zs-.13))),np.abs(vy+.095-.12*(vz-(zs-.13)))));sg,Ug=layer(hT,VT,np.where(fld(hT,'ta')<.05,np.where((np.abs(vz-(zs-.130))<.013)|(vz>zs-.130),.0125-dg,-1),-1),.0034,sm=1);pp.append(P('k_cam_strap',sg,Ug,0,sg.A['W'],(620,220,60),.6))
    cv_=one([(VT,VT,FT),(b.V,b.V,BF)]);ch,pe=chain(b,cv_[1],cv_[2],-.085 if not fem else -.062,y=.078 if not fem else .064);pp.append(P('k_chain',ch,head.fuv(ch),4,ch.A['W'],(520,150,30),.45,N=ch.A['N']))
    cg=cig(b);pp.append(P('k_cig',cg,head.fuv(cg),0,cg.A['W'],(60,30,12),.9,N=cg.A['N']))
    ne=[];sk_={q:[p for p in pp if p.name in('hand'+q,'k_arm')] for q in'FB'}
    for q,t0,w_ in(('F',1.925,.013),('B',1.925,.013),('B',1.855,.010)): ne.append(wring(b,sk_[q],q,t0,w_))
    nm_=mt.join([x for x,_ in ne]);uu=[];[uu.extend(np.asarray(u_)+[i*.25,0] for u_ in u) for i,(x,u) in enumerate(ne)];p=P('k_neon',nm_,uu,0,nm_.A['W'],(660,200,60),.5,zone=7);p.emis=1.1;pp.append(p)
    return pp
def hairpaint(c,k,kind):
    """gekämmte Haarkappe in neutralem Grau: Strähnen laufen zum Ziel (wa/wd)"""
    i=c.sel(k);w=c.attr(k,'wa',i);d=c.attr(k,'wd',i)[:,0];g=c.attr(k,'g',i)[:,0];pt=c.attr(k,'pt',i)[:,0];n1=fbm(np.c_[w*9,d*2.],1.,3,3);n2=noise(np.c_[w*46,d*5],1.,5);n3=noise(np.c_[w*120,d*6],1.,8);n=.4*n1+.35*n2+.25*n3;v=(.30+.20*ss(1.9,1.0,d)+.10*ss(.5,.9,n))*(.62+.70*n);c.col[i]=np.repeat(np.clip(v,0,1)[:,None],3,1);c.rough[i]=.42;c.h[i]+=(n2-.5)*.0011+(n3-.5)*.0006+(n1-.5)*.0010;sc=ss(.012,.030,pt+(n3-.5)*.012);c.alpha[i]=ss(.0,.13,g+(n3-.5)*.10+(n2-.5)*.05)*sc;c.aox[i]*=.8+.2*n
def paintf(c,nm):
    b=BODY;J0=b.J0;zs,zh=J0['shF'][2],J0['hip'][2];q=cf();fem=q['fem'];has=lambda n:n in nm;stdpaint(c,nm,q['sk'],q['eye'],dict(base=q['sk']['base']))
    paint.skin(c,nm['k_arm'],dict(base=q['sk']['base'],head=False,red=.4,vein=.6,body=1.));paint.hair(c,nm['_haar'],'#4c4c4c','#7e7e7e','#b4b4b4')
    def cot(n,seed,k=.055,wv=2600.,am=.00006,rough=.90,var=.10):
        i=paint.cloth(c,nm[n],GR,rough=rough,var=var,seed=seed);p=c.P[i];tw=np.sin((p[:,2]+p[:,1]*.7+p[:,0]*.7)*wv);c.h[i]+=tw*am;c.col[i]*=(1+tw*k)[:,None];return i,p
    # Hose
    px='k_baggy_' if fem else '';pn='k_baggy' if fem else 'pants';pq=.44 if fem else .54
    for n,s in((pn,3),(px+'pocket',4),(px+'flap',5))+((('k_pbk',3),) if not fem else ()):
        i,p=cot(n,s,.05)
        if n not in(pn,'k_pbk'): e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.45;tl=c.attr(nm[n],'tl',i)[:,0];fb=c.attr(nm[n],'fb',i)[:,0];paint.stitch(c,i,np.minimum((.066 if 'pocket' in n else .070)-np.abs(fb+.004),(tl-pq)*.42 if 'pocket' in n else (pq+.105-tl)*.42),fb+tl*.42,off=.005,col='#b0b0b0',k=.6)
    for k in([nm[pn]] if fem else [nm[pn],nm['k_pbk']]):
     i=c.sel(k);p=c.attr(k,'P0',i);tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];paint.seamline(c,i,np.where(tl>-.8,fb,9),.0014);paint.stitch(c,i,np.where(tl>-.8,np.abs(fb),9),p[:,2],off=.0045,col='#b4b4b4',k=.6);paint.seamline(c,i,np.where(tl<.05,p[:,1],9),.0012);wn=ss(.35,.75,fbm(p,9,3,4));c.col[i]*=(1+.10*(wn-.5))[:,None];c.aox[i]*=1-lip*.35;st=ss(1.45,1.9,tl)*ss(.45,.7,fbm(p,26,3,8));c.col[i]*=(1-.28*st)[:,None]
     for tt in(.92,1.12): paint.seamline(c,i,np.where((fb>.0),(tl-tt)*.42,9),.0011)
    # Schuhe
    k=nm['shoeF'];i=leather(c,k,'#868686',rough=.50,var=.10);p,t,dy=shoecoord(c,k,i);cap=ss(.78,.785,t+dy*dy*12);paint.seamline(c,i,(t+dy*dy*12-.782)*.28,.0013);paint.stitch(c,i,(t+dy*dy*12-.782)*.28,dy,off=.0045,col='#c8c8c8',k=.8);hl=ss(.26,.255,t+ (p[:,2]-.05)*1.2);c.col[i]*=(1-.35*hl)[:,None];sw=np.abs((t-.50)-(p[:,2]-.075)*1.9);ok=(np.abs(dy)>.018)&(t>.30)&(t<.66);c.col[i]=mix(c.col[i],srgb('#d8d8d8'),ss(.030,.026,sw)*ok*.85);paint.seamline(c,i,np.where(ok,(sw-.028)*.28,9),.0010);c.col[i]*=(1-.2*ss(.45,.75,fbm(p,30,3,5))*ss(.10,.04,p[:,2]))[:,None]
    rubbersole(c,nm['soleF'],'#e6e2da' if not fem else '#efeef2',dirt=.4 if not fem else .2,h=.045 if fem else .030);paint.cloth(c,nm['laceF'],'#dedbd2',rough=.8,var=.1)
    # Oberteile
    if not fem:
        for n in('k_tee','k_tbk','k_tsl'): i=tee(c,nm[n],GR,var=.08,seed=2);p=c.attr(nm[n],'P0',i);lip=c.attr(nm[n],'lip',i)[:,0];ta=c.attr(nm[n],'ta',i)[:,0];c.aox[i]*=1-lip*.4;paint.seamline(c,i,np.where(np.abs(ta-.06)<.3,(ta-.06)*.28,9),.0011);paint.stitch(c,i,np.where(ta>.3,(.60-ta)*.28,9),p[:,0]+p[:,1],off=.012,col='#6a6a6a',k=.6)
        k=nm['k_tee'];fbk=lambda i:c.attr(k,'fb',i)[:,0];paint.decal(c,'pr',k,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(fbk(i)>.01)&(c.P[i][:,2]<b.J['shF'][2]+.01),0.,b.J['shF'][2]-.128,.165,.165);k=nm['k_tbk'];fbk=lambda i:c.attr(k,'fb',i)[:,0];paint.decal(c,'pr',k,lambda i:-c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:fbk(i)<-.01,0.,b.J['shF'][2]-.140,.240,.240)
    else:
        i=tee(c,nm['k_top'],GR,var=.08,seed=2);lip=c.attr(nm['k_top'],'lip',i)[:,0];c.aox[i]*=1-lip*.35;k=nm['k_top'];paint.decal(c,'pr',k,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:c.attr(k,'fb',i)[:,0]>.01,0.,zp(b,marks(b,wear.suit(b))['zb'])-.014,.092,.092)
        i,p=cot('k_hot',6,.05);lip=c.attr(nm['k_hot'],'lip',i)[:,0];c.aox[i]*=1-lip*.35;fb=c.attr(nm['k_hot'],'fb',i)[:,0];paint.seamline(c,i,fb,.0012);paint.stitch(c,i,np.abs(fb),p[:,2],off=.004,col='#b4b4b4',k=.6);paint.skin(c,nm['k_legF'],dict(base=q['sk']['base'],head=False,red=.3,vein=.3,body=1.));netz(c,nm['k_legF'])
    for n,s in(('k_hood_body',7),('k_hood_hood',8),('k_hood_pock',9)):
        i=paint.cloth(c,nm[n],GR,rough=.94,var=.09,seed=s);p=c.P[i];kn=np.sin(p[:,2]*2300)*np.sin((p[:,1]+p[:,0])*2300);c.h[i]+=kn*.00012+(noise(p,900,s)-.5)*.0003;c.col[i]*=(1+kn*.06)[:,None]
        if n=='k_hood_pock': e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.45
        if n=='k_hood_hood': v=c.attr(nm[n],'v',i)[:,0];c.col[i]*=(1-.42*ss(.36,.28,v))[:,None]
    k=nm['k_hood_body'];i=c.sel(k);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];lip=c.attr(k,'lip',i)[:,0];z0=p[:,2].min();rb=np.maximum(ss(z0+.058,z0+.052,p[:,2])*(ta<.3),ss(1.785,1.80,ta));cs_=c.attr(k,'cs',i);an=np.where(ta>.3,np.arctan2(cs_[:,1],cs_[:,0])*60,(p[:,1]+p[:,0])*900);c.h[i]+=np.sin(an)*.0006*rb;c.col[i]*=(1-(.08-.10*np.sin(an))*rb)[:,None];paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0014);c.aox[i]*=1-lip*.4;paint.cloth(c,nm['k_hood_cord'],'#dcdcdc',rough=.8,var=.1)
    paint.decal(c,'pr',k,lambda i:-c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:c.attr(k,'fb',i)[:,0]<-.01,0.,b.J['shF'][2]-.235,.185,.185)
    if not fem:
        for n,s in(('k_coat_body',11),('k_coat_lap',12),('k_coat_pock',13)):
            i,p=cot(n,s,.035,3000.,.00004,.80,.07)
            if n!='k_coat_body': e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.5
        k=nm['k_coat_body'];i=c.sel(k);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];mx=np.abs(c.attr(k,'mx',i)[:,0])*.1*b.k;paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0013);paint.seamline(c,i,np.where((ta<.05)&(np.abs(fb)<.03),fb,9),.0011);paint.seamline(c,i,np.where((ta<.05)&(fb<0),p[:,1],9),.0011);c.aox[i]*=1-lip*.35;paint.stitch(c,i,np.where((fb>0)&(ta<.05),mx-ow((p[:,2]-(zh-.045))/(zs-zh+.045)),9),p[:,2],off=.012,col='#b0b0b0',k=.5)
        for zz in np.linspace(zh-.12,zs-.17,5): d=np.hypot(p[:,2]-zz,np.where((fb>0)&(p[:,1]>0)&(ta<.05),mx-ow((p[:,2]-(zh-.045))/(zs-zh+.045))-.014,9));c.col[i]=mix(c.col[i],srgb('#3a3a3a'),ss(.0066,.0056,d));c.h[i]+=ss(.0066,.005,d)*.0015
    paint.cloth(c,nm['sockF'],'#d9d6cf',rough=.95,var=.08);i=c.sel(nm['sockF']);tl=c.attr(nm['sockF'],'tl',i)[:,0];w=np.sin(np.arctan2(c.attr(nm['sockF'],'cs',i)[:,1],c.attr(nm['sockF'],'cs',i)[:,0])*40);c.h[i]+=w*.0005;c.col[i]*=(1+w*.06)[:,None]
    cigpaint(c,nm['k_cig'])
    # Haare
    for kn in ('k_h_cap','k_beard_cap'):
        if not has(kn): continue
        k=nm[kn];i=c.sel(k);C=c.attr(k,'C',i);g=c.attr(k,'g',i)[:,0];n=fbm(C,6,3,3);f=noise(C*[1,.45,1],62,9);v=(.27 if kn=='k_h_cap' else .40)*(.60+.65*f+.25*(n-.5));c.col[i]=np.repeat(np.clip(v,0,1)[:,None],3,1);c.rough[i]=.85;c.h[i]+=(f-.5)*.0007;c.aox[i]*=(.40+.25*f) if kn=='k_h_cap' else (.55+.3*f);stk=noise(C*[70,16,70],1.,5)*.65+noise(C*[130,40,130],1.,6)*.35;c.alpha[i]=np.clip(.42+(g-(.10 if kn=='k_h_cap' else .11)+(stk-.5)*.42)*3.2,0,1)*ss(-.02,.03,g)
    if fem:
        hairpaint(c,nm['k_h_buncap'],2);hairpaint(c,nm['k_h_tailcap'],1);k=nm['k_h_bun'];i=c.sel(k);U=c.uv0(k,i);n=fbm(np.c_[U[:,0]*560,U[:,1]*22,0*U[:,0]],1.,3,4);c.col[i]=np.repeat(np.clip((.28+.34*ss(.2,.8,n))*(.75+.5*n),0,1)[:,None],3,1);c.rough[i]=.42;c.h[i]+=(n-.5)*.0022;paint.cloth(c,nm['k_h_tie'],GR,rough=.7,var=.1)
        from jk import paintshell
        paintshell(c,nm['k_h_bob'],'#4c4c4c','#7a7a7a','#a8a8a8')
    # Hüte
    for n,s in(('k_hat_brim',14),('k_hat_crown',15),('k_cap_top',16),('k_cap_brim',17)):
        if has(n): i,p=cot(n,s,.05,3000.,.00005,.88,.10)
    k=nm['k_hat_brim'];i=c.sel(k);s=c.attr(k,'s',i)[:,0];[paint.stitch(c,i,np.abs(s-q_),np.arctan2(c.P[i][:,1],c.P[i][:,0]-b.J['neck'][0])*.13,off=.0,col='#b0b0b0',k=.7) for q_ in np.arange(.022,.075,.0095)];k=nm['k_hat_crown'];i=c.sel(k);row=c.attr(k,'row',i)[:,0];paint.seamline(c,i,(row-4.4)*.012,.0014);a=np.arctan2(c.P[i][:,1],c.P[i][:,0]-b.J['neck'][0]-.012)
    for sg in(-1,1):
        for o_ in(-.12,.12): d=np.hypot((np.abs(a)-1.45-o_)*.095,c.P[i][:,2]-b.J['eyF'][2]-.075);c.col[i]=mix(c.col[i],srgb('#303030'),ss(.0046,.0036,d))
    if has('k_cap_top'): k=nm['k_cap_top'];i=c.sel(k);cs_=c.attr(k,'cs',i);a=np.arctan2(cs_[:,1],cs_[:,0]);rr=c.attr(k,'rr',i)[:,0];d=((a+np.pi/6)%(np.pi/3));d=np.minimum(d,np.pi/3-d)*rr;paint.seamline(c,i,d,.0012)
    if has('k_bean_top'):
        i=paint.cloth(c,nm['k_bean_top'],GR,rough=.96,var=.10,seed=5);fx,fy=c.attr(nm['k_bean_top'],'fx',i)[:,0],c.attr(nm['k_bean_top'],'fy',i)[:,0];w=np.sin(np.arctan2(fy,fx)*46);c.h[i]+=w*.0007;c.col[i]*=(1+w*.12)[:,None];i=paint.cloth(c,nm['k_bean_roll'],GR,rough=.96,var=.10,seed=6);f_=c.attr(nm['k_bean_roll'],'fi',i);w=np.sin(np.arctan2(f_[:,1],f_[:,0])*46);c.h[i]+=w*.0009;c.col[i]*=(1+w*.14)[:,None]
        flat(c,nm['k_lamp_strap'],'#c8501a',.8);flat(c,nm['k_lamp_box'],'#1a1a1e',.45);i=c.sel(nm['k_lamp_lens']);c.col[i]=[1.,.95,.75];paint.cloth(c,nm['k_phones'],'#18181c',rough=.38,var=.06);paint.cloth(c,nm['k_glass'],'#17171b',rough=.3,var=.04);paint.cloth(c,nm['k_bag_strap'],'#1b1b20',rough=.75,var=.08);i=paint.cloth(c,nm['k_bag_box'],GR,rough=.7,var=.08);U=c.uv0(nm['k_bag_box'],i);paint.cloth(c,nm['k_cam_box'],'#15151a',rough=.4,var=.05);paint.cloth(c,nm['k_cam_strap'],'#1b1b20',rough=.8,var=.08)
    i=c.sel(nm['k_shade_lens']);u=c.attr(nm['k_shade_lens'],'pu',i);v=u[:,1];s=u[:,0];g=mix(np.tile([.24,.24,.24],(len(i),1)),np.tile([.62,.62,.62],(len(i),1)),ss(.0,.9,v));st=np.exp(-(((s-.30)-(v-.5)*.10)/.040)**2)+.5*np.exp(-(((s-.38)-(v-.5)*.10)/.014)**2);c.col[i]=mix(g,np.ones((len(i),3)),np.clip(st*.6,0,1));c.rough[i]=.05;paint.cloth(c,nm['k_shade_fr'],'#141418',rough=.25,var=.03)
    i=c.sel(nm['k_chain']);U=c.uv0(nm['k_chain'],i);c.col[i]=[.75,.76,.80];c.rough[i]=.25;c.h[i]+=np.abs(np.sin(U[:,1]*700))*.0010;c.aox[i]*=.55+.45*np.abs(np.sin(U[:,1]*700));i=c.sel(nm['k_neon']);c.col[i]=[.5,.5,.5];c.rough[i]=.4
BODY=None
def one_(L):
    V=[];F=[];n=0
    for m in L: V.append(m.V);F+=[[a+n for a in f] for f in m.F];n+=len(m.V)
    return mt.M(np.concatenate(V),F)
def groups(nm):
    B=[k for k,n in enumerate(nm) if not n.startswith('k_') or n=='k_pbk'];g=[(B,B)];ix=lambda *v:[k for k,n in enumerate(nm) if n.startswith(v)]
    T=ix('k_tee','k_tbk','k_tsl','k_top','k_arm','k_neon','k_hot','k_leg');W_=ix('k_baggy')
    t=T+ix('k_hat');g.append((t,B+t));t=ix('k_bag_','k_cam_','k_chain','k_cig');g.append((t,B+T+t))
    t=W_+ix('k_hood_','k_cap_');g.append((t,B+t))
    t=ix('k_coat','k_bean','k_cam');g.append((t,B+t+ix('k_tee')))
    t=ix('k_phones','k_h_cap','k_h_bob');g.append((t,B+t))
    t=ix('k_shade','k_h_bun','k_h_tie','k_lamp');g.append((t,B+t))
    t=ix('k_glass','k_h_tailcap');g.append((t,B+t));return [x for x in g if x[0]]
def make(S='1024'):
    global BODY
    blu.reset();b=BODY=cf()['body']();fig.make(N_,parts(b),paintf,b,int(S),groups=groups)
