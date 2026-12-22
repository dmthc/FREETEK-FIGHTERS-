# DIMITRI: Trainingsjacke schwarz mit weiß-rotem Brustband, orange Hose mit weißen Streifen, dunkle Sneaker, Kopfhörer, blaue Pilotenbrille
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint,pickle,os
from garm import fld,smoothstep
from paint import ss,srgb,mix,bump1,fbm,noise,cells
OUT=wear.OUT;BF=wear.BF
from kit import *
def post(v):   # stilisiert: Kopf/Hände/Füße etwas größer
    return grow(v,1.09,1.10,1.0)
def body(): return rig.Body(dict(gender=1.,age=.52,muscle=.60,weight=.46,height=.62,proportions=.68),{'chin/chin-prominent':.25,'chin/chin-width':.25,'head/head-angle':0,'nose/nose-hump':.2,'eyes/*-eye-height2':.25,'eyebrows/eyebrows-angle':0},1.80,84,post=post)
def shoes(b,S):
    r=[]
    for q in'FB': m=shoe.upper(S,q,1.9,off=.007);so,_=shoe.sole(m);r.append((m,so))
    return r
def pants():
    blu.reset();b=body();S=wear.suit(b);m=wear.bottom(b,S);tl=fld(m,'tl');off=.007+.008*smoothstep(-.05,.5,tl)+.004*smoothstep(.75,1.2,tl)+.006*smoothstep(1.5,2,tl)
    ms=shoes(b,S);A=[b.V0];B=[b.V];F=[list(f) for f in BF];n=len(b.V)
    for a in ms:
        for x in a: A.append(x.V-np.array([0,0,b.sole]));B.append(x.V);F+=[[i+n for i in f] for f in x.F];n+=len(x.V)
    zt=b.J0['hip'][2]
    def pin(h): p=np.zeros(len(h.V));d=h.dist(wear.loops(h)[0]);p[d<.05]=1;return p
    def rest(h,V0): R=V0.copy();R[:,2]=np.where(R[:,2]<zt,zt-(zt-R[:,2])*1.05,R[:,2]);return R
    wear.cloth('dimitri_pants',m,off,'track',pin,b,(np.concatenate(A),np.concatenate(B),F),rest,46,18,-.025,6)
def jacket():
    blu.reset();b=body();S=wear.suit(b);J=b.J0;zh=J['hip'][2]+.005;zn=J['neck'][2];m=wear.top(b,S,zh,1.9,(.05,.12))
    # Schlitz vorn: Kragen offen
    zo=zn-.095;m=mt.cut(m,np.where(m.A['fb'][:,0]>0,m.V[:,1],1.),seam=False);z0=lambda a:m.V[a,2]
    path={(a,c) for a,c in m.edges() if abs(m.V[a,1])<1e-9 and abs(m.V[c,1])<1e-9 and m.A['fb'][a,0]>.0 and m.A['fb'][c,0]>.0 and min(z0(a),z0(c))>zo};m=wear.slit(m,path)
    # Seite der Schlitzpunkte
    side=np.zeros(len(m.V))
    for f in m.F:
        s=np.sign(m.V[f][:,1].mean())
        for a in f: side[a]+=s
    m.A['side']=np.sign(side)[:,None]
    ta=fld(m,'ta');z=m.V[:,2];hw=smoothstep(zh+.075,zh+.03,z);cu=smoothstep(1.70,1.84,ta);ko=smoothstep(zn-.03,zn+.02,z)*(np.abs(m.V[:,1])<.11)
    o=.015+.005*smoothstep(-.2,.6,ta);o=o*(1-hw)+.014*hw;o=o*(1-cu)+.0055*cu;o=o*(1-ko)+.013*ko
    def v1f(h,V0,V1):   # Kragenflügel aufklappen
        k=smoothstep(zo,zn+.06,h.V[:,2])*np.exp(-(h.V[:,1]/.055)**2)*(h.A['fb'][:,0]>0);s=np.sign(np.where(np.abs(h.V[:,1])<1e-6,fld(h,'side'),h.V[:,1]));d=np.stack([k*.012,s*k*.034,-k*.006],1);return V0+d,V1+d
    def pin(h):
        p=np.zeros(len(h.V));L=wear.loops(h);dn=h.dist(L[0]);p[(dn<.045)]=1;p[(dn>=.045)&(dn<.065)]=.35;z=h.V[:,2];p[(z<zh+.052)&(fld(h,'ta')<.6)]=1.;p[fld(h,'ta')>1.76]=1.;return p
    pd=wear.load('dimitri_pants');ph=pd['h'];pv0=ph.V+ph.normals()*pd['off'][:,None]*1.0;pb=(pv0,pd['V'],ph.F)
    wear.cloth('dimitri_jacket',m,o,'track',pin,b,[(b.V0,b.V,BF)],None,46,22,-.05,6,v1f=v1f)
