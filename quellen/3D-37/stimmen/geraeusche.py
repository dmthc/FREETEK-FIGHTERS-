# Geräusche (alle CC0, Paket game-sound-effects 0.2.6: Kenney, OpenGameArt, Freesound) zuschneiden, angleichen, klein kodieren → ton/ger.json
import sys;sys.path.insert(0,'/tmp/ftf/tts/werk')
import klang as K,numpy as np,subprocess,base64,json,os
G=K.G;SR=K.SR;I='impact-sounds/';O='opengameart/';F='freesound/';R='rpg-audio/'
# name: (Datei, von, bis, kbit)
E={}
for a,b in[('stb','concrete'),('stg','grass'),('sth','wood'),('stk','snow')]:
    for i in range(5):E[a+str(i+1)]=(I+'footstep_%s_%03d'%(b,i),0,.42,56)
for i in range(4):E['stoff%d'%(i+1)]=(R+'cloth%d'%(i+1),0,.6,48)
for i in range(5):E['brett%d'%(i+1)]=(I+'impactPlank_medium_%03d'%i,0,.5,56)
for i in range(3):E['holz%d'%(i+1)]=(I+'impactWood_heavy_%03d'%i,0,.31,56);E['klopf%d'%(i+1)]=(I+'impactWood_medium_%03d'%i,0,.33,56);E['glas%d'%(i+1)]=(I+'impactGlass_light_%03d'%i,0,.22,56);E['metl%d'%(i+1)]=(I+'impactMetal_light_%03d'%i,0,.36,56);E['metm%d'%(i+1)]=(I+'impactMetal_medium_%03d'%i,0,.27,56);E['blech%d'%(i+1)]=(I+'impactTin_medium_%03d'%i,0,.2,56);E['bohr%d'%(i+1)]=(O+'drill-%d'%(i+1),0,1.15,56);E['knarz%d'%(i+1)]=(R+'creak%d'%(i+1),0,.85,48);E['faust%d'%(i+1)]=(I+'impactPunch_medium_%03d'%i,0,.4,56);E['hund%d'%(i+1)]=(O+'dog-%d'%(i+1),0,.35,48)
for i in range(5):E['laub%d'%(i+1)]=(O+'leaves-%d'%(i+1),0,1.1,56)
E.update({'ast1':(O+'twig_snap-1',.06,.36,56),'ast2':(O+'twig_snap-2',.38,.6,56),'kette1':(O+'chain-2',0,.4,56),'kette2':(O+'chain-3',0,.7,56),'kette3':(O+'chain-4',0,.38,56),'schep1':(O+'clang-4',0,.24,56),'gong1':(O+'clang-2',0,1.3,48),
 'klick1':(R+'metalLatch',0,.25,56),'klick2':(R+'metalClick',.05,.42,56),'klick3':(O+'unlock-4',0,.27,56),'tor1':(F+'gate-2',0,1.7,48),'tuerauf1':(R+'doorOpen_1',0,.92,56),'tuerauf2':(R+'doorOpen_2',0,1.1,56),'tuerzu1':(R+'doorClose_4',0,.57,56),'tuerzu2':(R+'doorClose_1',.1,.67,56),
 'knips1':(O+'camera-2',0,.38,56),'knips2':(O+'camera-3',0,.32,56),'giess1':(O+'pour-1',0,1.31,56),'schluck1':(O+'drink-2',0,.45,56),'schluck2':(O+'drink-4',0,.4,56),'ruelps1':(F+'burp-1',.05,1.3,56),'ruelps2':(F+'burp-3',.0,1.1,56),
 'start1':(O+'car_start-1',0,2.9,56),'feuer1':(F+'lighter-4',0,.35,56),'zisch1':(F+'matchstick-5',0,.66,48),'eule1':(F+'owl-2',0,3.0,40),'eule2':(F+'owl-3',.2,2.4,40),'wusch1':(O+'whoosh-4',0,.95,48),'wusch2':(O+'whoosh-5',0,.12,56),
 'klatsch1':(O+'slap-1',0,.28,56),'klatsch2':(O+'clap-2',0,.12,56),'klatsch3':(O+'clap-3',0,.2,56),'plumps1':(I+'impactSoft_heavy_000',0,.5,56),'plumps2':(I+'impactSoft_heavy_001',0,.5,56),'rums1':(O+'ground_slam-1',0,.45,56),'rums2':(O+'ground_slam-4',0,.4,56),'eisen1':(I+'impactMetal_heavy_000',0,.17,56),'eisen2':(I+'impactMetal_heavy_001',0,.36,56),
 'geld1':(R+'bookFlip2',0,.42,56),'geld2':(R+'bookFlip3',0,.22,56),'atem1':(O+'breath-1',0,.43,48),'atem2':(O+'breath-2',0,.3,48),'japs1':(F+'gasp-1',0,.4,48),'japs2':(F+'gasp-2',0,.6,48),'lach1':(O+'laugh-1',0,1.8,48),'herz1':(O+'heartbeat-1',.36,.97,48),'gurt1':(R+'clothBelt2',0,.7,56),'ding1':(O+'ding-1',0,.5,48),'schere1':(O+'scissors-3',0,.34,56),
 'platsch1':(O+'splash-2',0,.52,56),'platsch2':(O+'splash-5',0,.56,56),'platsch3':(O+'splash-1',0,.45,56),'plop1':(O+'pop-3',0,.26,56),'plop2':(O+'pop-2',0,.16,56),'papier1':(O+'paper-1',0,.48,48),'papier2':(O+'paper-3',0,.64,48),'papier3':(O+'paper-5',0,.55,48),'japs3':(F+'gasp-3',.04,.62,48),'atem3':(O+'breath-3',0,.75,48)})
