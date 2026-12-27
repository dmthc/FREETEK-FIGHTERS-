# Bullen-Baukasten: Uniform (simuliert), Weste, Koppel, Stiefel und wechselbare Kopfbedeckungen/Ausrüstung. Stoffe in Zonen sind neutral grau bemalt (Farbe kommt im Spiel je Land)
import numpy as np,mh,rig,blu,mt,garm,shoe,wear,head,build,fig,paint
from kit import *
from jk import legband,armband,mirpart,wlike,looptube,domes
from scipy.ndimage import gaussian_filter as gf
Z=dict(uni=1,pants=2,vest=3,refl=4,helm=5,cap=6,band=7,visor=8,skin=9)
GR='#808080'
def ip(f,x,y): return np.interp(np.abs(((f+np.pi)%(2*np.pi))-np.pi),x,y)
def radial(bv,c,z,f,d0=.6):
    o=[]
    for a in f:
        d=np.array([np.cos(a),np.sin(a),0]);q=bv.ray_cast((c[0]+d[0]*d0,c[1]+d[1]*d0,z),(-d[0],-d[1],0));o.append(d0-q[3] if q[0] is not None else np.nan)
    o=np.array(o);i=np.isnan(o);o[i]=np.interp(np.nonzero(i)[0],np.nonzero(~i)[0],o[~i]) if i.any() and (~i).any() else o[i];return o
def ringloft(rows,c,W='head',caps=(False,True),n=None):
    """rows: Liste (r(phi)-Feld, z-Feld) → Drehkörper mit freier Kontur; Attribute s (Länge), fi (cos,sin), row"""
    f=np.arange(len(rows[0][0]))/len(rows[0][0])*2*np.pi;R=[np.stack([c[0]+np.cos(f)*r,c[1]+np.sin(f)*r,np.broadcast_to(z,f.shape)],1) for r,z in rows];m=shoe.loft(R,True,*caps);nc=len(f);k=len(R)
    G=np.array(R);s=np.concatenate([np.zeros((1,nc)),np.cumsum(np.linalg.norm(np.diff(G,axis=0),axis=2),0)],0);ex=len(m.V)-nc*k;A={'s':s.ravel(),'row':np.repeat(np.arange(k),nc).astype(float),'fx':np.tile(np.cos(f),k),'fy':np.tile(np.sin(f),k)}
    for a,v in A.items(): m.A[a]=np.r_[v,np.full(ex,v[-nc:].mean())][:,None]
    ce=np.array([c[0],c[1],np.mean([np.mean(z) for r,z in rows])]);N=m.normals()
    if ((m.V-ce)*N).sum()<0: m.F=[q[::-1] for q in m.F]
    m.seam={(j*nc,(j+1)*nc) for j in range(k-1)};head.solid(m,W);return m
