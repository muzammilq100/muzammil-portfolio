import bpy
bpy.ops.wm.open_mainfile(filepath='clown30.blend'); A=bpy.data.objects['ClownRig']; A.animation_data_create()
for m in bpy.data.materials:
    if m.name in('cloth','cap'): m.use_backface_culling=False
    if m.name in('skin','eyes'): m.use_backface_culling=True
for n in('Standing','Looking','Crouching','Screamer','Crawling'):
    a=bpy.data.actions[n]; t=A.animation_data.nla_tracks.new(); t.name=n; st=t.strips.new(n,1,a); 
    try: st.action_slot=a.slots[0]
    except Exception as e: print('QQ',e)
A.animation_data.action=None; A.data.pose_position='POSE'
bpy.ops.export_scene.gltf(filepath='clown30.glb',export_animation_mode='NLA_TRACKS',export_image_format='WEBP',export_image_quality=90,export_tangents=False,export_optimize_animation_size=True)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='clown30.glb'); print('QQ',[(o.name,len(o.data.polygons),[m.name for m in o.data.materials]) for o in bpy.data.objects if o.type=='MESH'],[(a.name,a.frame_range[:]) for a in bpy.data.actions])
