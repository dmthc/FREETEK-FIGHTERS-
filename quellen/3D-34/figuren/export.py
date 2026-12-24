# Figur fürs Spiel packen: Spielkoordinaten, Quantisierung, Delta + Deflate, WebP (Farbe RGB, Ebenen nx/ny/AO/Rauheit als Graubild)
import numpy as np,pickle,json,zlib,base64,io,subprocess,sys,rig
from PIL import Image
OUT='/tmp/ftf/bl/out/';ND='/tmp/ftf/bl/node/'
def oct_(n):
    n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9);x,y,z=n.T;s=lambda v:np.where(v>=0,1.,-1.);u=np.where(z>=0,x,(1-np.abs(y))*s(x));v=np.where(z>=0,y,(1-np.abs(x))*s(y));return np.clip(np.round(np.stack([u,v],1)*127)+128,0,255).astype(np.uint8)
def zz(d,bits=16): d=d.astype(np.int64);m=(1<<bits)-1;s=((d+(1<<(bits-1)))&m)-(1<<(bits-1));return ((s<<1)^(s>>(bits-1)))&m
def planes16(a):   # Spaltenweise Delta, Zickzack, Bytes getrennt
    a=a.astype(np.int64);d=np.diff(np.r_[np.zeros((1,a.shape[1]),np.int64),a],axis=0);z=zz(d,16).astype(np.uint16);return b''.join([(z[:,i]&255).astype(np.uint8).tobytes()+(z[:,i]>>8).astype(np.uint8).tobytes() for i in range(a.shape[1])])
def planes8(a,delta=True):
    a=a.astype(np.int64);d=np.diff(np.r_[np.zeros((1,a.shape[1]),np.int64),a],axis=0) if delta else a;return (d&255).astype(np.uint8).T.tobytes()