def dome(b,hd,c,rim,off,nphi=48,nth=11,sm=4.,lip=.010,lipin=.012,top=.0,back=0.,gap=.011):
    """Helmschale: rim(phi) Randhöhe über c, off(phi,u) Abstand; mit umgeschlagener Kante. → Netz mit Attributen fx,fy,s,row"""
    th0=lambda f:np.arctan2(rim(f),.095);f,T,R=headgrid(b,hd,c,nphi,nth,th0,sm);_,_,Rr=headgrid(b,hd,c,nphi,nth,th0,.35);u=(T-T[:,:1])/(np.pi/2-T[:,:1]);O=off(f[:,None],u);RR=np.maximum(R+O,Rr+gap);RR=gf(np.concatenate([RR[-6:],RR,RR[:6]]),(.8,.6),mode='nearest')[6:-6];RR[:,-1]=RR[:,-1].mean();D=np.stack([np.cos(f)[:,None]*np.cos(T),np.sin(f)[:,None]*np.cos(T),np.sin(T)],2);G=c+D*RR[:,:,None]
    inn=c+D[:,0]*(RR[:,0]-lipin)[:,None]+[0,0,.004];rows=[inn]+[G[:,j] for j in range(nth)];V=np.concatenate(rows);n=nphi;k=len(rows);tp=G[:,-1].mean(0)+[0,0,top];V=np.concatenate([V,tp[None]]);F=[[j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i] for j in range(k-1) for i in range(n)]+[[(k-1)*n+i,(k-1)*n+(i+1)%n,k*n] for i in range(n)]
    s=np.concatenate([np.zeros((1,n)),np.cumsum(np.linalg.norm(np.diff(np.array(rows),axis=0),axis=2),0)],0);A={'fx':np.r_[np.tile(np.cos(f),k),0],'fy':np.r_[np.tile(np.sin(f),k),0],'s':np.r_[s.ravel(),s[-1].mean()+.02],'row':np.r_[np.repeat(np.arange(k),n).astype(float),k]};m=mt.M(V,F,{a:np.asarray(v,float)[:,None] for a,v in A.items()});N=m.normals()
    if ((m.V-c)*N).sum()<0: m.F=[q[::-1] for q in m.F]
    q0=n//2;m.seam={(j*n+q0,(j+1)*n+q0) for j in range(k-1)}|{((k-1)*n+q0,k*n)};
    for g in(n//6,n-n//6): m.seam|={(j*n+g,(j+1)*n+g) for j in range(k//2,k-1)}|{((k-1)*n+g,k*n)}
    head.solid(m,'head');return m,(f,T,RR)
def plate(P0,P1,W='head',th=.0028):
    """dünne Platte aus Punktgitter P0 (n×m×3) mit Rückseite im Abstand th nach innen (Normalen)"""
    n,m,_=P0.shape;V=P0.reshape(-1,3);F=[[i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1] for i in range(n-1) for j in range(m-1)];x=mt.M(V,F,{});N=x.normals()
    if ((V-P1)*N).sum()<0: x.F=[q[::-1] for q in x.F];N=-N
    U=np.stack(np.meshgrid(np.arange(n)/(n-1),np.arange(m)/(m-1),indexing='ij'),-1).reshape(-1,2);x.A['pu']=U;o=len(V);V2=np.r_[V,V-N*th];F2=x.F+[[a+o for a in q[::-1]] for q in x.F];L=[i*m for i in range(n)]+[(n-1)*m+j for j in range(1,m)]+[i*m+m-1 for i in range(n-2,-1,-1)]+[j for j in range(m-2,0,-1)];q=len(L)
    e=[[L[k],L[(k+1)%q],L[(k+1)%q]+o,L[k]+o] for k in range(q)];y=mt.M(V2,F2+e,{'pu':np.r_[U,U]});nn=np.cross(V2[e[0][1]]-V2[e[0][0]],V2[e[0][2]]-V2[e[0][0]]);cc=V.mean(0)
    if nn@(V2[e[0][0]]-cc)<0: y.F=F2+[a[::-1] for a in e]
    s0=[(min(a,b_),max(a,b_)) for a,b_ in zip(L,L[1:]+L[:1])];y.seam=set(s0)|{(a+o,b_+o) for a,b_ in s0};
    if W: head.solid(y,W)
    return y
# ---------- Kopfbedeckungen ----------
def cap_base(b,hd,nphi=40):
    H=b.J['eyF'][2];c=np.array([b.J['neck'][0]+.012,0,H+.050]);f=np.arange(nphi)/nphi*2*np.pi;bv=BV(hd.V,hd.F);r=lambda dz:gf(radial(bv,c,H+dz,f),1.2,mode='wrap');return H,c,f,r
def servicecap(b,hd,k=1.):
    """Tellermütze: Band, ausgestellter Teller, Schirm, Kordel, Abzeichen"""
    H,c,f,r=cap_base(b,hd);r0=np.maximum(r(.045),r(.060))+.0045;fr=.5+.5*np.cos(f);z0=H+.036+.010*(1-fr);zb=z0+.036;pp=[]
    ba=ringloft([(r0-.006,z0+.004),(r0,z0),(r0+.0008,z0+.012),(r0+.0008,zb-.004),(r0-.001,zb)],c,caps=(False,False));pp.append(P('k_cap_band',ba,garm.unwrap(ba),0,ba.A['W'],(420,150,44),.9,zone=Z['band']))
    R1=r0+.020+.012*fr;zt=zb+.028+.022*fr;T=lambda t:zt+.004*(1-t)*0
    te=ringloft([(r0-.004,zb-.003),(r0+.003,zb+.003),(r0+.012+.006*fr,zb+.012+.006*fr),(R1-.002,zt-.010),(R1+.002,zt-.002),(R1-.001,zt+.004),(R1*.90,zt+.0065),(R1*.66,zt*.0+zt.mean()*.35+zt*.65+.006),(R1*.34,zt.mean()*.7+zt*.3+.006),(R1*.10,np.full(len(f),zt.mean()+.006))],c,caps=(False,True));pp.append(P('k_cap_top',te,garm.unwrap(te),0,te.A['W'],(1000,340,90),.95,zone=Z['cap']))
    # Schirm
    a=np.linspace(-1.12,1.12,21);t=np.linspace(0,1,5);G=np.zeros((21,5,3));rb=np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[r0,r0[0]]);zz=np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[z0,z0[0]])
    for j,q in enumerate(t): e=.056*np.cos(a/1.12*np.pi/2)**.55;G[:,j]=np.stack([c[0]+np.cos(a)*(rb+.001)+e*q,c[1]+np.sin(a)*(rb+.001)*(1+.04*q),zz+.006-.030*q**1.25-.006*(1-np.cos(a))*q],1)
    vi=plate(G,c+[0,0,.2],th=.0024);pp.append(P('k_cap_brim',vi,garm.unwrap(vi),3,vi.A['W'],(300,110,34),.8))
    # Kordel + Abzeichen
    aa=np.linspace(-1.2,1.2,25);rr=np.interp(aa%(2*np.pi),np.r_[f,2*np.pi],np.r_[r0,r0[0]])+.0035;zq=np.interp(aa%(2*np.pi),np.r_[f,2*np.pi],np.r_[z0,z0[0]])+.007;kd=head.solid(head.tubeuv(np.stack([c[0]+np.cos(aa)*rr,c[1]+np.sin(aa)*rr,zq],1),.0026,6),'head');pp.append(P('k_cap_cord',kd,head.fuv(kd),4,kd.A['W'],(200,70,20),.5,N=kd.A['N']))
    pp.append(badgep(b,'k_cap_badge',np.array([c[0]+r0[0]+.0125,0,zb[0]+.012]),rig.nz([1,0,.10]),.0165));return pp
