# Figur zusammensetzen: Teile → LODs (meshoptimizer) → Atlas packen → Normalen/AO backen (Cycles) → Texel-Attribute für die Bemalung
import numpy as np,bpy,json,subprocess,os,time,pickle,mt,blu
ND='/tmp/ftf/bl/node/';OUT='/tmp/ftf/bl/out/'
class Part:
    """name, m (Netz in Ruhepose, m), uv je Feld (Meter), cls Materialklasse, W Gewichte n×42, tri=(LOD0,LOD1,LOD2), dens Texeldichte-Faktor, stack=Name des Teils, dessen UV mitbenutzt wird"""
    def __init__(s,name,m,uv,cls,W,tri,dens=1.,paint=None,zone=0,stack=None,wn=.6,wu=.15,imp=None,double=False,hi=None,N=None,flags=None,nobake=False,lodf=None):
        s.lodf=lodf
        s.name,s.m,s.uv,s.cls,s.W,s.tri,s.dens,s.paint,s.zone,s.stack,s.wn,s.wu,s.imp,s.double,s.hi,s.N,s.flags,s.nobake=name,m,uv,cls,np.asarray(W,np.float32),tri,dens,paint or name,zone,stack,wn,wu,imp,double,hi,N,flags,nobake
def split(p):
    """Punkte an UV-Nähten trennen → pos-Index, uv, Dreiecke"""
    key={};pi=[];uv=[];T=[]
    for f,u in zip(p.m.F,p.uv):
        q=[]
        for a,b in zip(f,u):
            k=(a,round(float(b[0])*2e4),round(float(b[1])*2e4));i=key.get(k)
            if i is None: i=key[k]=len(pi);pi.append(a);uv.append(b)
            q.append(i)
        for i in range(1,len(q)-1): T.append((q[0],q[i],q[i+1]))
    return np.array(pi),np.array(uv,float),np.array(T,np.uint32)
def unweld(d):
    """Punkte verdoppeln, die nur mit einer Ecke an zwei UV-Inseln hängen (sonst zieht das Packen Dreiecke quer durch den Atlas)"""
    import scipy.sparse as sp,scipy.sparse.csgraph as cg
    T=d['L'][0];n=len(d['uv']);E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);tr=np.tile(np.arange(len(T)),3);key=E[:,0].astype(np.int64)*n+E[:,1];o=np.argsort(key,kind='stable');s=key[o][1:]==key[o][:-1];a,b=tr[o][1:][s],tr[o][:-1][s]
    co=cg.connected_components(sp.coo_matrix((np.ones(len(a)),(a,b)),shape=(len(T),)*2),directed=False)[1];vc=np.unique(np.c_[T.ravel(),np.repeat(co,3)],axis=0);cnt=np.bincount(vc[:,0],minlength=n)
    if cnt.max()<2: return
    first=np.r_[True,vc[1:,0]!=vc[:-1,0]];ex=vc[~first];home=np.zeros(n,int);home[vc[first][:,0]]=vc[first][:,1];src=[];mp={};part=d['part'];base=0;new=np.zeros(n,int);pi=[]
    for k in range(len(d['pi'])):
        v=np.nonzero(part==k)[0];e=ex[part[ex[:,0]]==k];new[v]=len(src)+np.arange(len(v));st=len(src);src+=list(v);off=v[0] if len(v) else 0
        for q,c in e: mp[(int(q),int(c))]=len(src);src.append(int(q))
        pi.append(np.r_[d['pi'][k],d['pi'][k][e[:,0]-off]] if len(e) else d['pi'][k])
    src=np.array(src)
    for l in range(3):
        T_=d['L'][l].copy();R=new[T_];bad=np.nonzero((cnt[T_]>1).any(1))[0]
        for t in bad:
            if l==0: c=co[t]
            else:
                w=[home[v] for v in T_[t] if cnt[v]==1]
                if w: c=w[0]
                else:
                    S=[{home[v]}|{c_ for (q,c_) in mp if q==v} for v in T_[t]];I=set.intersection(*S);c=next(iter(I)) if I else home[T_[t][0]]
            for j in range(3): R[t,j]=mp.get((int(T_[t,j]),int(c)),R[t,j])
        d['L'][l]=R
    d['uv']=d['uv'][src];d['part']=part[src];d['pi']=pi;print('  Inselecken getrennt:',len(src)-n)
