import sys; sys.path.insert(0,'/home/claude/w/room'); import lib; from lib import *; lib.T='/home/claude/w/toys/'
from mathutils.bvhtree import BVHTree
pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
def plastic(n,c,**k): return mat(n,c,rgh='scuff.png',scale=.9,Coat_Weight=.35,Coat_Roughness=.10,Subsurface_Weight=.10,Subsurface_Scale=.03,**k)
plastic('pink',(.74,.085,.235)); plastic('yellow',(.83,.50,.035)); plastic('cream',(.84,.77,.62)); plastic('red',(.56,.022,.022)); plastic('blue',(.03,.12,.36))
mat('skin',tex='drumskin.png',rough=.45,Coat_Weight=.25); mat('shell',tex='drumshell.png',rough=.32,Coat_Weight=.4); mat('eye',tex='eye.png',rough=.08,Coat_Weight=1); mat('brass',(.78,.52,.20),rough=.28,Metallic=1); mat('black',(.012,.010,.012),rough=.6); mat('steel',(.55,.55,.56),rough=.3,Metallic=1); mat('mouth',(.20,.012,.02),rough=.5); mat('blush',(.80,.05,.10),rough=.35)
PART={}   # object -> bone
def put(o,bone): PART[o.name]=bone; return o
def ell(c,r,rot=(0,0,0),m='pink'):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=36,v_segments=22,radius=1); me=bpy.data.meshes.new('e'); bm.to_mesh(me); bm.free(); o=link(me,'e',m); o.matrix_world=Matrix.Translation(c)@Euler(rot).to_matrix().to_4x4()@Matrix.Diagonal((*r,1)); return o
def spl(K,n):
    K=[Vector(k) for k in K]; K=[K[0]*2-K[1]]+K+[K[-1]*2-K[-2]]; o=[]
    for i in range(n):
        t=i/(n-1)*(len(K)-3); a=min(int(t),len(K)-4); u=t-a; p0,p1,p2,p3=K[a:a+4]; o.append(.5*((2*p1)+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u**3))
    return o
def fuse(obs,name,m,vox,smooth=8,target=16000):
    j=join(obs,name); r=j.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; s=j.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=smooth; dg=bpy.context.evaluated_depsgraph_get(); n=len(j.evaluated_get(dg).data.polygons); d=j.modifiers.new('d','DECIMATE'); d.ratio=min(1,target/(n*2)); dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(j.evaluated_get(dg)); j.modifiers.clear(); j.data=me; me.materials.clear(); me.materials.append(M[m])
    for p in me.polygons: p.use_smooth=True; p.material_index=0
    boxmap(j); return j
def boxmap(o,sc=.9):
    me=o.data; uv=me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        ax=max(range(3),key=lambda i:abs(p.normal[i])); a=[i for i in range(3) if i!=ax]
        for li in p.loop_indices: c=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(c[a[0]]/sc,c[a[1]]/sc)
# ---------- head, with the trunk lifted as if about to trumpet
HC=Vector((0,-.02,1.40)); TK=[(0,-.28,1.315),(0,-.47,1.235),(.006,-.655,1.225),(.022,-.795,1.315),(.045,-.850,1.465),(.070,-.835,1.610)]; tk=spl(TK,60)
trunk=tube('t',tk,lambda t:(.128*(1-t)**.8+.066)*(1+.018*math.sin(t*58)*min(1,t*4)*(t<.93))+(.014*math.exp(-((t-1)/.05)**2)),'pink',30)
FACE=lambda:[ell(HC,(.425,.40,.385)),ell((0,-.10,1.28),(.375,.345,.255)),ell((.215,-.265,1.245),(.150,.135,.125)),ell((-.215,-.265,1.245),(.150,.135,.125)),ell((0,-.255,1.115),(.135,.125,.075)),ell((0,.02,1.62),(.30,.29,.19))]
fc=fuse(FACE(),'FaceOnly','pink',.0115,7,30000); bv=BVHTree.FromObject(fc,bpy.context.evaluated_depsgraph_get()); bpy.data.objects.remove(fc)
head=fuse(FACE()+[trunk],'Head','pink',.0115,7,22000); put(head,'head')
def on(x,z,off=0,y0=-1.6,ox=0):
    h=bv.ray_cast(Vector((x,y0,z)),Vector((ox,1,0)).normalized()); return (h[0]+h[1]*off,h[1]) if h[0] else (None,None)
