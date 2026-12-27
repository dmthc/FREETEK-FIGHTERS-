# gen.py <sprache> <teil> <teile> <fassungen> [regex]: Rohaufnahmen → roh/<sprache>/<id>_<stück>_<saat>.npy
import sys,os,re,time;sys.path.insert(0,'/tmp/ftf/tts/werk')
import numpy as np;from rollen import *;from stimme import sprich
lang,k,n,F=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);rx=sys.argv[5] if len(sys.argv)>5 else ''
os.makedirs(B+'roh/'+lang,exist_ok=True);t0=time.time();c=0
for z in liste(lang):
    key='%s:%d:%d'%(z['k'],z['i'],z['j'])
    if z['id']%n!=k or(rx and not re.search(rx,key)):continue
    R=ROLLE[z['wer']];A=akt(z);tp=R['tempo']*A.get('tempo',1)*(1+.05*A.get('kraft',0))
    for si,s in enumerate(text(z,lang)):
        for sa in range(1,F+1):
            f=B+'roh/%s/%d_%d_%d.npy'%(lang,z['id'],si,sa)
            if os.path.exists(f) and not rx:continue
            w,d=sprich(s,R['v'],lang,tempo=tp,saat=sa*7+z['id'],schritte=14);np.save(f,w.astype(np.float32));c+=1
print(lang,'Teil',k,c,'Aufnahmen',round(time.time()-t0),'s')
