import sys,json,bpy,cv2; sys.path.insert(0,'/home/claude/w/hand'); from rigio import *; from mathutils import Vector
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=10; S.cycles.use_denoising=True; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.5,.55,1); S.view_settings.view_transform='Standard'; l=bpy.data.lights.new('s','SUN'); l.energy=2.4; L=bpy.data.objects.new('s',l); S.collection.objects.link(L); L.rotation_euler=(.6,.6,0); c=bpy.data.cameras.new('c'); C=bpy.data.objects.new('c',c); S.collection.objects.link(C); S.camera=C; S.render.resolution_x=S.render.resolution_y=420; c.type='ORTHO'; c.ortho_scale=22; return S,C
B3=lambda v:np.stack([v[:,0],-v[:,2],v[:,1]],1)
def mesh(name,v,f,col):
    me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],f.tolist()); [setattr(p,'use_smooth',True) for p in me.polygons]; m=bpy.data.materials.new(name); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*col,1); me.materials.append(m); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def shot(S,C,f,d,at): d=Vector(d).normalized(); C.location=Vector(at)+d*60; C.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); S.render.filepath=f; bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    GG={'p':json.load(open('grips_1.5.json')),'s':json.load(open('grips_0.15.json'))}; h=Hand(); S,C=scene(); rows=[]
    REST=dict(tuck={'f_ring.01':(52,0,2),'f_ring.02':(62,0,0),'f_ring.03':(30,0,0),'f_pinky.01':(56,0,2),'f_pinky.02':(64,0,0),'f_pinky.03':(30,0,0)},fan={'f_ring.01':(26,0,0),'f_ring.02':(34,0,0),'f_ring.03':(16,0,0),'f_pinky.01':(22,0,0),'f_pinky.02':(28,0,0),'f_pinky.03':(14,0,0)})
    for fam,kind,i,r in(('p','two',1,'tuck'),('p','two',3,'fan'),('p','tri',4,'fan'),('s','two',1,'tuck'),('s','two',4,'fan'),('s','tri',5,'fan'),('s','two',7,'fan')):
        G=GG[fam]
        w,p=G[kind][i]; p={**p,**REST[r]}
        if kind=='two': p.setdefault('f_middle.01',(38 if r=='tuck' else 20,0,0)); p.setdefault('f_middle.02',(52 if r=='tuck' else 34,0,0)); p.setdefault('f_middle.03',(26 if r=='tuck' else 16,0,0))
        M=h.fk(p); v,_=h.skin(p); o=mesh('H',B3(v),h.F,(.8,.55,.42)); P=G['pads']; q=lambda f:M[h.ix[P[f]['b']]][:3,:3]@np.array(P[f]['p'])+M[h.ix[P[f]['b']]][:3,3]; e=q('index') if kind=='two' else (q('index')+q('middle'))/2; t=q('thumb'); a=(e-t)/np.linalg.norm(e-t); ce=(e+t)/2
        u=np.cross(a,[0,0,1.]); u/=np.linalg.norm(u); w2=np.cross(a,u); s_=.9; bx=np.array([ce+a*w/2*x+u*s_*y+w2*s_*z for x in(-1,1) for y in(-1,1) for z in(-1,1)]); b=mesh('B',B3(bx),np.array([[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]),(.1,.3,.8)); at=(1,-2,17); fs=[]
        for k,d in enumerate(((1,-.9,.2),(-.3,-1,.1),(1,.3,.2))): shot(S,C,f'/tmp/l{k}.png',d,at); fs.append(cv2.imread(f'/tmp/l{k}.png'))
        cv2.putText(fs[0],f'{fam} {kind} {w} {r}',(8,26),0,.8,(0,0,200),2); rows.append(np.vstack(fs)); bpy.data.objects.remove(o); bpy.data.objects.remove(b)
    cv2.imwrite('/tmp/l.jpg',np.hstack(rows))
