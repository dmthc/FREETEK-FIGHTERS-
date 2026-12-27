# wahl.py <sprache> <teil> <teile> [regex]: beste Fassung je Zeile wählen (Spracherkennung), bearbeiten, Lippenzeiten bestimmen → fertig/<sprache>_<id>.wav + .json
import sys,os,re,json,glob,time;sys.path.insert(0,'/tmp/ftf/tts/werk')
import numpy as np;from rollen import *;import klang as K
from scipy.signal import resample_poly;from faster_whisper import WhisperModel;from faster_whisper.audio import pad_or_trim;from faster_whisper.tokenizer import Tokenizer
lang,k,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);rx=sys.argv[4] if len(sys.argv)>4 else ''
M=WhisperModel(B+'whisper',device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('TH','1')),local_files_only=True);T=Tokenizer(M.hf_tokenizer,True,task='transcribe',language=lang)
def worte(w,s):
    x=resample_poly(w,160,441).astype(np.float32);f=M.feature_extractor(x);nf=f.shape[-1];e=M.encode(pad_or_trim(f));a=M.find_alignment(T,[T.encode(' '+s)],e,min(nf,3000))[0]
    return [(q['word'],float(q['start']),float(q['end']),float(q['probability'])) for q in a if q['word'].strip()]
SR=K.SR;os.makedirs(B+'fertig',exist_ok=True)
for z in liste(lang):
    key='%s:%d:%d'%(z['k'],z['i'],z['j'])
    if z['id']%n!=k or(rx and not re.search(rx,key)):continue
    R=ROLLE[z['wer']];A=akt(z);kr=A.get('kraft',0);ha=A.get('hauch',0);fl=A.get('fl',0);ST=text(z,lang);teile=[];info=[]
    for si,s in enumerate(ST):
        C=[]
        for f in sorted(glob.glob(B+'roh/%s/%d_%d_*.npy'%(lang,z['id'],si))):
            w=np.load(f).astype(np.float64);w,_=K.trimm(w);W=worte(w,s)
            if not W:continue
            p=float(np.mean([q[3] for q in W]));mi=min(q[3] for q in W if len(q[0].strip())>2) if any(len(q[0].strip())>2 for q in W) else p;g=K.grund(w,55 if z['wer']!='jess' else 110,330 if z['wer']!='jess' else 520);sd=float(np.std(12*np.log2(g/np.median(g)))) if len(g)>5 else 0
            C.append(dict(w=w,W=W,p=p,mi=mi,sd=sd,f=float(np.median(g)) if len(g) else 0,d=len(w)/SR,n=f.split('_')[-1][:-4]))
        if not C:print('KEINE FASSUNG',lang,key,s);continue
        best=max(c['p']*.6+c['mi']*.4 for c in C);G=[c for c in C if c['p']*.6+c['mi']*.4>best-.07];md=np.median([c['d'] for c in G]);w0=A.get('wahl','')
        wert={'lebhaft':lambda c:c['sd'],'hoch':lambda c:c['f']/60+c['sd']*.6,'trocken':lambda c:-c['sd']}.get(w0,lambda c:-abs(c['sd']-3)*.35+c['p']*4)
        c=max(G,key=lambda c:wert(c)-abs(c['d']-md)*1.2);teile.append((s,c));info.append('%s p%.2f/%.2f sd%.1f f%.0f %.2fs (%d/%d)'%(c['n'],c['p'],c['mi'],c['sd'],c['f'],c['d'],len(G),len(C)))
    if not teile:continue
    # zusammensetzen
    aus=[];an=[];tx='';t=0.0;pau=A.get('pause',.18)
    if A.get('vor')=='keuch':
        x=K.keuch(3);aus.append(x);ts='ah ha ah ';an+=[[.02,0],[.42,2],[.50,3],[.78,5],[.86,6],[1.24,8]];tx+=ts;t+=len(x)/SR
    if A.get('vor')=='lach':
        x=K.lach(150,1.45);aus.append(x);h=int(SR*.02);e=K.rms(x,.02);ts='ha ha ha ha ha ha ';an+=[[.03+i*.238,i*3] for i in range(6)]+[[1.44,18]];tx+=ts;t+=len(x)/SR
    for i,(s,c) in enumerate(teile):
        w=K.stimme(c['w'],R.get('f0',1)*(1+.20*kr),R.get('form',1),R.get('rng',1)*(1+.18*kr),R.get('alt',0),0 if z['wer']=='jess' else 1)
        if kr:w=K.hoch(w,1500,5.5*kr);m=np.max(np.abs(w));w=np.tanh(w/m*(1+1.3*kr))*m
        if fl or ha:
            y=K.fl(w);y*=np.sqrt(np.mean(w**2)/np.mean(y**2))
            w=y if fl else w*(1-.42*ha)+y*.52*ha
        if len(aus) and i==0:aus.append(np.zeros(int(SR*.04)));t+=.04
        if i:aus.append(np.zeros(int(SR*pau)));t+=int(SR*pau)/SR
        # Lippenzeiten: Wortanfang und -ende → Buchstabe im gesprochenen Text
        pos=0
        for q in c['W']:
            wo=q[0].strip();j=s.find(wo,pos)
            if j<0:continue
            an+=[[t+q[1],len(tx)+j],[t+max(q[1]+.04,q[2]),len(tx)+j+len(wo)]];pos=j+len(wo)
        tx+=s+(' ' if i<len(teile)-1 else '');aus.append(w);t+=len(w)/SR
    w=np.concatenate(aus);w=K.sosfilt(K.butter(2,75,'high',fs=SR,output='sos'),w)
    if A.get('dumpf'):w=w*.35+K.band(w,160,1500)*.95
    if A.get('fern'):
        w=K.band(w,380,2900);o=np.zeros(len(w)+int(1.1*SR))
        for d,g in[(0,1),(.19,.36),(.37,.24),(.58,.13),(.83,.07)]:o[int(d*SR):int(d*SR)+len(w)]+=w*g
        w=o
    w=K.laut(w,{0:-19.5}.get(0)+(-3.5 if fl else -2*ha)+1.2*kr);n0=int(.03*SR);w[-n0:]*=np.linspace(1,0,n0)
    # Lippenzeiten aufräumen: aufsteigend
    A2=[];lt=-1;li=-1
    for a,b in an:
        a=max(a,lt+.01);b=max(b,li);A2.append([round(a,2),int(b)]);lt,li=a,b
    K.sf.write(B+'fertig/%s_%d.wav'%(lang,z['id']),w,SR,subtype='PCM_16');json.dump(dict(wer=z['wer'],t=z['t'],s=tx,d=round(len(w)/SR,2),a=A2,T=z['T'],key=key,info=info),open(B+'fertig/%s_%d.json'%(lang,z['id']),'w'),ensure_ascii=False)
    print('%2d %-14s %-9s %.2f/%.2f s %s | %s'%(z['id'],key,z['wer'],len(w)/SR,z['T'],'ZU LANG' if len(w)/SR>z['T']-.1 else '',' || '.join(info)),flush=True)
