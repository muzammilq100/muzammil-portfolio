from room import *
def knob(p,rot,r=.012): return lathe('k',[(0,0),(r*.5,0),(r*.4,r*.6),(r,r*1.1),(r*.9,r*1.8),(0,r*2.1)],p,'brass',16,rot)
def leg(x,y,h,r=.026,m='mah'):
    return lathe('leg',[(0,0),(r*.55,0),(r*.7,h*.03),(r*.45,h*.06),(r*.55,h*.10),(r*.85,h*.38),(r*.95,h*.50),(r*.6,h*.56),(r*.95,h*.59),(r*.6,h*.62),(r,h*.66),(r,h*.70),(0,h*.70)],(x,y,0),m,20)
def drawer(sz,p,face,m='mah',n=1):
    """face: 0 front is -y, 1 front is -x"""
    w,h=sz; o=[B('dr',(w,.016,h) if face==0 else (.016,w,h),p,m,.005)]
    o.append(B('dr2',(w-.03,.012,h-.03) if face==0 else (.012,w-.03,h-.03),Vector(p)+(Vector((0,-.008,0)) if face==0 else Vector((-.008,0,0))),m,.005))
    for k in range(n): d=0 if n==1 else (k-.5)*w*.52; o.append(knob(Vector(p)+(Vector((d,-.013,0)) if face==0 else Vector((-.013,d,0))),(pi/2,0,0) if face==0 else (0,-pi/2,0)))
    return o
def post(x,y,h,r=.036):
    a=[(0,0),(r*.7,0),(r*.95,.02),(r*.6,.05),(r,.09),(r,.12),(r*.75,.14)]; b=[(r*.75,.50),(r*1.02,.52),(r*1.02,.55),(r*.55,.58)]
    c=[]; z=.58
    while z<h-.12: c+=[(r*.55,z),(r*.92,z+.020),(r*.92,z+.034),(r*.55,z+.054)]; z+=.058
    e=[(r*.55,h-.10),(r*1.05,h-.085),(r*1.05,h-.07),(r*.5,h-.055),(r*.95,h-.032),(r*1.0,h-.018),(r*.7,h-.002),(0,h+.005)]
    return lathe('post',a+b+c+e,(x,y,0),'mah',22)
def bed():
    x0,x1,y0,y1=X0+.09,-.46,2.74,3.70; o=[post(x,y,h) for x,h in ((x0,1.22),(x1,.92)) for y in (y0,y1)]
    for y in (y0,y1): o.append(B('rail',(x1-x0,.032,.15),((x0+x1)/2,y,.40),'mah',.006))
    def board(x,zb,h,hump):
        w=(y1-y0)/2-.02; top=[(w*math.cos(a) if 0 else u*w,h+hump*(math.exp(-(u/.42)**2)-.10)+.035*math.cos(u*pi*1.0)*(abs(u)>.5)) for u in np.linspace(1,-1,33) for a in (0,)]; return prism('hb',[(-w,zb),(w,zb)]+top,.030,(x,(y0+y1)/2,0),'mah',(0,0,pi/2),.005)
    o+=[board(x0,.34,.86,.20),board(x1,.34,.62,.13)]; o.append(B('slat',(x1-x0-.04,y1-y0-.04,.03),((x0+x1)/2,(y0+y1)/2,.375),'oak',.002)); join(o,'Bed')
    mt=B('Mattress',(x1-x0-.06,y1-y0-.05,.20),((x0+x1)/2,(y0+y1)/2,.50),'cream',.05,seg=5)
    # the quilt is dropped on the bed
    cx=(x0+x1)/2+.20; cy=(y0+y1)/2-.055; qw,qd=1.36,1.22
    q=sheet('Quilt',lambda u,v:(cx+(u-.5)*qw,cy+(v-.5)*qd,.665+.004*math.sin(u*40)*math.sin(v*37)),104,92,'quilt',(1,1))
    cols=[]
    for a in (mt,bpy.data.objects['Bed']): m=a.modifiers.new('c','COLLISION'); a.collision.thickness_outer=.006; a.collision.cloth_friction=18
    # rails are widened for the fall so the hem hangs clear of them
    m=q.modifiers.new('cloth','CLOTH'); s=m.settings; s.quality=7; s.mass=.35; s.tension_stiffness=22; s.compression_stiffness=22; s.shear_stiffness=8; s.bending_stiffness=.9; s.air_damping=2.5; m.collision_settings.distance_min=.006; m.collision_settings.use_self_collision=False; m.collision_settings.collision_quality=3
    sc=bpy.context.scene; m.point_cache.frame_start=1; m.point_cache.frame_end=60
    for f in range(1,61): sc.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(q.evaluated_get(dg)); q.modifiers.clear(); q.data=me
    for p in me.polygons: p.use_smooth=True
    for a in (mt,bpy.data.objects['Bed']): a.modifiers.clear()
    q.modifiers.new('t','SOLIDIFY').thickness=.012; q.modifiers.new('s','SUBSURF').render_levels=1; sc.frame_set(1)
    def pillow(nm,w,d,h,loc,rot,mt):
        def f(u,v):
            a,b=u*2-1,v*2-1; e=(max(0,1-abs(a)**3.2)*max(0,1-abs(b)**3.2))**.42; k=1-.07*(1-abs(b)**2)*(abs(a)**4); k2=1-.07*(1-abs(a)**2)*(abs(b)**4); return (a*w/2*k2,b*d/2*k,e)
        o=[]
        for sg in (1,-1): o.append(sheet('p',lambda u,v,sg=sg:(f(u,v)[0],f(u,v)[1],sg*f(u,v)[2]*h/2+.003*math.sin(u*21+v*9)*f(u,v)[2]),36,28,mt,(5,4)))
        j=join(o,nm); j.location=loc; j.rotation_euler=rot; return j
    pillow('Pillow.A',.42,.62,.17,(x0+.25,(y0+y1)/2+.06,.70),(0,-.42,.05),'cream'); pillow('Pillow.B',.30,.32,.13,(x0+.42,(y0+y1)/2-.10,.725),(0,-.55,-.28),'red')
