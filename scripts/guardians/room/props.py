"""Things made for scene one: cake, match and box, the lock and its key, the cupboard that opens -> web/raw/props.glb"""
import sys; sys.path.insert(0,'/home/claude/w/room'); from lib import *; import furn,cairocffi as C,cv2
pi=math.pi; bpy.ops.wm.read_factory_settings(use_empty=True); from room import materials; materials()
# ---- pictures
def save(s,n): s.flush(); a=np.frombuffer(s.get_data(),np.uint8).reshape(s.get_height(),-1,4)[...,:3]; cv2.imwrite(T+n,a)
s=C.ImageSurface(C.FORMAT_ARGB32,1024,1024); c=C.Context(s); c.set_source_rgb(.93,.85,.68); c.paint(); c.set_source_rgb(.62,.10,.08); c.rectangle(0,0,1024,680); c.fill(); c.set_source_rgb(.93,.85,.68); c.set_line_width(10); c.rectangle(34,34,956,612); c.stroke(); c.set_line_width(3); c.rectangle(52,52,920,576); c.stroke()
c.save(); c.translate(512,300); 
for k in range(32): c.rotate(2*pi/32); c.move_to(0,-120); c.line_to(9,-190); c.line_to(-9,-190); c.fill()
c.restore(); c.arc(512,300,112,0,2*pi); c.fill(); c.set_source_rgb(.62,.10,.08); c.move_to(512,212); c.curve_to(590,300,580,370,512,376); c.curve_to(444,370,440,310,512,212); c.fill(); c.set_source_rgb(.95,.66,.22); c.move_to(512,280); c.curve_to(548,322,542,366,512,368); c.curve_to(482,366,480,326,512,280); c.fill()
c.set_source_rgb(.93,.85,.68); c.select_font_face('DejaVu Serif',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); c.set_font_size(72); t='SAFETY MATCHES'; w=c.text_extents(t)[2]; c.move_to(512-w/2,580); c.show_text(t); c.set_source_rgb(.20,.12,.10); c.rectangle(0,700,1024,150); c.fill()
r=random.Random(2); 
for i in range(5000): c.set_source_rgba(.45,.30,.26,r.random()*.6); c.rectangle(r.random()*1024,700+r.random()*150,2,2); c.fill()
save(s,'matchbox.jpg')
s=C.ImageSurface(C.FORMAT_ARGB32,256,256); c=C.Context(s); c.set_source_rgb(.98,.74,.16); c.paint()
for i in range(420): x=r.random()*256; c.set_source_rgba(*r.choice(((1,.86,.38),(.90,.60,.08),(1,.92,.55))),r.uniform(.15,.5)); c.set_line_width(r.uniform(1,4)); c.move_to(x,r.random()*200); c.line_to(x+r.uniform(-8,8),r.random()*256); c.stroke()
save(s,'pineapple.jpg')
S=1024; im=np.full((S,S,3),(206,226,236),np.uint8); c0=S//2; cs=math.cos; sn=math.sin
for i in range(60): a=i*pi/30; k=i%5==0; cv2.line(im,(int(c0+cs(a)*456),int(c0+sn(a)*456)),(int(c0+cs(a)*(420 if k else 440)),int(c0+sn(a)*(420 if k else 440))),(30,28,40),9 if k else 3,cv2.LINE_AA)
s=C.ImageSurface.create_for_data(np.dstack([im,np.full((S,S),255,np.uint8)]).copy(),C.FORMAT_ARGB32,S,S); c=C.Context(s); c.select_font_face('DejaVu Serif',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_NORMAL); c.set_font_size(92); c.set_source_rgb(.15,.10,.10)
for i,t in enumerate(('XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI')): a=-pi/2+i*pi/6; e=c.text_extents(t); c.save(); c.translate(c0+cs(a)*352,c0+sn(a)*352); c.move_to(-e[2]/2-e[0],-e[3]/2-e[1]); c.show_text(t); c.restore()
c.set_line_cap(C.LINE_CAP_ROUND)
for a,l,w,b in((pi/2,225,26,60),(-pi/2,372,16,80)): c.set_line_width(w); c.move_to(c0-cs(a)*b,c0-sn(a)*b); c.line_to(c0+cs(a)*l,c0+sn(a)*l); c.stroke()
c.arc(c0,c0,26,0,2*pi); c.fill(); save(s,'clock.jpg')
mat('white',(.93,.91,.86),rough=.42); mat('cherryr',(.52,.004,.012),rough=.12); mat('pine',tex='pineapple.jpg',rough=.24); mat('cream1',(.96,.94,.90),rough=.5); mat('ca',(.86,.30,.34),rough=.4); mat('cb',(.93,.90,.84),rough=.4); mat('cc',(.32,.58,.70),rough=.4); mat('box',tex='matchbox.jpg',rough=.7); mat('stick',(.78,.60,.36),rough=.8); mat('head',(.36,.02,.02),rough=.75); mat('linen',(.80,.76,.68),rough=.9); mat('plate',(.88,.86,.80),rough=.15)
def join(o,n): return furn.join(o,n)
# ---- the cake they had on their birthdays
R=.104; H=.084; z0=.022; Nn=8; o=[lathe('pl',[(0,.0),(.080,0),(.086,.004),(.140,.014),(.146,.018),(.140,.019),(.085,.010),(0,.010)],(0,0,0),'plate',72)]
def side(u,v):
    a=u*2*pi; r_=R+.0012*math.sin(a*3+1)*math.sin(v*5)+.0007*math.sin(a*11+v*9); k=min(1,(1-v)*H/.010); r_-=.010*(1-math.sqrt(max(0,1-(1-k)**2))); return (cs(a)*r_,sn(a)*r_,z0-.010+v*H-0)