def webp(im,q,**k): f=io.BytesIO();im.save(f,'WEBP',quality=q,method=6,**k);return f.getvalue()
def pack(name,out=None,sa=None,sn=None,qa=84,qn=82,drop=('_',),lodk=None):
    r=pickle.load(open(OUT+name+'.fig.pkl','rb'));names=r['names'];keep=[k for k,n in enumerate(names) if not n.startswith('_')]
    # Teile nacheinander, je Teil Punkte/Dreiecke cachefreundlich ordnen
    V=[];N=[];U=[];WI=[];WW=[];L=[[],[],[]];pt=[];nv=0
    vis=[int((r['tp'][0]==k).sum()) for k in range(len(names))]
    for k in keep:
        ls=[r['L'][i][r['tp'][i]==k] for i in range(3)]
        if not len(ls[0]): continue
        us=np.unique(np.concatenate([x.ravel() for x in ls]));m=-np.ones(len(r['V']),int);m[us]=np.arange(len(us));ls=[m[x] for x in ls]
        np.concatenate([x.ravel() for x in ls]).astype(np.uint32).tofile(OUT+'_ri_'+name);json.dump(dict(l=[int(x.size) for x in ls]),open(OUT+'_rj_'+name,'w'))
        subprocess.run(['node',ND+'reord.mjs',OUT+'_ri_'+name,OUT+'_rj_'+name,OUT+'_ro_'+name],check=True,stdout=subprocess.DEVNULL);O=np.fromfile(OUT+'_ro_'+name,np.uint32)
        nr=int(max(x.max() if x.size else -1 for x in ls))+1;tot=sum(x.size for x in ls);rm=O[:len(O)-tot].astype(np.int64);ix=O[len(O)-tot:].astype(np.int64);un=rm==0xffffffff
        mx=0 if un.all() else int(rm[~un].max())+1
        # Punkte, die nur in gröberen Stufen vorkommen: hinten anhängen
        ext=np.nonzero(un)[0];full=np.arange(len(us));n0=len(us);rm2=np.full(n0,-1,np.int64);rm2[:len(rm)]=np.where(un,-1,rm);miss=np.nonzero(rm2<0)[0];rm2[miss]=mx+np.arange(len(miss));o=0;q=[]
        for i,x in enumerate(ls): q.append(ix[o:o+x.size].reshape(-1,3) if i==0 else rm2[x]);o+=x.size
        for i in(1,2):
            t=q[i]
            if len(t): j=np.argmin(t,1);t=np.stack([t[np.arange(len(t)),(j+a)%3] for a in range(3)],1);q[i]=t[np.lexsort((t[:,1],t[:,0]))]
        inv=np.empty(n0,np.int64);inv[rm2]=np.arange(n0);s=us[inv];V.append(r['V'][s]);N.append(r['N'][s]);U.append(r['uv'][s]);a,b=rig.top4(r['W'][s]);WI.append(a);WW.append(b)
        for i in range(3): L[i].append(q[i]+nv)
        pt.append([names[k],nv,n0,int(r['cls'][k]),r['zone'][k] if r['zone'][k] else 0]+[[len(x)*3 for x in q]]);nv+=n0
    V=np.concatenate(V);N=np.concatenate(N);U=np.concatenate(U);WI=np.concatenate(WI);WW=np.concatenate(WW);assert nv<65536,nv
    G=rig.b2g(V-np.array([r['hipx'],0,0]))*r['u'];NG=rig.b2g(N);lo=G.min(0);hi=G.max(0);Q=np.round((G-lo)/(hi-lo)*65535).astype(int);UQ=np.round(np.clip(np.c_[U[:,0],1-U[:,1]],0,1)*65535).astype(int)
    w=np.round(WW*255).astype(int);w[:,0]+=255-w.sum(1);WI=np.where(w>0,WI,0);buf=[planes16(Q),planes8(oct_(NG)),planes16(UQ),planes8(WI),planes8(w,True)];lc=[]
    for i in range(3): x=np.concatenate([a.ravel() for a in L[i]]);lc.append(len(x));d=np.diff(np.r_[0,x]);z=zz(d,16).astype(np.uint16);buf.append((z&255).astype(np.uint8).tobytes()+(z>>8).astype(np.uint8).tobytes())
    raw=b''.join(buf);co=zlib.compressobj(9,zlib.DEFLATED,-15);df=co.compress(raw)+co.flush()
    im=(np.clip(r['tex'],0,1)*255+.5).astype(np.uint8);S=r['S'];sa=sa or S;sn=sn or S;rs=lambda a,s:a if s==S else a.resize((s,s),Image.LANCZOS)
    A=rs(Image.fromarray(im[...,:3]),sa);pl=[rs(Image.fromarray(im[...,i]),sn) for i in(3,4,5,6)];P=Image.new('L',(sn*2,sn*2));[P.paste(p,((i%2)*sn,(i//2)*sn)) for i,p in enumerate(pl)];wa=webp(A,qa);wn=webp(P.convert('RGB'),qn)
    ix_={q[0]:i for i,q in enumerate(pt)};M=r['mats'];meta=dict(nv=nv,li=lc,lo=[round(float(x),4) for x in lo],hi=[round(float(x),4) for x in hi],pt=pt,M=[[round(float(x),5) for x in m[:3].T.ravel()] for m in M],P={k:(round(float(v),3) if not isinstance(v,list) else [round(float(x),3) for x in v]) for k,v in r['prop'].items()},raw=len(raw),em={ix_[names[int(k)]]:v for k,v in r.get('emis',{}).items() if names[int(k)] in ix_},dc=[dict({q:v for q,v in d.items() if q!='k'},k=ix_[names[d['k']]]) for d in r.get('dc',[])])
    d=dict(meta=meta,geo=base64.b64encode(df).decode(),a=base64.b64encode(wa).decode(),n=base64.b64encode(wn).decode());json.dump(d,open(out or OUT+name+'.json','w'));print(name,'Punkte',nv,'Dreiecke',[x//3 for x in lc],'Geo',len(df)//1024,'KB, Farbe',len(wa)//1024,'KB, Ebenen',len(wn)//1024,'KB');return d
if __name__=='__main__':
    for n in sys.argv[1:]: pack(n)