def toybox():
    x,y=-1.30,2.80; w,d,h=.66,.42,.245; o=[]
    for s in (-1,1): o+=[B('t',(w,.016,h),(x,y+s*(d-.016)/2,h/2+.012),'redpaint',.003),B('t',(.016,d-.034,h),(x+s*(w-.016)/2,y,h/2+.012),'redpaint',.003)]
    o.append(B('t',(w-.02,d-.02,.014),(x,y,.02),'oak',.002)); 
    for s in (-1,1): o.append(B('f',(.05,.05,.02),(x+s*(w/2-.05),y-d/2+.05,.006),'mah',.004))
    for s in (-1,1):
        for z in (.035,h-.012): o.append(B('br',(.045,.004,.040),(x+s*(w/2-.020),y-d/2-.002,z+.005),'brass',.0015))
    for k in range(3): cx=x+(k-1)*.19; o.append(prism('star',[((.046 if i%2==0 else .019)*math.sin(i*pi/5),(.046 if i%2==0 else .019)*math.cos(i*pi/5)) for i in range(10)],.003,(cx,y-d/2-.002,h/2-.005),'trim',bev=0)) if k!=1 else None
    join([q for q in o if q],'ToyBox')
    l=[B('l',(w+.024,d+.024,.026),(x,y,h+.026),'redpaint',.006),B('l',(w+.024,.012,.03),(x,y-d/2-.008,h+.008),'redpaint',.003)]; join(l,'ToyBoxLid',(x,y+d/2,h+.014))
    join([B('la',(.050,.006,.055),(x,y-d/2-.017,h-.004),'brass',.002),lathe('lk',[(0,0),(.013,0),(.013,.008),(0,.010)],(x,y-d/2-.020,h-.012),'brass',18,(pi/2,0,0))],'ToyBoxLatch')
def nightstand():
    x,y=X0+.26,2.36; w,d,h=.44,.36,.60; o=[B('n',(w,d,h-.09),(x,y,.09+(h-.09)/2),'mah',.005),B('n',(w+.05,d+.05,.026),(x,y,h+.012),'mah',.009,seg=3),B('n',(w+.03,d+.03,.04),(x,y,.085),'mah',.008)]
    for sx in (-1,1):
        for sy in (-1,1): o.append(lathe('ft',[(0,0),(.018,0),(.026,.02),(.020,.045),(.030,.07),(0,.07)],(x+sx*(w/2-.03),y+sy*(d/2-.03),0),'mah',16))
    for k in range(3): o+=drawer((w-.06,.135),(x,y-d/2-.004,.19+k*.158),0,n=2)
    join(o,'Nightstand'); t=h+.026
    join([lathe('l',[(0,0),(.050,0),(.052,.008),(.036,.014),(.062,.05),(.074,.085),(.066,.125),(.030,.155),(.022,.165),(.026,.172),(0,.176)],(x-.05,y+.03,t),'china',32),lathe('l',[(.0745,.080),(.0752,.085),(.0745,.090)],(x-.05,y+.03,t),'c_red',32),lathe('l',[(.0655,.048),(.0665,.052),(.0672,.056)],(x-.05,y+.03,t),'c_red',32),lathe('l',[(0,.17),(.010,.17),(.008,.24),(0,.24)],(x-.05,y+.03,t),'brass',16)],'LampBase')
    n=48; sheet('LampShade',lambda u,v:(x-.05+math.cos(u*2*pi)*(.150-.080*v)*(1+.012*math.cos(u*2*pi*24)),y+.03+math.sin(u*2*pi)*(.150-.080*v)*(1+.012*math.cos(u*2*pi*24)),t+.185+.165*v),192,8,'shade')
    join([lathe('r',[(.151,.180),(.156,.185),(.151,.190)],(x-.05,y+.03,t),'brass',48),lathe('r',[(.070,.347),(.074,.350),(.070,.354)],(x-.05,y+.03,t),'brass',48),lathe('r',[(0,.35),(.008,.352),(.012,.366),(0,.378)],(x-.05,y+.03,t),'brass',16)],'LampTrim'); lathe('Bulb',[(0,.20),(.022,.215),(.026,.24),(.014,.27),(0,.275)],(x-.05,y+.03,t),'bulb',16)
    lathe('Glass',[(.022,.0),(.026,.075),(.024,.075),(.020,.006),(0,.006)],(x+.13,y-.09,t),'glass',24); B('BookBed',(.13,.18,.022),(x+.115,y+.07,t+.011),'book1',.003,rot=(0,0,.3))
def rose(p,r,mt,tilt=(0,0),seed=0):
    R_=random.Random(seed); o=[]
    for k in range(13):
        f=k/12; rad=r*(.22+.78*f); a0=k*2.4; op=.25+f*.85; ww=1.25-.35*f
        def fn(u,v,rad=rad,a0=a0,op=op,ww=ww,f=f):
            a=a0+(u-.5)*2*ww; h=v; rr=rad*(.30+.85*math.sin(min(1,h)*pi*.52)**.8+.22*f*h**4) ; z=r*((1.15-.30*f)*h-.32*f*h**5)-r*.3; e=1+.10*(1-abs(u-.5)*2)*h; return (math.cos(a)*rr*e,math.sin(a)*rr*e,z)
        o.append(sheet('pt',fn,7,5,mt))
    j=join(o,'Rose'); j.location=p; j.rotation_euler=(tilt[0],tilt[1],R_.random()*6); return j