b=sheet('si',side,128,26,'white'); o.append(b); zt=z0-.010+H
def top(u,v): a=u*2*pi; r_=(R-.010)*v; return (cs(a)*r_,sn(a)*r_,zt+.0007*math.sin(r_*90+a*2)*v*(1-v)*4)
o.append(sheet('to',top,128,14,'white'))
for i in range(36): a=i*2*pi/36; o.append(lathe('bd',[(0,-.006),(.007,-.004),(.0085,0),(.006,.005),(.002,.0085),(0,.009)],(cs(a)*(R+.004),sn(a)*(R+.004),z0-.006),'cream1',12))
def dollop(x,y,z,r_,h,ph):
    def f(u,v): a=u*2*pi; rr=r_*(1-v**1.7)**.62*(1+.10*(1-v)*math.cos(a*7+v*5+ph)); return (x+cs(a)*rr,y+sn(a)*rr,z+h*v)
    return sheet('do',f,42,14,'cream1')
for i in range(Nn):
    a=i*2*pi/Nn; x,y=cs(a)*.0835,sn(a)*.0835; o.append(dollop(x,y,zt-.001,.0182,.0165,i)); o.append(lathe('ch',[(0,-.0088),(.005,-.0082),(.0084,-.004),(.0092,.0008),(.0080,.0050),(.0046,.0077),(.0018,.0079),(0,.0070)],(x,y,zt+.0212),'cherryr',22,(.25*sn(a*3),.2*cs(a*2),0)))
    a+=pi/Nn; ur=Vector((cs(a),sn(a),0)); ut=Vector((-sn(a),cs(a),0)); bm=bmesh.new(); q=[(-.0150,.0125),(.0150,.0125),(.0096,-.0135),(-.0096,-.0135)]; vs=[bm.verts.new((p[0],p[1],0)) for p in q]; f=bm.faces.new(vs[::-1]); e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,.0095)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.0019,segments=3,affect='EDGES'); bm.normal_update(); uvl=bm.loops.layers.uv.new('UVMap')
    for f in bm.faces:
        for l in f.loops: co=l.vert.co; l[uvl].uv=(co.x*26+.37*i,co.y*22+co.z*20+.2*i)
    M_=Matrix.Translation(ur*.0835+Vector((0,0,zt-.0004)))@Matrix(((ut.x,ur.x,0,0),(ut.y,ur.y,0,0),(0,0,1,0),(0,0,0,1)))@Matrix.Rotation(.10*math.sin(i*2.3),4,'Z'); bm.transform(M_); me=bpy.data.meshes.new('pi'); bm.to_mesh(me); bm.free(); o.append(link(me,'pi','pine'))
