# Gesichter der Crew: Falten, Brauen, Bart, Haaransatz und Hautflecken je Person, von Hand gesetzt (kanonische Vorderansicht, dm; x<0 = rechte Körperseite, im Bild links)
import numpy as np,maler as m
from paint import ss,bump1,srgb,mix,noise,fbm,cells
AX=np.abs
def lipkante(x):   # Oberkante Oberlippe / Unterkante Unterlippe des Grundkopfs
    a=AX(x);return 6.612+np.interp(a,[0,.05,.09,.18,.25],[.075,.092,.088,.050,.0]),6.612-np.interp(a,[0,.08,.16,.22,.26],[.105,.100,.070,.035,.0])
def schnurr(x,y,z,b=.36,oben=6.83,lueck=.0,seit=.10,ende=.8):
    """Oberlippenbart: zwischen Nase und Lippe, außen am Mundwinkel vorbei nach unten"""
    a=AX(x);lo=lipkante(x)[0]-.004;hi=oben-.10*np.clip((a-.10)/.26,0,1)**1.3;v=ss(lo-.012,lo+.012,y)*ss(hi+.018,hi-.022,y)*ss(b+.03,b-.05,a)*ss(1.05,1.2,z);e=bump1(a,.315,.050)*ss(6.60-seit,6.64-seit,y)*ss(6.75,6.68,y)*ss(.9,1.05,z);return np.clip(np.maximum(v,e*ende)*(1-lueck*bump1(a,0,.045)),0,1)
def unterlipp(x,y,z,b=.13,h=.075):
    a=AX(x);lo=lipkante(x)[1];return ss(b+.03,b-.04,a)*ss(lo+.004,lo-.014,y)*ss(lo-h-.03,lo-h+.02,y)*ss(1.0,1.15,z)
def kinn(x,y,z,b=.40,oben=6.44,steig=.10):
    a=AX(x);return ss(oben+.05,oben-.03,y+steig*np.clip((a-.15)/.3,0,1))*ss(b+.06,b-.10,a)*ss(.72,.95,z)*ss(5.98,6.12,y)
def backen(x,y,z,t,oben=6.75):
    """Wangen- und Kieferbereich bis zur Kotelette"""
    a=AX(t);g=np.interp(a,[.35,.6,.9,1.25,1.5],[6.42,6.55,6.66,6.85,7.15])+(oben-6.75);return ss(g+.05,g-.06,y)*ss(.22,.42,a)*ss(1.72,1.55,a)*ss(5.95,6.15,y)
def hals(x,y,z,t): return ss(6.25,6.12,y)*ss(5.78,5.98,y)*ss(1.3,1.0,AX(t))
def kotelette(t,y,u=6.95,o=7.75,v=1.26,b=.20): a=AX(t);return ss(v-.05,v+.03,a)*ss(v+b+.05,v+b-.02,a)*ss(u-.06,u+.06,y)*ss(o+.1,o,y)
# ---------- je Person ----------
ROT=(1.01,.90,.88)
def wangen(K,k=.30): K.fleck(.45,6.93,.17,.12,ROT,k,both=True);K.fleck(0,6.95,.12,.13,(1.0,.88,.85),k)
def hoehle(K,k,mul=(.60,.46,.43)):
    """Schatten zwischen Braue und Innenwinkel, unter dem Auge, Lid"""
    K.fleck(.165,7.39,.080,.090,mul,k,both=True);K.fleck(.30,7.440,.20,.052,[1-(1-m_)*.74 for m_ in mul],k,both=True);K.fleck(.30,7.21,.17,.045,[1-(1-m_)*.55 for m_ in mul],k,both=True)
