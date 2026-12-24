# Baukasten für alle Figuren: Proportionen, Hände, Schuh-UV, Kopfhörer, Pilotenbrille, Zigarette, Standard-Teile (Kopf, Augen, Mund)
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,paint
from garm import fld,smoothstep
from paint import ss,srgb,mix,bump1,fbm,noise,cells
P=build.Part;BF=wear.BF
def zones(pp,z):
    """Farbzonen nach Teilenamen setzen (für Outfits im Spiel)"""
    for p in pp: p.zone=z.get(p.name,p.zone)
    return pp
def grow(v,kh,kd,kf):
    W=rig.WRT;FB=rig.FB;hw=W[:,[FB[x] for x in('head','jaw','lidF','lidB','brF','brB','mcF','mcB','eyF','eyB','hair','lpU','lpL')]].sum(1);p=mh.joint(v,'neck');out=v+(hw*(kh-1))[:,None]*(v-p)
    for q,s in(('F','r'),('B','l')):
        w=W[:,[FB[x+q] for x in('hd','f1','f2','tm')]].sum(1);p=mh.joint(v,s+'-hand');out+=(w*(kd-1))[:,None]*(v-p)
    # Hilfspunkte (Gelenkwürfel, Augen, Zähne) haben ebenfalls Gewichte
    return out
def cup(o,ax,ref,r=.041):
    """Ohrmuschel eines DJ-Kopfhörers"""
    s=head.lathe([(0,.0),(r*.55,.0005),(r*.62,.003),(r*.80,.004),(r*.86,.0075),(r*.98,.0095),(r,.015),(r*.98,.023),(r*.9,.025)],28,o,ax,ref);p=head.lathe([(r*.86,.024),(r*1.03,.026),(r*1.10,.033),(r*1.05,.041),(r*.86,.044),(r*.62,.040),(r*.58,.034),(0,.033)],28,o,ax,ref);return s,p
def phones(b,j):
    """um den Hals: Bügel hinten, Muscheln vorn auf den Schlüsselbeinen"""
    n=b.J['neck'];cy=.084;r=[];W={'torso':.85,'head':.15}
    C=[np.array([n[0]+.088,s*cy,n[2]-.012]) for s in(-1,1)];zb=n[2]+.045
    # Bügelkurve: vorn rechts → hinten → vorn links
    a=np.linspace(-1,1,41);P=np.stack([n[0]+.070-.155*np.cos(a*np.pi/2)**.8+.0*a,.099*np.sin(a*np.pi/2)*(1+.0*a),zb+.010*np.cos(a*np.pi/2)-.026*np.abs(a)**3],1)
    up=P-np.array([n[0]+.02,0,0]);up[:,2]=0;sq=[(-1,-.32),(-.86,-.42),(.86,-.42),(1,-.32),(1,.32),(.86,.42),(-.86,.42),(-1,.32)]
    k=slice(5,36);bd=head.tubeuv(P[k],.0125,up=up[k],shape=sq);pad=head.tubeuv(P[slice(11,30)]-rig_n(up[slice(11,30)])*.006,.0115,up=up[slice(11,30)],shape=[(-.9,-.3),(-.5,-.62),(.5,-.62),(.9,-.3),(.9,.3),(-.9,.3)]);r+=[('hband',bd),('hpad',pad)]
    for i,s in enumerate((-1,1)):
        e=P[4 if s<0 else 36];c=C[i];ax=rig.nz([-.38,-s*.80,.12]);S,Q=cup(c-ax*.030,ax,(0,0,1));arm=head.tubeuv([P[6 if s<0 else 34],e,(e+c)/2+np.array([.006,s*.012,.0]),c+np.array([.0,s*.012,.02])-ax*.022],[.006,.0065,.006,.005],8,.6);r+=[('cupF' if s<0 else 'cupB',head.jn(S)),('cpadF' if s<0 else 'cpadB',Q),('harm',arm)]
    for _,m in r: head.solid(m,W)
    return r
def rig_n(v): return v/np.maximum(np.linalg.norm(v,axis=1,keepdims=True),1e-9)
def aviator(b,rim=.0011,hoch=0.,br=.0286,ho=.0250):
    """Pilotenbrille: breite Tropfengläser mit gerader Oberkante, Querbügel oben, kleiner Nasensteg, Bügel bis hinter die Ohren"""
    e=(b.J['eyF']+b.J['eyB'])/2;s_=np.linalg.norm(b.J['eyF']-b.J['eyB'])/.062;zc=e[2]-.004*s_+hoch;nose=b.V[mh.GV['body']];nose=nose[(np.abs(nose[:,1])<.004)&(np.abs(nose[:,2]-e[2]-hoch)<.006)&(nose[:,0]>e[0])];x0=nose[:,0].max()+.0035;out=[]
    from scipy.interpolate import CubicSpline
    K_=np.array([(1.,.25),(.97,.62),(.80,.90),(.35,1.),(-.15,1.),(-.65,.95),(-.92,.70),(-1.,.28),(-.95,-.12),(-.74,-.52),(-.40,-.86),(.02,-1.),(.42,-.88),(.76,-.54),(.95,-.12),(1.,.25)]);q_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(K_,axis=0),axis=1))];o_=CubicSpline(q_,K_,bc_type='periodic')(np.linspace(0,q_[-1],44,endpoint=False));Y=o_[:,0]*br*s_;Z=o_[:,1]*ho*s_
    for s in(-1,1):
        c=np.array([x0,s*.0345*s_,zc]);wrap=lambda y,z:-1.9*(np.abs(y)-0.)**2*4.2*0-(np.maximum(np.abs(y)-.010,0)**1.7)*2.6-.25*(zc-z)*.18
        ry=c[1]+s*Y;rz=c[2]+Z;R=np.stack([x0+wrap(ry,rz),ry,rz],1);cen=R.mean(0)+np.array([.0045,0,0]);rings=[R];
        for q in(.72,.42,.16): rings.append(cen+(R-cen)*[q,q,q]+np.array([(1-q*q)*.0025,0,0]))
        n=len(R);V=np.concatenate(rings+[cen[None]+[[.0025,0,0]]]);F=[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(3) for j in range(n)]+[[3*n+j,3*n+(j+1)%n,4*n] for j in range(n)]
        g=mt.M(V,F);N=g.normals()
        if N[:,0].mean()<0: g.F=[f[::-1] for f in g.F]
        g.A['uv']=np.stack([s*(V[:,1]-c[1]),V[:,2]-c[2]],1);g.A['N']=g.normals();back=mt.M(V-[.0012,0,0],[f[::-1] for f in g.F],{'uv':g.A['uv']*.2+[.08,0],'N':-g.A['N']})
        out+=[('lens'+('F' if s<0 else 'B'),mt.join([g,back])),('rim',head.tubeuv(R,rim*1.15,6,closed=True))]
        # Bügel
        h=R[np.argmax(ry*s)]+[0,0,.005*s_];C=mh.V0;nb=np.arange(len(C))<13380;pin=b.V[nb&(np.abs(C[:,0])>.80)&(C[:,1]>6.8)&(C[:,1]<7.85)&(np.sign(C[:,0])==s)];zt=pin[:,2].max();rt=b.V[nb&(np.abs(C[:,0])>.68)&(np.abs(C[:,0])<.79)&(np.abs(b.V[:,2]-zt)<.006)&(C[:,2]>.35)&(C[:,2]<.85)&(np.sign(C[:,0])==s)]
        yt=np.abs(rt[:,1]).max() if len(rt) else np.abs(pin[:,1]).min();xt=pin[pin[:,2]>zt-.012][:,0].mean();top=np.array([xt,s*(yt+.0015),zt-.001])
        T=np.array([h,h+[-.004,s*.003,.0005],h*.55+top*.45+[0,s*.0045,.0008],[top[0]+.010,top[1]+s*.001,top[2]+.0015],[top[0]-.010,top[1],top[2]-.0035],[top[0]-.022,top[1]-s*.004,top[2]-.022]]);tt=np.linspace(0,1,18);from_=np.linspace(0,1,len(T));from scipy.interpolate import PchipInterpolator as pc
        out.append(('rim',head.tubeuv(pc(from_,T)(tt),rim*1.05,6)))
    wx=lambda y,z:x0-(np.maximum(np.abs(y)-.010,0)**1.7)*2.6-.25*(zc-z)*.18;y1=(.0345-.40*br)*s_;y2=(.0345-.97*br)*s_;b1=np.array([[wx(y,zc+ho*s_)+.0006+.0014*(1-(y/y1)**2),y,zc+ho*s_*.995+.0012*(1-(y/y1)**2)] for y in np.linspace(-y1,y1,11)]);b2=np.array([[wx(y,zc+.4*ho*s_)+.0004+.0014*(1-(y/y2)**2),y,zc+ho*s_*.42+.0026*(1-(y/y2)**2)] for y in np.linspace(-y2,y2,9)]);out+=[('rim',head.tubeuv(b1,rim*1.1,6)),('rim',head.tubeuv(b2,rim*1.1,6))]
    for _,m in out: head.solid(m,'head')
    return out
