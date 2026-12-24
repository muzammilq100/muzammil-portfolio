"""Noor at seven, ready to act: knees, poses, a smile and a fright.  python3 act.py [look|export]"""
import sys; sys.path.insert(0,'/home/claude/w/noor'); sys.path.insert(0,'/tmp')
from sit import *
import bpy; from mathutils import Quaternion
def start(tris=None):
    bpy.ops.wm.open_mainfile(filepath='/home/claude/w/noor/noor07_rig.blend')
    A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; N=[o for o in bpy.data.objects if o.type=='MESH'][0]
    for o in list(bpy.data.objects):
        if o not in(A,N): bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=N; N.select_set(True)
    kb=N.data.shape_keys.key_blocks; [setattr(k,'value',1 if k.name=='Sit' else 0) for k in kb]; N.shape_key_add(name='mix',from_mix=True)
    for k in list(kb)[:-1]: N.shape_key_remove(k)
    N.shape_key_remove(N.data.shape_keys.key_blocks[0])
    n=len(N.data.vertices); V=np.empty(n*3,np.float32); N.data.vertices.foreach_get('co',V); V=V.reshape(-1,3)
    if tris:
        g=N.vertex_groups.new(name='keep'); f=(V[:,2]>.915)&(V[:,2]<1.075)&(V[:,1]<-.05)&(np.abs(V[:,0])<.09); g.add(np.where(~f)[0].tolist(),1.,'REPLACE'); g.add(np.where(f)[0].tolist(),.15 if tris>50000 else .3,'REPLACE')
        m=N.modifiers.new('d','DECIMATE'); m.ratio=tris/len(N.data.polygons); m.vertex_group='keep'; m.vertex_group_factor=1; bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d'); N.vertex_groups.remove(N.vertex_groups['keep'])
    # knees: they hide under the hem
    bpy.context.view_layer.objects.active=A; bpy.ops.object.mode_set(mode='EDIT'); eb=A.data.edit_bones
    for s,sg in(('.L',1),('.R',-1)): b=eb.new('shin'+s); b.head=(.052*sg,.014,KN); b.tail=(.052*sg,.012,.062); b.roll=0; b.parent=eb['legs']; eb['foot'+s].parent=b
    bpy.ops.object.mode_set(mode='OBJECT')
    n=len(N.data.vertices); V=np.empty(n*3,np.float32); N.data.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); gl=N.vertex_groups['legs'].index
    gs={s:N.vertex_groups.new(name='shin'+s) for s in('.L','.R')}; x,y,z=V.T; u=ss(KN+.004,KN-.022,z)*(z<KN+.004)
    hem=z>.2555
    for i in np.where((u>0)&~hem)[0]:
        w=[g.weight for g in N.data.vertices[i].groups if g.group==gl]
        if w: s='.L' if x[i]>0 else '.R'; gs[s].add([int(i)],float(w[0]*u[i]),'REPLACE'); N.vertex_groups['legs'].add([int(i)],float(w[0]*(1-u[i])),'REPLACE')
    face(N,V); fist(N,V); N.name='Noor07'; return A,N
KN=.268
def face(N,V):
    x,y,z=V.T; fr=ss(-.05,-.075,y)*(z>.91)*(z<1.09); sx=np.sign(x); ax=np.abs(x); G=lambda cx,cz,rx,rz:np.exp(-((ax-cx)/rx)**2-((z-cz)/rz)**2)*fr; M=lambda cz,rx,rz:np.exp(-(x/rx)**2-((z-cz)/rz)**2)*fr
    N.shape_key_add(name='Basis')
    def key(name,dx,dy,dz): k=N.shape_key_add(name=name); W=V.copy(); W[:,0]+=dx*sx; W[:,1]+=dy; W[:,2]+=dz; k.data.foreach_set('co',W.astype(np.float32).ravel()); k.value=0
    c=G(.0175,.9535,.0105,.0085)
    key('Smile',c*.0085+G(.046,.968,.020,.016)*.0025,-G(.044,.968,.021,.017)*.0060-c*.001,c*.0082+G(.044,.965,.022,.016)*.0052-M(.951,.012,.007)*.0022+G(.045,.994,.020,.007)*.0058-G(.045,1.030,.022,.006)*.0012)
    e=G(.045,1.012,.026,.024); ex=(ax-.045); ez=(z-1.012)
    key('Fright',-c*.0022+e*ex*.12-G(.022,1.038,.010,.006)*.0018,G(.044,.968,.022,.018)*.0022,-c*.0040+M(.9545,.008,.004)*.0008-M(.946,.010,.004)*.0016+e*ez*.20+G(.021,1.0385,.013,.0065)*.0092-G(.064,1.038,.012,.007)*.0036)