def _d(P,k,h=0.): return [(a,b+h,c*k) for a,b,c in P]
def _al(K):
    K.falte([(-.115,7.24),(-.17,7.155),(-.27,7.105),(-.38,7.105),(-.47,7.13)],w=1.3,k=.42,sd=1,ws=4.,wl=3.5,hell=.35,tief=.5)
    K.falte([(.095,7.26),(.14,7.15),(.24,7.06),(.36,7.025),(.48,7.055)],w=1.4,k=.50,sd=1,ws=4.4,wl=4.,hell=.4,tief=.6)
    K.beid([(.24,7.17),(.33,7.135),(.44,7.15)],w=.8,k=.28,sd=1,ws=1.8,wl=1.8,hell=.2)
    K.falte([(.185,6.965),(.27,6.895),(.38,6.805),(.465,6.745),(.496,6.690),(.486,6.600)],w=2.9,k=.66,sd=-1,ws=10.,wl=8.,hell=.50,tief=1.1,kern=.40,ein=.10,aus=.34)
    K.falte([(-.185,6.965),(-.29,6.875),(-.40,6.785),(-.472,6.725),(-.486,6.665),(-.462,6.58)],w=2.9,k=.62,sd=1,ws=10.,wl=8.,hell=.48,tief=1.1,kern=.40,ein=.10,aus=.34)
    K.beid([(.60,7.02),(.585,6.86),(.545,6.72),(.49,6.57)],w=1.5,k=.26,sd=-1,ws=6.,wl=5.,hell=.3)
    for a in(.0,.045,.09): K.beid([(.50,7.235-a*.7),(.57,7.235-a*1.1),(.645,7.23-a*1.6)],w=.9,k=.22,sd=1,ws=1.8,wl=1.6,hell=.06,tief=.15)
    K.falte([(-.035,7.40),(-.03,7.47),(-.045,7.55)],w=1.,k=.12,sd=1,ws=2.2,hell=.1)
    K.falte([(-.16,6.475),(0,6.455),(.16,6.475)],w=2.4,k=.26,sd=0,ws=6,hell=0,tief=.3)
    K.beid([(.258,6.620),(.276,6.628),(.290,6.640)],w=1.0,k=.22,sd=-1,ws=2.2,hell=.12)
    m.braue(K,_d([(.110,7.440,.022),(.182,7.485,.030),(.258,7.515,.032),(.346,7.523,.030),(.425,7.508,.024),(.505,7.460,.012)],1.16),1,430,ln=6.8,w=0.13,al=0.52,dicht=.80,wirr=.32,weich=3.4,rand=.26);m.braue(K,_d([(-.092,7.415,.022),(-.172,7.456,.030),(-.268,7.491,.032),(-.366,7.502,.031),(-.465,7.479,.024),(-.573,7.430,.011)],1.16),2,430,ln=6.8,w=0.13,al=0.52,dicht=.80,wirr=.32,weich=3.4,rand=.26)
    m.bart(K,lambda x,y,z,t:.22*schnurr(x,y,z)+.30*kinn(x,y,z)+.22*backen(x,y,z,t)+.20*hals(x,y,z,t)+.2*unterlipp(x,y,z),3,ab=.95,ln=(.7,1.4),w=.09,al=.24,sh=(.2,1))
    K.fleck(-.18,6.480,.017,.016,(.32,.20,.16),.95,pw=4);K.fleck(.335,6.79,.012,.012,(.45,.3,.25),.5,pw=4)
    hoehle(K,.26,(.68,.55,.52));wangen(K,.30);K.fleck(.30,7.13,.17,.06,(.88,.76,.74),.4,both=True);K.fleck(0,6.745,.34,.075,(1.16,1.10,1.08),.8);K.fleck(.40,6.62,.09,.15,(1.12,1.06,1.04),.6,both=True)
def _andi(K):
    K.falte([(-.16,7.225),(-.24,7.175),(-.34,7.165),(-.45,7.20)],w=1.6,k=.36,sd=1,ws=5,wl=3,hell=.2);K.falte([(.13,7.24),(.21,7.17),(.33,7.145),(.45,7.17)],w=1.6,k=.40,sd=1,ws=5,wl=3,hell=.2)
    K.falte([(-.17,7.13),(-.27,7.075),(-.40,7.09)],w=1.6,k=.20,sd=1,ws=5,wl=4,hell=.25);K.falte([(.16,7.12),(.27,7.065),(.41,7.085)],w=1.6,k=.22,sd=1,ws=5,wl=4,hell=.25)
    K.beid([(.19,6.90),(.27,6.80),(.345,6.69),(.365,6.58),(.345,6.48)],w=1.7,k=.40,sd=-1,ws=7.5,wl=6.,hell=.36,tief=.6,kern=.42,ein=.15,aus=.35)
    K.falte([(-.025,7.44),(-.04,7.53),(-.035,7.62)],w=1.3,k=.36,sd=1,ws=3,wl=3,hell=.30,tief=.5);K.falte([(.035,7.44),(.055,7.54),(.045,7.64)],w=1.4,k=.42,sd=-1,ws=3.4,wl=3,hell=.40,tief=.6)
    for y,k in((7.76,.10),(7.87,.08)): K.falte([(-.42,y-.02),(-.15,y+.012),(.15,y+.01),(.42,y-.02)],w=1.4,k=k,hell=.12,sd=1,ws=3,wl=3,tief=.2)
    for a in(.0,.06): K.beid([(.50,7.25-a*.6),(.57,7.24-a*1.2),(.64,7.225-a*1.7)],w=.8,k=.24,sd=1,ws=1.6,wl=1.6,hell=.18)
    K.falte([(-.17,6.465),(0,6.445),(.17,6.465)],w=2.6,k=.36,ws=6.5,hell=0,tief=.4);K.beid([(.255,6.606),(.276,6.594),(.290,6.565)],w=1.2,k=.36,sd=-1,ws=2.6,hell=.12)
    m.braue(K,_d([(.092,7.456,.034),(.150,7.480,.047),(.240,7.502,.052),(.333,7.514,.049),(.423,7.508,.040),(.496,7.468,.027),(.554,7.403,.012)],.90),5,560,ln=7.0,w=0.17,al=0.70,dicht=.84,wirr=.34,weich=4.6,rand=.34);m.braue(K,_d([(-.118,7.443,.034),(-.171,7.470,.047),(-.247,7.491,.052),(-.340,7.498,.049),(-.434,7.487,.040),(-.514,7.446,.028),(-.582,7.367,.012)],.90),6,560,ln=7.0,w=0.17,al=0.70,dicht=.84,wirr=.34,weich=4.6,rand=.34)
    m.bart(K,lambda x,y,z,t:np.clip(1.0*schnurr(x,y,z,b=.38)+1.*kinn(x,y,z,b=.46,oben=6.46)+.80*backen(x,y,z,t,6.78)+.50*hals(x,y,z,t)+.85*unterlipp(x,y,z,b=.10),0,1),7,ab=.62,ln=(.6,1.3),w=.12,al=.46,sh=(0,1))
    hoehle(K,.62,(.42,.32,.31));K.fleck(.30,7.385,.19,.040,(.60,.50,.48),.55,both=True);K.fleck(.32,7.150,.17,.060,(.78,.68,.66),.6,both=True);K.fleck(.44,6.80,.17,.18,(.95,.86,.82),.5,both=True);wangen(K,.12)
