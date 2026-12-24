import bpy,math
from mathutils import Vector,Matrix
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='monkey15.glb'); S=bpy.context.scene
A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; o=[o for o in bpy.data.objects if o.type=='MESH' and o.find_armature()][0]
[bpy.data.objects.remove(x) for x in list(bpy.data.objects) if x.type=='MESH' and x!=o]
def turn(n,ax,d):
    p=A.pose.bones[n]; h=p.head.copy(); p.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(d),4,Vector(ax))@Matrix.Translation(-h)@p.matrix; bpy.context.view_layer.update()
S.render.engine='CYCLES'; S.cycles.samples=16; S.cycles.use_denoising=True; S.render.resolution_x=S.render.resolution_y=500; S.view_settings.view_transform='Standard'; S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; S.world.node_tree.nodes['Background'].inputs[0].default_value=(.8,.8,.8,1); S.world.node_tree.nodes['Background'].inputs[1].default_value=.7
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera=cam; cam.data.lens=70; cam.data.clip_start=.01
L=bpy.data.lights.new('l','AREA'); L.size=.4; L.energy=5; lo=bpy.data.objects.new('l',L); S.collection.objects.link(lo); lo.location=(-.4,-.6,.8); lo.rotation_euler=(Vector((0,0,.13))-lo.location).to_track_quat('-Z','Y').to_euler()
def shot(n,d,c=(0,-.01,.205),r=.33): d=Vector(d).normalized(); cam.location=Vector(c)+d*r; cam.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); S.render.filepath=f'/tmp/mk/{n}.png'; bpy.ops.render.render(write_still=True)
k=o.data.shape_keys.key_blocks['Grin']; k.value=0; shot('g0',(0,-1,.05)); k.value=1
for s in 'LR': turn('EyelidUpper_'+s,(1,0,0),20); turn('EyelidLower_'+s,(1,0,0),-14)
shot('g1',(0,-1,.05)); shot('g2',(-.7,-1,.1)); turn('Jaw',(1,0,0),8); shot('g3',(0,-1,.05)); shot('g4',(0,-1,.05),(0,-.01,.175),.2)
