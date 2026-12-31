# Rufe der Polizei im Kampf: jedes Land ruft in seiner Sprache. Alle Stimmen sind frei erfundene Mischungen der Grundstimmen des Sprachmodells.
# python -I werk/rufe.py gen <teil> <teile>   |   python -I werk/rufe.py wahl <teil> <teile>   |   python -I werk/rufe.py packen
import sys,os,json,time,glob;sys.path.insert(0,'/tmp/ftf/tts/werk')
import numpy as np
B='/tmp/ftf/tts/'
# Land im Spiel → Sprache; Mehrzahl oder neutrale Formen, damit es zu allen vier Figuren passt
# s1–s5: genau die Rufe, die im Spiel als Text über den Köpfen stehen (LV.say); zug/hilf/vors: Zurufe untereinander
R={1:('pl',dict(s1='Stój! Policja!',s2='Wyłącz muzykę!',s3='Koniec imprezy!',s4='Dokumenty!',s5='Ręce do góry!',zug='Łapać ich!',hilf='Wsparcie! Szybko!',vors='Uwaga!')),
   2:('fr',dict(s1='Arrêtez ! Police !',s2='La fête est finie !',s3='Halte-là !',s4='Vos papiers !',s5='Bande de teufeurs !',zug='Attrapez-les !',hilf='Des renforts ! Vite !',vors='Attention !')),
   3:('de',dict(s1='Halt! Polizei!',s2='Stehen bleiben!',s3='Musik aus!',s4='Papiere bitte!',s5='Ruhestörung!',zug='Schnappt sie euch!',hilf='Verstärkung! Schnell!',vors='Vorsicht!')),
   4:('cs',dict(s1='Stůj! Policie!',s2='Vypněte to!',s3='Konec párty!',s4='Doklady!',s5='Rušení nočního klidu!',zug='Chyťte je!',hilf='Posily! Rychle!',vors='Pozor!')),
   5:('nl',dict(s1='Stop! Politie!',s2='Muziek uit!',s3='Handen omhoog!',s4='Doorlopen!',s5='Geen feest meer!',zug='Pak ze!',hilf='Versterking! Snel!',vors='Pas op!')),
   6:('it',dict(s1='Alt! Polizia!',s2='Spegni la musica!',s3='Fermi tutti!',s4='Documenti!',s5='La festa è finita!',zug='Prendeteli!',hilf='Rinforzi! Presto!',vors='Attenzione!'))}
# Stimmen: a jung, b tief (Schläger, Schild), c Frau
V=dict(a=dict(v={5:.5,7:.5},tempo=1.08,f0=1.16,form=1.0,mann=1),b=dict(v={6:.55,9:.45},tempo=1.0,f0=1.02,form=.93,mann=1),c=dict(v={1:.4,3:.6},tempo=1.06,f0=1.12,form=1.0,mann=0))
# Schmerz und Anstrengung (ohne Sprache): Text für das Sprachmodell
S=dict(au=['Au!','Ah!','Uh!'],aah=['Aaaah!','Aaargh!','Oaaah!'],uff=['Uff!','Hmpf!','Uh!'],ha=['Ha!','Hah!','Hey!'])
HV=dict(jess=dict(v={1:.65,3:.35},tempo=1.0,f0=1.08,form=1.0,mann=0),dimitri=dict(v=5,tempo=1.0,f0=1.05,form=1.0,mann=1),andi=dict(v=8,tempo=1.0,f0=.98,form=.965,mann=1),gio=dict(v={5:.4,7:.6},tempo=1.0,f0=1.1,form=1.02,mann=1))
def liste():
    L=[]
    for n,(lg,T) in R.items():
        for k,t in T.items():
            for v in 'abc':L.append(('%d%s_%s'%(n,v,k),lg,t,V[v],'ruf'))
    for v,q in list(V.items())+list(HV.items()):
        for k,ts in S.items():
            for i,t in enumerate(ts):L.append(('%s_%s%d'%(v,k,i+1),'de',t,q,'laut'))
    return L
