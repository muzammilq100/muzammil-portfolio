"""Noor at thirty: poses and faces.  python3 act30.py look [poses]|export"""
import sys; sys.path.insert(0,'/home/claude/w/noor'); import inspect,numpy as np,cv2
import act; from act import *; import view
MODE=sys.argv[1:]
def start30(tris=None):
    bpy.ops.wm.open_mainfile(filepath='/home/claude/w/noor/h30_rig.blend'); A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; N=[o for o in bpy.data.objects if o.type=='MESH'][0]
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active=N; N.select_set(True); gv=lambda:(lambda V:(N.data.vertices.foreach_get('co',V),V.reshape(-1,3).astype(float))[1])(np.empty(len(N.data.vertices)*3,np.float32)); V=gv()
    if tris:
        g=N.vertex_groups.new(name='keep'); f=(V[:,2]>.93)&(V[:,2]<1.09)&(V[:,1]<-.03)&(np.abs(V[:,0])<.09); g.add(np.where(~f)[0].tolist(),1.,'REPLACE'); g.add(np.where(f)[0].tolist(),.15 if tris>50000 else .3,'REPLACE'); m=N.modifiers.new('d','DECIMATE'); m.ratio=tris/len(N.data.polygons); m.vertex_group='keep'; m.vertex_group_factor=1; bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d'); N.vertex_groups.remove(N.vertex_groups['keep']); V=gv()
    face22(N,V); fist22(N,V); N.name='Noor30'; return A,N
def face22(N,V):
    x,y,z=V.T; fr=ss(-.030,-.052,y)*(z>.935)*(z<1.09); sx=np.sign(x); ax=np.abs(x); G=lambda cx,cz,rx,rz:np.exp(-((ax-cx)/rx)**2-((z-cz)/rz)**2)*fr; M=lambda cz,rx,rz:np.exp(-(x/rx)**2-((z-cz)/rz)**2)*fr
    N.shape_key_add(name='Basis')
    def key(name,dx,dy,dz): k=N.shape_key_add(name=name); W=V.copy(); W[:,0]+=dx*sx; W[:,1]+=dy; W[:,2]+=dz; k.data.foreach_set('co',W.astype(np.float32).ravel()); k.value=0
    c=G(.0165,.9705,.009,.007); key('Smile',c*.0055,-G(.036,.983,.018,.015)*.0038,c*.0062+G(.034,.983,.018,.014)*.0036-M(.969,.010,.006)*.0014+G(.037,1.013,.018,.006)*.0026)
    key('Painted',c*.0095,-G(.034,.985,.018,.015)*.0050,c*.0118+G(.032,.985,.018,.014)*.0040-M(.969,.012,.006)*.0036)
    e=G(.037,1.025,.021,.014); ex=ax-.037; ez=z-1.025; key('Fright',e*ex*.08-G(.020,1.046,.010,.006)*.0015,G(.036,.983,.02,.018)*.0015,-c*.0026+e*ez*.22+G(.020,1.046,.013,.006)*.0060-G(.055,1.046,.012,.007)*.002)
    c_=-.004; d=y-c_; w=ss(.53,.28,z)*(z>.215)*(ax<.135); lim=.041; a=np.abs(d); t=np.where(a>lim,lim+(a-lim)*.10,a); X_=np.where(ax>.088,.088+(ax-.088)*.35,ax); key('Sit',(X_-ax)*w,np.sign(d)*(t-a)*w,0*z)
    l=G(.037,1.0290,.019,.0065); key('Down',0*x,-l*.0010,-l*.0068-G(.037,1.046,.022,.006)*.0010)

