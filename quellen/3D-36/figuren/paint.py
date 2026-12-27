# Bemalung im Atlas: Texel-Kontext, Rauschen, Haut (kanonische MH-Koordinaten), Stoffe
import numpy as np, mh, os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates
import build
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def bump1(x,c,w): return np.exp(-((x-c)/w)**2)
def srgb(h): h=h.lstrip('#');return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
def mix(a,b,t): t=np.asarray(t);return a*(1-t[...,None])+b*t[...,None] if np.ndim(t) else a*(1-t)+b*t
from nz import noise,fbm,cells
_mk={}
def mask(name,uv):
    """Masken-Textur im MH-UV-Raum (CC0) abtasten"""
    if name not in _mk: _mk[name]=np.asarray(Image.open(mh.D+'textures/mpfb_%s.jpg'%name).convert('L'),np.float32)/255
    a=_mk[name];return map_coordinates(a,[(1-uv[:,1])*a.shape[0]-.5,uv[:,0]*a.shape[1]-.5],order=1,mode='nearest')
class Ctx:
    """Alle belegten Texel als flache Felder; ss = Überabtastung"""
    def __init__(s,parts,d,N,hit,AO,S=1024,sup=2):
        s.parts,s.d,s.S,s.sup=parts,d,S,sup;R=S*sup;s.R=R;T=d['L'][0];tp=d['tp'][0];st=[k for k,p in enumerate(parts) if p.stack];keep=np.nonzero(~np.isin(tp,st))[0]
        I,B=build.raster(d['uv'],T[keep],R);s.I=I;m=I>=0;s.m=m;s.flat=np.nonzero(m.ravel())[0];t=keep[I[m]];b=B[m];s.t=t;s.b=b;s.part=tp[t];s.n=len(t)
        q=T[t];s.q=q;ip=lambda A:(A[q[:,0]]*b[:,:1]+A[q[:,1]]*b[:,1:2]+A[q[:,2]]*b[:,2:3]);s.ip=ip
        s.P=ip(d['V']).astype(np.float32);n=ip(d['N']);s.Nl=n/np.linalg.norm(n,axis=1,keepdims=True)
        # gebackene Normalen/AO auf die feinen Texel holen
        d_,yy,xx=build.fill(np.where(hit,0,-1));Nf=N[yy,xx];ys,xs=np.nonzero(m);cy=(ys+.5)/sup-.5;cx=(xs+.5)/sup-.5
        s.Nh=np.stack([map_coordinates(Nf[...,i],[cy,cx],order=1,mode='nearest') for i in range(3)],1);l=np.linalg.norm(s.Nh,axis=1,keepdims=True);s.Nh/=np.maximum(l,1e-6)
        nb=np.array([p.nobake for p in parts])[s.part];s.Nh[nb]=s.Nl[nb]
        cov=np.zeros((S,S),bool);cov[(ys//sup),(xs//sup)]=True;_,y2,x2=build.fill(np.where(cov,0,-1));Af=AO[y2,x2];s.ao=map_coordinates(gf(Af,.6),[cy,cx],order=1,mode='nearest').astype(np.float32)
        s.col=np.full((s.n,3),.5,np.float32);s.rough=np.full(s.n,.8,np.float32);s.h=np.zeros(s.n,np.float32);s.alpha=np.ones(s.n,np.float32);s.aox=np.ones(s.n,np.float32)
        # Tangenten wie im Shader (aus UV-Ableitungen je Dreieck)
        V=d['V'][q];U=d['uv'][q];e1=V[:,1]-V[:,0];e2=V[:,2]-V[:,0];u1=U[:,1]-U[:,0];u2=U[:,2]-U[:,0];det=u1[:,0]*u2[:,1]-u1[:,1]*u2[:,0];det=np.where(np.abs(det)<1e-14,1e-14,det)[:,None]
        Tn=(e1*u2[:,1:2]-e2*u1[:,1:2])/det;Bn=(e2*u1[:,:1]-e1*u2[:,:1])/det;s.mpu=(np.linalg.norm(Tn,axis=1)+np.linalg.norm(Bn,axis=1))*.5
        Tn-=s.Nl*(Tn*s.Nl).sum(1,keepdims=True);Bn-=s.Nl*(Bn*s.Nl).sum(1,keepdims=True);s.T=Tn/np.maximum(np.linalg.norm(Tn,axis=1,keepdims=True),1e-12);s.B=Bn/np.maximum(np.linalg.norm(Bn,axis=1,keepdims=True),1e-12)
    def sel(s,k): return np.nonzero(s.part==k)[0]
    def attr(s,k,name,i):
        """Attribut eines Teils an Texeln i"""
        p=s.parts[k];A=p.m.A[name];base=np.nonzero(s.d['part']==k)[0][0];pi=s.d['pi'][k];q=s.q[i]-base;b=s.b[i];return A[pi[q[:,0]]]*b[:,:1]+A[pi[q[:,1]]]*b[:,1:2]+A[pi[q[:,2]]]*b[:,2:3]
    def uv0(s,k,i):
        q=s.q[i];b=s.b[i];U=s.d['uv0'];return U[q[:,0]]*b[:,:1]+U[q[:,1]]*b[:,1:2]+U[q[:,2]]*b[:,2:3]
    def finish(s,bump=1.):
        """Höhen → Normalen, alles in Tangentenraum, auf Zielgröße mitteln, Ränder füllen → (albedo S,S,3), (nx,ny,ao,rough) 0..1"""
        R,S,sup=s.R,s.S,s.sup;H=np.zeros((R,R),np.float32);H.ravel()[s.flat]=s.h;pid=np.full((R,R),-1,np.int32);pid.ravel()[s.flat]=s.part
        def dd(ax):
            a=np.roll(H,-1,ax);b=np.roll(H,1,ax);pa=np.roll(pid,-1,ax)==pid;pb=np.roll(pid,1,ax)==pid;return np.where(pa,a,H)-np.where(pb,b,H)
        gx=dd(1).ravel()[s.flat];gy=-dd(0).ravel()[s.flat];k=R/(2*np.maximum(s.mpu,1e-6))*bump
        nt=np.stack([(s.Nh*s.T).sum(1),(s.Nh*s.B).sum(1),(s.Nh*s.Nl).sum(1)],1);z=np.maximum(nt[:,2],.12);nx=nt[:,0]/z-gx*k;ny=nt[:,1]/z-gy*k;l=np.sqrt(nx*nx+ny*ny+1);nx/=l;ny/=l
        hr=np.array([p.cls==2 for p in s.parts])[s.part];s.rough=np.where(hr,s.alpha,s.rough);out=np.stack([s.col[:,0],s.col[:,1],s.col[:,2],nx*.5+.5,ny*.5+.5,np.clip(s.ao*s.aox,0,1),s.rough,s.alpha],1)
        A=np.zeros((R*R,8),np.float32);w=np.zeros(R*R,np.float32);A[s.flat]=out;w[s.flat]=1;A=A.reshape(S,sup,S,sup,8).sum((1,3));w=w.reshape(S,sup,S,sup).sum((1,3));A/=np.maximum(w,1)[...,None]
        _,yy,xx=build.fill(np.where(w>0,0,-1));A=A[yy,xx];return A
# ---------- Haut ----------
def eye_c(q): return None
def skin(c,k,o):
    """o: base (sRGB Hex), red, beard (Dichte 0..1), beardc, brow (Farbe), browt, lips (Farbe, Stärke), age, freck, make (Lidschatten), scalp (Haarschatten 0..1), scalpc, dirt"""
    i=c.sel(k);C=c.attr(k,'C',i);U=c.attr(k,'u0',i) if 'u0' in c.parts[k].m.A else c.uv0(k,i)/c.parts[k].uvk;x,y,z=C[:,0],C[:,1],C[:,2];ax=np.abs(x);b=srgb(o.get('base','#d9a384'))
    P=C*1.;col=np.tile(b,(len(i),1)).astype(np.float32);n1=fbm(P,2.2,4,3);n2=fbm(P,9,3,11);n3=fbm(P,34,2,23)
    # große Farbzonen: Durchblutung (rot), Fett (gelb), Venen (blau)
    red=o.get('red',.5);col*= (1+(n1-.5)*.16+(n2-.5)*.10+(n3-.5)*.07)[:,None]
    f=mask('face',U) if o.get('head',True) else np.zeros(len(i));lip=mask('lips',U);lid=mask('eyelids',U);ear=mask('ears',U);nail=mask('fingernails',U);inm=mask('inside-mouth',U)
    head=o.get('head',True);R=np.zeros(len(i))
    if head:
        nose=bump1(x,0,.17)*bump1(y,6.93,.2)*ss(1.45,1.68,z);cheek=bump1(ax,.52,.22)*bump1(y,6.85,.26)*ss(.9,1.25,z);R=nose*.8+cheek*.75+ear*.9+bump1(ax,.3,.3)*bump1(y,7.15,.1)*.35*ss(1.1,1.3,z)
        fore=ss(7.5,7.75,y)*ss(.8,1.2,z);col=mix(col,col*[1.02,1.0,.88],fore*.5)
        neck=ss(6.35,6.0,y) if not o.get('body') else ss(6.35,6.0,y)*o['body'];col=mix(col,col*[.97,.9,.86],neck*.55)
    else:
        kn=o.get('kn');R=nail*.0
        if o.get('body'): col=mix(col,col*[.97,.9,.86],.55*o['body']*np.ones(len(i)))
        if 'kd' in c.parts[k].m.A: R=R+c.attr(k,'kd',i)[:,0]*.7
    col=mix(col,col*[1.0,.74,.70],np.clip(R*red*1.15*(.7+.6*n2),0,1))
    v=ss(.52,.60,fbm(P,3.1,3,41))*ss(.0,.3,1-np.abs(fbm(P,3.1,3,41)-.56)*9);col=mix(col,col*[.86,.95,1.0],v*.18*o.get('vein',1.))
    if o.get('freck'): fr=ss(.30,.18,cells(P,16,5))*ss(.45,.7,noise(P,6,77));fr=fr*(bump1(y,7.0,.35)*ss(1.,1.3,z) if head else .5);col=mix(col,col*[.72,.55,.45],np.clip(fr*o['freck'],0,1))
    mole=ss(.055,.035,cells(P,1.7,9))*ss(.55,.62,noise(P,1.7,5));col=mix(col,col*[.55,.42,.36],mole*o.get('mole',.6))
    ro=np.full(len(i),.52,np.float32)+(n2-.5)*.12;hh=(cells(P,58,3)-.5)*.00010+(n3-.5)*.00006
    if head:
        # T-Zone glänzt
        ro-=.13*np.clip(bump1(ax,0,.3)*ss(7.45,7.7,y)*ss(1.,1.3,z)+nose*1.2+bump1(ax,.5,.2)*bump1(y,7.02,.12),0,1)
        # Falten: Stirn, Krähenfüße, Nasolabial, Mund
        ag=o.get('age',.4);w=0
        for yy,a in((7.72,1.),(7.86,.8),(8.0,.55)): w=w+a*bump1(y+.03*np.cos(ax*6)+(n2-.5)*.05,yy,.018)*ss(.55,.3,ax)*ss(1.,1.25,z)
        w=w+1.1*bump1(ax-(.13+(7.45-y)*.12),0,.012)*bump1(y,7.42,.07)      # Zornesfalte
        nl=.235+(6.93-y)*.42;w=w+1.5*o.get('nlk',1.)*bump1(ax,nl,.022)*ss(6.5,6.62,y)*ss(6.96,6.86,y)*ss(1.1,1.3,z)
        for a0 in(-.05,.02,.09): w=w+.8*o.get('crow',1.)*bump1(y-7.27-a0-(ax-.52)*a0*4,0,.011)*ss(.50,.55,ax)*ss(.72,.62,ax)*ss(.8,1.,z)
        w=w+.9*o.get('bag',1.)*bump1(y,7.13-.05*bump1(ax,.3,.15),.014)*bump1(ax,.3,.17)*ss(1.2,1.32,z)   # Tränensack
        hh=hh-w*.00042*ag*1.6;col=mix(col,col*[.86,.76,.72],np.clip(w*.45*ag,0,.6))
        if o.get('hollow'): hw=bump1(ax,.50+(6.75-y)*-.25,.13)*bump1(y,6.72,.24)*ss(.7,1.,z);col=mix(col,col*[.80,.74,.74],np.clip(hw*o['hollow'],0,1))
        for mx_,my_,mr_ in o.get('moles',()): q_=ss(mr_*1.25,mr_*.7,np.hypot(x-mx_,y-my_))*ss(.8,1.,z);col=mix(col,np.array([.13,.06,.045]),q_*.85);hh=hh+q_*.0004
        # Augenhöhle dunkler, Lid
        so=bump1(ax,.3,.2)*bump1(y,7.28,.12)*ss(1.1,1.28,z);col=mix(col,col*[.84,.72,.72],so*.45);col=mix(col,col*[.93,.80,.78],lid*.5)
        rim=c.attr(k,'eyed',i)[:,0];lr=ss(.05,.018,rim);col=mix(col,np.array([.50,.24,.21]),lr*.45);lash=ss(.034,.012,rim)*ss(7.27,7.31,y);col=mix(col,srgb(o.get('lash','#1a1210')),lash*o.get('lashk',.7))
        if o.get('make'): mk=bump1(ax,.31,.2)*ss(7.22,7.3,y)*ss(7.47,7.38,y)*ss(1.1,1.25,z);col=mix(col,srgb(o['make']),mk*o.get('makek',.6)*(.8+.3*n2));col=mix(col,np.array([.05,.03,.04]),np.clip(ss(.07,.02,rim)*ss(7.24,7.3,y)*.9+ss(.05,.02,rim)*.35,0,1)*o.get('liner',.9))
        # Lippen
        lc=srgb(o.get('lips','#b86a60'));lk=lip*o.get('lipk',.75);fl=np.abs(((np.arctan2(x,.25)*26+n2*1.5)%1)-.5)*2;col=mix(col,lc*(.86+.2*fl)[:,None]*(1+(n2-.5)*.2)[:,None],lk);hh=hh-lip*(1-fl)*.00007;ro=ro*(1-lip)+lip*o.get('lipr',.42)
        my=c.attr(k,'mline',i)[:,0];col=mix(col,np.array([.22,.07,.07]),ss(.045,.0,my)*.85)
        col=mix(col,np.array([.30,.09,.09]),ss(.3,.7,inm))
        # Nasenlöcher
        ns=bump1(ax,.085,.05)*bump1(y,6.80,.035)*ss(1.42,1.52,z);col=mix(col,np.array([.16,.06,.05]),np.clip(ns*1.3,0,.92)*((c.Nl[i][:,2]<-.1) if not o.get('neu') else ss(.55,.30,c.ao[i])*(c.Nl[i][:,2]<-.35)))
        # Bartschatten und Stoppeln
        bd=o.get('beard',0)
        if bd:
            B=beardmask(x,y,z,o.get('beardform','voll'));bc=srgb(o.get('beardc','#4a3426'));d=cells(P*[1,.6,1],95,31);st=ss(.46,.2,d)*(.5+.5*noise(P,60,3));B2=np.clip(B*(1-lip*1.2),0,1)
            col=mix(col,col*[.80,.80,.84],B2*.55*bd);col=mix(col,bc*(.8+.5*n3)[:,None],np.clip(st*B2*bd*1.15+B2*np.clip(bd-.55,0,1)*1.1*(.75+.5*n3),0,1));hh=hh+st*B2*bd*.00022;ro+=.14*B2*bd
        # Augenbrauen (Härchen als gestrecktes Rauschen nach außen-oben)
        br=o.get('brow')
        if br:
            t=(ax-.105)/.47;cy=7.50+o.get('browy',0)+.075*o.get('browarc',1.)*np.sin(np.clip(t,0,1)*np.pi*.66)-.05*ss(.62,1.05,t)+(o.get('browa',0)+.32)*(t-.35)*.16;th=o.get('browt',.046)*(1-.6*ss(.4,1.,t))*(.6+.4*ss(0,.2,t))
            if o.get('browp'):
                bp=np.array(o['browp'])[::-1];cy=np.interp(ax,bp[:,0],bp[:,1]);t=(ax-bp[0,0])/(bp[-1,0]-bp[0,0]);th=np.interp(ax,bp[:,0],bp[:,2])*1.05*(.50+.50*ss(-.04,.26,t))*(.35+.65*ss(1.04,.72,t))
            e=(y-cy)/th;fx=(ax*(1.15-1.0*ss(.02,.6,t))-y*(.60+.70*ss(.02,.6,t))) if o.get('browp') else ax*(.55+.35*ss(.1,.9,t))-y*(1.30-.75*ss(.1,.9,t));hr=noise(np.stack([fx*44,(ax*1.2+y*.5)*5,z*0],1),1.,19)*.62+noise(np.stack([fx*88,(ax*1.2+y*.5)*8,z*0],1),1.,23)*.38;hr=ss(.24,.74,hr);mm=ss(1.45,.35,np.abs(e+(hr-.5)*(.5 if o.get('browp') else .9)))*(ss(-.02,.13,t+(hr-.5)*.05) if o.get('browp') else ss(-.07,.07,t+(hr-.5)*.05))*ss(1.06,.86,t)*ss(.9,1.1,z);col=mix(col,col*[.80,.74,.72],np.clip(ss(1.7,.4,np.abs(e))*mm*.6,0,1));col=mix(col,srgb(br)*(.80+.45*(1-hr))[:,None],np.clip(mm*((.66 if o.get('browp') else .42)+.55*hr)*o.get('browk',1.),0,1));hh=hh+mm*hr*.0003;ro=ro+mm*.1
        # Haaransatz / rasierte Seiten
        sc=o.get('scalp',0)
        if sc:
            q=scalpmask(x,y+(n2-.5)*.16,z,o.get('hairline',0.));q=q*(.55+.45*ss(7.15,7.85,y+(n2-.5)*.2)*1. if o.get('fade') else 1.);sp=ss(.5,.2,cells(P*[1,.7,1],100,57))*(.5+.5*noise(P,60,8));hc=srgb(o.get('scalpc','#4a3828'));col=mix(col,col*[.74,.72,.74],q*.6*sc);col=mix(col,hc*(.8+.5*n3)[:,None],np.clip(q*(sp*.75+o.get('scalpk',.35)*sc)*sc,0,1));hh=hh+sp*q*.0002;ro+=.18*q*sc
    else:
        nl=ss(.35,.65,nail);col=mix(col,srgb(o.get('nailc','#e2b3a0')),nl*o.get('nailk',.55));ro=ro*(1-nl)+.28*nl;hh=hh+nl*.0002
    if o.get('dirt'): dm=ss(.5,.72,fbm(P,3.7,4,61))*o['dirt'];col=mix(col,np.array([.22,.17,.13]),dm*.5);ro+=.1*dm
    c.col[i]=np.clip(col,0,1);c.rough[i]=np.clip(ro,.12,1);c.h[i]=hh;return i
def beardmask(x,y,z,form='voll'):
    ax=np.abs(x);up=bump1(ax,.0,.30)*ss(6.70,6.735,y)*ss(6.84,6.79,y)*ss(1.3,1.42,z)   # Oberlippe
    chin=ss(6.545,6.49,y)*ss(.42,.26,ax)*ss(.98,1.12,z);side=ss(6.62,6.5,y)*0+ss(6.98-.35*ss(.75,1.15,z),6.7-.28*ss(.8,1.2,z),y)*ss(.30,.46,ax)*ss(.42,.6,z)
    jaw=ss(6.6,6.45,y)*ss(.5,.75,z)*ss(5.98,6.16,y+.35*(z-.9)*0);corner=bump1(ax,.33,.075)*ss(6.42,6.5,y)*ss(6.82,6.74,y)*ss(1.05,1.2,z);nk=ss(6.35,6.2,y)*ss(5.95,6.12,y)*ss(.35,.55,z)*.55
    if form=='voll': return np.clip(up+chin+side+jaw+corner+nk,0,1)
    if form=='kinn': return np.clip(up*.8+chin*1.25+corner*1.05+(side+jaw+nk)*.40,0,1.25)/1.25      # Kinnbart, Rest Stoppeln
    if form=='schnurr': return np.clip(up*1.1+(chin+side+jaw+corner)*.3,0,1)
    if form=='geo': return np.clip(up*.95+chin*.95+corner*.35+(side+jaw+nk)*.16,0,1)      # dünner Schnurrbart, Kinnflaum
    if form=='dimi':   # Schnurrbart mit Lücke in der Mitte, Fleck unter der Lippe, Kinnbart, sonst Stoppeln
        fleck=bump1(ax,0,.10)*ss(6.42,6.46,y)*ss(6.55,6.52,y)*ss(1.1,1.2,z);return np.clip(up*1.05*(1-.35*bump1(ax,0,.05))+fleck*1.1+chin*1.05+corner*.55+(side+jaw+nk)*.42,0,1.15)/1.15
    return np.clip(up+chin,0,1)
def scalpmask(x,y,z,hl=0.):
    """Kopfhaut: über/hinter dem Haaransatz (kanonisch)"""
    ax=np.abs(x);fr=7.93+hl-.10*ss(.25,.5,ax)*1.6;temple=ss(1.02,.66,z+.25*(7.7-y))*ss(6.95,7.15,y);top=ss(fr-.04,fr+.13,y-.18*ss(.45,.62,ax)*0+.35*ss(1.0,.7,z));back=ss(.5,.35,z)*ss(6.35,6.6,y)
    side=ss(.84,.74,z)*ss(6.98,7.08,y)
    return np.clip(np.maximum(np.maximum(top,side),back),0,1)
# ---------- Stoff ----------
def cloth(c,k,col,i=None,rough=.85,var=.08,fade=.0,dirt=0.,seed=0,fuzz=0.):
    i=c.sel(k) if i is None else i;P=c.P[i];b=srgb(col) if isinstance(col,str) else np.asarray(col);n=fbm(P,14,4,seed+3);n2=fbm(P,120,2,seed+9);v=np.tile(b,(len(i),1)) if np.ndim(b)==1 else b.copy()
    v=v*(1+(n-.5)*var*2+(n2-.5)*var*1.2)[:,None]
    # Kanten/Faltenrücken heller (Abrieb), Täler dunkler: aus der gebackenen Normalen gegen die glatte
    cv=1-(c.Nh[i]*c.Nl[i]).sum(1);v=v*(1-np.clip(cv*1.2,0,.25))[:,None]
    if fade: v=mix(v,v*1.25+.06,np.clip(ss(.45,.75,fbm(P,8,3,seed+21))*fade,0,1))
    if dirt: g=ss(.5,.75,fbm(P,9,4,seed+33));low=ss(.35,.02,P[:,2]);v=mix(v,np.array([.24,.19,.14]),np.clip((g*.35+low*.8*(.5+g))*dirt,0,.85))
    c.col[i]=np.clip(v,0,1);c.rough[i]=rough+(n-.5)*.1;return i
def line(d,w,soft=.0004): return ss(w+soft,w-soft*.2,np.abs(d))
def stitch(c,i,d,along,off=.004,gap=.0072,w=.0011,col=None,depth=.0007,k=.9):
    """Naht: Absatz bei d=0 (d = Abstand zur Kante in m), Steppstiche bei off"""
    s=line(d-off,w)*(np.abs(((along/gap)%1)-.5)<.32);c.h[i]+= -line(d-off,w*1.8)*depth*.8+s*depth*.9
    if col is not None: c.col[i]=mix(c.col[i],srgb(col),s*k)
    return s
def seamline(c,i,d,depth=.0009,w=.0012,dark=.35):
    s=line(d,w,.0008);c.h[i]-=s*depth;c.col[i]*=(1-s*dark)[:,None];c.aox[i]*=(1-s*.35)
def eye(c,k,iris='#5b7f94',size=.36,scl='#efe8e2',neu=False):
    """Auge: ang 0 = Mitte der Iris, 1 = Äquator"""
    i=c.sel(k);a=c.attr(k,'ang',i)[:,0];z=c.attr(k,'az',i)
    if neu: d_=c.P[i]-c.attr(k,'ce',i);d_=d_/np.linalg.norm(d_,axis=1,keepdims=True);fw=c.attr(k,'fw',i);a=np.arccos(np.clip((d_*fw).sum(1),-1,1))/np.pi*2;z=(d_-fw*(d_*fw).sum(1,keepdims=True))[:,1:3]   # genau rund, unabhängig vom Netz
    if neu: c.Nh[i]=c.Nl[i]
    th=np.arctan2(z[:,1],z[:,0]);R=size;ir=srgb(iris);P=np.stack([np.cos(th)*3,np.sin(th)*3,a*2],1)
    col=np.tile(srgb(scl),(len(i),1));v=ss(.56,.7,fbm(np.stack([np.cos(th)*4,np.sin(th)*4,a*1.2],1),3,3,5));col=mix(col,np.array([.78,.38,.34]),v*.35*ss(.5,.95,a));col=mix(col,np.array([.80,.55,.50]),ss(.62,1.0,a)*.5)
    fib=noise(np.stack([np.cos(th)*14,np.sin(th)*14,a*1.5],1),1.,3)*.6+noise(np.stack([np.cos(th)*30,np.sin(th)*30,a*2],1),1.,8)*.4;t=np.clip(a/R,0,1);ic=ir*((.55+.95*fib) if not neu else (.72+.52*fib))[:,None]*((.75+.55*bump1(t,.62,.25)) if not neu else (.80+.36*bump1(t,.62,.25)))[:,None];ic=mix(ic,ir*[1.25,1.05,.7],bump1(t,.45,.13)*(.5 if not neu else .30));ic=mix(ic,ir*(.18 if not neu else .34),ss(.80 if not neu else .74,1.,t))
    col=mix(col,ic,ss(R+.025,R-.025,a));pu=R*(.42 if not neu else .43);col=mix(col,np.array([.012,.012,.016]),ss(pu+.02,pu-.015,a));
    if neu: hv=np.sin(th)*a;col=col*(1-.62*ss(.02,.30,hv)-.12*ss(-.12,-.34,hv))[:,None]*(1-.38*ss(.24,.56,np.abs(np.cos(th)*a)))[:,None]
    col=mix(col,np.array([1,1,1.]),(.0 if neu else 1.)*np.clip(np.exp(-(((np.cos(th)*a+.11)/.075)**2+((np.sin(th)*a-.12)/.068)**2)**2)*.98+np.exp(-(((np.cos(th)*a-.14)/.06)**2+((np.sin(th)*a+.13)/.05)**2))*.30,0,1))
    c.col[i]=np.clip(col*(1. if neu else 1.12),0,1);c.rough[i]=.08;c.h[i]=0;c.aox[i]=1;c.ao[i]=.80+.20*c.ao[i]
def auge_neu(c,k,iris='#5b7f94',size=.25,scl='#c9bcb1',pup=.40):
    """Auge der neuen Köpfe: runde Iris mit dunklem Rand, Tränenwinkel, Lidschatten auf dem Augapfel"""
    i=c.sel(k);ce=c.attr(k,'ce',i);d_=c.P[i]-ce;d_=d_/np.linalg.norm(d_,axis=1,keepdims=True);fw=c.attr(k,'fw',i);a=np.arccos(np.clip((d_*fw).sum(1),-1,1))/np.pi*2;z=(d_-fw*(d_*fw).sum(1,keepdims=True))[:,1:3];th=np.arctan2(z[:,1],z[:,0]);R=size;hx=np.cos(th)*a;hv=np.sin(th)*a;nas=hx*-np.sign(ce[:,1]);c.Nh[i]=c.Nl[i]
    col=np.tile(srgb(scl),(len(i),1));v=ss(.56,.72,fbm(np.stack([np.cos(th)*4,np.sin(th)*4,a*1.2],1),3,3,5));col=mix(col,np.array([.66,.30,.26]),v*.32*ss(.30,.60,a));col=mix(col,np.array([.60,.36,.31]),ss(.34,.60,np.abs(hx))*.42)
    fib=noise(np.stack([np.cos(th)*14,np.sin(th)*14,a*1.5],1),1.,3)*.6+noise(np.stack([np.cos(th)*30,np.sin(th)*30,a*2],1),1.,8)*.4;ir=srgb(iris);t=np.clip(a/R,0,1);ic=ir*(.74+.52*fib)[:,None]*(.84+.34*bump1(t,.64,.24)+.26*ss(.06,-.16,hv))[:,None];ic=mix(ic,ir*np.array([1.30,1.02,.66]),bump1(t,.47,.12)*.32);ic=mix(ic,ir*.26,ss(.80,1.0,t))
    col=mix(col,ic,ss(R+.016,R-.018,a));pu=R*pup;col=mix(col,np.array([.010,.010,.013]),ss(pu+.014,pu-.012,a))
    col=mix(col,np.array([.50,.20,.17]),ss(.47,.60,nas)*.80)      # Tränenwinkel
    col=col*(1-.66*ss(.03,.21,hv)-.16*ss(-.10,-.22,hv))[:,None]*(1-.34*ss(.30,.62,np.abs(hx)))[:,None]
    c.col[i]=np.clip(col,0,1);c.rough[i]=.08;c.h[i]=0;c.aox[i]=1;c.ao[i]=.80+.20*c.ao[i]
def hair(c,k,root,mid,tip,cols=8,seed=0,ln=.05,cw=.012,solid=4,rootfade=0.):
    """Strähnen-Atlas: u quer, v Wurzel → Spitze"""
    i=c.sel(k);U=c.uv0(k,i);u,v=U[:,0],np.clip(U[:,1]/ln,0,1);P=np.stack([u*2600,v*2.2,u*0+seed],1);n=fbm(P,1.,3,seed+5);f=noise(np.stack([u*7000,v*3,u*0],1),1.,seed+9);a,b,t=srgb(root),srgb(mid),srgb(tip);col=mix(np.tile(a,(len(i),1)),np.tile(b,(len(i),1)),ss(.05,.45,v+(n-.5)*.3));col=mix(col,np.tile(t,(len(i),1)),ss(.45,1.,v+(n-.5)*.5)*.9);col*= (.72+.56*n)[:,None]*(.86+.28*f)[:,None];c.col[i]=np.clip(col,0,1);c.rough[i]=.45;c.h[i]=(n-.5)*.0009+(f-.5)*.0003;c.aox[i]=.45+.55*ss(.0,.5,v)
    # Strähnen mit Alpha in den hinteren Spalten
    rs=np.random.RandomState(3+seed);al=np.ones(len(i));ci=np.floor(u/cw).astype(int);x=u/cw-ci
    for q in range(solid,cols):
        m=np.nonzero(ci==q)[0]
        if not len(m): continue
        ns=[9,11,7,13][q%4];a=np.zeros(len(m));sh=np.full(len(m),.5)
        for j in range(ns):
            c0=(j+.5+rs.uniform(-.25,.25))/ns;ln_=rs.uniform(.62,1.)*(1-.35*abs(c0-.5)*rs.rand());am=rs.uniform(-.06,.06);w0=.62/ns*rs.uniform(.8,1.25);vv=v[m];ce=np.clip(c0+am*np.sin(vv*2.6),.03,.97);w=w0*(1.5-.9*ss(0,.35,vv))*np.sqrt(np.clip(1-(vv/ln_)**2.5,0,1));e=ss(-.022,.022,w-np.abs(x[m]-ce))
            sh=np.where(e>a,rs.uniform(.25,.95),sh);a=np.maximum(a,e)
        al[m]=a;c.col[i[m]]*=(.72+.5*sh)[:,None]
    if rootfade: al=al*ss(.0,rootfade,v-.03-rootfade*.9*(.6*n+.4*f));c.aox[i]=.80+.20*ss(.0,.3,v)
    c.alpha[i]=al

def decal(ctx,name,k,uf,vf,ok,cu,cv,w,h,c=None):
    """Aufdruck: uf/vf = Koordinaten je Texel (m, rechts/oben aus Sicht des Betrachters), Mitte cu/cv, Größe w×h → Abbildung Einheitsquadrat (0,0 = links oben) → Atlas (0..1, Zeile 0 oben)"""
    i=ctx.sel(k);u=uf(i);v=vf(i);m=ok(i)&(np.abs(u-cu)<w*.55)&(np.abs(v-cv)<h*.55)
    if m.sum()<50: print('  Aufdruck',name,'zu wenig Texel',int(m.sum()));return
    f=s_=ctx.flat[i[m]];R=ctx.R;X=(f%R+.5)/R;Y=(f//R+.5)/R;A=np.c_[(u[m]-cu)/w+.5,.5-(v[m]-cv)/h,np.ones(int(m.sum()))];B_=np.c_[X,Y]
    # von der Mitte aus wachsen: erst die Insel unter der Mitte, dann alles, was dazu passt
    d0=np.hypot((u[m]-cu),(v[m]-cv));c0=np.argmin(d0);g_=(d0<max(.010,np.sort(d0)[min(60,len(d0)-1)]))&(np.hypot(X-X[c0],Y-Y[c0])<.05)
    for z in range(14): q=np.linalg.lstsq(A[g_],B_[g_],rcond=None)[0];r_=np.abs(A@q-B_).max(1);n_=r_<=(3.5+z*.6)/1024;g_=n_ if n_.sum()>=40 else g_
    e=r_[g_].max()*1024
    if not hasattr(ctx,'dc'): ctx.dc=[]
    ctx.dc.append(dict(t=name,k=int(k),m=[round(float(x),6) for x in q.T.ravel()],**({'c':[float(x) for x in c]} if c else {})));print('  Aufdruck',name,'Texel',int(m.sum()),'davon genutzt',int(g_.sum()),'größte Abweichung',round(float(e),1),'px')
