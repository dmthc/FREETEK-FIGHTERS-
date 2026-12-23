# MakeHuman-Grundmodell hm08 (CC0) laden, Morph-Ziele mischen, Gelenke, Gewichte. Koordinaten: MH (X = linke Körperseite, Y oben, Z vorn), Einheit dm.
import numpy as np, json, gzip, os, pickle
D='/tmp/ftf/bl/x_anny/anny/data/mpfb2/'
CACHE='/tmp/ftf/bl/out/mh_cache.pkl'
def _load():
    if os.path.exists(CACHE):
        return pickle.load(open(CACHE,'rb'))
    V=[];VT=[];F=[];G=[];g=None
    for l in open(D+'3dobjs/base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt': VT.append([float(x) for x in p[1:3]])
        elif p[0]=='g': g=p[1]
        elif p[0]=='f':
            q=[x.split('/') for x in p[1:]]
            F.append(([int(a[0])-1 for a in q],[int(a[1])-1 for a in q]));G.append(g)
    V=np.array(V);VT=np.array(VT);T={}
    for root,_,fs in os.walk(D+'targets'):
        for f in fs:
            if not f.endswith('.target.gz'): continue
            rel=os.path.relpath(os.path.join(root,f),D+'targets')[:-10]
            idx=[];d=[]
            for l in gzip.open(os.path.join(root,f),'rt'):
                if l.startswith('#') or not l.strip(): continue
                a=l.split()
                if len(a)<4: continue
                idx.append(int(a[0]));d.append([float(x) for x in a[1:4]])
            T[rel]=(np.array(idx,dtype=np.int32),np.array(d,dtype=np.float32).reshape(-1,3))
    W=json.load(open(D+'rigs/standard/weights.default.json'))['weights']
    W={k:(np.array([x[0] for x in v],dtype=np.int32),np.array([x[1] for x in v],dtype=np.float32)) for k,v in W.items()}
    R=json.load(open(D+'rigs/standard/rig.default.json'))
    M=json.load(open(D+'targets/macrodetails/macro.json'))
    r=dict(V=V,VT=VT,F=F,G=G,T=T,W=W,R=R,M=M)
    pickle.dump(r,open(CACHE,'wb'));return r
B=_load()
V0,VT,F,G,T,W,R,M=[B[k] for k in('V','VT','F','G','T','W','R','M')]
def groups():
    o={}
    for i,g in enumerate(G): o.setdefault(g,[]).append(i)
    return o
GI=groups()
GV={g:np.unique(np.concatenate([F[i][0] for i in fs])) for g,fs in GI.items()}
def _parts(label,v):
    for p in M['macrotargets'][label]['parts']:
        if p['lowest']<=v<=p['highest']:
            t=(v-p['lowest'])/(p['highest']-p['lowest']);o=[]
            if p['low']: o.append((p['low'],1-t))
            if p['high']: o.append((p['high'],t))
            return o
    return []
def macro(gender=1.,age=.5,muscle=.5,weight=.5,height=.5,proportions=.5,cup=.5,firm=.5,race={'caucasian':1.}):
    a={'gender':_parts('gender',gender),'age':_parts('age',age),'muscle':_parts('muscle',muscle),'weight':_parts('weight',weight),
       'height':_parts('height',height),'proportions':_parts('proportions',proportions),'cupsize':_parts('cupsize',cup),'firmness':_parts('firmness',firm),'race':list(race.items())}
    out={}
    def comb(keys,pre,fmt=lambda n:n):
        L=[([],1.)]
        for k in keys: L=[(n+[nm],w*ww) for n,w in L for nm,ww in a[k]]
        for n,w in L:
            if w>1e-4: out[pre+'-'.join(n)]=out.get(pre+'-'.join(n),0)+w
    comb(['race','gender','age'],'macrodetails/')
    comb(['gender','age','muscle','weight'],'macrodetails/universal-')
    comb(['gender','age','muscle','weight','height'],'macrodetails/height/')
    comb(['gender','age','muscle','weight','proportions'],'macrodetails/proportions/')
    if gender<.5: comb(['gender','age','muscle','weight','cupsize','firmness'],'breast/')
    return out
def shape(mac,det=None,verbose=True):
    """mac: dict für macro(); det: {'nose/nose-hump':+.5,...}: +→incr/up/out/..., −→Gegenstück; volle Namen gehen auch"""
    v=V0.copy();miss=[]
    for n,w in macro(**mac).items():
        if n in T: i,d=T[n];v[i]+=d*w
        elif '-averagecup-averagefirmness' not in n: miss.append(n)
    PAIR=[('incr','decr'),('up','down'),('out','in'),('forward','backward'),('convex','concave'),('compress','uncompress')]
    for n,w in (det or {}).items():
        if n in T: i,d=T[n];v[i]+=d*w;continue
        ok=False
        for p,m in PAIR:
            q=n+'-'+(p if w>=0 else m)
            if q in T: i,d=T[q];v[i]+=d*abs(w);ok=True;break
        if not ok: miss.append(n)
    miss=[m for m in miss if not m.startswith('breast/male')]
    if miss and verbose: print('FEHLT:',miss)
    return v
def both(d):
    """'lr:' Kürzel: 'eyes/*-eye-scale' → l und r"""
    o={}
    for k,w in d.items():
        if '*' in k: o[k.replace('*','l')]=w;o[k.replace('*','r')]=w
        else: o[k]=w
    return o
def joint(v,n): return v[GV['joint-'+n]].mean(0)
def joints(v): return {g[6:]:v[i].mean(0) for g,i in GV.items() if g.startswith('joint-')}
def wmat(names,n=None):
    """Gewichtsmatrix (Punkte × Namen)"""
    n=n or len(V0);A=np.zeros((n,len(names)),np.float32)
    for j,k in enumerate(names):
        if k in W: i,w=W[k];A[i,j]=w
    return A
