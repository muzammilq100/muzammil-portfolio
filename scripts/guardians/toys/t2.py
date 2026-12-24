import bpy,json,math,numpy as np
from mathutils import Matrix,Vector
def sel(obs): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active=obs[0]
# ---- the train
bpy.ops.wm.open_mainfile(filepath='train_parts.blend'); D=bpy.data
AX={'Engine':[(.039,.015,.0162),(.007,.015,.0162),(-.034,.018,.0185)],'Carriage':[(.026,.015,.0162),(-.022,.015,.0162)]}
top=[]
for k,ax in AX.items():
    ps=[o for o in D.objects if o.type=='MESH' and o.name.startswith(k)]; G={i:[] for i in range(len(ax))}; body=[]
    for o in ps:
        a=np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); a=a.reshape(-1,3); mn={o.data.materials[f.material_index].name for f in o.data.polygons}; done=False; ay=abs(a[:,1]-(.0 if k=='Engine' else .0035))
        if not (mn&{'plastic_black','plastic_blue'}) and ay.min()>.022:
            for i,(x,z,r) in enumerate(ax):
                if np.hypot(a[:,0]-x,a[:,2]-z).max()<r: G[i].append(o); done=True; break
        if not done: body.append(o)
    root=D.objects.new(k,None); bpy.context.scene.collection.objects.link(root); top.append(root)
    for nm,obs,tg,org in [(k+'Body',body,16000 if k=='Engine' else 9000,(0,0,0))]+[(f'{k}Wheel{i}',G[i],2600,(ax[i][0],0,ax[i][1])) for i in G]:
        sel(obs); bpy.ops.object.join(); o=bpy.context.object; o.name=nm; n=len(o.data.polygons); m=o.modifiers.new('d','DECIMATE'); m.ratio=min(1,tg/n); bpy.ops.object.modifier_apply(modifier='d'); o.data.transform(Matrix.Translation(-Vector(org))); o.location=org; o.parent=root; print(nm,n,'->',len(o.data.polygons)); [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.data.set_sharp_from_angle(angle=.7)
sel(top+[c for t in top for c in t.children]); bpy.ops.export_scene.gltf(filepath='web/train.glb',use_selection=True,export_animations=False)
# ---- the book
bpy.ops.wm.read_factory_settings(use_empty=True); D=bpy.data; J=json.load(open('book.json')); i=D.images.load('/home/claude/w/toys/book.png'); m=D.materials.new('book'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=i; nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.85; m.use_backface_culling=False
def ob(name,vs,fs,uv,loc=(0,0,0),par=None):
    me=D.meshes.new(name); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap'); q=0
    for f,u in zip(me.polygons,uv):
        for li,x in zip(f.loop_indices,u): l.data[li].uv=x
    me.materials.append(m); o=D.objects.new(name,me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.parent=par; return o
def at(n,u,v): a=J[n]; return (a[0]+(a[2]-a[0])*u,a[1]+(a[3]-a[1])*v)
V=[];F=[];U=[]
def quad(p,uv): k=len(V); V.extend(p); F.append((k,k+1,k+2,k+3)); U.append(uv)
W,H=.17,.225; N=14
cz=lambda u:.016+.012*math.sin(min(1,u*1.35)*math.pi)**.8*(1-u*.5)-.004*u if u>0 else .010
for sgn,nm in((-1,'pageL'),(1,'pageR')):
    for k in range(N):
        a,b_=k/N,(k+1)/N; xa,xb=sgn*W*a,sgn*W*b_; ua,ub=(1-a,1-b_) if sgn<0 else (a,b_); za,zb=cz(a),cz(b_)
        p=[(xa,-H/2,za),(xb,-H/2,zb),(xb,H/2,zb),(xa,H/2,za)]; uv=[at(nm,ua,0),at(nm,ub,0),at(nm,ub,1),at(nm,ua,1)]
        if sgn<0: p=p[::-1]; uv=uv[::-1]
        quad(p,uv)
        for y in(-H/2,H/2):   # the edges of the leaves
            p=[(xa,y,.004),(xb,y,.004),(xb,y,zb),(xa,y,za)]; uv=[at(nm,.3,.002),at(nm,.6,.002),at(nm,.6,.03),at(nm,.3,.03)]
            if (y>0)!=(sgn<0): p=p[::-1]; uv=uv[::-1]
            quad(p,uv)
    x=sgn*W; p=[(x,-H/2,.004),(x,H/2,.004),(x,H/2,cz(1)),(x,-H/2,cz(1))]; quad(p if sgn>0 else p[::-1],[at(nm,.3,.002),at(nm,.6,.002),at(nm,.6,.03),at(nm,.3,.03)])
def box(x0,x1,y0,y1,z0,z1):
    c=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]; quad([(x,y,z1) for x,y in c],[at('cover',u,v) for u,v in((0,0),(1,0),(1,1),(0,1))]); quad([(x,y,z0) for x,y in c[::-1]],[at('cover',u,v) for u,v in((0,0),(1,0),(1,1),(0,1))])
    for a in range(4): p,q=c[a],c[(a+1)%4]; quad([(*p,z0),(*q,z0),(*q,z1),(*p,z1)],[at('cover',u,v) for u,v in((.4,.4),(.6,.4),(.6,.45),(.4,.45))])
box(-W-.007,-.004,-H/2-.006,H/2+.006,0,.004); box(.004,W+.007,-H/2-.006,H/2+.006,0,.004); box(-.004,.004,-H/2-.006,H/2+.006,-.0005,.0035)
B=ob('Book',V,F,U)
for n,w,x,y,z in(('forest',.300,0,.078,.014),('tree',.120,.085,.030,.018),('bear',.150,-.020,-.012,.017),('lying',.200,-.030,-.066,.017)):
    a=J[n]; h=w*a[5]/a[4]; ob('Pop'+n.capitalize(),[(-w/2,0,0),(w/2,0,0),(w/2,0,h),(-w/2,0,h)],[(0,1,2,3)],[[at(n,0,0),at(n,1,0),at(n,1,1),at(n,0,1)]],(x,y,z),B); print(n,round(h,3))
sel([o for o in D.objects]); bpy.ops.export_scene.gltf(filepath='web/book.glb',use_selection=True,export_animations=False)