def _gio(K):
    K.falte([(-.20,7.145),(-.30,7.085),(-.42,7.075),(-.54,7.11)],w=1.1,k=.30,sd=1,ws=3,wl=2.5,hell=.3);K.falte([(.17,7.16),(.28,7.09),(.41,7.075),(.53,7.10)],w=1.1,k=.34,sd=1,ws=3,wl=2.5,hell=.3)
    for P,k in(([(-.34,7.165),(-.45,7.150),(-.58,7.095)],.36),([(-.38,7.13),(-.49,7.105),(-.60,7.045)],.34),([(-.42,7.10),(-.52,7.065),(-.60,7.0)],.24),([(-.48,7.21),(-.56,7.20),(-.64,7.17)],.28)): K.falte(P,w=.7,k=k,sd=1,ws=1.4,wl=1.6,hell=.35);K.falte([(-x,y) for x,y in P],w=.7,k=k,sd=-1,ws=1.4,wl=1.6,hell=.3)
    K.falte([(-.185,6.925),(-.28,6.865),(-.39,6.800),(-.455,6.725),(-.462,6.64),(-.425,6.55),(-.375,6.48)],w=1.8,k=.44,sd=1,ws=8.5,wl=6.5,hell=.36,tief=.55,kern=.34,ein=.12,aus=.3);K.falte([(.185,6.925),(.28,6.865),(.38,6.800),(.440,6.725),(.445,6.64),(.41,6.55),(.365,6.48)],w=1.8,k=.40,sd=-1,ws=8.5,wl=6.5,hell=.34,tief=.55,kern=.34,ein=.12,aus=.3)
    K.beid([(.555,6.80),(.535,6.68),(.485,6.55),(.42,6.45)],w=1.2,k=.13,sd=-1,ws=4.5,wl=3.5,hell=.22,tief=.35,kern=.4)
    K.falte([(.258,6.624),(.278,6.634),(.292,6.650)],w=1.,k=.30,sd=-1,ws=2,hell=.2);K.falte([(-.258,6.624),(-.282,6.638),(-.298,6.660)],w=1.1,k=.34,sd=1,ws=2.2,hell=.22)
    K.falte([(-.17,6.47),(0,6.448),(.17,6.47)],w=2.4,k=.38,ws=6,hell=0,tief=.4)
    m.braue(K,_d([(.153,7.481,.014),(.198,7.488,.028),(.255,7.497,.037),(.316,7.503,.041),(.386,7.509,.038),(.460,7.502,.028),(.552,7.462,.009)],.88),11,560,ln=8.0,w=0.15,al=0.62,dicht=.78,wirr=.32,weich=3.4,rand=.28);m.braue(K,_d([(-.155,7.468,.014),(-.205,7.472,.028),(-.258,7.476,.037),(-.321,7.481,.040),(-.396,7.483,.037),(-.480,7.480,.027),(-.567,7.453,.010)],.84),12,540,ln=8.0,w=0.15,al=0.54,dicht=.62,wirr=.32,weich=3.4,rand=.28)
    m.bart(K,lambda x,y,z,t:np.clip(.65*schnurr(x,y,z,b=.35,lueck=.5)+.95*kinn(x,y,z,b=.46,oben=6.34)+.55*backen(x,y,z,t,6.62)+.35*hals(x,y,z,t)+.55*unterlipp(x,y,z,b=.09,h=.06),0,1),13,ab=1.10,ln=(1.6,3.2),w=.14,al=.40,sh=(0,.8))
    m.bart(K,lambda x,y,z,t:np.clip(.85*schnurr(x,y,z,b=.34,lueck=.7)*ss(.04,.18,AX(x)),0,1),14,ab=1.35,ln=(3.,5.4),w=.15,al=.44,sh=(0,.5),richt=lambda x,y,t:(np.sign(t)*(.35+1.2*np.clip(np.abs(t)-.05,0,.4)),-np.ones(len(t))))
    m.bart(K,lambda x,y,z,t:kotelette(t,y,u=7.00,o=7.9,v=1.00,b=.15),15,ab=.55,ln=(4,7),w=.15,al=.80,sh=(0,.8))
    hoehle(K,.26,(.64,.53,.52));wangen(K,.18);K.fleck(.33,6.68,.10,.12,(.94,.86,.83),.4,both=True)