def hair(b,hd):
    C=hd.A['C'];x,y,z=C[:,0],C[:,1],C[:,2];ax=np.abs(x);m=mt.M(hd.V,hd.F,hd.A)
    dens=ss(7.93,8.02,y+.30*ss(1.0,.55,z)-.12*ss(.2,.5,ax))*ss(.64,.52,ax)*ss(-.45,-.25,z+ (y-8.0)*.4)
    def field(r,seed,k):
        P_,N,A=head.scatter(m,dens,r,seed,('C',));c=A['C'];rs=np.random.RandomState(seed+5);n=len(P_);fr=ss(.55,1.25,c[:,2]);bk=ss(.2,-.3,c[:,2]);ed=ss(.34,.60,np.abs(c[:,0]));up=np.array([0,0,1.])
        wv=noise(P_,38,3)[:,None]-.5;wv2=noise(P_,38,9)[:,None]-.5;D=N*.30+up*.95+np.array([1,0,0])*(fr*.42-bk*.30)[:,None]+np.concatenate([wv*.55+rs.randn(n,1)*.12,wv2*.6+rs.randn(n,1)*.13+(np.sign(c[:,0])*ed*.10)[:,None],rs.randn(n,1)*.08],1)
        L=(.028+.017*fr-.010*bk-.013*ed)*(1+rs.randn(n)*.20)*k;bend=np.stack([-.15-.45*fr+wv[:,0]*.8+rs.randn(n)*.3,wv2[:,0]*.9+rs.randn(n)*.35,-.25+rs.randn(n)*.12],1);return P_,N,D,np.clip(L,.010,.055),bend,rs,n
    P_,N,D,L,bend,rs,n=field(.0056,1,1.);cl=head.clumps(P_,D,L,.0041*(1+rs.randn(n)*.15),3,4,.55,bend=bend,up=np.cross(D,np.stack([rs.randn(n)*.6,np.ones(n),rs.randn(n)*.3],1)),seed=2,tipw=.10)
    P_,N,D,L,bend,rs,n=field(.0088,4,1.16);No=outward(P_,b)+np.array([0,0,.5]);No/=np.linalg.norm(No,axis=1,keepdims=True);ka=head.cards(P_,D,L,.0085*(1+rs.randn(n)*.15),No,3,bend,np.stack([rs.randn(n),rs.randn(n)*.8,rs.randn(n)*.1],1),taper=.8,seed=3)
    return cl,ka
