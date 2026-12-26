import bpy,sys,numpy as np
sys.path.insert(0,'/home/claude/w/toys')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath='pack/Pack_Clown_Animation.fbx')
for o in bpy.data.objects:
    print('OB',o.name,o.type,o.parent and o.parent.name,[round(x,3) for x in o.dimensions],[round(x,3) for x in o.scale], len(o.data.polygons) if o.type=='MESH' else '', [m.name for m in o.data.materials] if o.type=='MESH' else '', list(o.data.shape_keys.key_blocks.keys()) if o.type=='MESH' and o.data.shape_keys else '')
for a in bpy.data.actions: print('AC',a.name,tuple(a.frame_range))
for o in bpy.data.objects:
    if o.type=='ARMATURE': print('BONES',len(o.data.bones),[b.name for b in o.data.bones])
bpy.ops.wm.save_as_mainfile(filepath='in.blend')