def badgep(b,name,o,n,s,W='head'):
    """gewölbtes Wappen (Schild) mit Stern-Relief über die Bemalung"""
    up=rig.nz(np.array([0,0,1.])-n*n[2]);x=np.cross(up,n);a=np.linspace(0,2*np.pi,20,endpoint=False);sh=np.stack([np.sin(a)*(.86+.10*np.cos(2*a)),np.cos(a)*(1.02-.10*np.cos(a)**2)-.06*np.maximum(-np.cos(a),0)],1);V=[o+n*.0040];F=[]
    for r,h in((.55,.0036),(.92,.0016),(1.,-.002)): V+=[o+n*h+(x*p[0]+up*p[1])*s*r for p in sh]
    F=[[0,1+i,1+(i+1)%20] for i in range(20)]+[[1+20*j+i,1+20*(j+1)+i,1+20*(j+1)+(i+1)%20,1+20*j+(i+1)%20] for j in range(2) for i in range(20)];m=mt.M(np.array(V),F,{});N=m.normals()
    if N[0]@n<0: m.F=[q[::-1] for q in m.F]
    m.A['bu']=np.stack([((m.V-o)@x)/s,((m.V-o)@up)/s],1);head.solid(m,W);u=[m.V[q]@np.stack([x,up],1) for q in m.F];return P(name,m,u,4,m.A['W'],(110,50,16),1.6)
def kepi(b,hd):
    H,c,f,r=cap_base(b,hd);r0=np.maximum(r(.045),r(.060))+.0045;fr=.5+.5*np.cos(f);z0=H+.034+.008*(1-fr);pp=[]
    ko=ringloft([(r0-.006,z0+.004),(r0,z0),(r0+.0006,z0+.020),(r0*.99,z0+.050),(r0*.965,z0+.078+.004*(1-fr)),(r0*.955,z0+.084),(r0*.90,z0+.0855),(r0*.5,z0*0+(z0+.084).mean()),(r0*.12,z0*0+(z0+.0835).mean())],c,caps=(False,True));pp.append(P('k_kepi_top',ko,garm.unwrap(ko),0,ko.A['W'],(900,300,80),.95,zone=Z['cap']))
    for i,(h,w,e) in enumerate(((.004,.013,.0014),(.071,.0055,.0012))):
        rr=np.interp(h+w/2,[0,.02,.05,.078],[1,1.004,.99,.965])*r0+e;ba=ringloft([(rr-.002,z0+h),(rr+.0004,z0+h+.0012),(rr+.0004-(.002 if i else 0),z0+h+w-.001),(rr-.004,z0+h+w)],c,caps=(False,False));pp.append(P('k_kepi_band%d'%i,ba,garm.unwrap(ba),0,ba.A['W'],(300,110,34),.6,zone=Z['band']))
    a=np.linspace(-1.05,1.05,19);G=np.zeros((19,5,3));rb=np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[r0,r0[0]]);zz=np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[z0,z0[0]])
    for j,q in enumerate(np.linspace(0,1,5)): e=.052*np.cos(a/1.05*np.pi/2)**.6;G[:,j]=np.stack([c[0]+np.cos(a)*(rb+.001)+e*q,c[1]+np.sin(a)*(rb+.001),zz+.004-.022*q**1.2-.006*(1-np.cos(a))*q],1)
    vi=plate(G,c+[0,0,.2],th=.0024);pp.append(P('k_kepi_brim',vi,garm.unwrap(vi),3,vi.A['W'],(280,100,30),.8));pp.append(badgep(b,'k_kepi_badge',np.array([c[0]+r0[0]*.985+.002,0,z0[0]+.045]),rig.nz([1,0,.05]),.0155));return pp