# Schleifen: name: (Datei, von, Länge, Überblendung, kbit)
L={'grillen':(O+'crickets-2',.6,8.0,1.2,48),'wind':(O+'wind-4',1.0,9.0,2.0,40),'strasse':(F+'traffic-3',1.0,7.0,1.5,32),'kuehl':(F+'fridge-1',1.0,3.0,.6,32),'tropf':(F+'drip-4',.0,4.2,.05,40),'motor':(F+'generator-2',2.0,3.0,.6,48),'saege':(F+'generator-1',1.2,3.0,.6,56),'sirene':(O+'siren-1',0.0,7.0,1.0,48),'alarm':(O+'alarm-1',0.0,.66,.02,56)}
def norm(w,ziel=-15):
    e=K.rms(w,.03);g=10**(ziel/20)/e.max();w=w*g;p=np.max(np.abs(w));L=.9
    if p>L:a=np.abs(w);k=.6*L;w=np.where(a>k,np.sign(w)*(k+(L-k)*np.tanh((a-k)/(L-k))),w)
    return w
def mp3(w,kb,sr=44100):
    t=K.B+'aus/_g.wav';o=K.B+'aus/_g.mp3';K.sf.write(t,w,SR,subtype='PCM_16');subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-ac','1','-ar',str(sr),'-c:a','libmp3lame','-b:a',str(kb)+'k','-write_xing','0','-id3v2_version','0',o],check=True);return open(o,'rb').read()
D={};n=0
for k,(f,a,b,kb) in E.items():
    w=K.lade(G+f+'.mp3')[int(a*SR):int(b*SR)].copy();e=K.rms(w,.005);s=np.where(e>e.max()*.06)[0];w=w[max(0,int(s[0]*.005*SR)-int(.003*SR)):];h=min(len(w)//3,int(.03*SR));w[-h:]*=np.linspace(1,0,h);h=int(.0015*SR);w[:h]*=np.linspace(0,1,h);w=norm(w);m=mp3(w,kb);D[k]=[base64.b64encode(m).decode(),round(len(w)/SR,3)];n+=len(m)
for k,(f,a,l,x,kb) in L.items():
    w=K.lade(G+f+'.mp3');P=int(l*SR);X=int(x*SR);s=w[int(a*SR):int(a*SR)+P+X].copy()
    if len(s)<P+X:s=np.pad(s,(0,P+X-len(s)))
    y=s[:P].copy();q=np.linspace(0,1,X);y[:X]=s[:X]*np.sqrt(q)+s[P:P+X]*np.sqrt(1-q)
    # gleichmäßiger Pegel bei Dauergeräuschen, dann mit Rand wiederholen (Schleifenpunkte liegen im Inneren)
    y=norm(y,-20 if k not in('alarm','sirene') else -15);z=np.concatenate([y[-int(.12*SR):],y,y[:int(.2*SR)] if len(y)>int(.2*SR) else y]);m=mp3(z,kb,32000 if kb<48 else 44100);D[k]=[base64.b64encode(m).decode(),round(len(z)/SR,3),.1,round(l,4)];n+=len(m)
json.dump(D,open(K.B+'ton/ger.json','w'),separators=(',',':'));print(len(D),'Geräusche',round(n/1024),'kB MP3 →',round(os.path.getsize(K.B+'ton/ger.json')/1024),'kB JSON')
