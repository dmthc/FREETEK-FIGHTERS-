# Eichung: Pegel jeder Aufnahme (lauteste 120 ms, voll/Handy) und Kettenverstärkung aus einer Messung → Vorschlag für die Gruppen-Lautstärken
import sys,json,re,base64,subprocess,numpy as np,soundfile as sf;sys.path.insert(0,'/tmp/ftf/tts/werk')
from einsatz_k import k,db
B='/tmp/ftf/tts/';J={n:json.load(open(B+'ton/%s.json'%n)) for n in('kmp','ger')}
def lad(z):
    open(B+'aus/_e.mp3','wb').write(base64.b64decode(z[0]));subprocess.run(['ffmpeg','-v','error','-y','-i',B+'aus/_e.mp3','-ac','1','-ar','44100',B+'aus/_e.wav'],check=True);return sf.read(B+'aus/_e.wav')[0]
def pe(w,hp):
    y=k(w,44100,hp);h=int(.12*44100);y=np.pad(y,(0,max(0,h-len(y)+10)));return max(db(y[i:i+h]) for i in range(0,max(1,len(y)-h),441))
P={}
for p,D in J.items():
    for n in D:
        q=re.sub(r'\d+$','',n)
        if p=='ger' and q not in('stb','stg','laub','metl','metm','klick','plumps','platsch','rums','eisen','holz','brett','blech','stoff','klopf'):continue
        w=lad(D[n]);P.setdefault((p,q),[]).append((pe(w,90),pe(w,350)))
json.dump({'%s:%s'%a:b for a,b in P.items()},open(B+'aus/_eich.json','w'))
for (p,q),L in sorted(P.items()):print('%s:%-9s ×%d  voll %6.1f  Handy %6.1f   (Streuung %.1f)'%(p,q,len(L),np.median([a for a,_ in L]),np.median([b for _,b in L]),np.ptp([a for a,_ in L])))