def cigmal(c,k,ln=.062,papier='#ece5d6',filter_=None):
    """Selbstgedrehte: Papier mit feinen Knittern, Brandrand, graue Asche mit etwas Glut"""
    i=c.sel(k);s=c.attr(k,'s',i)[:,0]/ln;p=c.P[i];o=np.ones((len(i),1));n=noise(p,700,3);w=fbm(p*[1,1,.4],260,2,5);col=srgb(papier)*o*(.86+.20*w)[:,None]
    if filter_: col=mix(col,srgb(filter_)*o*(.85+.3*n)[:,None],ss(.33,.315,s))
    e=s+(w-.5)*.05;col=mix(col,srgb('#4a3626')*o,ss(.80,.845,e));col=mix(col,srgb('#8d8883')*o*(.55+.75*n)[:,None],ss(.85,.87,e));col=mix(col,np.array([1.,.38,.08])*o,ss(.03,.012,np.abs(e-.862))*ss(.40,.62,noise(p,420,9))*.9);c.col[i]=np.clip(col,0,1);c.rough[i]=.9;c.h[i]+=(w-.5)*.0003
def cig(b,ln=.062,r=.0036,ort=(-.13,6.615,1.49),dr=(.86,-.34,-.16),kon=1.):
    C=mh.V0;q=np.argmin(((C-np.array(ort))**2).sum(1)+(np.arange(len(C))>=13380)*99);p=b.V[q];d=rig.nz(dr);m=head.lathe([(0,0),(r/kon,.0003),(r,ln*.40),(r*kon,ln*.86),(r*kon*.96,ln*.97),(r*.6,ln*.995),(0,ln)],12,p-d*.010,d,(0,0,1));return head.solid(m,{'mcF':.6,'jaw':.3,'head':.1})
def hands(b,t0=.0):
    """rechte Hand + Handgelenk, linke gespiegelt (gleiche UV)"""
    r=[]
    for q,isl,s in(('F',4,-1),('B',7,1)):
        w,e=b.J['wr'+q],b.J['el'+q];d=rig.nz(w-e);aw=b.W[:,[rig.FB[x+q] for x in('fa','ftw','hd','f1','f2','tm')]].sum(1)>.5;m=head.skin(b,[isl,2],1,pre=lambda C,V,w=w,d=d,aw=aw:aw&((V-w)@d>-.055)&(((V-w)**2).sum(1)<.09)&(C[:,0]*(-s if s<0 else -1)*(1 if s<0 else 1)*0+np.sign(C[:,0])==s),keep=[lambda m,w=w,d=d:(m.V-w)@d+.045]);r.append(m)
    k=r[0].uvk;r[1].uvk=k
    # Knöchel-Rötung
    for m in r:
        C=m.A['C'];J=mh.V0;s='r' if C[:,0].mean()<0 else 'l';kd=np.zeros(len(C))
        for f in range(1,6):
            for j in(1,2,3): kd=np.maximum(kd,np.exp(-(((C-J[mh.GV['joint-%s-finger-%d-%d'%(s,f,j)]].mean(0))**2).sum(1))/.10**2*(.55 if j==1 else 1.)))
        m.A['kd']=kd[:,None]
    return r
def seam_shoe(m):
    """Naht: hinten Mitte und Sohlenrand"""
    V=m.V;y0=(V[:,1].min()+V[:,1].max())/2;x0=V[:,0].min();E=m.edges();z0=V[:,2].min()+.001;m.seam=set()
    # hinten: Kanten nahe der Mitte im hinteren Teil: kürzester Weg von oben nach unten
    import scipy.sparse as sp,scipy.sparse.csgraph as cg
    e=np.array(list(E));w=np.linalg.norm(V[e[:,0]]-V[e[:,1]],axis=1)*(1+400*np.abs(V[e].mean(1)[:,1]-V[np.argmin(V[:,0]),1])**1)*(1+30*np.maximum(V[e].mean(1)[:,0]-x0-.03,0)*10);G=sp.coo_matrix((w,(e[:,0],e[:,1])),shape=(len(V),)*2).tocsr();G=G.maximum(G.T)
    top=[a for l in m.boundary() for a in l];a=min(top,key=lambda i:V[i,0]);low=np.nonzero(V[:,2]<z0)[0];b_=low[np.argmin(V[low,0])];d,pr=cg.dijkstra(G,directed=False,indices=a,return_predecessors=True);c=b_
    while c!=a and c>=0: p=pr[c];m.seam.add((min(c,p),max(c,p)));c=p
    bot=V[:,2]<z0
    for (a,b_),fs in E.items():
        if bot[a] and bot[b_] and len(fs)==2:
            q=[all(bot[x] for x in m.F[f]) for f in fs]
            if q[0]!=q[1]: m.seam.add((a,b_))
    return m
def soleuv(s):
    """Seitenband abgewickelt, Lauffläche flach"""
    n=int((s.A['ring'][:,0]==1).sum());V=s.V;r=s.A['ring'][:,0];a=s.A['ang'][:,0];per=np.linalg.norm(np.diff(V[n:2*n],axis=0),axis=1).sum();h=[0,.004,.010,.022,.031,.034,.039,.055];U=[]
    for f in s.F:
        rr=r[f]
        if len(f)==3: U.append(V[f][:,:2]*.5+[5,0]);continue
        if rr.max()<=1: U.append(V[f][:,:2]*.5+[5,0]);continue
        aa=a[f].copy()
        if aa.max()-aa.min()>.5: aa=np.where(aa<.5,aa+1,aa)
        U.append(np.stack([aa*per,[h[int(x)] for x in rr]],1))
    return U
