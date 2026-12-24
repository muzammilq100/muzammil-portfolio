import bpy,json,math,numpy as np
from mathutils import Matrix,Vector
def sel(obs): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active=obs[0]
# ---- the train
bpy.ops.wm.open_mainfile(filepath='train_parts.blend'); D=bpy.data
AX={'Engine':[(.039,.015,.0162),(.007,.015,.0162),(-.034,.018,.0185)],'Carriage':[(.026,.015,.0162),(-.022,.015,.0162)]}
top=[]
for k,ax in AX.items():
    ps=[o for o in D.objects if o.type=='MESH' and o.name.startswith(k)]; G={i:[] for i in range(len(ax))}; body=[]
    for o in ps:
        a=np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); a=a.reshape(-1,3); mn={o.data.materials[f.material_index].name for f in o.data.polygons}; done=False; ay=abs(a[:,1]-(.0 if k=='Engine' else .0035))
        if not (mn&{'plastic_black','plastic_blue'}) and ay.min()>.022:
            for i,(x,z,r) in enumerate(ax):
                if np.hypot(a[:,0]-x,a[:,2]-z).max()<r: G[i].append(o); done=True; break
        if not done: body.append(o)
    root=D.objects.new(k,None); bpy.context.scene.collection.objects.link(root); top.append(root)
    for nm,obs,tg,org in [(k+'Body',body,16000 if k=='Engine' else 9000,(0,0,0))]+[(f'{k}Wheel{i}',G[i],2600,(ax[i][0],0,ax[i][1])) for i in G]:
        sel(obs); bpy.ops.object.join(); o=bpy.context.object; o.name=nm
        if nm=='CarriageBody':   # a black sheet lies exactly in the red side: it goes
            pass
        n=len(o.data.polygons); m=o.modifiers.new('d','DECIMATE'); m.ratio=min(1,tg/n); bpy.ops.object.modifier_apply(modifier='d')
        if nm=='CarriageBody':   # the sides were two broken sheets in one place: a clean panel goes over them
            import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); ri=[i for i,m_ in enumerate(o.data.materials) if 'red' in m_.name][0]
            for sg in(1,-1):
                k=bmesh.ops.create_cube(bm,size=1); bmesh.ops.transform(bm,matrix=Matrix.Translation((.0026,sg*.0348,.0606))@Matrix.Diagonal((.1010,.0022,.0376,1)),verts=k['verts'])
                for f in {f for v in k['verts'] for f in v.link_faces}: f.material_index=ri
            bm.to_mesh(o.data); bm.free()
        o.data.transform(Matrix.Translation(-Vector(org))); o.location=org; o.parent=root; print(nm,n,'->',len(o.data.polygons)); [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.data.set_sharp_from_angle(angle=.7)
sel(top+[c for t in top for c in t.children]); bpy.ops.export_scene.gltf(filepath='web/train.glb',use_selection=True,export_animations=False)
