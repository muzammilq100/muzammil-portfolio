import sys; sys.path.insert(0,'/home/claude/w/noor')
import bpy,numpy as np,cv2; from mathutils import Quaternion
import view as v
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='n.glb')
N=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.vertices)>5000][0]; A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
for o in list(bpy.data.objects):
    if o not in (N,A): bpy.data.objects.remove(o)
print([(b.name,[round(x,3) for x in b.head_local]) for b in A.data.bones]); print(N.data.shape_keys and [k.name for k in N.data.shape_keys.key_blocks]); print([a.name for a in bpy.data.actions])
m=bpy.data.materials.new('g'); m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load('/home/claude/w/girl/t1.png'); m.node_tree.links.new(t.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']); N.data.materials.clear(); N.data.materials.append(m)
A.animation_data_clear()
for b in A.pose.bones: b.rotation_mode='QUATERNION'; b.rotation_quaternion=(1,0,0,0)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/girl/g0.blend')
v.setup(8,.7,2048); r=[v.grid(v.shot((0,-3,.6),(0,0,.6),w=720,h=1260,ortho=1.26),0,.6,1.26),v.shot((-3,.03,.6),(0,.03,.6),w=600,h=1260,ortho=1.26),v.shot((0,3,.6),(0,0,.6),w=720,h=1260,ortho=1.26)]
cv2.imwrite('/tmp/v/g0.jpg',np.hstack(r))