def riot(b,hd):
    """Einsatzhelm mit Nackenschutz und verspiegeltem Visier"""
    H=b.J['eyF'][2];c=np.array([b.J['neck'][0]+.014,0,H+.012]);rim=lambda f:ip(f,[0,.75,1.05,1.45,2.2,3.15],[.046,.044,-.012,-.066,-.082,-.086]);of=lambda f,u:.021+.010*np.sin(np.clip(u,0,1)*np.pi/2)+.012*np.clip(-np.cos(f),0,1)*(1-u)**2+.004*np.clip(np.abs(np.sin(f)),0,1)*(1-u);pp=[]
    m,(f,T,R)=dome(b,hd,c,rim,of,52,12,5.,lipin=.014);pp.append(P('k_helm_shell',m,garm.unwrap(m),3,m.A['W'],(1100,380,110),1.,zone=Z['helm']))
    # Kantengummi
    i0=np.arange(52);e=np.array([c+np.array([np.cos(f[i])*np.cos(T[i,0]),np.sin(f[i])*np.cos(T[i,0]),np.sin(T[i,0])])*(R[i,0]-.003) for i in i0]);t=head.solid(head.tubeuv(e,.0052,6,closed=True),'head');pp.append(P('k_helm_edge',t,head.fuv(t),0,t.A['W'],(420,140,40),.5,N=t.A['N']))
    # Visier: gewölbte Scheibe
    a=np.linspace(-1.32,1.32,23);h=np.linspace(.060,-.092,9);G=np.zeros((23,9,3))
    for j,z in enumerate(h): t_=j/8;rx=.150+.040*np.sin(min(1,t_*1.35)*np.pi/2)**1.3-.004*t_;ry=.114+.008*np.sin(t_*np.pi*.6);zz=c[2]+z+.030*(1-np.cos(a))*(t_**1.5)*1.1-.006*(1-np.cos(a))*(1-t_);G[:,j]=np.stack([c[0]+np.cos(a)*rx+.004,c[1]+np.sin(a)*ry,zz],1)
    vz=plate(G,c,th=.0030);pp.append(P('k_helm_visor',vz,garm.unwrap(vz),5,vz.A['W'],(560,200,60),1.,zone=Z['visor']))
    sc=[]
    for s in(-1,1): sc.append(head.lathe([(0,.010),(.010,.0095),(.015,.006),(.016,0),(.016,-.012)][::-1],14,(c[0]+.030,s*.1185,c[2]+.048),(0,s,0),(1,0,0)))
    sc=head.solid(head.jn(*sc),'head');pp.append(P('k_helm_bolt',sc,head.fuv(sc),3,sc.A['W'],(200,70,20),.6,N=sc.A['N']));a=np.linspace(-1.30,1.30,17);st=head.solid(head.tubeuv(np.stack([c[0]+np.cos(a)*.1530+.004,np.sin(a)*.1170,c[2]+.061-.006*(1-np.cos(a))],1),.0062,shape=[(-.5,-.8),(.5,-.8),(.5,.8),(-.5,.8)],up=np.tile([0,0,1.],(17,1))),'head');pp.append(P('k_helm_bar',st,head.fuv(st),3,st.A['W'],(200,80,20),.6,N=st.A['N']));return pp
def ballistic(b,hd,name='k_gren'):
    """Gefechtshelm ohne Visier"""
    H=b.J['eyF'][2];c=np.array([b.J['neck'][0]+.014,0,H+.012]);rim=lambda f:ip(f,[0,.7,1.0,1.4,1.9,2.5,3.15],[.038,.036,.022,-.022,-.030,-.040,-.044]);of=lambda f,u:.017+.008*np.sin(np.clip(u,0,1)*np.pi/2)+.007*(1-u)**4
    m,(f,T,R)=dome(b,hd,c,rim,of,48,11,5.,lipin=.012);pp=[P(name+'_helm',m,garm.unwrap(m),3,m.A['W'],(860,300,90),1.,zone=Z['helm'])]
    e=np.array([c+np.array([np.cos(f[i])*np.cos(T[i,0]),np.sin(f[i])*np.cos(T[i,0]),np.sin(T[i,0])])*(R[i,0]-.003) for i in range(48)]);t=head.solid(head.tubeuv(e,.0045,6,closed=True),'head');pp.append(P(name+'_edge',t,head.fuv(t),0,t.A['W'],(360,120,36),.5,N=t.A['N']));return pp
