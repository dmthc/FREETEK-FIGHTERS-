# Körper formen, in die Ruhepose bringen, Laufzeit-Skelett (Spiel-Knochen) und Gewichte. Blender-Koordinaten (X vorn, Y links, Z oben), Meter.
import numpy as np, mh, blu
RB=mh.R.get('bones',mh.R)
def rot(axis,a):
    x,y,z=np.asarray(axis,float)/np.linalg.norm(axis);c,s=np.cos(a),np.sin(a);C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def nz(v): v=np.asarray(v,float);return v/np.linalg.norm(v)
def minrot(a,b,k=1.):
    a,b=nz(a),nz(b);c=np.cross(a,b);s=np.linalg.norm(c)
    if s<1e-8: return np.eye(3)
    return rot(c,np.arctan2(s,a@b)*k)
def g2b(p): p=np.asarray(p);return np.stack([p[...,0],-p[...,2],p[...,1]],-1)
def b2g(p): p=np.asarray(p);return np.stack([p[...,0],p[...,2],-p[...,1]],-1)
MB=list(RB.keys());MBI={k:i for i,k in enumerate(MB)}
def _bhead(v,k):
    h=RB[k]['head'];st=h['strategy']
    if st=='CUBE': return v[mh.GV[h['cube_name']]].mean(0)
    if st=='VERTEX': return v[h['vertex_index']]
    if st=='MEAN': return v[h['vertex_indices']].mean(0)
    if 'default_position' in h: return None
    raise Exception(st)
def order():
    o=[];d=set()
    def go(k):
        if k in d: return
        p=RB[k]['parent']
        if p: go(p)
        d.add(k);o.append(k)
    for k in MB: go(k)
    return o
ORD=order()
WA=mh.wmat(MB)   # alle Punkte × 163 Knochen
def repose(v,pose):
    """pose: Liste [(Knochen, 3×3 Drehung in Weltachsen)] – wirkt auf Knochen und alles darunter; LBS"""
    pd={}
    for k,Rm in pose: pd[k]=Rm@pd[k] if k in pd else Rm
    TR={}
    for k in ORD:
        p=RB[k]['parent'];A,t=(TR[p] if p else (np.eye(3),np.zeros(3)))
        if k in pd:
            h=_bhead(v,k);h2=A@h+t;A2=pd[k]@A;t=h2-A2@h;A=A2
        TR[k]=(A,t)
    out=np.zeros_like(v)
    for k in ORD:
        w=WA[:,MBI[k]];m=w>0
        if not m.any(): continue
        A,t=TR[k];out[m]+=w[m,None]*(v[m]@A.T+t)
    return out
# ---------- Laufzeit-Knochen ----------
FB=dict(root=0,torso=1,head=2,thF=3,shF=4,ftF=5,thB=6,shB=7,ftB=8,uaF=9,faF=10,hdF=11,uaB=12,faB=13,hdB=14,hair=15,cloth=16,
  pelv=17,spine=18,clF=19,clB=20,f1F=21,f2F=22,tmF=23,f1B=24,f2B=25,tmB=26,jaw=27,lidF=28,lidB=29,brF=30,brB=31,mcF=32,mcB=33,eyF=34,eyB=35,ftwF=36,ftwB=37,utwF=38,utwB=39,toF=40,toB=41,lpU=42,lpL=43)
