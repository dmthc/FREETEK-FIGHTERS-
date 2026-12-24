# Figuren bauen in Stufen mit Zwischenspeicher: python jobs.py <figur> <stufe> [...]
import sys,os,time,hashlib,json,importlib;sys.path.insert(0,'/tmp/ftf/bl/src')
OUT='/tmp/ftf/bl/out/'
if __name__=='__main__':
    n=sys.argv[1];m=importlib.import_module('c_'+n)
    for st in sys.argv[2:]:
        t=time.time();a=st.split(':');getattr(m,a[0])(*a[1:]);print('OK',n,st,round(time.time()-t,1),'s',flush=True)