def lods(parts,tag):
    blob=[];off=0;meta=[];info=[]
    for p in parts:
        pi,uv,T=split(p);N=p.N if p.N is not None else p.m.normals();a=np.zeros((len(pi),9),np.float32);a[:,:3]=p.m.V[pi];a[:,3:6]=N[pi];a[:,6:8]=uv
        if p.imp is not None: a[:,8]=np.asarray(p.imp)[pi]
        vb=a.tobytes();ib=T.astype(np.uint32).tobytes();meta.append(dict(nv=len(pi),vo=off,io=off+len(vb),ni=int(T.size),t=[int(x) for x in p.tri] if p.lodf is None else [int(T.size)]*3,wn=p.wn,wu=p.wu,wi=.0,flags=p.flags or [],perm='LockBorder' not in (p.flags or [])));off+=len(vb)+len(ib);blob+=[vb,ib];info.append((pi,uv,T))
    f=OUT+'_s_'+tag;open(f+'.bin','wb').write(b''.join(blob));json.dump(meta,open(f+'.json','w'));subprocess.run(['node',ND+'simp.mjs',f+'.bin',f+'.json',f+'.out'],check=True)
    O=np.fromfile(f+'.out',np.uint32);R=json.load(open(f+'.out.json'));V=[];U=[];PI=[];Pn=[];L=[[],[],[]];n=0
    for k,(p,(pi,uv,T),r) in enumerate(zip(parts,info,R)):
        ls=[O[a:a+c].reshape(-1,3).astype(int) for a,c in r['l']]
        if p.lodf is not None: fi=np.concatenate([np.full(len(f)-2,i) for i,f in enumerate(p.m.F)]);ls=[T[np.asarray(q)[fi]].astype(int) for q in p.lodf]
        use=np.unique(np.concatenate([x.ravel() for x in ls]));m=-np.ones(len(pi),int);m[use]=np.arange(len(use))
        PI.append(pi[use]);U.append(uv[use]);Pn.append(np.full(len(use),k))
        for i in range(3): L[i].append(m[ls[i]]+n)
        n+=len(use)
    d=dict(pi=PI,uv=np.concatenate(U),part=np.concatenate(Pn),L=[np.concatenate(x) for x in L]);d['tp']=[np.concatenate([np.full(len(a),k) for k,a in enumerate(x)]) for x in L]
    for i in range(3):   # entartete/doppelte Dreiecke weg
        t=d['L'][i];q=np.sort(t,1);ok=(q[:,0]!=q[:,1])&(q[:,1]!=q[:,2]);u=np.unique(q,axis=0,return_index=True)[1];z=np.zeros(len(t),bool);z[u]=True;ok&=z;d['L'][i]=t[ok];d['tp'][i]=d['tp'][i][ok]
    unweld(d);PI=d['pi'];n=len(d['uv'])
    d['V']=np.concatenate([p.m.V[i] for p,i in zip(parts,PI)]);d['W']=np.concatenate([p.W[i] for p,i in zip(parts,PI)])
    d['N']=np.concatenate([(p.N if p.N is not None else p.m.normals())[i] for p,i in zip(parts,PI)])
    for k,p in enumerate(parts): print('  %-10s %6d → %s'%(p.name,len(info[k][2]),[int((t==k).sum()) for t in d['tp']]))
    print('  Summe',[len(x) for x in d['L']],'Punkte',n);return d
def _sum(key,T,n):
    A=np.zeros((key.max()+1,3))
    for i in range(3): np.add.at(A,key[T[:,i]],n)
    return A
