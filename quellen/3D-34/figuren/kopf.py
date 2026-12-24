# kopf.py <figur> <aus.png> [n]: Kopf fertiger Figuren von vorn, schräg, Profil (n = Brille auf der Nase zeigen)
import sys,pickle,numpy as np,fig
OUT='/tmp/ftf/bl/out/'
n,o=sys.argv[1:3];nose=len(sys.argv)>3;r=pickle.load(open(OUT+n+'.fig.pkl','rb'));nm=r['names'];k=nm.index('eyeF') if 'eyeF' in nm else nm.index('head');v=r['V'][np.unique(r['L'][0][r['tp'][0]==k])];z=v[:,2].mean();x=v[:,0].mean()
hd=[i for i,q in enumerate(nm) if (q.endswith('_n') and not nose) or (nose and q in('lensF','lensB','rim'))]
if hd and any(q.endswith('_n') for q in nm):
    for i in range(3): q=~np.isin(r['tp'][i],hd);r['L'][i]=r['L'][i][q];r['tp'][i]=r['tp'][i][q]
    n='_k_'+n;pickle.dump(r,open(OUT+n+'.fig.pkl','wb'))
h=(x-.07,0,z-.005);fig.preview(n,[(0,h,1.5,15,2),(-38,h,1.5,15,2),(-85,h,1.5,15,2)],460,560,12,out=o)