def fist22(N,V): act.grip_c=Vector((-.27,-.06,.53)); act.grip_ax=Vector((.53,-.78,-.33))
def ring(A): bpy.context.view_layer.update(); M=A.pose.bones['hand.R'].matrix@A.data.bones['hand.R'].matrix_local.inverted(); return M@act.grip_c,(M.to_3x3()@act.grip_ax).normalized()
_src=inspect.getsource(act.take).replace('grip.AX','act.grip_ax'); exec(_src)
def bend(A,s,th,kn,ft=0): turn(A,'thigh'+s,X,-th); turn(A,'shin'+s,X,kn); turn(A,'foot'+s,X,ft+th-kn)
def arms(A,o=6,f=6):   # hanging by her sides
    for s,sg in(('.L',1),('.R',-1)): reach(A,s,(sg*(.150+o*.001),-.045,.555),(sg*.6,1,0),hand=(sg*.05,-.12,-1))
def palm(A,T,fingers,normal,pole):
    """the right hand laid flat: the middle of the palm at T, the fingers that way, the palm facing 'normal'"""
    b=A.data.bones['hand.R']; d0=(b.tail_local-b.head_local).normalized(); ax=act.grip_ax.normalized(); n0=(act.grip_c-b.head_local); n0=(n0-d0*n0.dot(d0)-ax*n0.dot(ax)).normalized(); d0=(d0-n0*d0.dot(n0)).normalized(); d=Vector(fingers).normalized(); n=Vector(normal); n=(n-d*n.dot(d)).normalized(); R_=Matrix((d,n,d.cross(n))).transposed()@Matrix((d0,n0,d0.cross(n0))); T=Vector(T); t=T.copy(); p0=b.head_local+d0*.045+n0*.008
    for _ in range(8): reach(A,'.R',t,pole); pb=A.pose.bones['hand.R']; h=pb.head.copy(); pb.matrix=Matrix.Translation(h)@(R_@b.matrix_local.to_3x3()).to_4x4(); bpy.context.view_layer.update(); M=pb.matrix@b.matrix_local.inverted(); t+=(T-M@p0)*.9
def P_stand(A): arms(A); turn(A,'head',X,4)
def P_paint(A):    # the brush is on the canvas; the other hand hangs by her side with the rag
    turn(A,'spine',X,3); turn(A,'chest',Z,10); turn(A,'chest',X,3); bend(A,'.L',3,5); take(A,(-.085,-.330,.900),(.35,-.75,.45),(.25,.80,.50),(-1,.2,-.8)); reach(A,'.L',(.135,-.10,.60),(1,.6,0),hand=(-.1,-.5,-1)); turn(A,'head',X,4)
def P_paintB(A):   # the same, further along
    turn(A,'spine',X,4); turn(A,'chest',Z,2); turn(A,'chest',X,3); bend(A,'.L',3,5); take(A,(.005,-.345,.830),(.35,-.75,.45),(.25,.80,.50),(-1,.2,-.8)); reach(A,'.L',(.135,-.10,.60),(1,.6,0),hand=(-.1,-.5,-1)); turn(A,'head',X,7)
def P_back(A):     # her hand opened behind her, for the brush; she does not look
    turn(A,'spine',X,2); turn(A,'chest',Z,-14); take(A,(-.215,.120,.640),(-.30,.35,-.9),(.2,.9,.35),(-.6,.8,.5)); reach(A,'.L',(.135,-.10,.60),(1,.6,0),hand=(-.1,-.5,-1)); turn(A,'head',Z,14)
def walk(A,k):     # one foot forward: the skirt lets her take small steps
    s,o=('.L','.R') if k>0 else ('.R','.L'); k=abs(k); bend(A,s,15*k,5*k,-6*k); bend(A,o,-13*k,9*k,14*k); turn(A,'hips',Z,(4 if s=='.R' else -4)*k); turn(A,'chest',Z,(-6 if s=='.R' else 6)*k); turn(A,'spine',X,2)
    for q,sg in(('.L',1),('.R',-1)): f=(-1 if q==s else 1)*k; reach(A,q,(sg*.152,-.045-.075*f,.560+.012*k),(sg*.6,1,0),hand=(sg*.05,-.15-.2*f,-1))