def dog(p,s,rz):
    """a small black china dog, sitting up, ears pricked"""
    S=[((0,.02,.30),(.105,.12,.20),(.35,0,0)),((0,-.045,.40),(.092,.095,.15),(.1,0,0)),((.075,.09,.14),(.07,.13,.11),(.2,0,0)),((-.075,.09,.14),(.07,.13,.11),(.2,0,0)),((0,-.055,.57),(.052,.060,.13),(-.15,0,0)),((0,-.085,.70),(.058,.075,.058),(0,0,0)),((0,-.165,.682),(.034,.075,.032),(-.06,0,0)),((.075,.0,.04),(.040,.11,.035),(0,0,0)),((-.075,.0,.04),(.040,.11,.035),(0,0,0))]
    o=[]
    for c,r,e in S:
        bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=20,v_segments=12,radius=1); me=bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); q=link(me,'s','blackchina'); q.matrix_world=Matrix.Translation(c)@Euler(e).to_matrix().to_4x4()@Matrix.Diagonal((*r,1)); o.append(q)
    for sx in (-1,1): o.append(tube('l',[(sx*.050,-.095,.40),(sx*.052,-.115,.22),(sx*.052,-.120,.06),(sx*.052,-.135,.022)],lambda t:.036-.012*t,'blackchina',14)); o.append(lathe('e',[(.026,0),(.020,.05),(.004,.125),(0,.13)],(sx*.034,-.062,.735),'blackchina',12,(-.12,sx*.10,0)))
    j=join(o,'ChinaDog'); m=j.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.011; m2=j.modifiers.new('s','SMOOTH'); m2.iterations=4; m2.factor=.6
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(j.evaluated_get(dg)); j.modifiers.clear(); j.data=me; me.materials.clear(); me.materials.append(M['blackchina']); me.uv_layers.new(name='UVMap')
    for q in me.polygons: q.use_smooth=True
    j.matrix_world=Matrix.Translation(p)@Matrix.Rotation(rz,4,'Z')@Matrix.Scale(s,4); return j
