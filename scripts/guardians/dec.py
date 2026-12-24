import bpy,sys,numpy as np,os
AG={'07':'b1e1','15':'cab3','22':'0a98','30':'ea97'}
import glob
for a,k in AG.items():
    if len(sys.argv)>1 and a not in sys.argv[1:]: continue
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glob.glob(f'in/{k}*.glb')[0]); o=[x for x in bpy.data.objects if x.type=='MESH'][0]
    o.data.transform(o.matrix_world); o.matrix_world.identity(); bpy.context.view_layer.objects.active=o; o.select_set(True)
    n0=len(o.data.polygons)
    m=o.modifiers.new('d','DECIMATE'); m.ratio=140000/n0; bpy.ops.object.modifier_apply(modifier='d')
    o.name=f'Noor{a}'; bpy.ops.wm.save_as_mainfile(filepath=f'/home/claude/w/noor/noor{a}.blend')
    import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); b2=bm.copy(); bmesh.ops.remove_doubles(b2,verts=b2.verts,dist=1e-6)
    seen=set(); C=[]
    for v in b2.verts:
        if v in seen: continue
        st=[v]; seen.add(v); c=[]
        while st:
            x=st.pop(); c.append(x)
            for e in x.link_edges:
                y=e.other_vert(x)
                if y not in seen: seen.add(y); st.append(y)
        P=np.array([q.co[:] for q in c]); C.append((len(c),P.min(0).round(3).tolist(),P.max(0).round(3).tolist()))
    C.sort(reverse=True); print(a,n0,'->',len(o.data.polygons),'components',len(C)); [print('  ',c) for c in C[:22]]
