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
import dogkey   # three Dobermans' heads, solid, from the painting; y is the key's length, the dogs face whoever holds it
mat('ebony',(.0045,.0042,.0045),rough=.11); hs=dogkey.make(None,None); KS=.200
for q in hs: q.data.materials.clear(); q.data.materials.append(bpy.data.materials['ebony']); q.data.transform(Matrix.Translation((0,-.220,0))@Matrix.Rotation(pi/2,4,'X')@Matrix.Scale(KS,4)@Matrix.Translation((-.045,-.30,0)))
sh=[lathe('sh',[(0,.03),(.0185,.03),(.0185,-.096),(.0250,-.101),(.0250,-.109),(.0195,-.113),(.0165,-.124),(.0150,-.150),(.0145,-.212),(0,-.212)][::-1],(0,0,0),'ebony',36,(-pi/2,0,0))]
k=join(sh+hs,'Key'); P_=[v.co for v in k.data.vertices]; print('KEY',[round(min(p[i] for p in P_),3) for i in range(3)],[round(max(p[i] for p in P_),3) for i in range(3)])
# ---- the music box the house stands on: the key and its spring live in here, well under the doors
o=[]; bx_=lambda sx,sy,z0,z1,m='mah',b=.02:o.append(B('mb',(sx,sy,z1-z0),(0,1.87,(z0+z1)/2),m,b,seg=3))
ZB=-.93; zc=-.645   # its foot, and the middle of the front
bx_(5.98,4.90,ZB+.03,-.352); bx_(6.12,5.04,-.372,-.331,b=.018); bx_(6.06,4.98,-.392,-.366,b=.010); bx_(6.16,5.08,ZB,ZB+.052,b=.020); bx_(6.05,4.97,ZB+.046,ZB+.070,b=.009)
for z in(-.424,ZB+.104): o.append(B('mb',(5.60,.008,.007),(0,1.87-2.45-.001,z),'brass',.0025))
for x in(-2.80,2.80): o.append(B('mb',(.007,.008,-.424-ZB-.104),(x,1.87-2.45-.001,(-.424+ZB+.104)/2),'brass',.0025))
o+=[lathe('pl',[(0,.01),(.222,.01),(.226,-.006),(.222,-.014),(.212,-.016),(.206,-.010)],(0,1.87-2.45,zc),'brass',96,(pi/2*0-pi/2*-1*0,0,0)) if 0 else None]
o=[q for q in o if q]
pl=lathe('pl',[(.206,.010),(.212,.016),(.222,.014),(.226,.006),(.224,-.01)][::-1],(0,0,0),'brass',96); en=lathe('en',[(.208,.010),(.150,.0125),(0,.013)],(0,0,0),'cream1',96)
for q in(pl,en): q.data.transform(Matrix.Rotation(pi/2,4,'X')); q.location=(0,1.87-2.45,zc); o.append(q)
# her name on the step of the house, two small screws
o.append(B('np',(.40,.016,.092),(0,-.474,-.262),'brass',.007,seg=3)); o+=[lathe('ns',[(0,0),(.008,0),(.0085,.002),(.005,.0045),(0,.005)][::-1],(x,-.482,-.262),'ebony',14,(pi/2,0,0)) for x in(-.182,.182)]
cu=bpy.data.curves.new('nm','FONT'); cu.body='N O O R'; cu.size=.062; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.extrude=.0022; cu.resolution_u=5
import glob as _g
F_=[f for f in _g.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Serif' in f and 'Bold' not in f and 'Italic' not in f]; print('FONT',F_[:3]); 
if F_: cu.font=bpy.data.fonts.load(F_[0])
to=bpy.data.objects.new('nm',cu); bpy.context.scene.collection.objects.link(to); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(to.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(to); me.materials.clear(); me.materials.append(bpy.data.materials['ebony']); nm=bpy.data.objects.new('nm',me); bpy.context.scene.collection.objects.link(nm); nm.data.transform(Matrix.Translation((0,-.4835,-.262))@Matrix.Rotation(pi/2,4,'X')); me.uv_layers.new(name='UVMap') if not me.uv_layers else None; o.append(nm)
join(o,'MusicBox')
# ---- the cupboard: upper doors that open on two shelves
W2=1.11; D2=.53; h=2.38; o=[]; bo=lambda s,p,m='mah',b=.005:o.append(B('w',s,p,m,b))
bo((W2+.05,D2+.03,.12),(0,.255-.012,.06),b=.010); bo((W2,D2,.90),(0,D2/2,.55)); bo((.036,D2,h-1.0),(-W2/2+.018,D2/2,1.0+(h-1.0)/2)); bo((.036,D2,h-1.0),(W2/2-.018,D2/2,1.0+(h-1.0)/2)); bo((W2,.02,h-1.0),(0,D2-.01,1.0+(h-1.0)/2)); bo((W2,D2,.05),(0,D2/2,h-.025)); bo((W2-.05,D2-.03,.022),(0,D2/2+.012,1.452)); bo((W2-.05,D2-.03,.022),(0,D2/2+.012,1.012)); bo((W2-.05,.024,.026),(0,.010,1.424))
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
    dw=W2/2-.004; X=-s_*dw/2; o=[]; bo((dw,.022,.918),(X,-.011,1.895)); bo((dw-.10,.014,.79),(X,-.023,1.895),b=.007); bo((dw-.15,.012,.73),(X,-.031,1.895),b=.010); bo((dw-.06,.003,.86),(X,.0012,1.895),'paper',0); o.append(furn.knob((-s_*(dw-.028),-.024,1.70),(pi/2,0,0),.026)); [o.append(lathe('hg',[(0,-.03),(.007,-.03),(.007,.03),(0,.03)],(0,-.006,z),'brass',12)) for z in(1.55,2.16)]; j=join(o,'Cup'+n); j.location=(s_*(W2/2-.002),-.002,0)
# ---- what the toys stand on, and what hangs over them (z 0 is the shelf)
mat('tin',(.10,.27,.27),rough=.35); mat('gold',(.80,.52,.16),rough=.32,metal=1) if 0 else mat('gold',(.78,.50,.15),rough=.35); mat('glowb',(1,.62,.25),rough=.5); mat('wire',(.05,.09,.05),rough=.6); SZ=1.463
def star(n,c,R,sz,ph=0,m='gold',th=.006):
    P=[(R*(1 if i%2==0 else .46)*math.cos(pi/2+i*pi/n+ph),R*(1 if i%2==0 else .46)*math.sin(pi/2+i*pi/n+ph)) for i in range(2*n)]; return prism('st',P,th,c,m,bev=.0012)
o=[]; bk=lambda s,x,y,z,rz,m:[B('bk',s,(x,y,z+s[2]/2),m,.004),B('pg',(s[0]-.012,s[1]-.010,s[2]-.012),(x+.007*math.cos(rz),y+.007*math.sin(rz),z+s[2]/2),'cream1',.001)]
def book_(s,x,y,z,rz,m):
    q=bk(s,0,0,0,0,m); q[0].data.transform(Matrix()); 
    for w in q: w.data.transform(Matrix.Translation(w.location)); w.location=(0,0,0); w.data.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(rz,4,'Z'))
    lids=[B('ld',(s[0]+.010,s[1]+.010,.006),(0,0,h_),m,.0015) for h_ in(.003,s[2]-.003)]
    for w in lids: w.data.transform(Matrix.Translation(w.location)); w.location=(0,0,0); w.data.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(rz,4,'Z'))
    o.extend(q+lids)
