import bpy,cv2,numpy as np,sys; sys.path.insert(0,'.'); import view
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='cl.glb')
A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; view.setup(6,.5,1024); S=bpy.context.scene
for o in bpy.data.objects:
    if o.name.startswith('Icos'): o.hide_render=True
rows=[]
for n,fr in (('Standing',(.02,)),('Looking',(.1,.3,.5,.7,.9)),('Crouching',(0,.2,.4,.6,.8,1)),('Screamer',(0,.5,1)),('Crawling',(0,.25,.5,.75))):
    a=[x for x in bpy.data.actions if x.name.startswith(n)][0]; A.animation_data.action=a
    try: A.animation_data.action_slot=a.slots[0]
    except Exception as e: print(e)
    for t in A.animation_data.nla_tracks: t.mute=True
    for f in fr:
        F=a.frame_range[0]+(a.frame_range[1]-a.frame_range[0])*f; S.frame_set(int(F),subframe=F%1)
        r=np.hstack([view.shot((0,-3.6,.9),(0,-.1,.5),70,300,300),view.shot((-3.2,-1.2,.8),(0,-.1,.5),70,300,300)]); cv2.putText(r,f'{n} {f}',(6,20),0,.6,(0,0,200),2); rows.append(r)
rows+=[np.zeros_like(rows[0])]*(-len(rows)%4); cv2.imwrite('/tmp/v/cl.jpg',np.vstack([np.hstack(rows[i:i+4]) for i in range(0,len(rows),4)]))
