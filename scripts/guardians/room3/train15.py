"""The train when she is fifteen: iron that has rusted, one lamp like an eye, a row of iron teeth -> web/raw/train15.glb"""
exec(open('/home/claude/w/room3/kit.py').read())
img('oldred','/home/claude/w/room3/oldred.png'); img('iron','/home/claude/w/room3/iron.png')
def group(n,parts,uv=9): o=join(parts,n,40); boxuv(o,uv); return o
def wheel(n,r,w,at,root):
    p=[]
    for s in(-1,1):
        y=s*.0215; bpy.ops.mesh.primitive_torus_add(major_radius=r-.0018,minor_radius=.0020,major_segments=26,minor_segments=6); q=C.object; q.data.transform(Matrix.Translation((0,y,0))@Matrix.Rotation(pi/2,4,'X')); p.append(fin(q,['iron'])); p.append(cyl(.0036,.006,(0,y,0),'iron',('X',pi/2),n=12))
        for k in range(6): a=k*pi/3; q=box((r*2-.004 if 0 else r-.002,.0018,.0022),(r/2,0,0),'oldred',0); q.data.transform(Matrix.Translation((0,y,0))@Matrix.Rotation(a,4,'Y')); p.append(q)
        q=box((.0060,.003,.0040),(0,y+s*.001,-(r-.006)),'iron',.0008); p.append(q)
    p.append(cyl(.0018,.043,(0,0,0),'iron',('X',pi/2),n=8)); o=group(n,p); o.location=at; o.parent=root; return o
D=bpy.data; E=D.objects.new('Engine',None); K=D.objects.new('Carriage',None); [C.scene.collection.objects.link(x) for x in(E,K)]
Y=('Y',pi/2)
p=[box((.118,.030,.008),(0,0,.0215),'iron',.0015),cyl(.0190,.078,(.021,0,.0465),'iron',Y,n=28),cyl(.0205,.004,(.057,0,.0465),'iron',Y,n=28),cyl(.0180,.004,(.0605,0,.0465),'iron',Y,.0150,28),cyl(.0040,.004,(.0640,0,.0400),'steel',Y,n=12)]
p+=[cyl(.0197,.0022,(x,0,.0465),'oldred',Y,n=28) for x in(-.006,.018,.042)]
for i in range(10): a=2*pi*i/10; p.append(cyl(.0012,.003,(.0625,.0165*math.cos(a),.0465+.0165*math.sin(a)),'iron',Y,n=6))
p+=[cyl(.0065,.022,(.046,0,.0740),'iron',None,.0052,18),cyl(.0062,.016,(.046,0,.0920),'iron',None,.0125,18),cyl(.0125,.003,(.046,0,.1010),'iron',None,.0118,18),cyl(.0095,.001,(.046,0,.1028),'dark',n=16)]
bpy.ops.mesh.primitive_uv_sphere_add(segments=18,ring_count=10,radius=.0085,location=(0,0,0)); q=C.object; q.data.transform(Matrix.Translation((.014,0,.0660))); p.append(fin(q,['brass'])); p.append(cyl(.0085,.006,(.014,0,.0635),'brass',n=18))
p+=[box((.032,.046,.036),(-.043,0,.0440),'oldred',.0012),box((.002,.044,.030),(-.0275,0,.0760),'oldred',0),box((.002,.044,.030),(-.0585,0,.0760),'oldred',0),box((.044,.054,.0035),(-.043,0,.0925),'iron',.0014)]
for s in(-1,1): p+=[box((.0025,.0025,.032),(x,s*.0215,.0765),'oldred',0) for x in(-.0585,-.043,-.0275)]+[box((.0015,.012,.012),(-.0262,s*.0115,.0785),'dark',0),tube([(-.026,s*.0215,.0525),(.052,s*.0205,.0525)],.0008,'brass',4)]
p+=[box((.010,.040,.006),(.0600,0,.0240),'iron',.001)]
for i in range(9):   # the row of iron teeth
    y=(i-4)*.0052; q=box((.0030,.0036,.0215),(0,0,-.0108),'steel',.0008); 
    for v in q.data.vertices: f=-v.co.z/.0215; v.co.y*=1-.55*f; v.co.x*=1-.3*f
    q.data.transform(Matrix.Translation((.0655+.0052*(1-abs(i-4)/4),y,.0250))@Matrix.Rotation(-.52,4,'Y')); p.append(q)
p+=[cyl(.0105,.012,(.0600,0,.0735),'iron',Y,n=22),cyl(.0118,.002,(.0662,0,.0735),'brass',Y,n=22),box((.008,.006,.006),(.056,0,.0640),'iron',.001)]
b=group('EngineBody',p); b.parent=E
bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=1); q=C.object; q.data.transform(Matrix.Translation((.0660,0,.0735))@Matrix.Diagonal((.0035,.0092,.0092,1))); fin(q,['lamp']); q.name='Lamp'; q.parent=E; [setattr(f,'use_smooth',True) for f in q.data.polygons]
q=cyl(.0040,.0012,(.0692,0,.0735),'dark',Y,n=16); q.name='Pupil'; q.parent=E
for i,(x,r) in enumerate(((.036,.0165),(.004,.0165),(-.036,.0185))): wheel(f'EngineWheel{i}',r,.01,(x,0,r),E)
p=[box((.104,.036,.006),(.0026,0,.0290),'iron',.001),box((.100,.066,.005),(.0026,0,.0400),'iron',.001)]
for s in(-1,1): p+=[box((.1010,.0035,.0360),(.0026,s*.0335,.0600),'oldred',.0007),box((.0035,.0670,.0360),(.0026+s*.0490,0,.0600),'oldred',.0007)]+[box((.0040,.0015,.0390),(.0026+x,s*.0360,.0595),'iron',0) for x in(-.046,-.016,.016,.046)]
p+=[box((.094,.063,.002),(.0026,0,.0440),'dark',.0)]; fr=p; p=[box((.094,.063,.028),(.0026,0,.0580),'dark',.0)]
r=np.random.default_rng(4)
for i in range(46): q=box((.012,.012,.010),(0,0,0),'coal',.002,None,1); q.data.transform(Matrix.Translation((.0026+r.uniform(-.042,.042),r.uniform(-.027,.027),.0725))@Matrix.Rotation(r.uniform(0,3),4,Vector((r.random(),r.random(),1)))@Matrix.Scale(r.uniform(.5,1),4)); p.append(q)
co=group('Coal',p); co.parent=K; p=fr
p+=[tube([(.054,0,.026),(.064,0,.026),(.068,0,.030)],.0014,'iron',4),box((.010,.004,.004),(-.054,0,.026),'iron',0)]
b=group('CarriageBody',p); b.parent=K
for i,x in enumerate((.028,-.024)): wheel(f'CarriageWheel{i}',.0165,.01,(x,0,.0165),K)
done('train15')
