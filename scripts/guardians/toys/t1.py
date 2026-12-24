import bpy,sys,glob,numpy as np,math
from mathutils import Vector,Matrix
def imp(f): bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f)
def sel(obs): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active=obs[0]
def bb(obs):
    a=np.vstack([np.array([(o.matrix_world@v.co)[:] for v in o.data.vertices]) for o in obs]); return a.min(0),a.max(0)
def flat(o):
    M=o.matrix_world.copy(); o.parent=None; o.data=o.data.copy() if o.data.users>1 else o.data; o.data.transform(M); o.matrix_world=Matrix()
def out(f,obs): sel(obs); bpy.ops.export_scene.gltf(filepath=f,use_selection=True,export_yup=True,export_animations=False,export_image_format='AUTO')
# clown
imp('in/clown_puppet_-_rawscan.glb'); obs=[o for o in bpy.data.objects if o.type=='MESH']; bpy.context.view_layer.update(); [flat(o) for o in obs]; sel(obs); bpy.ops.object.join(); o=bpy.context.object; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0004); bpy.ops.object.mode_set(mode='OBJECT')
m=o.modifiers.new('d','DECIMATE'); m.ratio=44000/len(o.data.polygons); bpy.ops.object.modifier_apply(modifier='d')
lo,hi=bb([o]); print('CLOWN',len(o.data.polygons),lo,hi); s=.36/(hi-lo)[2]; o.data.transform(Matrix.Scale(s,4)@Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2]))); o.name='Clown'
[setattr(p,'use_smooth',True) for p in o.data.polygons]; out('web/clown.glb',[o])
# plush
imp(glob.glob('in/*monkey_plush*')[0]); o=[o for o in bpy.data.objects if o.type=='MESH'][0]; bpy.context.view_layer.update(); flat(o); lo,hi=bb([o]); s=.27/(hi-lo)[2]; o.data.transform(Matrix.Scale(s,4)@Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2]))); o.name='Monkey'; print('MONKEY',(hi-lo)*s,[ (l.from_node.name if l.from_node.type!='TEX_IMAGE' else l.from_node.image.name,l.to_socket.name) for l in o.data.materials[0].node_tree.links]); out('web/monkey.glb',[o])
# train
imp('in/playmobil_train_set.glb'); bpy.context.view_layer.update(); keep={}
for o in list(bpy.data.objects):
    if o.type!='MESH': continue
    r=o
    while r.parent and r.parent.name!='GLTF_SceneRootNode': r=r.parent
    if r.name in('train engine_2','train car_3'): keep.setdefault('Engine' if 'engine' in r.name else 'Carriage',[]).append(o)
res=[]
for k,obs in keep.items():
    [flat(o) for o in obs]; lo,hi=bb(obs); sc=.062
    for i,o in enumerate(obs):
        o.data.transform(Matrix.Scale(sc,4)@Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-lo[2])))
    sel(obs); 
    if len(obs)>1: bpy.ops.object.join()
    o=bpy.context.object; o.name=k; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
    for p in sorted([q for q in bpy.context.selected_objects],key=lambda q:-len(q.data.polygons)):
        a,b=bb([p]); mats={p.data.materials[f.material_index].name for f in p.data.polygons} if len(p.data.materials) else set(); print(k,p.name,len(p.data.polygons),((a+b)/2).round(3),(b-a).round(3),mats)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/toys/train_parts.blend')