tips=[]
for i in range(7):
    a=i*2*pi/6+.26; r_=.040*(i<6); x,y=cs(a)*r_,sn(a)*r_; h=.058; m='cb'; o.append(lathe('cd',[(0,-.004),(.0036,-.004),(.0036,h-.001),(.0028,h),(0,h-.0008)],(x,y,zt),m,14)); m2='ca' if i%2 else 'cc'; o.append(tube('st',[(x+.0031*cs(t*9),y+.0031*sn(t*9),zt+h*.02+h*.94*t/4) for t in np.linspace(0,4,60)],.0011,m2,6)); o.append(tube('wk',[(x,y,zt+h-.001),(x+.0008,y,zt+h+.0075)],.0006,'soot',5)); tips.append((x,y,zt+h+.0075))
join(o,'Cake'); print('TIPS',[tuple(round(v,4) for v in t) for t in tips])
# ---- a real match beside it, and its box
m=B('mt',(.0165,.0165,.345),(0,0,-.1865),'stick',.0015); h=lathe('hd',[(0,-.028),(.0098,-.026),(.0135,-.012),(.0140,.002),(.0110,.013),(.005,.0185),(0,.0195)],(0,0,0),'head',20); join([m,h],'Match')
L,Wd,Hh=.43,.29,.115; bx=B('bx',(L,Wd,Hh),(0,0,Hh/2),'box',.003); me=bx.data; u=me.uv_layers['UVMap'].data
for p in me.polygons:
    n=p.normal; ax=max(range(3),key=lambda i:abs(n[i]))
    for li in p.loop_indices:
        co=me.vertices[me.loops[li].vertex_index].co; U=co.x/L+.5; 
        if ax==2: u[li].uv=(U,1-.664*(.5-co.y/Wd))
        elif ax==1: u[li].uv=(U,.31-.145*(.5-co.z/Hh))
        else: u[li].uv=(.5+co.y*.2,.10+co.z*.2)
bx.name='Matchbox'; me.transform(Matrix.Translation((0,0,Hh/2))); bx.location=(0,0,0)
# ---- the lock and its key (the key turns about its own length)
join([lathe('bs',[(0,0),(.112,0),(.112,.05),(.104,.058),(.104,.085),(.092,.098),(.070,.100),(.064,.094),(.030,.094),(.030,.099),(.021,.101),(.021,.06),(0,.06)],(0,0,0),'brass',64,(pi/2,0,0))]+[lathe('sc',[(0,0),(.007,0),(.0075,.002),(.005,.004),(0,.0045)],(cs(a)*.081,-.099,sn(a)*.081),'brass',14,(pi/2,0,0)) for a in np.arange(4)*pi/2+pi/4],'Lock')
k=furn.key((0,0,0),0,1); bm=bmesh.new(); bm.from_mesh(k.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.x>.40 and v.co.x<.61],context='VERTS'); bm.to_mesh(k.data); bm.free(); k.data.transform(Matrix.Scale(.42,4)@Matrix.Translation((-.33,0,0))); k.data.transform(Matrix.Rotation(pi/2,4,'Z')); k.matrix_world=Matrix(); k.name='Key'   # its length along y, the bow towards us
# ---- the cupboard: upper doors that open on two shelves
W2=.81; D2=.53; h=1.98; o=[]; bo=lambda s,p,m='mah',b=.005:o.append(B('w',s,p,m,b))
bo((W2+.05,D2+.03,.12),(0,.255-.012,.06),b=.010); bo((W2,D2,.90),(0,D2/2,.55)); bo((.036,D2,h-1.0),(-W2/2+.018,D2/2,1.0+(h-1.0)/2)); bo((.036,D2,h-1.0),(W2/2-.018,D2/2,1.0+(h-1.0)/2)); bo((W2,.02,h-1.0),(0,D2-.01,1.0+(h-1.0)/2)); bo((W2,D2,.05),(0,D2/2,h-.025)); bo((W2-.05,D2-.03,.022),(0,D2/2+.012,1.452)); bo((W2-.05,D2-.03,.022),(0,D2/2+.012,1.012))
bo((W2+.05,D2+.04,.035),(0,D2/2-.015,h+.01),b=.012); bo((W2+.11,D2+.07,.03),(0,D2/2-.03,h+.042),b=.012); o.append(prism('cr',[(-W2/2-.04,0),(W2/2+.04,0),(W2/2+.02,.03)]+[(t*W2/2,.03+.10*math.cos(t*pi/2)**1.4) for t in np.linspace(.9,-.9,21)]+[(-W2/2-.02,.03)],.03,(0,-.03,h+.055),'mah'))
bo((W2-.074,.004,h-1.0-.05),(0,D2-.024,1.0+(h-1.0)/2),'paper',0)
for s_ in(-1,1): bo((.004,D2-.05,h-1.0-.05),(s_*(W2/2-.0385),D2/2,1.0+(h-1.0)/2),'paper',0); o.append(lathe('col',[(0,.44),(.022,.44),(.022,.47),(.014,.48),(.017,.80),(.014,.94),(.022,.95),(.022,.98),(0,.98)],(s_*(W2/2-.012),-.004,0),'mah',16))
for z in(1.463,1.023):   # a paper frill along each shelf
    P=[]; n=24
    for i in range(n): x=(i/n-.5)*(W2-.08); w=(W2-.08)/n; P+=[(x+w*t,-.020-.010*math.sin(t*pi)) for t in(0,.25,.5,.75)]
    P=[(-(W2-.08)/2,.0)]+P+[((W2-.08)/2,-.02),((W2-.08)/2,.0)]; o.append(prism('fr',P[::-1],.0022,(0,.0275,z),'cream1',bev=0))
