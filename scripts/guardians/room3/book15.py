"""The storybook at fifteen: open for good; a wood, a bear in jointed pieces, a girl lying still -> web/raw/book15.glb"""
exec(open('/home/claude/w/room3/kit.py').read()); import json
J=json.load(open('/home/claude/w/room3/book15.json')); m=bpy.data.materials.new('book15'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load('/home/claude/w/room3/book15.png'); nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.9; M['bk']=m
W,H=.170,.226; at=lambda n,u,v:(J[n][0]+(J[n][2]-J[n][0])*u,J[n][1]+(J[n][3]-J[n][1])*v)
def mesh(n,Q,par,loc=(0,0,0)):
    V=[];F=[];U=[]
    for p,u in Q: k=len(V); V+=p; F.append((k,k+1,k+2,k+3)); U+=u
    me=bpy.data.meshes.new(n); me.from_pydata(V,[],F); l=me.uv_layers.new(name='UVMap'); [setattr(l.data[i],'uv',u) for i,u in enumerate(U)]; me.materials.append(m); o=bpy.data.objects.new(n,me); C.scene.collection.objects.link(o); o.location=loc; o.parent=par; return o
root=bpy.data.objects.new('Book15',None); C.scene.collection.objects.link(root)
cz=lambda u:.020+.013*math.sin(min(1,u*1.35)*pi)**.8*(1-u*.5)-.004*u if u>0 else .012
Q=[]; N=14; e=('pageL',[(.3,.002),(.6,.002),(.6,.03),(.3,.03)])
for sg,nm in((-1,'pageL'),(1,'pageR')):
    for k in range(N):
        a,c=k/N,(k+1)/N; p=[(sg*W*a,-H/2,cz(a)),(sg*W*c,-H/2,cz(c)),(sg*W*c,H/2,cz(c)),(sg*W*a,H/2,cz(a))]; u=[at(nm,(1-a) if sg<0 else a,0),at(nm,(1-c) if sg<0 else c,0),at(nm,(1-c) if sg<0 else c,1),at(nm,(1-a) if sg<0 else a,1)]; Q.append((p[::sg],u[::sg]))
        for y in(-H/2,H/2): Q.append(([(sg*W*a,y,.004),(sg*W*c,y,.004),(sg*W*c,y,cz(c)),(sg*W*a,y,cz(a))],[at(e[0],*x) for x in e[1]]))
    x=sg*W; Q.append(([(x,-H/2,.004),(x,H/2,.004),(x,H/2,cz(1)),(x,-H/2,cz(1))],[at(e[0],*x_) for x_ in e[1]]))
c=[(.35,.3),(.65,.3),(.65,.7),(.35,.7)]; X=W+.008; Yb=H/2+.007
for z,o_ in((.004,1),(0,-1)): Q.append(([(-X,-Yb,z),(X,-Yb,z),(X,Yb,z),(-X,Yb,z)][::o_],[at('cover',*x) for x in c][::o_]))
for a,d in(((-X,-Yb),(X,-Yb)),((X,-Yb),(X,Yb)),((X,Yb),(-X,Yb)),((-X,Yb),(-X,-Yb))): Q.append(([(*a,0),(*d,0),(*d,.004),(*a,.004)],[at('cover',*x) for x in c]))
mesh('Book15Pages',Q,root)
def pop(n,art,w,par,loc,org=(.5,0),y=0):   # org: where on the picture its hinge is
    h=w*J[art][5]/J[art][4]; x0,z0=-org[0]*w,-org[1]*h; return mesh(n,[([(x0,y,z0),(x0+w,y,z0),(x0+w,y,z0+h),(x0,y,z0+h)],[at(art,0,0),at(art,1,0),at(art,1,1),at(art,0,1)])],par,loc)
pop('Wood','wood',.300,root,(0,.082,.018)); B=pop('Bear','body',.118,root,(.0,.030,.020))
pop('BearHead','head',.112,B,(0,-.0040,.140),(.5,.16)); Hd=bpy.data.objects['BearHead']; k=.112/760; u0,u1=.20,.80; zz=100*k; mesh('BearEyes',[([(-.112*(.5-u0),0,-zz),(.112*(u1-.5),0,-zz),(.112*(u1-.5),0,zz),(-.112*(.5-u0),0,zz)],[at('eyes',u0,0),at('eyes',u1,0),at('eyes',u1,1),at('eyes',u0,1)])],Hd,(0,.0016,(700-335)*k-.16*700*k))
pop('BearArmL','arm',.046,B,(.044,-.0025,.118),(.5,.885)); pop('BearArmR','arm',.046,B,(-.044,-.0025,.118),(.5,.885)); pop('Girl','girl',.190,root,(-.010,-.048,.024))
done('book15')
