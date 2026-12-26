import bpy,bmesh,math,numpy as np; from mathutils import Vector,Matrix,noise; pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); C=bpy.context
def mat(n,c,r=.5,m=0.):
    a=bpy.data.materials.new(n); a.use_nodes=True; b=a.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; return a
M={n:mat(n,*v) for n,v in dict(coal=((.012,.012,.013),.85),wax=((.78,.62,.52),.32),wax2=((.62,.05,.06),.32),wick=((.01,.01,.01),.9),beige=((.50,.45,.34),.55),beige2=((.36,.32,.24),.6),black=((.012,.012,.014),.5),key=((.60,.55,.44),.5),paper2=((.74,.69,.58),.9),cover=((.02,.02,.024),.6),tin=((.35,.34,.32),.35,1.),b1=((.16,.03,.03),.6),b2=((.03,.06,.09),.6),b3=((.10,.09,.05),.6),b4=((.30,.24,.15),.7),screen=((.02,.03,.04),.2),page=((.74,.69,.58),.9),wood2=((.20,.11,.05),.5),beech=((.34,.21,.11),.55),steel=((.55,.54,.52),.28,1.),brass=((.55,.36,.12),.26,1.),wet=((.38,.010,.012),.12),linen=((.50,.44,.34),.95),glassy=((.020,.020,.024),.10),jar=((.22,.26,.24),.15),rose=((.46,.020,.030),.6),bristle=((.16,.09,.05),.8),iron=((1,1,1),.55,.35),oldred=((1,1,1),.6),lamp=((.9,.75,.45),.3),dark=((.006,.006,.007),.9),coat=((.045,.055,.080),.95),mah=((.10,.035,.020),.4)).items()}
def fin(ob,ms): 
    for m in ms: ob.data.materials.append(M[m])
    return ob
def box(s,p,m,b=.004,rot=None,seg=2):
    bpy.ops.mesh.primitive_cube_add(size=1); o=C.object; o.data.transform(Matrix.Diagonal((*s,1)));
    if b: q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=seg; q.limit_method='ANGLE'; bpy.ops.object.modifier_apply(modifier='b')
    if rot: o.data.transform(Matrix.Rotation(rot[1],4,rot[0]))
    o.data.transform(Matrix.Translation(p)); return fin(o,[m])
def cyl(r,h,p,m,ax=None,r2=None,n=20):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=h); o=C.object
    if ax: o.data.transform(Matrix.Rotation(ax[1],4,ax[0]))
    o.data.transform(Matrix.Translation(p)); return fin(o,[m])
