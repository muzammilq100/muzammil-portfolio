"""Step 1: the room made ready for baking. room_noor.blend -> stage/prep.blend"""
import bpy,bmesh,math,random,numpy as np,time
from mathutils import Vector,Matrix; from mathutils.bvhtree import BVHTree
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/room/room_noor.blend'); D=bpy.data; sc=bpy.context.scene
for o in list(D.objects):
    if o.name.startswith(('Shaft','Dust','Backdrop','Noor','Flame','mx.','WindingKeyX')): D.objects.remove(o)
def apply(o,dec=None,drop=()):
    for m in list(o.modifiers):
        if m.type in drop: o.modifiers.remove(m)
    if dec: m=o.modifiers.new('d','DECIMATE'); m.ratio=dec
    if o.modifiers:
        dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg); o.modifiers.clear(); o.data=me
for o in list(D.objects):
    if o.type!='MESH': continue
    n=o.name
    if n.startswith('ChinaDog'): apply(o,.22)
    elif n.startswith('Drape'): apply(o,.45,('SOLIDIFY',))
    elif n.startswith('Lace'): apply(o,.4)
    elif n=='Quilt': apply(o,.75,('SOLIDIFY','SUBSURF'))
    elif n=='Rug': apply(o,.35)
    elif n.startswith('Facade'): apply(o,.6)
    elif n=='WindingKey': apply(o,.7)
    else: apply(o)
    if o.data.users>1: o.data=o.data.copy()
# the table: a fine square of it (light map) in a wide plain one (light per corner)
t=D.objects['TableTop']; z=t.data.vertices[0].co.z+t.location.z; mt=t.data.materials[0]
c=[v.co+t.location for v in t.data.vertices]; uv=t.data.uv_layers[0].data; import itertools
P=np.array([[*(t.data.vertices[t.data.loops[i].vertex_index].co)[:2],1] for i in range(len(t.data.loops))]); U=np.array([uv[i].uv[:] for i in range(len(t.data.loops))]); K=np.linalg.lstsq(P,U,rcond=None)[0]; D.objects.remove(t)
def grid(name,cells):
    vs=[];fs=[];
    for x0,x1,y0,y1 in cells: i=len(vs); vs+=[(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)]; fs.append((i,i+1,i+2,i+3))
    me=D.meshes.new(name); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices: v=me.vertices[me.loops[li].vertex_index].co; l.data[li].uv=np.array([v.x,v.y,1])@K
    me.materials.append(mt); o=D.objects.new(name,me); sc.collection.objects.link(o); return o
R=(-6,6,-7,6); grid('TableTop',[R]); st=1.0
grid('TableFar',[(x,x+st,y,y+st) for x in np.arange(-13,13,st) for y in np.arange(-13,14,st) if not(R[0]<=x<R[1] and R[2]<=y<R[3])])
# --- what may move keeps its own node
MOVE={'Door':['DoorKnob'],'ToyBoxLid':['ToyBoxLatch'],'Ball':['BallBand','BallBand.001'],'ColouringBook':['BookCover'],'Chair':[],'CrayonTin':[],'FloorDrawing':[],'FloorDrawing2':[],'WindingKey':[],'Drape.A':[],'Drape.B':[],'Lace.A':[],'Lace.B':[],'LampShade':['LampTrim'],'Facade.L':[],'Facade.R':[],'Slipper':[],'Slipper.001':[]}
for o in D.objects:
    if o.name.startswith('Crayon.'): MOVE[o.name]=[]
own={}
for k,v in MOVE.items():
    own[k]=k
    for a in v: own[a]=k