def ridecap(b,hd):
    H=b.J['eyF'][2];c=np.array([b.J['neck'][0]+.012,0,H+.012]);rim=lambda f:ip(f,[0,.8,1.3,1.8,3.15],[.040,.036,.006,.000,-.018]);of=lambda f,u:.013+.012*np.sin(np.clip(u,0,1)*np.pi/2)
    m,(f,T,R)=dome(b,hd,c,rim,of,44,10,5.);pp=[P('k_ride_helm',m,garm.unwrap(m),0,m.A['W'],(760,260,80),.9,zone=Z['helm'])];a=np.linspace(-1.0,1.0,17);G=np.zeros((17,5,3));rb=np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[R[:,0]*np.cos(T[:,0]),R[0,0]*np.cos(T[0,0])]);zz=c[2]+np.interp(a%(2*np.pi),np.r_[f,2*np.pi],np.r_[R[:,0]*np.sin(T[:,0]),R[0,0]*np.sin(T[0,0])])
    for j,q in enumerate(np.linspace(0,1,5)): e=.048*np.cos(a/1.0*np.pi/2)**.6;G[:,j]=np.stack([c[0]+np.cos(a)*(rb-.002)+e*q,np.sin(a)*(rb-.002),zz+.006-.018*q**1.2],1)
    vi=plate(G,c+[0,0,.2],th=.004);pp.append(P('k_ride_brim',vi,garm.unwrap(vi),0,vi.A['W'],(260,90,28),.7,zone=Z['helm']))
    r=[]
    for s in(-1,1): t=np.linspace(0,1,8);r.append(head.tubeuv(np.stack([c[0]+.018+.030*t,s*(.088-.050*t**1.6),c[2]-.004-.118*t],1),.0050,shape=[(-1,-.3),(1,-.3),(1,.3),(-1,.3)],up=np.tile([0,s*1.,.2],(8,1))))
    st=head.solid(head.jn(*r),'head');pp.append(P('k_ride_strap',st,head.fuv(st),3,st.A['W'],(120,50,14),.5,N=st.A['N']));return pp