def fireplace():
    x,y=.62,D-.0; w=1.18; o=[]; h=1.02; d=.20
    for s in (-1,1): o+=[B('p',(.17,d,h-.10),(x+s*(w/2-.085),y-d/2,(h-.10)/2),'mah',.008),B('p',(.11,.02,h-.46),(x+s*(w/2-.085),y-d-.006,.46),'mah',.008),B('p',(.20,d+.03,.12),(x+s*(w/2-.085),y-d/2-.012,.06),'mah',.01),lathe('ro',[(0,0),(.044,0),(.044,.006),(.036,.012),(.030,.008),(.018,.016),(0,.018)],(x+s*(w/2-.085),y-d-.004,h-.17),'mah',26,(pi/2,0,0)),lathe('col',[(0,.12),(.030,.12),(.030,.145),(.020,.155),(.024,.30),(.022,.62),(.020,.70),(.030,.71),(.030,.735),(0,.735)],(x+s*(w/2-.085),y-d-.026,0),'mah',20)]
    o+=[B('fr',(w-.30,d,.22),(x,y-d/2,h-.21),'mah',.008)]
    ar=[(u*.36,-.10+ .06*math.cos(u*pi/2)**.7) for u in np.linspace(1,-1,21)]; o.append(prism('ap',[(-.42,.10),(.42,.10)]+ar if 0 else [(-.42,.08),(-.42,-.12)]+[(-a,b) for a,b in ar]+[(.42,-.12),(.42,.08)],.03,(x,y-d-.008,h-.26),'mah',bev=.003))
    for k,(ww,dd,t,z) in enumerate(((w+.02,d+.04,.03,h-.09),(w+.07,d+.07,.03,h-.06),(w+.14,d+.11,.035,h-.026))): o.append(B('m',(ww,dd,t),(x,y-dd/2,z),'mah',.010,seg=3))
    join(o,'Fireplace'); b=[]
    for s in (-1,1): b.append(B('b',(.10,d-.02,.70),(x+s*.37,y-d/2+.005,.35),'brick',.003))
    b+=[B('b',(.86,.02,.74),(x,y-.012,.37),'soot',0),B('b',(.72,d-.02,.03),(x,y-d/2,.015),'soot',.003),B('b',(.72,d,.05),(x,y-d/2,.70),'soot',0)]
    join(b,'Firebox'); hs=[]
    for i in range(6): hs.append(B('h',(.215,.17,.028),(x-.55+i*.22,y-d-.10,.014),'stone',.005))
    hs+=[B('h',(1.34,.022,.04),(x,y-d-.195,.02),'mah',.005)]; join(hs,'Hearth')
    l=[]
    for i,(dx,dy,z,a,r) in enumerate(((-.02,-.07,.085,.06,.032),(.03,-.13,.082,-.09,.030),(.0,-.10,.140,.35,.027))): l.append(tube('lg',[(x+dx-.20*math.cos(a),y+dy-.20*math.sin(a)*.3,z),(x+dx,y+dy,z+.006),(x+dx+.20*math.cos(a),y+dy+.20*math.sin(a)*.3,z+.02*(i==2))],r,'soot',12))
    for i in range(26): B0=bmesh.new(); bmesh.ops.create_icosphere(B0,subdivisions=1,radius=RND.uniform(.010,.022)); me=bpy.data.meshes.new('e'); B0.to_mesh(me); B0.free(); e=link(me,'e','ember'); e.location=(x+RND.uniform(-.2,.2),y-RND.uniform(.05,.15),RND.uniform(.035,.07)); l.append(e)
    for k in (-1,1): l+=[tube('gr',[(x+k*.17,y-.18,.03),(x+k*.17,y-.185,.13),(x+k*.17,y-.18,.17)],.007,'iron',10),lathe('gb',[(0,0),(.014,.004),(.016,.014),(.010,.026),(0,.028)],(x+k*.17,y-.18,.165),'brass',14)]
    for z in (.05,.09): l.append(tube('gr',[(x-.17,y-.183,z),(x+.17,y-.183,z)],.005,'iron',8))
    join(l,'Fire')
    for k,(yy,ww,hh,dx) in enumerate(((-.085,.40,.36,0),(-.125,.30,.26,.03))): f=sheet(f'Flame{k}',lambda u,v:(x+dx+(u-.5)*ww*(1 if k==0 else -1),y+yy,.07+v*hh),1,1,'flame'); f.visible_shadow=False
    z=h-.008
    # on the mantel
    vx=x-.44; vy=y-.13
    join([lathe('v',[(0,0),(.036,0),(.038,.008),(.030,.016),(.052,.06),(.060,.10),(.050,.145),(.028,.175),(.026,.19),(.040,.205),(.036,.205),(.022,.19),(.0,.18)],(vx,vy,z),'china',30)]+[lathe('v',[(.0605,.094),(.0612,.10),(.0605,.106)],(vx,vy,z),'c_red',30)],'Vase')
    for i in range(12):
        a=i*2.4; r=.018*math.sqrt(i); tz=z+.300-6.0*r*r+RND.uniform(-.005,.008); tx,ty=vx+math.cos(a)*r*1.45,vy+math.sin(a)*r*1.05; tube('Stem',[(vx,vy,z+.19),((vx+tx)/2,(vy+ty)/2,z+.235),(tx,ty,tz-.01)],.0025,'leaf',6); k=r/.062; rose((tx,ty,tz),(.040,.034,.037)[i%3],'roselight' if i%3==1 else 'rose',(-math.sin(a)*.75*k,math.cos(a)*.75*k),i)
    for i in range(18):
        a=i*.75; q=sheet('Leaf',lambda u,v:((v*.066),(u-.5)*.034*math.sin(pi*min(1,v*.92+.06)),.012*math.sin(v*2.4)+abs(u-.5)*.012),4,6,'leaf'); q.location=(vx+math.cos(a)*.030,vy+math.sin(a)*.026,z+.212+(i%3)*.016); q.rotation_euler=(0,-.15+.28*(i%2),a)
    cx=x+.40; cy=y-.13; c=[lathe('c',[(0,0),(.042,0),(.042,.006),(.018,.014),(.010,.03),(.016,.045),(.008,.06),(.008,.115),(.014,.125),(.008,.135),(.008,.165),(0,.165)],(cx,cy,z),'brass',24)]; wx=[]
    for k in (-1,0,1):
        X=cx+k*.075; Z=z+(.165 if k==0 else .145)
        if k: c.append(tube('arm',[(cx+k*.075*math.sin(t*pi/2)*1.0,cy,z+.115-.022*math.sin(t*pi)+.03*max(0,t-.6)*2.4) for t in np.linspace(0,1,14)],.0045,'brass',10))
        c.append(lathe('cup',[(0,0),(.016,.004),(.018,.010),(.010,.012),(.010,.024),(0,.024)],(X,cy,Z),'brass',18)); wx.append(lathe('w',[(0,0),(.0075,0),(.007,.075+.012*k),(.004,.079+.012*k),(0,.080+.012*k)],(X,cy,Z+.018),'wax',12)); wx.append(tube('wk',[(X,cy,Z+.095+.012*k),(X+.002,cy,Z+.108+.012*k)],.0012,'soot',6))
    join(c,'Candelabra'); join(wx,'Candles')
    # a clock, and three dogs that look at the door
    kx=x-.03; join([prism('ck',[(-.085,0),(.085,0),(.085,.10)]+[(.085*math.cos(a),.10+.085*math.sin(a)) for a in np.linspace(0,pi,19)]+[(-.085,.10)],.07,(kx,y-.12,z+.014),'mah'),B('ck',(.20,.085,.016),(kx,y-.12,z+.008),'mah',.004),lathe('ckr',[(.062,0),(.068,0),(.068,.008),(.061,.006)],(kx,y-.155,z+.108),'brass',36,(pi/2,0,0))],'ClockCase')
    n=36; f=sheet('ClockFace',lambda u,v:(kx+(u-.5)*.124,y-.1565,z+.108+(v-.5)*.124),1,1,'clock'); me=f.data; bm=bmesh.new(); uvl=bm.loops.layers.uv.new('UVMap'); vs=[bm.verts.new((kx+.0615*math.cos(2*pi*i/n),y-.1565,z+.108+.0615*math.sin(2*pi*i/n))) for i in range(n)]; fc=bm.faces.new(vs)
    for i,l in enumerate(fc.loops): l[uvl].uv=(.5+.5*math.cos(2*pi*i/n),.5+.5*math.sin(2*pi*i/n))
    bm.to_mesh(me); bm.free()
    for i,(dx,s) in enumerate(((.115,.150),(.190,.185),(.262,.150))): dog((x+dx,y-.135-.012*(i==1),z+.0),s,-1.05)
    # pictures over it
    pic('Pic.Sea','pic3',.50,.38,(x,D-.004,1.74),(.03,0,0),'mah',.040,.03); pic('Pic.Fern','pic2',.19,.24,(x-.50,D-.004,1.62),(.02,0,-0),'brass',.018); pic('Pic.Mother','pic1',.19,.24,(x+.50,D-.004,1.64),(.02,.03,0),'mah',.022)
