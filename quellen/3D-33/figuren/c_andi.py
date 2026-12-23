# ANDI: kurz geschorenes dunkles Haar, Stoppeln, Kippe, offener schwarzer Blazer, dunkelgraues V-Shirt, Jeans-Shorts, graue Socken, schwarze Chucks; stämmig mit Bauch
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
N_='andi';OUT=wear.OUT
def body(): return rig.Body(dict(gender=1.,age=.62,muscle=.50,weight=.93,height=.42,proportions=.45),{'stomach/stomach-pregnant':.78,'head/head-round':.35,'head/head-fat':.30,'neck/neck-double':.35,'nose/nose-scale-horiz':.25,'nose/nose-volume':.25,'chin/chin-width':.30,'mouth/mouth-scale-horiz':.15,'eyes/*-eye-bag':.2,'head/head-angle':0},1.68,77.5,face=__import__('gesicht').form('andi'),post=lambda v:grow(v,1.10,1.10,1.0))
def neckV(b): 
    zn=b.J0['neck'][2];return lambda m,J:np.minimum((zn+.035-.16*(m.V[:,0]-J['neck'][0]))-m.V[:,2],np.where(fld(m,'fb')>0,(zn-.115+np.abs(m.V[:,1])*1.75)-m.V[:,2],1.))
def shirt():
    blu.reset();b=body();S=wear.suit(b);g_top('andi_shirt',b,S,b.J0['hip'][2]-.015,.34,[(0,.016),(.25,.014),(.6,.010),(1,.007),(1.3,.004)],[(-.2,.008),(.34,.016)],'jersey',neckf=neckV(b),pins=('neck',),pinw=dict(neck=.03),frames=36,move=16,shrink=-.02)
def shorts():
    blu.reset();b=body();S=wear.suit(b);g_pants('andi_shorts',b,S,(.005,.010,.020,.034,.040,.04,.04),1.07,.075,'denim',ln=1.0,frames=36,move=16,shrink=-.02,cutf=lambda m:np.where(fld(m,'tl')>.5,1.05-fld(m,'tl')+(noise(m.V,60,3)-.5)*.05,1.))
def ow(t): return np.interp(t,[0,.35,.75,1.,1.15],[.085,.060,.062,.070,.070])
def blazer():
    blu.reset();b=body();S=wear.suit(b);zn=b.J0['neck'][2]
    def v1f(h,V0,V1): k=(h.A['fb'][:,0]>0)*np.exp(-(np.maximum(np.abs(h.V[:,1])-.05,0)/.06)**2)*smoothstep(zn+.02,zn-.12,h.V[:,2]);d=np.stack([k*.012,np.sign(h.V[:,1])*k*.018,0*k],1);return V0+d,V1+d
    g_top('andi_blazer',b,S,b.J0['hip'][2]-.045,1.90,[(0,.034),(.2,.030),(.45,.024),(.8,.020),(1,.016),(1.3,.012)],[(-.2,.018),(.2,.020),(1.,.020),(1.9,.017)],'wool',coll(b,'andi_shirt','andi_shorts'),ext=.055,flare=.008,neck=(.035,.16),openw=ow,v1f=v1f,pins=('neck','cuff'),pinw=dict(neck=.045,cuff=.03),frames=46,move=20,shrink=-.02)
def shoes(b,S):
    r=[]
    for q in'FB': m=shoe.upper(S,q,1.93,off=.0055,toe=.003,collar=.004,toebox=.004);so,_=shoe.sole(m,h=.027,flare=.0035);r.append((m,so))
    return r
