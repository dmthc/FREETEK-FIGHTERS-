# Nachbearbeitung der Aufnahmen: Besetzung (Tonhöhe, Formanten, Melodie), Rufen, Flüstern, Keuchen/Lachen davor, Lautheit
import numpy as np,soundfile as sf,parselmouth as pm,pyworld as pw,subprocess,os
from parselmouth.praat import call
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
SR=44100;B='/tmp/ftf/tts/';G=B+'gsfx/package/public/sounds/'
def lade(f):
    o=B+'aus/_l%d.wav'%os.getpid();subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ac','1','-ar',str(SR),o],check=True);w,_=sf.read(o);return w.astype(np.float64)
def rms(w,h=.03):
    n=int(SR*h);m=len(w)//n;return np.sqrt(np.mean(w[:m*n].reshape(m,n)**2,1)+1e-14) if m else np.array([1e-7])
def trimm(w,db=-38,vor=.03,nach=.09):
    e=rms(w,.01);p=np.percentile(e,97);k=np.where(e>p*10**(db/20))[0]
    if not len(k):return w,0
    a=max(0,int((k[0]*.01-vor)*SR));b=min(len(w),int((k[-1]*.01+.01+nach)*SR));o=w[a:b].copy();n=int(.006*SR);o[:n]*=np.linspace(0,1,n);n=min(len(o),int(.05*SR));o[-n:]*=np.linspace(1,0,n)**1.5;return o,a/SR
def grund(w,lo=60,hi=500):
    p=pm.Sound(w,SR).to_pitch(.01,lo,hi).selected_array['frequency'];return p[p>0]
def stimme(w,f0=1,form=1,rng=1,alt=0,mann=1):
    lo,hi=(55,330) if mann else (110,520);f=grund(w,lo,hi)
    if len(f)<8:return w
    s=pm.Sound(w,SR)
    if abs(f0-1)>.01 or abs(form-1)>.01 or abs(rng-1)>.02:s=call(s,'Change gender',lo,hi,form,float(np.median(f)*f0),rng,1.0)
    if alt:
        m=call(s,'To Manipulation',.01,lo,hi);t=call(m,'Extract pitch tier');call(t,'Formula','self*(1+0.014*sin(2*pi*5.1*x)+randomGauss(0,0.012))');call([m,t],'Replace pitch tier');s=call(m,'Get resynthesis (overlap-add)')
    return np.asarray(s.values[0],dtype=np.float64)
def fl(w):   # geflüsterte Fassung: gleiche Lautformen, Rauschen statt Stimmton
    w=np.ascontiguousarray(w,dtype=np.float64);f,t=pw.harvest(w,SR);sp=pw.cheaptrick(w,f,t,SR);y=pw.synthesize(np.zeros_like(f),sp,np.ones_like(sp),SR);y=y[:len(w)];y=np.pad(y,(0,len(w)-len(y)))
    lo=sosfilt(butter(2,650,'low',fs=SR,output='sos'),y);return (y-.82*lo)*1.5
def hoch(w,fc,db):
    h=sosfiltfilt(butter(1,fc,'high',fs=SR,output='sos'),w);return w+h*(10**(db/20)-1)
def band(w,lo,hi):return sosfilt(butter(3,[lo,hi],'band',fs=SR,output='sos'),w)
def laut(w,ziel=-19.5,spitze=-1.2):   # gemittelte Lautheit der gesprochenen Teile, dann Spitzen weich begrenzen
    k=hoch(sosfilt(butter(2,110,'high',fs=SR,output='sos'),w),1800,3.5);e=rms(k,.05);e=e[e>e.max()*.08];g=10**(ziel/20)/np.sqrt(np.mean(e**2));w=w*g;L=10**(spitze/20)
    a=np.abs(w);k=.72*L
    return np.where(a>k,np.sign(w)*(k+(L-k)*np.tanh((a-k)/(L-k))),w)
def keuch(n=3,p=.92):   # Atemzüge aus freien Aufnahmen (CC0): aus, ein, aus
    a,b=lade(G+'opengameart/breath-1.mp3'),lade(G+'opengameart/breath-2.mp3');o=[]
    for i in range(n):
        x=(a if i%2==0 else b).copy();x=resample_poly(x,int(100/p),100) if i%2==0 else x;x=x/np.max(np.abs(x))*(.34 if i%2==0 else .20);x=band(x,220,7000);o+= [x,np.zeros(int(SR*(.05 if i%2==0 else .02)))]
    return np.concatenate(o)
def lach(f0=150,t=1.5):
    w=lade(G+'opengameart/laugh-1.mp3');f=grund(w,80,400);s=call(pm.Sound(w,SR),'Change gender',80,420,.97,f0,1.05,1.0);w=np.asarray(s.values[0]);w=w[:int(t*SR)];n=int(.18*SR);w[-n:]*=np.linspace(1,0,n);return w/np.max(np.abs(w))*.62