def wardrobe():
    x0,x1,y0,y1=1.66,X1-.04,D-.56,D-.03; w=x1-x0; d=y1-y0; cx=(x0+x1)/2; cy=(y0+y1)/2; h=1.98
    o=[B('w',(w,d,h-.12),(cx,cy,.12+(h-.12)/2),'mah',.006),B('w',(w+.05,d+.03,.12),(cx,cy-.012,.06),'mah',.010),B('w',(w+.05,d+.04,.035),(cx,cy-.015,h+.01),'mah',.012,seg=3),B('w',(w+.11,d+.07,.03),(cx,cy-.03,h+.042),'mah',.012,seg=3),prism('cr',[(-w/2-.04,0),(w/2+.04,0),(w/2+.02,.03)]+[(u*w/2,.03+.10*math.cos(u*pi/2)**1.4) for u in np.linspace(.9,-.9,21)]+[(-w/2-.02,.03)],.03,(cx,y0-.03,h+.055),'mah')]
    for s in (-1,1):
        X=cx+s*(w/4-.004); dw=w/2-.05; o.append(B('dr',(dw,.020,1.36),(X,y0-.008,1.16),'mah',.005))
        for z,hh in ((.80,.44),(1.42,.68)): o+=[B('pn',(dw-.09,.014,hh),(X,y0-.018,z),'mah',.007),B('pn',(dw-.14,.012,hh-.05),(X,y0-.026,z),'mah',.010)]
        o.append(knob((cx+s*.028,y0-.018,1.10),(pi/2,0,0),.013)); o.append(lathe('col',[(0,.44),(.022,.44),(.022,.47),(.014,.48),(.017,1.0),(.014,1.82),(.022,1.83),(.022,1.86),(0,1.86)],(cx+s*(w/2-.012),y0-.004,0),'mah',16))
    o+=drawer((w-.08,.24),(cx,y0-.006,.29),0,n=2); join(o,'Wardrobe')
    t=h+.058; lathe('HatBox',[(0,0),(.165,0),(.165,.15),(.172,.152),(.172,.20),(0,.202)],(cx+.13,cy+.02,t),'ochre',44); lathe('HatBoxBand',[(.1665,.060),(.1675,.062),(.1675,.088),(.1665,.09)],(cx+.13,cy+.02,t),'c_red',44)
    s=[B('s',(.34,.24,.12),(cx-.20,cy-.06,t+.06),'leather',.014,seg=3)]+[B('s',(.03,.246,.125),(cx-.20+k*.095,cy-.06,t+.06),'mah',.004) for k in(-1,1)]+[tube('h',[(cx-.24,cy-.182,t+.075),(cx-.235,cy-.205,t+.08),(cx-.165,cy-.205,t+.08),(cx-.16,cy-.182,t+.075)],.006,'brass',8)]; join(s,'Suitcase')
    g=[lathe('g',[(0,0),(.055,0),(.055,.01),(.014,.022),(.010,.05),(0,.05)],(cx-.20,cy-.05,t+.12),'brass',24)]; g.append(tube('ga',[(cx-.20+math.cos(a)*.105,cy-.05,t+.265+math.sin(a)*.105) for a in np.linspace(-2.0,1.3,30)],.004,'brass',8)); join(g,'GlobeStand')
    lathe('Globe',[(.094*math.sin(a),-.094*math.cos(a)) for a in np.linspace(0,pi,24)],(cx-.20,cy-.05,t+.265),'globe',40,(0,.35,.6)); me=bpy.data.objects['Globe'].data; n=40
    for i,p in enumerate(me.polygons):
        jj,ii=divmod(i,n); 
        for k,li in enumerate(p.loop_indices): me.uv_layers[0].data[li].uv=((ii+(k in(1,2)))/n,(jj+(k>1))/23)
def desk():
    x1=X1-.03; x0=x1-.56; y0,y1=1.02,2.38; h=.74; o=[B('t',(.60,y1-y0+.06,.032),((x0+x1)/2-.005,(y0+y1)/2,h-.016),'mah',.010,seg=3),B('t',(.50,y1-y0-.06,.15),((x0+x1)/2+.01,(y0+y1)/2,h-.107),'mah',.006)]
    for y in (y0+.05,y1-.05):
        for x in (x0+.05,x1-.05): o.append(leg(x,y,h/.70*.80,.036)); o.append(B('bl',(.065,.065,.17),(x,y,h-.115),'mah',.005))
    for k in range(3): o+=drawer(((y1-y0)/3-.07,.105),(x0+.045,y0+.075+(y1-y0-.15)*(k+.5)/3,h-.105),1)
    join(o,'Desk'); t=h
    # cake with seven candles
    cx,cy=x0+.24,y1-.30; join([lathe('s',[(0,0),(.055,0),(.050,.008),(.012,.02),(.010,.07),(.020,.078),(.105,.084),(.110,.092),(0,.090)],(cx,cy,t),'china',36)],'CakeStand')
    ck=[lathe('c',[(0,0),(.080,0),(.080,.075),(0,.075)],(cx,cy,t+.090),'sponge',40)]; n=72
    ic=sheet('i',lambda u,v:(cx+math.cos(u*2*pi)*(.0835+.003*math.sin(v*6)),cy+math.sin(u*2*pi)*(.0835+.003*math.sin(v*6)),t+.090+.082-v*(.026+.020*abs(math.sin(u*2*pi*5.5))**1.5+.010*math.sin(u*2*pi*3))),n,6,'icing'); ck+=[ic,lathe('c',[(0,.083),(.070,.0835),(.0835,.080),(.0835,.074)],(cx,cy,t+.090),'icing',40)]
    for i in range(10): a=i*2*pi/10; ck.append(lathe('ch',[(0,-.009),(.008,-.005),(.0095,0),(.007,.006),(0,.008)],(cx+math.cos(a)*.067,cy+math.sin(a)*.067,t+.182),'cherry',12))
    for i in range(7): a=i*2*pi/6; r=.036*(i<6); ck+=[lathe('cd',[(0,0),(.0032,0),(.0032,.050),(0,.051)],(cx+math.cos(a)*r,cy+math.sin(a)*r,t+.172),'wax' if i%2 else 'c_red',8),tube('wk',[(cx+math.cos(a)*r,cy+math.sin(a)*r,t+.222),(cx+math.cos(a)*r+.001,cy+math.sin(a)*r,t+.230)],.0008,'soot',5)]
    join(ck,'Cake')
    join([lathe('j',[(0,0),(.034,0),(.036,.01),(.034,.085),(.037,.09),(.033,.09),(.031,.01),(0,.01)],(x0+.42,y0+.22,t),'blue',26)]+[tube('p',[(x0+.42+math.cos(a)*.012,y0+.22+math.sin(a)*.012,t+.012),(x0+.42+math.cos(a)*.034,y0+.22+math.sin(a)*.034,t+.165+.02*math.sin(a*3))],.0042,c,7) for a,c in zip(np.linspace(0,5.6,7),('c_red','c_yellow','c_blue','c_green','c_orange','c_purple','c_teal'))],'PencilJar')
    flat('Paper1','draw1',.19,.25,(x0+.22,y0+.44,t+.002),pi/2+.2,.006,1); flat('Paper2','page',.19,.25,(x0+.26,y0+.62,t+.003),pi/2-.35,.008,2); flat('Paper3','page',.18,.24,(x0+.17,y0+.60,t+.006),pi/2+.55,.010,3)
    cupx,cupy=x0+.13,y0+.16; join([lathe('cs',[(0,0),(.030,0),(.052,.010),(.050,.012),(.028,.004),(0,.004)],(cupx,cupy,t),'china',28),lathe('cp',[(.014,.004),(.018,.006),(.032,.030),(.035,.048),(.033,.048),(.029,.030),(.0,.012)],(cupx,cupy,t),'china',28),tube('ch',[(cupx+.031+.016*math.sin(a),cupy,t+.030+.013*math.cos(a)) for a in np.linspace(0,pi,12)],.003,'china',8)],'Teacup')
    b=[]; z=t
    for i,(a,c) in enumerate(((.10,2),(-.12,0),(.25,3))): b.append(bookb((.15-.01*i,.21-.012*i,.030-.004*i),(x0+.40,y0+.88,z),c,a)); z+=.030-.004*i
    join(b,'DeskBooks')
