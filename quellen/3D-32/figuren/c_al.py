# ALEX (aka der sha-kaal), nach seinem Foto: Camo-Mütze mit gelben Fell-Ohren, Schweißerbrille, schwarze Collegejacke mit weißen Ärmeln, roter Schal, Rucksack, Ohrring
import c_rave
from c_rave import *
from kit import ringat
c_rave.CF['al']=dict(body=lambda:rig.Body(dict(gender=1.,age=.44,muscle=.50,weight=.42,height=.58,proportions=.62),{'cheek/*-cheek-bones':.05,'eyes/*-eye-scale':.28,'nose/nose-scale-horiz':-.12,'nose/nose-scale-vert':-.1,'chin/chin-prominent':-.10,'chin/chin-width':-.15,'head/head-oval':.35,'mouth/mouth-lowerlip-volume':.30,'mouth/mouth-upperlip-volume':.15},1.78,81.,sole=.028,post=lambda v:grow(v,1.09,1.10,1.0)),fem=0)
def body(): return c_rave.CF['al']['body']()
def jacket():
    blu.reset();b=body();S=wear.suit(b)
    g_top('al_jacket',b,S,b.J0['hip'][2]-.004,1.90,[(0,.018),(.09,.027),(.3,.029),(.7,.025),(1,.017),(1.3,.011)],[(-.2,.018),(.3,.026),(1.,.028),(1.6,.027),(1.79,.010),(1.9,.0075)],'wool',coll(b,'rm_pants'),neck=(.030,.20),pins=('hem','cuff','neck'),pinw=dict(hem=.050,cuff=.035,neck=.04),frames=40,move=17,shrink=-.04)
def rbox(sz,o,R,p=5.,n=6):
    """abgerundete Kiste als geschlossene Fläche (Superellipsoid), UV je Seite"""
    t=np.sin(np.linspace(-1,1,n+1)*np.pi/2*.92)/np.sin(np.pi/2*.92);V=[];F=[];U=[];ix={};h=np.asarray(sz,float)/2
    def vi(c):
        k=tuple(np.round(c,6))
        if k not in ix: ix[k]=len(V);V.append(np.array(c)/(np.abs(np.array(c))**p).sum()**(1/p)*h)
        return ix[k]
    of=0
    for ax in range(3):
        a,b_=(ax+1)%3,(ax+2)%3
        for sg in(-1,1):
            for i in range(n):
                for j in range(n):
                    q=[];u=[]
                    for di,dj in((0,0),(1,0),(1,1),(0,1)): c=[0,0,0];c[ax]=sg;c[a]=t[i+di];c[b_]=t[j+dj];q.append(vi(c));u.append([of+(t[i+di]+1)*h[a],(t[j+dj]+1)*h[b_]])
                    if sg<0: q=q[::-1];u=u[::-1]
                    F.append(q);U.append(np.array(u))
            of+=2*h[a]+.02
    m=mt.M(np.asarray(o)+np.array(V)@np.asarray(R).T,F,{});m.A['N']=m.normals();return m,U
