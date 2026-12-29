# Bewegungsaufnahmen (CMU, über dm_control) → kompakte Körper-Parameter je Bild für p35 (siehe LAYOUT)
import h5py,json,numpy as np,sys,zlib,base64
f=h5py.File('cmu.h5','r');N=[l.split(',')[0] for l in open('body.txt').read().split()];I={n:(i-1 if 1<=i<=16 else i) for i,n in enumerate(N)}  # Aufnahme lässt root weg; ab lclavicle stimmt der Index wieder
def nrm(v):return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def q2m(q):
    w,x,y,z=q[...,0],q[...,1],q[...,2],q[...,3]
    return np.stack([np.stack([1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],-1),np.stack([2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],-1),np.stack([2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)],-1)],-2)
def m2q(M):# Spalten = Achsen; xyzw
    from scipy.spatial.transform import Rotation as R
    q=R.from_matrix(M).as_quat()
    for i in range(1,len(q)):
        if np.dot(q[i],q[i-1])<0:q[i]=-q[i]
    if q[0][3]<0:q=-q
    return q
def basis(fwd,up,mode='up'):
    if mode=='up':u=nrm(up);r=nrm(np.cross(fwd,u));fw=np.cross(u,r)
    else:fw=nrm(fwd);r=nrm(np.cross(fw,up));u=np.cross(r,fw)
    return np.stack([fw,u,r],-1)
def clip(src,t0,t1,fps=15,mode='ort',zyk=False,yaw=None):
    g=f['CMU_'+src+'/walkers/walker_0'];dt=float(f['CMU_'+src].attrs['dt'])
    P=g['body_positions'][:].T.reshape(-1,31,3).astype(float);Q=g['body_quaternions'][:].T.reshape(-1,31,4).astype(float)
    n=len(P);t1=min(t1,(n-1)*dt);ts=np.arange(t0,t1+1e-6,1/fps);fi=ts/dt;i0=np.clip(np.floor(fi).astype(int),0,n-2);a=(fi-i0)
    # leichte Glättung gegen Abtast-Zittern
    P=P[i0]*(1-a)[:,None,None]+P[i0+1]*a[:,None,None]
    q1=Q[i0+1]*np.sign(np.sum(Q[i0]*Q[i0+1],-1,keepdims=True)+1e-12);Q=nrm(Q[i0]*(1-a)[:,None,None]+q1*a[:,None,None])
    # Welt z-oben → y-oben: (x,y,z)->(x,z,-y)
    T=lambda v:np.stack([v[...,0],v[...,2],-v[...,1]],-1)
    P=T(P);M=q2m(Q);ax=lambda b,k:T(M[:,I[b],:,k])# k: 0 links,1 oben,2 vorn
    B=lambda n:P[:,I[n]]
    leg=np.mean([np.linalg.norm(B('lfemur')-B('ltibia'),axis=1).mean()+np.linalg.norm(B('ltibia')-B('lfoot'),axis=1).mean()])
    fl=min(np.percentile(B('lfoot')[:,1],4),np.percentile(B('rfoot')[:,1],4))
    pf=ax('root',2);yawp=np.unwrap(np.arctan2(-pf[:,2],pf[:,0]))
    hipc=(B('lfemur')+B('rfemur'))/2
    if yaw=='ende':h0=np.median(yawp[-4:]);org=np.array([hipc[-1,0],fl,hipc[-1,2]])# Aufstehen: am Ende steht die Figur vorn ausgerichtet auf dem Nullpunkt
    elif mode=='ort':h0=np.median(yawp) if yaw is None else yawp[0]+yaw;org=np.array([np.median(hipc[:,0]),fl,np.median(hipc[:,2])])
    else:d=hipc[-1]-hipc[0];h0=np.arctan2(-d[2],d[0]);org=np.array([hipc[0,0],fl,hipc[0,2]])
    c,s=np.cos(h0),np.sin(h0);R=np.array([[c,0,-s],[0,1,0],[s,0,c]]) # Welt→Figur (vorn=x, rechts=z)
    L=lambda v:v@R.T
    X=lambda v:L(v-org)/leg
    out=[]
    sp=0
    hp=X(hipc);fR,fL=X(B('rfoot')),X(B('lfoot'))
    if mode=='gang':
        dur=ts[-1]-ts[0];sp=(hp[-1,0]-hp[0,0])/dur;off=np.stack([(ts-ts[0])*sp+hp[0,0]*0,0*ts,0*ts],-1);mz=np.mean(hp[:,2]);off[:,2]=mz;mx=np.mean(hp[:,0]-off[:,0]);off[:,0]+=mx
        hp=hp-off;fR=fR-off;fL=fL-off
    qp=m2q(basis(L(ax('root',2)),L(ax('root',1))))
    neck=(B('lowerneck')*1.0);cu=L(neck-hipc);qc=m2q(basis(L(ax('thorax',2)),cu));qt=m2q(basis(L(ax('thorax',2)),L(ax('thorax',1))));qh=m2q(basis(L(ax('head',2)),L(ax('head',1))))
    def foot(a,t):
        d=L(B(t)-B(a));y=np.arctan2(-d[:,2],d[:,0]);p=np.arctan2(-d[:,1],np.hypot(d[:,0],d[:,2]));return y,p
    yR,pR=foot('rfoot','rtoes');yL,pL=foot('lfoot','ltoes')
    # Nullwinkel: Neigung des aufstehenden Fußes
    def base(p,h):k=h<np.percentile(h,30)+.004;return np.median(p[k])
    hR=B('rfoot')[:,1]+0;hL=B('lfoot')[:,1]+0;pR=pR-base(pR,hR);pL=pL-base(pL,hL)
    def pole(h,k,a):
        H,K,A=L(B(h)),L(B(k)),L(B(a));d=nrm(A-H);v=(K-H)-np.sum((K-H)*d,-1,keepdims=True)*d;ln=np.linalg.norm(v,axis=1,keepdims=True)/leg
        fw=np.broadcast_to(np.array([1.,0,0]),v.shape);return nrm(v/leg+fw*np.maximum(0,.05-ln)*2)
    kR,kL=pole('rfemur','rtibia','rfoot'),pole('lfemur','ltibia','lfoot')
    def arm(s):
        S,E,W,H,F,Th=[L(B(s+x)) for x in('humerus','radius','wrist','hand','fingers','thumb')]
        u=nrm(E-S);l=nrm(W-E)
        hx=L(ax(s+'hand',0));d=L(-ax(s+'hand',1)) # Finger zeigen −Y im Handsystem
        hz=L(ax(s+'hand',2))
        return u,l,nrm(d),nrm(-hz)
    uR,lR,dR,nR=arm('r');uL,lL,dL,nL=arm('l')
    A=np.concatenate([hp,qp,qc,qh,fR,fL,yR[:,None],pR[:,None],yL[:,None],pL[:,None],kR,kL,uR,lR,dR,nR,uL,lL,dL,nL,qt],1)
    if zyk:
        qq=[(3,7),(7,11),(11,15),(55,59)]
        for a_,b_ in qq:
            if np.dot(A[0,a_:b_],A[-1,a_:b_])<0:pass
        A=A-np.linspace(-.5,.5,len(A))[:,None]*(A[-1]-A[0])[None]
    return A,sp,leg
