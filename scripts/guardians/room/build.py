import sys; sys.path.insert(0,'.')
from furn import *; import light
bpy.ops.wm.read_factory_settings(use_empty=True); build(); light.lights(); light.setup(40)
bpy.ops.file.pack_all() if False else None
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/room/room.blend')
print('objects',len(bpy.data.objects),'tris',sum(len(p.vertices)-2 for o in bpy.data.objects if o.type=='MESH' for p in o.data.polygons))
