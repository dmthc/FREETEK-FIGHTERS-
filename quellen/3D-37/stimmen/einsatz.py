# Wie laut ist jeder neue Klang im Kampf – gegen die Musik und gegen die vorhandenen Geräusche? python -I werk/einsatz.py <nur-neu-prefix> <nur-musik.wav> [nur-alt.wav]
import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
def k(w,sr,hp):   # Hörgewichtung grob: Hochpass + Höhenanhebung; Handy: erst ab 350 Hz
    w=w.mean(1) if w.ndim>1 else w;x=sosfilt(butter(2 if hp<200 else 3,hp,'high',fs=sr,output='sos'),w);h=sosfilt(butter(1,1700,'high',fs=sr,output='sos'),x);return x+h*.58
def db(x):return 20*np.log10(np.sqrt(np.mean(x**2))+1e-7)
P=sys.argv[1];n,sr=sf.read(P+'.wav');m,_=sf.read(sys.argv[2]);a=sf.read(sys.argv[3])[0] if len(sys.argv)>3 else None;E=json.load(open(P+'.json'))['NEU'];Z={}
for hp,name in((90,'voll'),(350,'Handy')):
    N,M=k(n,sr,hp),k(m,sr,hp);A=k(a,sr,hp) if a is not None else None;g=[db(M[i:i+int(.4*sr)]) for i in range(0,len(M)-int(.4*sr),int(.4*sr))];mu=np.median(g)
    for t,nm,v,r,p in E:
        i=int((t+.004)*sr);h=int(.12*sr);w=.45 if nm[:3] in('ruf','sch','hel') else .12;s=N[i:i+int((w+.12)*sr)]
        if len(s)<h+10:continue
        q=''.join(c for c in nm if not c.isdigit());Z.setdefault(q,{}).setdefault(name,[]).append(max(db(s[x:x+h]) for x in range(0,len(s)-h,441))-mu)
    print(name,'Musik',round(mu,1),'dB', 'alte Geräusche (lauteste 10%% der 120-ms-Fenster) %+.1f dB'%(np.percentile([db(A[i:i+int(.12*sr)]) for i in range(0,len(A)-int(.12*sr),int(.12*sr))],90)-mu) if A is not None else '')
for q in sorted(Z,key=lambda q:-np.median(Z[q]['voll'])):print('%-14s ×%-3d gegen Musik: voll %+5.1f dB   Handy %+5.1f dB'%(q,len(Z[q]['voll']),np.median(Z[q]['voll']),np.median(Z[q]['Handy'])))
