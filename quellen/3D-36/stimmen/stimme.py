# Sprachausgabe mit dem frei nutzbaren Modell Supertonic 3 (Supertone, OpenRAIL-M), lokal über onnxruntime
import json,re,os,numpy as np,onnxruntime as ort
from unicodedata import normalize
B='/tmp/ftf/tts/modell/'
so=ort.SessionOptions();so.intra_op_num_threads=int(os.environ.get('TH','3'));so.log_severity_level=3
S={n:ort.InferenceSession(B+n+'.onnx',so,providers=['CPUExecutionProvider']) for n in('duration_predictor','text_encoder','vector_estimator','vocoder')}
C=json.load(open(B+'tts.json'));SR=C['ae']['sample_rate'];BCS=C['ae']['base_chunk_size'];CCF=C['ttl']['chunk_compress_factor'];LD=C['ttl']['latent_dim']
IDX=np.fromfile(B+'unicode_indexer.bin',dtype=np.int32)
_v=open(B+'voice.bin','rb').read();N=10
TTL=np.frombuffer(_v,np.float32,count=N*50*256,offset=48).reshape(N,50,256).copy();DP=np.frombuffer(_v,np.float32,count=N*8*16,offset=48+N*50*256*4).reshape(N,8,16).copy()
REP={'–':'-','‑':'-','—':'-','“':'"','”':'"','„':'"','‘':"'",'’':"'",'…':'...'}
def vor(t,lang):
    for a,b in REP.items():t=t.replace(a,b)
    t=normalize('NFKD',t);t=re.sub(r'\s+',' ',t).strip()
    if not re.search(r"[.!?;:,'\")]$",t):t+='.'
    return f'<{lang}>{t}</{lang}>'
def mische(w):   # Stimmen mischen: {index:gewicht}
    s=sum(w.values());return sum(TTL[i]*(g/s) for i,g in w.items())[None].astype(np.float32),sum(DP[i]*(g/s) for i,g in w.items())[None].astype(np.float32)
def sprich(text,stimme,lang='de',tempo=1.05,schritte=12,saat=1,dauer=None):
    ttl,dp=mische(stimme if isinstance(stimme,dict) else {stimme:1})
    t=vor(text,lang);ids=np.array([[IDX[ord(c)] if ord(c)<65536 else -1 for c in t]],np.int64)
    fehl=[c for c,i in zip(t,ids[0]) if i<0]
    if fehl:print('  unbekannte Zeichen',fehl,t)
    m=np.ones((1,1,ids.shape[1]),np.float32)
    d=S['duration_predictor'].run(None,{'text_ids':ids,'style_dp':dp,'text_mask':m})[0]/tempo
    if dauer:d=np.array([dauer],np.float32)
    emb=S['text_encoder'].run(None,{'text_ids':ids,'style_ttl':ttl,'text_mask':m})[0]
    cs=BCS*CCF;wl=int(d[0]*SR);ll=int((d[0]*SR+cs-1)/cs);r=np.random.RandomState(saat);x=r.randn(1,LD*CCF,ll).astype(np.float32)
    lm=np.ones((1,1,ll),np.float32);n=np.array([schritte],np.float32)
    for k in range(schritte):
        x=S['vector_estimator'].run(None,{'noisy_latent':x,'text_emb':emb,'style_ttl':ttl,'text_mask':m,'latent_mask':lm,'current_step':np.array([k],np.float32),'total_step':n})[0]
    w=S['vocoder'].run(None,{'latent':x})[0].reshape(-1)[:wl];return w,float(d[0])