def _jess(K):
    K.falte([(-.21,7.155),(-.30,7.115),(-.40,7.125),(-.48,7.17)],w=.9,k=.17,sd=1,ws=2.6,wl=2.4,hell=.3,tief=.25);K.falte([(.20,7.16),(.30,7.12),(.41,7.125),(.50,7.155)],w=.9,k=.18,sd=1,ws=2.6,wl=2.4,hell=.3,tief=.25)
    for a,k in((0,.24),(.05,.22),(.095,.15)): K.beid([(.475,7.225-a*.6),(.535,7.215-a),(.60,7.205-a*1.4)],w=.6,k=k,sd=1,ws=1.3,wl=1.4,hell=.25,tief=.2)
    K.beid([(.18,6.905),(.26,6.83),(.335,6.745),(.372,6.66),(.365,6.585)],w=2.4,k=.27,sd=-1,ws=8.5,wl=7,hell=.30,tief=.40,kern=.36,ein=.14,aus=.34);K.beid([(.385,6.70),(.405,6.64),(.390,6.575)],w=1.4,k=.12,sd=-1,ws=3.4,wl=3.2,hell=.18,tief=.12,kern=.4)
    K.beid([(.250,6.615),(.262,6.619),(.272,6.626)],w=.8,k=.20,sd=-1,ws=1.8,hell=.14,tief=.15)
    K.falte([(-.15,6.475),(0,6.455),(.15,6.475)],w=2.2,k=.34,ws=6,hell=0,tief=.35,kern=.4);K.fleck(.50,6.74,.15,.17,(.90,.82,.80),.55,both=True)
    m.braue(K,_d([(.116,7.480,.0095),(.180,7.502,.0135),(.255,7.526,.0145),(.337,7.534,.0135),(.418,7.519,.010),(.505,7.475,.005)],.96),21,280,ln=5.4,w=.12,al=0.66,dicht=.58,wirr=.12,weich=1.9,rand=.18);m.braue(K,_d([(-.146,7.479,.0095),(-.210,7.502,.0135),(-.292,7.525,.0145),(-.380,7.534,.0135),(-.460,7.526,.010),(-.545,7.494,.005)],.96),22,280,ln=5.4,w=.12,al=0.66,dicht=.58,wirr=.12,weich=1.9,rand=.18)
    K.fleck(.37,7.362,.13,.032,(.78,.70,.70),.26,both=True);K.fleck(.46,7.335,.050,.026,(.68,.57,.56),.26,both=True);wangen(K,.27);K.fleck(.52,7.14,.12,.05,(1.05,1.03,1.0),.7,both=True)
