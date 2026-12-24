import c_cop
c_cop.N_='cw'
from c_cop import *
def _w(f):
    def g(*a): c_cop.N_='cw';return f(*a)
    return g
shirt,pants,make=_w(c_cop.shirt),_w(c_cop.pants),_w(c_cop.make)