def gasmask(b,hd):
    """Gummimaske über dem Gesicht, zwei runde Gläser, Filter"""
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];x,y,z=C.T;g=np.minimum(np.minimum(y-6.28,7.70-.10*np.abs(x)-y),np.minimum(.74-np.abs(x),z-(.62-.25*ss(6.9,6.4,y))));m=mt.cut(m,g,keep=1);L=m.boundary();lk=np.zeros(len(m.V));V=m.V+rig.nz(np.array([1.,0,0]))*0
    N=m.A['N']/np.linalg.norm(m.A['N'],axis=1,keepdims=True);V0_=V.copy();V=mt.lap(m,V,.5,130,lock=lk);N=m.normals(V);t_=((V0_-V)*N).sum(1);V=V+N*(np.minimum(np.maximum(t_,0),.016)+.0085)[:,None];V=mt.lap(m,V,.5,14);x,y,z=m.A['C'].T;big=max(L,key=len);d=np.sqrt(((V[:,None]-V[big][None])**2).sum(2)).min(1);V=V-m.normals(V)*(smoothstep(.010,0,d)*.007)[:,None];m.V=V;uk=hd.uvk;p=P('k_mask_face',m,head.fuv(m),0,m.A['W'],(1300,460,130),1.);p.uvk=uk;pp=[p];bv=BV(V,m.F);gl=[];ri=[];e=[]
    for q,s in(('F',-1),('B',1)):
        ey=b.J['ey'+q];h=bv.ray_cast((ey[0]+.3,ey[1]*1.06,ey[2]-.002),(-1,0,0));o=np.array(h[0]) if h[0] is not None else ey+[.03,0,0];ax=rig.nz([1,s*.34,-.04]);o=o-ax*.004;ri.append(head.lathe([(.034,-.012),(.036,-.002),(.035,.006),(.031,.0085),(.0285,.006)],22,o,ax,(0,0,1)));gl.append(head.lathe([(0,.0095),(.010,.0092),(.020,.0080),(.0288,.0050)][::-1],22,o,ax,(0,0,1)))
    r=head.solid(head.jn(*ri),'head');pp.append(P('k_mask_rim',r,head.fuv(r),3,r.A['W'],(420,150,44),.8,N=r.A['N']));r=head.solid(head.jn(*gl),'head');pp.append(P('k_mask_glas',r,head.fuv(r),5,r.A['W'],(260,90,30),1.,N=r.A['N'],zone=Z['visor']))
    h=bv.ray_cast((b.J['eyF'][0]+.4,-.022,b.J['eyF'][2]-.084),(-1,0,0));o=np.array(h[0]);ax=rig.nz([.86,-.36,-.32]);qx=max(m.V[(np.abs(m.V[:,1])<.012)&(np.abs(m.V[:,2]-b.J['eyF'][2]+.045)<.02)][:,0].max(),.0);a_=np.linspace(0,2*np.pi,22,endpoint=False);cu=[]
    for t_,k_ in((0,1.),(.35,.97),(.7,.82),(.92,.55),(1.,.18)): cu.append(np.stack([np.full(22,qx-.034+.052*t_)-.010*np.cos(a_)*t_,np.sin(a_)*(.044+.008*np.maximum(-np.cos(a_),0))*k_,b.J['eyF'][2]-.068+np.cos(a_)*np.where(np.cos(a_)>0,.050,.040)*k_],1))
    cu=shoe.loft(cu,True,False,True);ce_=cu.V.mean(0)-[.03,0,0]
    if ((cu.V-ce_)*cu.normals()).sum()<0: cu.F=[q_[::-1] for q_ in cu.F]
    head.solid(cu,'head');pp.append(P('k_mask_cup',cu,garm.unwrap(cu),0,cu.A['W'],(300,110,34),.8));bv=BV(np.r_[m.V,cu.V],m.F+[[x_+len(m.V) for x_ in q_] for q_ in cu.F]);fi=[head.lathe([(.022,-.012),(.024,.006),(.040,.010),(.0415,.014),(.0415,.044),(.039,.048),(.030,.049),(.028,.046),(0,.046)],24,o,ax,(0,0,1))];r=head.solid(head.jn(*fi),'head');pp.append(P('k_mask_filter',r,head.fuv(r),0,r.A['W'],(420,150,44),.9,N=r.A['N']));return pp
def cups(b):
    r=[]
    for q,s in(('F',-1),('B',1)): o=np.array([b.J['neck'][0]+.004,s*.090,b.J['eyF'][2]-.012]);a,p=cup(o,(0,s,0),(1,0,0),.038);r+=[a,p]
    t=np.linspace(-np.pi/2,np.pi/2,21);H=b.J['eyF'][2]-.012;P_=np.stack([np.full(21,b.J['neck'][0]+.004),np.sin(t)*.116,H+np.cos(t)*.153],1);r.append(head.tubeuv(P_,.0085,shape=[(-1,-.25),(1,-.25),(1,.25),(-1,.25)],up=np.stack([0*t,np.sin(t),np.cos(t)],1)));m=head.solid(head.jn(*r),'head');return P('k_cups',m,head.fuv(m),3,m.A['W'],(900,320,90),.8,N=m.A['N'])
# ---------- Körper-Ausrüstung ----------
class Surf:
    """Oberfläche zum Aufsetzen von Kleinteilen (Weste): Punkt + Rahmen (n nach außen, up, x) in Ruhepose"""
    def __init__(s,V,F): s.bv=BV(V,F)
    def at(s,y,z,back=False,x0=.6):
        d=1 if back else -1;o,n=s.hit(lambda e:((-d*x0,y,z+e),(d,0,0)));n=n if n[0]*-d>0 else -n;return o,n
    def hit(s,f):
        # Treffer suchen, notfalls etwas höher/tiefer (Rückgabe auf der gewünschten Höhe)
        for e in(0,.006,-.006,.012,-.012,.02,-.02,.03,-.03,.045,-.045):
            q=s.bv.ray_cast(*f(e))
            if q[0] is not None: return np.array(q[0])-np.array([0,0,e]),np.array(q[1])
        raise ValueError('keine Oberfläche getroffen')
    def side(s,x,z,sd):
        o,n=s.hit(lambda e:((x,sd*.6,z+e),(0,-sd,0)));return o,(n if n[1]*sd>0 else -n)
