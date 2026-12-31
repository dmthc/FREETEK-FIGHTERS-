# Geräusche für den Kampf (alle CC0, Paket game-sound-effects 0.2.6: Kenney, OpenGameArt, Freesound) zuschneiden, angleichen, klein kodieren → ton/kmp.json
import sys;sys.path.insert(0,'/tmp/ftf/tts/werk')
import klang as K,numpy as np,subprocess,base64,json,os
G=K.G;SR=K.SR;I='impact-sounds/';O='opengameart/';F='freesound/';R='rpg-audio/'
E={}
def einsatz(w,ab=9,ruhe=.20):   # einzelne Aufschläge finden, nach denen es kurz ruhig ist
    e=K.rms(w,.005);d=20*np.log10(e/e.max()+1e-6);on=[]
    for i in range(3,len(d)):
        if d[i]>-26 and d[i]-d[i-3:i].min()>ab and (not on or i-on[-1]>10):on.append(i)
    return [(on[i]*.005,(on[i+1]*.005 if i+1<len(on) else len(w)/SR)) for i in range(len(on))]
if len(sys.argv)>1 and sys.argv[1]=='huelse':
    for n in(1,2,3):
        w=K.lade(G+F+'casing-%d.mp3'%n);print(n,[(round(a,2),round(b-a,2)) for a,b in einsatz(w)])
    sys.exit()
for i in range(5):E['fau%d'%(i+1)]=(I+'impactPunch_heavy_%03d'%i,0,.42,56);E['fam%d'%(i+1)]=(I+'impactPunch_medium_%03d'%i,0,.34,56);E['lei%d'%(i+1)]=(I+'impactSoft_heavy_%03d'%i,0,.42,56);E['lem%d'%(i+1)]=(I+'impactSoft_medium_%03d'%i,0,.18,56)
for i,k in enumerate((0,2,4)):E['pla%d'%(i+1)]=(I+'impactPlate_heavy_%03d'%k,0,.45,56)
for i,k in enumerate((1,3,4)):E['gla%d'%(i+1)]=(I+'impactGlass_heavy_%03d'%k,0,.40,56)
for i in range(5):E['mat%d'%(i+1)]=(O+'squish-%d'%(i+1),0,.42,48)
E.update({'led1':(R+'dropLeather',0,.42,56),'gur1':(R+'beltHandle1',0,.26,56),'gur2':(R+'beltHandle2',0,.42,56),'gur3':(R+'clothBelt',0,.68,56),
 'rei1':(F+'tire_skid-1',0,.67,48),'rei2':(F+'tire_skid-2',0,1.05,48),'rei3':(F+'tire_skid-3',0,1.4,48),'kra1':(O+'car_crash-1',0,1.5,56),'kra2':(O+'car_crash-2',0,1.45,56),
 'jub1':(O+'crowd-1',.4,3.6,48),'jub2':(O+'applause-1',.4,3.4,48),'pfe1':(O+'horse-1',0,1.45,48),'erd1':(O+'ground_slam-2',0,.44,56),'erd2':(O+'ground_slam-3',0,.28,56),'erd3':(O+'ground_slam-5',0,.38,56),'lad1':(O+'reload-1',0,.49,56),'lad2':(O+'reload-4',0,.43,56)})
HU=json.load(open(K.B+'werk/huelsen.json'))
for i,(n,a,b) in enumerate(HU):E['hue%d'%(i+1)]=(F+'casing-%d'%n,a,b,56)
# Schleifen: Hubschrauber, Menge
L={'hub':(O+'helicopter-2',.1,1.9,.35,48),'menge':(O+'crowd-1',2.0,6.0,1.5,40)}
def norm(w,ziel=-15):
    e=K.rms(w,.03);g=10**(ziel/20)/e.max();w=w*g;p=np.max(np.abs(w));L=.9
    if p>L:a=np.abs(w);k=.6*L;w=np.where(a>k,np.sign(w)*(k+(L-k)*np.tanh((a-k)/(L-k))),w)
    return w
def mp3(w,kb,sr=44100):
    t=K.B+'aus/_k.wav';o=K.B+'aus/_k.mp3';K.sf.write(t,w,SR,subtype='PCM_16');subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-ac','1','-ar',str(sr),'-c:a','libmp3lame','-b:a',str(kb)+'k','-write_xing','0','-id3v2_version','0',o],check=True);return open(o,'rb').read()
D={};n=0
for k,(f,a,b,kb) in E.items():
    w=K.lade(G+f+'.mp3')[int(a*SR):int(b*SR)].copy();e=K.rms(w,.005);s=np.where(e>e.max()*.06)[0];w=w[max(0,int(s[0]*.005*SR)-int(.003*SR)):];h=min(len(w)//3,int((.35 if k[:3]=='jub' else .03)*SR));w[-h:]*=np.linspace(1,0,h);h=int((.12 if k[:3]=='jub' else .0015)*SR);w[:h]*=np.linspace(0,1,h);w=norm(w);m=mp3(w,kb);D[k]=[base64.b64encode(m).decode(),round(len(w)/SR,3)];n+=len(m)
for k,(f,a,l,x,kb) in L.items():
    w=K.lade(G+f+'.mp3');P=int(l*SR);X=int(x*SR);s=w[int(a*SR):int(a*SR)+P+X].copy()
    if len(s)<P+X:s=np.pad(s,(0,P+X-len(s)))
    y=s[:P].copy();q=np.linspace(0,1,X);y[:X]=s[:X]*np.sqrt(q)+s[P:P+X]*np.sqrt(1-q);y=norm(y,-20);z=np.concatenate([y[-int(.12*SR):],y,y[:int(.2*SR)]]);m=mp3(z,kb,32000 if kb<48 else 44100);D[k]=[base64.b64encode(m).decode(),round(len(z)/SR,3),.1,round(l,4)];n+=len(m)
# Dieselmotor der Einsatzfahrzeuge: selbst berechnet (diesel.py), nahtlose Schleife
from diesel import diesel
y=norm(diesel(),-20);z=np.concatenate([y[-int(.12*SR):],y,y[:int(.2*SR)]]);m=mp3(z,56);D['diesel']=[base64.b64encode(m).decode(),round(len(z)/SR,3),.1,round(len(y)/SR,4)];n+=len(m)
alt=K.B+'ton/kmp.json'
if os.path.exists(alt):   # Schreie aus rufe.py packen behalten
    for k,v in json.load(open(alt)).items():
        if '_' in k:D[k]=v
json.dump(D,open(K.B+'ton/kmp.json','w'),separators=(',',':'));print(len(D),'Geräusche',round(n/1024),'kB MP3 →',round(os.path.getsize(K.B+'ton/kmp.json')/1024),'kB JSON')