def lonorm(d,blend=.5):
    """Normalen für LOD0: aus der Geometrie (über UV-Nähte hinweg gemittelt), gemischt mit den feinen"""
    V=d['V'];T=d['L'][0];n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);key=np.unique(np.round(np.c_[V*2e4,d['part'][:,None]]).astype(np.int64),axis=0,return_inverse=True)[1].ravel();A=np.zeros((key.max()+1,3));B=np.zeros(key.max()+1);nl=np.linalg.norm(n,axis=1)
    for i in range(3): np.add.at(A,key[T[:,i]],n);np.add.at(B,key[T[:,i]],nl)
    A/=np.maximum(np.linalg.norm(A,axis=1,keepdims=True),1e-12)*1.;G=A[key];flat=(np.linalg.norm(_sum(key,T,n),axis=1)<.25*np.maximum(B,1e-12))[key];G=np.where(flat[:,None],d['N'],G);N=G*blend+d['N']*(1-blend);bad=(G*d['N']).sum(1)<.0;N[bad]=G[bad]
    d['N']=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def pack(parts,d,margin=.0035):
    """Inseln packen. Gestapelte Teile übernehmen die UV des Vorbilds (gleiche Topologie vorausgesetzt → eigene Insel nur einmal)"""
    names={p.name:k for k,p in enumerate(parts)};T=d['L'][0];tp=d['tp'][0];uv=d['uv'].copy();d['uv0']=d['uv'].copy()
    for k,p in enumerate(parts): uv[d['part']==k]*=parts[names[p.stack]].dens if p.stack else p.dens
    st=[k for k,p in enumerate(parts) if p.stack];sel=~np.isin(tp,st);Ts=T[sel]
    o=blu.mesh('_pk',d['V'],Ts,uv=uv[Ts.ravel()]);me=o.data;bpy.context.view_layer.objects.active=o
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True,rotate_method='ANY',scale=True,margin_method='FRACTION',margin=margin,shape_method='CONCAVE');bpy.ops.object.mode_set(mode='OBJECT')
    u=np.empty(len(me.loops)*2,np.float32);me.uv_layers.active.data.foreach_get('uv',u);u=u.reshape(-1,2);li,_,_=blu.getF(me);n=uv.copy();n[li]=u;assert len(li)==Ts.size
    e_=np.abs(n[li]-u).max(1)>1e-4
    if e_.any(): print('  ACHTUNG Inseln zerrissen:',{parts[k].name:int(c) for k,c in zip(*np.unique(d['part'][li[e_]],return_counts=True))})
    bpy.data.objects.remove(o,do_unlink=True)
    for k in st:   # je Insel des Vorbilds eine Ähnlichkeitsabbildung (Vorbild-UV → Atlas), auf den Stapel übertragen
        import scipy.sparse as sp,scipy.sparse.csgraph as cg
        from scipy.spatial import cKDTree
        a=np.nonzero(d['part']==k)[0];q=names[parts[k].stack];b=np.nonzero(d['part']==q)[0];tq=T[tp==q]
        # Inseln wie beim Packen bestimmen (gemeinsame Kante mit gleichen Punktnummern). Nach UV-Lage verschweißt, gälten zwei Hälften, die an der Naht nur aneinanderstoßen, als eine Insel und bekämen eine falsche Abbildung
        def kant(t_):
            w_=t_;e_=np.sort(np.concatenate([w_[:,[0,1]],w_[:,[1,2]],w_[:,[2,0]]]),1);g_=np.unique(e_,axis=0,return_inverse=True)[1].ravel();r_=np.tile(np.arange(len(t_)),3);o_=np.argsort(g_,kind='stable');j_=np.nonzero(g_[o_][1:]==g_[o_][:-1])[0];return cg.connected_components(sp.coo_matrix((np.ones(len(j_)),(r_[o_][j_],r_[o_][j_+1])),shape=(len(t_),len(t_))),directed=False)[1]
        lq=kant(tq);ta=T[tp==k];la=kant(ta);nah=lq[cKDTree(uv[tq].mean(1)).query(uv[ta].mean(1))[1]]
        for c_ in np.unique(la):
            w=np.bincount(nah[la==c_]);i=int(w.argmax());s=np.unique(tq[lq==i]);X=np.linalg.lstsq(np.c_[uv[s],np.ones(len(s))],n[s],rcond=None)[0];z=np.unique(ta[la==c_]);n[z]=np.c_[uv[z],np.ones(len(z))]@X
            if w.max()<.9*w.sum(): print('  ACHTUNG Stapel über mehrere Inseln:',parts[k].name,w[w>0].tolist())
        rest=np.setdiff1d(a,ta)
        if len(rest): t_=ta[cKDTree(uv[ta].mean(1)).query(uv[rest])[1]];n[rest]=np.stack([np.linalg.lstsq(np.c_[uv[q_],np.ones(3)],n[q_],rcond=None)[0].T@np.r_[uv[r_],1.] for q_,r_ in zip(t_,rest)])
    d['uv']=n
    # Texeldichte (m je Texel bei 1024) je Teil
    e=[];Vv=d['V']
    for k in range(len(parts)):
        t=T[tp==k];a3=np.linalg.norm(np.cross(Vv[t[:,1]]-Vv[t[:,0]],Vv[t[:,2]]-Vv[t[:,0]]),axis=1).sum();q=n[t];a2=np.abs((q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0])).sum();e.append(float(np.sqrt(a3/max(a2,1e-12))))
    d['mpu']=np.array(e);a=np.abs((n[Ts][:,1,0]-n[Ts][:,0,0])*(n[Ts][:,2,1]-n[Ts][:,0,1])-(n[Ts][:,1,1]-n[Ts][:,0,1])*(n[Ts][:,2,0]-n[Ts][:,0,0])).sum()/2
    print('  Atlas gefüllt %.0f %%, mm/Texel(1024): %s'%(a*100,{p.name:round(e[k]*1000/1024,2) for k,p in enumerate(parts)}))
