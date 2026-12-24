import bpy,bmesh,math,random,numpy as np
from mathutils import Vector,Matrix,Euler
RND=random.Random(5); T='/home/claude/w/room/tex/'
M={}; SC={}
def img(f,nc=False):
    i=bpy.data.images.load(T+f,check_existing=True)
    if nc: i.colorspace_settings.name='Non-Color'
    return i
def mat(name,col=None,tex=None,nrm=None,rgh=None,rough=.5,scale=1.0,ns=1.0,alpha=False,tint=None,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough
    if col: b.inputs['Base Color'].default_value=(*col,1)
    if tex:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(tex); nt.links.new(t.outputs[0],b.inputs['Base Color'])
        if alpha: nt.links.new(t.outputs[1],b.inputs['Alpha'])
    if nrm: t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(nrm,True); n=nt.nodes.new('ShaderNodeNormalMap'); n.inputs[0].default_value=ns; nt.links.new(t.outputs[0],n.inputs[1]); nt.links.new(n.outputs[0],b.inputs['Normal'])
    if rgh: t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(rgh,True); nt.links.new(t.outputs[0],b.inputs['Roughness'])
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    M[name]=m; SC[name]=scale; return m
def link(me,name,mt,smooth=True):
    for p in me.polygons: p.use_smooth=smooth
    if mt: me.materials.append(M[mt])
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def boxuv(bm,sc,size=None,off=None,grain=None,col=None):
    uv=bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap'); off=off or (RND.random(),RND.random()); g=grain if grain is not None else (max(range(3),key=lambda i:size[i]) if size else 2)
    for f in bm.faces:
        n=f.normal; ax=max(range(3),key=lambda i:abs(n[i])); o=[i for i in range(3) if i!=ax]; v=g if g in o else o[1]; u=o[0] if o[1]==v else o[1]
        for l in f.loops:
            c=l.vert.co
            if col is None: l[uv].uv=(c[u]/sc+off[0],c[v]/sc+off[1])
            else: l[uv].uv=((col+.5+max(-.46,min(.46,c[u]/size[u]*.92)) if size else 0)/8,c[v]/sc+off[1])
def B(name,size,loc,mt,bev=.004,rot=(0,0,0),grain=None,col=None,seg=2,off=None):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=size,verts=bm.verts)
    bev=min(bev,min(size)*.45)
    if bev>0: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,profile=.6,affect='EDGES')
    bm.normal_update(); boxuv(bm,SC[mt],size,off,grain,col); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(me,name,mt,False); o.location=loc; o.rotation_euler=rot; return o
def lathe(name,prof,loc,mt,seg=28,rot=(0,0,0),smooth=True,us=1,vs=None):
    P=[(max(r,1e-5),z) for r,z in prof]; vs_=[];fs=[];uv=[]; L=[0]
    for a,b in zip(P,P[1:]): L.append(L[-1]+math.hypot(b[0]-a[0],b[1]-a[1]))
    for r,z in P:
        for i in range(seg): a=2*math.pi*i/seg; vs_.append((r*math.cos(a),r*math.sin(a),z))
    sc=SC[mt]; mr=max(p[0] for p in P)
    for j in range(len(P)-1):
        for i in range(seg): fs.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i)); u0,u1=(i/seg*us*2*math.pi*mr/sc,(i+1)/seg*us*2*math.pi*mr/sc); uv+=[(u0,L[j]/sc),(u1,L[j]/sc),(u1,L[j+1]/sc),(u0,L[j+1]/sc)]
    me=bpy.data.meshes.new(name); me.from_pydata(vs_,[],fs); l=me.uv_layers.new(name='UVMap')
    for i,q in enumerate(uv): l.data[i].uv=q
    o=link(me,name,mt); o.location=loc; o.rotation_euler=rot; sharp(o); return o
def sharp(o,ang=50):
    bm=bmesh.new(); bm.from_mesh(o.data)
    for e in bm.edges:
        if len(e.link_faces)==2 and e.calc_face_angle(0)>math.radians(ang): e.smooth=False
    bm.to_mesh(o.data); bm.free()
