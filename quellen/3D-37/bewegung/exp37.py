# Spiel-Bewegungen für Stand 3D-37 → ../work/p37a.js (gleiche Packung wie p35a). Zusätzliche Art 'luft': eigener Sprungbogen wird herausgerechnet
import sys,json,zlib,base64,numpy as np
from exp import clip,f,I
CL={
# Schritt-Zyklen
'spr':('143_01',.0,.39,dict(fps=40,mode='gang',zyk=True)),
'runB':('009_03',.06,.84,dict(fps=30,mode='gang',zyk=True)),
'jogB':('035_18',.54,1.32,dict(fps=30,mode='gang',zyk=True)),
# Sprünge
'sprA':('127_27',.36,1.34,dict(fps=30,mode='gang',luft=1)),
'sprB':('127_22',.42,1.36,dict(fps=30,mode='gang',luft=1)),
'sprS':('016_10',1.78,3.05,dict(fps=30,mode='gang',luft=1)),
# Rolle, Rutschen, Ducken
'roll':('128_11',.10,1.72,dict(fps=30,mode='gang')),
'rutsch':('128_09',.24,1.02,dict(fps=30,mode='gang')),
'duck':('127_30',.2,1.5,dict(fps=30,mode='gang')),
# Schläge und Tritte
'box':('086_01',33.7,37.5,dict(fps=30,mode='ort')),
'boxB':('086_08',59.4,63.6,dict(fps=30,mode='ort')),
'kikS':('086_08',33.1,34.6,dict(fps=30,mode='ort')),
'kikR':('086_08',37.5,39.2,dict(fps=30,mode='ort')),
'kikF':('143_16',.3,1.35,dict(fps=30,mode='gang')),
# Aufstehen vom Rücken und vom Bauch (für niedergeschlagene Bullen und Helden)
'aufR':('140_08',1.10,5.60,dict(fps=20,mode='ort',yaw='ende')),
'aufB':('140_01',1.10,4.90,dict(fps=20,mode='ort',yaw='ende')),
# Tanzende (Schritte und Arme echter Tänzer, im Spiel auf den Takt gestreckt)
'tzA':('060_12',5.4,14.4,dict(fps=20,mode='ort')),
'tzB':('061_15',3.9,12.9,dict(fps=20,mode='ort')),
'tzC':('060_05',8.6,17.6,dict(fps=20,mode='ort')),
}
raw=b'';M={}
for name,(src,t0,t1,o) in CL.items():
    o=dict(o);lu=o.pop('luft',0);A,sp,leg=clip(src,t0,t1,**o);fps=o['fps'];x={}
    if lu:
        fR,fL=A[:,16],A[:,19];mn=np.minimum(fR,fL);g=np.percentile(mn,20);air=np.where(mn>g+.07)[0]
        # längstes zusammenhängendes Stück
        runs=np.split(air,np.where(np.diff(air)>1)[0]+1);r=max(runs,key=len);a,b=max(0,r[0]-1),min(len(A)-1,r[-1]+1)
        h=A[:,1].copy();base=np.interp(np.arange(len(A)),[a,b],[h[a],h[b]]);d=np.where((np.arange(len(A))>=a)&(np.arange(len(A))<=b),h-base,0)
        for k in(1,16,19):A[:,k]-=d
        x={'a':round(a/fps,3),'b':round(b/fps,3),'h':round(float(d.max()),3)}
    q=np.clip(np.round(A*8192),-32767,32767).astype('<i2');d=q.copy();d[1:]-=q[:-1];d2=d.T.astype('<i2').tobytes();lo=np.frombuffer(d2,'u1')[0::2].tobytes();hi=np.frombuffer(d2,'u1')[1::2].tobytes()
    M[name]=dict({'n':len(A),'f':fps,'v':round(float(sp),4),'o':len(raw)},**x);raw+=lo+hi;print(name,src,t0,t1,A.shape,'v',round(sp,3),x,'Hüfte',A[:,1].min().round(2),A[:,1].max().round(2),'Fuß min',round(min(A[:,16].min(),A[:,19].min()),3))
w=A.shape[1];c=zlib.compressobj(9,zlib.DEFLATED,-15);z=c.compress(raw)+c.flush();b=base64.b64encode(z).decode()
open('../work/p37a.js','w').write('// ================= Stand 3D-37 · Bewegungsdaten fürs Spiel (Sprint, Sprünge, Rolle, Rutschen, Schläge, Tritte) =================\n// Aufnahmen echter Menschen: CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, gefördert durch NSF EIA-0196217),\n// bezogen über das freie Paket dm_control; gleiche Umrechnung wie in Stand 3D-35.\nconst M37R='+json.dumps({'w':w,'raw':len(raw),'c':M},separators=(',',':'))+';\nconst M37D=\''+b+'\';\n')
print('roh',len(raw),'gepackt',len(b))
