# Kleidung: Schnitt aus dem Körperanzug (helper-tights), Weite, Stoff-Simulation in Blender
import numpy as np, bpy, time, mh, rig, blu, mt
TF=[mh.F[i][0] for i in mh.GI['helper-tights']]
def suit(b):
    """Anzug-Netz in Startpose (V = b.V0-Pose), Attribute: P1 Position in Ruhepose, N0/N1 Normalen, W Gewichte, tl/ta Längsmaß Bein/Arm, sd Seite (+1 links)"""
    u=np.unique(np.concatenate([np.asarray(f) for f in TF]));m=-np.ones(len(b.V),int);m[u]=np.arange(len(u))
    s=mt.M(b.V0[u],[[m[i] for i in f] for f in TF],{'W':b.W[u],'P1':b.V[u],'mx':mh.V0[u][:,:1]})
    s.A['N0']=s.normals();s.A['N1']=s.normals(b.V[u])
    V=s.V;W=s.A['W'];J=b.J0;FB=rig.FB;tl=np.full(len(V),-1.);ta=np.full(len(V),-1.)
    def prj(p,a,c): d=c-a;return((p-a)@d)/(d@d)
    for q in'FB':
        lw=W[:,[FB[x+q] for x in('th','sh','ft','to')]].sum(1);aw=W[:,[FB[x+q] for x in('ua','fa','hd','ftw','utw')]].sum(1)
        t1=prj(V,J['hip'+q],J['kn'+q]);t2=prj(V,J['kn'+q],J['an'+q]);kn=W[:,FB['sh'+q]]+W[:,FB['ft'+q]]+W[:,FB['to'+q]]
        t=np.where((t2>0)&(kn>.3),1+np.maximum(t2,0),np.minimum(t1,1));i=lw>.12;tl[i]=t[i]
        t1=prj(V,J['sh'+q],J['el'+q]);t2=prj(V,J['el'+q],J['wr'+q]);el=W[:,FB['fa'+q]]+W[:,FB['ftw'+q]]+W[:,FB['hd'+q]]
        t=np.where((t2>0)&(el>.3),1+np.maximum(t2,0),np.minimum(t1,1));i=aw>.12;ta[i]=t[i]
    s.A['tl']=tl[:,None];s.A['ta']=ta[:,None];s.A['sd']=np.sign(V[:,1])[:,None];s.A['P0']=V.copy();return s
def fld(m,k): return m.A[k][:,0]
def smoothstep(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def unwrap(m,method='ANGLE_BASED'):
    """UV über Blender (Nähte aus m.seam); Rückgabe je Feld Liste von UV, in Metern skaliert"""
    o=blu.mesh('_uw',m.V,m.F);me=o.data
    if len(me.polygons)!=len(m.F): print('WARNUNG: Felder geändert',len(me.polygons),len(m.F))
    for e in me.edges:
        a,b=e.vertices
        if((a,b) if a<b else (b,a)) in m.seam: e.use_seam=True
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    bpy.context.view_layer.objects.active=o
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.unwrap(method=method,margin=0);bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.average_islands_scale();bpy.ops.object.mode_set(mode='OBJECT')
    uv=np.empty(len(me.loops)*2,np.float32);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2);out=[];k=0
    A3=0;A2=0
    for f in m.F:
        u=uv[k:k+len(f)].astype(float);k+=len(f);out.append(u);p=m.V[f]
        for i in range(1,len(f)-1): A3+=np.linalg.norm(np.cross(p[i]-p[0],p[i+1]-p[0]));a=u[i]-u[0];c=u[i+1]-u[0];A2+=abs(a[0]*c[1]-a[1]*c[0])
    s=np.sqrt(A3/max(A2,1e-12));bpy.data.objects.remove(o,do_unlink=True);return[u*s for u in out]
