"""things for scene two: melted candles 1 and 5, charcoal, sketchbook, an old computer, books, what the train carries -> web/raw/props2.glb"""
import bpy,bmesh,math,numpy as np; from mathutils import Vector,Matrix,noise; pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True); C=bpy.context
def mat(n,c,r=.5,m=0.):
    a=bpy.data.materials.new(n); a.use_nodes=True; b=a.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; return a
M={n:mat(n,*v) for n,v in dict(coal=((.012,.012,.013),.85),wax=((.78,.62,.52),.32),wax2=((.62,.05,.06),.32),wick=((.01,.01,.01),.9),beige=((.50,.45,.34),.55),beige2=((.36,.32,.24),.6),black=((.012,.012,.014),.5),key=((.60,.55,.44),.5),paper2=((.74,.69,.58),.9),cover=((.02,.02,.024),.6),tin=((.35,.34,.32),.35,1.),b1=((.16,.03,.03),.6),b2=((.03,.06,.09),.6),b3=((.10,.09,.05),.6),b4=((.30,.24,.15),.7),screen=((.02,.03,.04),.2),page=((.74,.69,.58),.9),wood2=((.20,.11,.05),.5)).items()}
def fin(ob,ms): 
    for m in ms: ob.data.materials.append(M[m])
    return ob
def box(s,p,m,b=.004,rot=None,seg=2):
    bpy.ops.mesh.primitive_cube_add(size=1); o=C.object; o.data.transform(Matrix.Diagonal((*s,1)));
    if b: q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=seg; q.limit_method='ANGLE'; bpy.ops.object.modifier_apply(modifier='b')
    if rot: o.data.transform(Matrix.Rotation(rot[1],4,rot[0]))
    o.data.transform(Matrix.Translation(p)); return fin(o,[m])
def cyl(r,h,p,m,ax=None,r2=None,n=20):
    bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=h); o=C.object
    if ax: o.data.transform(Matrix.Rotation(ax[1],4,ax[0]))
    o.data.transform(Matrix.Translation(p)); return fin(o,[m])
def join(l,n,sm=35):
    [o.select_set(False) for o in bpy.data.objects]; [o.select_set(True) for o in l]; C.view_layer.objects.active=l[0]; bpy.ops.object.join(); o=C.object; o.name=n; o.data.name=n; [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.data.set_sharp_from_angle(angle=math.radians(sm)); return o
# ---- the birthday candles: a wax figure on a stick, burnt down from the top. They lie on their backs: x across, y up the figure, z thickness
import glob; F=[f for f in glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True) if 'DejaVuSans-Bold.ttf' in f or 'LiberationSans-Bold.ttf' in f][0]; font=bpy.data.fonts.load(F)
def candle(ch,seed):
    cu=bpy.data.curves.new('t','FONT'); cu.body=ch; cu.font=font; cu.size=.30 if ch=='1' else .33; cu.extrude=.019; cu.bevel_depth=.010; cu.bevel_resolution=3; cu.align_x='CENTER'; t=bpy.data.objects.new('t',cu); C.scene.collection.objects.link(t); C.view_layer.objects.active=t; [o.select_set(o==t) for o in bpy.data.objects]; bpy.ops.object.convert(target='MESH'); t=C.object; H=max(v.co.y for v in t.data.vertices); parts=[t]; r=np.random.default_rng(seed); top=[v.co for v in t.data.vertices if v.co.y>H*.93]; x0,x1=min(v.x for v in top),max(v.x for v in top)
    for i in range(6 if ch=='1' else 4):   # wax that ran down and set
        x=r.uniform(x0,x1) if ch=='1' else x0+.012+r.uniform(0,.012)*(1 if i<2 else 0)+(x1-x0-.03)*(i>=2); L=r.uniform(.05,.13) if ch=='1' else r.uniform(.035,.050); z=r.choice([-1,1])*r.uniform(.016,.026)
        for k in range(9): f=k/8; bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.0105*(1-.25*f)+(.006 if k==8 else 0),location=(x+.004*math.sin(k),H*.965-L*f,z)); parts.append(C.object)
    for i in range(5 if ch=='1' else 4): bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=10,radius=r.uniform(.018,.028) if ch=='1' else r.uniform(.015,.021),location=(r.uniform(x0,x1),H*r.uniform(.93,.985),r.uniform(-.008,.008))); C.object.scale=(1.35,.7,1); parts.append(C.object)
    [o.select_set(True) for o in parts]; C.view_layer.objects.active=t; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); bpy.ops.object.join(); t=C.object
    q=t.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=.0042; bpy.ops.object.modifier_apply(modifier='r'); q=t.modifiers.new('s','SMOOTH'); q.iterations=5; bpy.ops.object.modifier_apply(modifier='s')
    for v in t.data.vertices:
        y=v.co.y/H; m=max(0,(y-.62)/.38); n=noise.noise(v.co*28)*.004*(.3+m); lean=.030*m**1.6*(1 if seed%2 else -1); v.co.x+=lean+noise.noise(v.co*12+Vector((3,0,0)))*.014*m; v.co.y-=(.045 if ch=='1' else .022)*H/.22*m**2*(.6+.8*abs(noise.noise(Vector((v.co.x*22,seed,0))))); v.co+=v.normal*n
    d=t.modifiers.new('d','DECIMATE'); d.ratio=min(1,5200/len(t.data.polygons)); bpy.ops.object.modifier_apply(modifier='d'); fin(t,['wax','wax2'])
    # a red edge, as such candles have: the faces that look sideways
    for p in t.data.polygons: p.material_index=1 if abs(p.normal.z)<.55 and p.center.y<H*.80 else 0
    ys=[v.co for v in t.data.vertices if v.co.y>H*.78]; tp=max(ys,key=lambda c:c.y); st=[cyl(.0062,.085,(0,-.040,0),'key',('X',pi/2)),cyl(.0030,.022,(tp.x,tp.y+.004,0),'wick',('X',pi/2),n=8)]
    o=join([t]+st,'Candle'+ch,60); mz=min(v.co.z for v in o.data.vertices); o.data.transform(Matrix.Translation((0,0,-mz))); return o