def _dimitri(K):
    K.falte([(-.165,7.20),(-.24,7.125),(-.35,7.095),(-.45,7.125),(-.52,7.20)],w=1.2,k=.44,sd=1,ws=3.8,wl=3,hell=.35,tief=.6);K.falte([(.155,7.185),(.23,7.115),(.34,7.072),(.44,7.072),(.53,7.115)],w=1.2,k=.50,sd=1,ws=3.8,wl=3,hell=.4,tief=.7)
    K.beid([(.27,7.165),(.37,7.135),(.46,7.150),(.525,7.195)],w=.9,k=.32,sd=1,ws=2,wl=2,hell=.28)
    for a,k in((0,.32),(.05,.32),(.10,.24)): K.beid([(.505,7.24-a*.6),(.575,7.225-a*1.1),(.65,7.205-a*1.6)],w=.7,k=k,sd=1,ws=1.5,wl=1.5,hell=.25)
    K.beid([(.185,6.935),(.275,6.880),(.375,6.800),(.435,6.715),(.435,6.625),(.40,6.55)],w=2.0,k=.56,sd=-1,ws=9.,wl=7,hell=.42,tief=.9,kern=.42,ein=.10,aus=.30);K.beid([(.60,6.95),(.585,6.82),(.55,6.69),(.485,6.54),(.42,6.44)],w=1.5,k=.40,sd=-1,ws=6.,wl=5,hell=.36,tief=.7,kern=.5)
    for y,k in((7.72,.09),(7.80,.08)): K.falte([(-.38,y-.015),(-.12,y+.012),(.14,y+.01),(.40,y-.015)],w=1.2,k=k,hell=.14,sd=1,ws=2.6,wl=2.6,tief=.2)
    K.falte([(-.03,7.42),(-.045,7.50),(-.04,7.57)],w=1.,k=.24,sd=1,ws=2.4,hell=.2,tief=.3);K.falte([(.035,7.42),(.05,7.51)],w=1.,k=.18,sd=-1,ws=2.2,hell=.15,tief=.3)
    K.falte([(-.17,6.475),(0,6.452),(.17,6.475)],w=2.2,k=.34,ws=5.5,hell=0,tief=.4);K.beid([(.256,6.616),(.276,6.624),(.292,6.638)],w=1.0,k=.32,sd=-1,ws=2.2,hell=.18)
    m.braue(K,_d([(.105,7.470,.024),(.165,7.496,.032),(.240,7.510,.036),(.330,7.512,.036),(.420,7.504,.030),(.500,7.480,.019),(.565,7.440,.010)],1.0),31,520,ln=7.8,w=.15,al=0.64,dicht=.80,wirr=.32,weich=3.3,rand=.27);m.braue(K,_d([(-.111,7.473,.024),(-.166,7.500,.032),(-.234,7.532,.037),(-.328,7.560,.038),(-.408,7.564,.034),(-.490,7.540,.025),(-.575,7.468,.011)],1.0),32,520,ln=7.8,w=.15,al=0.64,dicht=.80,wirr=.32,weich=3.3,rand=.27)
    wg=lambda x,y,t:(np.sign(t)*(.45+1.3*np.clip(np.abs(t)-.05,0,.4)),-np.ones(len(t)))
    m.bart(K,lambda x,y,z,t:np.clip(schnurr(x,y,z,b=.37,oben=6.82,lueck=.80,seit=.02,ende=.30)*(.26+.74*ss(.27,.13,AX(x))),0,1),33,ab=.70,ln=(2.4,4.4),w=.13,al=.66,sh=(0,.34),richt=wg,wirr=.34);m.bart(K,lambda x,y,z,t:np.clip(schnurr(x,y,z,b=.37,oben=6.82,lueck=.72,seit=.02,ende=.30)*(.40+.60*ss(.30,.13,AX(x))),0,1),43,ab=1.25,ln=(3.6,6.2),w=.20,al=.80,sh=(0,.42),richt=wg,wirr=.36)
    m.bart(K,lambda x,y,z,t:np.clip(1.*unterlipp(x,y,z,b=.155,h=.105),0,1),34,ab=.95,ln=(3.2,5.6),w=.17,al=.76,sh=(0,.62),wirr=.42)
    ub=lambda x,y,z,t:(1-ss(1.32,1.18,z)*ss(.55,.38,AX(x)))*np.clip(1.15*kinn(x,y,z,b=.46,oben=6.365,steig=-.16)+.75*backen(x,y,z,t,6.58)*ss(1.10,.75,AX(t)),0,1)
    m.bart(K,ub,35,ab=.50,ln=(1.6,3.),w=.12,al=.66,sh=(0,.5),wirr=.40)
    m.bart(K,ub,37,ab=1.20,ln=(4.6,8.4),w=.19,al=.84,sh=(.52,1),wirr=.62)
    m.bart(K,lambda x,y,z,t:np.clip(.75*backen(x,y,z,t,6.72)+.35*schnurr(x,y,z,b=.42,oben=6.82)+.10*hals(x,y,z,t),0,1)*(1-.95*ss(1.30,1.12,z)*ss(.60,.42,AX(x))),36,ab=.72,ln=(.9,2.1),w=.105,al=.50,sh=(.1,1))
    m.bart(K,lambda x,y,z,t:ss(6.30,6.36,y)*ss(6.50,6.43,y)*ss(.33,.16,AX(x))*ss(1.05,1.2,z)*.75,38,ab=.66,ln=(2.2,4.6),w=.115,al=.70,sh=(.10,.80),wirr=.55)
    m.bart(K,lambda x,y,z,t:np.clip(.9*backen(x,y,z,t,6.70)*ss(6.05,6.20,y),0,1),39,ab=.95,ln=(1.4,3.0),w=.11,al=.62,sh=(.30,1),wirr=.5)
    hoehle(K,.34,(.64,.52,.49));wangen(K,.20);K.fleck(.33,6.70,.10,.13,(.90,.80,.77),.5,both=True)
    K.fleck(-.10,8.02,.010,.010,(.5,.35,.3),.7,pw=4)
MAL=dict(al=_al,andi=_andi,gio=_gio,jess=_jess,dimitri=_dimitri)
# Farben: Härchen dunkel/mittel/hell, Untergrund, Haut, Lippen
F=dict(
 al=dict(base='#dd9f87',red=.32,brau=('#3f2f24','#624d3b','#8d7963'),brauk=.56,bart=('#4a3a2f','#7a6452','#a8937c'),lips='#b9605a',lipk=.52,lipz=.72,l0=.30,l1=1.,grund=.05,licht=.14,grob=1.15,mulde=.16,lash='#33241b',lashk=.72,liner=0,ah=0.75,fk=.50),
 andi=dict(base='#c69a80',red=.12,brau=('#1b120d','#2a1c15','#43322a'),brauk=.80,bart=('#1c1613','#48403a','#9c968f'),lips='#9a5a50',lipk=.62,grund=.62,grob=1.1,mulde=.24,lash='#1a100c',lashk=.86,liner=0,ah=0.10,fk=.55),
 gio=dict(base='#e2b298',red=.19,brau=('#20160f','#36261b','#574434'),brauk=.72,bart=('#2f2721','#594a3e','#8b7a69'),lips='#b8756a',lipk=.42,grund=.26,licht=.20,grob=.9,mulde=.22,lash='#241711',lashk=.78,liner=0,ah=0.75,fk=.42),
 jess=dict(base='#dba48b',red=.28,brau=('#52392c','#745746','#9a7d66'),brauk=.50,bart=None,lips='#ab5d5b',lipk=.60,grund=0,licht=.14,lash='#1c110e',lashk=.90,liner=.46,grob=.7,mulde=.20,freck=.26,ah=0.95,fk=.46),
 dimitri=dict(base='#d6a88d',red=.12,brau=('#2a1d15','#473529','#6f5948'),brauk=.74,bart=('#2a1f18','#5f4c3d','#b9a592'),lips='#ae7064',lipk=.46,grund=.34,licht=.24,grob=1.1,lash='#22150f',lashk=.80,liner=0,ah=0.65,fk=.46))