def bookb(s,p,c,a):
    """a book lying down"""
    w,l,t=s; o=[B('bk',(w,l,.003),(0,0,.0015),f'book{c}',.001),B('bk',(w,l,.003),(0,0,t-.0015),f'book{c}',.001),B('sp',(.004,l,t),(-w/2,0,t/2),f'book{c}',.0015),B('pg',(w-.010,l-.012,t-.006),(-.002,0,t/2),'page',0)]; j=join(o,'book'); j.matrix_world=Matrix.Translation(p)@Matrix.Rotation(a,4,'Z'); return j
def booksrow(x0,x1,y,z,ax=0,hmax=.2,dr=-1):
    """standing books, spines facing dr on the other axis"""
    o=[]; x=x0
    while x<x1-.02:
        t=RND.uniform(.014,.034); h=hmax*RND.uniform(.74,1); d=RND.uniform(.10,.13); c=RND.randrange(7); lean=0
        if x+t>x1: break
        q=[B('b',(t,d,h),(x+t/2,y-dr*d/2,z+h/2),f'book{c}',.003)]; q+=[B('g',(t+.0006,.0016,.004),(x+t/2,y+dr*.0004,z+h*k),'brass',0) for k in ((.18,.82) if RND.random()<.6 else (.75,.80))]; o+=q; x+=t+.0015
    if ax: 
        for q in o: q.matrix_world=Matrix.Rotation(pi/2,4,'Z')@q.matrix_basis
    return o
def bookcase():
    x1=X1-.02; d=.24; y0,y1=2.50,3.14; h=1.16; o=[]
    for y in (y0,y1): o.append(B('s',(d,.022,h),(x1-d/2,y,h/2),'mah',.004))
    zs=(.06,.42,.78,h)
    for z in zs: o.append(B('s',(d+(.03 if z==h else 0),y1-y0+(.06 if z==h else 0),.022),(x1-d/2,(y0+y1)/2,z),'mah',.005))
    o.append(B('s',(.01,y1-y0,h),(x1-.006,(y0+y1)/2,h/2),'mah',0)); join(o,'Bookcase')
    b=[]
    for z,a,e in ((.071,.03,.50),(.431,.03,.40),(.791,.14,.60)): 
        r=booksrow(0,e-a,0,0,0,.27,-1)
        for q in r: q.matrix_world=Matrix.Translation((x1-d+.03,y0+a+.01,z))@Matrix.Rotation(-pi/2,4,'Z')@Matrix.Translation((-(e-a),0,0))@q.matrix_basis; b.append(q)
    join(b,'Books.Case')
    blocks((x1-.13,y1-.12,.431)); 
    # ginger jar
    lathe('GingerJar',[(0,0),(.040,0),(.044,.01),(.066,.06),(.076,.11),(.066,.155),(.040,.175),(.040,.182),(.048,.184),(.044,.20),(.022,.218),(.010,.222),(.014,.234),(0,.242)],(x1-.13,y0+.16,h+.011),'blue',32)
def blocks(p):
    r=random.Random(3); o=[]
    for dx,dy,dz,c,a in ((0,-.05,0,'c_red',.2),(.0,.02,0,'c_yellow',-.15),(0,-.012,.05,'c_teal',.4)): o.append(B('bl',(.048,.048,.048),(p[0]+dx,p[1]+dy,p[2]+.025+dz),c,.004,rot=(0,0,a)))
    return join(o,'Blocks')
def chair(p,rz):
    o=[]; h=.44
    for sx in (-1,1): o.append(lathe('l',[(0,0),(.012,0),(.016,.10),(.022,.16),(.014,.18),(.020,.22),(.018,.42),(0,.42)],(sx*.165,-.16,0),'mah',14)); o.append(tube('b',[(sx*.155,.17,0),(sx*.155,.165,.42),(sx*.160,.19,.70),(sx*.165,.235,.96)],.015,'mah',12)); o.append(tube('r',[(sx*.162,-.16,.17),(sx*.155,.17,.17)],.009,'mah',10))
    o+=[tube('r',[(-.163,-.0,.17),(.163,-.0,.17)],.009,'mah',10),B('st',(.40,.39,.028),(0,0,h),'mah',.012,seg=3)]
    o.append(prism('top',[(-.19,0),(.19,0)]+[(u*.20,.07+.045*math.cos(u*pi/2)) for u in np.linspace(1,-1,17)],.022,(0,.225,.86),'mah',(-.18,0,0)))
    for k in range(5): x=(k-2)*.062; o.append(tube('s',[(x,.166,.45),(x*1.05,.185,.66),(x*1.1,.222,.89)],lambda t:.0065+.003*math.sin(t*pi),'mah',10))
    sheetc=lathe('cush',[(0,.0),(.13,.0),(.165,.012),(.17,.024),(.155,.038),(.08,.046),(0,.045)],(0,-.01,h+.013),'red',32); o.append(sheetc); j=join(o,'Chair'); j.location=p; j.rotation_euler=(0,0,rz); return j
