# BULLEN: cm (Mann), cw (Frau), br (Brocken). Alle Ausrüstungs-Varianten stecken als Teile (k_…) in einer Figur, das Spiel wählt je Dienstgrad aus
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from copkit import *
import c_jessA as cA
BN=lambda v,h=1.09,d=1.10:grow(v,h,d,1.0)
CF=dict(
 cm=dict(body=lambda:rig.Body(dict(gender=1.,age=.56,muscle=.64,weight=.66,height=.60,proportions=.55),{'head/head-square':.35,'chin/chin-prominent':.30,'chin/chin-width':.35,'nose/nose-scale-horiz':.35,'nose/nose-volume':.35,'nose/nose-hump':.25,'cheek/*-cheek-volume':.25,'eyes/*-eye-bag':.35,'stomach/stomach-pregnant':.18,'neck/neck-scale-horiz':.15},1.80,80.,sole=.030,post=lambda v:BN(v,1.10,1.12)),fem=0,
   sk=dict(base='#d6a080',red=.75,beard=.45,beardform='voll',beardc='#3a2a20',brow='#2e2018',browt=.060,browarc=.50,browa=.10,browk=1.,lips='#b0665a',scalp=1.,scalpc='#38281c',age=.75),eye='#4a6a80'),
 cw=dict(body=lambda:rig.Body(dict(gender=0.,age=.52,muscle=.55,weight=.50,height=.52,proportions=.70,cup=.52,firm=.8),{'breast/nipple-size':-1.,'breast/nipple-point':-1.,'nose/nose-scale-horiz':-.10,'cheek/*-cheek-bones':.30,'eyes/*-eye-scale':.20,'eyes/*-eye-height2':.20,'mouth/mouth-upperlip-volume':.30,'mouth/mouth-lowerlip-volume':.30,'chin/chin-width':-.10},1.70,77.,sole=.030,post=lambda v:BN(v,1.10,1.08)),fem=1,
   sk=dict(base='#e0ac8c',red=.6,brow='#4a3020',browt=.034,browarc=.9,browa=.02,browk=1.,lips='#c01f3c',lipk=.95,lipr=.25,make='#4a4a66',makek=.35,liner=.9,age=.2,scalp=1.,scalpc='#4a3020',lashk=1.),eye='#5a7a4a'),
 br=dict(body=lambda:rig.Body(dict(gender=1.,age=.52,muscle=1.,weight=.92,height=.86,proportions=.30),{'chin/chin-prominent':.4,'chin/chin-width':.7,'neck/neck-scale-horiz':.90,'neck/neck-scale-depth':.45,'torso/torso-scale-horiz':.75,'torso/torso-scale-depth':.45,'torso/torso-muscle-dorsi':.7,'torso/torso-muscle-pectoral':.6,'torso/torso-vshape':.60,'arms/*-upperarm-shoulder-muscle':.8,'arms/*-upperarm-muscle':.8,'arms/*-upperarm-scale-horiz':.55,'arms/*-upperarm-scale-depth':.45,'arms/*-lowerarm-muscle':.8,'arms/*-lowerarm-scale-horiz':.55,'arms/*-lowerarm-scale-depth':.45,'hip/hip-scale-horiz':.25,'legs/*-upperleg-muscle':.6,'legs/*-lowerleg-muscle':.5},2.02,97.,sole=.036,post=lambda v:BN(v,1.02,1.22)),fem=0,
   sk=dict(base='#cf9a7a',red=1.,beard=.3,brow='#1e1612',browt=.07,browarc=.3,browa=.24,browk=1.,lips='#a05a50',scalp=0.,age=.7),eye='#7a5a3a'))
N_='cm'
def cf(): return CF[N_]
def shirt():
    blu.reset();b=cf()['body']();S=wear.suit(b);k=1.25 if N_=='br' else .85 if cf()['fem'] else 1.
    g_top(N_+'_shirt',b,S,b.J0['hip'][2]+.050,1.90,[(0,.010*k),(.2,.020*k),(.5,.024*k),(.8,.020*k),(1,.016*k),(1.3,.011)],[(-.2,.018*k),(.2,.021*k),(1.,.019*k),(1.6,.017*k),(1.9,.011)],'cotton',pins=('neck','hem','cuff'),pinw=dict(neck=.03,hem=.05,cuff=.045),frames=34,move=15,shrink=-.02)
def pants():
    blu.reset();b=cf()['body']();S=wear.suit(b);k=1.25 if N_=='br' else .85 if cf()['fem'] else 1.
    g_pants(N_+'_pants',b,S,(.008,.010*k,.020*k,.028*k,.032*k,.034*k,.012,.007),1.78,.090,'cotton',cuff=.05,otl=(-1,-.05,.25,.6,1.,1.46,1.63,1.78),ln=1.03,frames=34,move=15,shrink=-.02)
def cutkeep(hh,U,ok):
    kp=[i for i,f in enumerate(hh.F) if ok(f)];hh.F=[hh.F[i] for i in kp];U=[U[i] for i in kp];hh.compact();return hh,U