def raster(uv,T,S):
    """Texel → (Dreieck, Baryzentren); −1 = leer. uv 0..1 (v nach oben), Bildzeile 0 = oben"""
    I=np.full((S,S),-1,np.int32);B=np.zeros((S,S,3),np.float32);P=np.stack([uv[:,0]*S-.5,(1-uv[:,1])*S-.5],1)[T]
    for t in range(len(T)):
        p=P[t];x0=max(0,int(np.floor(p[:,0].min()-.01)));x1=min(S-1,int(np.ceil(p[:,0].max()+.01)));y0=max(0,int(np.floor(p[:,1].min()-.01)));y1=min(S-1,int(np.ceil(p[:,1].max()+.01)))
        if x1<x0 or y1<y0: continue
        d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
        if abs(d)<1e-12: continue
        X=np.arange(x0,x1+1)[None,:];Y=np.arange(y0,y1+1)[:,None]
        a=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d;b=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d;c=1-a-b;m=(a>=-.002)&(b>=-.002)&(c>=-.002)
        if not m.any(): continue
        s=I[y0:y1+1,x0:x1+1];s[m]=t;q=B[y0:y1+1,x0:x1+1];q[m]=np.stack([np.broadcast_to(a,m.shape)[m],np.broadcast_to(b,m.shape)[m],c[m]],1)
    return I,B
def fill(I):
    """Rand auffüllen: Index des nächsten belegten Texels"""
    from scipy.ndimage import distance_transform_edt as edt
    d,(yy,xx)=edt(I<0,return_indices=True);return d,yy,xx