def parts(b):
    S=wear.suit(b);J0,J=b.J0,b.J;zs=J0['shF'][2];zh=J0['hip'][2]-.004;zn=J0['neck'][2];nx=J0['neck'][0];pp,hd=stdhead(b,tri=(4400,1450,420));pp+=stdhands(b,(1100,380,120),.95);pp.append(hairsheet(6.));pp.append(hairsheet(5.,'_fell'))
    # Hose (Schnitt der Raver-Hose), Taschen, Schuhe
    hh,U,h2,V2=finish('rm_pants',.0032,.012,loops=lambda h:wear.loops(h)[1:]);hh,U=cutf_(hh,U,lambda f:hh.V[f][:,2].min()<J['hip'][2]+.035);z_=hh.A['P0'][:,2];hh.V=hh.V-hh.normals()*(smoothstep(0,.022,z_-(zh+.016))*.010)[:,None];pp.append(P('pants',hh,U,0,hh.A['W'],(2500,860,250),.9));tl=fld(h2,'tl');fb=fld(h2,'fb');yo=np.abs(h2.A['P0'][:,1])-abs(J0['knF'][1])*.9;pq=.54
    f=np.where((yo>-.01)&(tl>.2),np.minimum(.068-np.abs(fb+.004),np.minimum(tl-pq,pq+.40-tl)*.42),-1);kt,Uk=layer(h2,V2,f,.0080,sm=1);pp.append(P('pocket',kt,Uk,0,kt.A['W'],(420,150,44),.75));f=np.where((yo>-.01)&(tl>.2),np.minimum(.072-np.abs(fb+.004),np.minimum(tl-pq+.015,pq+.11-tl)*.42),-1);kt,Uk=layer(h2,V2,f,.0118,sm=1);pp.append(P('flap',kt,Uk,0,kt.A['W'],(300,110,32),.7))
    m=shoe.upper(S,'F',1.93,off=.0060,toe=.004,collar=.006,toebox=.005,sole=.028);so,_=shoe.sole(m,h=.030,flare=.0045);sp_=shoeparts(b,S,'F',m,so,(.40,.70),tri=((700,260,90),(300,120,46),(400,60,4)));pp+=sp_+[mirpart(p,p.name[:-1]+'B') for p in sp_]
    # Jacke
    hh,U,h,V=finish('al_jacket',.0040,.018);pp.append(P('jacket',hh,U,0,hh.A['W'],(3800,1350,400),1.05));P0=h.A['P0'];fbj=h.A['fb'][:,0];taj=fld(h,'ta')
    # Rucksack: Gurte auf der Jacke, Körper auf dem Rücken
    d=np.abs(np.abs(P0[:,1])-.098+.10*np.maximum(zs-.08-P0[:,2],0));g=np.where(taj<.06,np.minimum(.0165-d,np.where(fbj>0,P0[:,2]-(zs-.285),P0[:,2]-(zs-.10))),-1);sg,Ug=layer(h,V,g,.0062,sm=1);pp.append(P('strap',sg,Ug,0,sg.A['W'],(620,220,70),.8))
    bv=BV(V,h.F);zc=zp(b,zs-.165);q=bv.ray_cast((-.7,0,zc),(1,0,0));xb=q[0][0];R=np.eye(3);bg,Ub=rbox((.115,.262,.350),(xb-.038,0,zc),R,5.,8);b2,U2=rbox((.052,.200,.155),(xb-.094,0,zc-.072),R,5.,6);tb,Ut=rbox((.122,.255,.036),(xb-.040,0,zc+.118),R,6.,6)
    for n,m_,u_,tr in(('pack',bg,Ub,(620,200,60)),('pack2',b2,U2,(340,120,36)),('pack3',tb,Ut,(200,70,20))): head.solid(m_,'torso');wlike(m_,h,V) if False else None;pp.append(P(n,m_,u_,0,m_.A['W'],tr,.75,N=m_.A['N']))
    # Schal: zwei Lagen um den Hals, ein Ende hängt vorn
    N0=J['neck'];cn=np.array([N0[0]-.005,0,0]);L=wear.loops(h)[0];n=44;B=ringat(V[L],cn,n);f=np.linspace(-np.pi,np.pi,n,endpoint=False);base=B(f);dr=np.stack([-np.cos(f),np.sin(f),0*f],1);SC=[]
    for k,(o_,zo,r_,ph) in enumerate(((.019,.012,.0215,0.),(.008,.038,.0185,2.1))):
        zf=base[:,2]*.35+base[:,2].mean()*.65;fr=-np.cos(f);Q=np.stack([base[:,0],base[:,1],zf],1)+dr*(o_+.004*np.sin(3*f+ph))[:,None]+np.array([0,0,1.])*(zo-.016*np.clip(fr,0,1)*(1.4-k*.5)+.004*np.sin(2*f+ph))[:,None];t=head.tubeuv(Q,r_*(1+.10*np.sin(5*f+ph)),12,closed=True)
        nn=t.A['N'] if 'N' in t.A else t.normals();w=noise(np.c_[np.arctan2(t.V[:,1],t.V[:,0]-cn[0])*5,t.V[:,2]*170,0*t.V[:,0]],1.,3+k);t.V=t.V+nn*((w-.5)*.0075)[:,None];SC.append(t)
    sc=head.jn(*SC);sc.A['N']=sc.normals();head.solid(sc,{'torso':.75,'head':.25});pp.append(P('scarf',sc,head.fuv(sc),0,sc.A['W'],(1500,520,150),1.,N=sc.A['N']))
    yy=P0[:,1]-.030-.10*np.maximum(zs+.02-P0[:,2],0);g=np.where((fbj>0)&(taj<.05),np.minimum(.030-np.abs(yy),np.minimum(P0[:,2]-(zs-.185),(zs+.045)-P0[:,2])),-1);se,Us=layer(h,V,g,.0085,sm=1);pp.append(P('scarfe',se,Us,0,se.A['W'],(300,110,34),1.))
    kn=np.array(bv.ray_cast((.7,.026,J['neck'][2]-.028),(-1,0,0))[0]);kt=head.solid(head.lathe([(0,-.016),(.012,-.013),(.0195,-.004),(.0205,.004),(.015,.012),(0,.015)],14,kn+[.012,0,.006],(.25,0,1.),(1,0,0)),{'torso':.85,'head':.15});kt.V=kn+(kt.V-kn)*[1,1.25,1];kt.A['N']=kt.normals();pp.append(P('knot',kt,head.fuv(kt),0,kt.A['W'],(200,70,20),1.,N=kt.A['N']))
    # Haare unter der Mütze
    cr=crop(b,hd);k=9;zl=J['eyF'][2]+.030;nq=len(cr.V)//k;rt=cr.V.reshape(nq,k,3)[:,:4].mean(1)[:,2];ok=np.repeat(rt<zl,k);F=[i for i,f_ in enumerate(cr.F) if ok[f_[0]]];lo=mt.M(cr.V,[cr.F[i] for i in F],cr.A);lo.cuv=[cr.cuv[i] for i in F];lo.compact();pp.append(clumppart('hair',lo,(1100,340,90),N=lo.A['N'] if 'N' in lo.A else None))
    hc=haircap(b,hd,lambda C:np.minimum(fcrop(C),(7.72-C[:,1])),.0012,(420,150,50),.9,'hcap');hc.cls=2;pp.append(hc)
    # Mütze mit umgeschlagenem Rand
    m,ro,_=beanie(b,hd);pp.append(P('cap',m,garm.unwrap(m),0,m.A['W'],(1000,340,100),1.2));pp.append(P('roll',ro,garm.unwrap(ro),0,ro.A['W'],(640,220,64),1.1));sf=one_([m,ro,hd]);bs=BV(sf.V,sf.F);c=cen(b);rs=np.random.RandomState(6);TB=[];BL=[]
    for s in(-1,1):   # Fell-Ohren
        d=rig.nz([-.05,s*.66,.76]);q=bs.ray_cast(tuple(c+d*.4),tuple(-d));o=np.array(q[0]);ax=rig.nz([-.10,s*.52,.85]);u=rig.nz(np.cross(ax,[1.,0,0]));v=np.cross(ax,u);n=50;a=rs.rand(n)*2*np.pi;hh_=np.sqrt(rs.rand(n));rr=(u*np.cos(a)[:,None]+v*np.sin(a)[:,None]);P_=o-ax*.004+rr*(.0205*hh_)[:,None];D=ax*(1.05-.35*hh_)[:,None]+rr*(.50*hh_)[:,None]+rs.randn(n,3)*.07;D/=np.linalg.norm(D,axis=1,keepdims=True);L_=(.122-.054*hh_)*(1+rs.randn(n)*.12);t=np.linspace(0,1,7)[None,:,None];Q=P_[:,None]+D[:,None]*t*L_[:,None,None]+(ax*.35-rr*.35)[:,None]*(t**2)*(L_*hh_*.5)[:,None,None]
        TB.append(tubes(Q,0.0074*(1+rs.randn(n)*.12),4,seed=3+s,flat=.5,up=rr,prof=lambda t:np.interp(t,[0,.18,.55,.85,1],[.8,1,.8,.40,.04]),vr=(.05,.80)));BL.append(head.lathe([(.0205,-.006),(.0230,.002),(.0205,.014),(.0125,.024),(0,.028)],14,o,ax,(1,0,0)))
    fe=head.jn(*TB);fe.cuv=[x for t in TB for x in t.cuv];pp.append(P('ears',fe,fe.cuv,2,fe.A['W'],(3400,1000,260),1.,stack='_fell',nobake=True,wn=.2,wu=.02,N=fe.A['N']));bl=head.solid(head.jn(*BL),'head');pp.append(P('earb',bl,head.fuv(bl),0,bl.A['W'],(260,90,26),.9,N=bl.A['N']))
    # Schweißerbrille auf der Mütze
    f=np.linspace(0,2*np.pi,48,endpoint=False);zf=c[2]+.0580+.0240*np.cos(f);r=np.array([radial(bs,c,zz_,np.array([g_]))[0] for zz_,g_ in zip(zf,f)]);r=gf(r,1.2,mode='wrap')+.0035;Pq=np.stack([c[0]+np.cos(f)*r,np.sin(f)*r,zf],1);st=head.solid(head.tubeuv(Pq,.0105,shape=[(-.14,-1),(.14,-1),(.14,1),(-.14,1)],up=np.tile([0,0,1.],(48,1)),closed=True),'head');pp.append(P('gstrap',st,head.fuv(st),0,st.A['W'],(300,110,34),.8,N=st.A['N']))
    CU=[];GL=[];OC=[]
    for s in(-1,1):
        fa=.415*s;zz_=c[2]+.0580+.0240*np.cos(fa)+.008;ra=radial(bs,c,zz_,np.array([fa]))[0];o=np.array([c[0]+np.cos(fa)*ra,np.sin(fa)*ra,zz_]);nq=rig.nz([1.,s*.20,.16]);OC.append((o,nq));CU.append(head.lathe([(.0255,-.016),(.0310,-.006),(.0326,.009),(.0326,.0170),(.0298,.0195),(.0264,.0190),(.0255,.0145)],22,o,nq,(0,0,1)));GL.append(head.lathe([(0,.0185),(.015,.0175),(.0259,.0145)][::-1],20,o,nq,(0,0,1)))
    br=head.tubeuv(np.array([OC[0][0]+OC[0][1]*.004+[.002,.018,0],(OC[0][0]+OC[1][0])/2+[.012,0,.002],OC[1][0]+OC[1][1]*.004+[.002,-.018,0]]),.0042,7);cu=head.solid(head.jn(*CU,br),'head');pp.append(P('gcup',cu,head.fuv(cu),3,cu.A['W'],(820,280,80),1.,N=cu.A['N']));gl=head.solid(head.jn(*GL),'head');pp.append(P('glens',gl,head.fuv(gl),5,gl.A['W'],(200,70,24),1.2,N=gl.A['N']))
    # Ohrring rechts
    C=hd.A['C'];e=hd.V[np.argmin(((C-[-.80,6.84,.52])**2).sum(1))]+[0,-.001,0];a=np.linspace(0,2*np.pi,16,endpoint=False);rg=head.tubeuv(np.stack([e[0]+.0085*np.cos(a),0*a+e[1],e[2]-.0085+.0085*np.sin(a)],1),.0013,6,closed=True);dp=head.lathe([(0,-.030),(.0032,-.027),(.0038,-.020),(.0032,-.013),(0,-.011)][::1],10,e+[0,0,-.008],(0,0,1),(1,0,0));er=head.solid(rg,'head');dp=head.solid(dp,'head');pp.append(P('ering',er,head.fuv(er),4,er.A['W'],(120,50,20),.8,N=er.A['N']));pp.append(P('edrop',dp,head.fuv(dp),3,dp.A['W'],(80,40,16),.9,N=dp.A['N']))
    return pp
