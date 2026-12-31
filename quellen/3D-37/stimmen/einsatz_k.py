import numpy as np
from scipy.signal import butter,sosfilt
def k(w,sr,hp):   # Hörgewichtung grob: Hochpass + Höhenanhebung; Handy: erst ab 350 Hz
    w=w.mean(1) if w.ndim>1 else w;x=sosfilt(butter(2 if hp<200 else 3,hp,'high',fs=sr,output='sos'),w);h=sosfilt(butter(1,1700,'high',fs=sr,output='sos'),x);return x+h*.58
def db(x):return 20*np.log10(np.sqrt(np.mean(x**2))+1e-7)