def boxuv(m,k=1.):
    """einfache Projektion je Feld auf die Hauptachse (für Kleinteile)"""
    U=[];V=m.V
    for f in m.F:
        p=V[f];n=np.zeros(3)
        for i in range(1,len(f)-1): n+=np.cross(p[i]-p[0],p[i+1]-p[0])
        a=int(np.argmax(np.abs(n)));i,j=[(1,2),(0,2),(0,1)][a];U.append(p[:,[i,j]]*k+[a*1.+(n[a]>0)*3,0])
    return U

def stdhead(b,tri=(4600,1500,420),dens=None,lvl=1,neck=.055,r=.105,vneck=0.):
    """Kopf + Mundhöhle + Augen + Zähne als Teile; Rückgabe (Teile, Kopfnetz)"""
    dens=dens or (2.45 if getattr(b,'neu',0) else 1.55);zn=b.J['neck'][2];hd=head.skin(b,[0,2],lvl,pre=lambda C,V:(C[:,1]>(5.2 if vneck<=.1 else 4.5))&(np.abs(C[:,0])<1.5),keep=[lambda m:m.V[:,2]-(zn-neck-vneck*smoothstep(.09,.02,np.abs(m.V[:,1]))*(m.V[:,0]>b.J['neck'][0])),lambda m:r+(vneck>0)*.06*(m.V[:,0]>b.J['neck'][0])-np.hypot(m.V[:,0]-b.J['neck'][0]-.02,m.V[:,1])+2.*(m.V[:,2]>zn+.02)+2.*(m.A['C'][:,1]>6.05)*(m.A['C'][:,2]>.55)]);pp=[]
    p=P('head',hd,head.fuv(hd),1,hd.A['W'],tri,dens,N=hd.A['N']);p.uvk=hd.uvk;pp.append(p)
    mo=head.skin(b,[1],0);p=P('mouth',mo,head.fuv(mo),1,mo.A['W'],(160,40,4),.35,N=mo.A['N']);p.uvk=mo.uvk;pp.append(p)
    e=head.eyes(b);nk=dict(N=e[0].A['N']) if getattr(b,'neu',0) else {};nk2=dict(N=e[1].A['N']) if nk else {};te=(420,90,16) if nk else (160,48,12);pp+=[P('eyeF',e[0],head.fuv(e[0]),5,e[0].A['W'],te,4.2,**nk),P('eyeB',e[1],head.fuv(e[1]),5,e[1].A['W'],te,4.2,stack='eyeF',**nk2)]
    for x,n in zip(head.teeth(b),('tu','tl','tg')): pp.append(P(n,x,head.fuv(x),(1 if getattr(b,'neu',0) else 3) if n!='tg' else (1 if getattr(b,'neu',0) else 0),x.A['W'],(260,60,8) if n!='tg' else (60,16,4),(2.6 if getattr(b,'neu',0) else 1.5) if n!='tg' else .5,N=x.A['N']))
    return pp,hd
def stdhands(b,tri=(1500,520,160),dens=1.15):
    H=hands(b);H[1]=head.mirror(H[0]);r=[]
    for m,n,st in((H[0],'handF',None),(H[1],'handB','handF')): p=P(n,m,head.fuv(m),1,m.A['W'],tri,dens,N=m.A['N'],stack=st);p.uvk=H[0].uvk;r.append(p)
    return r
def stdpaint(c,nm,skin,eye='#5f86a0',hand=None,teeth='#dbcfb8'):
    neu=isinstance(skin,str);off=skin=='al' if neu else False;_who=skin if neu else None
    if neu: import gesicht_neu as gn;gn.haut(c,nm['head'],skin,(hand or {}).pop('_kopf',None));skin=dict(base=gn.F[skin]['base'])
    else: paint.skin(c,nm['head'],skin)
    paint.skin(c,nm['mouth'],dict(base='#6a2a28',head=False,red=0));i=c.sel(nm['mouth']);c.aox[i]*=.5;c.col[i]*=(.95 if off else .42 if neu else 1.)
    if 'handF' in nm: paint.skin(c,nm['handF'],dict(dict(base=skin.get('base','#d9a384'),head=False,red=.6,vein=1.4),**(hand or {})))
    if neu: paint.auge_neu(c,nm['eyeF'],eye,**gn.IRIS.get(_who,{}))
    else: paint.eye(c,nm['eyeF'],eye)
    for n in('tu','tl'):   # einzelne Zähne mit Zahnfleisch
        i=c.sel(nm[n]);u=np.abs(c.attr(nm[n],'ua',i)[:,0]);t=c.attr(nm[n],'tz',i)[:,0];w=np.array([0,.0086,.0152,.0228,.0300,.0372,.047]) if n=='tu' else np.array([0,.0056,.0116,.0186,.0258,.0330,.043]);d=np.min(np.abs(u[:,None]-w[None]),1);gum=ss(.32,.24,t+.05*np.cos(np.clip(d*900,0,3.1)));col=mix(np.tile(srgb('#f1eadb'),(len(i),1)),np.tile(srgb('#d9c9a8'),(len(i),1)),ss(.75,.40,t)*.6);col=col*(1-(.42 if not neu else .16)*ss(.0009,.0002,d))[:,None];c.col[i]=mix(col,np.tile(srgb('#b4605c'),(len(i),1)),gum);c.rough[i]=.28;c.ao[i]=.80
        if off: zi=np.searchsorted(w,u)+np.where(c.attr(nm[n],'ua',i)[:,0]>0,8,0);c.col[i]*=(1+.075*(np.random.RandomState(5).rand(24)[zi]-.5)*2)[:,None]
        if neu: q=ss(.0,.0022,d);c.h[i]+=.00030*ss(.0,.0034,d);zl_=np.maximum(ss(.0010,.0002,d)*.11,ss(.0002+.0018*ss(.80,1.,t),.0,d)*.62*ss(.78,.92,t)) if off else 0*d;c.col[i]*=(1-zl_[:,None]*np.array([.80,.92,.95]));c.col[i]=np.clip(c.col[i]*(np.array([.985,.925,.815]) if off else np.array([1.02,.99,.93]))*(.93+.07*q)[:,None]*((.84+.16*ss(0,.0036,d))*(1.02-.16*ss(.55,.95,t)))[:,None],0,1);c.rough[i]=.42;c.ao[i]=.94
    za,zb,zk=(.0180,.0370,.78) if off else (.0165,.0345,.86)
    for n in('tu','tl'): i=c.sel(nm[n]);u=np.abs(c.attr(nm[n],'ua',i)[:,0]);c.col[i]*=(1-zk*ss(za,zb,u))[:,None];c.ao[i]*=1-.5*ss(za,zb,u)
    i=c.sel(nm['tg']);x_=c.P[i][:,0];c.col[i]=np.array([.62,.24,.25])*(1-.80*ss(.010,.034,x_.max()-x_))[:,None];c.rough[i]=.42 if not neu else .8;c.ao[i]=.55;c.col[i]*=(.62 if neu else 1.)
def hairsheet(dens=6.,name='_haar'): sh=head.sheet();return P(name,sh,head.fuv(sh),2,sh.A['W'],(2,2,2),dens,nobake=True)
def cardpart(name,m,keep=(1.,.4,0.),seed=0,zone=0,sheet='_haar'):
    """Karten-Teil mit fester Auswahl je Detailstufe (ganze Karten weglassen)"""
    n=m.ci.max()+1;r=np.random.RandomState(seed).rand(n);lo=[(r<k)[m.ci] for k in keep];return P(name,m,m.cuv,2,m.A['W'],(1,1,1),1.,stack=sheet,nobake=True,N=m.A['N'],lodf=lo,zone=zone)