book_((.190,.150,.055),-.395,.245,SZ,-.55,'red'); book_((.178,.140,.050),-.396,.248,SZ+.0585,-.78,'ochre')          # under the storybook
b=lathe('tn',[(0,0),(.088,0),(.090,.003),(.090,.062),(.093,.064),(.093,.080),(.090,.083),(0,.083)],(.082,.285,SZ),'tin',72); o.append(b); o+=[lathe('tr',[(.0895,z-.003),(.0915,z),(.0895,z+.003)],(.082,.285,SZ),'gold',72) for z in(.012,.054)]   # a round tin for the clown
book_((.180,.190,.030),.285,.185,SZ,.02,'linen')
for x,y,z,rz,m in((.455,.330,0,.2,'red'),(.462,.262,0,-.25,'ochre'),(.456,.300,.0565,.5,'tin')): q=B('kb',(.056,.056,.056),(0,0,0),m,.005); q.data.transform(Matrix.Translation((x,y,SZ+z+.0285))@Matrix.Rotation(rz,4,'Z')); o.append(q)   # three wooden blocks
join(o,'Dress')
o=[]; bo((.86,.285,.200),(.0,.3475,SZ+.100),'red',.006); bo((.875,.300,.012),(.0,.3475,SZ+.200-.006),'cream',.003); join(o,'Step')   # for a narrow screen the toys stand in two rows
o=[]; # fairy lights along the front of the top, and paper stars on threads
Px=np.linspace(-.505,.505,85); sag=lambda x:SZ+.640-.040*(1-(((x+.505)/1.01*4)%1*2-1)**2); wy=.420; o.append(tube('wr',[(x,wy,sag(x)) for x in Px],.0016,'wire',5)); bulbs=[]
for i in range(19): x=-.480+i*.960/18; z=sag(x); o.append(lathe('cap',[(0,.0),(.0035,.0),(.0035,-.007),(0,-.007)],(x,wy,z),'wire',8)); bulbs.append(lathe('bb',[(0,-.006),(.0042,-.0085),(.0058,-.0125),(.0046,-.0185),(.0015,-.0235),(0,-.0245)],(x,wy,z),'glowb',12))
for x,y,L_,R,ph in((-.270,.455,.330,.034,.1),(.225,.46,.300,.042,-.12),(.450,.455,.390,.026,.2),(-.030,.465,.250,.026,-.2),(-.450,.46,.240,.030,.15),(.340,.465,.235,.022,.2)): zt_=SZ+.866; o.append(tube('th',[(x,y,zt_),(x,y,zt_-L_+R)],.0006,'cream1',4)); o.append(star(5,(x,y,zt_-L_),R,1,ph))
join(o,'Garland'); join(bulbs,'Bulbs')
o=[]; r=random.Random(6)
for i,(x,w) in enumerate(((-.34,.28),(.02,.30),(.36,.24))):
    for k_ in range(4): o.append(B('li',(w-r.random()*.02,.26,.030),(x+r.uniform(-.006,.006),.25,1.023+.017+k_*.031),('linen','cream','red','linen')[(k_+i)%4] if i else ('cream','linen','ochre','linen')[k_],.012,seg=3))
join(o,'Linen')
for ob in bpy.data.objects:
    for p in ob.data.polygons: p.use_smooth=True
    ob.data.set_sharp_from_angle(angle=math.radians(62 if ob.name=='Key' else 40)); ob.data.calc_loop_triangles(); print(ob.name,len(ob.data.loop_triangles),[m.name for m in ob.data.materials])
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath='/home/claude/w/web/raw/props.glb',use_selection=True,export_animations=False,export_image_format='NONE')
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/w/room/props.blend')
