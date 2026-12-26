import bpy,sys,cv2,numpy as np; from mathutils import Vector,Quaternion
sys.path.insert(0,'/home/claude/w/room')
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/room/room_noor.blend'); C=bpy.context.scene
with bpy.data.libraries.load('/home/claude/w/clown30/clown30.blend') as (a,b): b.objects=['ScaryClown','ClownRig','CapAndYarn']; b.actions=['Crouching','Looking','Standing']
for o in b.objects: C.collection.objects.link(o)
A=bpy.data.objects['ClownRig']; A.data.pose_position='POSE'
for o in list(bpy.data.objects):
    if o.type=='LIGHT' or o.name.startswith(('Shaft','Noor','Chair','Cake','Candelabra','Candles','Crayon','ColouringBook','Flame','Drawing.Family','Pendant','Bulb','Evening','Backdrop','HatBox')): o.hide_render=True
s=3.35; fr=float(sys.argv[2]) if len(sys.argv)>2 else 30
from mathutils import Matrix
bpy.context.view_layer.update(); A.matrix_world=Matrix.Translation((.12,2.25,0))@Matrix.Scale(s,4)@Matrix.Rotation(np.radians(6),4,'Z')@A.matrix_world
A.animation_data_create(); A.animation_data.action=bpy.data.actions['Crouching']; A.animation_data.action_slot=bpy.data.actions['Crouching'].slots[0]; C.frame_set(int(fr)); bpy.context.view_layer.update()
h=A.pose.bones['Head']; cam=Vector((-.12,-.55,.42)); W=A.matrix_world; rest=(W@h.bone.matrix_local).to_quaternion(); q=(W@h.matrix).to_quaternion()@rest.inverted(); now=q@Vector((0,-1,0)); want=(cam+Vector((0,0,.25))-W@h.head).normalized(); t=now.rotation_difference(want); up=(t@q)@Vector((0,0,1)); roll=Quaternion(want,np.radians(float(sys.argv[3])))
R=(roll@t@(W@h.matrix).to_quaternion()); R=want.to_track_quat('-Y','Z')@rest; R=roll@R; M=(W.inverted()).to_3x3().normalized()@R.to_matrix(); m4=M.to_4x4(); m4.translation=h.head; h.matrix=m4; A.animation_data.action=None; bpy.context.view_layer.update(); H=A.matrix_world@h.head; print('QQ head',H[:])
def L(kind,loc,at,e,col,size): l=bpy.data.lights.new('x',kind); l.energy=e; l.color=col; o=bpy.data.objects.new('x',l); C.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); setattr(l,'size' if kind=='AREA' else 'shadow_soft_size',size)
f=Vector((H[0],H[1]-.35,H[2]+.05))
L('AREA',(-.75,.10,.10),f,30,(1,.50,.20),.22); L('AREA',(2.35,1.75,1.75),f,38,(.40,.56,1),.35); L('AREA',(-1.7,3.3,2.35),(0,2.3,1.6),9,(.35,.5,1),.4); L('POINT',(-2.29,2.39,.86),f,.8,(1,.5,.2),.05)
C.world.node_tree.nodes['Background'].inputs[0].default_value=(.004,.005,.008,1)
import light; light.OUT='../clown30/'; light.setup(int(sys.argv[1])); k=float(sys.argv[4])
light.shot('cine_a.png',(-.12,-.55,.42),(H[0]*.6,H[1]-.3,H[2]-.12),24,1600,1000,f=(f-Vector((-.12,-.55,.42))).length-.2,fstop=1.2,k=k)
light.shot('cine_b.png',(H[0]-.28,H[1]-1.75,H[2]-.22),(H[0]+.02,H[1]-.2,H[2]+.02),42,1600,1000,f=1.38,fstop=1.6,k=k)