def parts(b):
    S=wear.suit(b);J0,J=b.J0,b.J;fem,br=cf()['fem'],N_=='br';zs=J0['shF'][2];zh=J0['hip'][2];nx=J0['neck'][0];z0=zh+.112;off=.050 if br else .021 if fem else .027
    d_=np.array([abs(J0['elF'][1])-abs(J0['shF'][1]),J0['elF'][2]-J0['shF'][2]]);d_/=np.hypot(*d_)
    def cap_(m,lim): P0=m.A['P0'];return (np.abs(P0[:,1])-abs(J0['shF'][1]))*-d_[1]+(P0[:,2]-J0['shF'][2])*d_[0]+lim   # Schulterschutz: nur Außenseite und oben
    pp,hd=stdhead(b,tri=(4200,1400,400));pp[0].zone=Z['skin'];H=stdhands(b,(1150,400,130),.8)
    for p in H: p.m.V=p.m.V+p.N*(.0028 if br else .0016);p.cls=3
    pp+=H
    # Hemd (unter der Weste weggeschnitten)
    hh,U,h,V=finish(N_+'_shirt',.0030,.014);arm=.05
    def vf(P0,ta,fb): r=np.hypot(P0[:,0]-nx-.012,P0[:,1])-.088+1.3*np.maximum(J0['neck'][2]-.015-P0[:,2],0)*(fb<0);return np.minimum(np.minimum(P0[:,2]-z0,arm-ta*.25),np.where(P0[:,2]>zs-.10,r,.05))
    g=vf(hh.A['P0'],fld(hh,'ta'),fld(hh,'fb'));hh,U=cutkeep(hh,U,lambda f:min(g[f])<.030);SH=P('shirt',hh,U,0,hh.A['W'],(2500,850,250),.95,zone=Z['uni']);pp.append(SH)
    P0=h.A['P0'];zk=J0['neck'][2]+.030-.16*(P0[:,0]-nx);dn=zk-P0[:,2];ay=np.abs(P0[:,1]);fr=smoothstep(nx+.01,nx+.05,P0[:,0]);on=(fld(h,'ta')<0)&(np.hypot(P0[:,0]-nx-.012,P0[:,1])<.135)
    if br: cf_=.050-dn-.35*np.maximum(P0[:,0]-nx-.03,0)
    else: cf_=np.minimum(.046+fr*(.030*np.exp(-((ay-.036)/.020)**2)-.020*(ay>.056)*0)-dn,np.where(fr>.3,ay-.003-.30*np.maximum(dn-.004,0),9))   # Kragen mit zwei Spitzen und offener Mitte
    co,Uc=layer(h,V,np.where(on,cf_,-1.),lambda m:.0045+.0045*smoothstep(.0,.03,(J0['neck'][2]+.030-.16*(m.A['P0'][:,0]-nx))-m.A['P0'][:,2]),sm=1);pp.append(P('collar',co,Uc,0,co.A['W'],(420,150,44),.9,zone=Z['uni']))
    if not br:   # Krawatte mit Knoten
        tf=np.where((h.A['fb'][:,0]>0)&(fld(h,'ta')<0),np.minimum(.0145+.075*np.clip(dn-.02,0,.2)-ay,np.minimum(dn-.012,.215-dn)),-1);tq,Ut=layer(h,V,tf,.0035,sm=2);pp.append(P('tie',tq,Ut,0,tq.A['W'],(160,60,18),.7));sk=Surf(V,h.F);o,n=sk.at(0,b.J['neck'][2]+.030-.022);R=frame(n);kn=head.solid(head.box((.018,.026,.024),o+n*.004,R,.005),'torso');wlike(kn,h,V);pp.append(P('tieknot',kn,head.fuv(kn),0,kn.A['W'],(60,30,10),.7,N=kn.A['N']))
    ta=fld(h,'ta');sb,Us=layer(h,V,np.where(ta>.1,np.minimum(ta-.52,.70-ta)*.28,-1),.0026);pp.append(P('sleeve_st',sb,Us,0,sb.A['W'],(360,120,36),.6,zone=Z['refl']));ta_=fld(SH.m,'ta');cull(SH,np.where(ta_>.1,np.minimum(ta_-.52,.70-ta_)*.28,-1))
    # Hose mit Beintaschen
    hh,U,h,V=finish(N_+'_pants',.0030,.012,loops=lambda h:wear.loops(h)[1:]);PO=(np.array(hh.V),[list(f) for f in hh.F]);tl=fld(hh,'tl');hh,U=cutkeep(hh,U,lambda f:hh.V[f][:,2].min()<zp(b,zh+.105));pp.append(P('pants',hh,U,0,hh.A['W'],(2500,850,250),.95,zone=Z['pants']))
    tl=fld(h,'tl');fb=fld(h,'fb');yo=np.abs(h.A['P0'][:,1])-abs(J0['knF'][1])*.9;f=np.where((yo>-.01)&(tl>.2),np.minimum(.062-np.abs(fb+.004),np.minimum(tl-.40,.74-tl)*.42),-1);kt,Uk=layer(h,V,f,.0075,sm=1);pp.append(P('pocket',kt,Uk,0,kt.A['W'],(420,150,46),.8,zone=Z['pants']));f2=np.where((yo>-.01)&(tl>.2),np.minimum(.066-np.abs(fb+.004),np.minimum(tl-.385,.50-tl)*.42),-1);kf,Uf=layer(h,V,f2,.0112,sm=1);pp.append(P('flap',kf,Uf,0,kf.A['W'],(300,110,34),.7,zone=Z['pants']))
    # Weste
    ve,vm,VV=vestpart(b,S,lambda m:off+.006*smoothstep(-.02,.05,fld(m,'fb')),z0,arm=arm,tri=(2000,700,200));pp.append(ve);VE=ve;vz,vta,vfb=vm.A['P0'][:,2],fld(vm,'ta'),fld(vm,'fb');vy=vm.A['P0'][:,1];SV=Surf(VV,vm.F);N=vm.normals(VV)
    zq=zs-.135;w=.045
    st,Ut=layer(vm,VV,np.minimum(vz-zq,zq+w-vz),.0026);pp.append(P('stripe',st,Ut,0,st.A['W'],(620,210,60),.7,zone=Z['refl']));z_=VE.m.A['P0'][:,2];cull(VE,np.minimum(z_-zq,zq+w-z_))
    pp.append(patch(vm,VV,'pol_b',0.,zs-.190,.262*(1.2 if br else .92 if fem else 1.),.076*(1.2 if br else .92 if fem else 1.),True))
    if not br: pp.append(patch(vm,VV,'pol_f',0.,zq-.031,.150*(.9 if fem else 1.),.042*(.9 if fem else 1.)))
    # Taschen vorn (als Auflagen, dadurch gebogen wie die Weste)
    pk=[(-.075,.034,z0+.050,.036),(.0,.030,z0+.046,.032),(.075,.034,z0+.050,.036)] if not br else [(-.105,.038,z0+.062,.045),(-.018,.038,z0+.062,.045),(.068,.038,z0+.062,.045)];f=np.full(len(VV),-1.);ff=f.copy()
    for y,wy,zz,hz in pk: q=np.minimum(wy-np.abs(vy-y),hz-np.abs(vz-zz));f=np.maximum(f,q);q2=np.minimum(wy+.002-np.abs(vy-y),np.minimum(vz-(zz+hz*.30),zz+hz+.004-vz));ff=np.maximum(ff,q2)
    f=np.where(vfb>.02,f,-1);ff=np.where(vfb>.02,ff,-1);t_=.026 if br else .018;pq,Up=layer(vm,VV,f,t_,sm=2);pp.append(P('pouch',pq,Up,0,pq.A['W'],(620,220,70),.8,zone=Z['vest']));pq,Up=layer(vm,VV,ff,t_+.0035,sm=2);pp.append(P('pouchlid',pq,Up,0,pq.A['W'],(420,150,48),.7,zone=Z['vest']))
    # Kleinteile auf der Weste: Funkgerät, Bodycam, Abzeichen
    zc=zp(b,zs-(.062 if br else .055));L=[];o,n=SV.at(.158 if br else .088,zc);R=frame(n);L+=[head.box((.030,.046,.084),o+n*.013,R,.006),head.box((.034,.030,.016),o+n*.013+R@np.array([0,-.004,.046]),R,.004)];an=o+n*.013+R@np.array([0,.014,.05]);L.append(head.lathe([(.0052,0),(.0050,.020),(.0036,.024),(.0030,.105),(0,.108)],8,an,rig.nz(np.array([0,.06,1.])),(1,0,0)))
    y2=-.020;o,n=SV.at(y2,zp(b,zs-(.052 if br else .075)));o=o+n*(.024 if br else 0);R=frame(n);L+=[head.box((.020,.044,.058),o+n*.009,R,.005),head.lathe([(.0125,0),(.0125,.005),(.010,.0065),(0,.0058)],14,o+n*.0185+R@np.array([0,0,.008]),n,(0,0,1))];gear=boxes(L,'torso');wlike(gear,vm,VV);pp.append(P('gear',gear,head.fuv(gear),3,gear.A['W'],(900,260,60),.7,N=gear.A['N']))
    o=o;led=head.jn(domes([o+n*.019+R@np.array([0,.013,.022]),SV.at(.148 if br else .078,zc)[0]+n*.029+np.array([0,0,.030])],[n,n],.0034,.002,7));wlike(led,vm,VV);p=P('led',led,head.fuv(led),0,led.A['W'],(40,20,0),.6,N=led.A['N']);p.emis=3.;pp.append(p)
    o,n=SV.at(-.170 if br else -.082,zp(b,zs-(.105 if br else .060)));bd=badgep(b,'badge',o+n*.003,n,.019);wlike(bd.m,vm,VV);bd.W=np.asarray(bd.m.A['W'],np.float32);pp.append(bd)
    # Koppel, Stiefel
    bl,_=beltset(b,S,zh+.072,.026*(1.35 if br else .85 if fem else 1.));pp+=bl;pp+=boots(b,S,off=.0075 if not br else .010)
    if N_!='br':
        dm=hairsheet(3.);pp.append(dm)
        pp+=servicecap(b,hd)+kepi(b,hd)
    if N_=='cm':
        pp.append(clumppart('hair_mo',moustache(b,hd),(1000,340,110)));pp+=riot(b,hd)+ballistic(b,hd)+ridecap(b,hd)+gasmask(b,hd);pp.append(cups(b))
        # Protektoren (Schild)
        sd=fld(S,'sd');pp+=[guard(b,S,[lambda m:np.minimum(np.minimum(fld(m,'ta')+.10,.44-fld(m,'ta'))*.26,cap_(m,.032))],lambda m:.037+.015*np.sin(np.pi*np.clip((fld(m,'ta')+.10)/.54,0,1))-.008*smoothstep(.2,.42,fld(m,'ta')),'k_guard_sh',(560,200,60),sm=10),guard(b,S,[lambda m:np.minimum(fld(m,'ta')-.86,1.52-fld(m,'ta'))*.26],.0265,'k_guard_el',(520,180,60),sm=10),
            guard(b,S,[lambda m:np.where(fld(m,'fb')>-.012,np.minimum(fld(m,'tl')-.86,1.62-fld(m,'tl'))*.42,-1)],lambda m:.040+.012*np.exp(-((fld(m,'tl')-1.0)/.10)**2)+.004*smoothstep(0,.04,fld(m,'fb')),'k_guard_kn',(620,220,70),sm=10,over=PO),guard(b,S,[lambda m:np.where(fld(m,'fb')>.004,np.minimum(fld(m,'tl')-.16,.74-fld(m,'tl'))*.42,-1)],lambda m:.041+.008*smoothstep(0,.05,fld(m,'fb')),'k_guard_th',(420,150,46),sm=10,over=PO)]
        # Warnweste (Lärmschutz)
        hv,hm_,HV=vestpart(b,S,.036,zh+.122,arm=.03,name='k_hivis_vest',zone=0,tri=(1700,600,170),th=.0030,sm=30);pp.append(hv);hz_,hta=hm_.A['P0'][:,2],fld(hm_,'ta');g=np.maximum(np.minimum(hz_-(zh+.175),zh+.222-hz_),np.minimum(hz_-(zh+.27),zh+.317-hz_));hy=np.abs(np.abs(hm_.A['P0'][:,1])-.088);g=np.maximum(g,np.where(hz_>zh+.29,.024-hy,-1));st,Ut=layer(hm_,HV,g,.0026);pp.append(P('k_hivis_st',st,Ut,0,st.A['W'],(900,300,80),.7,zone=Z['refl']));q_=hv.m.A['P0'];z_=q_[:,2];hy=np.abs(np.abs(q_[:,1])-.088);cull(hv,np.maximum(np.maximum(np.minimum(z_-(zh+.175),zh+.222-z_),np.minimum(z_-(zh+.27),zh+.317-z_)),np.where(z_>zh+.29,.024-hy,-1)));pp.append(patch(hm_,HV,'k_hivis_pol',0.,zh+.362,.128,.050,True))
        # Granatwerfer-Riemen und Granaten
        dg=np.abs((vy+.02)*.80+(vz-(zs-.16))*.60);sg,Ug=layer(vm,VV,np.where(vfb>-.5,.018-dg,-1),.0045);pp.append(P('k_gl_strap',sg,Ug,3,sg.A['W'],(520,180,56),.7));L=[];Lc=[]
        for i in range(3):
            y=.040-.050*i;z=zs-.145-.036*i+.004;o,n=SV.at(y,zp(b,z));ax=rig.nz([.05,-.55,-.83]);o=o+n*.026-ax*.034;L.append(head.lathe([(0,0),(.012,.001),(.0185,.008),(.0185,.050),(.0165,.054),(.0165,.058),(.0185,.062),(.0185,.074),(.010,.080),(0,.081)],14,o,ax,(1,0,0)))
        gr=boxes(L,'torso');wlike(gr,vm,VV);pp.append(P('k_gl_nades',gr,head.fuv(gr),3,gr.A['W'],(560,200,60),.8,N=gr.A['N']))
    if fem:
        o,d,bu=cA.bun(b,hd);o_=np.array([0,0,-.035]);bu.V=bu.V+o_+np.array([-.004,0,0]);hs,_=cA.slick(b,hd,o,d);pp.append(hs);pp.append(P('bun',bu,head.fuv(bu),0,bu.A['W'],(700,240,80),.9,N=bu.A['N']))
    if br:
        # Sturmhaube mit Augenschlitz, Brille auf der Stirn, Schulterplatten, Frontplatte
        m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];x,y,z=C.T;g=np.where((z>.3),np.hypot(np.maximum(np.abs(x)-.34,0)/.20,(y-7.30)/.165)-1,1.)*.16;g_=g.copy();m=mt.cut(m,g,keep=1);Nn=m.A['N']/np.linalg.norm(m.A['N'],axis=1,keepdims=True);V0_=m.V.copy();V=m.V+Nn*.0045;V=mt.lap(m,V,.5,10,lock=np.isin(np.arange(len(V)),[a for l in m.boundary() for a in l])*1.);V=V+Nn*np.maximum(.0036-((V-V0_)*Nn).sum(1),0)[:,None];m.V=V;p=P('mask',m,head.fuv(m),0,m.A['W'],(2100,720,200),1.);p.uvk=hd.uvk;pp.append(p);cull(pp[0],g_,.060);pp[0].N=pp[0].m.A['N'];bv=BV(V,m.F);r=[];g_=[]
        for s in(-1,1): h=bv.ray_cast((b.J['eyF'][0]+.3,s*.036,b.J['eyF'][2]+.062),(-1,0,0));q=np.array(h[0]);ax=rig.nz([.86,s*.22,.42]);r.append(head.lathe([(.037,-.016),(.040,-.004),(.040,.010),(.036,.014),(.033,.011)],20,q,ax,(0,0,1)));g_.append(head.lathe([(0,.0145),(.016,.0138),(.034,.0100)][::-1],20,q,ax,(0,0,1)))
        a=np.linspace(.55,2*np.pi-.55,30);c0=np.array([b.J['neck'][0]+.012,0,b.J['eyF'][2]+.066]);rr=radial(bv,c0,c0[2]-.012,a)+.005;r.append(head.tubeuv(np.stack([c0[0]+np.cos(a)*rr,np.sin(a)*rr,c0[2]-.004-.018*(1-np.cos(a))],1),.013,shape=[(-.16,-1),(.16,-1),(.16,1),(-.16,1)],up=np.tile([0,0,1.],(30,1))));r=head.solid(head.jn(*r),'head');pp.append(P('goggle',r,head.fuv(r),3,r.A['W'],(560,200,60),.8,N=r.A['N']));g_=head.solid(head.jn(*g_),'head');p=P('gogglass',g_,head.fuv(g_),5,g_.A['W'],(220,80,24),1.,N=g_.A['N'],zone=Z['visor']);p.emis=.55;pp.append(p)
        pp+=[guard(b,S,[lambda m:np.minimum(np.minimum(fld(m,'ta')+.12,.46-fld(m,'ta'))*.30,cap_(m,.045))],lambda m:.062+.018*np.sin(np.pi*np.clip((fld(m,'ta')+.12)/.58,0,1))-.014*smoothstep(.2,.44,fld(m,'ta')),'pads',(620,220,70),sm=12,zone=Z['vest'],cls=0,th=.008),guard(b,S,[lambda m:np.where(fld(m,'fb')>-.012,np.minimum(fld(m,'tl')-.86,1.60-fld(m,'tl'))*.42,-1)],.044,'knee',(560,200,60),sm=12,zone=0,over=PO)]
        pl=np.minimum(.135-np.abs(vy),np.minimum(vz-(zs-.215),zs-.030-vz));pl=np.where(vfb>.02,pl,-1);q,Uq=layer(vm,VV,pl,.022,sm=6);pp.append(P('plate',q,Uq,0,q.A['W'],(420,150,50),.8,zone=Z['vest']));
    return pp