def clumppart(name,m,tri,zone=0,N=None): return P(name,m,m.cuv,2,m.A['W'],tri,1.,stack='_haar',nobake=True,wn=.2,wu=.02,zone=zone,N=N)
def outward(pts,b,c=None,k=(1,1,1)):
    c=b.J['head']+np.array([.01,0,.02]) if c is None else c;v=(pts-c)*np.array(k);return v/np.maximum(np.linalg.norm(v,axis=1,keepdims=True),1e-9)
# ---------- Schnitte (allgemein) ----------
def coll(b,*tags):
    """Kollisionskörper: Körper + fertige Kleidungsstücke"""
    A=[(b.V0,b.V,BF)]
    for t in tags:
        d=wear.load(t);h=d['h'];V0=h.V+h.normals()*np.asarray(d['off']).reshape(-1,1);F=h.F
        if len(F)%4==0: F=[[F[4*k+j][0] for j in range(4)] for k in range(len(F)//4)]   # eine Stufe gröber (Teilungsreihenfolge)
        F=np.array(F);u,i=np.unique(F,return_inverse=True);A.append((V0[u],d['V'][u],[list(map(int,q)) for q in i.reshape(F.shape)]))
    return A
def one(cs):
    A=[];B=[];F=[];n=0
    for a,b_,f in cs: A.append(a);B.append(b_);F+=[[i+n for i in q] for q in f];n+=len(a)
    return np.concatenate(A),np.concatenate(B),F
def shoecoll(b,ms):
    A=[];B=[];F=[];n=0
    for x in ms: A.append(x.V-np.array([0,0,b.sole]));B.append(x.V);F+=[[i+n for i in f] for f in x.F];n+=len(x.V)
    return np.concatenate(A),np.concatenate(B),F
def g_pants(tag,b,S,o,tl1=2.,rise=.095,fabric='cotton',cs=None,shrink=-.025,lvl=2,ln=1.04,move=18,frames=46,pinw=.05,quality=6,cuff=0.,otl=(-1,-.05,.25,.6,1.,1.5,2.),cutf=None):
    """Hose: o Weiten bei tl=otl; cuff>0: Bündchen (letzte cuff m) festgesteckt"""
    m=wear.bottom(b,S,b.J0['hip'][2]+rise,tl1)
    if cutf is not None: m=mt.cut(m,cutf(m),keep=1)
    tl=fld(m,'tl');off=np.interp(tl,otl,o);zt=b.J0['hip'][2]
    def pin(h):
        L=wear.loops(h);p=np.zeros(len(h.V));p[h.dist(L[0])<pinw]=1
        if cuff:
            for l in L[1:]: p[h.dist(l)<cuff]=1
        return p
    def rest(h,V0): R=V0.copy();R[:,2]=np.where(R[:,2]<zt,zt-(zt-R[:,2])*ln,R[:,2]);return R
    return wear.cloth(tag,m,off,fabric,pin,b,cs or [(b.V0,b.V,BF)],rest,frames,move,shrink,quality,lvl)
def g_top(tag,b,S,zh,ta1,tor,slv,fabric='cotton',cs=None,neck=(.045,.18),neckf=None,openw=None,slit=None,v1f=None,pins=('hem','cuff','neck'),pinw=dict(),frames=44,move=20,shrink=-.03,quality=6,lvl=2,rest=None,zfix=None,cutf=None,ext=0.,flare=0.,**k):
    """Oberteil: tor=[(0 Saum…1 Schulter, Weite)…], slv=[(ta,Weite)…]; openw(t)->halbe Öffnungsbreite vorn (m); slit=(z0,z1) Schlitz vorn"""
    J=b.J0;zs=J['shF'][2];zn=J['neck'][2];m=wear.top(b,S,zh,ta1,neck,True,neckf,ext,flare)
    if openw is not None: fb=fld(m,'fb');t=(m.V[:,2]-zh)/(zs-zh);m=mt.cut(m,np.where(fb>0,np.abs(fld(m,'mx'))*.1*b.k-openw(t),1.),keep=1)
    if slit:
        m=mt.cut(m,np.where(fld(m,'fb')>0,fld(m,'mx'),1.));z=m.V[:,2];x=np.abs(fld(m,'mx'));fb=fld(m,'fb');m=wear.slit(m,{(a,c) for a,c in m.edges() if x[a]<1e-4 and x[c]<1e-4 and fb[a]>0 and fb[c]>0 and min(z[a],z[c])>=slit[0]-1e-6 and max(z[a],z[c])<=slit[1]+1e-6})
    if cutf is not None: m=mt.cut(m,cutf(m),keep=1)
    side=np.zeros(len(m.V))
    for f in m.F:
        s=np.sign(m.V[f][:,1].mean())
        for a in f: side[a]+=s
    m.A['side']=np.sign(side)[:,None];ta=fld(m,'ta');t=(m.V[:,2]-zh)/(zs-zh);w=smoothstep(-.1,.15,ta);o=np.interp(t,*zip(*tor))*(1-w)+np.interp(ta,*zip(*slv))*w
    pw=dict(dict(hem=.045,cuff=.05,neck=.04),**pinw)
    def pin(h):
        p=np.zeros(len(h.V));L=wear.loops(h)
        if 'neck' in pins: d=h.dist(L[0]);d=np.where(h.V[:,2]>zn-.14,d,9);p[d<pw['neck']]=1;p[(d>=pw['neck'])&(d<pw['neck']*1.5)]=.35
        if 'hem' in pins: p[(h.V[:,2]<zh+pw['hem'])&(fld(h,'ta')<.6)]=1
        if 'cuff' in pins: p[fld(h,'ta')>ta1-pw['cuff']/.25]=1
        if zfix is not None: p=np.maximum(p,zfix(h))
        return p
    return wear.cloth(tag,m,o,fabric,pin,b,cs or [(b.V0,b.V,BF)],rest,frames,move,shrink,quality,lvl,v1f=v1f,**k)
def layer(h,V,f,off=.003,edge=.003,sm=0,lvl=0,inset=.0006):
    """Auflage auf fertigem Stoff (Revers, Tasche, Gurt, Patch): Bereich f>=0 ausschneiden, um off anheben, Kante schließen → (Netz, UV)"""
    m=mt.M(h.V,h.F,dict(h.A,S=V,NS=h.normals(V)));m=mt.cut(m,f,keep=1);m.seam=set();S=m.A['S'];N=m.A['NS'];N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);o=off(m) if callable(off) else off
    if sm: S=mt.lap(m,S,.5,sm,lock=None)
    W=S+N*np.asarray(o).reshape(-1,1) if np.ndim(o) else S+N*o;L=m.boundary();n=len(W);VV=[W];F=list(m.F);A={k:[a] for k,a in m.A.items()};nb={}
    for a,b_ in m.edges(): nb.setdefault(a,[]).append(b_);nb.setdefault(b_,[]).append(a)
    for l in L:
        l=list(l);q=len(l);P_=S[l]-N[l]*inset;VV.append(P_);[A[k].append(m.A[k][l]) for k in A]
        for j in range(q): j2=(j+1)%q;F.append([l[j2],l[j],n+j,n+j2])
        n+=q
    r=mt.M(np.concatenate(VV),F,{k:np.concatenate(a) for k,a in A.items() if k not in('S','NS')});e=np.zeros(len(r.V));e[len(W):]=1;r.A['edge']=e[:,None];mt.clean(r).compact();return r,garm.unwrap(r)
def suitpart(b,S,f,off,lvl=1,sm=0,lock=None):
    """eng anliegendes Teil direkt aus dem Anzug (Strumpf, Korsett, Stiefelschaft): f(S)>=0, Weite off (Zahl oder Funktion)"""
    m=S
    for g in (f if isinstance(f,(list,tuple)) else [f]): m=mt.cut(m,g(m) if callable(g) else g,keep=1)
    uv=garm.unwrap(m);h,uv=mt.subdiv(m,lvl,uv);P1=h.A['P1'];o=off(h) if callable(off) else off;V=P1+h.normals(P1)*np.asarray(o).reshape(-1,1) if np.ndim(o) else P1+h.normals(P1)*o
    if sm: V=mt.lap(h,V,.5,sm,lock=lock(h) if lock else None)
    return h,V,uv
def legskin(b,z0,z1,q='F',lvl=1,tri=(700,260,80),dens=.9,name='leg'):
    """Beinhaut zwischen Höhe z0 und z1 (rechts, links gespiegelt gestapelt) → zwei Teile"""
    s=-1 if q=='F' else 1;m=head.skin(b,[2],lvl,pre=lambda C,V:(np.sign(C[:,0])==s)&(V[:,2]<z1+.12)&(C[:,1]<1.5)&(np.abs(C[:,0])<2.6),keep=[lambda m:m.V[:,2]-z0,lambda m:z1-m.V[:,2]]);m2=head.mirror(m);r=[]
    for x,n,st in((m,name+'F',None),(m2,name+'B',name+'F')): p=P(n,x,head.fuv(x),1,x.A['W'],tri,dens,N=x.A['N'],stack=st);p.uvk=m.uvk;r.append(p)
    return r
def haircap(b,hd,f,off=.0035,tri=(700,260,120),dens=1.,name='haircap'):
    """kurzes Haar als Schale auf der Kopfhaut: f(C)->Skalar (>0 Haar), Dicke wächst vom Rand"""
    m=mt.M(hd.V,hd.F,hd.A);g=f(hd.A['C']);m.A['g']=g[:,None];m=mt.cut(m,g,keep=1);N=m.A['N'];N=N/np.linalg.norm(N,axis=1,keepdims=True);k=np.clip(m.A['g'][:,0]/.22,0,1);V=m.V+N*(off*np.sqrt(k)+.0002)[:,None];r=mt.M(V,m.F,m.A);r.A['N']=r.normals()*.6+N*.4;r.A['N']/=np.linalg.norm(r.A['N'],axis=1,keepdims=True)
    p=P(name,r,head.fuv(r),0,r.A['W'],tri,dens,N=r.A['N']);p.uvk=hd.uvk;return p
def buzz(b,hd,f,th=.0052,n=4,tri=(620,240,110),dens=1.7,name='buzz'):
    """Kurzhaar: n Schalen übereinander, Haarhöhe steckt im Alpha; Schwelle je Schale im Kennwert"""
    r=[];m=mt.M(hd.V,hd.F,hd.A);g=f(hd.A['C']);m.A['g']=g[:,None];m=mt.cut(m,g+.05,keep=1);N=m.A['N'];N=N/np.linalg.norm(N,axis=1,keepdims=True);u=N*.75+np.array([.10,0,.35]);u/=np.linalg.norm(u,axis=1,keepdims=True)
    for i in range(n):
        t=i/(n-1);q=mt.M(m.V+u*(th*t+.0004),m.F,m.A);q.A['N']=N.copy();p=P(name+('' if i==0 else str(i)),q,head.fuv(q),2,q.A['W'],tri if i==0 else (tri[0],tri[1] if i in(1,3) else 1,1),dens,N=N,stack=None if i==0 else name,nobake=True);p.uvk=hd.uvk;p.emis=[.10,.36,.56,.74,.86][i]*4
        if i: p.lodf=[np.ones(len(q.F),bool),np.full(len(q.F),i in(1,3)),np.zeros(len(q.F),bool)]
        r.append(p)
    return r
def paintbuzz(c,k,col,f,fine=46,var=.35,soft=.16):
    i=c.sel(k);C=c.attr(k,'C',i);g=c.attr(k,'g',i)[:,0];q=C-np.array([0,8.1,-.2]);q=q/np.maximum(np.linalg.norm(q,axis=1,keepdims=True),1e-6);d=cells(C-q*.0,fine,31);n=fbm(C,5,3,3);hh=np.clip(1.12-d*1.15,0,1)*(.80+.4*(n-.5)*2*.5);e=ss(-.05,soft+.10,g+(fbm(C,9,3,8)-.5)*.16);c.alpha[i]=np.clip(hh*(.02+.98*e**1.25),0,1);c.col[i]=np.clip(srgb(col)*(.55+.75*hh+var*(n-.5))[:,None],0,1);c.aox[i]=.55+.45*hh;c.h[i]=0
def paintcap(c,k,col,fine=120,var=.35,rough=.62):
    i=c.sel(k);C=c.attr(k,'C',i);d=cells(C*[1,.75,1],fine*.75,31);n=fbm(C,6,3,3);f=noise(C,fine,9);c.col[i]=np.clip(srgb(col)*(.72+var*n+.45*f*ss(.75,.2,d))[:,None],0,1);c.rough[i]=rough;c.h[i]+=ss(.7,.15,d)*.0004;c.aox[i]*=.8+.2*f;return i
def shoeparts(b,S,q,m,so,lace=(.42,.72),tri=((620,240,90),(300,120,50),(420,60,4)),sfx='',extra=None):
    """Oberteil, Sohle, Senkel als Teile (UV je Seite eigen)"""
    r=[];W=np.zeros((len(so.V),rig.NB));tx=(so.V[:,0]-b.J['to'+q][0]);k=smoothstep(-.015,.02,tx);W[:,rig.FB['ft'+q]]=1-k;W[:,rig.FB['to'+q]]=k;so.A['W']=W;r+=[P('shoe'+q+sfx,m,garm.unwrap(seam_shoe(m)),0,m.A['W'],tri[0],1.),P('sole'+q+sfx,so,soleuv(so),0,so.A['W'],tri[1],.8)]
    if lace: lc,_=shoe.laces(m,q,*lace);lc=mt.join(lc);WL=np.zeros((len(lc.V),rig.NB));WL[:,rig.FB['ft'+q]]=1;lc.A['W']=WL;r.append(P('lace'+q+sfx,lc,boxuv(lc),0,lc.A['W'],tri[2],.5))
    return r
def finish(tag,thick=.003,depth=.012,loops=None,dk=None,dec=True):
    """fertig simuliertes Stück laden: Knitterstellen glätten, Säume umschlagen → (Netz mit Lage, UV, h, V)"""
    d=wear.load(tag);h,V=d['h'],d['V'];V=wear.decrumple(h,V) if dec else V;h.V=V;L=h.boundary() if loops is None else loops(h);hh,V2,U=wear.hem(h,V,d['uv'],L,thick,depth,dk=None if dk is None else dk(h));return hh,U,h,V
# ---------- Bemalung (allgemein) ----------
def denim(c,k,col='#46648f',fade='#9db4cf',dirt=.15,seed=0,worn=.7,stitch='#c98a3a'):
    i=paint.cloth(c,k,col,rough=.86,var=.10,seed=seed,dirt=dirt);p=c.attr(k,'P0',i);pp_=c.P[i];tw=np.sin((pp_[:,2]*1.0+np.arctan2(pp_[:,1],pp_[:,0]+.02)*.1)*4200)
    tl=c.attr(k,'tl',i)[:,0];fb=c.attr(k,'fb',i)[:,0];n=fbm(p,9,4,seed+2);w=(ss(.0,.055,fb)*bump1(np.clip(tl,0,2),.45,.40)+ss(.0,-.06,fb)*bump1(np.clip(tl,-.4,2),-.05,.25)*.8)*(tl>-.6);c.col[i]=mix(c.col[i],srgb(fade)*(.92+.16*n)[:,None],np.clip(w*worn*(.6+.8*n),0,.85));c.col[i]*=(1+tw*.05+(noise(pp_,700,4)-.5)*.16)[:,None];c.h[i]+=tw*.00006+(noise(pp_,420,6)-.5)*.0001;return i,p,tl,fb
def tee(c,k,col,rough=.88,seed=0,var=.07,dirt=0.):
    i=paint.cloth(c,k,col,rough=rough,var=var,seed=seed,dirt=dirt);p=c.P[i];c.h[i]+=(noise(p,900,3)-.5)*.00008;return i
def leather(c,k,col,rough=.42,seed=0,var=.12,dirt=.0,grain=1.):
    i=paint.cloth(c,k,col,rough=rough,var=var,seed=seed,dirt=dirt);p=c.P[i];g=cells(p,260,seed+4);c.h[i]+=(g-.5)*.00022*grain;c.rough[i]+=(fbm(p,30,3,seed+8)-.5)*.22;return i
def rubbersole(c,k,col='#e4e0d6',tread='#3a3a40',line_=None,dirt=.5,h=.027):
    i=paint.cloth(c,k,col,rough=.55,var=.07,dirt=dirt,seed=12);p=c.P[i];c.h[i]-=ss(.0011,.0004,np.abs(p[:,2]-h*.68))*.0010;c.h[i]+=(np.cos(p[:,0]*1500)*np.cos(p[:,1]*1500)>.2)*.0009*(p[:,2]<.009);c.col[i]=mix(c.col[i],srgb(tread),ss(.0095,.0075,p[:,2])*.85)
    if line_: c.col[i]=mix(c.col[i],srgb(line_),ss(.0018,.0009,np.abs(p[:,2]-h*.80))*.9)
    return i
def shoecoord(c,k,i): p=c.P[i];x0,x1=p[:,0].min(),p[:,0].max();return p,(p[:,0]-x0)/(x1-x0),p[:,1]-c.d['V'][c.d['part']==k][:,1].mean()
def flat(c,k,col,rough=.5,var=.04): i=paint.cloth(c,k,col,rough=rough,var=var);return i
def pocketpaint(c,k,col=None,st='#c98a3a'):
    i=c.sel(k);e=c.attr(k,'edge',i)[:,0];c.aox[i]*=1-e*.45;return i
# ---------- Kapuze, Mütze, Zöpfe, Kordeln ----------
def ringat(P,c,n):
    """Randschleife P nach Winkel um c neu abtasten: phi 0 = hinten, ±pi = vorn; Rückgabe f(phi)->Punkt"""
    a=np.arctan2(P[:,1]-c[1],-(P[:,0]-c[0]));o=np.argsort(a);a=a[o];Q=P[o];A=np.r_[a-2*np.pi,a,a+2*np.pi];QQ=np.r_[Q,Q,Q];u,i=np.unique(A,return_index=True);from scipy.ndimage import gaussian_filter1d as g1;g=np.linspace(-np.pi,np.pi,181);R=np.stack([np.interp(g,u,QQ[i][:,k]) for k in range(3)],1);R=g1(R,3,axis=0,mode='wrap');return lambda f:np.stack([np.interp(f,g,R[:,k]) for k in range(3)],-1)
def hood(b,h,V,fm=2.84,n=42,size=1.,fold=.006,seed=3,bag=1.,front=.42):
    """liegende Kapuze: Schlauch um den Hals, hinten Beutel. Attribute: v (0 Futter innen … 1 außen unten), phi, lin (1 = Futter)"""
    N0=b.J['neck'];L=wear.loops(h)[0];c=np.array([N0[0]-.005,0,0]);B=ringat(V[L],c,n);f=np.linspace(-fm,fm,n);a=np.abs(f);g=smoothstep(1.75,.35,a)*bag;s=size*(1-(1-front)*smoothstep(1.4,fm,a))*(1-.86*smoothstep(fm-.42,fm+.02,a)**1.6);base=B(f);d=np.stack([-np.cos(f),np.sin(f),0*f],1);zz=base[:,2]
    pr=[(lambda g:-.002+0*g,lambda g:.002+0*g),(lambda g:.010+.012*g,lambda g:-.006-.034*g),(lambda g:.022+.020*g,lambda g:.004-.022*g),(lambda g:.031+.028*g,lambda g:.022+.0*g),(lambda g:.040+.031*g,lambda g:.027+.002*g),(lambda g:.049+.032*g,lambda g:.016+.0*g),(lambda g:.053+.034*g,lambda g:-.016-.022*g),(lambda g:.050+.030*g,lambda g:-.040-.066*g),(lambda g:.040+.018*g,lambda g:-.050-.104*g),(lambda g:.022+.004*g,lambda g:-.045-.112*g)]
    m=len(pr);G=np.zeros((n,m,3))
    for j,(r,z) in enumerate(pr): G[:,j]=base+d*(r(g)*s)[:,None]+np.array([0,0,1.])*(z(g)*s)[:,None]
    # Rücken/Schulter: Außenseite liegt auf dem Stoff
    bv=shoe.bvh(mt.M(V,h.F));
    for i in range(n):
        for j in range(3,m):
            p=G[i,j];q=bv.find_nearest(tuple(p))
            if q[0] is None: continue
            nn=np.array(q[1]);t=(p-np.array(q[0]))@nn;lim=[.014,.018,.020,.022,.018,.006,-.004][j-3]*min(1,s[i]*1.2)
            if t<lim: G[i,j]=p+nn*(lim-t)*(1. if j<8 else .8)
    rs=np.random.RandomState(seed);ph=rs.rand(6)*6.28;fo=np.zeros((n,m))
    for k,(w,am) in enumerate(((5.,1.),(8.5,.7),(13.,.45))): fo+=am*np.sin(f[:,None]*w+ph[k]+np.arange(m)[None]*(.35+.15*k))
    k=np.array([0,.3,.6,.7,.8,1,1.2,1.2,.8,.2])[None]*(.45+.55*g[:,None]);nr=np.zeros_like(G);dn=np.gradient(G,axis=1);dt=np.gradient(G,axis=0);nr=np.cross(dn,dt);nr/=np.maximum(np.linalg.norm(nr,axis=2,keepdims=True),1e-9);G+=nr*(fo*fold*.5*k)[:,:,None]
    F=[[i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1] for i in range(n-1) for j in range(m-1)];VV=G.reshape(-1,3);su=np.r_[0,np.cumsum(np.linalg.norm(np.diff(G[:,5],axis=0),axis=1))];U=[];sv=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(G,axis=1),axis=2),1)],1)
    for q in F: U.append(np.array([[su[x//m],sv[x//m].mean()*0+sv[x//m,x%m]] for x in q]))
    x=mt.M(VV,F,{'v':np.tile(np.arange(m)/(m-1),n),'phi':np.repeat(f,m)});nn=x.normals();o=VV-np.repeat(G[:,3:7].mean(1),m,0)*1.
    j=np.tile(np.arange(m),n);
    if ((nn*o).sum(1)[j==5]).mean()<0: x.F=[q[::-1] for q in x.F];U=[u[::-1] for u in U]
    x,U=mt.subdiv(x,1,U);W=np.zeros((len(x.V),rig.NB));W[:,rig.FB['torso']]=1;x.A['W']=W;return x,U
def onsurf(bv,P,lift=.003,d=(-1,0,0),far=.6):
    """Kurve auf eine Fläche legen: Strahl aus Richtung −d"""
    d=np.asarray(d,float);r=[]
    for p in P:
        q=bv.ray_cast(tuple(p-d*far),tuple(d));r.append(np.array(q[0])+np.array(q[1])*lift if q[0] is not None else p)
    return np.array(r)
def cords(b,h,V,y=.022,z0=-.02,ln=.15,r=.0021,seed=1,hx=0.):
    """zwei Kordeln vorn; Rückgabe Netz (Attribut along) + Enden"""
    bv=shoe.bvh(mt.M(V,h.F));N=b.J['neck'];o=[];e=[]
    for s in(-1,1):
        t=np.linspace(0,1,16);L=ln*(1 if s<0 else .88);P=np.stack([np.full(16,N[0]+.2),s*(y+.010*np.sin(t*2.6)+.012*t),N[2]+z0-L*t],1);Q=onsurf(bv,P,r*1.1);from scipy.ndimage import gaussian_filter1d as g1;Q=g1(Q,1.2,axis=0,mode='nearest');o.append(head.tubeuv(Q,r,6));d=rig.nz(Q[-1]-Q[-2]);e.append(head.lathe([(0,0),(r*1.25,.0008),(r*1.35,.012),(r*1.1,.015),(0,.0155)],8,Q[-1]-d*.004,d,(1,0,0)))
    return head.solid(mt.join(o),'torso'),head.solid(mt.join(e),'torso')
def headgrid(b,hd,c,nphi=48,nth=11,th0=None,sm=2.2):
    """Kopfoberfläche als Radiusfeld R(phi,theta) um c (phi 0 = vorn); th0(phi) = Winkel des Rands"""
    bv=BV(hd.V,hd.F);f=np.linspace(0,2*np.pi,nphi,endpoint=False);T=np.stack([th0(f)+(np.pi/2-th0(f))*k/(nth) for k in range(nth)],1);R=np.zeros((nphi,nth))
    for i in range(nphi):
        for j in range(nth):
            d=np.array([np.cos(f[i])*np.cos(T[i,j]),np.sin(f[i])*np.cos(T[i,j]),np.sin(T[i,j])]);q=bv.ray_cast(tuple(c+d*.4),tuple(-d));R[i,j]=.4-q[3] if q[0] is not None else .09
    from scipy.ndimage import gaussian_filter as gf;R=np.stack([R[:,j] for j in range(nth)],1);R=gf(np.concatenate([R[-8:],R,R[:8]]),(sm,1.0),mode='nearest')[8:-8];return f,T,R
def BV(V,F):
    from mathutils.bvhtree import BVHTree;return BVHTree.FromPolygons([tuple(v) for v in V],[tuple(q) for q in F])
def cap6(b,hd,back=True,rim=lambda f:0*f,off=.0075,puff=.010,arch=True,brim=.070,tilt=.0,drop=.0,zc=None,panel=.010,nphi=48):
    """Baseballkappe mit 6 Feldern; back: Schirm nach hinten. rim(phi): Randhöhe über der Kopfmitte (m). Teile: Kappe (mit Saum), Schirm, Knopf"""
    H=b.J['head'];c=np.array([b.J['neck'][0]+.012,0,zc if zc is not None else b.J['eyF'][2]+.012]);r0=.095;th0=lambda f:np.arctan2(rim(f),r0);f,T,R=headgrid(b,hd,c,nphi,10,th0);n,m=R.shape;fb=np.cos(f)*(-1 if back else 1);u=(T-T[:,:1])/(np.pi/2-T[:,:1]);O=off+puff*np.sin(np.clip(u,0,1)*np.pi/2)**1.2+panel*np.clip(fb,0,1)[:,None]**1.5*np.sin(np.clip(u*1.35,0,1)*np.pi);D=np.stack([np.cos(f)[:,None]*np.cos(T),np.sin(f)[:,None]*np.cos(T),np.sin(T)],2);G=c+D*(R+O)[:,:,None];top=G[:,-1].mean(0)+[0,0,.0035]
    V=np.concatenate([G.transpose(1,0,2).reshape(-1,3),top[None]]);F=[[j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i] for j in range(m-1) for i in range(n)]+[[(m-1)*n+i,(m-1)*n+(i+1)%n,m*n] for i in range(n)];sv=np.concatenate([np.zeros((n,1)),np.cumsum(np.linalg.norm(np.diff(G,axis=1),axis=2),1)],1);A={'cs':np.r_[np.tile(np.stack([np.cos(f),np.sin(f)],1),(m,1)),[[1,0]]],'s':np.r_[sv.T.ravel(),[sv[:,-1].mean()+.012]],'rr':np.r_[(np.linalg.norm(G[:,:,:2]-c[:2],axis=2)).T.ravel(),[0]]}
    x=mt.M(V,F,A);per=n//6;o0=per//2;x.seam={tuple(sorted((j*n+i,(j+1)*n+i))) for j in range(m-1) for i in range(o0,n,per)}|{tuple(sorted(((m-1)*n+i,m*n))) for i in range(o0,n,per)}
    nn=x.normals()
    if ((x.V-c)*nn).sum()<0: x.F=[q[::-1] for q in x.F]
    if arch:
        an=np.arctan2(x.A['cs'][:,1],x.A['cs'][:,0]);w=(an if back else (np.abs(an)-np.pi)*np.sign(an))*.105;z=x.A['s'][:,0]-.017;g=np.where(z>-.0005,np.hypot(w/.036,np.maximum(z,0)/.030)-1,1.);x=mt.cut(x,np.where(x.A['s'][:,0]<.0165,1,g)*.03,keep=1)
    x.A['W']=np.zeros((len(x.V),rig.NB));x.A['W'][:,2]=1;U=garm.unwrap(x);hh,V2,U=wear.hem(x,x.V,U,x.boundary(),.0025,.014);hh.V=V2;r=dict(cap=(hh,U));r['btn']=head.solid(head.lathe([(0,.0045),(.0045,.0035),(.0068,.0008),(.007,-.002)][::-1],12,top,(0,0,1)),'head')
    if brim:
        # Schirm: Randstück ±62°, nach außen gewölbt
        q=17;w=7;uu=np.linspace(-1,1,q);E=lambda a:np.array([np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[G[:,0,k],G[0,0,k]]) for k in range(3)]).T;a=uu*1.08+(np.pi if back else 0);P0=E(a);dr=np.array([-1. if back else 1.,0,0]);Q=np.zeros((w,q,3))
        for k in range(w): t=k/(w-1);ln=brim*np.sqrt(np.clip(1-(uu*.985)**2,0,1))**.75;Q[k]=P0+dr*(ln*t)[:,None]+np.array([0,0,1.])*(-.004-(drop+.30)*ln*t-.020*uu**2*t*(1-.2*t)+.006*np.sin(t*np.pi)*(1-uu**2))[:,None]
        Q[0]+=(c-P0)*[.06,.06,0];top_=Q;bot=Q-[0,0,.0030];V=np.concatenate([top_.reshape(-1,3),bot.reshape(-1,3)]);F=[];U=[];nq=w*q;uv=np.stack([Q[:,:,1],Q[:,:,0]],2).reshape(-1,2)
        for k in range(w-1):
            for j in range(q-1): s=[k*q+j,k*q+j+1,(k+1)*q+j+1,(k+1)*q+j];F.append(s);U.append(uv[s]);s2=[x_+nq for x_ in s[::-1]];F.append(s2);U.append(uv[s[::-1]]+[.35,0])
        ed=[(w-1)*q+j for j in range(q)];ed=[k*q for k in range(w)][:-1]+ed+[k*q+q-1 for k in range(w)][::-1][1:]
        for i in range(len(ed)-1): s=[ed[i],ed[i+1],ed[i+1]+nq,ed[i]+nq];F.append(s);U.append(np.array([[i*.01,0],[i*.01+.01,0],[i*.01+.01,.003],[i*.01,.003]])+[0,.4])
        y=mt.M(V,F,{'t':np.r_[np.repeat(np.arange(w)/(w-1),q)]*0 if False else np.tile(np.repeat(np.arange(w)/(w-1),q),2),'u':np.tile(np.tile(uu,w),2)});N=y.normals()
        if N[:nq,2].mean()<0: y.F=[s[::-1] for s in y.F];U=[u[::-1] for u in U]
        head.solid(y,'head');r['brim']=(y,U)
    r['c']=c;r['G']=G;r['f']=f;return r
def braid(P,r=.0045,turns=None,seg=5,tw=1.,n=None,up=None):
    """dreisträhniger Zopf entlang Kurve P; Rückgabe Liste Rohre (Attribut along)"""
    P=np.asarray(P,float);L=np.linalg.norm(np.diff(P,axis=0),axis=1).sum();turns=turns or L/(r*9);n=n or int(max(16,turns*7));from scipy.interpolate import interp1d;s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];Q=interp1d(s,P,axis=0)(np.linspace(0,s[-1],n));T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);up=np.array([-1.,0,0]) if up is None else up;U=up-T*(T@up)[:,None];U/=np.linalg.norm(U,axis=1,keepdims=True);S=np.cross(T,U);t=np.linspace(0,1,n);k=(1-.35*t);o=[]
    for i in range(3):
        a=t*turns*2*np.pi+i*2*np.pi/3;o.append(head.tubeuv(Q+S*(np.cos(a)*r*1.0*k)[:,None]+U*(np.sin(2*a)*r*.55*k)[:,None],r*.92*k,seg,.8,up=U))
    return o

# ---------- Brillen: im Haar und/oder auf der Nase (Teile mit _n), im Spiel ein- und ausblendbar ----------
def brillen(av,avn=None,rimd=.55,dens=1.5):
    r=[]
    for a,x in((av,''),(avn,'_n')):
        if a is None: continue
        rm=head.jn(*[m for n,m in a if n=='rim']);ln=[m for n,m in a if n!='rim'];st=lambda n:n if x and av is not None else None
        r+=[P('lensF'+x,ln[0],head.fuv(ln[0]),3,ln[0].A['W'],(340,90,16),dens,N=ln[0].A['N'],stack=st('lensF')),P('lensB'+x,ln[1],head.fuv(ln[1]),3,ln[1].A['W'],(340,90,16),dens,N=ln[1].A['N'],stack='lensF' if av is not None else 'lensF'+x),P('rim'+x,rm,head.fuv(rm),4,rm.A['W'],(1500,300,40),rimd,N=rm.A['N'],stack=st('rim'))]
    return r
def pilotglas(c,k,art='violett'):
    """Brillengläser: blau verspiegelt (Himmel, Horizont, Lichter der Nacht) oder dunkelviolett getönt"""
    i=c.sel(k);U=c.uv0(k,i);u,v=U[:,0]/.0286,U[:,1]/.0250;o=np.ones((len(i),1));r=np.hypot(u,v);F_=lambda h:srgb(h)*o;nn=lambda *a:np.stack(a,1)
    if art=='blau':
        hz=-.06+.16*(noise(nn(u*2.6,0*u,0*u),1.,5)-.5)+.09*(noise(nn(u*9,0*u,0*u),1.,6)-.5);t=np.clip((v-hz)/(1-hz),0,1);col=mix(F_('#b4e6ff'),F_('#3796f4'),ss(0,.26,t));col=mix(col,F_('#0d3cb4'),ss(.24,.80,t));col=mix(col,F_('#071f66'),ss(.75,1.05,t));w_=fbm(nn(u*1.5+v*.4,v*4.6,0*u),1.,3,9);col=mix(col,F_('#cfeeff'),ss(.54,.72,w_)*ss(.04,.25,t)*ss(.95,.45,t)*.40)
        bo=mix(F_('#3a2a36'),F_('#0a0912'),ss(.05,-.75,v-hz));d=cells(nn(u*7.5,v*8.5,0*u),1.,7);g=noise(nn(u*4,v*4,0*u),1.,8);bo=mix(bo,mix(F_('#ffd08a'),F_('#a8e4ff'),ss(.45,.55,noise(nn(u*7.5,v*8.5,0*u),1.,12))),ss(.34,.12,d)*ss(.42,.62,g)*ss(.0,-.12,v-hz)*.85);col=mix(bo,col,ss(-.025,.025,v-hz))
    else: col=mix(F_('#4b3266'),F_('#150d20'),ss(-.95,.60,v));col=mix(col,F_('#8a7da6'),ss(.30,.95,v-.10*u*u)*ss(1.05,.55,r)*.30)
    q=u-v*.55;col=mix(col,o*[1.,1.,1.],(np.exp(-((q+.42)/.15)**2)*.26+np.exp(-((q+.05)/.045)**2)*.16)*ss(-.75,.25,v));col*=(1-.40*ss(.74,1.04,r))[:,None];col[U[:,0]>.05]=[.03,.03,.05];c.col[i]=col;c.rough[i]=.06
def brgroups(nm):
    """Brillen auf der Nase werfen keinen Schatten in die Textur"""
    a=list(range(len(nm)));n=[k for k in a if nm[k].endswith('_n')];b=[k for k in a if k not in n];return [(b,b)]+([(n,a)] if n else [])

def anlegen(Q,V,F,d0,d1):
    """Strähnenwege (n×k×3) an die Fläche legen: Abstand wächst von 0 über d0 bis d1 (Spitze)"""
    bv=BV(V,F);n,k,_=Q.shape;d0,d1=[np.broadcast_to(np.asarray(x,float),(n,)) for x in(d0,d1)]
    for i in range(n):
        for j in range(1,k):
            t=j/(k-1);q=bv.find_nearest(tuple(Q[i,j]))
            if q[0] is not None:
                p,m_=np.array(q[0]),np.array(q[1]);w=d0[i]+(d1[i]-d0[i])*t;s=(Q[i,j]-p)@m_
                if s>w or s<w*.5: Q[i,j]=p+m_*w
    return Q
