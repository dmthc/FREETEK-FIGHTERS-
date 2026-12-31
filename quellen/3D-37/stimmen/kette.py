# Kettenverstärkung aus einer Messung: gemessener Pegel − Pegel der Aufnahme − Lautstärke
import sys,json,re,numpy as np,soundfile as sf;sys.path.insert(0,'/tmp/ftf/tts/werk')
from einsatz_k import k,db
B='/tmp/ftf/tts/';P=json.load(open(B+'aus/_eich.json'));Q={a.split(':')[1]:np.median([x[0] for x in b]) for a,b in P.items()};Z={}
for f in sys.argv[1:]:
    n,sr=sf.read(f+'.wav');N=k(n,sr,90);E=[e for e in json.load(open(f+'.json'))['NEU']]
    for i,(t,nm,v,r,p) in enumerate(E):
        if any(abs(e[0]-t)<.16 and j!=i for j,e in enumerate(E)):continue   # nur einzeln stehende
        q=re.sub(r'\d+$','',nm);a=int(t*sr);s=N[a:a+int(.3*sr)]
        if q not in Q or len(s)<9000:continue
        h=int(.12*sr);m=max(db(s[x:x+h]) for x in range(0,len(s)-h,441));Z.setdefault(q,[]).append((m-Q[q]-20*np.log10(v),m,v))
for q,L in Z.items():print('%-8s ×%d Kette %+.1f dB (%.1f…%.1f)  gemessen %s'%(q,len(L),np.median([x[0] for x in L]),min(x[0] for x in L),max(x[0] for x in L),' '.join('%.0f@%.2f'%(m,v) for _,m,v in L[:8])))