candle('1',3); candle('5',4)
# ---- charcoal: a stick (its length along x), worn at one end; and the ones in the tin
def stick(L,R,seed):
    bpy.ops.mesh.primitive_cylinder_add(vertices=12,radius=R,depth=L); o=C.object; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>L*.5],cuts=14); bm.to_mesh(o.data); bm.free()
    for v in o.data.vertices: f=v.co.z/L+.5; k=1+.10*noise.noise(Vector((seed,v.co.z*34,0)))+.07*noise.noise(v.co*160); k*=1-.45*max(0,(f-.90)/.10)**1.5; v.co.x=v.co.x*k+.0016*math.sin(v.co.z*30+seed); v.co.y*=k
    o.data.transform(Matrix.Rotation(pi/2,4,'Y')); return fin(o,['coal'])
join([stick(.135,.0105,1)],'Stick',50)
o=[]
for i,(x,y,a,L) in enumerate([(0,0,.2,.13),(.018,.030,.35,.10),(-.05,-.034,-.5,.085),(.07,-.02,1.2,.06)]): s=stick(L,.0088,5+i); s.data.transform(Matrix.Translation((x,y,.0092))@Matrix.Rotation(a,4,'Z')); o.append(s)
for i,(x,y,a) in enumerate([(-.03,.065,.05),(.02,.085,-.12)]):   # two pencils
    p=[cyl(.0075,.16,(0,0,0),'black',('Y',pi/2),n=6),cyl(.0075,.022,(.091,0,0),'wood2',('Y',pi/2),.0026,8),cyl(.0026,.010,(.105,0,0),'coal',('Y',pi/2),.0006,8)]; q=join(p,'p'); q.data.transform(Matrix.Translation((x,y,.0076))@Matrix.Rotation(a,4,'Z')); o.append(q)
