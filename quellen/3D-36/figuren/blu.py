# Blender-Hilfen: Szene leeren, Netz aus Feldern, Studio-Licht, Vorschau (Cycles CPU). Blender-Koordinaten: X vorn, Y links, Z oben (Meter)
import bpy,numpy as np,math,mathutils,time
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=32;s.cycles.use_denoising=False
    s.render.threads_mode='FIXED';s.render.threads=4;s.view_settings.view_transform='Standard'
    return s
def mesh(name,V,F,uv=None,col=None,smooth=True,mat=None,link=True):
    me=bpy.data.meshes.new(name);V=np.asarray(V,dtype=np.float32)
    if isinstance(F,np.ndarray) and F.ndim==2:
        n,k=F.shape;me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(n*k);me.loops.foreach_set('vertex_index',F.astype(np.int32).ravel())
        me.polygons.add(n);me.polygons.foreach_set('loop_start',np.arange(0,n*k,k,dtype=np.int32));me.update(calc_edges=True)
    else: me.from_pydata(V.tolist(),[],[list(map(int,f)) for f in F]);me.update()
    if uv is not None:
        l=me.uv_layers.new(name='UVMap');l.data.foreach_set('uv',np.asarray(uv,dtype=np.float32).ravel())
    me.validate()
    if smooth: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),dtype=bool))
    o=bpy.data.objects.new(name,me)
    if link: bpy.context.scene.collection.objects.link(o)
    if mat: me.materials.append(mat)
    return o
def getV(o,ev=False):
    if ev:
        dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);me=e.to_mesh();a=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',a);r=a.reshape(-1,3).copy();e.to_mesh_clear();return r
    a=np.empty(len(o.data.vertices)*3,np.float32);o.data.vertices.foreach_get('co',a);return a.reshape(-1,3)
def getF(me):
    n=len(me.loops);li=np.empty(n,np.int32);me.loops.foreach_get('vertex_index',li);ls=np.empty(len(me.polygons),np.int32);lt=np.empty(len(me.polygons),np.int32);me.polygons.foreach_get('loop_start',ls);me.polygons.foreach_get('loop_total',lt)
    return li,ls,lt
def mat(name,col,rough=.6,metal=0,sss=0,**k):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF')
    if b is None:
        m.node_tree.nodes.clear();b=m.node_tree.nodes.new('ShaderNodeBsdfPrincipled');ou=m.node_tree.nodes.new('ShaderNodeOutputMaterial');m.node_tree.links.new(b.outputs[0],ou.inputs[0])
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if sss: b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.02,.008,.004)
    return m
def studio(target=(0,0,.9)):
    s=bpy.context.scene
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;bg=w.node_tree.nodes.get('Background')
    if bg is None: bg=w.node_tree.nodes.new('ShaderNodeBackground');ou=w.node_tree.nodes.new('ShaderNodeOutputWorld');w.node_tree.links.new(bg.outputs[0],ou.inputs[0])
    bg.inputs[0].default_value=(.06,.06,.09,1);bg.inputs[1].default_value=1
    def area(n,p,e,size,c):
        l=bpy.data.lights.new(n,'AREA');l.energy=e;l.size=size;l.color=c;o=bpy.data.objects.new(n,l);o.location=p;s.collection.objects.link(o)
        d=mathutils.Vector(target)-o.location;o.rotation_euler=d.to_track_quat('-Z','Y').to_euler();return o
    area('key',(2.4,1.6,2.6),170,1.2,(1,.95,.88));area('fill',(2.2,-2.4,1.4),45,2,(.7,.8,1));area('rimL',(-2,1.8,2.2),120,.8,(1,.4,.6));area('rimR',(-2,-1.8,2),120,.8,(.4,.85,1))
def cam(az,target=(0,0,.9),dist=5,fov=20,el=4):
    """az: 0 = von vorn (Kamera auf +X), 90 = von links (+Y), -90 = von rechts"""
    s=bpy.context.scene;c=s.camera
    if c is None: c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));s.collection.objects.link(c);s.camera=c
    c.data.angle=math.radians(fov);a=math.radians(az);e=math.radians(el);t=mathutils.Vector(target)
    c.location=t+mathutils.Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)))*dist;c.rotation_euler=(t-c.location).to_track_quat('-Z','Y').to_euler();return c
def shot(path,w=600,h=900,samples=32,denoise=True):
    s=bpy.context.scene;s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;s.cycles.samples=samples
    try: s.cycles.use_denoising=denoise
    except Exception as e: print('denoise',e)
    s.render.filepath=path;s.render.image_settings.file_format='PNG';t=time.time();bpy.ops.render.render(write_still=True);return round(time.time()-t,1)
def strip(paths,out,cols=None):
    from PIL import Image
    im=[Image.open(p).convert('RGB') for p in paths];cols=cols or len(im);w=max(i.width for i in im);h=max(i.height for i in im);r=(len(im)+cols-1)//cols
    S=Image.new('RGB',(w*cols,h*r))
    for i,m in enumerate(im): S.paste(m,((i%cols)*w,(i//cols)*h))
    S.save(out);return S.size
def m2b(v):
    """MH (X links, Y oben, Z vorn, dm) → Blender (X vorn, Y links, Z oben, m)"""
    v=np.asarray(v);return np.stack([v[...,2],v[...,0],v[...,1]],-1)*.1