EXT=('Facade','Clad','Core','Plinth','Gable','RoofDeck','Fascia','Soffit','Barge','Corner','FrontTrim','Dormer','ChimneyC','Pot','Ridge','TableTop','Subfloor')
VTX=('Shingles','Leaf','Stem','Rose','Crayon.','RugFringe','Scallops','ChinaDog','Candel','Candles','Hinge','PencilJar','Finial','Tie','Bracket','GableFinial','DormerWin','mx','mz','HeightMarks','CeilingRose','PendantShade','GlobeStand','LampTrim','LampBase','LampShade','DoorKnob','BallBand','HatBoxBand','Keyhole','CurtainRod','Lace','Drape','Bulb','Glass','Fire','WindingKey','ToyBoxLatch','Teacup','Cake','Bottle','Bowl','Vase','Drawing','Chimney','Quilt','Pillow','Mattress','TableFar','Slipper','ClockFace','GingerJar','Ball','Globe')
INA=('Floor','Wall.','Ceiling','Rug','Skirting','Cornice','PictureRail','Door','DoorFrame','Window','Hearth')
def cls(n):
    if n in('Evening',): return 'E'
    if n in('Firebox','Fireplace','FloorDrawing','FloorDrawing2'): return 'B'
    if n in('ChimneyCap','ChimneyCore','DormerDark'): return 'C'
    if n in('CeilingRose',): return 'V'
    if n.startswith(VTX): return 'V'
    if n.startswith(EXT): return 'C'
    if n.startswith(INA): return 'A'
    return 'B'
for o in D.objects:
    if o.type=='MESH': o['at']=cls(o.name); o['own']=own.get(o.name,'')
# --- faces nobody can see go (measured without the things that move)
t0=time.time(); V=[];F=[]
for n in ('Wall.Left','Wall.Back','Wall.Right','Ceiling'):
    o=D.objects[n]; bm=bmesh.new(); bm.from_mesh(o.data)
    for f in bm.faces:
        if (Vector((0,1.9,1.3))-o.matrix_world@f.calc_center_median()).dot(f.normal)<0: f.normal_flip()
    bm.to_mesh(o.data); bm.free()
dgv=0
for o in D.objects:
    if o.type!='MESH' or o['own'] or o['at']=='E': continue
    me=o.data; a=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',a); a=a.reshape(-1,3)@np.array(o.matrix_world)[:3,:3].T+np.array(o.matrix_world.translation); V+=a.tolist(); F+=[tuple(dgv+i for i in p.vertices) for p in me.polygons]; dgv+=len(a)
bvh=BVHTree.FromPolygons(V,F); rnd=random.Random(3); dirs=[]
while len(dirs)<14:
    d=Vector((rnd.gauss(0,1),rnd.gauss(0,1),rnd.gauss(0,1))).normalized(); dirs.append(d)
tot=cut=0
for o in D.objects:
    if o.type!='MESH' or o['own'] or o['at']=='E' or o.name in('ToyBox','Passage') or len(o.data.polygons)<3: continue
    bm=bmesh.new(); bm.from_mesh(o.data); M=o.matrix_world; N=M.to_3x3(); dead=[]
    for f in bm.faces:
        n=(N@f.normal).normalized(); vs=[M@v.co for v in f.verts]; A=f.calc_area(); k=1 if A<.002 else 4 if A<.05 else 24; ok=False; c0=sum(vs,Vector())/len(vs)
        for s in range(k):
            if s==0: p=c0
            else: w=[rnd.random()**2 for _ in vs]; q=sum(w); p=sum((v*x for v,x in zip(vs,w)),Vector())/q
            p=p+n*.0015
            for d in dirs:
                e=(d+n*1.02).normalized(); h=bvh.ray_cast(p,e,.07)
                if h[0] is None: ok=True; break
            if ok: break
        if not ok: dead.append(f)
    # an open sheet that only shows its back was made inside out: turn it
    ds=set(dead); seen=set(); 
    for f0 in dead:
        if f0 in seen: continue
        st=[f0]; isl={f0}
        while st:
            f=st.pop()
            for e in f.edges:
                for g in e.link_faces:
                    if g not in isl: isl.add(g); st.append(g)
        seen|=isl
        if len(isl&ds)==len(isl) and any(len(e.link_faces)==1 for f in isl for e in f.edges):
            vis=False
            for f in isl:
                n=-(N@f.normal).normalized(); p=M@f.calc_center_median()+n*.0015
                if any(bvh.ray_cast(p,(d+n*1.02).normalized(),.07)[0] is None for d in dirs): vis=True; break
            if vis: print('turned',o.name,len(isl)); [f.normal_flip() for f in isl]; ds-=isl; T_=1
    if len(ds)!=len(dead): dead=list(ds); bm.to_mesh(o.data)
    tot+=len(bm.faces); cut+=len(dead)
    if dead: bmesh.ops.delete(bm,geom=dead,context='FACES'); bm.to_mesh(o.data)
    bm.free()