# cream trunk tip and nostrils
d=(tk[-1]-tk[-4]).normalized(); q=d.to_track_quat('Z','Y').to_euler()
tip=lathe('TrunkTip',[(.074,-.050),(.0790,-.044),(.0790,.004),(.068,.018),(.044,.022),(.026,.015),(0,.013)],tk[-1],'cream',32,q); put(tip,'trunk4')
for s in (-1,1): put(ell(tk[-1]+d*.018+Vector((s*.026,0,0)),(.011,.016,.009),q,'mouth'),'trunk4')
# eyes: real balls in sockets, so they can turn to look
EY=[]
for s,n in ((1,'L'),(-1,'R')):
    p,nr=on(s*.196,1.470); c=p-nr*.055+Vector((0,.0,0)); e=ell((0,0,0),(.108,.108,.118),(0,0,0),'eye'); e.name='Eye.'+n; e.data.transform(e.matrix_world); e.matrix_world=Matrix.Identity(4); uv=e.data.uv_layers.get('UVMap') or e.data.uv_layers.new(name='UVMap')
    for l in e.data.loops: v=e.data.vertices[l.vertex_index].co; uv.data[l.index].uv=(.5+v.x/.236,.5+v.z/.252) if v.y<0 else (.02,.5)
    e.data.transform(Matrix.Translation(c)@Matrix.Rotation(s*.20,4,'Z')); put(e,'eye.'+n); EY.append(c)
    # a moulded rim, brow, painted cheek
    ring=[]
    for i in range(41): a=2*pi*i/40; h,nn=on(s*.196+math.cos(a)*.098,1.470+math.sin(a)*.112,.000); ring.append(h)
    put(tube('EyeRim',ring,.0095,'pink',8,False),'head')
    b=[on(s*(.110+.175*t),1.612+.040*math.sin(t*pi)-.018*t,.006)[0] for t in np.linspace(0,1,14)]; put(tube('Brow',b,lambda t:.0125*math.sin(pi*min(1,max(0,.12+.76*t)))**.6,'mouth',8),'head')
    vs=[];cc=[]
    for k,rr in enumerate((0,.028,.052,.058)):
        for i in range(24): a=2*pi*i/24; h,nn=on(s*.285+math.cos(a)*rr,1.265+math.sin(a)*rr,.0028 if k<3 else -.004); vs.append(h)
    me=bpy.data.meshes.new('Cheek'); me.from_pydata(vs,[],[(k*24+i,k*24+(i+1)%24,(k+1)*24+(i+1)%24,(k+1)*24+i) for k in range(3) for i in range(24)]); me.uv_layers.new(name='UVMap'); put(link(me,'Cheek','blush'),'head')
# the smile, cut under the trunk
P=[]
for t in np.linspace(-1,1,31):
    h,nn=on(t*.285,1.128+.080*abs(t)**2.2,.001,ox=0)
    if h: P.append(h)
put(tube('Smile',P,lambda t:.0105*(math.sin(pi*(.06+.88*t)))**.5,'mouth',8),'head')
# ears
eo=spl([(0,.13),(.07,.30),(.27,.405),(.47,.34),(.565,.12),(.525,-.12),(.40,-.315),(.24,-.375),(.11,-.26),(.02,-.10)],64) if 0 else [Vector((p[0],0,p[2])) for p in spl([(0,0,.13),(.07,0,.30),(.27,0,.405),(.47,0,.34),(.565,0,.12),(.525,0,-.12),(.40,0,-.315),(.24,0,-.375),(.11,0,-.26),(.02,0,-.10)],64)]
for s,n in ((1,'L'),(-1,'R')):
    cen=sum(eo,Vector())/len(eo); loop=[Vector((p.x*s,-.02*math.sin(p.x*4),p.z)) for p in eo]; rim=tube('rim',loop+[loop[0]],.040,'pink',14,False)
    def fan(off,k,m):
        vs=[];fs=[]; R_=7; N=len(eo)
        for j in range(R_+1):
            for p in eo: q=cen+(p-cen)*(k*j/R_ if j else 1e-3); vs.append((q.x*s,off-.02*math.sin(q.x*4)-.022*(1-(j/R_)**2)*(-1 if off<0 else 1)*-1,q.z))
        for j in range(R_):
            for i in range(N): f=(j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i); fs.append(f if (s>0)==(off<0) else f[::-1])
        me=bpy.data.meshes.new('f'); me.from_pydata(vs,[],fs); me.uv_layers.new(name='UVMap'); o=link(me,'f',m); boxmap(o); return o
    ear=join([rim,fan(.026,1,'pink'),fan(-.012,.985,'cream')],'Ear.'+n); boxmap(ear); ear.matrix_world=Matrix.Translation((s*.375,.045,1.40))@Matrix.Rotation(-s*.30,4,'Z')@Matrix.Rotation(s*.05,4,'Y'); put(ear,'ear.'+n)