for s_ in(-1,1): X=s_*(W2/4-.004); dw=W2/2-.05; bo((dw,.020,.44),(X,-.008,.735)); bo((dw-.09,.014,.32),(X,-.018,.735),b=.007); bo((dw-.14,.012,.27),(X,-.026,.735),b=.010); o.append(furn.knob((s_*.028,-.018,.80),(pi/2,0,0),.013))
o+=furn.drawer((W2-.08,.24),(0,-.006,.29),0,n=2); join(o,'Cupboard')
for s_,n in((-1,'L'),(1,'R')):
    dw=W2/2-.004; X=-s_*dw/2; o=[]; bo((dw,.022,.955),(X,-.011,1.0+.4775+.004)); bo((dw-.10,.014,.80),(X,-.023,1.48),b=.007); bo((dw-.15,.012,.74),(X,-.031,1.48),b=.010); bo((dw-.06,.003,.88),(X,.0012,1.48),'paper',0); o.append(furn.knob((-s_*(dw-.028),-.024,1.40),(pi/2,0,0),.013)); [o.append(lathe('hg',[(0,-.03),(.007,-.03),(.007,.03),(0,.03)],(0,-.006,z),'brass',12)) for z in(1.12,1.84)]; j=join(o,'Cup'+n); j.location=(s_*(W2/2-.002),-.002,0)
o=[]; r=random.Random(6)
for i,(x,w) in enumerate(((-.22,.26),(.12,.30))):
    for k_ in range(4): o.append(B('li',(w-r.random()*.02,.26,.030),(x+r.uniform(-.006,.006),.25,1.023+.017+k_*.031),('linen','cream','red','linen')[k_] if i else ('cream','linen','ochre','linen')[k_],.012,seg=3))
join(o,'Linen')
for ob in bpy.data.objects:
    for p in ob.data.polygons: p.use_smooth=True
    ob.data.set_sharp_from_angle(angle=math.radians(40)); ob.data.calc_loop_triangles(); print(ob.name,len(ob.data.loop_triangles),[m.name for m in ob.data.materials])
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath='/home/claude/w/web/raw/props.glb',use_selection=True,export_animations=False,export_image_format='NONE')
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/room/props.blend')