def frame(n,up=(0,0,1.)): n=rig.nz(n);u=rig.nz(np.asarray(up,float)-n*(np.asarray(up)@n));x=np.cross(u,n);return np.stack([n,x,u],1)   # Spalten: tief, breit, hoch
def boxes(L,W): m=head.solid(head.jn(*L),W);return m
def zp(b,z): J0,J=b.J0,b.J;return np.interp(z,[J0['hip'][2],J0['shF'][2]],[J['hip'][2],J['shF'][2]])
def vestpart(b,S,off,z0,neck=.088,arm=.02,sm=26,name='vest',zone=Z['vest'],tri=(2000,700,200),th=.0075,wide=.0,cls=0,dens=1.,z1=None):
    J=b.J0;zs=J['shF'][2];nx=J['neck'][0]
    def f(m):
        P0=m.A['P0'];ta=fld(m,'ta');r=np.hypot(P0[:,0]-nx-.012,P0[:,1])-neck+1.3*np.maximum(J['neck'][2]-.015-P0[:,2],0)*(fld(m,'fb')<0);fr=np.where(P0[:,2]>zs-.10,r,.05);a=np.minimum(np.minimum(P0[:,2]-z0,arm-ta*.25),fr);return np.minimum(a,(z1-P0[:,2]) if z1 is not None else 9)
    m,V,U=suitpart(b,S,f,off,1,sm=sm);hm,V2,U2=wear.hem(m,V,U,m.boundary(),th,.022);hm.V=V2;m.V=V;return P(name,hm,U2,cls,hm.A['W'],tri,dens,zone=zone),m,V
def clearof(m,V,over,d=.0065,far=.040,back=.030):
    """Protektor so weit nach außen schieben, dass der Stoff darunter (Netz over=(V,F)) nirgends durchsticht; je Bein getrennt"""
    PV,PF=over;PV=np.asarray(PV);sd=[(-1,BV(PV,[f for f in PF if PV[f][:,1].mean()<0])),(1,BV(PV,[f for f in PF if PV[f][:,1].mean()>=0]))]
    for _ in range(3):
        N=m.normals(V);mv=np.zeros(len(V))
        for s,bv in sd:
            for i in np.where(np.sign(V[:,1]+1e-9)==s)[0]:
                h=bv.ray_cast(tuple(V[i]-N[i]*back),tuple(N[i]),back+far)
                if h[0] is not None: mv[i]=max(0.,h[3]-back+d)
        if mv.max()<1e-4: break
        s_=mv[:,None].copy()
        for k in range(14): s_=np.maximum(mt.lap(m,s_,.5,1),mv[:,None])   # Beule weich auslaufen lassen statt Zacken
        V=V+N*s_
    return V
def guard(b,S,f,off,name,tri,sm=10,th=.004,zone=Z['helm'],cls=3,lvl=1,over=None):
    m,V,U=suitpart(b,S,f,off,lvl,sm=sm);V=V if over is None else clearof(m,V,over);hm,V2,U2=wear.hem(m,V,U,m.boundary(),th,.008);hm.V=V2;return P(name,hm,U2,cls,hm.A['W'],tri,.8,zone=zone)
def boots(b,S,t0=1.62,off=.0065,h=.030,name='',tri=(820,300,100)):
    m=shoe.upper(S,'F',t0,off=off,toe=.005,collar=.005,toebox=.008,sole=h-.002,shaft=lambda tl,m:.005*smoothstep(1.95,1.75,tl));so,_=shoe.sole(m,h=h,flare=.005,heelh=.0);sp=shoeparts(b,S,'F',m,so,(.36,.66),tri=(tri,(300,120,46),(380,60,4)));sp[0].cls=3;return sp+[mirpart(p,p.name[:-1]+'B') for p in sp]
