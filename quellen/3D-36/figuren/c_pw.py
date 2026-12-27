import c_party
c_party.NP_='pw'
from c_party import *
def _w(f):
    def g(*a): c_party.NP_='pw';return f(*a)
    return g
make,boxer=_w(c_party.make),_w(c_party.boxer)
