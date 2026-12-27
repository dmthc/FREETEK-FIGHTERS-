import sys,numpy as np,soundfile as sf;from scipy.signal import resample_poly;from faster_whisper import WhisperModel
m=WhisperModel('/tmp/ftf/tts/whisper',device='cpu',compute_type='int8',cpu_threads=4,local_files_only=True)
def lade(f):
    w,sr=sf.read(f);w=w.mean(1) if w.ndim>1 else w;from math import gcd;g=gcd(sr,16000);return resample_poly(w,16000//g,sr//g).astype(np.float32)
if __name__=='__main__':
    for f in sys.argv[1:]:
        seg,i=m.transcribe(lade(f),language='de',beam_size=5,word_timestamps=True,condition_on_previous_text=False)
        w=[x for s in seg for x in s.words];print(f.split('/')[-1],'|',''.join(x.word for x in w).strip(),'| sicher %.2f'%(sum(x.probability for x in w)/max(1,len(w))))