def parts(b):
    S=wear.suit(b);J=b.J0;zn=J['neck'][2];zs=J['shF'][2];pp,hd=stdhead(b,vneck=.15);pp+=stdhands(b)
    # Haar: Schale + feine Randkarten
    fC=lambda C:(lambda x,y,z:np.minimum(np.minimum((y-(7.93-.10*ss(.25,.5,np.abs(x))*1.4-1.0*ss(.95,.62,z+.28*(7.7-y))))*1.,(y-(6.35+ .85*ss(.05,.6,z)))),np.where((np.abs(x)>.70)&(z>.2)&(z<.95),(y-7.62-.25*ss(.75,.95,z)),1.)))(C[:,0],C[:,1],C[:,2])
    pp+=buzz(b,hd,fC,.0058)
    # Shirt
    hh,U,h,V=finish('andi_shirt',.0022,.010);pp.append(P('shirt',hh,U,0,hh.A['W'],(1900,640,190),.95))
    # Blazer mit Revers/Kragen und Taschenklappen
    hh,U,h,V=finish('andi_blazer',.0040,.022);pp.append(P('blazer',hh,U,0,hh.A['W'],(4600,1600,480),1.))
    P0=h.A['P0'];zh=J['hip'][2]-.045;t=(P0[:,2]-zh)/(zs-zh);fb=h.A['fb'][:,0];de=np.abs(h.A['mx'][:,0])*.1*b.k-ow(t);wl=np.interp(t,[.36,.44,.62,.84,.90,1.0,1.1],[-.004,.010,.040,.066,.050,.050,.050]);dn=(zn+.035-.16*(P0[:,0]-J['neck'][0]))-P0[:,2]
    f=np.where(fb>0,np.maximum(wl-de,.046-dn),.046-dn);f=np.where(fld(h,'ta')>.0,-.02,f);lp,Ul=layer(h,V,f,.0042,sm=1);pp.append(P('lapel',lp,Ul,0,lp.A['W'],(900,320,100),1.))
    y=np.abs(P0[:,1]);fl=np.minimum(np.minimum(y-.085,.195-y),np.minimum(P0[:,2]-(zh+.055),(zh+.105)-P0[:,2]))*np.where(fb>-.02,1,-1);fl=np.where(fb>-.02,fl,-.01);pk,Up=layer(h,V,fl,.0032);pp.append(P('flap',pk,Up,0,pk.A['W'],(260,90,30),.9))
    # Shorts, Beine, Socken, Schuhe
    hh,U,h,V=finish('andi_shorts',.0032,.012,loops=lambda h:wear.loops(h)[1:]);keep=[i for i,f_ in enumerate(hh.F) if hh.V[f_][:,2].min()<J['hip'][2]+.05];hh.F=[hh.F[i] for i in keep];U=[U[i] for i in keep];hh.compact();pp.append(P('shorts',hh,U,0,hh.A['W'],(2400,860,260),.95))
    zk=b.J['knF'][2];za=b.J['anF'][2];pp+=legskin(b,za+.10,zk+.12,tri=(760,280,90))
    for q in'FB': s=-1 if q=='F' else 1;m,V1,u=suitpart(b,S,np.where(fld(S,'sd')*s>0,fld(S,'tl'),-1)-1.60,lambda h:.0030+.0010*smoothstep(1.66,1.61,fld(h,'tl')),1);m.V=V1;hm,V2,u2=wear.hem(m,V1,u,[l for l in m.boundary()],.0018,.008);tl_=hm.A['tl'][:,0];kp=[i for i,f_ in enumerate(hm.F) if tl_[f_].min()<1.955];hm.F=[hm.F[i] for i in kp];u2=[u2[i] for i in kp];hm.compact();pp.append(P('sock'+q,hm,u2,0,hm.A['W'],(420,150,50),.8,stack=None))
    for q,(m,so) in zip('FB',shoes(b,S)): pp+=shoeparts(b,S,q,m,so,(.40,.70))
    c=cig(b);pp.append(P('cig',c,head.fuv(c),0,c.A['W'],(60,30,12),1.2,N=c.A['N']));return pp