def camo(c,k,cols=('#2e3322','#4d5236','#1b1d15','#7a7656'),s=26.,seed=3):
    i=c.sel(k);p=c.P[i];o=np.ones((len(i),1));n1=fbm(p*[1,1,1.25],s,3,seed);n2=fbm(p*[1,1,1.25],s*1.1,3,seed+5);n3=fbm(p*[1,1,1.25],s*1.35,3,seed+9);col=srgb(cols[0])*o;col=mix(col,srgb(cols[1])*o,ss(.500,.512,n1));col=mix(col,srgb(cols[2])*o,ss(.545,.556,n2));col=mix(col,srgb(cols[3])*o,ss(.610,.620,n3));tw=np.sin((p[:,2]+p[:,1])*3400);c.col[i]=col*(1+tw*.05+(noise(p,400,2)[:]-.5)*.14)[:,None];c.h[i]+=tw*.00005;c.rough[i]=.92;return i,p
def paintf(c,nm):
    b=BODY;J0=b.J0;zs,zh,zn=J0['shF'][2],J0['hip'][2]-.004,J0['neck'][2];stdpaint(c,nm,dict(base='#dba88e',red=.62,beard=.22,beardform='voll',beardc='#2c2620',brow='#2a2320',browt=.046,browarc=.80,browa=-.24,browy=.015,browk=.92,lips='#bf6f66',scalp=.95,scalpc='#26242a',age=.12),'#6d5236',dict(base='#d8a58b'));paint.hair(c,nm['_haar'],'#101012','#26262c','#50505a');paint.hair(c,nm['_fell'],'#a88a08','#f0d412','#fff27a',rootfade=.10)
    def tw_(k,col,seed,rough=.9,var=.10,wv=2600.,am=.00006,kk=.05): i=paint.cloth(c,k,col,rough=rough,var=var,seed=seed);p=c.P[i];t=np.sin((p[:,2]+p[:,1]*.7+p[:,0]*.7)*wv);c.h[i]+=t*am;c.col[i]*=(1+t*kk)[:,None];return i,p
    # Hose
    pq=.54
    for n,s in(('pants',3),('pocket',4),('flap',5)):
        i,p=tw_(nm[n],'#24252c',s)
        if n!='pants': e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.45;tl=c.attr(nm[n],'tl',i)[:,0];fb=c.attr(nm[n],'fb',i)[:,0];paint.stitch(c,i,np.minimum((.066 if n=='pocket' else .070)-np.abs(fb+.004),(tl-pq)*.42 if n=='pocket' else (pq+.105-tl)*.42),fb+tl*.42,off=.005,col='#5c5d68',k=.6)
    k=nm['pants'];i=c.sel(k);p=c.attr(k,'P0',i);tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];paint.seamline(c,i,np.where(tl>-.8,fb,9),.0014);paint.stitch(c,i,np.where(tl>-.8,np.abs(fb),9),p[:,2],off=.0045,col='#5c5d68',k=.6);paint.seamline(c,i,np.where(tl<.05,p[:,1],9),.0012);wn=ss(.35,.75,fbm(p,9,3,4));c.col[i]*=(1+.16*(wn-.5))[:,None];c.aox[i]*=1-lip*.35
    k=nm['shoeF'];i=leather(c,k,'#1b1b20',rough=.45,var=.10);p,t,dy=shoecoord(c,k,i);cap=ss(.78,.785,t+dy*dy*12);paint.seamline(c,i,(t+dy*dy*12-.782)*.28,.0013);paint.stitch(c,i,(t+dy*dy*12-.782)*.28,dy,off=.0045,col='#8a8a94',k=.8);sw=np.abs((t-.50)-(p[:,2]-.075)*1.9);ok=(np.abs(dy)>.018)&(t>.30)&(t<.66);c.col[i]=mix(c.col[i],srgb('#f0c818')*np.ones((len(i),1)),ss(.030,.026,sw)*ok*.95);rubbersole(c,nm['soleF'],'#e6e2da',dirt=.35,h=.030);paint.cloth(c,nm['laceF'],'#dedbd2',rough=.8,var=.1)
    # Collegejacke: Rumpf schwarze Wolle, Ärmel weißes Leder, Strickbündchen mit weißen Streifen
    k=nm['jacket'];i=paint.cloth(c,k,'#17171b',rough=.95,var=.12,seed=2);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];cs_=c.attr(k,'cs',i);lip=c.attr(k,'lip',i)[:,0];an=np.arctan2(cs_[:,1],cs_[:,0]);z=p[:,2];q=c.P[i];o=np.ones((len(i),1));tor=ta<.06;c.h[i]+=(noise(q,900,4)-.5)*.0004*tor;hw=tor&(z<zh+.052);cu=ta>1.77;ko=tor&(z>zn+.006)&(np.abs(p[:,1])<.11)
    sl=ss(.055,.061,ta)*(ta<1.77);wr=fbm(q,34,3,6);c.col[i]=mix(c.col[i],srgb('#e4e1da')*(.93+.14*wr)[:,None],sl);c.rough[i]=c.rough[i]*(1-sl)+(.42+.18*wr)*sl;c.h[i]+=(fbm(q,150,3,8)-.5)*.0009*sl
    rib=np.where(hw,np.cos((np.where(np.abs(p[:,1])>.13,p[:,0],p[:,1]))/.0036*np.pi),0.);rib=np.where(cu,np.cos(an*.036/.0034*np.pi),rib);rib=np.where(ko,np.cos(np.arctan2(p[:,1],p[:,0]-J0['neck'][0])*.062/.0034*np.pi),rib);m=(hw|cu|ko);c.h[i]+=rib*.0006*m;c.col[i]*=(1+rib*.10*m)[:,None]
    wh=np.where(hw,np.maximum(ss(.0036,.0028,np.abs(z-zh-.018)),ss(.0036,.0028,np.abs(z-zh-.032))),0.);wh=np.where(cu,np.maximum(ss(.0036,.0028,np.abs((ta-1.808)*.25)),ss(.0036,.0028,np.abs((ta-1.862)*.25))),wh);c.col[i]=mix(c.col[i],srgb('#e4e1da')*(1+rib*.10)[:,None],wh*m)
    paint.seamline(c,i,np.where(np.abs(ta-.058)<.4,(ta-.058)*.28,9),.0013);paint.seamline(c,i,np.where(tor,z-zh-.052,9),.0011);paint.seamline(c,i,np.where(tor&(np.abs(fb)<.03),fb,9),.0010);fr=tor&(fb>0);y=p[:,1];paint.seamline(c,i,np.where(fr&~ko,y-.012,9),.0016);paint.stitch(c,i,np.where(fr&~ko,np.abs(y-.012),9),z,off=.005,col='#4a4a54',k=.6)
    for zz in np.linspace(zh+.030,zn-.045,7): d=np.hypot(y+.002,z-zz);on=fr*1.;c.col[i]=mix(c.col[i],srgb('#eceaf0')*o,ss(.0078,.0068,d)*on);c.h[i]+=ss(.0078,.0050,d)*on*.0020;c.rough[i]=np.where((d<.0072)&fr,.22,c.rough[i]);c.col[i]=mix(c.col[i],srgb('#9a98a4')*o,ss(.0046,.0040,d)*ss(.0028,.0034,d)*on)
    for sg in(-1,1):
        a=np.array([sg*.090,zh+.075]);e=np.array([sg*.120,zh+.175]);v=e-a;L=np.linalg.norm(v);v/=L;r=np.stack([y,z],1)-a;tq=r@v;dq=r@np.array([v[1],-v[0]]);on=fr*ss(-.002,.001,tq)*ss(L+.002,L-.001,tq);g=ss(.0080,.0070,np.abs(dq))*on;c.col[i]=mix(c.col[i],srgb('#e4e1da')*o,g);c.h[i]+=g*.0012;paint.seamline(c,i,np.where(on>.5,np.abs(dq)-.0078,9),.0009)
    c.aox[i]*=1-lip*.4;paint.decal(c,'gasR',k,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(c.attr(k,'fb',i)[:,0]>0)&(c.attr(k,'ta',i)[:,0]<.06),-.043,b.J['shF'][2]-.128,.080,.080)
    # Rucksack
    for n,s in(('pack',21),('pack2',22),('pack3',23),('strap',24)):
        i=paint.cloth(c,nm[n],'#24262d' if n!='strap' else '#15161a',rough=.82,var=.10,seed=s,dirt=.12);q=c.P[i];g=np.sin(q[:,2]*3000)*np.sin((q[:,1]+q[:,0])*3000);c.h[i]+=g*.00012;c.col[i]*=(1+g*.06)[:,None]
        if n=='strap': e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.4;c.col[i]=mix(c.col[i],srgb('#d8b414')*np.ones((len(i),1)),ss(.35,.2,np.abs(e-.55))*0.)
    k=nm['pack2'];i=c.sel(k);q=c.P[i];zc=zp(b,zs-.165)-.075;d=np.abs(q[:,2]-zc-.045);c.col[i]=mix(c.col[i],srgb('#d8b414')*np.ones((len(i),1)),ss(.0030,.0022,d)*.95);k=nm['pack'];i=c.sel(k);q=c.P[i];d=np.abs(q[:,0]-q[:,0].mean()-.012);paint.seamline(c,i,d,.0014);d=np.abs(q[:,2]-zp(b,zs-.165)-.115+.0*q[:,1]);c.col[i]=mix(c.col[i],srgb('#101014')*np.ones((len(i),1)),ss(.0040,.0032,d)*.9);c.h[i]+=ss(.004,.002,d)*.0010
    # Schal
    for n in('scarf','scarfe','knot'):
        i=paint.cloth(c,nm[n],'#a8202a',rough=.96,var=.16,seed=8);q=c.P[i];w=np.sin(np.arctan2(q[:,1],q[:,0]-b.J['neck'][0])*150+q[:,2]*900) if n!='scarfe' else np.sin(q[:,1]*2100);c.h[i]+=w*.0005;c.col[i]*=(1+w*.12)[:,None]
        if n=='scarfe': e=c.attr(nm[n],'edge',i)[:,0];c.aox[i]*=1-e*.5;P0=c.attr(nm[n],'P0',i);st=np.maximum(ss(.0050,.0040,np.abs(P0[:,2]-(zs-.150))),ss(.0050,.0040,np.abs(P0[:,2]-(zs-.166))));c.col[i]=mix(c.col[i],srgb('#ead8c8')*np.ones((len(i),1)),st*.9)
    k=nm['hcap'];i=c.sel(k);C=c.attr(k,'C',i);g=c.attr(k,'g',i)[:,0];f=noise(C*[1,.45,1],62,9);c.col[i]=srgb('#1c1c22')*(.6+.7*f)[:,None];c.rough[i]=.85;c.aox[i]*=.45+.25*f;stk=noise(C*[70,16,70],1.,5)*.65+noise(C*[130,40,130],1.,6)*.35;c.alpha[i]=np.clip(.42+(g-.08+(stk-.5)*.42)*3.2,0,1)*ss(-.02,.03,g)
    # Mütze
    i,q=camo(c,nm['cap']);k=nm['cap'];fx,fy=c.attr(k,'fx',i)[:,0],c.attr(k,'fy',i)[:,0];a=np.arctan2(fy,fx);d=((a+np.pi/6)%(np.pi/3));d=np.minimum(d,np.pi/3-d)*.09;paint.seamline(c,i,d,.0011);camo(c,nm['roll'],seed=7);i=c.sel(nm['roll']);f_=c.attr(nm['roll'],'fi',i);w=np.sin(np.arctan2(f_[:,1],f_[:,0])*60);c.h[i]+=w*.0004;c.col[i]*=(1+w*.06)[:,None]*.86
    i=paint.cloth(c,nm['earb'],'#e8c810',rough=.95,var=.2);c.h[i]+=(noise(c.P[i],500,3)-.5)*.0012
    # Brille
    i=paint.cloth(c,nm['gstrap'],'#4a2a16',rough=.75,var=.12);i=paint.cloth(c,nm['gcup'],'#b8652a',rough=.38,var=.14,seed=4);q=c.P[i];s=c.attr(nm['gcup'],'s',i)[:,0] if 's' in c.parts[nm['gcup']].m.A else None
    i=c.sel(nm['glens']);c.col[i]=srgb('#0d1512');c.rough[i]=.05;U=c.uv0(nm['glens'],i);c.col[i]=mix(c.col[i],srgb('#2f6a58')*np.ones((len(i),1)),ss(.2,.9,noise(np.c_[U*60,0*U[:,0]],1.,3))*.5)
    i=c.sel(nm['ering']);c.col[i]=[.86,.86,.90];c.rough[i]=.18;i=c.sel(nm['edrop']);c.col[i]=srgb('#1fd65a');c.rough[i]=.2
BODY=None
def make(S='1024'):
    global BODY
    blu.reset();b=BODY=body();c_rave.BODY=b;fig.make('al',parts(b),paintf,b,int(S))
