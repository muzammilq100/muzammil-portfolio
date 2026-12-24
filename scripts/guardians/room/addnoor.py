import sys; sys.path.insert(0,'/home/claude/w/room'); sys.path.insert(0,'/home/claude/w/noor')
from lib import *; from sit import sit,turn,X,Y,Z
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/room/room.blend')
with bpy.data.libraries.load('/home/claude/w/noor/noor07_rig.blend') as (a,b): b.objects=[n for n in a.objects]
A=[o for o in b.objects if o.type=='ARMATURE'][0]; N=[o for o in b.objects if o.type=='MESH' and o.name.startswith('Noor')][0]
for o in (A,N): bpy.context.scene.collection.objects.link(o)
sit(A); turn(A,'legs',X,3.5); turn(A,'head',Z,-27); turn(A,'neck',Z,-9); turn(A,'head',X,5)
s=1.05/1.18; A.scale=(s,s,s); A.rotation_euler=(0,0,math.radians(64)); A.location=(0,0,0); bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get(); e=N.evaluated_get(dg); me=e.to_mesh(); q=np.array([(e.matrix_world@v.co)[:] for v in me.vertices]); lo=q[:,2].min()
A.location=(-.56,1.72,.012-lo); 
for i in bpy.data.images:
    if i.size[0]==4096: i.scale(2048,2048)
bk=bpy.data.objects['ColouringBook']; T=Matrix.Translation((-.27,.10,0)); 
for n in ('ColouringBook','BookCover'): o=bpy.data.objects[n]; o.matrix_world=T@o.matrix_world

for n,p in (('Crayon.c_purple',(.06,.86,.0235)),('Crayon.c_brown',(-.66,.80,.0235))): m=bpy.data.objects[n].matrix_world.copy(); m.translation=p; bpy.data.objects[n].matrix_world=m
bpy.data.objects['FloorDrawing'].location=(-1.02,1.02,.017); bpy.data.lights['Sun'].energy=23
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/room/room_noor.blend')
