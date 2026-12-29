# Lautheit so, wie ein Handy-Lautsprecher sie wiedergibt (Hochpass 350 Hz)
import sys,numpy as np,soundfile as sf,pyloudnorm as pl,warnings;warnings.simplefilter('ignore')
from scipy.signal import butter,sosfilt
for f in sys.argv[1:]:
    w,sr=sf.read(f);S=butter(3,350,'high',fs=sr,output='sos');x=sosfilt(S,w,axis=0);m=pl.Meter(sr);print('%-24s voll %.1f LUFS   Handy %.1f LUFS'%(f.split('/')[-1],m.integrated_loudness(w),m.integrated_loudness(x)))