def P_stepL(A): walk(A,1)
def P_passL(A): bend(A,'.R',7,24,2); arms(A); turn(A,'spine',X,2)      # weight on the left, the right swings past
def P_stepR(A): walk(A,-1)
def P_passR(A): bend(A,'.L',7,24,2); arms(A); turn(A,'spine',X,2)
def P_palm(A):     # her palm on the door, her forehead nearly on it
    turn(A,'spine',X,7); turn(A,'chest',X,5); palm(A,(-.070,-.300,.915),(.10,-.02,1),(0,-1,0),(-1,.1,-.7)); reach(A,'.L',(.155,-.045,.560),(.6,1,0),hand=(.05,-.12,-1)); turn(A,'neck',X,6); turn(A,'head',X,12)
def P_ears(A): turn(A,'spine',X,8); turn(A,'chest',X,12); turn(A,'neck',X,8); turn(A,'head',X,12); reach(A,'.R',(-.100,-.140,.965),(-1,-.1,-.6),tw=10,hand=(.10,.45,.9)); reach(A,'.L',(.100,-.140,.965),(1,-.1,-.6),tw=-10,hand=(-.10,.45,.9))
def P_danceA(A): bend(A,'.L',14,26,4); turn(A,'spine',Y,-6); turn(A,'chest',Y,-6); reach(A,'.R',(-.255,-.08,1.03),(-1,.2,-.6),tw=30,hand=(-.2,-.1,1)); reach(A,'.L',(.285,-.10,.74),(.6,.6,-1),hand=(1,-.2,-.1)); turn(A,'head',Y,8)
def P_danceB(A): bend(A,'.R',14,26,4); turn(A,'spine',Y,6); turn(A,'chest',Y,6); reach(A,'.L',(.255,-.08,1.03),(1,.2,-.6),tw=-30,hand=(.2,-.1,1)); reach(A,'.R',(-.285,-.10,.74),(-.6,.6,-1),hand=(-1,-.2,-.1)); turn(A,'head',Y,-8)
def P_carry(A): turn(A,'spine',X,-2); reach(A,'.R',(-.085,-.215,.735),(-1,.5,-.3),hand=(.5,-.8,.1)); reach(A,'.L',(.085,-.215,.735),(1,.5,-.3),hand=(-.5,-.8,.1)); turn(A,'head',X,8)
def P_still(A): turn(A,'spine',X,-2); turn(A,'chest',X,9); reach(A,'.R',(.035,-.140,.800),(-1,.1,-.9),hand=(.75,-.25,.5)); reach(A,'.L',(-.035,-.155,.775),(1,.1,-.9),hand=(-.75,-.25,.5)); turn(A,'neck',X,-2); turn(A,'head',X,-4)
def seat(A): turn(A,'pelvis',X,-39); [ (turn(A,'thigh'+s,X,-38),turn(A,'shin'+s,X,4),turn(A,'foot'+s,X,10)) for s in('.L','.R')]
def P_sit(A):      # leaning back, as in an armchair
    seat(A); turn(A,'hips',X,-14); turn(A,'spine',X,-3); turn(A,'chest',X,2); turn(A,'neck',X,6); turn(A,'head',X,8); turn(A,'hair1',X,-4); reach(A,'.R',(-.050,-.215,.640),(-1,.3,.1),hand=(.65,-.75,-.2)); reach(A,'.L',(.045,-.230,.652),(1,.3,.1),hand=(-.65,-.75,-.2))
