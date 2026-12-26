import sys; sys.path.insert(0,'/home/claude/w/noor')
import bpy,numpy as np,cv2,view,os
def load(glb='n.glb',tex='t1.png'):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb)
    N=max([o for o in bpy.data.objects if o.type=='MESH'],key=lambda o:len(o.data.vertices)); A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; A.animation_data_clear()
    for o in list(bpy.data.objects):
        if o.type=='MESH' and o!=N: bpy.data.objects.remove(o)
    for b in A.pose.bones: b.rotation_mode='QUATERNION'; b.rotation_quaternion=(1,0,0,0)
    if N.data.shape_keys and N.data.shape_keys.animation_data: N.data.shape_keys.animation_data_clear()
    m=bpy.data.materials.new('g'); m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.abspath(tex)); m.node_tree.links.new(t.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.6; N.data.materials.clear(); N.data.materials.append(m); return A,N
def faces(N,L,out,s=460):
    K=N.data.shape_keys.key_blocks; R=[]
    for w in L:
        for k in K[1:]: k.slider_min=-1.5; k.slider_max=1.5; k.value=0
        for a,b in w.items(): K[a].value=b
        R.append(np.vstack([view.shot((0,-1.2,1.0),(0,0,1.0),160,s,s),view.shot((.62,-1.0,1.0),(0,0,1.0),160,s,s)]))
    cv2.imwrite(out,np.hstack(R))
if __name__=='__main__':
    A,N=load(); K=N.data.shape_keys.key_blocks; print([k.name for k in K]); n=len(N.data.vertices); V=np.empty(n*3,np.float32); K[0].data.foreach_get('co',V); V=V.reshape(-1,3); print(n,V.min(0),V.max(0)); np.save('V.npy',V)
    view.setup(8,.55,3072); faces(N,[{},{'Smile':1.1},{'Smile':-.95,'Fright':.22,'Down':.42}],'/tmp/v/f0.jpg')
    view.c.shift_x=0; cv2.imwrite('/tmp/v/f1.jpg',view.grid(view.shot((0,-3,.99),(0,0,.99),w=1000,h=700,ortho=.10),0,.99,.10,step=.01) if False else view.shot((0,-3,.978),(0,0,.978),w=1000,h=700,ortho=.10))
