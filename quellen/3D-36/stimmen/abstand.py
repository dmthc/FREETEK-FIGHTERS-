# Wie weit liegt die Stimme über dem Rest, solange sie spricht? python -I abstand.py <szene>
import sys,json,numpy as np,soundfile as sf
B='/tmp/ftf/s36/ton/';n=sys.argv[1]
st,sr=sf.read(B+n+'_st.wav');J=json.load(open(B+n+'.json'));O={}
for k in('mus','fx','am'):
    try:O[k]=sf.read(B+n+'_'+k+'.wav')[0]
    except Exception:pass
from scipy.signal import butter,sosfilt
S=butter(4,[300,5000],'band',fs=sr,output='sos')
def r(w,a,b):
    x=sosfilt(S,w.mean(1))[int(a*sr):int(b*sr)];return 20*np.log10(np.sqrt(np.mean(x**2))+1e-7) if len(x) else -140
for e in J['EV']:
    if len(e)>4 and e[3]=='STIMME':
        a=e[0];b=a+max(1.2,min(4.5,len(e[4])*.055));v=r(st,a,b);print('%-9s %5.1f s Stimme %.1f dB | %s | %s'%(e[1],a,v,' '.join('%s %.0f'%(k,r(w,a,b)-v) for k,w in O.items()),e[4][:46]))