def parts(b):
    S=wear.suit(b);pp=[];zn=b.J['neck'][2]
    q,hd=stdhead(b);pp+=q+stdhands(b)
    # Haare
    hc,ka=hair(b,hd);pp+=[hairsheet(),clumppart('hair',hc,(3800,1300,380)),cardpart('strands',ka,(1.,.35,0.))]
    # Jacke, Hose
    d=wear.load('dimitri_jacket');h,V=d['h'],d['V'];V=wear.decrumple(h,V);h.V=V;zn0=b.J0['neck'][2];sl=np.where((h.A['fb'][:,0]>0)&(np.abs(h.A['P0'][:,1])<.012)&(h.A['P0'][:,2]<zn0-.03)&(h.A['P0'][:,2]>zn0-.14),.05,1.);hh,V2,U=wear.hem(h,V,d['uv'],h.boundary(),.0032,.016,dk=sl);j=hh;pp.append(P('jacket',j,U,0,j.A['W'],(4600,1700,520),1.))
    d=wear.load('dimitri_pants');h,V=d['h'],d['V'];V=wear.decrumple(h,V);zj=np.percentile(j.V[j.V[:,2]<j.V[:,2].min()+.03][:,2],50);N=h.normals(V);V=V-N*(smoothstep(zj-.004,zj+.012,V[:,2])*.012)[:,None];h.V=V;L=wear.loops(h)[1:];h.A['z1']=V[:,2:3].copy();h.A['lp']=np.zeros((len(V),1));hh,V2,U=wear.hem(h,V,d['uv'],L,.0028,.010)
    keep=[i for i,f in enumerate(hh.F) if V2[f][:,2].min()<zj+.045];hh.F=[hh.F[i] for i in keep];U=[U[i] for i in keep];hh.compact();pp.append(P('pants',hh,U,0,hh.A['W'],(3400,1300,420),.9))
    # Schuhe
    sh=shoes(b,S);w=lambda m:m.A['W']
    for q,(m,so) in zip('FB',sh):
        W=np.zeros((len(so.V),rig.NB));tx=(so.V[:,0]-b.J['to'+q][0]);k=smoothstep(-.015,.02,tx);W[:,rig.FB['ft'+q]]=1-k;W[:,rig.FB['to'+q]]=k;so.A['W']=W
        lc,_=shoe.laces(m,q,.42,.72);lc=mt.join(lc);WL=np.zeros((len(lc.V),rig.NB));WL[:,rig.FB['ft'+q]]=1;lc.A['W']=WL
        if q=='F': uu=garm.unwrap(seam_shoe(m));us=soleuv(so);ul=boxuv(lc);keepu=(uu,us,ul)
        else: uu,us,ul=garm.unwrap(seam_shoe(m)),soleuv(so),boxuv(lc)
        pp+=[P('shoe'+q,m,uu,0,m.A['W'],(620,240,90),1.),P('sole'+q,so,us,0,so.A['W'],(300,120,50),.8),P('lace'+q,lc,ul,0,lc.A['W'],(420,60,4),.5)]
    # Kopfhörer, Brille, Zigarette
    for k,(n,m) in enumerate(phones(b,j)):
        n2=n if n not in[x.name for x in pp] else n+'2';pp.append(P(n2,m,head.fuv(m),{'hband':3,'hpad':3,'harm':4}.get(n,3),m.A['W'],{'hband':(260,90,30),'hpad':(120,40,0),'harm':(60,24,6)}.get(n,(420,120,36)),1.1,N=m.A['N'],stack={'cupB':'cupF','cpadB':'cpadF'}.get(n)))
    av=aviator(b);rm=head.jn(*[m for n,m in av if n=='rim']);ln=[m for n,m in av if n!='rim'];pp+=[P('lensF',ln[0],head.fuv(ln[0]),3,ln[0].A['W'],(150,50,14),1.6,N=ln[0].A['N']),P('lensB',ln[1],head.fuv(ln[1]),3,ln[1].A['W'],(150,50,14),1.6,N=ln[1].A['N'],stack='lensF'),P('rim',rm,head.fuv(rm),4,rm.A['W'],(700,160,30),.6,N=rm.A['N'])]
    c=cig(b);pp.append(P('cig',c,head.fuv(c),0,c.A['W'],(60,30,12),1.2,N=c.A['N']));return pp