def P_slump(A): seat(A); turn(A,'hips',X,-14); turn(A,'spine',X,6); turn(A,'chest',X,8); turn(A,'neck',X,8); turn(A,'head',X,14); turn(A,'head',Y,8); reach(A,'.R',(-.16,-.13,.60),(-1,.5,.2),hand=(-.1,-.9,-.4)); reach(A,'.L',(.16,-.13,.60),(1,.5,.2),hand=(.1,-.9,-.4))
def P_hold22(A):   # sitting with the last thing held against her
    seat(A); turn(A,'hips',X,-12); turn(A,'chest',X,6); turn(A,'neck',X,6); turn(A,'head',X,8); reach(A,'.R',(-.030,-.150,.760),(-1,.2,-.5),hand=(.8,-.3,.35)); reach(A,'.L',(.030,-.165,.735),(1,.2,-.5),hand=(-.8,-.3,.35))
def P_knob(A):     # the hand on the knob of the door
    turn(A,'spine',X,3); reach(A,'.R',(-.075,-.300,.765),(-1,.2,-.6),hand=(.15,-.9,-.1)); reach(A,'.L',(.150,-.045,.555),(.6,1,0),hand=(.05,-.12,-1)); turn(A,'head',X,6)
def P_give(A):     # bent down to the gap of the door, something held out in both hands
    bend(A,'.L',10,22,8); bend(A,'.R',10,22,8); turn(A,'spine',X,20); turn(A,'chest',X,16); turn(A,'neck',X,-4); turn(A,'head',X,-2); reach(A,'.R',(-.050,-.360,.600),(-1,.3,-.3),hand=(.25,-.9,-.1)); reach(A,'.L',(.050,-.360,.600),(1,.3,-.3),hand=(-.25,-.9,-.1))
def P_keep(A):     # standing, with it held against her
    turn(A,'chest',X,3); reach(A,'.R',(-.030,-.150,.745),(-1,.2,-.5),hand=(.8,-.3,.35)); reach(A,'.L',(.030,-.165,.720),(1,.2,-.5),hand=(-.8,-.3,.35)); turn(A,'head',X,10)
def P_hangA(A):    # like a puppet: the wrists are held up, everything else hangs
    bend(A,'.L',6,14,4); bend(A,'.R',10,20,6); turn(A,'spine',X,5); turn(A,'chest',X,5); reach(A,'.R',(-.235,-.06,.985),(-1,.3,-.7),hand=(-.15,-.45,-.8)); reach(A,'.L',(.240,-.06,.900),(1,.3,-.7),hand=(.15,-.45,-.8)); turn(A,'neck',X,14); turn(A,'head',X,18); turn(A,'head',Y,9)
def P_hangB(A):    # and laughing, with her head thrown back
    bend(A,'.R',8,18,6); turn(A,'spine',X,-5); turn(A,'chest',X,-6); reach(A,'.L',(.245,-.07,1.03),(1,.3,-.7),hand=(.1,-.45,-.7)); reach(A,'.R',(-.250,-.07,.930),(-1,.3,-.7),hand=(-.15,-.45,-.8)); turn(A,'neck',X,-8); turn(A,'head',X,-14); turn(A,'head',Y,-7)
def P_desk(A):     # at the table, her hands before her on its edge
    turn(A,'spine',X,8); turn(A,'chest',X,5); reach(A,'.R',(-.100,-.225,.655),(-1,.4,-.2),hand=(.3,-.9,-.1)); reach(A,'.L',(.100,-.225,.655),(1,.4,-.2),hand=(-.3,-.9,-.1)); turn(A,'neck',X,5); turn(A,'head',X,10)
def P_chair(A):    # on a chair at the table: her back straight, her knees bent, her hands in her lap
    turn(A,'pelvis',X,-36); [ (turn(A,'thigh'+s,X,-50),turn(A,'shin'+s,X,80),turn(A,'foot'+s,X,2)) for s in('.L','.R')]; turn(A,'hips',X,0); turn(A,'spine',X,3); turn(A,'chest',X,3); turn(A,'neck',X,3); turn(A,'head',X,5); reach(A,'.R',(-.030,-.190,.610),(-1,.4,-.1),hand=(.75,-.6,-.15)); reach(A,'.L',(.040,-.205,.622),(1,.4,-.1),hand=(-.75,-.6,-.15))
