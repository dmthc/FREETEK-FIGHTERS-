# Besetzung und Schauspiel-Anweisungen der Zwischensequenzen. Alle Stimmen sind frei erfundene Mischungen der zehn Grundstimmen des Sprachmodells.
import json,re
B='/tmp/ftf/tts/'
# v: Grundstimme oder Mischung, tempo, f0: Tonhöhe ×, form: Formanten × (kleiner = größerer Mensch), rng: Satzmelodie ×
ROLLE={'n':dict(v=9,tempo=.90,f0=1.02,form=1.0,rng=1.15),
 'jess':dict(v={1:.65,3:.35},tempo=.96,f0=1.0,form=1.0,rng=1.12),
 'dimitri':dict(v=5,tempo=.96,f0=1.0,form=1.0,rng=1.08),
 'andi':dict(v=8,tempo=.92,f0=.93,form=.965,rng=1.25),
 'marvin':dict(v=7,tempo=.86,f0=.98,form=.965,rng=1.0),
 'bassmann':dict(v={9:.55,6:.45},tempo=.90,f0=.92,form=.925,rng=1.2),
 'kalle':dict(v=6,tempo=.88,f0=1.06,form=1.0,rng=1.15,alt=1),
 'urbex':dict(v={5:.55,8:.45},tempo=1.0,f0=1.2,form=1.075,rng=1.2)}
# kraft: gerufen (0–1), hauch: gedämpft/behaucht (0–1), fl: geflüstert (0–1), vor: Geräusch davor, tempo ×, wahl: worauf bei den Fassungen geachtet wird
AKT={'schule:0:0':dict(tempo=.97),'schule:0:1':dict(tempo=.9),'schule:2':dict(tempo=.98),'schule:3':dict(tempo=.96,wahl='trocken'),'schule:4:1':dict(kraft=.2,wahl='lebhaft'),'schule:5:0':dict(wahl='lebhaft'),
 'urbex:0':dict(wahl='lebhaft'),'urbex:1':dict(kraft=.5,wahl='lebhaft'),'urbex:2':dict(hauch=.3),'urbex:4':dict(fern=1,kraft=.8,pause=.5),'urbex:5':dict(tempo=.98,pause=.12),'urbex:6':dict(vor='keuch',hauch=.35),
 'urbex:7':dict(hauch=.25,tempo=.98),'urbex:9':dict(vor='lach',kraft=.8,wahl='hoch'),'urbex:10':dict(wahl='lebhaft',kraft=.15),
 'plan:0':dict(hauch=.4),'plan:1':dict(hauch=.25),'plan:2':dict(hauch=.35,tempo=.97),'kalle:0':dict(wahl='lebhaft'),'kalle:1:0':dict(kraft=.35,wahl='lebhaft'),'kalle:1:1':dict(wahl='trocken'),'kalle:3:1':dict(tempo=.85),
 'einbruch:0':dict(hauch=.3,tempo=.95),'keller:0':dict(wahl='lebhaft'),'keller:1':dict(vor='keuch',hauch=.55,tempo=.9,pause=.25),'keller:2':dict(kraft=.9,wahl='hoch',pause=.2),'keller:4':dict(kraft=.3,dumpf=1),
 'zaun:0':dict(tempo=1.06,wahl='lebhaft',kraft=.2),'zaun:1':dict(kraft=.75,wahl='hoch',tempo=1.08),'versteck:0':dict(hauch=.3,tempo=.94),'versteck:1':dict(hauch=.5,tempo=.97),'versteck:3':dict(hauch=.4),
 'holz:0':dict(tempo=.93,hauch=.15),'holz:1':dict(hauch=.25),'holz:2':dict(hauch=.15),'holz:3':dict(wahl='trocken'),
 'fl_alarm:0':dict(kraft=1,wahl='hoch',tempo=1.06),'fl_alarm:1':dict(vor='keuch',hauch=.6,tempo=.85,pause=.35),'fl_alarm:2':dict(wahl='lebhaft',kraft=.2),'fl_motor:0':dict(),'fl_leise:0':dict(fl=1,tempo=.92),'fl_leise:1':dict(fl=1),'fl_leise:2':dict(hauch=.4)}
# Schreibweise für die Aussprache, wo nötig (Sprache → Untertitel → gesprochen)
SPR={'de':{'40 Jahre':'Vierzig Jahre','KNACK.':'Knack!','HAU RUCK!':'Hau ruck!','KAUFEN':'kaufen','DIE BULLEN SIND GEWARNT ...':'Die Bullen sind gewarnt!','ZUM GLÜCK LÄUFT DER MOTOR SCHON.':'Zum Glück läuft der Motor schon.','LEISE, BRUDIS.':'Leise, Brudis.','VIERZIG JAHRE THEATERHOLZ AN BORD.':'Vierzig Jahre Theaterholz an Bord.',
  'HAHAHA! ':'','ICH HABE DEN WEG GEFUNDEN!':'Ich habe den Weg gefunden!','SCHNELLER!':'Schneller!','Hallo?  Leute?  Wo seid ihr hin?':'Hallo? | Leute? | Wo seid ihr hin?','Einmal noch... ':'Einmal noch... | ','weg... ich kann':'weg... | Ich kann','Ich... sterbe...':'Ich... | sterbe...','Psst! ':'Pssst! | ','ihr noch nen ':'ihr noch nen '}}