def paintf(c,nm):
    stdpaint(c,nm,dict(base='#d9a585',red=.5,beard=.88,beardform='kinn',beardc='#5e4127',brow='#5f452b',browt=.056,browarc=.62,browk=.92,browy=-.02,lips='#b8766a',scalp=.80,scalpc='#6e5232',fade=1,age=.45),'#5f86a0',dict(base='#d6a184'))
    paint.hair(c,nm['_haar'],'#4a3520','#8d6d44','#d2b078')
    # ---- Jacke
    k=nm['jacket'];P0=lambda i:c.attr(k,'P0',i);i=paint.cloth(c,k,'#17171c',rough=.62,var=.10);p=P0(i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0]);lip=c.attr(k,'lip',i)[:,0];z=p[:,2];B=BODY;tor=(ta<.06);zs=B.J0['shF'][2];zn=B.J0['neck'][2];zh=B.J0['hip'][2]+.005
    # Brustband weiß/rot, über Rumpf und Oberarme
    zb=zs-.140;tb=tor|((np.abs(p[:,1])<np.abs(B.J0['shF'][1])*1.06)&(z<zs-.085)&(ta<.75));w1=ss(.0015,-.0015,np.abs(z-zb-.020)-.019);w2=ss(.0015,-.0015,np.abs(z-zb+.018)-.012);t=tb*1.;c.col[i]=mix(c.col[i],srgb('#e9e6df')*(1+(fbm(p,30,3,4)-.5)*.10)[:,None],w1*t);c.col[i]=mix(c.col[i],srgb('#c8202a')*(1+(fbm(p,30,3,5)-.5)*.14)[:,None],w2*t)
    for zz in(zb+.040,zb,zb-.031): paint.seamline(c,i[tb],(z-zz)[tb],.0006,.0009,.25)
    # Ärmelstreifen rot (außen, oben auf dem Arm)
    s=~tor;u=np.abs(((an-(-1.25)+np.pi)%(2*np.pi))-np.pi);rad=.052-.014*np.clip(ta,0,2)*.5
    for o,wd,cc in((0,.0105,'#c8202a'),):
        d=u*rad;k1=ss(wd+.0012,wd-.0006,d)*s*ss(1.80,1.78,ta);c.col[i]=mix(c.col[i],srgb(cc),k1);
        c.h[i]+=k1*.0005
    # Nähte: Seiten, Armloch, Raglan
    paint.seamline(c,i,np.where(tor,fb,9),.0008);paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0009);paint.stitch(c,i,np.where((ta>.0)&(ta<.4),(ta-.06)*.28,9),an*.055,off=.004,col='#3c3c46',k=.6)
    # Rippbündchen: Saum, Ärmel, Kragen
    hw=(z<zh+.052)&tor;cu=ta>1.77;ko=(z>zn+.004-.0*p[:,0])&tor&(np.abs(p[:,1])<.10);arc=np.arctan2(p[:,1],p[:,0]-B.J0['neck'][0]);rib=np.zeros(len(i));rib=np.where(hw,np.cos(p[:,1]/.0034*np.pi*np.where(np.abs(p[:,1])>.13,0,1)+p[:,0]/.0034*np.pi*np.where(np.abs(p[:,1])>.13,1,0)),rib);rib=np.where(cu,np.cos(an*.036/.0034*np.pi),rib);rib=np.where(ko,np.cos(arc*.062/.0034*np.pi),rib);m=(hw|cu|ko)*(lip<.5);c.h[i]+=rib*.0006*m;c.col[i]*=(1+rib*.16*m)[:,None];c.rough[i]=np.where(m,.92,c.rough[i])
    paint.seamline(c,i,np.where(tor,z-zh-.052,9),.0009);paint.seamline(c,i,np.where(s,(ta-1.77)*.25,9),.0009);st=(np.abs(z-(zh+.012))<.003)&hw;
    # Reißverschluss
    fr=(fb>0)&tor;y=p[:,1];d=np.abs(y);zp=fr*(z<zn-.094);tape=ss(.0085,.0075,d)*zp;c.col[i]=mix(c.col[i],srgb('#0c0c10'),tape);c.h[i]+=tape*.0008;tz=(z/.0032)%1;tt=((y>0)*(tz<.5)+(y<=0)*(tz>=.5));tk=ss(.0032,.0026,d)*zp;c.col[i]=mix(c.col[i],np.array([.72,.72,.76])*(.55+.6*tt)[:,None],tk);c.h[i]+=tk*tt*.0010;c.rough[i]=np.where(tk>.5,.28,c.rough[i]);paint.stitch(c,i,np.where(fr&(z<zn-.09),d-.0085,9),z,off=.003,col='#4a4a55',k=.7)
    # Taschen (Paspel schräg)
    for sg in(-1,1):
        a=np.array([sg*.075,zh+.075]);e=np.array([sg*.108,zh+.185]);v=e-a;L=np.linalg.norm(v);v/=L;r=np.stack([y,z],1)-a;tq=r@v;dq=r@np.array([v[1],-v[0]]);on=fr*ss(-.002,.001,tq)*ss(L+.002,L-.001,tq);g=ss(.0055,.0045,np.abs(dq))*on;c.h[i]+=g*.0010-ss(.0012,.0004,np.abs(dq))*on*.0016;c.col[i]=mix(c.col[i],srgb('#c8202a'),ss(.0016,.0008,np.abs(dq-.0036))*on*.9);c.col[i]*=(1-ss(.0012,.0004,np.abs(dq))*on*.7)[:,None]
    paint.decal(c,'seal',k,lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(c.attr(k,'fb',i)[:,0]>0)&(c.attr(k,'ta',i)[:,0]<.06),-.072,B.J['shF'][2]-.075,.078,.092)
    paint.decal(c,'tttP',k,lambda i:((lambda q:(np.arctan2(q[:,1],q[:,0])+1.25+np.pi)%(2*np.pi)-np.pi)(c.attr(k,'cs',i)))*.052,lambda i:-c.attr(k,'ta',i)[:,0]*.28,lambda i:(c.attr(k,'P0',i)[:,1]<0)&(c.attr(k,'ta',i)[:,0]>.1),0.,-.36*.28,.062,.062)
    # Gewebe: feine Trikot-Rippen
    pp_=c.P[i];c.h[i]+=(np.sin(pp_[:,1]*4200+pp_[:,0]*4200)*.5)*.00003;c.col[i]=mix(c.col[i],srgb('#22222a'),lip*.7);c.aox[i]*=1-lip*.35
    # ---- Hose
    k=nm['pants'];i=paint.cloth(c,k,'#e2670f',rough=.60,var=.10,seed=5,dirt=.18);p=c.attr(k,'P0',i);tl=c.attr(k,'tl',i)[:,0];cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0]);fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];rad=.085-.03*np.clip(tl,0,2)*.55;u=np.abs(((an-np.pi/2+np.pi)%(2*np.pi))-np.pi)*rad;on=(tl>-.3)*(lip<.5)
    for o in(-.0165,0,.0165):
        d=np.abs((((an-np.pi/2+np.pi)%(2*np.pi))-np.pi)*rad-o);k1=ss(.0056,.0046,d)*on;c.col[i]=mix(c.col[i],srgb('#f2efe8')*(1+(fbm(p,40,3,8)-.5)*.14)[:,None],k1);c.h[i]+=k1*.00035
    paint.seamline(c,i,np.where((fb!=0)&(np.abs(((an+np.pi/2+np.pi)%(2*np.pi))-np.pi)<.6),fb,9),.0008);paint.seamline(c,i,np.where(tl<.25,p[:,1],9),.0008,dark=.45);paint.stitch(c,i,np.where(tl<.25,np.abs(p[:,1]),9),p[:,2],off=.0035,col='#ffb070',k=.6)
    zc=B.J0['hip'][2];
    for sg in(-1,1):   # Seitentasche + Reißverschluss am Knöchel
        a=np.array([.055,zc+.055]);e=np.array([.0,zc-.08]);v=e-a;L=np.linalg.norm(v);v/=L;r=np.stack([fb,p[:,2]],1)-a;tq=r@v;dq=r@np.array([v[1],-v[0]]);o=(p[:,1]*sg>.05)*ss(-.002,.001,tq)*ss(L,L-.002,tq);g=ss(.0014,.0005,np.abs(dq))*o;c.h[i]-=g*.0015;c.col[i]*=(1-g*.6)[:,None];paint.stitch(c,i,np.where(o>.5,np.abs(dq),9),tq,off=.005,col='#ffb070',k=.7)
    paint.stitch(c,i,np.where((tl>1.8)&(lip<.5),(1.985-tl)*.40,9),an*.06,off=.012,col='#ffb070',k=.7);c.col[i]=mix(c.col[i],srgb('#a8480a'),lip*.6);c.aox[i]*=1-lip*.4
    # ---- Schuhe
    for q in'FB':
        k=nm['shoe'+q];i=paint.cloth(c,k,'#23242b',rough=.7,var=.16,dirt=.25,seed=9);p=c.P[i];x0,x1=p[:,0].min(),p[:,0].max();t=(p[:,0]-x0)/(x1-x0);yc=c.d['V'][c.d['part']==k][:,1].mean();dy=(p[:,1]-yc)
        # Zehenkappe, Fersenkappe, Seitenstreifen, Zunge
        cap=ss(.735,.745,t+dy*dy*18);hl=ss(.26,.25,t+(p[:,2]-.05)*.9);c.col[i]=mix(c.col[i],srgb('#15161b'),cap*.8);c.col[i]=mix(c.col[i],srgb('#15161b'),hl*.8);c.rough[i]=np.where((cap>.5)|(hl>.5),.42,c.rough[i])
        paint.seamline(c,i,(t+dy*dy*18-.74)*.28,.0011);paint.seamline(c,i,(t+(p[:,2]-.05)*.9-.255)*.28,.0011);paint.stitch(c,i,np.abs(t+dy*dy*18-.74)*.28,p[:,1],off=.003,col='#8a8a95',k=.8);tn=(np.abs(dy)<.021+.012*(1-t))*(t>.40)*(t<.735);c.col[i]=mix(c.col[i],srgb('#2f3038'),tn*.9);edge=np.abs(np.abs(dy)-(.021+.012*(1-t)));paint.seamline(c,i,np.where((t>.40)&(t<.735),edge,9),.0014);mesh_=np.cos(p[:,0]*2600)*np.cos(p[:,1]*2600);c.h[i]+=mesh_*.00016*(1-np.clip(cap+hl,0,1))
        for s2 in(-.05,0,.05): sx=(t-.44-s2+(p[:,2]-.05)*1.3)*.28;st=ss(.0050,.0042,np.abs(sx))*(np.abs(dy)>.026)*(p[:,2]>.032)*(1-cap)*(1-hl);c.col[i]=mix(c.col[i],srgb('#d9d6cf'),st*.95);c.h[i]+=st*.0006
        k=nm['sole'+q];i=paint.cloth(c,k,'#dcd8cf',rough=.55,var=.08,dirt=.55,seed=12);p=c.P[i];c.h[i]-=ss(.0011,.0004,np.abs(p[:,2]-.0185))*.0012;c.h[i]+=(np.cos(p[:,0]*1500)*np.cos(p[:,1]*1500)>.2)*.0009*(p[:,2]<.009);c.col[i]=mix(c.col[i],srgb('#3a3a40'),ss(.0095,.0075,p[:,2])*.85);c.col[i]=mix(c.col[i],srgb('#c8202a'),ss(.0016,.0008,np.abs(p[:,2]-.0225))*.8)
        k=nm['lace'+q];i=paint.cloth(c,k,'#e8e5de',rough=.8,var=.1);p=c.P[i];c.h[i]+=np.cos((p[:,0]+p[:,1])*5200)*.0002
    # ---- Kopfhörer
    i=paint.cloth(c,nm['hband'],'#101116',rough=.35,var=.05);i=paint.cloth(c,nm['hpad'],'#1c1c22',rough=.6,var=.1);p=c.P[i];c.h[i]+=np.abs(np.sin(p[:,1]*150))*.0012
    for n in('cupF',):
        k=nm[n];i=paint.cloth(c,k,'#121318',rough=.3,var=.04);s=c.attr(k,'s',i)[:,0];c.col[i]=mix(c.col[i],np.array([.78,.79,.83]),ss(.0012,.0004,np.abs(s-.0275)));c.rough[i]=np.where(np.abs(s-.0275)<.001,.2,c.rough[i]);an=c.attr(k,'an',i)[:,0]*2*np.pi;q=ss(.0195,.0185,s);c.col[i]=mix(c.col[i],srgb('#1d1f28'),q);lg=ss(.0012,.0004,np.abs(s-.0135))+ss(.0009,.0003,np.abs(np.sin(an)*s))*(s<.0125)*ss(.002,.004,s);c.col[i]=mix(c.col[i],srgb('#d11f2b'),np.clip(lg,0,1)*q);
    i=paint.cloth(c,nm['cpadF'],'#1a1a1f',rough=.55,var=.12);c.h[i]+=(fbm(c.P[i],220,2,4)-.5)*.0006
    for n in nm:
        if n.startswith('harm'): i=c.sel(nm[n]);c.col[i]=[.66,.67,.70];c.rough[i]=.25
    # ---- Brille
    k=nm['lensF'];i=c.sel(k);U=c.uv0(k,i);u,v=U[:,0]/.03,U[:,1]/.026;g=np.clip(v*.5+.5,0,1);col=mix(np.tile(srgb('#0b2a8c'),(len(i),1)),np.tile(srgb('#2f8bff'),(len(i),1)),g);col=mix(col,srgb('#8fe0ff')*np.ones((len(i),1)),np.exp(-((v-.62+u*.25)/.20)**2)*.65);col=mix(col,srgb('#07123f')*np.ones((len(i),1)),ss(-.05,-.35,v+.12*np.sin(u*5))*.55);col=mix(col,np.ones((len(i),3)),(np.exp(-(((u-v*.55+.42)/.10)**2))+.6*np.exp(-(((u-v*.55+.18)/.045)**2)))*.55*ss(-.8,.2,v));col=mix(col,srgb('#6a3cff')*np.ones((len(i),1)),np.exp(-((v+.75)/.25)**2)*.35);bk=U[:,0]>.05;col[bk]=[.03,.03,.05];c.col[i]=col;c.rough[i]=.06
    i=c.sel(nm['rim']);c.col[i]=[.80,.81,.84];c.rough[i]=.18
    k=nm['cig'];i=c.sel(k);s=c.attr(k,'s',i)[:,0]*1.;ln=.062;p=c.P[i];c.col[i]=mix(np.tile(srgb('#f1eee6'),(len(i),1)),np.tile(srgb('#d18a3c'),(len(i),1)),ss(.0215,.0205,s)*(.85+.3*noise(p,900,3)));tip=ss(.0595,.0605,s);c.col[i]=mix(c.col[i],srgb('#5a5450')*np.ones((len(i),1)),ss(.0555,.0575,s)*.9);c.col[i]=mix(c.col[i],np.array([1.,.42,.08])*np.ones((len(i),1)),tip*(.5+.7*noise(p,700,8)));c.rough[i]=.9
BODY=None
def make(S='1536'):
    global BODY
    import time;t=time.time();blu.reset();b=BODY=body();pp=zones(parts(b),dict(jacket=1,pants=2,shoeF=3,shoeB=3,cupF=5,cupB=5,hband=5));print('Teile',round(time.time()-t,1));fig.make('dimitri',pp,paintf,b,int(S))
def view(): fig.preview('dimitri',[(0,(0,0,.92),6,19),(-55,(0,0,.92),6,19),(-90,(0,0,.92),6,19),(180,(0,0,.92),6,19)],500,860,14)
def close(): fig.preview('dimitri',[(-10,(.02,0,1.62),2,16),(-60,(.02,0,1.62),2,16),(-35,(0,0,1.25),2.6,17),(-50,(.05,0,.12),2,16)],560,640,18,out=OUT+'dimitri_cl.png')
