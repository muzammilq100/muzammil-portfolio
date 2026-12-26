import bpy,sys
f,o=sys.argv[1:3]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f)
for x in bpy.data.objects: print(x.name,x.type,x.location[:],x.rotation_euler[:],x.scale[:])
m=[x for x in bpy.data.objects if x.type=='MESH'][0]
print(len(m.data.vertices))
bpy.ops.wm.save_as_mainfile(filepath=o)