# hat, a little crooked
hat=[lathe('h',[(0,0),(.285,0),(.297,.008),(.297,.024),(.285,.032),(.205,.036),(.200,.050),(.186,.30),(.190,.315),(.182,.330),(.165,.338),(0,.340)],(0,0,0),'yellow',48),lathe('h',[(.2025,.045),(.207,.048),(.2015,.112),(.1970,.115)],(0,0,0),'red',48)]
st=prism('st',[((.050 if i%2==0 else .021)*math.sin(i*pi/5),(.050 if i%2==0 else .021)*math.cos(i*pi/5)) for i in range(10)],.012,(0,-.205,.098),'blue',(-.05,0,0),.002); hat.append(st); H=join(hat,'Hat'); H.matrix_world=Matrix.Translation((.018,.035,1.755))@Matrix.Rotation(.075,4,'Y')@Matrix.Rotation(.08,4,'X'); put(H,'head')
# ---------- jacket
prof=[(.18,1.075),(.205,1.07),(.245,1.03),(.325,.955),(.375,.86),(.395,.74),(.402,.60),(.405,.47),(.395,.425),(.36,.41),(0,.41)]
bd=lathe('Jacket',prof[::-1],(0,.02,0),'yellow',56); bd.scale=(1.0,.86,1); put(bd,'body')
put(lathe('Neck',[(.15,1.02),(.15,1.13)],(0,0,0),'pink',32),'body'); cr=lathe('Collar',[(.17,1.055),(.235,1.045),(.262,1.058),(.258,1.082),(.20,1.098),(.17,1.092)],(0,.015,0),'cream',44); put(cr,'body')
hem=lathe('Hem',[(.392,.418),(.414,.424),(.417,.448),(.402,.456)],(0,.02,0),'red',56); hem.scale=(1,.86,1); put(hem,'body')
def bk(x,z): # on the jacket's surface
    r=np.interp(z,[p[1] for p in prof[:9]][::-1],[p[0] for p in prof[:9]][::-1]); return r
for z in (.92,.78,.62): r=bk(0,z); put(lathe('Button',[(0,0),(.026,0),(.026,.008),(.018,.013),(0,.013)],(0,.02-r*.86-.001,z),'red',20,(pi/2,0,0)),'body')
# mould seam and screws, as cheap plastic toys have
for s in (-1,1): put(tube('Seam',[(s*(np.interp(z,[p[1] for p in prof[:9]][::-1],[p[0] for p in prof[:9]][::-1])+.0005),.02,z) for z in np.linspace(.46,1.03,24)],.0035,'yellow',6),'body')
for x,z in ((.17,.56),(-.17,.56),(.13,.92),(-.13,.92)):
    r=bk(0,z); y=.02+.86*math.sqrt(max(0,r*r-x*x)); put(lathe('Screw',[(0,0),(.016,0),(.016,.004),(0,.005)],(x,y+.0005,z),'steel',16,(-pi/2,0,-math.atan2(x,y))),'body')
# ---------- feet and the wheels beneath
ft=[]
for s in (-1,1): ft+=[ell((s*.215,-.13,.225),(.220,.335,.135)),ell((s*.205,.06,.33),(.190,.23,.18))]
ft.append(ell((0,.12,.25),(.34,.30,.15))); base=fuse(ft,'Feet','pink',.013,9,9000); 
for v in base.data.vertices: v.co.z=max(v.co.z,.115)
put(base,'base')
for s in (-1,1):
    for k in range(3): put(ell((s*.215+(k-1)*.105,-.435-.018*(k==1),.205),(.045,.030,.048),(0,0,0),'cream'),'base')
