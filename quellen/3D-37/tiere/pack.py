# Tiere -> kompakte Daten für das Spiel (p37td.js): Punkte, Normalen, Gewichte, Zonen, Verdeckung, Dreiecke je Gruppe; Differenzen + Deflate + Base64
import numpy as np,zlib,base64,json,sys
from bau import BN
V=np.array
def zz16(a):
    a=a.astype(np.int64);d=np.diff(np.r_[0,a]);d=((d+32768)&65535)-32768;z=((d<<1)^(d>>63))&65535;return np.r_[z&255,z>>8].astype(np.uint8).tobytes()
def d8(a):
    a=a.astype(np.int64);d=np.diff(np.r_[0,a])&255;return d.astype(np.uint8).tobytes()
def okt(n):
    n=n/np.abs(n).sum(1,keepdims=True);x,y,z=n.T;q=z<0;x2=np.where(q,(1-np.abs(y))*np.where(x>=0,1,-1),x);y2=np.where(q,(1-np.abs(x))*np.where(y>=0,1,-1),y);return np.round(x2*127+128).astype(int),np.round(y2*127+128).astype(int)
def pack(art):
    D=dict(np.load(art+'.npz'));P=D['V'];T=D['T'];G=D['G'];nv=len(P)
    # Punkte in der Reihenfolge der ersten Benutzung (Gruppen getrennt)
    o=np.argsort(G,kind='stable');T=T[o];G=G[o];fl=T.ravel();_,i=np.unique(fl,return_index=True);ord_=fl[np.sort(i)];neu=-np.ones(nv,int);neu[ord_]=np.arange(len(ord_));T=neu[T];sel=ord_;nv=len(sel)
    # Umlaufsinn: Dreiecke zeigen mit der Vorderseite nach außen
    q=D['V'][D['T'][o]];gn=np.cross(q[:,1]-q[:,0],q[:,2]-q[:,0]);vn=D['N'][D['T'][o]].sum(1);fl_=np.sum(gn*vn,1)<0;print('  gewendet',int(fl_.sum()),'von',len(fl_));T[fl_]=T[fl_][:,::-1]
    P=P[sel];N=D['N'][sel];m=D['m'][sel].astype(int);W=D['W'][sel];ao=D['ao'][sel];Z=D['Z'][sel];ring=D['ring'][sel].astype(int)
    pf=D['pfw'][sel];bl=D['blesse'][sel];lg=D['lg'][sel]
    if 'oben' in D:pf=np.where(m==5,D['oben'][sel],pf)
    if art=='pferd':m=np.where(m==5,14,np.where(m==4,13,m))
    m=np.where((m==3)&(ring==2),15,np.where((m==3)&(ring>=3),16,m))# 15 Iris, 16 Weiß/Rand, 3 Pupille
    lo=P.min(0)-1e-3;hi=P.max(0)+1e-3;out=b''
    for k in range(3):out+=zz16(np.round((P[:,k]-lo[k])/(hi[k]-lo[k])*65535))
    nl=np.linalg.norm(N,axis=1,keepdims=True);bad=nl[:,0]<1e-6;print('  Normalen ohne Länge:',int(bad.sum()));N=np.where(bad[:,None],V([0,1.,0]),N/np.maximum(nl,1e-9))
    for a in okt(N):out+=d8(np.clip(a,0,255))
    ix=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,ix,1);w/=w.sum(1,keepdims=True);q=np.floor(w*255).astype(int);q[:,0]+=255-q.sum(1);ix=np.where(q>0,ix,0)
    # feste Reihenfolge der Knochen (sortiert) packt besser
    for k in range(4):out+=d8(ix[:,k])
    for k in range(4):out+=d8(q[:,k])
    c=lambda a:np.clip(np.round(a*255),0,255).astype(int)
    c4=lambda a:np.clip(np.round(a*31),0,31).astype(int)*8
    for a in(m,c4(ao),c4(lg),c4(Z[:,0]),c4(Z[:,1]),c4(Z[:,2]),c4(pf),c4(bl)):out+=d8(a)
    gr=[]
    for g in sorted(set(G.tolist())):t=T[G==g].ravel();gr.append([int(g),len(t)]);out+=zz16(t)
    co=zlib.compressobj(9,zlib.DEFLATED,-15,9);z=co.compress(out)+co.flush();b=base64.b64encode(z).decode()
    print(art,'Punkte',nv,'Dreiecke',len(T),'roh',len(out),'gepackt',len(z),'Base64',len(b));r=lambda a,n=3:[round(float(x),n) for x in a]
    return dict(nv=nv,raw=len(out),lo=r(lo,4),hi=r(hi,4),gr=gr,J=[r(j,2) for j in D['J']],auge=r(D['auge'],2),nase=r(D['nase'],2),d=b)
A={a:pack(a) for a in('schaefer','misch','pferd')}
open('../work/p37td.js','w').write('// ---------- Daten der Tiere (selbst modelliert, siehe quellen/3D-37/tiere) ----------\nconst TIER20='+json.dumps(A,separators=(',',':'))+';\nconst TB20='+json.dumps(BN,separators=(',',':'))+';\n')
import os;print('p37td.js',os.path.getsize('../work/p37td.js'))