def beltset(b,S,z,off=.022,gun=True,baton=True):
    J=b.J;be,V,U=suitpart(b,S,[lambda m:z+.044-m.A['P0'][:,2],lambda m:np.where(fld(m,'ta')<.2,m.A['P0'][:,2]-z,-1)],off,1,sm=6);be.V=V;hb,V2,U2=wear.hem(be,V,U,be.boundary(),.004,.006);hb.V=V2;pp=[P('belt',hb,U2,3,hb.A['W'],(420,150,48),.8)];s=Surf(V,be.F);zz=zp(b,z+.022);L=[]
    o,n=s.at(0,zz);Rm=frame(n);bk=[head.box((.008,.052,.044),o+n*.003,Rm,.003)];
    for y,w,h_,t in((.070,.034,.058,.026),(.112,.030,.062,.024)): o,n=s.at(y,zz-.002);L.append(head.box((t,w,h_),o+n*(t/2-.002),frame(n),.005));L.append(head.box((t*1.12,w*1.04,h_*.34),o+n*(t/2-.0015)+np.array([0,0,h_*.36]),frame(n),.004))
    for y,w,h_,t in((-.055,.050,.050,.024),(.055,.046,.060,.026)): o,n=s.at(y,zz-.004,True);L.append(head.box((t,w,h_),o+n*(t/2-.002),frame(n),.005))
    if gun:   # Holster rechts
        o,n=s.side(J['hip'][0]+.010,zz-.030,-1);n=rig.nz([.05,-1,.02]);R=frame(n,(.10,0,1));o=o+n*.010;L+=[head.box((.030,.060,.120),o+R@np.array([.004,0,-.020]),R,.006),head.box((.024,.044,.050),o+R@np.array([.004,.004,-.085]),R,.005)];gp=[head.box((.020,.030,.058),o+R@np.array([.006,-.012,.060]),R@rig.rot([1,0,0],-.28),.005),head.box((.018,.058,.018),o+R@np.array([.006,.006,.040]),R,.003)]
    if baton:
        o,n=s.side(J['hip'][0]-.005,zz-.02,1);ax=rig.nz([-.10,.10,-1]);o=o+np.array([0,.020,.09]);bt=[head.lathe([(0,0),(.013,.001),(.015,.004),(.0135,.012),(.0135,.13),(.0165,.134),(.0165,.146),(.0128,.150),(.0128,.50),(.010,.507),(0,.508)],12,o,ax,(1,0,0))];L+=[head.lathe([(.0205,0),(.0215,.002),(.0215,.020),(.0205,.022)],12,o+ax*.10,ax,(1,0,0))]
    m=boxes(L,'pelv');pp.append(P('pouches',m,head.fuv(m),3,m.A['W'],(900,320,100),.7,N=m.A['N']));m=boxes(bk,'pelv');pp.append(P('buckle',m,head.fuv(m),4,m.A['W'],(60,30,12),.8,N=m.A['N']))
    if gun: m=boxes(gp,'pelv');pp.append(P('pistol',m,head.fuv(m),3,m.A['W'],(120,50,24),.7,N=m.A['N']))
    if baton: m=boxes(bt,'pelv');pp.append(P('baton',m,head.fuv(m),3,m.A['W'],(220,80,26),.7,N=m.A['N']))
    return pp,s
def moustache(b,hd,n=60,k=1.,seed=2):
    m=mt.M(hd.V,hd.F,hd.A);C=m.A['C'];x,y,z=C.T;a=np.abs(x);y0=6.775-.42*np.maximum(a-.08,0)**1.25;d=ss(.0,.02,.375-a)*ss(.085,.055,np.abs(y-y0)*(1-.45*ss(.2,.37,a))**-1)*ss(1.05,1.15,z)*(1-.75*ss(.03,.0,a));P_,N,A=head.scatter(m,d,.0027,seed,('C',));c=A['C'];rs=np.random.RandomState(seed);n=len(P_);s=np.sign(c[:,0]+1e-6);ac=np.abs(c[:,0]);D=N*.34+np.array([0,0,-1.])*.80+np.stack([0*s,-s*(.30+1.9*ac),0*s],1)+rs.randn(n,3)*.05;L=.0125*k*(1+rs.randn(n)*.12)*(1-.30*(ac>.30));return head.clumps(P_+N*.0004,D,L,.0030*(1+rs.randn(n)*.12),2,4,.55,bend=np.stack([0*s-.55,0*s,0*s-.35],1),up=N,seed=seed,tipw=.35)
def cull(p,g,e=.0045):
    """verdeckte Felder unter einer Auflage entfernen (g>=0 = unter der Auflage)"""
    k=[i for i,f in enumerate(p.m.F) if not min(g[f])>e];p.m.F=[p.m.F[i] for i in k];p.uv=[p.uv[i] for i in k];p.m.compact();p.W=np.asarray(p.m.A['W'],np.float32);return p
def patch(vm,VV,name,yc,zc,w,h,back=False,off=.0035,zone=0,tri=(90,40,12),dens=.9):
    """flaches Schriftfeld auf der Weste, UV = gerade Projektion"""
    P0=vm.A['P0'];fb=fld(vm,'fb');q=np.minimum(w/2-np.abs(P0[:,1]-yc),h/2-np.abs(P0[:,2]-zc));q=np.where((fb<-.01) if back else (fb>.01),q,-1);r,_=layer(vm,VV,q,off,sm=3);s=-1. if back else 1.;return P(name,r,[np.stack([s*r.V[f][:,1],r.V[f][:,2]],1) for f in r.F],0,r.A['W'],tri,dens,zone=zone)
