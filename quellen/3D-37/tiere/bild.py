# Vorschau mit Cycles: python bild.py <npz> <out.png> <breite> "<ansicht;ansicht>" · ansicht = yaw,pitch,dist,cx,cy,cz,fov (yaw 0 = Kamera schaut nach -z auf die rechte Seite, Kopf rechts)
import bpy,sys,numpy as np,math,os
f,out,W,vs=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4];D=np.load(f);sc=bpy.context.scene
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
def me(V,Q,C=None,name='m',smooth=True):
    m=bpy.data.meshes.new(name);V=np.stack([V[:,0],-V[:,2],V[:,1]],1);m.from_pydata(V.tolist(),[],[list(map(int,q)) for q in Q]);m.update()
    if C is not None:
        a=m.color_attributes.new('Col','FLOAT_COLOR','POINT');c=np.ones((len(V),4),np.float32);c[:,:3]=C;a.data.foreach_set('color',c.ravel())
    if smooth:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(name,m);sc.collection.objects.link(o);t=bpy.data.materials.new(name);t.use_nodes=True;b=t.node_tree.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.75;b.inputs['Specular IOR Level'].default_value=.25;b.inputs['Base Color'].default_value=(.42,.38,.34,1)
    if C is not None:
        n=t.node_tree.nodes.new('ShaderNodeVertexColor');n.layer_name='Col';t.node_tree.links.new(n.outputs[0],b.inputs['Base Color'])
    m.materials.append(t);return o
o=me(D['V'],D['Q'],D['C'] if 'C' in D else None)
g=me(np.array([[-400,0,-400],[400,0,-400],[400,0,400],[-400,0,400]],float),[[0,1,2,3]],None,'boden',False);g.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.10,.11,.10,1)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.6,.75,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
def sun(rx,ry,rz,e,c,a=.12):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=a;q=bpy.data.objects.new('s',l);q.rotation_euler=(rx,ry,rz);sc.collection.objects.link(q)
sun(.75,.25,.5,3.4,(1,.95,.88));sun(1.2,0,-2.6,1.6,(.6,.75,1))
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=28;sc.cycles.use_denoising=False;sc.view_settings.view_transform='Standard'
V=vs.split(';');files=[];H=int(W*.62)
for i,v in enumerate(V):
    yaw,pit,dist,cx,cy,cz,fov=map(float,v.split(','));yaw=math.radians(yaw);pit=math.radians(pit)
    c=bpy.data.cameras.new('c');c.angle=math.radians(fov);c.clip_end=5000;co=bpy.data.objects.new('c',c);sc.collection.objects.link(co)
    px=cx+dist*math.sin(yaw)*math.cos(pit);pz=cz+dist*math.cos(yaw)*math.cos(pit);py=cy+dist*math.sin(pit)
    co.location=(px,-pz,py);from mathutils import Vector
    d=Vector((cx-px,-(cz-pz),cy-py));co.rotation_euler=d.to_track_quat('-Z','Y').to_euler();sc.camera=co
    sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.filepath='/tmp/ftf/tier/_v%d_%d.png'%(os.getpid(),i);bpy.ops.render.render(write_still=True);files.append(sc.render.filepath)
from PIL import Image
I=[Image.open(q).convert('RGB') for q in files];n=2 if len(I)>1 else 1;B=Image.new('RGB',(W*n,H*((len(I)+n-1)//n)))
for i,q in enumerate(I):B.paste(q,(i%n*W,i//n*H))
B.save(out)
for q in files:os.remove(q)
print(out,B.size)