import grip
def fist(N,V):
    """the right hand closed round a crayon"""
    g=N.vertex_groups['hand.R'].index; W=np.array([sum(q.weight for q in v.groups if q.group==g) for v in N.data.vertices]); F=np.array([p.vertices[:3] for p in N.data.polygons]); k=N.shape_key_add(name='Grip'); k.data.foreach_set('co',grip.close(V.astype(float),W,F).astype(np.float32).ravel()); k.value=0
def ring(A):
    """where the crayon goes through her hand as it is posed, and along which line"""
    bpy.context.view_layer.update(); M=A.pose.bones['hand.R'].matrix@A.data.bones['hand.R'].matrix_local.inverted(); return M@Vector(grip.centre()),(M.to_3x3()@Vector(grip.AX)).normalized()
def take(A,at,fingers,line,pole):
    """the right hand so that a crayon through it stands at 'at', along 'line' (from the little finger to the thumb); the fingers point as near to 'fingers' as they can"""
    b=A.data.bones['hand.R']; at=Vector(at); T=at.copy(); ax0=Vector(grip.AX).normalized(); d0=(b.tail_local-b.head_local); d0=(d0-ax0*d0.dot(ax0)).normalized(); ax=Vector(line).normalized(); d=Vector(fingers); d=(d-ax*d.dot(ax)).normalized()
    R=Matrix((ax,d,ax.cross(d))).transposed()@Matrix((ax0,d0,ax0.cross(d0)))
    for _ in range(8):
        reach(A,'.R',T,pole); pb=A.pose.bones['hand.R']; h=pb.head.copy(); pb.matrix=Matrix.Translation(h)@(R@b.matrix_local.to_3x3()).to_4x4(); c,_l=ring(A); T+=(at-c)*.9; T=(T-A.pose.bones['upperarm.R'].head).normalized()*min((T-A.pose.bones['upperarm.R'].head).length,.42)+A.pose.bones['upperarm.R'].head
    c,l_=ring(A); print('  ring',[round(v,3) for v in c],'wanted',[round(v,3) for v in at])
def rest(A):
    for b in A.pose.bones: b.rotation_mode='QUATERNION'; b.rotation_quaternion=(1,0,0,0)
def aim(A,b,d1):
    """swing a bone so that it points along d1 (the doll's own axes)"""
    bpy.context.view_layer.update(); pb=A.pose.bones[b]; d0=(pb.tail-pb.head).normalized(); q=d0.rotation_difference(Vector(d1).normalized()); h=pb.head.copy(); pb.matrix=Matrix.Translation(h)@q.to_matrix().to_4x4()@Matrix.Translation(-h)@pb.matrix; bpy.context.view_layer.update()
def twist(A,b,deg):
    bpy.context.view_layer.update(); pb=A.pose.bones[b]; h=pb.head.copy(); ax=(pb.tail-pb.head).normalized(); pb.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(deg),4,ax)@Matrix.Translation(-h)@pb.matrix; bpy.context.view_layer.update()
def reach(A,s,T,pole,tw=0,hand=None):
    """the palm goes to T (doll's axes, as posed); the elbow points to pole"""
    bpy.context.view_layer.update(); U=A.pose.bones['upperarm'+s]; F=A.pose.bones['forearm'+s]; S=U.head.copy(); l1=(F.head-U.head).length; l2=(F.tail-F.head).length+.045; T=Vector(T); d=T-S; L=min(d.length,(l1+l2)*.985); d.normalize(); a=(l1*l1-l2*l2+L*L)/(2*L); h=math.sqrt(max(l1*l1-a*a,0)); p=Vector(pole); p=(p-d*p.dot(d)).normalized(); E=S+d*a+p*h; aim(A,'upperarm'+s,E-S); aim(A,'forearm'+s,S+d*L-E)
    if hand: aim(A,'hand'+s,hand)
    if tw: twist(A,'forearm'+s,tw)
def legsout(A): turn(A,'pelvis',X,-46); turn(A,'legs',X,-46); turn(A,'foot.L',X,8); turn(A,'foot.L',Z,8); turn(A,'foot.R',X,14); turn(A,'foot.R',Z,-6)
def chairlegs(A,l=0,r=0):
    turn(A,'pelvis',X,-45); turn(A,'legs',X,-42)
    for s,k in(('.L',l),('.R',r)): turn(A,'shin'+s,X,80+k); turn(A,'foot'+s,X,16)