def cigpaint(c,k):
    i=c.sel(k);s=c.attr(k,'s',i)[:,0];p=c.P[i];o=np.ones((len(i),1));c.col[i]=mix(srgb('#f1eee6')*o,srgb('#d18a3c')*o,ss(.0215,.0205,s)*(.85+.3*noise(p,900,3)));tip=ss(.0595,.0605,s);c.col[i]=mix(c.col[i],srgb('#5a5450')*o,ss(.0555,.0575,s)*.9);c.col[i]=mix(c.col[i],np.array([1.,.42,.08])*o,tip*(.5+.7*noise(p,700,8)));c.rough[i]=.9
def paintf(c,nm):
    b=BODY;J=b.J0;import gesicht as gs;stdpaint(c,nm,gs.HAUT['andi'],gs.AUGE['andi'],dict(base='#c8957a'))
    paintbuzz(c,nm['buzz'],'#3f342c',None);i=c.sel(nm['buzz']);C=c.attr(nm['buzz'],'C',i);gr=ss(.52,.72,np.abs(C[:,0]))*ss(7.95,7.70,C[:,1]);gr=gr*(.45+.55*noise(C,70,9));c.col[i]=mix(c.col[i],srgb('#97918a')*(.55+.75*noise(C,46,31))[:,None],gr*.62)
    i=tee(c,nm['shirt'],'#3c3e45',var=.10);p=c.attr(nm['shirt'],'P0',i);lip=c.attr(nm['shirt'],'lip',i)[:,0];dn=np.minimum((J['neck'][2]+.035-.16*(p[:,0]-J['neck'][0]))-p[:,2],np.where(c.attr(nm['shirt'],'fb',i)[:,0]>0,((J['neck'][2]-.115+np.abs(p[:,1])*1.75)-p[:,2])*.5,9));paint.seamline(c,i,dn-.018,.0008);paint.stitch(c,i,dn-.018,p[:,1]+p[:,2],off=.004,col='#2a2c32',k=.8);c.aox[i]*=1-lip*.4
    paint.decal(c,'mask',nm['shirt'],lambda i:c.P[i][:,1],lambda i:c.P[i][:,2],lambda i:(c.attr(nm['shirt'],'fb',i)[:,0]>0)&(c.attr(nm['shirt'],'ta',i)[:,0]<.05),0.,b.J['shF'][2]-.215,.112,.118)
    for n in('blazer','lapel','flap'):
        k=nm[n];i=paint.cloth(c,k,'#16161b' if n!='lapel' else '#1b1b21',rough=.72 if n!='lapel' else .55,var=.10,seed=3);p=c.P[i];tw=np.sin((p[:,2]+p[:,1]*.8+p[:,0]*.8)*3600);c.h[i]+=tw*.00004;c.col[i]*=(1+tw*.05)[:,None]
        if n!='blazer': e=c.attr(k,'edge',i)[:,0];c.aox[i]*=1-e*.5
    k=nm['blazer'];i=c.sel(k);p=c.attr(k,'P0',i);ta=c.attr(k,'ta',i)[:,0];fb=c.attr(k,'fb',i)[:,0];lip=c.attr(k,'lip',i)[:,0];paint.seamline(c,i,np.where(np.abs(ta-.06)<.4,(ta-.06)*.28,9),.0012);paint.seamline(c,i,np.where((ta<.05)&(np.abs(fb)<.03),fb,9),.0010);paint.seamline(c,i,np.where((ta<.05)&(fb<0),p[:,1],9),.0010);c.col[i]=mix(c.col[i],srgb('#2a2430'),lip*.8);cs_=c.attr(k,'cs',i);an=np.arctan2(cs_[:,1],cs_[:,0])
    for zz in(1.80,1.835,1.87): d=np.hypot((ta-zz)*.25,((an+2.2+np.pi)%(2*np.pi)-np.pi)*.035);c.col[i]=mix(c.col[i],srgb('#4a4650'),ss(.0062,.0054,d));c.h[i]+=ss(.0065,.005,d)*.0016;c.rough[i]=np.where(d<.006,.3,c.rough[i])
    k=nm['lapel'];i=c.sel(k);p=c.attr(k,'P0',i);zs=J['shF'][2];nt=(p[:,2]-(zs+.022-np.abs(p[:,1])*.10));paint.seamline(c,i,np.where(c.attr(k,'fb',i)[:,0]>-.01,nt,9),.0022,.0016,.75)
    i,p,tl,fb=denim(c,nm['shorts'],'#3f5f92','#a8bdd6',dirt=.12,worn=.85);lip=c.attr(nm['shorts'],'lip',i)[:,0];paint.seamline(c,i,np.where(tl>-.8,fb,9),.0012);paint.stitch(c,i,np.where(tl>-.8,np.abs(fb),9),p[:,2],off=.004,col='#d29a4e');fr=ss(1.00,1.05,tl+(noise(p,300,5)-.5)*.05);c.col[i]=mix(c.col[i],srgb('#dfe6ec')*(.8+.3*noise(p,900,7))[:,None],np.clip(fr+lip*.8,0,1)*.85);c.h[i]+=fr*(noise(p*[1,1,.15],1500,9)-.5)*.0009
    for sg in(-1,1): d=np.hypot(fb-.075,(tl-.42-sg*.02)*.42);h=ss(.024,.016,d+(noise(p,120,sg+4)-.5)*.02)*(p[:,1]*sg>0);c.col[i]=mix(c.col[i],srgb('#cfdae6')*(.75+.4*np.abs(np.sin(p[:,2]*1400)))[:,None],h*.8)
    paint.skin(c,nm['legF'],dict(base='#cf9b7c',head=False,red=.3,vein=1.2));i=c.sel(nm['legF']);p=c.P[i];hr=ss(.60,.80,noise(p*[1,1,.22],620,4))*ss(.45,.6,fbm(p,16,2,3));c.col[i]=mix(c.col[i],srgb('#3c2a20'),hr*.45)
    for q in'FB': i=paint.cloth(c,nm['sock'+q],'#8e9197',rough=.92,var=.10,dirt=.1);p=c.P[i];cs_=c.attr(nm['sock'+q],'cs',i);rb=np.cos(np.arctan2(cs_[:,1],cs_[:,0])*34);c.h[i]+=rb*.0004;c.col[i]*=(1+rb*.08)[:,None]
    for q in'FB':
        k=nm['shoe'+q];i=paint.cloth(c,k,'#1b1b1f',rough=.85,var=.14,dirt=.2,seed=9);p,t,dy=shoecoord(c,k,i);cap=ss(.80,.805,t+dy*dy*16);wv=np.sin(p[:,0]*3400)*np.sin(p[:,2]*3400+p[:,1]*3400);c.h[i]+=wv*.00010*(1-cap);c.col[i]=mix(c.col[i],srgb('#e4e0d6')*(1-.25*ss(.4,.7,fbm(p,30,3,2)))[:,None],cap);c.rough[i]=np.where(cap>.5,.45,c.rough[i]);paint.seamline(c,i,(t+dy*dy*16-.803)*.28,.0012)
        tn=np.abs(np.abs(dy)-(.020+.010*(1-t)));paint.seamline(c,i,np.where((t>.38)&(t<.79),tn,9),.0012);paint.stitch(c,i,np.where((t>.38)&(t<.79),np.abs(dy)-(.020+.010*(1-t)),9),p[:,0],off=.004,col='#d8d4ca',k=.85);paint.stitch(c,i,np.where(p[:,2]>.05,np.abs(p[:,2]-.078),9),p[:,0],off=.002,col='#d8d4ca',k=.8)
        rubbersole(c,nm['sole'+q],'#e6e2d8',line_='#1a1a1e',dirt=.45);k=nm['lace'+q];i=paint.cloth(c,k,'#e8e5de',rough=.8,var=.1)
    cigpaint(c,nm['cig'])
BODY=None
def make(S='1536'):
    global BODY
    blu.reset();b=BODY=body();fig.make(N_,zones(parts(b),dict(blazer=1,lapel=1,flap=1,shorts=2,shoeF=3,shoeB=3,shirt=6)),paintf,b,int(S))