join(o,'Sticks',50)
# ---- sketchbook, open: black boards, thick paper, a wire back. Its middle at the origin, z up; the left page carries a drawing
def page(x0,x1,z,name,flip=1):
    n=10; v=[];f=[];uv=[]
    for i in range(n+1):
        u=i/n; x=x0+(x1-x0)*u; a=u if x1>x0 else u; zz=z+.010*math.sin(min(1,(1-u if x0<x1 and x1<=.001 else u)*1.25)*pi)**.8*.8
        for y in(-.142,.142): v.append((x,y,zz)); uv.append((u,0 if y<0 else 1))
    for i in range(n): f.append((2*i,2*i+2,2*i+3,2*i+1))
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); l=me.uv_layers.new(name='UVMap'); [setattr(l.data[li],'uv',uv[me.loops[li].vertex_index]) for li in range(len(me.loops))]; o=bpy.data.objects.new(name,me); C.scene.collection.objects.link(o); me.materials.append(M['page']); [setattr(p,'use_smooth',True) for p in me.polygons]; return o
bk=[box((.215,.300,.006),(s*.112,0,.003),'cover',.002) for s in(-1,1)]+[box((.205,.286,.012),(s*.109,0,.0115),'paper2',.002) for s in(-1,1)]
for i in range(18): 
    bpy.ops.mesh.primitive_torus_add(major_radius=.0105,minor_radius=.0012,major_segments=14,minor_segments=6); q=C.object; q.data.transform(Matrix.Translation((0,-.130+i*.0153,.013))@Matrix.Rotation(pi/2,4,'X')); bk.append(fin(q,['tin']))
join(bk,'Sketchbook'); a=page(-.211,-.007,.0180,'PageL'); b=page(.007,.211,.0180,'PageR'); [setattr(q,'parent',bpy.data.objects['Sketchbook']) for q in(a,b)]
# ---- the computer: grey-yellow case, a deep tube screen, keyboard and mouse. x to the right, -y to whoever sits there, z up
o=[box((.46,.42,.105),(0,.02,.0525),'beige',.010),box((.20,.006,.030),(.10,-.192,.070),'beige2',.002),box((.16,.004,.006),(.10,-.196,.070),'black',.001),box((.030,.006,.016),(-.17,-.192,.040),'beige2',.002),box((.10,.004,.050),(-.13,-.1915,.075),'beige2',.002)]
o+=[box((.17,.17,.030),(0,.03,.120),'beige2',.008)]
bm=bmesh.new()   # the case of the screen, narrowing to the back
def ring(y,w,h,zc,r=.03,n=6): 
    out=[]
    for cx,cz,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for k in range(n+1): a=math.radians(a0+90*k/n); out.append(bm.verts.new((cx*(w/2-r)+r*math.cos(a),y,zc+cz*(h/2-r)+r*math.sin(a))))
    return out
R=[ring(-.200,.435,.355,.315),ring(-.150,.445,.365,.315),ring(.02,.440,.360,.315),ring(.10,.36,.30,.305),ring(.21,.24,.20,.29)]
for a,b in zip(R,R[1:]): [bm.faces.new((a[i],a[(i+1)%len(a)],b[(i+1)%len(b)],b[i])) for i in range(len(a))]
bm.faces.new(R[-1]); inn=ring(-.200,.360,.275,.325,.018); dp=ring(-.186,.345,.260,.325,.016); [bm.faces.new((inn[i],inn[(i+1)%len(inn)],R[0][(i+1)%len(R[0])],R[0][i])) for i in range(len(inn))]; [bm.faces.new((dp[i],dp[(i+1)%len(dp)],inn[(i+1)%len(inn)],inn[i])) for i in range(len(dp))]
bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('crt'); bm.to_mesh(me); q=bpy.data.objects.new('crt',me); C.scene.collection.objects.link(q); fin(q,['beige']); o.append(q)
o+=[box((.020,.008,.010),(.165,-.203,.160),'beige2',.002),box((.24,.006,.004),(-.03,-.203,.160),'beige2',.001)]
o+=[box((.44,.150,.022),(0,-.330,.011),'beige',.006,('X',.05))]
for r_ in range(5):
    n=[15,14,14,13,7][r_]; w=.405/n
    for i in range(n):
        ww=w*.86; x=-.2025+w*(i+.5); 
        if r_==4: ww=[.03,.03,.16,.03,.03,.03,.03][i]; x=[-.185,-.150,-.045,.060,.095,.130,.180][i]
        o.append(box((ww,.0195,.012),(x,-.283-.0235*r_,.0275-.0012*r_),'key',.0022,None,1))
