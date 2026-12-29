import sys,numpy as np,soundfile as sf,pyloudnorm as pl,warnings;warnings.simplefilter('ignore')
for f in sys.argv[1:]:
    w,sr=sf.read(f);m=pl.Meter(sr);L=m.integrated_loudness(w);x=w.mean(1) if w.ndim>1 else w;h=int(sr*.4);st=[20*np.log10(np.sqrt(np.mean(x[i:i+h]**2))+1e-6) for i in range(0,len(x)-h,h)]
    S=np.abs(np.fft.rfft(x))**2;fr=np.fft.rfftfreq(len(x),1/sr);T=S.sum()+1e-12;B=[(20,120),(120,400),(400,1500),(1500,5000),(5000,16000)]
    print('%-28s %.1f s  %6.1f LUFS  Spitze %.2f  Verlauf %s  Bänder %s'%(f.split('/')[-1],len(x)/sr,L,np.abs(w).max(),' '.join('%d'%v for v in st[:26]),' '.join('%d%%'%round(100*S[(fr>=a)&(fr<b)].sum()/T) for a,b in B)))
