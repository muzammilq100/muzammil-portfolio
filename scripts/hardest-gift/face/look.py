import bpy,sys,mathutils,math,json
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='./her.glb')
for o in bpy.data.objects: print(o.name,o.type,o.dimensions[:] , len(o.data.vertices) if o.type=='MESH' else '')
for im in bpy.data.images: print(im.name,im.size[:]); im.filepath_raw='./'+im.name.split('.')[0]+'.png'; im.file_format='PNG'; im.save()
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
arm.data.pose_position='REST'
bpy.context.view_layer.update()
h=arm.matrix_world@arm.pose.bones['mixamorig:Head'].head; t=arm.matrix_world@arm.pose.bones['mixamorig:HeadTop_End'].head
print('head',h,t)
bpy.ops.wm.save_as_mainfile(filepath='./her.blend')