SPR['en']={'40 years':'Forty years','HAHAHA! ':'','W-Bins':'W bins','Hello?  Guys?  Where did you go?':'Hello? | Guys? | Where did you go?','SNAP.':'Snap!','THE COPS HAVE BEEN WARNED ...':'The cops have been warned!','One more time... ':'One more time... | ',"breathe... I can't":"breathe... | I can't","I'm... dying...":"I'm... | dying...",'Shh! ':'Shhh! | '}
SPR['pl']={'40 lat':'Czterdzieści lat','HAHAHA! ':'','W-Biny':'Wu Biny','Halo?  Ludzie?  Gdzie jesteście?':'Halo? | Ludzie? | Gdzie jesteście?','TRZASK.':'Trzask!','PSY SĄ OSTRZEŻONE ...':'Psy są ostrzeżone!','Jeszcze raz... ':'Jeszcze raz... | ','HEJ, HOP!':'Hej, hop!','tchu... już':'tchu... | Już','Umie... ram...':'Umie... | ram...'}
SPR['fr']={'40 ans':'Quarante ans','HAHAHA ! ':'','Allô ?  Les gars ?  Vous êtes où ?':'Allô ? | Les gars ? | Vous êtes où ?','CRAC.':'Crac !','LES FLICS SONT PRÉVENUS ...':'Les flics sont prévenus !','Encore une fois... ':'Encore une fois... | ','OH HISSE !':'Oh hisse !',"d'air... j'en":"d'air... | J'en",'Je... meurs...':'Je... | meurs...'}
SPR['cs']={'40 let':'Čtyřicet let','HAHAHA! ':'','W-Biny':'Vé Biny','Haló?  Lidi?  Kam jste zmizeli?':'Haló? | Lidi? | Kam jste zmizeli?','KŘUP.':'Křup!','FÍZLOVÉ JSOU VAROVANÍ ...':'Fízlové jsou varovaní!','Ještě jednou... ':'Ještě jednou... | ','HÓ RUK!':'Hó ruk!','dech... už':'dech... | Už','Já... umírám...':'Já... | umírám...'}
SPR['nl']={'40 jaar':'Veertig jaar','HAHAHA! ':'','W-Bins':'W bins','Hallo?  Mensen?  Waar zijn jullie?':'Hallo? | Mensen? | Waar zijn jullie?','KNAK.':'Knak!','DE SMERIS IS GEWAARSCHUWD ...':'De smeris is gewaarschuwd!','Nog één keer... ':'Nog één keer... | ','EN HUP!':'En hup!','meer... ik kan':'meer... | Ik kan','Ik... ga... dood...':'Ik... | ga... | dood...'}
SPR['it']={'40 anni':'quarant\'anni','AHAHAH! ':'','W-Bin':'W bin','Ehi?  Ragazzi?  Dove siete finiti?':'Ehi? | Ragazzi? | Dove siete finiti?','CRACK.':'Crack!','GLI SBIRRI SONO AVVISATI ...':'Gli sbirri sono avvisati!','Ancora una... ':'Ancora una... | ','OH ISSA!':'Oh issa!','fiato... non':'fiato... | Non','Sto... morendo...':'Sto... | morendo...'}
def akt(z):
    a=dict(AKT.get('%s:%d'%(z['k'],z['i']),{}));a.update(AKT.get('%s:%d:%d'%(z['k'],z['i'],z['j']),{}));return a
def text(z,lang='de'):
    t=z['t']
    for a,b in SPR.get(lang,{}).items():t=t.replace(a,b)
    t=re.sub(r'\*[^*]*\*|\([^)]*\)','',t);t=re.sub(r'\s+',' ',t).strip()
    if lang!='de' and t.upper()==t and len(t)>6:t=re.sub(r'(^|[.!?] +|\| *)(\w)',lambda m:m.group(1)+m.group(2).upper(),t.lower())
    def kl(m):
        w=m.group(0);return w if len(w)<2 else w[0]+w[1:].lower()
    t=re.sub(r'\b[A-ZÄÖÜÀ-ÞĄĆĘŁŃÓŚŹŻČĎĚŇŘŠŤŮÝŽ]{2,}\b',kl,t);return [x.strip() for x in t.split('|') if x.strip()]
def liste(lang):
    L=[z for z in json.load(open(B+'zeilen.json',encoding='utf-8'))[lang] if z['wer']!='WAHL'];g=set();o=[]
    for z in L:
        s=z['wer']+'|'+z['t']
        if s in g:continue
        g.add(s);z['id']=len(o);o.append(z)
    return o