print('faces',tot,'hidden',cut,round(time.time()-t0),'s')
for o in list(D.objects):
    if o.type=='MESH' and not len(o.data.polygons): print('all hidden',o.name); D.objects.remove(o)
# --- a second set of coordinates for the light
W={'Floor':1.5,'Rug':2.0,'Ceiling':.55,'Cornice':.7,'PictureRail':.8,'TableTop':.55,'Clad.L':.6,'Clad.R':.8,'Core.Back':.4,'RoofDeck':.4,'RoofDeck.001':.4,'Plinth1':.7,'Plinth2':.7,'Plinth3':.7,'PlinthTop':.7,'Wardrobe':.8,'ColouringBook':1.8,'BookCover':1.5,'FloorDrawing':1.6,'FloorDrawing2':1.6,'ToyBox':1.4,'Desk':1.2,'Chair':1.2,'Subfloor':.2}
for o in D.objects:
    if o.type!='MESH' or o['at'] not in 'ABC': continue
    o.data.uv_layers['UVMap'].active_render=True; l=o.data.uv_layers.new(name='Light',do_init=False); o.data.uv_layers.active=l
def sel(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
for at in 'ABC':
    obs=[o for o in D.objects if o.type=='MESH' and o['at']==at]; t0=time.time(); sel(obs); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0,scale_to_bounds=False,correct_aspect=False); bpy.ops.object.mode_set(mode='OBJECT')
    # one scale for all, then a little more where the eye goes
    for o in obs:
        me=o.data; nl=len(me.loops); uvs=np.empty(nl*2,np.float32); me.uv_layers['Light'].data.foreach_get('uv',uvs); uvs=uvs.reshape(-1,2); ua=0; wa=0
        for p in me.polygons:
            q=uvs[p.loop_start:p.loop_start+p.loop_total]; x,y=q[:,0],q[:,1]; ua+=abs(np.dot(x,np.roll(y,1))-np.dot(y,np.roll(x,1)))/2; wa+=p.area
        uvs*=math.sqrt(wa/max(ua,1e-12))*W.get(o.name,1)*.05; me.uv_layers['Light'].data.foreach_set('uv',uvs.ravel())
    sel(obs); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(shape_method='AABB',scale=True,rotate=True,rotate_method='CARDINAL',margin_method='FRACTION',margin=.0011); bpy.ops.object.mode_set(mode='OBJECT')
    u=0
    for o in obs:
        me=o.data; uvs=np.empty(len(me.loops)*2,np.float32); me.uv_layers['Light'].data.foreach_get('uv',uvs); uvs=uvs.reshape(-1,2)
        for p in me.polygons: q=uvs[p.loop_start:p.loop_start+p.loop_total]; u+=abs(np.dot(q[:,0],np.roll(q[:,1],1))-np.dot(q[:,1],np.roll(q[:,0],1)))/2
    A=sum(p.area for o in obs for p in o.data.polygons); print(at,len(obs),'things',round(A),'m2, used',round(u,2),'px/m',round(2048*math.sqrt(u/A)),round(time.time()-t0),'s',flush=True)
T=0
for o in D.objects:
    if o.type=='MESH': o.data.calc_loop_triangles(); T+=len(o.data.loop_triangles)
print('triangles',T); bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/web/stage/prep.blend')
