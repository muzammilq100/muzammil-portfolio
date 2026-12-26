"""Things for scene three -> web/raw/props3.glb"""
exec(open('/home/claude/w/room3/kit.py').read())
q=candle('2',5); q.name='Candle2'
# the easel: two legs in front, one behind, a ledge; the canvas stands on it. The painter is at -y
def bar(a,b,w,m='beech',d=None):
    a,b=Vector(a),Vector(b); L=(b-a).length; o=box((w,d or w*.55,L),(0,0,0),m,.004); R=(b-a).normalized(); o.data.transform(Matrix.Translation((a+b)/2)@Vector((0,0,1)).rotation_difference(R).to_matrix().to_4x4()); return o
o=[bar((-.34,-.02,0),(-.055,.13,1.80),.040),bar((.34,-.02,0),(.055,.13,1.80),.040),bar((0,.52,0),(0,.17,1.62),.036),bar((-.27,.018,.44),(.27,.018,.44),.036),box((.66,.075,.022),(0,.018,.660),'beech',.004),box((.66,.012,.040),(0,-.020,.668),'beech',.003),bar((0,.128,1.50),(0,.150,1.92),.030),box((.10,.060,.034),(0,.108,1.485),'beech',.004),cyl(.012,.09,(0,.18,1.50),'brass',('X',pi/2))]
join(o,'Easel')
c=[box((.600,.020,.780),(0,0,.390),'linen',.003)]; join(c,'Stretcher'); p=plane('Picture',.600,.780,'page',(0,-.0108,.390)); p.parent=bpy.data.objects['Stretcher']
o=[]    # canvases turned to the wall: seen from behind
for i,(w,h,x,y,t,a) in enumerate([(.52,.66,0,0,.10,.0),(.42,.52,.24,-.07,.15,-.10),(.66,.46,-.22,-.05,.20,.12)]):
    g=[box((w,.006,h),(0,.012,h/2),'linen',.0)]+[box((.040,.018,h),(s*(w/2-.02),0,h/2),'beech',.002) for s in(-1,1)]+[box((w-.08,.018,.040),(0,0,z),'beech',.002) for z in(.02,h-.02,h/2)]; q=join(g,'q'); q.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z')@Matrix.Rotation(-t,4,'X')); o.append(q)
join(o,'Turned')
# the brush, along x, its hair at +x; wet with red
L=[(-.150,.0030),(-.120,.0052),(-.02,.0078),(.045,.0060),(.060,.0056)]; bm=bmesh.new(); prev=None
def lathe(prof,m,n=14,name='l'):
    bm=bmesh.new(); R=[[bm.verts.new((x,r*math.cos(2*pi*j/n),r*math.sin(2*pi*j/n))) for j in range(n)] for x,r in prof]
    for a,b in zip(R,R[1:]): [bm.faces.new((a[j],a[(j+1)%n],b[(j+1)%n],b[j])) for j in range(n)]
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new(name,me); C.scene.collection.objects.link(ob); return fin(ob,[m])
join([lathe(L,'mah'),lathe([(.058,.0060),(.092,.0072),(.096,.0072)],'steel'),lathe([(.094,.0070),(.110,.0092),(.128,.0080),(.142,.0045),(.150,.0008)],'wet')],'Brush',40)
# a stool with a jar of brushes, tubes and a rag
o=[cyl(.155,.026,(0,0,.500),'beech',n=28)]+[bar((.085*math.cos(a),.085*math.sin(a),.49),(.140*math.cos(a),.140*math.sin(a),0),.026,'beech',.026) for a in(.6,2.7,4.8)]+[cyl(.046,.100,(.02,.03,.563),'jar',None,.050,20),cyl(.0445,.004,(.02,.03,.610),'dark',n=20)]
for i,(a,t) in enumerate(((.2,.30),(1.9,.24),(3.3,.34),(4.6,.20))): 
    q=join([lathe([(0,.0035),(.13,.0055),(.17,.0050)],'mah' if i%2 else 'beech'),lathe([(.168,.0055),(.198,.0060)],'steel'),lathe([(.196,.0058),(.222,.0075),(.238,.0010)],'bristle' if i%2 else 'wet')],'q'); q.data.transform(Matrix.Translation((.02+.012*math.cos(a),.03+.012*math.sin(a),.535))@Matrix.Rotation(a,4,'Z')@Matrix.Rotation(-(pi/2-t),4,'Y')); o.append(q)
