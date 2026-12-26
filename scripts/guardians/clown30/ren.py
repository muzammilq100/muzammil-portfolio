import bpy,sys,numpy as np,cv2
from mathutils import Vector
def setup(res=(700,700),bg=.25,sun=2.2,samples=16):
    S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=samples; S.cycles.use_denoising=True; S.view_settings.view_transform='AgX' if 0 else 'Standard'
    w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(bg,bg,bg,1)
    for n,e,r in(('k',sun,(.9,.3,.5)),('f',sun*.25,(1.1,-.5,-.6))):
        l=bpy.data.lights.new(n,'SUN'); l.energy=e; L=bpy.data.objects.new(n,l); S.collection.objects.link(L); L.rotation_euler=r
    c=bpy.data.cameras.new('c'); C=bpy.data.objects.new('c',c); S.collection.objects.link(C); S.camera=C; c.type='ORTHO'; S.render.resolution_x,S.render.resolution_y=res; c.clip_start=.001
    return S,C
def shot(C,d,at,sc,persp=0):
    d=Vector(d).normalized(); C.data.type='PERSP' if persp else 'ORTHO'
    if persp: C.data.lens=persp; dist=sc*persp/36
    else: C.data.ortho_scale=sc; dist=5
    C.location=Vector(at)+d*dist; C.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.render.filepath='/tmp/a.png'; bpy.ops.render.render(write_still=True); return cv2.imread('/tmp/a.png')