MATL=dict(  # Stoffe: Masse, Zug, Druck, Schub, Biegung, Dämpfung
  cotton=dict(m=.25,t=15,c=15,s=5,b=.5,d=5),jersey=dict(m=.2,t=8,c=8,s=4,b=.25,d=5),denim=dict(m=.45,t=40,c=40,s=30,b=8,d=12),track=dict(m=.22,t=15,c=15,s=8,b=1.2,d=5),
  hoodie=dict(m=.45,t=14,c=14,s=8,b=4,d=8),leather=dict(m=.5,t=60,c=60,s=40,b=25,d=20),wool=dict(m=.4,t=25,c=25,s=15,b=6,d=10),nylon=dict(m=.15,t=30,c=30,s=12,b=.8,d=4))
def sim(name,V0,V1,F,pin,mat='cotton',body=None,frames=60,move=25,shrink=0.,self_col=False,quality=8,grav=1.,thick=.004,fric=12,pressure=0.,rest=None,extra=None,log=True,sd=.004):
    """V0 Startlage, V1 Ziellage der gepinnten Punkte, pin Gewichte 0..1, body=(V0,V1,F) Kollisionskörper, rest = Ruheform (Schnittmaß). Rückgabe: Endlage"""
    sc=bpy.context.scene;t0=time.time();sc.gravity=(0,0,-9.81*grav);sc.frame_start=1;sc.frame_end=frames
    def anim(o,A,B):
        o.shape_key_add(name='Basis',from_mix=False)
        if A is not B:
            k=o.shape_key_add(name='Z',from_mix=False);k.data.foreach_set('co',np.asarray(B,np.float32).ravel());k.value=0;k.keyframe_insert('value',frame=1);k.value=1;k.keyframe_insert('value',frame=move)
    cols=[]
    for i,(A,B,Fb) in enumerate([body] if isinstance(body,tuple) else body or []):
        o=blu.mesh('_kol%d'%i,A,Fb);anim(o,A,B);c=o.modifiers.new('k','COLLISION');o.collision.thickness_outer=thick;o.collision.thickness_inner=.02;o.collision.cloth_friction=fric;o.collision.damping=.6;cols.append(o)
    o=blu.mesh(name,V0,F);anim(o,V0,V1)
    if rest is not None: k=o.shape_key_add(name='R',from_mix=False);k.data.foreach_set('co',np.asarray(rest,np.float32).ravel());k.value=0
    g=o.vertex_groups.new(name='pin');pin=np.asarray(pin,float)
    for w in np.unique(np.round(pin,2)):
        if w>0: g.add([int(i) for i in np.nonzero(np.round(pin,2)==w)[0]],float(w),'REPLACE')
    m=o.modifiers.new('cloth','CLOTH');s=m.settings;q=MATL[mat] if isinstance(mat,str) else mat
    s.quality=quality;s.mass=q['m'];s.tension_stiffness=q['t'];s.compression_stiffness=q['c'];s.shear_stiffness=q['s'];s.bending_stiffness=q['b'];s.tension_damping=q['d'];s.compression_damping=q['d'];s.shear_damping=q['d'];s.bending_damping=.5;s.air_damping=1.5
    s.vertex_group_mass='pin';s.pin_stiffness=2.;s.shrink_min=shrink
    if rest is not None: s.rest_shape_key=o.data.shape_keys.key_blocks['R']
    if pressure: s.use_pressure=True;s.uniform_pressure_force=pressure
    c=m.collision_settings;c.use_collision=True;c.distance_min=.002;c.collision_quality=3;c.use_self_collision=self_col;c.self_distance_min=sd;c.self_friction=8
    if extra: extra(s,c)
    m.point_cache.frame_start=1;m.point_cache.frame_end=frames
    for f in range(1,frames+1): sc.frame_set(f)
    R=blu.getV(o,ev=True).astype(float)
    for x in cols+[o]: bpy.data.objects.remove(x,do_unlink=True)
    if log: print(name,'Simulation',len(V0),'Punkte',round(time.time()-t0,1),'s')
    return R