NB=44
def rtmap():
    m={}
    def a(k,*r): m[k]=[(FB[n],w) for n,w in r]
    a('root',('pelv',1));a('spine05',('pelv',1));a('spine04',('pelv',.45),('spine',.55));a('spine03',('spine',.6),('torso',.4));a('spine02',('torso',1));a('spine01',('torso',1))
    a('neck01',('torso',.62),('head',.38));a('neck02',('head',.8),('torso',.2));a('neck03',('head',1));a('head',('head',1))
    a('jaw',('jaw',1));a('special04',('jaw',1))
    for k in('tongue00','tongue01','tongue02','tongue03','tongue04'): a(k,('jaw',1))
    a('oris05',('jaw',.0),('head',1.));a('oris06',('head',1));a('oris01',('jaw',1));a('oris02',('jaw',1));a('special01',('head',1));a('special03',('head',1))
    for s,q in(('R','F'),('L','B')):
        e='.'+s
        a('breast'+e,('torso',1));a('pelvis'+e,('pelv',.85),('th'+q,.15));a('clavicle'+e,('cl'+q,.55),('torso',.45));a('shoulder01'+e,('cl'+q,.7),('utw'+q,.3))
        a('upperarm01'+e,('utw'+q,1));a('upperarm02'+e,('ua'+q,1));a('lowerarm01'+e,('fa'+q,1));a('lowerarm02'+e,('ftw'+q,1))
        a('wrist'+e,('hd'+q,1))
        for i in range(1,5): a('metacarpal%d'%i+e,('hd'+q,1))
        a('finger1-1'+e,('tm'+q,.75),('hd'+q,.25));a('finger1-2'+e,('tm'+q,1));a('finger1-3'+e,('tm'+q,1))
        for i in range(2,6): a('finger%d-1'%i+e,('f1'+q,1));a('finger%d-2'%i+e,('f2'+q,1));a('finger%d-3'%i+e,('f2'+q,1))
        a('upperleg01'+e,('th'+q,.85),('pelv',.15));a('upperleg02'+e,('th'+q,1));a('lowerleg01'+e,('sh'+q,1));a('lowerleg02'+e,('sh'+q,1));a('foot'+e,('ft'+q,1))
        for i in range(1,6):
            for j in range(1,4):
                if 'toe%d-%d'%(i,j)+e in RB: a('toe%d-%d'%(i,j)+e,('to'+q,1))
        a('tongue05'+e,('jaw',1));a('tongue06'+e,('jaw',1));a('tongue07'+e,('jaw',1))
        a('orbicularis03'+e,('lid'+q,1));a('orbicularis04'+e,('head',1));a('special05'+e,('head',1));a('special06'+e,('head',1));a('eye'+e,('ey'+q,1))
        a('oculi01'+e,('br'+q,1));a('oculi02'+e,('br'+q,.6),('head',.4));a('temporalis01'+e,('head',1));a('temporalis02'+e,('head',1))
        a('risorius02'+e,('mc'+q,.4),('head',.4),('jaw',.2));a('risorius03'+e,('mc'+q,.9),('head',.1))
        a('oris03'+e,('mc'+q,.35),('head',.65));a('oris04'+e,('head',1.));a('oris06'+e,('mc'+q,.6),('jaw',.4));a('oris07'+e,('mc'+q,.35),('jaw',.65))
        for i,w in((2,0),(3,0),(4,.2),(5,.35),(6,.0)): a('levator%02d'%i+e,('mc'+q,w),('head',1-w))
    return m
_M=rtmap();RTM=np.zeros((len(MB),NB),np.float32)
for k in MB:
    if k not in _M: print('ohne Zuordnung',k);RTM[MBI[k],2]=1;continue
    for b,w in _M[k]: RTM[MBI[k],b]+=w
WRT=WA@RTM    # Punkte × Laufzeitknochen
def _smile():
    """Mundwinkel-Knochen: weiche Zone um den Mundwinkel (Lippen und Wange) statt der schmalen Originalgewichte, damit ein Lächeln die Lippen wirklich zieht"""
    C=mh.V0;ax=np.abs(C[:,0]);g=np.exp(-((ax-.285)/.165)**2-((C[:,1]-6.63)/.185)**2);z=np.clip((C[:,2]-.70)/.35,0,1);g=g*z*z*(3-2*z);on=np.zeros(len(C),bool);on[mh.GV['body']]=True;g=np.where(on,g,0)
    for q,s in(('F',-1),('B',1)): k=np.where(C[:,0]*s>0,g,g*0);WRT[:]=WRT*(1-k)[:,None];WRT[:,FB['mc'+q]]+=k
_smile()
def _lips():
    """eigene Knochen für Ober- und Unterlippe (Zähne zeigen, runder offener Mund)"""
    C=mh.V0;ax=np.abs(C[:,0]);y=C[:,1]-6.612;lx=np.clip(1-(ax/.285)**np.where(y>0,3.0,2.3),0,1);wj=(WA@RTM)[:,FB['jaw']];up=np.where(np.abs(y)<.07,wj<.5,y>0);z=np.clip((C[:,2]-1.16)/.16,0,1);z=z*z*(3-2*z);on=np.zeros(len(C),bool);on[mh.GV['body']]=True
    for b,s,w in(('lpU',1,.115),('lpL',-1,.120)): d=np.abs(y);k=np.where(on&(up==(s>0)),np.exp(-(np.maximum(d-.035,0)/w)**2),0)*lx*z;WRT[:]=WRT*(1-k)[:,None];WRT[:,FB[b]]+=k
_lips()
def top4(W):
    W=np.asarray(W);i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);w=np.maximum(w,0);w/=np.maximum(w.sum(1,keepdims=True),1e-9);return i.astype(np.uint8),w
