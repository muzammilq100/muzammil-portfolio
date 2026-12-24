"""what shiny things reflect: the room around its middle, as one picture"""
import bpy,sys,math,numpy as np,cv2; sys.path.insert(0,'/home/claude/w/room'); bpy.ops.wm.open_mainfile(filepath='/home/claude/w/room/room_noor.blend'); S=bpy.context.scene
for o in bpy.data.objects:
    if o.name.startswith(('Noor','Shaft','Dust')): o.hide_render=True
for o in bpy.data.objects:
    if o.type=='LIGHT' and o.data.type=='AREA': o.visible_camera=True
import light; light.setup(48); cd=bpy.data.cameras.new('p'); cd.type='PANO'; cd.panorama_type='EQUIRECTANGULAR'; c=bpy.data.objects.new('p',cd); S.collection.objects.link(c); S.camera=c; c.location=(0,1.6,1.15); c.rotation_euler=(math.pi/2,0,0)
S.render.resolution_x=512; S.render.resolution_y=256; S.render.image_settings.file_format='OPEN_EXR'; S.render.filepath='/home/claude/w/web/raw/env.exr'; bpy.ops.render.render(write_still=True)
i=bpy.data.images.load('/home/claude/w/web/raw/env.exr'); a=np.array(i.pixels[:],np.float32).reshape(256,512,4)[::-1,:,:3]; print('env',a.mean(),np.percentile(a,99)); cv2.imwrite('/home/claude/w/web/raw/env.png',(np.sqrt(np.clip(a/8,0,1))[...,::-1]*255+.5).astype(np.uint8))