def tube(name,pts,r,mt,sides=10,cap=True):
    pts=[Vector(p) for p in pts]; n=len(pts); tg=[(pts[min(i+1,n-1)]-pts[max(i-1,0)]).normalized() for i in range(n)]; a=Vector((0,0,1)); x=tg[0].cross(a); x=x.normalized() if x.length>1e-3 else Vector((1,0,0)); vs=[];fs=[];L=0;uv=[]; Ls=[0]
    for i in range(1,n): Ls.append(Ls[-1]+(pts[i]-pts[i-1]).length)
    rf=r if callable(r) else (lambda t:r)
    for i,p in enumerate(pts):
        x=(x-tg[i]*x.dot(tg[i])).normalized(); y=tg[i].cross(x); rr=rf(i/(n-1))
        for k in range(sides): q=2*math.pi*k/sides; vs.append(p+x*(math.cos(q)*rr)+y*(math.sin(q)*rr))
    for i in range(n-1):
        for k in range(sides): fs.append((i*sides+k,i*sides+(k+1)%sides,(i+1)*sides+(k+1)%sides,(i+1)*sides+k)); uv+=[(k/sides*.2,Ls[i]/SC[mt]),((k+1)/sides*.2,Ls[i]/SC[mt]),((k+1)/sides*.2,Ls[i+1]/SC[mt]),(k/sides*.2,Ls[i+1]/SC[mt])]
    if cap: fs+=[tuple(range(sides))[::-1],tuple((n-1)*sides+k for k in range(sides))]; uv+=[(0,0)]*(2*sides)
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
    for i,q in enumerate(uv): l.data[i].uv=q
    return link(me,name,mt)
def sheet(name,fn,nu,nv,mt,uvs=(1,1),two=False):
    vs=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)]; fs=[];uv=[]
    for j in range(nv):
        for i in range(nu): a=j*(nu+1)+i; fs.append((a,a+1,a+nu+2,a+nu+1)); uv+=[(x/nu*uvs[0],y/nv*uvs[1]) for x,y in((i,j),(i+1,j),(i+1,j+1),(i,j+1))]
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in vs],[],fs); l=me.uv_layers.new(name='UVMap')
    for i,q in enumerate(uv): l.data[i].uv=q
    return link(me,name,mt)
def prism(name,poly,d,loc,mt,rot=(0,0,0),bev=.003,grain=0):
    """a flat outline (x,z) cut from board of thickness d along y"""
    bm=bmesh.new(); vs=[bm.verts.new((x,-d/2,z)) for x,z in poly]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,d,0)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if bev: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>1.2],offset=bev,segments=2,affect='EDGES',clamp_overlap=True)
    bm.normal_update(); boxuv(bm,SC[mt],None,None,grain); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(me,name,mt,False); o.location=loc; o.rotation_euler=rot; return o
def mould(name,prof,a,b,out,mt):
    """a moulding: profile (out,up) run from a to b"""
    a,b,out=Vector(a),Vector(b),Vector(out); vs=[];fs=[];uv=[]; n=len(prof); L=(b-a).length/SC[mt]
    for p in (a,b): vs+=[p+out*x+Vector((0,0,z)) for x,z in prof]
    d=0
    for i in range(n-1): e=math.hypot(prof[i+1][0]-prof[i][0],prof[i+1][1]-prof[i][1])/SC[mt]; fs.append((i,i+1,n+i+1,n+i)); uv+=[(d,0),(d+e,0),(d+e,L),(d,L)]; d+=e
    fs+=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]; uv+=[(0,0)]*(2*n); me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
    for i,q in enumerate(uv): l.data[i].uv=q
    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return link(me,name,mt,False)
def join(obs,name,origin=None):
    obs=[o for o in obs if o]; bpy.context.view_layer.update()
    for o in obs: 
        o.data.transform(o.matrix_world); o.matrix_world=Matrix()
    with bpy.context.temp_override(active_object=obs[0],selected_editable_objects=obs,selected_objects=obs): bpy.ops.object.join()
    o=obs[0]; o.name=name
    if origin is not None: o.data.transform(Matrix.Translation(-Vector(origin))); o.location=origin
    return o
def place(o,loc,rz=0): o.matrix_world=Matrix.Translation(loc)@Matrix.Rotation(rz,4,'Z')@o.matrix_world; return o
def text(s,size,loc,rot,mt,ext=.0008):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.extrude=ext; o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); 
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    q=link(me,'text',mt,False); q.location=loc; q.rotation_euler=rot; return q