def P_floor(A): sit(A)
def P_draw(A):   # her book lies on her lap; the crayon's point is on the page
    legsout(A); turn(A,'spine',X,24); turn(A,'spine',Z,-8); turn(A,'chest',X,27); turn(A,'chest',Z,-10); turn(A,'neck',X,0); turn(A,'head',X,-2); take(A,(-.070,-.320,.655),(.55,-.78,-.30),(-.34,.22,.91),(-1,.5,.1)); reach(A,'.L',(.185,-.275,.672),(1,.45,.15),hand=(-.25,-.90,-.32))
def P_give(A):
    legsout(A); turn(A,'spine',X,6); turn(A,'spine',Z,-16); turn(A,'chest',X,6); turn(A,'chest',Z,-18); take(A,(-.27,-.27,.76),(.75,-.65,-.15),(-.10,-.22,.96),(-.8,.5,-.6)); reach(A,'.L',(.21,-.02,.555),(.8,.8,.2),hand=(.4,-.5,-.6))
def P_keep(A):
    legsout(A); turn(A,'spine',X,3); turn(A,'chest',X,3); turn(A,'head',Z,-6); take(A,(-.085,-.215,.79),(.80,-.55,-.05),(-.06,-.16,.98),(-1,.35,-.5)); reach(A,'.L',(.09,-.19,.655),(1,.3,.1),hand=(-.5,-.8,-.2))
def P_chair(A): chairlegs(A,-4,6); turn(A,'spine',X,3); turn(A,'chest',X,2); reach(A,'.R',(-.10,-.20,.645),(-1,.4,.0),hand=(.1,-1,-.25)); reach(A,'.L',(.10,-.20,.645),(1,.4,.0),hand=(-.1,-1,-.25))
def clap(A,g,z,k): chairlegs(A,-10+k,8-k); turn(A,'spine',X,2); turn(A,'chest',X,-2); reach(A,'.R',(-g,-.215,z),(-1,.1,-.75),tw=70,hand=(.10,-.75,.65)); reach(A,'.L',(g,-.215,z),(1,.1,-.75),tw=-70,hand=(-.10,-.75,.65))
def lap(A,g,k):
    """waiting: small quick claps down in her lap"""
    chairlegs(A,-6+k,8-k); turn(A,'spine',X,4); turn(A,'chest',X,2); reach(A,'.R',(-g,-.205,.678),(-1,.35,-.15),tw=62,hand=(.16,-.97,.12)); reach(A,'.L',(g,-.205,.678),(1,.35,-.15),tw=-62,hand=(-.16,-.97,.12))