m_=cyl(.030,.024,(0,0,.012),'beige',None,.026,20); m_.data.transform(Matrix.Diagonal((.85,1.3,1,1))); m_.data.transform(Matrix.Translation((.275,-.33,0))); o+=[m_]
cs=[(.275+.012*math.sin(k*.5),-.29+k*.02,.004) for k in range(18)]; cu=bpy.data.curves.new('w','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.0028; sp=cu.splines.new('POLY'); sp.points.add(len(cs)-1); [setattr(p,'co',(*c,1)) for p,c in zip(sp.points,cs)]; w_=bpy.data.objects.new('w',cu); C.scene.collection.objects.link(w_); [x.select_set(x==w_) for x in bpy.data.objects]; C.view_layer.objects.active=w_; bpy.ops.object.convert(target='MESH'); o.append(fin(C.object,['beige2']))
join(o,'Computer')
n=12; v=[];uv=[];f=[]   # the glass, bulging
for j in range(n+1):
    for i in range(n+1): a,b=i/n*2-1,j/n*2-1; v.append((a*.174,-.186-.016*(1-(a*a+b*b)/2),.325+b*.131)); uv.append((i/n,j/n))
for j in range(n):
    for i in range(n): k=j*(n+1)+i; f.append((k,k+1,k+n+2,k+n+1))
me=bpy.data.meshes.new('Screen'); me.from_pydata(v,[],f); l=me.uv_layers.new(name='UVMap'); [setattr(l.data[li],'uv',uv[me.loops[li].vertex_index]) for li in range(len(me.loops))]; s=bpy.data.objects.new('Screen',me); C.scene.collection.objects.link(s); me.materials.append(M['screen']); [setattr(p,'use_smooth',True) for p in me.polygons]; s.parent=bpy.data.objects['Computer']
# ---- school books: a pile, and one lying open on its face
o=[]; z=0; r=np.random.default_rng(8)
for i,(w,d,h,c) in enumerate([(.30,.22,.045,'b2'),(.28,.21,.030,'b1'),(.26,.19,.052,'b3'),(.23,.17,.026,'b4'),(.24,.165,.034,'b2')]):
    a=r.uniform(-.22,.22); p=[box((w,d,.005),(0,0,z+.0025),c,.002),box((w,d,.005),(0,0,z+h-.0025),c,.002),box((.006,d,h),(-w/2+.003,0,z+h/2),c,.002),box((w-.014,d-.014,h-.010),(.003,0,z+h/2),'paper2',.001)]; q=join(p,'q'); q.data.transform(Matrix.Translation((r.uniform(-.012,.012),r.uniform(-.012,.012),0))@Matrix.Rotation(a,4,'Z')); o.append(q); z+=h
join(o,'Books')
# ---- what the train carries: a folded list, a page of homework
def card(n,w,h,fold):
    v=[(-w/2,-h/2,0),(w/2,-h/2,0),(-w/2,0,fold),(w/2,0,fold),(-w/2,h/2,0),(w/2,h/2,0)]; me=bpy.data.meshes.new(n); me.from_pydata(v,[],[(0,1,3,2),(2,3,5,4)]); l=me.uv_layers.new(name='UVMap'); [setattr(l.data[li],'uv',((v[me.loops[li].vertex_index][0]/w+.5),(v[me.loops[li].vertex_index][1]/h+.5))) for li in range(len(me.loops))]; o=bpy.data.objects.new(n,me); C.scene.collection.objects.link(o); me.materials.append(M['page']); return o
card('List',.050,.085,.012); card('Homework',.060,.080,.008)
for ob in bpy.data.objects:
    if ob.type=='MESH': ob.data.calc_loop_triangles(); P=[ob.matrix_world@v.co for v in ob.data.vertices]; print(ob.name,len(ob.data.loop_triangles),[round(min(p[i] for p in P),3) for i in range(3)],[round(max(p[i] for p in P),3) for i in range(3)])
bpy.ops.export_scene.gltf(filepath='/home/claude/w/web/raw/props2.glb',export_format='GLB',export_apply=True,export_yup=True)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/room2/props2.blend')