def nylon(c,k,seed=0,rough=.86,var=.10):
    i=paint.cloth(c,k,GR,rough=rough,var=var,seed=seed);p=c.P[i];tw=np.sin(p[:,2]*3800)*np.sin((p[:,1]+p[:,0])*3800);c.h[i]+=tw*.00004;c.col[i]*=(1+tw*.05+(noise(p,520,seed+3)-.5)*.10)[:,None];return i
def paintf(c,nm):
    b=BODY;J0=b.J0;zs,zh=J0['shF'][2],J0['hip'][2];q=cf();has=lambda n:n in nm;stdpaint(c,nm,q['sk'],q['eye'],dict(base=q['sk']['base']))
    # Handschuhe
    k=nm['handF'];i=leather(c,k,'#1b1b20',rough=.5);C=c.attr(k,'C',i) if 'C' in c.parts[k].m.A else None
    for n,s in(('shirt',1),('collar',2),('pants',3),('pocket',4),('flap',5)):
        i=nylon(c,nm[n],s,.84);p=c.attr(nm[n],'P0',i)
        if n in('pocket','flap','collar'): e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.4
    k=nm['shirt'];i=c.sel(k);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0012);paint.stitch(c,i,np.where((ta>.0)&(ta<.4),(ta-.06)*.28,9),fb,off=.004,col='#9a9a9a',k=.5);paint.seamline(c,i,np.where((ta>.1),fb,9),.0010);paint.seamline(c,i,(ta-1.80)*.25,.0012);paint.stitch(c,i,(ta-1.80)*.25,fb,off=.004,col='#a0a0a0',k=.5);c.aox[i]*=1-lip*.35
    k=nm['pants'];i=c.sel(k);p=c.attr(k,'P0',i);tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];paint.seamline(c,i,np.where(tl>-.8,fb,9),.0012);paint.stitch(c,i,np.where(tl>-.8,np.abs(fb),9),p[:,2],off=.004,col='#a0a0a0',k=.5);paint.seamline(c,i,np.where(tl<.05,p[:,1],9),.0010)
    for tt in(.88,1.14): paint.seamline(c,i,np.where((fb>.0),(tl-tt)*.42,9),.0010)
    for n in('flap','pocket'): i=c.sel(nm[n]);tl=c.attr(nm[n],'tl',i)[:,0];fb=c.attr(nm[n],'fb',i)[:,0];paint.stitch(c,i,np.minimum(.060-np.abs(fb+.004),(tl-.40)*.42 if n=='pocket' else (.495-tl)*.42),fb+tl*.42,off=.005,col='#a8a8a8',k=.5)
    # Weste: Schlaufenbänder (MOLLE), Kanten, Reißverschluss
    k=nm['vest'];i=nylon(c,k,7,.9);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];ta=c.attr(k,'ta',i)[:,0];on=(p[:,2]<zs-.165)*(np.abs(p[:,1])<.135)
    for s in range(7): d=np.abs(p[:,2]-(zh+.135+.032*s));bd=ss(.0125,.0115,d)*on;c.h[i]+=bd*.0010;c.col[i]*=(1-.10*bd)[:,None];gp=ss(.0022,.0012,np.abs(((p[:,1]/.038+.5)%1)-.5)*.038)*bd;c.h[i]-=gp*.0008;c.col[i]*=(1-.25*gp)[:,None]
    ed=c.attr(k,'edge',i)[:,0] if 'edge' in c.parts[k].m.A else lip;c.col[i]=mix(c.col[i],c.col[i]*.6,ed*.6);paint.seamline(c,i,np.where(fb>0,p[:,1],9),.0014)
    for n in('pouch','pouchlid','plate','pads'):
        if has(n): i=nylon(c,nm[n],9,.9);p=c.P[i];e=c.attr(nm[n],'edge',i)[:,0] if 'edge' in c.parts[nm[n]].m.A else 0*p[:,0];c.aox[i]*=1-e*.55;c.col[i]*=(1.06 if n=='pouchlid' else 1.)
    for n in('stripe','sleeve_st','k_hivis_st'):
        if has(n): i=paint.cloth(c,nm[n],'#8c8c8c',rough=.38,var=.05,seed=4);p=c.P[i];hx=np.sin(p[:,2]*1800)*np.sin((p[:,1]+p[:,0])*1800);c.col[i]*=(1+.10*hx)[:,None];c.h[i]+=hx*.00006
    if N_!='br': pass
    leather(c,nm['belt'],'#17171b',rough=.55);leather(c,nm['pouches'],'#18181d',rough=.5);i=c.sel(nm['buckle']);c.col[i]=[.72,.72,.76];c.rough[i]=.25;i=c.sel(nm['pistol']);c.col[i]=[.12,.12,.14];c.rough[i]=.4;i=paint.cloth(c,nm['baton'],'#141417',rough=.35,var=.06);p=c.P[i]
    i=paint.cloth(c,nm['gear'],'#17171b',rough=.5,var=.08,seed=5);i=c.sel(nm['led']);p=c.P[i];c.col[i]=np.where((p[:,1]<.03)[:,None],[1.,.12,.10],[.2,1.,.35]);badge(c,nm['badge'])
    k=nm['shoeF'];i=leather(c,k,'#141417',rough=.30,var=.10);p,t,dy=shoecoord(c,k,i);tl=c.attr(k,'tl',i)[:,0];cap=ss(.77,.775,t+dy*dy*10);paint.seamline(c,i,(t+dy*dy*10-.772)*.28,.0014);c.rough[i]=np.where(cap>.5,.20,c.rough[i]);paint.seamline(c,i,np.where(t<.24,(tl-1.96)*.3,9),.0012);paint.stitch(c,i,(t+dy*dy*10-.772)*.28,dy,off=.0045,col='#3a3a40',k=.8);wv=np.sin(tl*130+fbm(p,24,2,3)*5);c.h[i]+=wv*.0006*ss(.10,.02,np.abs(tl-1.90));c.col[i]=mix(c.col[i],srgb('#4a4038'),ss(.050,.032,p[:,2])*.35*noise(p,60,3))
    rubbersole(c,nm['soleF'],'#18181b',tread='#101012',dirt=.4);paint.cloth(c,nm['laceF'],'#1c1c20',rough=.7,var=.1)
    if N_!='br':
        paint.hair(c,nm['_haar'],*(('#2a1a10','#3a2416','#5a3a22') if not q['fem'] else ('#3a2414','#6a4424','#8a5e34')))
        i=paint.cloth(c,nm['k_cap_band'],GR,rough=.75,var=.06,seed=3);p=c.P[i];ck=np.sign(np.sin(np.arctan2(p[:,1],p[:,0]-b.J['neck'][0]-.012)*30))*0;i=nylon(c,nm['k_cap_top'],11,.80);row=c.attr(nm['k_cap_top'],'row',i)[:,0];paint.seamline(c,i,(row-5)*.012,.0016,.0010)
        for n in('k_cap_brim','k_kepi_brim'): flat(c,nm[n],'#0c0c0f',.12)
        i=c.sel(nm['k_cap_cord']);c.col[i]=[.80,.78,.70];c.rough[i]=.3;U=c.uv0(nm['k_cap_cord'],i);c.h[i]+=np.sin(U[:,1]*1400+U[:,0]*300)*.0006;badge(c,nm['k_cap_badge']);badge(c,nm['k_kepi_badge']);nylon(c,nm['k_kepi_top'],12,.8)
        for n in('k_kepi_band0','k_kepi_band1'): paint.cloth(c,nm[n],GR,rough=.7,var=.05)
    if N_=='cm':
        for n in('k_helm_shell','k_gren_helm','k_guard_sh','k_guard_el','k_guard_kn','k_guard_th'):
            i=paint.cloth(c,nm[n],GR,rough=.30 if 'helm' in n else .42,var=.07,seed=6);p=c.P[i];sc=ss(.70,.76,noise(p*[1,1,.25],160,4))*ss(.4,.6,fbm(p,14,2,6));c.col[i]*=(1+sc*.35)[:,None];c.rough[i]+=sc*.2;lip=c.attr(nm[n],'lip',i)[:,0] if 'lip' in c.parts[nm[n]].m.A else 0;c.aox[i]*=1-.4*lip
        i=c.sel(nm['k_helm_shell']);fx,fy=c.attr(nm['k_helm_shell'],'fx',i)[:,0],c.attr(nm['k_helm_shell'],'fy',i)[:,0];row=c.attr(nm['k_helm_shell'],'row',i)[:,0];paint.seamline(c,i,np.where(row>3.2,(np.abs(c.P[i][:,1])-.050),9),.0016,.0010);c.col[i]*=np.where(row<1,.35,1.)[:,None]
        for n in('k_helm_edge','k_gren_edge','k_ride_strap','k_helm_bar','k_helm_bolt','k_gl_strap'): flat(c,nm[n],'#141418',.55)
        i=c.sel(nm['k_helm_visor']);u=c.attr(nm['k_helm_visor'],'pu',i);v=u[:,1];s=u[:,0];g=mix(np.tile([.62,.62,.62],(len(i),1)),np.tile([.20,.20,.22],(len(i),1)),ss(.0,.8,v));st=np.exp(-(((s-.30)-(v-.5)*.12)/.055)**2)+.6*np.exp(-(((s-.40)-(v-.5)*.12)/.022)**2);c.col[i]=mix(g,np.tile([1.,1,1],(len(i),1)),np.clip(st*.55*ss(1.,.3,v),0,1));c.rough[i]=.05
        i=paint.cloth(c,nm['k_ride_helm'],GR,rough=.92,var=.10);row=c.attr(nm['k_ride_helm'],'row',i)[:,0];paint.cloth(c,nm['k_ride_brim'],GR,rough=.9,var=.08)
        paint.cloth(c,nm['k_mask_cup'],'#24272d',rough=.5,var=.08,seed=9);i=paint.cloth(c,nm['k_mask_face'],'#202329',rough=.55,var=.10,seed=8);p=c.P[i];paint.cloth(c,nm['k_mask_rim'],'#15161a',rough=.35,var=.05);i=c.sel(nm['k_mask_glas']);p=c.P[i];z0=b.J['eyF'][2];g=ss(-.03,.03,p[:,2]-z0+(np.abs(p[:,1])-.036)*.5);c.col[i]=mix(np.tile([.22,.22,.22],(len(i),1)),np.tile([.72,.72,.72],(len(i),1)),g);c.col[i]=mix(c.col[i],np.ones((len(i),3)),(np.exp(-((p[:,2]-z0-.4*(np.abs(p[:,1])-.036)-.008)/.0045)**2)*.8));c.rough[i]=.06
        i=paint.cloth(c,nm['k_mask_filter'],'#4a4c38',rough=.5,var=.08);p=c.P[i];i=paint.cloth(c,nm['k_cups'],'#e0a010',rough=.4,var=.05);i=paint.cloth(c,nm['k_gl_nades'],'#59614a',rough=.45,var=.10);U=c.uv0(nm['k_gl_nades'],i);c.col[i]=mix(c.col[i],srgb('#c8b42a'),ss(.0035,.0025,np.abs(U[:,1]-.040)))
        k=nm['k_hivis_vest'];i=paint.cloth(c,k,'#d6ee1c',rough=.8,var=.06,seed=5);p=c.attr(k,'P0',i);fb=c.attr(k,'fb',i)[:,0];paint.seamline(c,i,np.where(fb>0,p[:,1],9),.0016);lip=c.attr(k,'lip',i)[:,0];c.col[i]=mix(c.col[i],srgb('#9aa818'),lip*.5)
    if q['fem']:
        r,m_,t=[srgb(h) for h in('#3a2414','#7a5230','#a87a48')];k=nm['hair'];i=c.sel(k);w=c.attr(k,'wa',i);d=c.attr(k,'wd',i)[:,0];g=c.attr(k,'g',i)[:,0];n1=fbm(np.c_[w*9,d*2.],1.,3,3);n2=noise(np.c_[w*46,d*5],1.,5);n3=noise(np.c_[w*120,d*6],1.,8);n=.4*n1+.35*n2+.25*n3;o_=np.ones((len(i),1));c.col[i]=np.clip(mix(mix(r*o_,m_*o_,ss(1.9,1.1,d)),t*o_,ss(.5,.9,n)*.6)*(.66+.62*n)[:,None],0,1);c.h[i]+=(n2-.5)*.0011+(n3-.5)*.0006;c.alpha[i]=ss(.0,.13,g+(n3-.5)*.10+(n2-.5)*.05)
        k=nm['bun'];i=c.sel(k);U=c.uv0(k,i);n=fbm(np.c_[U[:,0]*560,U[:,1]*22,0*U[:,0]],1.,3,4);c.col[i]=np.clip(mix(r*o_[:1]*np.ones((len(i),1)),mix(m_*np.ones((len(i),1)),t*np.ones((len(i),1)),ss(.45,.8,n)),ss(.1,.5,n))*(.8+.5*n)[:,None],0,1);c.rough[i]=.42;c.h[i]+=(n-.5)*.0022
    if N_=='br':
        i=paint.cloth(c,nm['mask'],'#17181d',rough=.95,var=.12,seed=2);p=c.P[i];rb=np.sin(p[:,1]*1500+p[:,0]*1500);c.h[i]+=rb*.0002;paint.cloth(c,nm['goggle'],'#111114',rough=.5,var=.06);i=c.sel(nm['gogglass']);p=c.P[i];v=ss(-.03,.03,p[:,2]-b.J['eyF'][2]-.066);c.col[i]=mix(np.tile([.42,.42,.42],(len(i),1)),np.tile([.75,.75,.75],(len(i),1)),v);c.rough[i]=.06;i=paint.cloth(c,nm['knee'],'#1c1c21',rough=.5,var=.10)
    # Schriftfelder: Rücken groß, Brust klein
    for n,col,tc in(('pol_b','#0d1018',None),('pol_f','#0d1018',None),('k_hivis_pol','#d6ee1c',(.06,.07,.10,1.))):
        if not has(n): continue
        k=nm[n];i=paint.cloth(c,k,col,rough=.7,var=.06,seed=3);p=c.P[i];e=c.attr(k,'edge',i)[:,0];y=p[:,1];z=p[:,2];y0,y1=np.percentile(y,1),np.percentile(y,99);z0_,z1_=np.percentile(z,1),np.percentile(z,99);d=np.minimum(np.minimum(y-y0,y1-y),np.minimum(z-z0_,z1_-z));paint.stitch(c,i,d,y+z,off=.004,col='#5a6070',k=.7)
        paint.decal(c,'pol',k,lambda i:(1. if n=='pol_f' else -1.)*c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:c.attr(k,'edge',i)[:,0]<.2,(1. if n=='pol_f' else -1.)*(y0+y1)/2,(z0_+z1_)/2,(y1-y0)*.88,(z1_-z0_)*.74,**({'c':tc} if tc else {}))
    if N_=='br': kk=nm['plate'];paint.decal(c,'pol',kk,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:c.attr(kk,'edge',i)[:,0]<.2,0.,zp(b,zs-.128),.225,.056)
    for n in('tie','tieknot'):
        if has(n): paint.cloth(c,nm[n],'#101218',rough=.6,var=.06)