def lipseal(v):
    """Lippen der Ruhepose sauber schließen (Rand Lippe/Mundhöhle oben und unten zusammenführen)"""
    from head import MLINE
    from scipy.spatial import cKDTree
    c=mh.V0[MLINE];x=c[:,0];o=np.argsort(x);l,r=o[0],o[-1];yl=c[l,1]+(c[r,1]-c[l,1])*(x-x[l])/(x[r]-x[l]);up=c[:,1]>yl+1e-4;lo=c[:,1]<yl-1e-4;out=v.copy();D=np.zeros((len(MLINE),3))
    def ip(m,q): i=np.nonzero(m)[0];i=np.r_[l,i[np.argsort(x[i])],r];return np.stack([np.interp(q,x[i],v[MLINE[i]][:,k]) for k in range(3)],1)
    U=ip(up,x);L=ip(lo,x);M_=(U+L)/2;D[up]=(M_-U)[up];D[lo]=(M_-L)[lo];D[:,0]=0;D[up,1]-=.004;D[lo,1]+=.004
    d,i=cKDTree(c).query(mh.V0);w=np.exp(-(d/.075)**2)*(d<.2);return out+D[i]*w[:,None]
import os
KF=dict(np.load(os.path.dirname(os.path.abspath(__file__))+'/kopfform.npz'))
def kopfform(mac,keep,f):
    """eigene Kopfform (Versatz je Punkt gegenüber dem Grundkörper), Rumpfregler bleiben unterhalb des Kiefers erhalten"""
    B0=mh.shape(mac,{});v=mh.shape(mac,mh.both(keep));t=np.clip((6.20-mh.V0[:,1])/.40,0,1);t=t*t*(3-2*t);v=B0+(v-B0)*t[:,None];i=KF[f+'_i'].astype(int);v[i]+=KF[f+'_d'];return v
