import c_rave
c_rave.N_='rm'
from c_rave import *
def _w(f):
    def g(*a): c_rave.N_='rm';return f(*a)
    return g
tee_,hoodie,pants,coat=_w(c_rave.tee_),_w(c_rave.hoodie),_w(c_rave.pants),_w(c_rave.coat)
if hasattr(c_rave,'make'): make=_w(c_rave.make)