if __name__=='__main__':
    was=sys.argv[1];L=liste()
    if was=='gen':
        from stimme import sprich
        k,n=int(sys.argv[2]),int(sys.argv[3]);t0=time.time();c=0
        for i,(id,lg,t,q,art) in enumerate(L):
            if i%n!=k:continue
            for sa in range(1,(5 if art=='laut' else 4)):
                f=B+'roh/ruf/%s_%d.npy'%(id,sa)
                if os.path.exists(f):continue
                w,d=sprich(t,q['v'],lg,tempo=q['tempo'],saat=sa*13+i,schritte=12);np.save(f,w.astype(np.float32));c+=1
            if time.time()-t0>1500:break
        print('Teil',k,c,'Aufnahmen',round(time.time()-t0),'s')

    elif was=='wahl':
        # beste Fassung je Ruf (Spracherkennung), dann zum Ruf formen: höher, heller, lauter; Schmerzlaute nach Länge und Stimmhaftigkeit
        import klang as K
        from scipy.signal import resample_poly
        k,n=int(sys.argv[2]),int(sys.argv[3]);SR=K.SR;os.makedirs(B+'fertig_ruf',exist_ok=True);M=None;TK={}
        def worte(w,s,lg):
            global M
            from faster_whisper import WhisperModel;from faster_whisper.audio import pad_or_trim;from faster_whisper.tokenizer import Tokenizer
            if M is None:M=WhisperModel(B+'whisper',device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('TH','1')),local_files_only=True)
            T=TK.get(lg) or TK.setdefault(lg,Tokenizer(M.hf_tokenizer,True,task='transcribe',language=lg))
            x=resample_poly(w,160,441).astype(np.float32);f=M.feature_extractor(x);nf=f.shape[-1];e=M.encode(pad_or_trim(f));a=M.find_alignment(T,[T.encode(' '+s)],e,min(nf,3000))[0]
            return [float(q['probability']) for q in a if q['word'].strip()]
        for i,(id,lg,t,q,art) in enumerate(L):
            if i%n!=k:continue
            C=[]
            for f in sorted(glob.glob(B+'roh/ruf/%s_?.npy'%id)):
                w=np.load(f).astype(np.float64);w,_=K.trimm(w,-32 if art=='laut' else -38);d=len(w)/SR;g=K.grund(w,60 if q['mann'] else 110,420 if q['mann'] else 620);fr=len(g)*.01/max(d,.01);f0=float(np.median(g)) if len(g) else 0
                if art=='ruf':
                    p=worte(w,t,lg)
                    if p:C.append((np.mean(p)*.6+min(p)*.4+min(.12,f0/2500),w,d,f0,fr,np.mean(p),f))
                else:
                    ziel={'au':.36,'aah':.8,'uff':.32,'ha':.28}[id.split('_')[1][:-1]];C.append((fr*1.2-abs(np.log(max(d,.05)/ziel))*.9,w,d,f0,fr,0,f))
            if not C:print('KEINE',id);continue
            C.sort(key=lambda c:-c[0]);c=C[0];w=c[1]
            if art=='ruf':
                w=K.stimme(w,q['f0']*1.06,q['form'],1.22,0,q['mann']);w=K.hoch(w,1500,5.5);m=np.max(np.abs(w));w=np.tanh(w/m*2.4)*m;z=-15.5
            else:
                # Schmerz und Anstrengung: Tonhöhe fällt, Ansatz hart
                import parselmouth as pm;from parselmouth.praat import call
                a=id.split('_')[1][:-1];lo,hi=(60,420) if q['mann'] else (110,620);st,en={'au':(1.32,.80),'aah':(1.45,.72),'uff':(1.10,.74),'ha':(1.24,.95)}[a]
                w=K.stimme(w,q['f0'],q['form'],.9,0,q['mann']);d=len(w)/SR
                try:
                    s=pm.Sound(w,SR);mm=call(s,'To Manipulation',.01,lo,hi);tt=call(mm,'Extract pitch tier');call(tt,'Formula','self*(%g+(%g-%g)*x/%g+randomGauss(0,0.018))'%(st,en,st,d));call([mm,tt],'Replace pitch tier');w=np.asarray(call(mm,'Get resynthesis (overlap-add)').values[0],dtype=np.float64)
                except Exception as x:print('Tonhöhe',id,x)
                r=np.random.default_rng(i);n0=len(w);ra=K.band(r.standard_normal(n0),900,5200);e=np.interp(np.arange(n0),np.arange(len(K.rms(w,.01)))*.01*SR,K.rms(w,.01));w=w+ra*e*(.22 if a!='uff' else .42)
                w=K.hoch(w,1500,4);m=np.max(np.abs(w));w=np.tanh(w/m*2.6)*m;h=int(.004*SR);w[:h]*=np.linspace(0,1,h);z=-15.5
            w=K.sosfilt(K.butter(2,95,'high',fs=SR,output='sos'),w);w=K.laut(w,z);h=min(len(w)//4,int(.05*SR));w[-h:]*=np.linspace(1,0,h);np.save(B+'fertig_ruf/%s.npy'%id,w.astype(np.float32))
            print('%-10s %-26s p %.2f  %.2f s  f0 %3.0f→%3.0f  stimmhaft %.2f  von %d'%(id,t,c[5],len(w)/SR,c[3],float(np.median(K.grund(w,60,700))) if len(K.grund(w,60,700)) else 0,c[4],len(C)),flush=True)
    elif was=='merken':
        # gewählte Fassung aus dem Protokoll der Auswahl zurückfinden (Länge + Tonhöhe) → aus/_rufwahl.json
        import klang as K,re
        P={}
        for f in sorted(glob.glob(B+'aus/_rw?.txt')):
            for z in open(f,encoding='utf-8'):
                m=re.match(r'(\S+)\s+(.+?)\s+p ([\d.]+)\s+([\d.]+) s\s+f0\s+(\d+)→',z)
                if m:P[m[1]]=(float(m[3]),float(m[4]),int(m[5]))
        W={}
        for id,lg,t,q,art in L:
            if id not in P:print('fehlt im Protokoll',id);continue
            p,d,f0=P[id];C=[]
            for f in sorted(glob.glob(B+'roh/ruf/%s_?.npy'%id)):
                w=np.load(f).astype(np.float64);w,_=K.trimm(w,-32 if art=='laut' else -38);g=K.grund(w,60 if q['mann'] else 110,420 if q['mann'] else 620);C.append((abs(len(w)/K.SR-d)*60+abs((float(np.median(g)) if len(g) else 0)-f0),f))
            C.sort();W[id]=[os.path.basename(C[0][1]),p,round(C[0][0],2)]
        json.dump(W,open(B+'aus/_rufwahl.json','w'));print(len(W),'gemerkt, größte Abweichung',max(v[2] for v in W.values()))
    elif was=='form':
        # Rufen statt Sprechen: deutlich höhere Stimme, gedehnt, hell, gepresst; Schreie fallen in der Tonhöhe und sind rau
        import klang as K,parselmouth as pm;from parselmouth.praat import call
        SR=K.SR;W=json.load(open(B+'aus/_rufwahl.json'));os.makedirs(B+'fertig_ruf',exist_ok=True)
        HF={'a':(1.50,1.02),'b':(1.45,.95),'c':(1.24,1.0)};LF={'a':1.0,'b':.92,'c':.80,'jess':.74,'andi':.90,'gio':1.0,'dimitri':.94}
        rau=lambda w,t,i:w*(1+t*np.sin(2*np.pi*np.cumsum(72+9*np.sin(np.arange(len(w))/SR*2*np.pi*3.1+i))/SR))
        for i,(id,lg,t,q,art) in enumerate(L):
            w=np.load(B+'roh/ruf/'+W[id][0]).astype(np.float64);w,_=K.trimm(w,-32 if art=='laut' else -38);v=id[1] if art=='ruf' else id.split('_')[0];lo,hi=(60,420) if q['mann'] else (110,620);g=K.grund(w,lo,hi);f=float(np.median(g)) if len(g)>5 else (110 if q['mann'] else 230)
            if art=='ruf':
                a,b=HF[v];s=call(pm.Sound(w,SR),'Change gender',lo,hi,b,min(f*a,{'a':225,'b':175,'c':395}[v]),1.18,1.13);w=np.asarray(s.values[0],dtype=np.float64);w=K.hoch(w,1300,6.5);w=rau(w,.10 if v!='b' else .16,i);m=np.max(np.abs(w));w=np.tanh(w/m*2.9)*m;z=-15.0
            else:
                a=id.split('_')[1][:-1];fx={'au':1.55,'aah':2.05,'uff':1.12,'ha':1.35}[a]*LF[v];st,en={'au':(1.22,.80),'aah':(1.28,.62),'uff':(1.10,.74),'ha':(1.12,.95)}[a];de={'au':1.0,'aah':1.32,'uff':.95,'ha':.85}[a]
                s=call(pm.Sound(w,SR),'Change gender',lo,hi,{'jess':1.0,'c':1.0}.get(v,.98 if v!='b' else .92),f*fx,.8,de);d=s.xmax
                try:
                    mm=call(s,'To Manipulation',.01,lo,900);tt=call(mm,'Extract pitch tier');call(tt,'Formula','self*(%g+(%g-%g)*(x/%g)^1.4+randomGauss(0,0.02))'%(st,en,st,d));call([mm,tt],'Replace pitch tier');s=call(mm,'Get resynthesis (overlap-add)')
                except Exception as x:print('Tonhöhe',id,x)
                w=np.asarray(s.values[0],dtype=np.float64);r=np.random.default_rng(i);n0=len(w);ra=K.band(r.standard_normal(n0),900,5200);e=np.interp(np.arange(n0),np.arange(len(K.rms(w,.01)))*.01*SR,K.rms(w,.01));w=w+ra*e*(.20 if a!='uff' else .42);w=rau(w,{'aah':.28,'au':.12}.get(a,.05),i)
                w=K.hoch(w,1300,4.5);m=np.max(np.abs(w));w=np.tanh(w/m*3)*m;h=int(.004*SR);w[:h]*=np.linspace(0,1,h);z=-15.0
            w=K.sosfilt(K.butter(2,95,'high',fs=SR,output='sos'),w);w=K.laut(w,z);h=min(len(w)//4,int(.06*SR));w[-h:]*=np.linspace(1,0,h);np.save(B+'fertig_ruf/%s.npy'%id,w.astype(np.float32));g=K.grund(w,60,900)
            print('%-12s %-26s %.2f s  f0 %3.0f→%3.0f'%(id,t,len(w)/SR,f,float(np.median(g)) if len(g) else 0))
    elif was=='probe':
        # Gegenprobe mit freier Spracherkennung: versteht man den fertigen Ruf noch?
        import klang as K,re,unicodedata,difflib;from scipy.signal import resample_poly;from faster_whisper import WhisperModel
        k,n=int(sys.argv[2]),int(sys.argv[3]);M=WhisperModel(B+'whisper',device='cpu',compute_type='int8',cpu_threads=1,local_files_only=True)
        rein=lambda s:re.sub('[^a-z ]','',unicodedata.normalize('NFD',s.lower().replace('ł','l').replace('ß','ss')).encode('ascii','ignore').decode()).strip()
        for i,(id,lg,t,q,art) in enumerate(L):
            if art!='ruf' or i%n!=k:continue
            w=np.load(B+'fertig_ruf/%s.npy'%id).astype(np.float64);x=resample_poly(np.concatenate([np.zeros(8000),w,np.zeros(12000)]),160,441).astype(np.float32);S,_=M.transcribe(x,language=lg,beam_size=3,without_timestamps=True,condition_on_previous_text=False);h=' '.join(z.text for z in S).strip()
            print('%.2f %-8s %-26s → %s'%(difflib.SequenceMatcher(None,rein(t),rein(h)).ratio(),id,t,h),flush=True)
    elif was=='nach':
        # Schwache Rufe neu aufnehmen (langsamer, andere Schreibweisen, sechs Versuche), fertig formen und die verständlichste Fassung behalten
        import klang as K,re,unicodedata,difflib,parselmouth as pm;from parselmouth.praat import call;from scipy.signal import resample_poly;from faster_whisper import WhisperModel;from stimme import sprich
        SR=K.SR;M=WhisperModel(B+'whisper',device='cpu',compute_type='int8',cpu_threads=1,local_files_only=True);k,n=int(sys.argv[2]),int(sys.argv[3]);ziel=sys.argv[4].split(',');X=json.loads(sys.argv[5]) if len(sys.argv)>5 else {}
        rein=lambda s:re.sub('[^a-z ]','',unicodedata.normalize('NFD',s.lower().replace('ł','l').replace('ß','ss')).encode('ascii','ignore').decode()).strip();HF={'a':(1.50,1.02),'b':(1.45,.95),'c':(1.24,1.0)}
        for i,(id,lg,t,q,art) in enumerate([z for z in L if z[0] in ziel]):
            if i%n!=k:continue
            best=None;v=id[1]
            for tx in X.get(id[2:],[t]):
                for te in(.86,.96):
                    for sa in range(1,5):
                        w,d=sprich(tx,q['v'],lg,tempo=te,saat=sa*71+i,schritte=14);w,_=K.trimm(np.asarray(w,dtype=np.float64),-38);lo,hi=(60,420) if q['mann'] else (110,620);g=K.grund(w,lo,hi);f=float(np.median(g)) if len(g)>5 else (110 if q['mann'] else 230);a,b=HF[v]
                        s=call(pm.Sound(w,SR),'Change gender',lo,hi,b,min(f*a,{'a':225,'b':175,'c':395}[v]),1.18,1.04);w=np.asarray(s.values[0],dtype=np.float64);w=K.hoch(w,1300,6.5);m=np.max(np.abs(w));w=np.tanh(w/m*2.9)*m;w=K.sosfilt(K.butter(2,95,'high',fs=SR,output='sos'),w);w=K.laut(w,-15);h=min(len(w)//4,int(.06*SR));w[-h:]*=np.linspace(1,0,h)
                        x=resample_poly(np.concatenate([np.zeros(8000),w,np.zeros(12000)]),160,441).astype(np.float32);S,_=M.transcribe(x,language=lg,beam_size=3,without_timestamps=True,condition_on_previous_text=False);hh=' '.join(z.text for z in S).strip();r=difflib.SequenceMatcher(None,rein(t),rein(hh)).ratio()
                        if best is None or r>best[0]+.01:best=(r,w,hh,tx,te,sa)
                        if r>.985:break
                    if best[0]>.985:break
                if best[0]>.985:break
            np.save(B+'fertig_ruf/%s.npy'%id,best[1].astype(np.float32));print('%.2f %-8s %-22s „%s“ Tempo %.2f Saat %d %.2f s → %s'%(best[0],id,t,best[3],best[4],best[5],len(best[1])/SR,best[2]),flush=True)
    elif was=='packen':
        import klang as K,subprocess,base64
        SR=K.SR
        def mp3(w,kb=32,sr=24000):
            t=B+'aus/_r.wav';o=B+'aus/_r.mp3';K.sf.write(t,w,SR,subtype='PCM_16');subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-ac','1','-ar',str(sr),'-c:a','libmp3lame','-b:a',str(kb)+'k','-write_xing','0','-id3v2_version','0',o],check=True);return open(o,'rb').read()
        D={};KM=json.load(open(B+'ton/kmp.json'))
        for id,lg,t,q,art in L:
            f=B+'fertig_ruf/%s.npy'%id
            if not os.path.exists(f):print('FEHLT',id);continue
            w=np.load(f);e=[base64.b64encode(mp3(w)).decode(),round(len(w)/SR,3)]
            if art=='laut':KM[id]=e
            else:D.setdefault(id[0],{})[id[1:]]=e
        for n in D:json.dump(D[n],open(B+'ton/rf%s.json'%n,'w'),separators=(',',':'));print('rf'+n,len(D[n]),'Rufe',os.path.getsize(B+'ton/rf%s.json'%n)//1024,'kB')
        json.dump(KM,open(B+'ton/kmp.json','w'),separators=(',',':'));print('kmp',len(KM),os.path.getsize(B+'ton/kmp.json')//1024,'kB')
