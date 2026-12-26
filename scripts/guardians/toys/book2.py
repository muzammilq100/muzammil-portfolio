"""the storybook with three openings: covers that close, two leaves that turn, figures that stand up"""
import bpy,json,math; D=bpy.data; from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True); J=json.load(open('book.json')); i=D.images.load('/home/claude/w/toys/book.png'); m=D.materials.new('book'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=i; nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.85; m.use_backface_culling=False
W,H=.17,.225; N=14; Z=.0165; I=lambda x:x
def at(n,u,v): a=J[n]; return (a[0]+(a[2]-a[0])*u,a[1]+(a[3]-a[1])*v)
class M_:
    def __init__(s): s.V=[];s.F=[];s.U=[]
    def quad(s,p,uv,flip=False):
        if flip: p=p[::-1]; uv=uv[::-1]
        k=len(s.V); s.V.extend(p); s.F.append((k,k+1,k+2,k+3)); s.U.append(uv)
    def ob(s,name,par=None,loc=(0,0,0)):
        me=D.meshes.new(name); me.from_pydata([tuple(a-b for a,b in zip(v,loc)) for v in s.V],[],s.F); l=me.uv_layers.new(name='UVMap')
        for f,u in zip(me.polygons,s.U):
            for li,x in zip(f.loop_indices,u): l.data[li].uv=x
        me.materials.append(m); o=D.objects.new(name,me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.parent=par
        for p in me.polygons: p.use_smooth=name.startswith('Leaf')
        return o
cz=lambda u:.016+.012*math.sin(min(1,u*1.35)*math.pi)**.8*(1-u*.5)-.004*u if u>0 else .010
root=D.objects.new('Book',None); bpy.context.scene.collection.objects.link(root)
for sgn,nm,name in((-1,'pageL','Left'),(1,'pageR','Right')):
    B=M_()
    for k in range(N):
        a,b_=k/N,(k+1)/N; xa,xb=sgn*W*a,sgn*W*b_; ua,ub=(1-a,1-b_) if sgn<0 else (a,b_); za,zb=cz(a),cz(b_)
        B.quad([(xa,-H/2,za),(xb,-H/2,zb),(xb,H/2,zb),(xa,H/2,za)],[at(nm,ua,0),at(nm,ub,0),at(nm,ub,1),at(nm,ua,1)],sgn<0)
        for y in(-H/2,H/2): B.quad([(xa,y,.004),(xb,y,.004),(xb,y,zb),(xa,y,za)],[at('pageL',.3,.002),at('pageL',.6,.002),at('pageL',.6,.03),at('pageL',.3,.03)],(y>0)!=(sgn<0))
    x=sgn*W; B.quad([(x,-H/2,.004),(x,H/2,.004),(x,H/2,cz(1)),(x,-H/2,cz(1))],[at('pageL',.3,.002),at('pageL',.6,.002),at('pageL',.6,.03),at('pageL',.3,.03)],sgn<0)
    x0,x1=sorted((sgn*.003,sgn*(W+.007))); y0,y1=-H/2-.006,H/2+.006; c=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]; full=((0,0),(1,0),(1,1),(0,1)); B.quad([(x,y,.004) for x,y in c],[at('cover',.3+.4*u,.3+.4*v) for u,v in full]); un=[(x,y,0) for x,y in c[::-1]]; art='front' if name=='Left' else 'cover'
    B.quad(un,[at(art,1-u if art=='front' else u,v) for u,v in full[::-1]])   # seen when the book is shut
    for a in range(4): p,q=c[a],c[(a+1)%4]; B.quad([(*p,0),(*q,0),(*q,.004),(*p,.004)],[at('cover',u,v) for u,v in((.4,.4),(.6,.4),(.6,.45),(.4,.45))])
    B.ob(name,root,(0,0,Z) if name=='Left' else (0,0,0))
# the back of the binding, in three strips: it is folded by the page itself
S_=M_(); y0,y1=-H/2-.006,H/2+.006
S_.quad([(-.5,y0,0),(.5,y0,0),(.5,y1,0),(-.5,y1,0)],[at('cover',u,v) for u,v in((.35,.3),(.65,.3),(.65,.7),(.35,.7))]); S_.ob('Spine',root)
for name,fr,bk in(('LeafA','pageR','pageL2'),('LeafB','pageR','pageL3')):
    B=M_(); n=16; w=W*.985; e=.00035
    for k in range(n):
        a,b_=k/n,(k+1)/n; B.quad([(w*a,-H/2*.985,e),(w*b_,-H/2*.985,e),(w*b_,H/2*.985,e),(w*a,H/2*.985,e)],[at(fr,a,0),at(fr,b_,0),at(fr,b_,1),at(fr,a,1)]); B.quad([(w*a,-H/2*.985,-e),(w*b_,-H/2*.985,-e),(w*b_,H/2*.985,-e),(w*a,H/2*.985,-e)],[at(bk,1-a,0),at(bk,1-b_,0),at(bk,1-b_,1),at(bk,1-a,1)],True)
    B.ob(name,root,(0,0,0))
for name,n,w,x,y,z in(('Pop1Forest','forest',.300,0,.078,.014),('Pop1Walk','walk',.150,.012,-.010,.017),('Pop2Tree','scream',.112,.074,.016,.018),('Pop2Bear','bear',.165,-.078,-.018,.017),('Pop3Bear','fed',.150,.066,.030,.017),('Pop3Lying','lying',.190,-.052,-.058,.017)):
    a=J[n]; h=w*a[5]/a[4]; B=M_(); B.quad([(-w/2,0,0),(w/2,0,0),(w/2,0,h),(-w/2,0,h)],[at(n,0,0),at(n,1,0),at(n,1,1),at(n,0,1)]); o=B.ob(name,root); o.location=(x,y,z); print('B',name,round(h,3))
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath='web/book.glb',use_selection=True,export_animations=False)
