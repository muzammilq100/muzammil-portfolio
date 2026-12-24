import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/room/room_noor.blend'); D=bpy.data
N=D.objects['Noor07']; A=D.objects['NoorRig']
for o in list(D.objects):
    if o not in(N,A): D.objects.remove(o)
print([ (k.name,k.value) for k in N.data.shape_keys.key_blocks] if N.data.shape_keys else None,[m.type for m in N.modifiers],len(N.data.polygons),[(m.name,[(n.image.name,n.image.size[:],n.image.colorspace_settings.name) for n in m.node_tree.nodes if n.type=='TEX_IMAGE']) for m in N.data.materials])
bpy.context.view_layer.objects.active=N; N.select_set(True)
if N.data.shape_keys: N.shape_key_add(name='mix',from_mix=True); [N.shape_key_remove(k) for k in list(N.data.shape_keys.key_blocks)[:-1]]; N.shape_key_remove(N.data.shape_keys.key_blocks[0])
m=N.modifiers.new('d','DECIMATE'); m.ratio=70000/len(N.data.polygons); bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d'); print('tris',len(N.data.polygons),'bones',[b.name for b in A.data.bones])
A.select_set(True); N.select_set(True); bpy.ops.export_scene.gltf(filepath='raw/noor.glb',use_selection=True,export_animations=False,export_rest_position_armature=False,export_skins=True,export_image_format='AUTO',export_yup=True)