if __name__=='__main__':
    from cliplist import CL
    raw=b'';M={}
    for name,a in CL.items():
        A,sp,leg=clip(*a[0],**(a[1] if len(a)>1 else {}));q=np.clip(np.round(A*8192),-32767,32767).astype('<i2')
        d=q.copy();d[1:]-=q[:-1];d2=d.T.astype('<i2').tobytes();lo=np.frombuffer(d2,'u1')[0::2].tobytes();hi=np.frombuffer(d2,'u1')[1::2].tobytes()
        M[name]={'n':len(A),'f':a[1].get('fps',15) if len(a)>1 else 15,'v':round(float(sp),4),'o':len(raw)};raw+=lo+hi
        print(name,a[0],A.shape,'v',round(sp,3))
    w=A.shape[1];c=zlib.compressobj(9,zlib.DEFLATED,-15);z=c.compress(raw)+c.flush();b=base64.b64encode(z).decode()
    open('../work/p35a.js','w').write('// ================= Stand 3D-35 · Bewegungsdaten =================\n// Aufnahmen echter Menschen: CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, gefördert durch NSF EIA-0196217),\n// bezogen über das freie Paket dm_control. Umgerechnet auf Körper-Parameter (Gelenkrichtungen), 15–30 Bilder/s, Deltas, gepackt.\nconst M35R='+json.dumps({'w':w,'raw':len(raw),'c':M},separators=(',',':'))+';\nconst M35D=\''+b+'\';\n')
    print('roh',len(raw),'gepackt',len(b))
