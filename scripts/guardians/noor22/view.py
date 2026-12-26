import bpy,sys,numpy as np,cv2,math; from mathutils import Vector
S=None
def setup(samples=8,bg=.7,tex=1024):
    global S,c,C; S=bpy.context.scene
    for o in list(bpy.data.objects):
        if o.type in('LIGHT','CAMERA'): bpy.data.objects.remove(o)
    for i in bpy.data.images:
        if i.size[0]>tex: i.scale(tex,tex)
    S.render.engine='CYCLES'; S.cycles.samples=samples; S.cycles.use_denoising=True; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(bg,bg,bg,1); S.view_settings.view_transform='Standard'
    l=bpy.data.lights.new('s','SUN'); l.energy=1.3; L=bpy.data.objects.new('s',l); S.collection.objects.link(L); L.rotation_euler=(.7,.5,0)
    c=bpy.data.cameras.new('c'); C=bpy.data.objects.new('c',c); S.collection.objects.link(C); S.camera=C
def shot(p,a,l=80,w=480,h=480,ortho=0):
    C.location=p; C.rotation_euler=(Vector(a)-Vector(p)).to_track_quat('-Z','Y').to_euler(); c.lens=l; c.type='ORTHO' if ortho else 'PERSP'; c.ortho_scale=ortho or 1; S.render.resolution_x=w; S.render.resolution_y=h; S.render.filepath='/tmp/_a.png'; bpy.ops.render.render(write_still=True); return cv2.imread('/tmp/_a.png')
def grid(im,cx,cz,sc,flip=1,step=.05):
    h,w=im.shape[:2]; k=max(w,h)/sc
    for z in np.arange(0,1.21,step): y=int(h/2-(z-cz)*k); cv2.line(im,(0,y),(w,y),(0,160,0) if round(z*20)%2==0 else (160,200,160),1); cv2.putText(im,f'{z:.2f}',(2,y-1),0,.35,(0,0,200),1)
    for x in np.arange(-.35,.36,step): X=int(w/2+flip*(x-cx)*k); cv2.line(im,(X,0),(X,h),(200,160,160),1); cv2.putText(im,f'{x:.2f}',(X+1,10),0,.3,(200,0,0),1)
    return im
if __name__=='__main__':
    bpy.ops.wm.open_mainfile(filepath=sys.argv[1]); setup()
    a=grid(shot((0,-3,.6),(0,0,.6),w=720,h=1260,ortho=1.26),0,.6,1.26); b=grid(shot((-3,.03,.6),(0,.03,.6),w=560,h=1260,ortho=1.26),.03,.6,1.26,-1) ; d=shot((0,3,.6),(0,0,.6),w=720,h=1260,ortho=1.26)
    cv2.imwrite(sys.argv[2],np.hstack([a,b,d]))