POSES=[('stand',P_stand),('paint',P_paint),('paintB',P_paintB),('back',P_back),('stepL',P_stepL),('passL',P_passL),('stepR',P_stepR),('passR',P_passR),('palm',P_palm),('ears',P_ears),('danceA',P_danceA),('danceB',P_danceB),('carry',P_carry),('still',P_still),('sit',P_sit),('slump',P_slump),('hold',P_hold22),('knob',P_knob),('give',P_give),('keep',P_keep),('hangA',P_hangA),('hangB',P_hangB),('desk',P_desk),('chair',P_chair)]
KEYS=('Smile','Painted','Fright','Down')
if __name__=='__main__':
    if MODE[0]=='look':
        A,N=start30(); view.setup(6); rows=[]; me=bpy.data.meshes.new('cr'); import bmesh; bm=bmesh.new(); bmesh.ops.create_cone(bm,segments=12,radius1=.006,radius2=.006,depth=.26,cap_ends=True); bm.to_mesh(me); CR=bpy.data.objects.new('cr',me); bpy.context.scene.collection.objects.link(CR)
        for n in MODE[1:] or [p[0] for p in POSES]:
            for k in N.data.shape_keys.key_blocks: k.value=float(k.name==n or(k.name=='Sit' and n in('sit','slump','hold','chair')) or(k.name=='Grip' and n in('paint','paintB','back')))
            rest(A)
            if n in KEYS or n=='Basis': CR.hide_render=True; r=np.vstack([view.shot((0,-1.2,1.0),(0,0,1.0),130,380,380),view.shot((.55,-1.0,1.0),(0,0,1.0),130,380,380)])
            else:
                dict(POSES)[n](A); c,l=ring(A); CR.hide_render=n not in('paint','paintB','back'); CR.matrix_world=Matrix.Translation(c+Vector(l)*.02)@Vector((0,0,1)).rotation_difference(l).to_matrix().to_4x4(); bpy.context.view_layer.update(); r=np.vstack([view.shot((1.5,-2.6,1.1),(0,-.08,.62),72,380,380),view.shot((-2.6,-1.4,.9),(0,-.08,.62),72,380,380)])
            cv2.putText(r,n,(8,24),0,.7,(0,0,200),2); rows.append(r)
        k=6; rows+= [np.full_like(rows[0],255)]*(-len(rows)%min(k,len(rows)) if len(rows)>k else 0); cv2.imwrite('/tmp/v/act30.jpg',np.vstack([np.hstack(rows[i:i+k]) for i in range(0,len(rows),k)]) if len(rows)>k else np.hstack(rows))
    else:
        for tris,f in((76000,'noor30'),(54000,'noor30_l')):
            A,N=start30(tris); print(f,len(N.data.polygons)); S=bpy.context.scene; S.render.fps=10; ac=bpy.data.actions.new('Poses'); A.animation_data_create(); A.animation_data.action=ac
            for i,(n,fn) in enumerate(POSES):
                rest(A); fn(A); bpy.context.view_layer.update()
                for b in A.pose.bones: b.location=(0,0,0); b.scale=(1,1,1); b.keyframe_insert('rotation_quaternion',frame=i)
            b=A.data.bones['hand.R'].matrix_local.inverted(); print('LOCAL',[round(v,5) for v in b@act.grip_c],[round(v,5) for v in b.to_3x3()@act.grip_ax])
            S.frame_start=0; S.frame_end=len(POSES)-1; S.frame_set(0); bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in(A,N)]
            bpy.ops.export_scene.gltf(filepath=f'/home/claude/w/web/raw/{f}.glb',use_selection=True,export_animations=True,export_force_sampling=True,export_optimize_animation_size=False,export_frame_range=True,export_skins=True,export_morph=True,export_morph_normal=True,export_morph_animation=False,export_image_format='AUTO')