def badge(c,k):
    i=c.sel(k);U=c.attr(k,'bu',i);r=np.hypot(U[:,0],U[:,1]);a=np.arctan2(U[:,0],U[:,1]);st=ss(.05,-.03,r-(.46+.16*np.cos(a*8)));c.col[i]=mix(np.tile(srgb('#c99a34'),(len(i),1)),np.tile(srgb('#e9ecf2'),(len(i),1)),st);c.h[i]+=st*.0012-ss(.10,.0,np.abs(r-.80))*.0008;c.col[i]=mix(c.col[i],srgb('#2a3a7a'),ss(.20,.14,r));c.rough[i]=.28
BODY=None
def groups(nm):
    """Schatten je Ausrüstung getrennt backen"""
    B=[k for k,n in enumerate(nm) if not n.startswith('k_')];g=[(B,B)]
    for v in(('k_cap_',),('k_kepi_',),('k_helm_','k_guard_'),('k_gren_','k_mask_','k_gl_'),('k_ride_',),('k_cups','k_hivis_')):
        t=[k for k,n in enumerate(nm) if n.startswith(v)]
        if t: g.append((t,B+t))
    return g
def make(S='1024'):
    global BODY
    blu.reset();b=BODY=cf()['body']();fig.make(N_,parts(b),paintf,b,int(S),groups=None if N_=='br' else groups)