def rug_():
    cx,cy,w,d=-.02,1.50,2.72,1.90; f=lambda u,v:(cx+(u-.5)*w,cy+(v-.5)*d,.010+.0022*math.sin(u*9+v*5)+.0016*math.sin(v*17-u*4)+.030*max(0,(u-.93)/.07)**2*max(0,(.10-v)/.10)**1.0)
    o=sheet('Rug',f,90,64,'rug'); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.010; m.offset=-1
    fr=[]
    for s in (0,1):
        n=150
        for i in range(n):
            v=(i+.5)/n; p=Vector(f(s,v)); sx=-1 if s==0 else 1; a=RND.uniform(-.35,.35); L=RND.uniform(.050,.066); z=.004+.026*max(0,(s-.93)/.07)**2*max(0,(.10-v)/.10); fr.append(tube('f',[(p.x-sx*.004,p.y,p.z-.004),(p.x+sx*L*.5,p.y+a*.010,z+.003),(p.x+sx*L,p.y+a*.034,.0035 if z<.01 else z)],.0028,'fringe',5))
    join(fr,'RugFringe')
def crayon(c,p,rz,s=1.0,roll=0):
    w=c+'_w'
    if w not in M: b=M[c].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value; mat(w,tuple(.55*x+.45*y for x,y in zip(b[:3],(.80,.70,.55))),rough=.85)
    q=join([lathe('cy',[(0,0),(.0078,0),(.0082,.001),(.0082,.098),(.0074,.1005),(.0040,.1115),(.0034,.1122),(0,.1124)],(0,0,0),c,20),lathe('wr',[(.0083,.006),(.0088,.0062),(.0088,.086),(.0083,.0862)],(0,0,0),w,20)]+[lathe('ln',[(.00885,a),(.0090,a+.0003),(.0090,a+.0017),(.00885,a+.002)],(0,0,0),c,20) for a in (.011,.0155,.074,.0785)]+[lathe('lb',[(.00885,.030),(.0089,.0302),(.0089,.060),(.00885,.0602)],(0,0,0),c,20)],'Crayon.'+c)
    q.matrix_world=Matrix.Translation(p)@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(pi/2,4,'Y')@Matrix.Rotation(roll,4,'Z')@Matrix.Scale(s,4); return q
def play():
    """where Noor will sit: her book open on the rug, crayons round it"""
    z=.013; cx,cy=-.10,1.02; a=.14
    def pg(u,v): x=(u-.5)*.46; q=abs(u-.5)*2; return (x,(v-.5)*.31,.006+.016*math.sin(min(1,q*1.15)*pi)**.8*(q<.87 or 1)*(1-.55*q)+.003*q)
    o=sheet('ColouringBook',pg,40,8,'colouring'); o.matrix_world=Matrix.Translation((cx,cy,z))@Matrix.Rotation(a,4,'Z'); k=B('BookCover',(.475,.322,.004),(cx,cy,z+.003),'c_red',.001,rot=(0,0,a))
    for c,x,y,r in (('c_blue',.24,.86,.5),('c_yellow',.33,1.02,2.2),('c_green',.27,1.13,-.5),('c_purple',-.45,1.10,.9),('c_orange',.38,.90,1.2),('c_brown',-.40,.92,2.6),('c_teal',.44,1.12,.15)): crayon(c,(x,y,z+.011),r,.95,x*9)
    crayon('c_red',(-.02,.36,.0095),.42,1.05)
    bx=[B('t',(.13,.10,.004),(.50,1.30,z+.002),'c_yellow',.001),B('t',(.13,.003,.03),(.50,1.25,z+.016),'c_yellow',.001),B('t',(.13,.003,.03),(.50,1.35,z+.016),'c_yellow',.001),B('t',(.003,.10,.03),(.435,1.30,z+.016),'c_yellow',.001),B('t',(.003,.10,.03),(.565,1.30,z+.016),'c_yellow',.001)]; join(bx,'CrayonTin')
    flat('FloorDrawing','draw3',.21,.28,(-.62,1.42,z+.002),.5,.010,7); flat('FloorDrawing2','draw2',.21,.28,(.86,1.12,z+.002),-.35,.012,8)
    lathe('Ball',[(.085*math.sin(t),.085-.085*math.cos(t)) for t in np.linspace(0,pi,24)],(-.10,2.50,0),'c_red',36,(0,0,0)); 
    for k in (-1,1): lathe('BallBand',[(.0835,.085+k*.012-.004),(.0862,.085+k*.012-.003),(.0862,.085+k*.012+.003),(.0835,.085+k*.012+.004)],(-.10,2.50,0),'trim',36)
    # her slippers, by the bed
    for i,(x,y,r) in enumerate(((-.60,2.50,.25),(-.49,2.44,-.15))):
        q=sheet('sl',lambda u,v:((.036+.012*math.sin(min(1,v*1.1)*pi*.9))*math.cos(u*pi)*(1 if v<.98 else 0),(v-.5)*.17,.004+.040*math.sin(u*pi)*max(0,math.sin((v-.36)/.64*pi*.62+.35))*(v>.36)),14,18,'red'); q2=lathe('so',[(0,0),(.043,0),(.045,.004),(.043,.008),(0,.009)],(0,0,0),'leather',24); q2.scale=(1,2.0,1); j=join([q,q2],'Slipper'); j.location=(x,y,0); j.rotation_euler=(0,0,r)
