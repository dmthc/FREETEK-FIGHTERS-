# Abwicklung des Kopfes: mehr Bildpunkte für Augen, Nase, Mund. Flächentreue Karte (Diffusions-Verzerrung): faltet nie. Ergebnis kopfuv.npz (alte UV → neue UV in dm)
import numpy as np,mh,head
from scipy.fft import dctn,idctn
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc,distance_transform_edt as edt
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def netz():
    ids=[i for k,i in enumerate(mh.GI['body']) if head.ISL[k]==0];F=[];U=[]
    for i in ids: v,u=mh.F[i];F.append(v);U.append(u)
    F=np.array(F);U=np.array(U);uu,inv=np.unique(U,return_inverse=True);U=inv.reshape(F.shape);vi=np.zeros(len(uu),int);vi[U]=F;return uu,vi,np.r_[U[:,[0,1,2]],U[:,[0,2,3]]]
def wichtung(C):
    x,y,z=np.abs(C[:,0]),C[:,1],C[:,2];v=ss(.30,.85,z)*ss(5.95,6.25,y)*ss(8.35,7.85,y);w=.62+.66*v
    g=lambda a,b,rx,ry:np.exp(-(((x-a)/rx)**2+((y-b)/ry)**2)**1.3)*ss(.55,.95,z)
    return np.maximum.reduce([w,.62+1.50*g(.32,7.36,.36,.24),.62+1.30*g(0,6.62,.42,.27),.62+1.05*g(0,6.92,.32,.34)])
if __name__=='__main__':
    uu,vi,T=netz();C=mh.V0;P=mh.shape(dict(gender=.6,age=.5,muscle=.5,weight=.45,height=.56,proportions=.65),{})[vi];w=wichtung(C[vi]);uv=mh.VT[uu];N=640;lo,hi=uv.min(0),uv.max(0);c=(lo+hi)/2;s=(hi-lo).max()*1.30;pix=lambda p:(p-c)/s*N+N/2;q=pix(uv);t=q[T]
    A3=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1)/2*w[T].mean(1)**2;A2=((t[:,1,0]-t[:,0,0])*(t[:,2,1]-t[:,0,1])-(t[:,1,1]-t[:,0,1])*(t[:,2,0]-t[:,0,0]))/2;sg=np.sign(np.median(A2));print('MH umgeklappt',int((np.sign(A2)!=sg).sum()))
    # Dichte je Bildpunkt
    S=4;R=np.zeros((N,N));K=np.zeros((N,N));yy,xx=np.mgrid[0:N,0:N]
    for tr,a3,a2 in zip(t,A3,np.abs(A2)):
        x0,y0=np.floor(tr.min(0)).astype(int);x1,y1=np.ceil(tr.max(0)).astype(int);gx,gy=np.meshgrid(np.arange(x0*S,x1*S+1)/S+.5/S,np.arange(y0*S,y1*S+1)/S+.5/S);d=(tr[1,1]-tr[2,1])*(tr[0,0]-tr[2,0])+(tr[2,0]-tr[1,0])*(tr[0,1]-tr[2,1])
        if abs(d)<1e-12: continue
        a=((tr[1,1]-tr[2,1])*(gx-tr[2,0])+(tr[2,0]-tr[1,0])*(gy-tr[2,1]))/d;b=((tr[2,1]-tr[0,1])*(gx-tr[2,0])+(tr[0,0]-tr[2,0])*(gy-tr[2,1]))/d;m=(a>=0)&(b>=0)&(a+b<=1)
        np.add.at(R,(gy[m].astype(int),gx[m].astype(int)),a3/a2/S/S);np.add.at(K,(gy[m].astype(int),gx[m].astype(int)),1/S/S)
    m=K>.5;rho=np.where(m,R/np.maximum(K,.5),0);mean=rho[m].mean();d,ij=edt(~m,return_indices=True);rho=np.where(m,rho,mean+(rho[tuple(ij)]-mean)*np.exp(-(d/14)**2));rho=gf(rho,2.);rho=np.clip(rho,mean*.10,mean*14);rh=dctn(rho,norm='ortho');k=np.pi*np.arange(N)/N;k2=k[:,None]**2+k[None]**2;p=q.copy();tt=0.;dt=.35
    for z in range(400):
        def vel(p,t):
            r=idctn(rh*np.exp(-k2*t),norm='ortho');gy,gx=np.gradient(r);g=[p[:,1]-.5,p[:,0]-.5];o=dict(order=1,mode='nearest');return -np.stack([mc(gx,g,**o),mc(gy,g,**o)],1)/mc(r,g,**o)[:,None]
        v=vel(p,tt);v2=vel(p+v*dt/2,tt+dt/2);h=np.abs(v2).max()*dt
        if h>.6: dt*=.6/h;continue
        p+=v2*dt;tt+=dt
        if h<.25: dt*=1.35
        if tt>N*N*.35: break
    n=p[T];B2=((n[:,1,0]-n[:,0,0])*(n[:,2,1]-n[:,0,1])-(n[:,1,1]-n[:,0,1])*(n[:,2,0]-n[:,0,0]))/2;kk=np.sqrt(A3.sum()/np.abs(B2).sum());p=(p-N/2)*kk;n=p[T];B2*=kk*kk;W3=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1)/2;sc=np.sqrt(np.abs(B2)/np.maximum(W3,1e-12))
    # Dehnung je Richtung
    e1=P[T[:,1]]-P[T[:,0]];e2=P[T[:,2]]-P[T[:,0]];l=np.linalg.norm(e1,axis=1);ex=e1/np.maximum(l,1e-9)[:,None];X2=(e2*ex).sum(1);Y2=np.linalg.norm(e2-ex*X2[:,None],axis=1);D=np.stack([n[:,1]-n[:,0],n[:,2]-n[:,0]],2);iM=np.zeros((len(T),2,2));iM[:,0,0]=1/np.maximum(l,1e-9);iM[:,0,1]=-X2/np.maximum(l*Y2,1e-9);iM[:,1,1]=1/np.maximum(Y2,1e-9);sv=np.linalg.svd(D@iM,compute_uv=False)
    print('Schritte',z,'umgeklappt',int((np.sign(B2)!=sg).sum()),'Ausdehnung dm',(p.max(0)-p.min(0)).round(2),'Fläche',np.abs(B2).sum().round(2));cc=C[vi][T].mean(1)
    for nm,a in dict(auge=(.30,7.40),lidrand=(.30,7.34),braue=(.35,7.52),nase=(0,6.95),nasfl=(.14,6.90),mund=(.1,6.66),kinn=(0,6.25),wange=(.45,6.9),falte=(.40,6.72),stirn=(0,7.85),schlaefe=(.66,7.4)).items(): i=np.argmin(np.hypot(cc[:,0]-a[0],cc[:,1]-a[1])+9*(cc[:,2]<.6));print(nm,'Maßstab',sc[i].round(2),'Richtungen',sv[i].round(2),end=' | ')
    from PIL import Image,ImageDraw
    I=Image.new('RGB',(1000,1000));d=ImageDraw.Draw(I);u=p-p.min(0);u*=980/u.max()
    for t_,s_,c_ in zip(T,sc,cc): d.polygon([(float(a)+5,float(b)+5) for a,b in u[t_]],fill=(int(min(255,s_*100)),int(np.clip((c_[1]-5.7)*80,0,255)),int(np.clip(c_[2]*120+60,0,255))),outline=(20,20,20))
    I.save('uv.png');np.savez_compressed('kopfuv.npz',i=uu.astype(np.uint16),b=(p-p.min(0)).astype(np.float32))