def bake(parts,d,S=1024,ao=32,tag='',Va=None,groups=None):
    """Objektraum-Normalen (fein → LOD0, Teile auseinandergezogen) und AO (am Platz). Rückgabe N (S,S,3), AO (S,S)"""
    t0=time.time();sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';T=d['L'][0];tp=d['tp'][0];names={p.name:k for k,p in enumerate(parts)}
    skip=[k for k,p in enumerate(parts) if p.stack];keep=~np.isin(tp,skip);off=np.array([[k*6.,0,0] for k in range(len(parts))])
    def low(V,nm,k_=None):
        k_=keep if k_ is None else k_;o=blu.mesh(nm,V,T[k_],uv=d['uv'][T[k_].ravel()]);me=o.data;li,_,_=blu.getF(me);me.normals_split_custom_set([tuple(x) for x in d['N'][li]]);return o
    def img(nm,fl=True):
        i=bpy.data.images.new(nm,S,S,float_buffer=fl,alpha=True);i.colorspace_settings.name='Non-Color';return i
    def tgt(o,i):
        m=bpy.data.materials.new('b');m.use_nodes=True;nt=m.node_tree;n=nt.nodes.new('ShaderNodeTexImage');n.image=i;nt.nodes.active=n
        if nt.nodes.get('Principled BSDF') is None and not any(x.type=='BSDF_PRINCIPLED' for x in nt.nodes): b=nt.nodes.new('ShaderNodeBsdfPrincipled');q=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(b.outputs[0],q.inputs[0]);nt.nodes.active=n
        o.data.materials.clear();o.data.materials.append(m)
    hi=[]
    for k,p in enumerate(parts):
        if k in skip or p.nobake: continue
        h=p.hi or p.m;tr=h.tri();o=blu.mesh('h%d'%k,h.V+off[k],tr)
        if p.N is not None and p.hi is None: o.data.normals_split_custom_set_from_vertices([tuple(x) for x in p.N])
        hi.append(o)
    L=low(d['V']+off[d['part']],'low');iN=img('N');tgt(L,iN);sc.cycles.samples=4
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in hi: o.select_set(True)
    L.select_set(True);bpy.context.view_layer.objects.active=L;sc.render.bake.margin=0
    bpy.ops.object.bake(type='NORMAL',normal_space='OBJECT',normal_r='POS_X',normal_g='POS_Y',normal_b='POS_Z',use_selected_to_active=True,cage_extrusion=.012,max_ray_distance=.03,margin=0,use_clear=True)
    a=np.empty(S*S*4,np.float32);iN.pixels.foreach_get(a);a=a.reshape(S,S,4)[::-1];N=a[...,:3]*2-1;hit=a[...,3]>.5
    for o in hi+[L]: bpy.data.objects.remove(o,do_unlink=True)
    # AO am Platz (LOD0 selbst als Verdecker, alle Teile)
    A=np.ones((S,S))   # Va: Pose mit abgespreizten Armen (keine Handschatten auf den Beinen)
    if ao:
        w=sc.world or bpy.data.worlds.new('w');sc.world=w;w.light_settings.distance=.16;sc.cycles.samples=ao;hc=[k for k,p in enumerate(parts) if p.stack and p.stack.startswith('_')];al=list(range(len(parts)))   # Haarkarten werfen keinen Schatten in die Textur
        # groups: (Ziel-Teile, Verdecker) – wechselbare Ausrüstung schattet nur sich selbst und den Körper, nicht andere Varianten
        for tg,oc in(groups or [(al,al)]):
            tm=keep&np.isin(tp,list(tg));rest=T[np.isin(tp,list(oc))&~tm&~np.isin(tp,hc)]
            if not tm.any(): continue
            L=low(Va,'low2',tm);iA=img('A');tgt(L,iA)
            for x in bpy.context.selected_objects: x.select_set(False)
            ex=blu.mesh('rest',Va,rest) if len(rest) else None;L.select_set(True);bpy.context.view_layer.objects.active=L
            bpy.ops.object.bake(type='AO',margin=0,use_clear=True);a=np.empty(S*S*4,np.float32);iA.pixels.foreach_get(a);a=a.reshape(S,S,4)[::-1];m_=a[...,3]>.5;A[m_]=a[...,0][m_];bpy.data.objects.remove(L,do_unlink=True);bpy.data.images.remove(iA)
            if ex: bpy.data.objects.remove(ex,do_unlink=True)
    print('  gebacken',round(time.time()-t0,1),'s');return N,hit,A
