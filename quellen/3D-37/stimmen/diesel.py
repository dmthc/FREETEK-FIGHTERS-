# Dieselmotor (selbst berechnet, keine Aufnahme): Zündstöße von sechs Zylindern, Nageln, Auspuff, Lüfter → nahtlose Schleife aus/_diesel.wav
import sys;sys.path.insert(0,'/tmp/ftf/tts/werk')
import klang as K,numpy as np
from scipy.signal import butter,sosfilt,lfilter
SR=K.SR
def reso(x,f,q):
    w=2*np.pi*f/SR;r=np.exp(-w/(2*q));return lfilter([1-r],[1,-2*r*np.cos(w),r*r],x)
def diesel(z=33.0,n=96,saat=5):
    P=int(round(SR/z));N=P*n;r=np.random.default_rng(saat);zyl=np.array([1,.86,1.08,.92,1.12,.84]);vz=np.array([0,.012,-.008,.010,-.012,.004])
    st=np.zeros(N);na=np.zeros(N);tm=np.exp(-np.arange(int(.05*SR))/(.0045*SR));tn=np.exp(-np.arange(int(.03*SR))/(.0030*SR))
    for i in range(n):
        k=(i%6);t=int((i+vz[k]+r.normal(0,.006))*P)%N;a=zyl[k]*(1+r.normal(0,.05));
        idx=(t+np.arange(len(tm)))%N;st[idx]+=tm*a
        idx=(t+int(.0012*SR)+np.arange(len(tn)))%N;na[idx]+=tn*r.standard_normal(len(tn))*a*(1+r.normal(0,.18))
    x3=lambda x:np.concatenate([x,x,x]);m=lambda y:y[N:2*N]
    a=x3(st-st.mean());b=x3(na)
    tief=m(reso(a,66,2.6))*1.0+m(reso(a,99,3.0))*.8+m(reso(a,168,3.2))*.5
    nag=m(reso(b,640,3))*1.0+m(reso(b,1180,4))*.9+m(reso(b,2300,4))*.55+m(reso(b,3600,3))*.22
    ro=r.standard_normal(N);R3=np.concatenate([ro,ro,ro]);luft=m(sosfilt(butter(2,[180,1500],'band',fs=SR,output='sos'),R3));t=np.arange(N)/SR
    hu=1+.28*np.cos(2*np.pi*z*t);luft=luft*hu
    n_=lambda y:y/np.sqrt(np.mean(y**2));y=n_(tief)*.62+n_(nag)*.78+n_(luft)*.42;y=np.tanh(y*.70);return y/np.max(np.abs(y))*.9
if __name__=='__main__':
    y=diesel();K.sf.write(K.B+'aus/_diesel.wav',y,SR,subtype='PCM_16');S=np.abs(np.fft.rfft(y))**2;f=np.fft.rfftfreq(len(y),1/SR);t=S.sum();print('Länge',len(y)/SR,'Bänder',[round(100*S[(f>=a)&(f<b)].sum()/t) for a,b in[(20,80),(80,200),(200,500),(500,1500),(1500,4000),(4000,12000)]],'Naht',abs(y[0]-y[-1]))
