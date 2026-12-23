# Ablauf je Figur: Teile → LOD → Atlas → Backen → Malen → speichern; Vorschau in Cycles mit fertigem Atlas
import rig,numpy as np,bpy,os,pickle,time,mt,blu,build,paint,rig
from PIL import Image
OUT='/tmp/ftf/bl/out/'
def armsout(b,V,W,ang=.50):
    V=V.copy()
    for q,s in(('F',-1),('B',1)):
        w=W[:,[rig.FB[x+q] for x in('ua','fa','utw','ftw','hd','f1','f2','tm') if x+q in rig.FB]].sum(1)[:,None];o=b.J['sh'+q];c,n=np.cos(s*ang),np.sin(s*ang);R=np.array([[1,0,0],[0,c,-n],[0,n,c]]);V=V*(1-w)+(o+(V-o)@R.T)*w
    return V
def make(name,parts,paintfn,b,S=1024,sup=2,ao=24,margin=.003,quiet=False,groups=None):
    t=time.time();d=build.lods(parts,name);build.lonorm(d);build.pack(parts,d,margin);N,hit,A=build.bake(parts,d,S,ao,Va=armsout(b,d['V'],d['W']),groups=groups and groups([p.name for p in parts]));c=paint.Ctx(parts,d,N,hit,A,S,sup);c.ao[np.array([p.name.startswith('_') for p in parts])[c.part]]=1.
    nm={p.name:k for k,p in enumerate(parts)};paintfn(c,nm);X=c.finish();r=dict(V=d['V'],N=d['N'],W=d['W'],uv=d['uv'],part=d['part'],L=d['L'],tp=d['tp'],tex=X.astype(np.float32),names=[p.name for p in parts],cls=[p.cls for p in parts],zone=[p.zone for p in parts],double=[p.double for p in parts],B=b.B,u=b.u,prop=b.prop(),mats=b.mats(),hipx=b.J['hip'][0],S=S)
    for p in parts:
        if p.name in('tu','tl','tg','mouth') and getattr(p,'emis',None) is None: p.emis={'tu':.98,'tl':.80,'tg':.22,'mouth':.04}[p.name]
        if p.name in('eyeF','eyeB') and getattr(p,'emis',None) is None: p.emis=.10   # Kennwert für den Lichtpunkt im Auge
    ex={}
    for k,p in enumerate(parts):
        if getattr(p,'emis',None) is not None: ex[k]=p.emis
    r['emis']=ex;r['dc']=getattr(c,'dc',[]);pickle.dump(r,open(OUT+name+'.fig.pkl','wb'),protocol=4)
    im=(np.clip(X,0,1)*255).astype(np.uint8);Image.fromarray(im[...,:3]).save(OUT+name+'_alb.png');Image.fromarray(im[...,3:6]).save(OUT+name+'_nrm.png');Image.fromarray(np.stack([im[...,6],im[...,5],im[...,7]],-1)).save(OUT+name+'_rm.png')
    print('  Figur',name,'fertig',round(time.time()-t,1),'s');return r
def matl(name,r,S):
    X=r['tex'];m=bpy.data.materials.new('fig');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();b=nt.nodes.new('ShaderNodeBsdfPrincipled');o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(b.outputs[0],o.inputs[0])
    def im(nm,A,cs):
        i=bpy.data.images.new(nm,S,S,alpha=False,float_buffer=False);i.colorspace_settings.name=cs;p=np.ones((S,S,4),np.float32);p[...,:3]=A[::-1];i.pixels.foreach_set(p.ravel());i.pack();n=nt.nodes.new('ShaderNodeTexImage');n.image=i;return n
    a=im('a',X[...,:3],'sRGB');nrm=np.stack([X[...,3],X[...,4],np.sqrt(np.clip(1-(X[...,3]*2-1)**2-(X[...,4]*2-1)**2,0,1))*.5+.5],-1);n=im('n',nrm,'Non-Color');ro=im('r',np.repeat(X[...,6:7],3,-1),'Non-Color');ao=im('o',np.repeat(X[...,5:6],3,-1),'Non-Color')
    mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.7;nt.links.new(a.outputs[0],mx.inputs[6]);nt.links.new(ao.outputs[0],mx.inputs[7]);nt.links.new(mx.outputs[2],b.inputs['Base Color'])
    nm=nt.nodes.new('ShaderNodeNormalMap');nt.links.new(n.outputs[0],nm.inputs['Color']);nt.links.new(nm.outputs[0],b.inputs['Normal']);nt.links.new(ro.outputs[0],b.inputs['Roughness'])
    if 'sss' in r: b.inputs['Subsurface Weight'].default_value=.1
    return m
def preview(name,shots,w=520,h=760,sm=16,lod=0,out=None,hide=()):
    r=pickle.load(open(OUT+name+'.fig.pkl','rb'));blu.reset();T=r['L'][lod];tp=r['tp'][lod];hk=[k for k,n in enumerate(r['names']) if n in hide or n.startswith('_')];T=T[~np.isin(tp,hk)]
    o=blu.mesh('f',r['V'],T,uv=r['uv'][T.ravel()],mat=matl(name,r,r['S']));li,_,_=blu.getF(o.data);o.data.normals_split_custom_set([tuple(x) for x in r['N'][li]]);blu.studio();ps=[]
    for i,s in enumerate(shots): blu.cam(*s);p=OUT+'_pv_%s_%s_%d.png'%(name,os.path.basename(out or 'pv')[:-4],i);blu.shot(p,w,h,sm);ps.append(p)
    blu.strip(ps,out or OUT+name+'_pv.png')
