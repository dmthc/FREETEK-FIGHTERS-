# Gesichter der Crew: Form (vermessen + von Hand), Haut, Brauen, Augen
from gesicht_det import DET
# Handkorrekturen: ersetzen den gemessenen Wert, '' löscht
L='expression/units/caucasian/'
HAND=dict(
 al={'head/head-age-incr':.20,'mouth/mouth-laugh-lines-in':.55,L+'mouth-corner-puller':.45,'nose/nose-scale-depth-incr':.05,'nose/nose-width3-incr':.45,'nose/nose-scale-horiz-incr':.30,'eyes/*-eye-scale-incr':.22,'ears/*-ear-wing-incr':.15,'mouth/mouth-angles-up':.25,'chin/chin-prominent-incr':.10,'nose/nose-volume-incr':.10},
 andi={'head/head-age-incr':.35,'head/head-fat-incr':0,'head/head-fat-decr':.90,'head/head-scale-horiz-incr':0,'head/head-scale-horiz-decr':.22,'head/head-round':.20,'cheek/*-cheek-volume-decr':.70,'chin/chin-width-incr':.05,'mouth/mouth-laugh-lines-in':.25,L+'mouth-corner-puller':.10,'nose/nose-scale-depth-decr':.08,'eyes/*-eye-height2-incr':.30,'nose/nose-trans-up':.35,'eyes/*-eye-scale-incr':.10,'ears/*-ear-wing-incr':.30,'mouth/mouth-angles-up':.18,'nose/nose-hump-incr':.08},
 gio={'head/head-age-incr':.10,'cheek/*-cheek-volume-decr':.75,'head/head-fat-incr':0,'head/head-fat-decr':.35,'chin/chin-triangle':.75,'mouth/mouth-laugh-lines-in':.25,L+'mouth-corner-puller':.42,'nose/nose-scale-depth-incr':.10,'nose/nose-width3-incr':.25,'nose/nose-scale-horiz-incr':.12,'nose/nose-hump-incr':.12,'eyes/*-eye-scale-incr':.20,'ears/*-ear-wing-incr':.45,'mouth/mouth-angles-up':.25,'chin/chin-prominent-incr':.08},
 jess={'head/head-age-incr':.22,'cheek/*-cheek-volume-decr':.12,'mouth/mouth-laugh-lines-in':.12,L+'mouth-corner-puller':.32,'nose/nose-scale-depth-decr':.15,'nose/nose-curve-concave':.25,'nose/nose-point-down':0,'nose/nose-point-up':.18,'nose/nose-base-down':.25,'nose/nose-width3-incr':.28,'nose/nose-scale-horiz-incr':.06,'eyes/*-eye-scale-decr':0,'eyes/*-eye-scale-incr':.25,'eyes/*-eye-corner2-down':.05,'mouth/mouth-angles-down':0,'mouth/mouth-angles-up':.25,'mouth/mouth-lowerlip-volume-incr':.18,'mouth/mouth-upperlip-volume-incr':.12,'head/head-square':.05,'head/head-fat-incr':0,'chin/chin-width-incr':0,'chin/chin-width-decr':.10,'chin/chin-triangle':.65,'chin/chin-prominent-incr':.05,'cheek/*-cheek-bones-incr':.6},
 dimitri={'head/head-age-incr':.25,'mouth/mouth-laugh-lines-in':.50,L+'mouth-corner-puller':.22,'nose/nose-scale-depth-decr':.05,'nose/nose-scale-depth-incr':0,'eyes/*-eye-height2-incr':.55,'nose/nose-hump-incr':.10,'nose/nose-width3-incr':.45,'nose/nose-scale-horiz-incr':.28,'eyes/*-eye-scale-decr':0,'eyes/*-eye-scale-incr':.12,'head/head-fat-incr':.05,'mouth/mouth-angles-down':0,'mouth/mouth-angles-up':.22,'chin/chin-prominent-incr':.25,'ears/*-ear-wing-incr':.25,'cheek/*-cheek-volume-decr':.5})
def form(f,extra=None):
    d=dict(DET[f])
    for k,v in HAND[f].items():
        if not k.startswith('breast'): d[k]=v
    d.update(extra or {});return d
# Brauen: (|x|, y, halbe Dicke) außen → innen, aus den Fotos
HAUT=dict(
 al=dict(hollow=.25,base='#d9a48a',red=.50,beard=.20,beardform='voll',beardc='#5a4334',brow='#6b4c38',browp=[(.515,7.42,.012),(.456,7.470,.020),(.374,7.502,.026),(.262,7.500,.028),(.120,7.462,.028)],browk=.72,lips='#c4746c',scalp=.95,scalpc='#3a2e28',age=.75,nlk=1.5,crow=1.0,moles=[(-.20,6.40,.017)],lash='#4a3528',lashk=.45,mole=.2),
 andi=dict(hollow=.30,base='#c8957a',red=.35,beard=.62,beardform='voll',beardc='#3c322d',brow='#1b130f',browp=[(.535,7.405,.014),(.469,7.452,.026),(.383,7.482,.034),(.259,7.495,.036),(.115,7.484,.034)],browk=.95,lips='#a8685c',scalp=1.,scalpk=.70,hairline=.02,scalpc='#3b322c',age=.85,nlk=1.1,crow=1.,bag=1.2,mole=.3),
 gio=dict(base='#dba88c',red=.38,beard=.95,beardform='geo',hollow=.45,beardc='#6a4e36',brow='#3e2c21',browp=[(.530,7.416,.015),(.478,7.468,.028),(.400,7.502,.036),(.280,7.512,.036),(.128,7.490,.032)],browk=.95,lips='#bf7a6e',scalp=1.,scalpc='#2c1f18',age=.38,nlk=1.1,crow=.9,mole=.25),
 dimitri=dict(base='#d8a586',red=.36,beard=.80,beardform='dimi',beardc='#4c3726',brow='#4b3626',browp=[(.525,7.416,.014),(.470,7.470,.026),(.390,7.505,.034),(.276,7.510,.036),(.133,7.474,.034)],browk=.95,lips='#b87c70',scalp=.80,scalpc='#6a5036',fade=1,age=.62,nlk=1.45,crow=1.1,hollow=.55,mole=.3),
 jess=dict(base='#e3b197',red=.42,brow='#8a6446',browp=[(.548,7.430,.009),(.484,7.487,.013),(.396,7.516,.015),(.276,7.518,.016),(.130,7.482,.015)],browk=.72,lips='#c46672',lipk=.66,lipr=.30,make='#7a5a78',makek=.14,liner=.60,age=.34,nlk=.75,crow=.7,freck=.25,scalp=1.,scalpc='#c9a871',body=1.,mole=.3,lashk=.9))
AUGE=dict(al='#4e5850',andi='#38241a',gio='#4a4f50',dimitri='#4a4029',jess='#4d5a62')
