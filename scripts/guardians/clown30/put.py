import bpy,bmesh,numpy as np; from mats import *; import cap
def make():
    bpy.ops.wm.open_mainfile(filepath='base.blend'); o=bpy.data.objects['ScaryClown']; A=bpy.data.objects['ClownRig']
    bm=bmesh.new(); bm.from_mesh(o.data); l=bm.verts.layers.int['part']; bmesh.ops.delete(bm,geom=[v for v in bm.verts if 1837<=v[l]<=2199],context='VERTS'); bm.to_mesh(o.data); bm.free()
    dress(o,('t_cloth.png','n_cloth.png')); h=cap.add(o,A); D='/home/claude/w/clown30/'; h.data.materials.append(mat('cap',D+'t_cap.png',D+'n_cap.png',.95,True)); return o,A,h