put(B('Chassis',(.50,.58,.06),(0,-.02,.100),'cream',.02,seg=3),'base')
WH=[]
for s in (-1,1):
    for y,nm in ((-.24,'front'),(.25,'back')): w=lathe('Wheel',[(0,-.028),(.055,-.028),(.070,-.020),(.070,.020),(.055,.028),(0,.028)],(s*.205,y,.070),'black',28,(0,pi/2,0)); put(w,'axle.'+nm)
# ---------- the drum, held between the arms and struck from both sides
DC=Vector((0,-.665,.700)); DR,DL=.300,.225
n=64; me=bpy.data.meshes.new('DrumShell'); vs=[];fs=[];uv=[]
for x in (-DL,DL):
    for i in range(n): a=2*pi*i/n; vs.append((x,DC.y+math.cos(a)*DR,DC.z+math.sin(a)*DR))
for i in range(n): j=(i+1)%n; fs.append((i,j,n+j,n+i)); uv+=[(i/n,0),((i+1)/n,0),((i+1)/n,1),(i/n,1)]
me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
for i,q in enumerate(uv): l.data[i].uv=q
sh=link(me,'DrumShell','shell'); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); put(sh,'drum')
for s in (-1,1):
    vs=[(s*(DL+.004),DC.y,DC.z)];fs=[];uv=[(.5,.5)]
    for k in range(1,6):
        for i in range(n): a=2*pi*i/n; r=DR*.965*k/5; vs.append((s*(DL+.004),DC.y+math.cos(a)*r,DC.z+math.sin(a)*r)); uv.append((.5-s*.5*math.cos(a)*k/5*.96,.5+.5*math.sin(a)*k/5*.96))
    for i in range(n):
        j=(i+1)%n; fs.append((0,1+i,1+j))
        for k in range(4): fs.append((1+k*n+i,1+(k+1)*n+i,1+(k+1)*n+j,1+k*n+j))
    if s<0: fs=[f[::-1] for f in fs]
    me=bpy.data.meshes.new('Skin'); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UVMap')
    for lp in me.loops: l.data[lp.index].uv=uv[lp.vertex_index]
    put(link(me,'Skin.'+('L' if s>0 else 'R'),'skin'),'drum')
    put(lathe('Hoop',[(DR*.955,-.018),(DR*1.045,-.022),(DR*1.07,-.004),(DR*1.045,.016),(DR*.985,.020),(DR*.955,.010)],(s*(DL+.002),DC.y,DC.z),'yellow',64,(0,s*pi/2,0)),'drum')
put(tube('Bracket',[(0,-.30,.64),(0,-.38,.65)],.05,'yellow',14),'drum')
# ---------- arms
SH={}
for s,nm in ((1,'L'),(-1,'R')):
    a=Vector((s*.360,-.015,.865)); el=Vector((s*.495,-.235,.720)); wr=Vector((s*.475,-.510,.705)); SH[nm]=(a,wr); k=spl([a,(s*.455,-.095,.800),el,(s*.500,-.385,.700),wr],36)
    sl=fuse([ell(a,(.135,.135,.135),m='yellow'),tube('s',k,lambda t:.118+.010*math.sin(t*pi)+.012*t,'yellow',26)],'Sleeve.'+nm,'yellow',.0115,5,5000); put(sl,'arm.'+nm)
    dr=(wr-k[-4]).normalized(); put(lathe('Cuff',[(.118,-.030),(.140,-.026),(.146,-.004),(.140,.018),(.110,.022),(0,.020)],wr,'red',36,dr.to_track_quat('Z','Y').to_euler()),'arm.'+nm)
    hd=Vector((s*.468,-.605,.705)); put(ell(hd,(.098,.092,.092)),'arm.'+nm); put(ell(hd+Vector((-s*.03,.0,.075)),(.038,.045,.038)),'arm.'+nm)
    tipv=Vector((s*(DL+.048),-.640,.735)); put(tube('Stick',[hd+Vector((s*.13,.012,-.030)),hd,tipv],.0155,'cream',14),'arm.'+nm); put(ell(tipv,(.044,.050,.050),m='yellow'),'arm.'+nm)