class Body:
    """mac/det: Form; Hm: Körpergröße in m (barfuß); H: Spiel-Einheiten inkl. Schuh; sole: Sohlendicke (m); heel: Absatzwinkel"""
    def __init__(s,mac,det=None,Hm=1.8,H=84,sole=.025,heel=0.,arm=dict(fwd=.42,out=.36,down=.83,ff=.64,fo=.14,fd=.75),post=None,face=None,kopf=None):
        s.mac,s.det,s.Hm,s.H,s.sole,s.heel=mac,det,Hm,H,sole,heel
        def sh(d):
            v=mh.shape(mac,mh.both(d))
            if post: v=post(v)
            return blu.m2b(lipseal(v))
        def shk(keep):
            v=kopfform(mac,keep,kopf)
            if post: v=post(v)
            return blu.m2b(v if KF[kopf+'_offen'] else lipseal(v))
        s.neu=bool(kopf);s.kopf=kopf;P=sh(det or {});b=mh.GV['body'];h=P[b,2].max()-P[b,2].min()
        if face or kopf:   # anderes Gesicht auf demselben Körper: Maßstab und Rumpf vom alten Kopf behalten, damit die Kleidung passt
            keep={k:v_ for k,v_ in (det or {}).items() if k.split('/')[0] in('stomach','neck','torso','hip','breast')};P0=P;P=shk(keep) if kopf else sh(dict(face,**keep));z0=P0[b,2].min();P=P*(Hm/h);P[:,2]-=z0*(Hm/h)
        else: P=P*(Hm/h);P[:,2]-=P[b,2].min()
        s.V0=P.copy();s.k=Hm/h
        s.J0=s._j(P)
        # Arme: Zielrichtungen
        pose=[]
        for sd,q,sg in(('R','F',-1),('L','B',1)):
            J=s.J0;up=nz(J['el'+q]-J['sh'+q]);fo=nz(J['wr'+q]-J['el'+q]);T1=nz([arm['fwd'],sg*arm['out'],-arm['down']]);T2=nz([arm['ff'],sg*arm['fo'],-arm['fd']])
            Rs=minrot(up,T1);e='.'+sd
            R1=minrot(up,T1,.12);R2=minrot(R1@up,T1,.3);R3=minrot(R2@R1@up,T1)
            pose+=[('clavicle'+e,R1),('shoulder01'+e,R2),('upperarm01'+e,R3)]
            f2=R3@R2@R1@fo;pose+=[('lowerarm01'+e,minrot(f2,T2))]
            # Finger zusammen (Spreizung raus), leicht gekrümmt; Daumen näher an die Hand
            Rt=minrot(f2,T2)@R3@R2@R1;j=lambda n:P[mh.GV['joint-%s-finger-%s'%('r' if sd=='R' else 'l',n)]].mean(0);d={i:nz(j('%d-3'%i)-j('%d-1'%i)) for i in(2,3,4,5)};m_=nz(d[3]*1.2+d[4]+d[2]*.6+d[5]*.6)
            for i in(2,3,4,5): t=nz(m_*.88+d[i]*.12);pose+=[('finger%d-1'%i+e,Rt@minrot(d[i],t)@Rt.T)]
            dt=nz(j('1-4')-j('1-2'));pose+=[('finger1-2'+e,Rt@minrot(dt,nz(dt*.62+m_*.38))@Rt.T)]
            if heel:
                pose+=[('foot'+e,rot([0,1,0],heel))]
                for i in range(1,6): pose+=[('toe%d-1'%i+e,rot([0,1,0],-heel*1.02))]
        P=repose(P,pose);s.pose=pose
        zmin=P[b,2].min();P[:,2]-=zmin;P[:,2]+=sole
        s.V=P;s.J=s._j(P);s.W=WRT
        s.u=H/(P[b,2].max())      # Einheiten je Meter
        s.frames()
    def _j(s,P):
        j=lambda n:P[mh.GV['joint-'+n]].mean(0);J={}
        for sd,q in(('r','F'),('l','B')):
            J['sh'+q]=j(sd+'-shoulder');J['el'+q]=j(sd+'-elbow');J['wr'+q]=j(sd+'-hand');J['hip'+q]=j(sd+'-upper-leg');J['kn'+q]=j(sd+'-knee');J['an'+q]=j(sd+'-ankle')
            J['cl'+q]=j(sd+'-clavicle');J['k1'+q]=np.mean([j(sd+'-finger-%d-1'%i) for i in(2,3,4,5)],0);J['k2'+q]=np.mean([j(sd+'-finger-%d-2'%i) for i in(2,3,4,5)],0);J['k3'+q]=np.mean([j(sd+'-finger-%d-4'%i) for i in(2,3,4,5)],0)
            J['ki'+q]=j(sd+'-finger-2-1');J['kp'+q]=j(sd+'-finger-5-1');J['tm'+q]=j(sd+'-finger-1-1');J['tm2'+q]=j(sd+'-finger-1-3');J['ey'+q]=j(sd+'-eye');J['to'+q]=np.mean([j(sd+'-toe-%d-1'%i) for i in(1,2,3,4)],0)
        J['hip']=(J['hipF']+J['hipB'])/2;J['neck']=j('neck');J['head']=j('head');J['jaw']=j('jaw');J['top']=j('head-2');J['mid']=j('spine-3');J['mouth']=j('mouth')
        return J
    def frames(s):
        """Ruhelage je Laufzeitknochen: Ursprung + Achsen (Spalten = lokale X,Y,Z in Blender-Welt). Lokale Achsen wie im Spiel: X vorn, −Y entlang des Glieds, Z rechts"""
        J=s.J;Rt=np.array([0.,-1,0]);B=[None]*NB
        def fr(o,y,zref):
            y=nz(y);z=nz(np.asarray(zref)-y*(np.asarray(zref)@y));x=np.cross(y,z);return(np.asarray(o,float),np.stack([x,y,z],1))
        I=np.stack([[1,0,0],[0,0,1],[0,-1,0]],1).astype(float)   # lokale Achsen aufrecht: X vorn, Y oben, Z rechts
        B[0]=(np.zeros(3),I);tor=fr(J['hip'],J['neck']-J['hip'],Rt);B[1]=tor
        hd=fr(J['neck'],[0,0,1],Rt);B[2]=hd;B[15]=hd;B[16]=tor;B[17]=(J['hip'],I);B[18]=(J['mid'],tor[1])
        for q in'FB':
            hp,kn,an=J['hip'+q],J['kn'+q],J['an'+q]
            th=fr(hp,hp-kn,Rt);sh=fr(kn,kn-an,Rt);c,sn=np.cos(s.heel),np.sin(s.heel)
            # Fuß: im Spiel um −heel um Z gedreht
            Rz=lambda a:np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1]])
            ft=(an,I@Rz(-s.heel));B[FB['th'+q]]=th;B[FB['sh'+q]]=sh;B[FB['ft'+q]]=ft;B[FB['to'+q]]=(J['to'+q],I)
            a,e,w=J['sh'+q],J['el'+q],J['wr'+q];ud=nz(e-a);fd=nz(w-e);z=np.cross(ud,fd);z=nz(z)
            if z@Rt<0: print('Achse gedreht',q)
            ua=fr(a,-ud,z);fa=fr(e,-fd,z);B[FB['ua'+q]]=ua;B[FB['fa'+q]]=fa
            # Hand: Y entlang Handgelenk→Knöchel, X zur Daumenseite (Zeigefinger-Knöchel minus kleiner Finger)
            hy=nz(w-J['k1'+q]);hx=J['ki'+q]-J['kp'+q];hx=nz(hx-hy*(hx@hy));hz=np.cross(hx,hy);H=np.stack([hx,hy,hz],1);B[FB['hd'+q]]=(w,H)
            # Verdrehung Unterarm→Hand halb auf den Zwischenknochen
            tw=np.arctan2(H[:,0]@fa[1][:,2],H[:,0]@fa[1][:,0]);s.tw=getattr(s,'tw',{});s.tw[q]=float(tw)
            Ry=lambda a:np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
            B[FB['ftw'+q]]=(e,fa[1]@Ry(-tw*.55))
            # Oberarm: verdrehungsfreier Rahmen (kleinste Drehung aus der hängenden Lage) → oberer Zwischenknochen halbe Verdrehung
            R0=minrot([0,0,-1],ud);F0=R0@I;t2=np.arctan2(ua[1][:,0]@F0[:,2],ua[1][:,0]@F0[:,0]);s.tu=getattr(s,'tu',{});s.tu[q]=float(t2)
            B[FB['utw'+q]]=(a,F0@Ry(-t2*.35))
            B[FB['cl'+q]]=(J['cl'+q],tor[1])
            B[FB['f1'+q]]=(J['k1'+q],H);B[FB['f2'+q]]=(J['k2'+q],H);B[FB['tm'+q]]=(J['tm'+q],H)
            B[FB['lid'+q]]=(J['ey'+q],hd[1]);B[FB['ey'+q]]=(J['ey'+q],hd[1]);B[FB['br'+q]]=(J['ey'+q]+np.array([0,0,.02]),hd[1])
            B[FB['mc'+q]]=(J['mouth']+np.array([.0,(-.02 if q=='F' else .02),0]),hd[1])
        B[FB['lpU']]=(J['mouth'],hd[1]);B[FB['lpL']]=(J['mouth'],hd[1])
        B[FB['jaw']]=(J['mouth']*[0,1,1]+np.array([J['neck'][0]+.02,0,.005]),hd[1])
        s.B=B
    def mats(s):
        """4×4 Ruhelagen in Spielkoordinaten (Einheiten), Ursprung: Hüfte bei x=0"""
        out=np.zeros((NB,4,4));A=np.array([[1.,0,0],[0,0,1],[0,-1,0]])
        x0=s.J['hip'][0]
        for i,(o,R) in enumerate(s.B):
            M=np.eye(4);M[:3,:3]=A@R;M[:3,3]=b2g(o-(np.array([x0,0,0]) if i else 0))*s.u;out[i]=M
        return out
    def togame(s,V): return b2g(np.asarray(V)-np.array([s.J['hip'][0],0,0]))*s.u
    def prop(s):
        J=s.J;u=s.u;B=s.B;T=B[1];L=lambda p:T[1].T@(p-T[0])*u
        o={};o['torso']=float(np.linalg.norm(J['neck']-J['hip'])*u);o['hipY']=-float(J['hip'][2]*u)
        for q,n in(('F','shF'),('B','shB')): p=L(J['sh'+q]);o[n]=[float(p[0]),float(p[1])];o['sz'+q]=abs(float(p[2]))
        o['hipF']=[0,0];o['hipB']=[0,0];o['hz']=float(np.linalg.norm(J['hipF']-J['hipB'])/2*u)
        o['thigh']=float(np.linalg.norm(J['hipF']-J['knF'])*u);o['shin']=float(np.linalg.norm(J['knF']-J['anF'])*u);o['uarm']=float(np.linalg.norm(J['shF']-J['elF'])*u);o['farm']=float(np.linalg.norm(J['elF']-J['wrF'])*u)
        o['ank']=float(J['anF'][2]*u);o['headTop']=float((s.V[mh.GV['body'],2].max()-J['neck'][2])*u);o['toeL']=float((s.V[mh.GV['body'],0].max()-J['anF'][0])*u);o['u']=s.u
        return o
