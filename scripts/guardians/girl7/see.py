import sys; sys.path.insert(0,'/home/claude/w/noor')
import bpy,numpy as np,cv2,view as v
bpy.ops.wm.open_mainfile(filepath='g0.blend'); 
for n in bpy.data.materials['g'].node_tree.nodes:
    if n.type=='TEX_IMAGE': n.image=bpy.data.images.load('/home/claude/w/girl/girl7.png')
v.setup(8,.55,4096); r=[v.shot((0,-3,.6),(0,0,.6),w=760,h=1260,ortho=1.22),v.shot((-2.4,-1.9,.6),(0,0,.6),w=660,h=1260,ortho=1.22),v.shot((2.4,-1.9,.6),(0,0,.6),w=660,h=1260,ortho=1.22)]; cv2.imwrite('/tmp/v/g1.jpg',np.hstack(r))