for i,(x,y,a,m) in enumerate(((-.075,-.03,.4,'wet'),(-.06,-.085,-.5,'b2'),(.055,-.085,1.3,'linen'))): q=join([box((.070,.024,.014),(0,0,.520),'steel',.005),cyl(.006,.012,(.041,0,.520),m,('Y',pi/2))],'q'); q.data.transform(Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z')); o.append(q)
join(o,'Stool')
# the phone: lies on its back, its top to +y
join([box((.086,.176,.0095),(0,0,.00475),'glassy',.0042,None,4)],'Phone',50); s=plane('PhoneScreen',.079,.168,'screen',(0,0,.0098),False); s.parent=bpy.data.objects['Phone']
# a petal; the shape of a shallow spoon
n=9; v=[];f=[]
for j in range(n+1):
    for i in range(n+1): u=i/n*2-1; w=j/n; W=.030*math.sin(pi*min(1,w*.92+.06))**.7; v.append((u*W,-.036+w*.072,.004+.016*(u*u)*(.4+.6*w)+.010*w*w+.0015*math.sin(u*9+w*4)))
for j in range(n):
    for i in range(n): k=j*(n+1)+i; f.append((k,k+1,k+n+2,k+n+1))
me=bpy.data.meshes.new('Petal'); me.from_pydata(v,[],f); q=bpy.data.objects.new('Petal',me); C.scene.collection.objects.link(q); fin(q,['rose']); [setattr(p,'use_smooth',True) for p in me.polygons]
# the handle of her door: a brass plate and an oval knob, turning about y; the hand holds it from -y
b=[box((.070,.010,.190),(0,0,0),'brass',.004),cyl(.020,.014,(0,-.010,0),'brass',('X',pi/2)),cyl(.007,.003,(0,-.006,-.060),'dark',('X',pi/2),n=12)]; join(b,'Plate')
bpy.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=16,radius=1); k=C.object; k.data.transform(Matrix.Diagonal((.0585,.020,.0290,1))); k.data.transform(Matrix.Translation((0,-.090,0))); fin(k,['brass']); join([k,cyl(.012,.072,(0,-.045,0),'brass',('X',pi/2))],'Knob')
# a ring of track, radius 1 (scaled in the room): two rails on sleepers
o=[]; 
for r in(.955,1.045): o.append(tube([(r*math.cos(2*pi*i/72),r*math.sin(2*pi*i/72),.034) for i in range(73)],.009,'steel',4))
for i in range(44): a=2*pi*i/44; q=box((.170,.040,.018),(0,0,.009),'dark' if 0 else 'wood2',.003,None,1); q.data.transform(Matrix.Rotation(a,4,'Z')@Matrix.Translation((1,0,0))); o.append(q)
join(o,'Track')
# what the train carries for him: a folded coat, his books, his dinner
o=[]
for i in range(4): q=box((.300-.012*i,.200-.01*i,.030),(0,0,.015+i*.026),'coat',.013,None,4); o.append(q)
for s in(-1,1): q=box((.060,.110,.014),(s*.055,-.045,.118),'coat',.006,None,3); q.data.transform(Matrix.Translation((s*.055,0,0))@Matrix.Rotation(s*.5,4,'Z')@Matrix.Translation((-s*.055,0,0))); o.append(q)
o+=[cyl(.007,.005,(0,-.075+.05*i,.108),'brass',n=12) for i in range(3)]
q=join(o,'Coat',60)
for v in q.data.vertices: v.co+=v.normal*noise.noise(v.co*14)*.006
o=[]; z=0
for w,d,h,m in((.26,.19,.040,'b1'),(.24,.18,.030,'b2'),(.22,.16,.045,'b3')): o+=[box((w,d,h),(.006*(z>0),0,z+h/2),m,.004),box((w-.010,d+.001,h-.012),(.006,0,z+h/2),'paper2',.0)]; z+=h
join(o,'HisBooks')
bpy.ops.mesh.primitive_cone_add(vertices=30,radius1=.050,radius2=.105,depth=.060); b=C.object; b.data.transform(Matrix.Translation((0,0,.030))); fin(b,['linen']); join([b,cyl(.096,.004,(0,0,.056),'bristle',n=26),cyl(.13,.010,(0,0,.005),'linen',n=30),tube([(-.09,-.02,.075),(0,.0,.066),(.13,.03,.090)],.005,'steel')],'Dinner',60)
# the lever that couples the carriages: grip like the knob, on a rod
bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,radius=1); k=C.object; k.data.transform(Matrix.Diagonal((.0585,.020,.0290,1))); k.data.transform(Matrix.Translation((0,-.090,0))); fin(k,['oldred']); join([k,cyl(.010,.080,(0,-.045,0),'steel',('X',pi/2)),cyl(.030,.016,(0,-.006,0),'iron',('X',pi/2))],'Lever')
img('oldred','/home/claude/w/room3/oldred.png'); img('iron','/home/claude/w/room3/iron.png'); boxuv(bpy.data.objects['Lever'],4)
done('props3')