LD=np.array([.62,0,.785]);LV=np.array([1.,0,.05]);LV/=np.linalg.norm(LV)
def woelb(c,k,i):
    """Wölbung aus dem Netz: + Mulde, - Kante"""
    M=c.parts[k].m
    if 'cav' not in M.A:
        import scipy.sparse as sp
        n=len(M.V);e=np.array(list(M.edges()));A=sp.coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(n,n)).tocsr();g=np.maximum(np.asarray(A.sum(1)).ravel(),1);A=sp.diags(1/g)@A;N=M.normals();l=np.bincount(np.r_[e[:,0],e[:,1]],np.r_[(q:=np.linalg.norm(M.V[e[:,0]]-M.V[e[:,1]],axis=1)),q],n)/g;v=((A@M.V-M.V)*N).sum(1)/np.maximum(l,1e-6);v=v*.4+(A@v)*.6;v=v*.6+(A@v)*.4;M.A['cav']=np.clip(v/.16,-1.5,1.5)[:,None]
    return c.attr(k,'cav',i)[:,0]
KH=dict(dimitri=dict(weich=.80,k=.62,col='#6e5232'),andi=dict(k=.80,col='#554a40',grau='#a69c91'),gio=dict(k=.90,col='#2a1e17'),jess=dict(k=.80,col='#a48e75'),al=dict(k=.30,col='#54443a',fade=1))
_kk={}
_lk={}
def lidkanten(ax):
    """Höhe der Ober- und Unterlidkante des Grundkopfs über |x|"""
    if not _lk:
        import mh,head
        R=np.concatenate([mh.V0[head.RIMR]*[-1,1,1],mh.V0[head.RIML]]);xa,xi=R[:,0].max(),R[:,0].min();ye=[R[np.argmin(R[:,0]),1],R[np.argmax(R[:,0]),1]];li=ye[0]+(ye[1]-ye[0])*(R[:,0]-xi)/(xa-xi)
        for n,q in(('o',R[:,1]>=li-1e-6),('u',R[:,1]<=li+1e-6)): Q=R[q];k=np.argsort(Q[:,0]);u,ix=np.unique(Q[k,0].round(4),return_index=True);_lk[n]=(u,Q[k,1][ix])
    return np.interp(ax,*_lk['o']),np.interp(ax,*_lk['u'])
def karte(f):
    if f not in _kk: K=m.Karte();MAL[f](K);_kk[f]=K
    return _kk[f]