# ---------- the key
KY=.02+.86*bk(0,.76)
kk=[tube('k',[(0,KY-.02,.76),(0,KY+.165,.76)],.020,'brass',18),lathe('k',[(.020,0),(.045,.002),(.045,.012),(.028,.020),(.020,.020)],(0,KY-.002,.76),'steel',26,(-pi/2,0,0)),lathe('k',[(.020,0),(.034,.004),(.034,.028),(.020,.034)],(0,KY+.135,.76),'brass',24,(-pi/2,0,0))]
for s in (-1,1): kk.append(tube('w',[(s*(.105+math.cos(t)*.085),KY+.190,.76+math.sin(t)*.074) for t in np.linspace(0,2*pi,40)],.0175,'brass',12,False))
kk.append(B('w',(.07,.030,.05),(0,KY+.188,.76),'brass',.010)); put(join(kk,'Key'),'key')
# ---------- skeleton
bpy.context.view_layer.update()
ad=bpy.data.armatures.new('Elephant'); A=bpy.data.objects.new('ElephantRig',ad); bpy.context.scene.collection.objects.link(A); bpy.context.view_layer.objects.active=A; A.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb=ad.edit_bones
def bone(n,h,t,p): b=eb.new(n); b.head=h; b.tail=t; b.roll=0; b.parent=eb[p] if p else None
bone('root',(0,0,0),(0,0,.1),None); bone('base',(0,0,.07),(0,0,.40),'root'); bone('body',(0,.02,.42),(0,.02,1.04),'base'); bone('head',(0,.02,1.07),(0,.02,1.75),'body'); bone('drum',(0,-.30,.64),(0,-.66,.70),'body'); bone('key',(0,KY,.76),(0,KY+.2,.76),'body')
ti=[0,14,28,43,59]
for i in range(4): bone(f'trunk{i+1}',tk[ti[i]],tk[ti[i+1]],'head' if i==0 else f'trunk{i}')
for s,nm in ((1,'L'),(-1,'R')): bone('arm.'+nm,SH[nm][0],SH[nm][1],'body'); bone('ear.'+nm,(s*.37,.045,1.42),(s*.80,.045+.13,1.42),'head'); c=EY[0 if s>0 else 1]; bone('eye.'+nm,c,c+Vector((0,-.12,0)),'head')
for nm,y in (('front',-.24),('back',.25)): bone('axle.'+nm,(-.1,y,.07),(.1,y,.07),'base')
bpy.ops.object.mode_set(mode='OBJECT')
objs={o.name:o for o in bpy.data.objects if o.type=='MESH'}
print('unassigned',[n for n in objs if n not in PART],'stale',[n for n in PART if n not in objs])
T_=[np.array(p[:]) for p in tk]
for n,o in objs.items():
    b=PART.get(n,'body'); o.data.transform(o.matrix_world); o.matrix_world=Matrix.Identity(4); V=[v.co for v in o.data.vertices]
    if n=='Head':
        tp=np.array([p[:] for p in tk]); P_=np.array([v[:] for v in V]); D=((P_[:,None]-tp[None])**2).sum(-1); t=D.argmin(1)/59; dist=np.sqrt(D.min(1)); g={k:o.vertex_groups.new(name=k) for k in ('head','trunk1','trunk2','trunk3','trunk4')}
        for i,(tt,dd) in enumerate(zip(t,dist)):
            on_=max(0,min(1,(tt-.16)/.16)) if dd<.27 and P_[i][1]<-.40 else 0; x=max(0,min(2.999,(tt-.12)/.88*3.4)); k=int(x); f=x-k; f=f*f*(3-2*f); w={}
            w['head']=1-on_; w[f'trunk{k+1}']=on_*(1-f); w[f'trunk{k+2}']=w.get(f'trunk{k+2}',0)+on_*f
            for q,v in w.items(): 
                if v>.002: g[q].add([i],v,'REPLACE')
    else: o.vertex_groups.new(name=b).add(range(len(V)),1,'REPLACE')
one=join(list(objs.values()),'Elephant'); one.parent=A; one.modifiers.new('rig','ARMATURE').object=A
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/toys/elephant.blend'); print('tris',sum(len(p.vertices)-2 for p in one.data.polygons),'mats',[m.name for m in one.data.materials],'groups',[g.name for g in one.vertex_groups])