def walls():
    # shelf over the bed
    x0,x1=-1.98,-1.08; z=1.62; y=D; o=[B('s',(x1-x0,.17,.020),((x0+x1)/2,y-.085,z),'mah',.005),B('s',(x1-x0,.17,.020),((x0+x1)/2,y-.085,z+.30),'mah',.005),B('s',(.020,.17,.32),(x0+.0,y-.085,z+.15),'mah',.005),B('s',(.020,.17,.32),(x1,y-.085,z+.15),'mah',.005),B('s',(x1-x0,.008,.30),((x0+x1)/2,y-.005,z+.15),'mah',0)]; join(o,'Shelf')
    join(booksrow(x0+.02,x0+.52,y-.155,z+.010,0,.25,-1),'Books.Shelf'); q=bookb((.13,.19,.028),(x1-.20,y-.09,z+.010),4,pi/2+.1); bookb((.12,.17,.024),(x1-.21,y-.09,z+.038),0,pi/2-.12)
    pic('Pic.Small','pic2',.11,.14,(x0+.70,y-.05,z+.39),(-.14,0,.1),'brass',.012); lathe('Bowl',[(0,0),(.024,0),(.030,.008),(.060,.045),(.064,.055),(.060,.055),(.026,.012),(0,.010)],(x1-.16,y-.085,z+.310),'blue',30)
    lathe('Bottle',[(0,0),(.026,0),(.028,.01),(.028,.075),(.010,.10),(.010,.13),(.013,.132),(.013,.14),(0,.14)],(x0+.12,y-.085,z+.310),'blue',24)
    # her drawings, taped up; the left wall is the one with the door
    def tape(nm,mt,w,h,wall,a,z,r):
        def f(u,v): return ((u-.5)*w,-.003-.010*max(0,.35-v)**1.5*4*(.4+u*.6),(v-.5)*h)
        q=sheet(nm,f,8,10,mt); t=B('tp',(.055,.0012,.020),(0,-.0045,h/2-.002),'tape',0,rot=(0,RND.uniform(-.3,.3),0)); j=join([q,t],nm)
        j.matrix_world=(Matrix.Translation((a,D-.002,z)) if wall=='b' else Matrix.Translation((X0+.002,a,z))@Matrix.Rotation(pi/2,4,'Z'))@Matrix.Rotation(r,4,'Y')
    tape('Drawing.Door','draw4',.20,.27,'l',1.98,1.30,.05); tape('Drawing.Elephant','draw2',.20,.27,'l',2.24,1.46,-.07); tape('Drawing.Family','draw3',.20,.27,'l',2.20,1.12,.03); tape('Drawing.House','draw1',.20,.27,'b',-.72,1.30,-.05); tape('Drawing.Door2','draw4',.17,.23,'b',-.44,1.46,.08)
def ceiling():
    cx,cy=0.1,1.75; join([lathe('r',[(0,0),(.17,0),(.165,-.012),(.13,-.018),(.12,-.030),(.05,-.034),(0,-.04)],(cx,cy,H),'trim',44),tube('c',[(cx,cy,H-.03),(cx,cy,H-.42)],.004,'iron',8),lathe('h',[(0,0),(.018,0),(.022,-.03),(.040,-.045),(0,-.05)],(cx,cy,H-.41),'brass',22)],'CeilingRose')
    sheet('PendantShade',lambda u,v:(cx+math.cos(u*2*pi)*(.045+.135*v**1.5)*(1+.03*v*math.cos(u*2*pi*12)),cy+math.sin(u*2*pi)*(.045+.135*v**1.5)*(1+.03*v*math.cos(u*2*pi*12)),H-.45-.11*v),144,10,'china').modifiers.new('s','SOLIDIFY').thickness=.004
def key(p,rz,s):
    """the brass key that winds the house, as large as the hand that left it"""
    o=[tube('sh',[(0,0,0),(.62,0,0)],lambda t:.030,'brass',20),lathe('c1',[(.030,0),(.045,.004),(.045,.03),(.030,.034)],(.0,0,0),'brass',24,(0,pi/2,0)),lathe('c2',[(.030,0),(.042,.004),(.042,.02),(.030,.024)],(.10,0,0),'brass',24,(0,pi/2,0))]
    n=60
    for sg in (-1,1): o.append(tube('bow',[(-.12+math.cos(a)*.115,sg*(.10+0)+math.sin(a)*.125,0) for a in np.linspace(0,2*pi,n)],.026,'brass',14,False))
    o.append(tube('bow',[(-.27+math.cos(a)*.10,math.sin(a)*.11,0) for a in np.linspace(0,2*pi,n)],.024,'brass',14,False))
    o+=[B('bit',(.15,.17,.030),(.50,-.10,0),'brass',.006),B('bit',(.030,.20,.034),(.50,-.115,0),'brass',.004)]
    j=join(o,'WindingKey'); j.matrix_world=Matrix.Translation(p)@Matrix.Rotation(rz,4,'Z')@Matrix.Scale(s,4); return j
def world():
    t=sheet('TableTop',lambda u,v:((u-.5)*26,-9+v*22,-.33),1,1,'walnut',(2.6,2.2)); 
    key((1.55,-1.75,-.30),2.72,1.0)
def beyond():
    # the room the house stands in: far lamps, out of focus, and evening at the window
    b=sheet('Backdrop',lambda u,v:((u-.5)*44,17,-3+v*19.2),1,1,'far'); b.visible_diffuse=False; b.visible_shadow=False
    q=sheet('Evening',lambda u,v:(X1+TH+.34,-.0+u*4.0,.35+v*2.5),1,1,'evening'); q.visible_shadow=False; q.visible_diffuse=False
def build():
    materials(); shell(); door(); curtains(); outside(); facade(); bed(); toybox(); nightstand(); fireplace(); wardrobe(); desk(); bookcase(); chair((1.52,1.60,0),-pi/2-.35); rug_(); play(); walls(); ceiling(); world(); beyond()
