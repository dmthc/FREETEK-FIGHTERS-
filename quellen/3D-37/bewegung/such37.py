# Merkmale aller Aufnahmen: Tritt, Schlag, Sprung, Rolle, Tempo, Tanz
import h5py,numpy as np,sys
from exp import f,I
def T(v):return np.stack([v[...,0],v[...,2],-v[...,1]],-1)
out=[]
for k in sorted(f.keys()):
    if not k.startswith('CMU_'):continue
    g=f[k+'/walkers/walker_0'];dt=float(f[k].attrs['dt']);P=T(g['body_positions'][:].T.reshape(-1,31,3).astype(float));n=len(P)
    if n<15:continue
    B=lambda b:P[:,I[b]]
    leg=(np.linalg.norm(B('lfemur')-B('ltibia'),axis=1).mean()+np.linalg.norm(B('ltibia')-B('lfoot'),axis=1).mean())
    H=(B('lfemur')+B('rfemur'))/2;fl=min(np.percentile(B('lfoot')[:,1],4),np.percentile(B('rfoot')[:,1],4))
    hh=(H[:,1]-fl)/leg;fr=(B('rfoot')[:,1]-fl)/leg;flh=(B('lfoot')[:,1]-fl)/leg
    kick=np.where((np.maximum(fr,flh)>.95)&(np.minimum(fr,flh)<.22))[0]
    air=np.minimum(fr,flh);jump=air.max()
    ch=B('upperneck')-B('root');up=ch[:,1]/np.linalg.norm(ch,axis=1);inv=up.min()
    wr=[];
    for s in 'rl':
        rel=B(s+'hand')-B(s+'humerus');d=np.linalg.norm(rel,axis=1);v=np.r_[0,np.diff(d)]/dt
        wr.append(((v>2.6)&(d>.40)).sum())
    sp=np.linalg.norm(np.diff(H[::3,[0,2]],axis=0),axis=1)/(3*dt)/leg
    out.append((k[4:],round(n*dt,1),len(kick),wr[0],wr[1],round(float(jump),2),round(float(inv),2),round(float(np.percentile(sp,90)) if len(sp) else 0,2),round(float(hh.min()),2)))
def z(t,key,cond,n=40):
    L=[o for o in out if cond(o)];L.sort(key=key,reverse=True);print(t);print('  '.join(f'{o[0]}({o[1]}s k{o[2]} r{o[3]} l{o[4]} j{o[5]} i{o[6]} v{o[7]} h{o[8]})' for o in L[:n]))
z('TRITT',lambda o:o[2],lambda o:o[2]>2)
z('SCHLAG',lambda o:o[3]+o[4],lambda o:o[3]+o[4]>3)
z('SPRUNG',lambda o:o[5],lambda o:o[5]>.45,60)
z('KOPFUEBER',lambda o:-o[6],lambda o:o[6]<.1)
z('SCHNELL',lambda o:o[7],lambda o:o[7]>3.4,60)
z('TIEF',lambda o:-o[8],lambda o:o[8]<.4,40)
