"""step 1: the scary clown on his own: no top hat, one unit tall (to the crown), feet on 0, smooth, five useful movements"""
import bpy,bmesh,numpy as np
from mathutils import Matrix,Vector
bpy.ops.wm.open_mainfile(filepath='in.blend')
A=bpy.data.objects['Joint_GRP']; o=bpy.data.objects['Mesh_Mesh_Clown']
def fcs(a):
    try: return a.fcurves,list(a.fcurves)
    except Exception:
        b=[b for l in a.layers for s in l.strips for b in s.channelbags][0]; return b.fcurves,list(b.fcurves)
keep={'Standing','Looking','Crouching','Screamer','Crawling'}
for a in list(bpy.data.actions):
    p=a.name.split('|')
    if p[0]=='Joint_GRP' and p[1] in keep:
        a.name=p[1]; a.use_fake_user=True; C,L=fcs(a)
        for f in L:
            if not f.data_path.startswith('pose') or f.data_path.endswith('scale'): C.remove(f)
            else: f.data_path=f.data_path.replace('Bind_','').replace('Joint_GRP','Root')
    else: bpy.data.actions.remove(a)
A.animation_data_clear(); A.data.pose_position='REST'; bpy.context.view_layer.update()
W=A.matrix_world.copy(); 
for q in(A,o): 
    m=q.matrix_world.copy(); q.parent=None if q is A else A
    if q is A: q.matrix_world=m
Mo=W.inverted()@o.matrix_world
for q in list(bpy.data.objects):
    if q not in(A,o): bpy.data.objects.remove(q)
bpy.context.view_layer.update()
bm=bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
lay=bm.verts.layers.int.new('part'); seen=set()
for v in bm.verts:
    if v.index in seen: continue
    st=[v]; seen.add(v.index)
    while st:
        x=st.pop(); x[lay]=v.index
        for e in x.link_edges:
            y=e.other_vert(x)
            if y.index not in seen: seen.add(y.index); st.append(y)
bmesh.ops.delete(bm,geom=[v for v in bm.verts if v[lay] in(0,40,60,81,2211)],context='VERTS')
bm.to_mesh(o.data); bm.free()
Z=np.array([(o.matrix_world@v.co)[:] for v in o.data.vertices]); s=1/(Z[:,2].max()-Z[:,2].min()); z0=Z[:,2].min()
T=Matrix.Scale(s,4)@Matrix.Translation((0,0,-z0)); A.matrix_world=T@A.matrix_world; bpy.context.view_layer.update()
print('QQ scale',[round(x,5) for x in A.matrix_world.to_scale()],[round(x,4) for x in A.matrix_world.to_euler()], 'mesh local',[round(x,4) for x in o.matrix_world.to_scale()])
for b in A.data.bones: b.name=b.name.replace('Bind_','').replace('Joint_GRP','Root')
o.name='ScaryClown'; A.name='ClownRig'
bpy.context.view_layer.objects.active=o; o.select_set(True)
m=o.modifiers.new('sub','SUBSURF'); m.levels=1; m.boundary_smooth='PRESERVE_CORNERS'; bpy.ops.object.modifier_move_to_index(modifier='sub',index=0); bpy.ops.object.modifier_apply(modifier='sub')
print('QQ',len(o.data.vertices),sum(len(p.vertices)-2 for p in o.data.polygons),[b.name for b in A.data.bones][:12])
P=np.array([(o.matrix_world@v.co)[:] for v in o.data.vertices]); pt=np.array([a.value for a in o.data.attributes['part'].data])
for k in(4264,1453,1573,1647,1717,351,4480,5111,5152,4811,2334,487): q=P[pt==k]; print('QQ',k,q.min(0).round(3),q.max(0).round(3))
bpy.ops.wm.save_as_mainfile(filepath='base.blend')