def haut(c,k,f,o=None):
    """neue Haut: Grundhaut + Karte. k Teil-Index"""
    import paint
    P=F[f];o=dict(o or {});b=dict(base=P['base'],red=P['red'],lips=P['lips'],lipk=0,lash=P['lash'],lashk=0,age=.0,mole=.2,neu=1,nlk=0,crow=0,bag=0,freck=P.get('freck',.12));b.update(o);i=paint.skin(c,k,b);K=karte(f);C=c.attr(k,'C',i);x,y,z=C[:,0],C[:,1],C[:,2]
    hd=np.ones(len(i)) if 'bd' not in c.parts[k].m.A else (c.attr(k,'bd',i)[:,0]<.5)*1.;px=(np.arctan2(x,z-m.Z0)+np.pi)*m.PX;py=(m.Y1-y)*m.PX;smp=lambda M:m.abtasten(M,px.astype(np.float64),py.astype(np.float64))*hd
    col=c.col[i].astype(np.float32);U=c.attr(k,'u0',i);lip=paint.mask('lips',U)*hd*(1-P.get('lipz',0)*ss(.13,.29,AX(x))*ss(6.64,6.585,y));rim=c.attr(k,'eyed',i)[:,0];vor=ss(.35,.75,z);nz_=c.Nl[i][:,2]
    for a,b_,rx,ry,mul,kk_,rot,pw in K.fl:
        dx,dy=x-a,y-b_;cr,sr=np.cos(rot),np.sin(rot);q=np.sqrt(((dx*cr+dy*sr)/rx)**2+((dy*cr-dx*sr)/ry)**2);w=np.exp(-q**pw)*kk_*vor*hd;col*=(1+(mul.astype(np.float32)-1)*w[:,None])
    fa,li=smp(K.F),smp(K.L);un=1-.75*ss(.05,.02,rim);fa*=un;col*=(1-fa[:,None]*(1-np.array([.44,.27,.24],np.float32)));col=mix(col,np.clip(col*1.14+.03,0,1),li*.75)
    h=smp(K.Hh)*.001      # mm → m
    n3=fbm(C,34,2,23)
    # Hautbild: unregelmäßige Helligkeit, Rötungen, Poren (sonst wirkt die Haut wie Gummi)
    gb=P.get('grob',1.)*hd;q1=noise(C,30,71)-.5;q2=noise(C,62,72)-.5;q3=fbm(C,13,3,73)-.5;col*=(1+gb*(.055*q1+.085*q2))[:,None];rt=ss(.02,.24,q3)*gb*vor;col*=(1-rt[:,None]*np.array([.012,.052,.046],np.float32));po=ss(.30,.10,cells(C,60,74))*np.exp(-((ax_0:=AX(x))/.52)**4)*ss(6.60,6.85,y)*ss(7.75,7.35,y)*vor*gb;col*=(1-.11*po)[:,None];h+=(q1*.00009+q2*.00007)*gb-po*.00004
    # Lippen
    lc=srgb(P['lips']);n2=fbm(C,9,3,11);fl=AX(((np.arctan2(x,.25)*30+n2*1.5)%1)-.5)*2;lk=ss(P.get('l0',.08),P.get('l1',.92),lip+(noise(C,40,12)-.5)*.22*(lip>.03))*P['lipk'];col=mix(col,lc*(.90+.09*fl)[:,None]*(1+(n2-.5)*.25)[:,None]*(1.+.10*ss(6.60,6.50,y)-.10*ss(6.62,6.68,y))[:,None],lk);h-=lip*(1-fl)*.00003;c.rough[i]=c.rough[i]*(1-lip)+lip*.40
    ml=c.attr(k,'mline',i)[:,0];col=mix(col,np.array([.22,.075,.065]),ss(.030,.0,ml)*.52*hd)
    # Bart
    if P['bart']:
        d,mm,hl=[srgb(q) for q in P['bart']]
        A,S=[smp(q) for q in K.lay['bart']];g=smp(gf_(K,'bart'));A=A*(1-lip*.9);g=g*(1-lip*.9);col=col*(1-np.clip(g*P['grund']*1.5,0,.62)[:,None]*(1-np.array([.62,.62,.66])));s=S/np.maximum(A,1e-3);hc=mix(mix(np.tile(d,(len(i),1)),np.tile(mm,(len(i),1)),ss(.0,.55,s)),np.tile(hl,(len(i),1)),ss(.55,1.,s));col=mix(col,hc,np.clip(A,0,.96));c.rough[i]+=.12*A
    # Brauen
    d,mm,hl=[srgb(q) for q in P['brau']];A,S=[smp(q) for q in K.lay['brau']];u=smp(K.lay['brau_u'][0]);col=mix(col,(d*.45+mm*.55)*(.9+.3*n3)[:,None],np.clip(u*P.get('brauk',.52),0,1));s=S/np.maximum(A,1e-3);hc=mix(mix(np.tile(d,(len(i),1)),np.tile(mm,(len(i),1)),ss(.0,.6,s)),np.tile(hl,(len(i),1)),ss(.6,1.,s)*.7);col=mix(col,hc,np.clip(A,0,.97));c.rough[i]+=.26*np.clip(A+u*.7,0,1)
    # Kopfhaut unter den Haaren
    if f in KH and 'weich' in KH[f]:
        import frisur;h_=KH[f];ohr=(1-np.clip(paint.mask('ears',U)*1.6,0,1))*hd;sc=h_['weich'];q=paint.scalpmask(x,y+(n2-.5)*.16,z)*ohr*(.55+.45*ss(7.15,7.85,y+(n2-.5)*.2));sp=ss(.5,.2,cells(C*[1,.7,1],100,57))*(.5+.5*noise(C,60,8));hc=srgb(h_['col']);col=mix(col,col*[.74,.72,.74],q*.6*sc);col=mix(col,hc*(.8+.5*n3)[:,None],np.clip(q*(sp*.75+.35*sc)*sc,0,1));q2=frisur.ANS[f](C)*ohr;col=mix(col,hc*.62*(.8+.4*n3)[:,None],np.clip(q2*h_['k'],0,1));h=h+sp*q*.0002;c.rough[i]+=.18*q*sc
    elif f in KH:
        import frisur;h_=KH[f];q=getattr(frisur,'ANSW',frisur.ANS).get(f,frisur.ANS[f])(C)*hd*(1-np.clip(paint.mask('ears',U)*1.6,0,1));ax_=AX(x);r_=ss(8.05,7.25,y)*ss(.45,.66,ax_)*h_.get('fade',0);q=q*(1-r_*.62);q=q*(1-.42*ss(.52,.68,ax_)*ss(8.0,7.7,y)*(1-ss(.995,1.,q))) if 'grau' in h_ else q;sp=ss(.52,.22,cells(C*[1,.7,1],105,57))*(.55+.45*noise(C,60,8));hc=srgb(h_['col']);hc=mix(np.tile(hc,(len(i),1)),np.tile(srgb(h_['grau']),(len(i),1)),ss(.50,.66,ax_)*ss(8.05,7.75,y)*(.7+.3*noise(C,80,9))) if 'grau' in h_ else np.tile(hc,(len(i),1));col=mix(col,hc*(.80+.40*n3)[:,None],np.clip(q*(h_['k']+(1-h_['k'])*sp*.9),0,1));h=h+sp*q*.12*.001;c.rough[i]+=.16*q
    # Lider: Höhe über der Oberlidkante / unter der Unterlidkante (Vorderansicht) → Wimpernkranz, Lidfalte, Lidstrich
    ax_=AX(x);yo,yu=lidkanten(ax_);vo=y-yo;vu=yu-y;eck=1-ss(.424,.434,ax_)*np.maximum(ss(-.003,-.009,vo),ss(.004,.009,-vu));br=ss(.196,.232,ax_)*ss(.452,.428,ax_);auge=(z>.95)*hd;au=.55+.45*ss(.24,.35,ax_)
    col*=(1-(ss(.034,.006,vo)*(vo>-.03)*br*.24*auge)[:,None]*np.array([.75,.92,.95]))
    fa=P.get('fa',.040)+.010*ss(.30,.42,ax_);lf=bump1(vo,fa,P.get('fw',.0085))*ss(.200,.250,ax_)*ss(.485,.425,ax_)*auge;col*=(1-lf[:,None]*P.get('fk',.45)*np.array([.62,.78,.82]));h-=lf*.00016
    wi=ss(P.get('lb',.0170),.006,vo)*(vo>-.03)*ss(.205,.245,ax_)*ss(.462,.436,ax_)*au*eck;wu=eck*ss(.008,.002,vu)*(vu>-.03)*ss(.225,.300,ax_)*ss(.456,.430,ax_);kante=eck*np.clip(ss(.016,.004,vo)*(vo>-.03)+ss(.014,.003,vu)*(vu>-.03),0,1)*br
    col=mix(col,col*[.92,.76,.72],kante*.40*auge);col=mix(col,srgb(P['lash']),np.clip(wi*P['lashk']+wu*P['lashk']*.40,0,.96)*auge)
    if P['liner']: ls=np.maximum(ss(.027,.010,vo)*(vo>-.03)*ss(.205,.26,ax_)*ss(.475,.440,ax_)*eck,np.exp(-((ax_-.456)/.026)**2-((y-7.300-(ax_-.44)*.35)/.009)**2)*.9);col=mix(col,np.array([.055,.030,.030]),np.clip(ls*P['liner']+ss(.014,.004,vu)*(vu>-.03)*ss(.25,.36,ax_)*ss(.462,.436,ax_)*P['liner']*.5,0,.95)*auge)
    # Grundlicht: weiches Licht von vorn oben, Mulden dunkler, Kanten heller (hält die Form auch in flachem Spiellicht)
    az=np.exp(-((AX(x)-.24)/.20)**4-((y-7.355)/.115)**4)*(z>.9)*P.get('ah',.5)*hd
    li_=ss(-.45,.80,c.Nl[i]@LD)*.75+ss(-.2,.9,c.Nl[i]@LV)*.25;cv=woelb(c,k,i)*(1-.80*az);kl=(1-.75*az)*P.get('licht',.32)*(.35+.65*ss(6.18,6.42,y))*(1-.45*ss(-.2,-.8,c.Nl[i][:,2]));sh_=1-(1-li_)*kl*hd-np.clip(cv,0,1)*P.get('mulde',.28)*hd+np.clip(-cv,0,1)*.10*hd;sh_=np.clip(sh_,.25,1.12)[:,None];col=col*np.power(sh_,np.array([.92,1.10,1.16]))
    nl=np.exp(-((AX(x)-.09)/.07)**2-((y-6.82)/.05)**2)*ss(1.3,1.42,z);c.ao[i]=np.where(hd>.5,np.maximum(c.ao[i],(.62+.24*az-.52*np.clip(nl,0,1)-.10*ss(.12,.02,rim)*(1-az))),c.ao[i])
    c.col[i]=np.clip(col,0,1);c.h[i]+=h;return i
def gf_(K,n):
    q=n+'_g'
    if q not in K.lay: from scipy.ndimage import gaussian_filter as G;K.lay[q]=[np.clip(G(K.lay[n][0],m.PX*.018)*1.35,0,1).astype(np.float32)]
    return K.lay[q][0]
AUGE=dict(al='#585546',andi='#38241a',gio='#46443f',dimitri='#463c2f',jess='#54544e')
# Iris: Radius (Anteil Viertelkreis), Pupille, Augenweiß
IRIS=dict(al=dict(size=.240,pup=.42,scl='#c6b8ac'),andi=dict(size=.245,pup=.48,scl='#bfb0a4'),gio=dict(size=.252,pup=.44,scl='#cabdb3'),jess=dict(size=.256,pup=.42,scl='#cfc4bc'),dimitri=dict(size=.248,pup=.44,scl='#c6b8ac'))