def P_lapA(A): lap(A,.052,0)
def P_lapB(A): lap(A,.013,5)
def P_clapA(A): clap(A,.085,.80,0)
def P_clapB(A): clap(A,.012,.815,6)
def P_blow(A): chairlegs(A,4,-6); turn(A,'spine',X,13); turn(A,'chest',X,10); turn(A,'head',X,-9); reach(A,'.R',(-.13,-.245,.66),(-1,.4,.1),hand=(.1,-1,-.2)); reach(A,'.L',(.13,-.245,.66),(1,.4,.1),hand=(-.1,-1,-.2))
def P_bed(A): legsout(A); turn(A,'spine',X,8); turn(A,'chest',X,6); reach(A,'.R',(-.06,-.19,.655),(-1,.3,.1),hand=(.5,-.8,-.2)); reach(A,'.L',(.05,-.20,.665),(1,.3,.1),hand=(-.5,-.8,-.2))
def P_scared(A): legsout(A); turn(A,'spine',X,-4); turn(A,'chest',X,14); turn(A,'neck',X,-4); reach(A,'.R',(-.035,-.135,.79),(-1,.1,-.8),tw=40,hand=(.45,-.35,.8)); reach(A,'.L',(.040,-.150,.77),(1,.1,-.8),tw=-40,hand=(-.45,-.35,.8))
def P_want(A): legsout(A); turn(A,'spine',X,6); turn(A,'chest',X,8); reach(A,'.R',(-.115,-.36,.78),(-1,.2,-.6),tw=40,hand=(.1,-1,.15)); reach(A,'.L',(.115,-.36,.78),(1,.2,-.6),tw=-40,hand=(-.1,-1,.15))
def P_hold(A): legsout(A); turn(A,'spine',X,6); turn(A,'chest',X,8); turn(A,'head',X,4); reach(A,'.R',(-.085,-.255,.715),(-1,.3,-.4),tw=30,hand=(.75,-.65,.05)); reach(A,'.L',(.085,-.255,.735),(1,.3,-.4),tw=-30,hand=(-.75,-.65,.05))
POSES=[('floor',P_floor),('draw',P_draw),('give',P_give),('keep',P_keep),('lapA',P_lapA),('lapB',P_lapB),('chair',P_chair),('clapA',P_clapA),('clapB',P_clapB),('blow',P_blow),('bed',P_bed),('scared',P_scared),('want',P_want),('hold',P_hold)]
if __name__=='__main__':
    if sys.argv[1]=='look':
        import nv; A,N=start(); S=bpy.context.scene
        S.render.engine='CYCLES'; S.cycles.samples=8; S.cycles.use_denoising=True; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.55,.55,1); S.view_settings.view_transform='Standard'
        l=bpy.data.lights.new('s','SUN'); l.energy=1.6; L=bpy.data.objects.new('s',l); S.collection.objects.link(L); L.rotation_euler=(.7,.5,0); nv.S=S; nv.c=bpy.data.cameras.new('c'); nv.C=bpy.data.objects.new('c',nv.c); S.collection.objects.link(nv.C); S.camera=nv.C
        for i in bpy.data.images:
            if i.size[0]>2048: i.scale(2048,2048)
        me=bpy.data.meshes.new('cr'); import bmesh; bm=bmesh.new(); bmesh.ops.create_cone(bm,segments=16,radius1=grip.RC,radius2=grip.RC,depth=.142,cap_ends=True); bm.to_mesh(me); CR=bpy.data.objects.new('cr',me); S.collection.objects.link(CR); mm=bpy.data.materials.new('cr'); mm.use_nodes=True; mm.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.7,.02,.02,1); me.materials.append(mm); fl=bpy.data.meshes.new('fl'); fl.from_pydata([(-.22,-.52,.640),(.22,-.52,.640),(.22,-.215,.640),(-.22,-.215,.640)],[],[(0,1,2,3)]); S.collection.objects.link(bpy.data.objects.new('fl',fl))
        def stick(A,n):
            c,l_=ring(A); CR.hide_render=n not in('draw','give','keep'); CR.matrix_world=Matrix.Translation(c+Vector(l_).normalized()*.029)@Vector((0,0,1)).rotation_difference(l_).to_matrix().to_4x4()
        import cv2; W=sys.argv[2:] or [p[0] for p in POSES]; rows=[]
        for n in W:
            [setattr(k,'value',float(k.name=='Grip' and n in('draw','give','keep'))) for k in N.data.shape_keys.key_blocks]
            if n in('Smile','Fright','Basis'): rest(A); [setattr(k,'value',float(k.name==n)) for k in N.data.shape_keys.key_blocks]; nv.shot('/tmp/a.png',(0,-1.2,1.0),(0,0,1.0),150,420,420); nv.shot('/tmp/b.png',(.55,-1.0,1.0),(0,0,1.0),150,420,420)
            else: rest(A); dict(POSES)[n](A); stick(A,n); nv.shot('/tmp/a.png',(1.5,-2.2,1.25),(0,-.2,.72),95,420,420); nv.shot('/tmp/b.png',(-2.4,-1.0,1.05),(0,-.2,.72),95,420,420)
            r=np.vstack([cv2.imread('/tmp/a.png'),cv2.imread('/tmp/b.png')]); cv2.putText(r,n,(8,24),0,.7,(0,0,200),2); rows.append(r)
        cv2.imwrite('/tmp/act.jpg',np.hstack(rows))
    else:
        for tris,f in((72000,'noor'),(54000,'noor_l')):
            A,N=start(tris); print(f,len(N.data.polygons)); S=bpy.context.scene; S.render.fps=10; act=bpy.data.actions.new('Poses'); A.animation_data_create(); A.animation_data.action=act
            for i,(n,fn) in enumerate(POSES):
                rest(A); fn(A); bpy.context.view_layer.update()
                for b in A.pose.bones: b.location=(0,0,0); b.scale=(1,1,1); b.keyframe_insert('rotation_quaternion',frame=i)
            S.frame_start=0; S.frame_end=len(POSES)-1; S.frame_set(0); [o.select_set(True) for o in(A,N)]
            bpy.ops.export_scene.gltf(filepath=f'/home/claude/w/web/raw/{f}.glb',use_selection=True,export_animations=True,export_force_sampling=True,export_optimize_animation_size=False,export_frame_range=True,export_skins=True,export_morph=True,export_morph_normal=True,export_morph_animation=False,export_image_format='AUTO')