def join(l,n,sm=35):
    [o.select_set(False) for o in bpy.data.objects]; [o.select_set(True) for o in l]; C.view_layer.objects.active=l[0]; bpy.ops.object.join(); o=C.object; o.name=n; o.data.name=n; [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.data.set_sharp_from_angle(angle=math.radians(sm)); return o
# ---- the birthday candles: a wax figure on a stick, burnt down from the top. They lie on their backs: x across, y up the figure, z thickness
import glob; F=[f for f in glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True) if 'DejaVuSans-Bold.ttf' in f or 'LiberationSans-Bold.ttf' in f][0]; font=bpy.data.fonts.load(F)
def candle(ch,seed):
    cu=bpy.data.curves.new('t','FONT'); cu.body=ch; cu.font=font; cu.size=.30 if ch=='1' else .33; cu.extrude=.019; cu.bevel_depth=.010; cu.bevel_resolution=3; cu.align_x='CENTER'; t=bpy.data.objects.new('t',cu); C.scene.collection.objects.link(t); C.view_layer.objects.active=t; [o.select_set(o==t) for o in bpy.data.objects]; bpy.ops.object.convert(target='MESH'); t=C.object; H=max(v.co.y for v in t.data.vertices); parts=[t]; r=np.random.default_rng(seed); top=[v.co for v in t.data.vertices if v.co.y>H*.93]; x0,x1=min(v.x for v in top),max(v.x for v in top)
    for i in range(6 if ch=='1' else 4):   # wax that ran down and set
        x=r.uniform(x0,x1) if ch=='1' else x0+.012+r.uniform(0,.012)*(1 if i<2 else 0)+(x1-x0-.03)*(i>=2); L=r.uniform(.05,.13) if ch=='1' else r.uniform(.035,.050); z=r.choice([-1,1])*r.uniform(.016,.026)
        for k in range(9): f=k/8; bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.0105*(1-.25*f)+(.006 if k==8 else 0),location=(x+.004*math.sin(k),H*.965-L*f,z)); parts.append(C.object)
    for i in range(5 if ch=='1' else 4): bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=10,radius=r.uniform(.018,.028) if ch=='1' else r.uniform(.015,.021),location=(r.uniform(x0,x1),H*r.uniform(.93,.985),r.uniform(-.008,.008))); C.object.scale=(1.35,.7,1); parts.append(C.object)
    [o.select_set(True) for o in parts]; C.view_layer.objects.active=t; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); bpy.ops.object.join(); t=C.object
    q=t.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=.0042; bpy.ops.object.modifier_apply(modifier='r'); q=t.modifiers.new('s','SMOOTH'); q.iterations=5; bpy.ops.object.modifier_apply(modifier='s')
    for v in t.data.vertices:
        y=v.co.y/H; m=max(0,(y-.62)/.38); n=noise.noise(v.co*28)*.004*(.3+m); lean=.030*m**1.6*(1 if seed%2 else -1); v.co.x+=lean+noise.noise(v.co*12+Vector((3,0,0)))*.014*m; v.co.y-=(.045 if ch=='1' else .022)*H/.22*m**2*(.6+.8*abs(noise.noise(Vector((v.co.x*22,seed,0))))); v.co+=v.normal*n
    d=t.modifiers.new('d','DECIMATE'); d.ratio=min(1,5200/len(t.data.polygons)); bpy.ops.object.modifier_apply(modifier='d'); fin(t,['wax','wax2'])
    # a red edge, as such candles have: the faces that look sideways
    for p in t.data.polygons: p.material_index=1 if abs(p.normal.z)<.55 and p.center.y<H*.80 else 0
    ys=[v.co for v in t.data.vertices if v.co.y>H*.78]; tp=max(ys,key=lambda c:c.y); st=[cyl(.0062,.085,(0,-.040,0),'key',('X',pi/2)),cyl(.0030,.022,(tp.x,tp.y+.004,0),'wick',('X',pi/2),n=8)]
    o=join([t]+st,'Candle'+ch,60); mz=min(v.co.z for v in o.data.vertices); o.data.transform(Matrix.Translation((0,0,-mz))); return o

def img(m,f):
    a=M[m]; nt=a.node_tree; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f); nt.links.new(t.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
def boxuv(o,s):
    me=o.data; l=me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        n=p.normal; k=max(range(3),key=lambda i:abs(n[i])); a,b=[(1,2),(0,2),(0,1)][k]
        for li in p.loop_indices: c=me.vertices[me.loops[li].vertex_index].co; l.data[li].uv=(c[a]*s+.13*k,c[b]*s)
    return o
def tube(pts,r,m,n=8):
    cu=bpy.data.curves.new('w','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=n//4; sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1); [setattr(p,'co',(*c,1)) for p,c in zip(sp.points,pts)]; w_=bpy.data.objects.new('w',cu); C.scene.collection.objects.link(w_); [x.select_set(x==w_) for x in bpy.data.objects]; C.view_layer.objects.active=w_; bpy.ops.object.convert(target='MESH'); return fin(C.object,[m])
def plane(n,w,h,m,at=(0,0,0),up=True):
    v=[(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)] if up else [(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)]; me=bpy.data.meshes.new(n); me.from_pydata([tuple(Vector(q)+Vector(at)) for q in v],[],[(0,1,2,3)]); l=me.uv_layers.new(name='UVMap'); [setattr(l.data[i],'uv',u) for i,u in enumerate(((0,0),(1,0),(1,1),(0,1)))]; o=bpy.data.objects.new(n,me); C.scene.collection.objects.link(o); me.materials.append(M[m]); return o
def done(f,keep=None):
    for ob in bpy.data.objects:
        if ob.type=='MESH': ob.data.calc_loop_triangles(); P=[ob.matrix_world@v.co for v in ob.data.vertices]; print(ob.name,len(ob.data.loop_triangles),[round(min(p[i] for p in P),3) for i in range(3)],[round(max(p[i] for p in P),3) for i in range(3)])
    bpy.ops.export_scene.gltf(filepath=f'/home/claude/w/web/raw/{f}.glb',export_format='GLB',export_apply=True,export_yup=True)
