from lib import *
pi=math.pi
W,D,H,TH=5.0,3.8,2.7,.08; X0,X1=-W/2,W/2
WY=(1.12,2.28); WZ=(.98,2.16); DY=(.72,1.58); DZ=2.02
def materials():
    mat('mah',tex='mahogany.jpg',nrm='mahogany_n.png',rgh='mahogany_r.png',scale=.9,ns=.5,Coat_Weight=.25,Coat_Roughness=.18)
    mat('floor',tex='floor.jpg',nrm='floor_n.png',rgh='floor_r.png',scale=1.6,ns=.7)
    mat('oak',tex='oak.jpg',nrm='oak_n.png',rgh='oak_r.png',scale=.8,ns=.5)
    mat('walnut',tex='walnut.jpg',nrm='walnut_n.png',rgh='walnut_r.png',scale=6,ns=.5,Coat_Weight=.15,Coat_Roughness=.3)
    mat('trim',tex='creampaint.jpg',nrm='painted_n.png',rough=.42,scale=1.2,ns=.35)
    mat('plaster',tex='creampaint.jpg',rough=.9,scale=3)
    mat('paper',tex='wallpaper.jpg',nrm='wallpaper_n.png',rough=.88,scale=1.05,ns=.6)
    mat('redpaint',tex='redpaint.jpg',nrm='painted_n.png',rough=.45,scale=1.6,ns=.5)
    mat('shingle',tex='shingle.jpg',nrm='shingle_n.png',rough=.75,scale=.9)
    mat('rug',tex='rug.jpg',nrm='rug_n.png',rough=.95); mat('fringe',(.70,.60,.44),rough=.95)
    mat('lace',tex='lace.png',rough=.9,alpha=True,scale=1); mat('quilt',tex='quilt.jpg',nrm='quilt_n.png',rough=.9,Sheen_Weight=.2)
    for n,s in (('cream',.12),('ochre',.12),('red',.12)): mat(n,tex=n+'.jpg',nrm=n+'_n.png',rough=.85,scale=s,Sheen_Weight=.25)
    mat('brass',(.80,.55,.22),rough=.26,Metallic=1); mat('iron',(.03,.028,.027),rough=.45,Metallic=.7); mat('china',(.88,.86,.80),rough=.12,Coat_Weight=.5); mat('blue',(.05,.10,.26),rough=.2,Coat_Weight=.5); mat('blackchina',(.012,.010,.010),rough=.10,Coat_Weight=.6)
    mat('shade',(.62,.035,.03),rough=.7,Transmission_Weight=0,Emission_Color=(1,.16,.06,1),Emission_Strength=.55); mat('bulb',(1,.8,.5),Emission_Color=(1,.72,.38,1),Emission_Strength=14)
    mat('dark',(.006,.005,.006),rough=1); mat('brick',(.20,.075,.05),rough=.9); mat('soot',(.02,.017,.015),rough=.95); mat('stone',(.42,.39,.34),rough=.7)
    mat('ember',(.1,.02,.01),rough=.9,Emission_Color=(1,.22,.03,1),Emission_Strength=5); mat('leaf',(.07,.12,.045),rough=.6); mat('rose',(.58,.10,.12),rough=.7); mat('roselight',(.80,.42,.38),rough=.7)
    mat('leather',(.17,.07,.035),rough=.5); mat('wax',(.90,.85,.72),rough=.4,Subsurface_Weight=.3,Subsurface_Scale=.01); mat('icing',(.86,.62,.60),rough=.4,Subsurface_Weight=.3,Subsurface_Scale=.01); mat('sponge',(.80,.68,.48),rough=.8); mat('cherry',(.36,.01,.015),rough=.1,Coat_Weight=.6)
    mat('pencil',(.13,.12,.12),rough=.9); mat('tape',(.72,.63,.42),rough=.5); mat('page',(.84,.79,.66),rough=.9)
    m=mat('far',tex='backdrop.jpg',rough=1); nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0]; nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Base Color'].default_value=(0,0,0,1); nt.links.remove(b.inputs['Base Color'].links[0]); b.inputs['Emission Strength'].default_value=1.0; mat('evening',(0,0,0),Emission_Color=(1,.74,.44,1),Emission_Strength=2.0)
    m=mat('flame',tex='flame.png',alpha=True,rough=1); nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0]; nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=5
    mat('glass',(.75,.85,.85),rough=.05,Alpha=.16)
    for i,f in enumerate(('draw1','draw2','draw3','draw4','colouring','pic1','pic2','pic3','clock','globe')): mat(f,tex=f+'.jpg',rough=.85 if i<8 else .35)
    for n,c in dict(c_red=(.55,.012,.014),c_blue=(.04,.10,.34),c_green=(.05,.22,.06),c_yellow=(.72,.42,.03),c_orange=(.70,.17,.02),c_brown=(.14,.05,.02),c_purple=(.18,.04,.22),c_teal=(.03,.24,.24)).items(): mat(n,c,rough=.38)
    for i,c in enumerate(((.23,.03,.03),(.05,.09,.07),(.07,.08,.14),(.35,.20,.07),(.40,.33,.22),(.13,.05,.03),(.30,.10,.07))): mat(f'book{i}',c,rough=.65)
def pic(name,mt,w,h,loc,rot,frame='mah',fw=.022,d=.02):
    """a picture lying in x-z facing -y"""
    o=[sheet(name,lambda u,v:((u-.5)*w,-d*.45,(v-.5)*h),1,1,mt)]
    if frame:
        for sx,sz,x,z in ((w+2*fw,fw,0,h/2+fw/2),(w+2*fw,fw,0,-h/2-fw/2),(fw,h,-w/2-fw/2,0),(fw,h,w/2+fw/2,0)): o.append(B('fr',(sx,d,sz),(x,-d/2,z),frame,.004))
    j=join(o,name); j.location=loc; j.rotation_euler=rot; return j
def flat(name,mt,w,h,loc,rz,curl=.006,seed=0):
    r=random.Random(seed); a,b,c=r.uniform(-1,1),r.uniform(-1,1),r.uniform(.4,1)
    o=sheet(name,lambda u,v:((u-.5)*w,(v-.5)*h,curl*(abs(u-.5)*2)**3*c+curl*.6*(abs(v-.5)*2)**4+curl*.12*math.sin(5*u+a*3)),10,10,mt); o.location=loc; o.rotation_euler=(0,0,rz); return o
# ------------------------------------------------------------------ the house
def quad(name,mt,P,sc=None):
    """flat wall skin, P=4 corners; uv in metres"""
    P=[Vector(p) for p in P]; u=(P[1]-P[0]); v=(P[3]-P[0]); s=sc or SC[mt]; me=bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in P],[],[(0,1,2,3)]); l=me.uv_layers.new(name='UVMap')
    ax=0 if abs(u.x)>abs(u.y) else 1
    for i,p in enumerate(P): l.data[i].uv=(p[ax]/s,p.z/s)
    return link(me,name,mt,False)
CLAP=.115
def clap(name,ax,at,a0,a1,z0,z1,out,holes=(),mt='redpaint'):
    """lapped boards on a wall lying along axis ax (0:x,1:y); out=+-1"""
    o=[]; n=int(round((z1-z0)/CLAP)); h=(z1-z0)/n
    for i in range(n):
        z=z0+(i+.5)*h; segs=[(a0,a1)]
        for ha,hb,hz0,hz1 in holes:
            if hz0-.02<z<hz1+.02: segs=[q for s,e in segs for q in ((s,min(e,ha)),(max(s,hb),e)) if q[1]-q[0]>.01]
        for s,e in segs:
            size=(e-s,.016,h+.016) if ax==0 else (.016,e-s,h+.016); loc=((s+e)/2,at+out*.010,z) if ax==0 else (at+out*.010,(s+e)/2,z); t=.10*out
            o.append(B('cl',size,loc,mt,.003,rot=(t,0,0) if ax==0 else (0,-t,0),grain=ax))
    return join(o,name)
def windowframe(name,ax,at,a,z,out,shut=False,nx=2,nz=3,depth=TH):
    """casing + sash; ax as in clap"""
    o=[]; P=lambda al,d,zz:(al,at+d,zz) if ax==0 else (at+d,al,zz); S=lambda al,d,zz:(al,d,zz) if ax==0 else (d,al,zz)
    w=a[1]-a[0]; h=z[1]-z[0]; c=(a[0]+a[1])/2; cz=(z[0]+z[1])/2; f=.045
    for sz,loc in ((S(w,.05,f),P(c,0,z[1]-f/2)),(S(w,.05,f),P(c,0,z[0]+f/2)),(S(f,.05,h),P(a[0]+f/2,0,cz)),(S(f,.05,h),P(a[1]-f/2,0,cz))): o.append(B('sash',sz,loc,'trim',.005))
    for i in range(1,nx): o.append(B('mun',S(.022,.03,h-f),P(a[0]+w*i/nx,0,cz),'trim',.004))
    for i in range(1,nz): o.append(B('mun',S(w-f,.03,.022),P(c,0,z[0]+h*i/nz),'trim',.004))
    for d in (1,-1):
        e=d*(depth/2+.010); cw=.085
        o+= [B('cas',S(w+2*cw+.03,.026,cw+.01),P(c,e,z[1]+cw/2),'trim',.006),B('cas',S(cw,.022,h+.02),P(a[0]-cw/2,e,cz),'trim',.006),B('cas',S(cw,.022,h+.02),P(a[1]+cw/2,e,cz),'trim',.006),B('cap',S(w+2*cw+.09,.05,.024),P(c,e+d*.008,z[1]+cw+.014),'trim',.006),B('sill',S(w+2*cw+.06,.10,.03),P(c,e+d*.03,z[0]-.012),'trim',.008),B('apron',S(w+2*cw-.02,.02,.06),P(c,e,z[0]-.055),'trim',.005)]
    return join(o,name)
def shutter(h,w=.24):
    o=[B('s',(.03,.022,h),(-w/2+.015,0,0),'trim',.003),B('s',(.03,.022,h),(w/2-.015,0,0),'trim',.003)]
    for z in (-h/2+.02,0,h/2-.02): o.append(B('s',(w,.022,.04),(0,0,z),'trim',.003))
    n=int(h/.034)
    for i in range(n): o.append(B('l',(w-.05,.006,.036),(0,0,-h/2+.05+i*(h-.1)/(n-1)),'trim',.0015,rot=(.6,0,0)))
    return join(o,'Shutter')
def shell():
    # boards run toward the back wall
    n=34; bw=W/n; fl=[]
    for i in range(n):
        y=-.02; x=X0+(i+.5)*bw
        while y<D-.01:
            L=min(RND.uniform(1.1,2.1),D-y); 
            if D-y-L<.3: L=D-y
            fl.append(B('b',(bw-.004,L-.004,.03),(x,y+L/2,-.015),'floor',.0035,grain=1,col=RND.randrange(8))); y+=L
    join(fl,'Floor'); B('Subfloor',(W+.02,D+.04,.05),(0,D/2,-.062),'dark',0)
    e=.001
    quad('Wall.Back','paper',[(X0,D-e,0),(X1,D-e,0),(X1,D-e,H),(X0,D-e,H)])
    for nm,x,hy,hz in (('Left',X0+e,DY,(0,DZ)),('Right',X1-e,WY,WZ)):
        q=[]
        for a,b,c,d in ((0,hy[0],0,H),(hy[1],D,0,H),(hy[0],hy[1],hz[1],H),(hy[0],hy[1],0,hz[0])):
            if d-c>1e-3: q.append(quad('q','paper',[(x,a,c),(x,b,c),(x,b,d),(x,a,d)]))
        join(q,'Wall.'+nm)
    # the timber behind the paper, with its cut edges showing at the open front
    B('Core.Back',(W+2*TH,TH,H),(0,D+TH/2,H/2),'trim',.004)
    for nm,x,hy,hz in (('L',X0-TH/2,DY,(0,DZ)),('R',X1+TH/2,WY,WZ)):
        o=[]
        for a,b,c,d in ((-.03,hy[0],0,H),(hy[1],D,0,H),(hy[0],hy[1],hz[1],H),(hy[0],hy[1],0,hz[0])):
            if d-c>1e-3: o.append(B('c',(TH-.004,b-a,d-c),(x,(a+b)/2,(c+d)/2),'trim',.003))
        join(o,'Core.'+nm)
    quad('Ceiling','plaster',[(X0,0,H-e),(X1,0,H-e),(X1,D,H-e),(X0,D,H-e)]); bpy.data.objects['Ceiling'].data.uv_layers[0].data[2].uv=(1.6,1.2); 
    B('Core.Ceiling',(W+2*TH,D+TH+.03,.09),(0,(D+TH-.03)/2,H+.045),'trim',.005)
    base=[(0,0),(.022,0),(.022,.11),(.016,.125),(.010,.135),(0,.14)]; rail=[(0,0),(.012,.004),(.020,.016),(.012,.028),(.014,.036),(0,.04)]; corn=[(0,0),(.012,0),(.018,.02),(.05,.05),(.075,.085),(.09,.09),(.09,.11),(0,.11)]
    for nm,pr,z in (('Skirting',base,0),('PictureRail',rail,2.28),('Cornice',corn,H-.11)):
        o=[mould('m',pr,(X0,D,z),(X1,D,z),(0,-1,0),'trim')]
        if nm=='Skirting': runs=[((X0,0),(X0,DY[0]-.09),(1,0,0)),((X0,DY[1]+.09),(X0,D),(1,0,0)),((X1,0),(X1,D),(-1,0,0))]
        else: runs=[((X0,0),(X0,D),(1,0,0)),((X1,0),(X1,D),(-1,0,0))]
        for a,b,out in runs: o.append(mould('m',pr,(*a,z),(*b,z),out,'trim'))
        join(o,nm)
    # front trim: pilasters and lintel round the open face
    o=[B('p',(.15,.05,H+.05),(s*(W/2+TH/2),-.045,H/2),'trim',.008) for s in(-1,1)]+[B('p',(.18,.07,.16),(s*(W/2+TH/2),-.05,.07),'trim',.01) for s in(-1,1)]+[B('p',(.18,.07,.07),(s*(W/2+TH/2),-.05,H-.02),'trim',.01) for s in(-1,1)]+[B('p',(W+.34,.07,.13),(0,-.05,H+.06),'trim',.01),B('p',(W+.02,.05,.05),(0,-.035,-.03),'trim',.008)]
    join(o,'FrontTrim')
def door():
    o=[]; w=DY[1]-DY[0]-.012; h=DZ-.042; y=(DY[0]+DY[1])/2; x=X0-.028; z0=.034
    st=.105
    P=lambda sy,sz,yy,zz,t=.038,dx=0:B('d',(t,sy,sz),(x+dx,yy,zz),'mah',.004)
    for s in (-1,1): o.append(P(st,h,y+s*(w-st)/2,z0+h/2))
    rails=[z0+.10,z0+h*.42,z0+h-.065]; rh=[.20,.13,.13]
    for z,r in zip(rails,rh): o.append(P(w-2*st+.004,r,y,z))
    o.append(P(.09,h-.1,y,z0+h/2,.0352))
    for a,b in ((rails[0]+.10,rails[1]-.065),(rails[1]+.065,rails[2]-.065)):
        for s in (-1,1): c=y+s*(w-2*st+.09)/4; pw=(w-2*st-.09)/2; o.append(P(pw+.004,b-a+.004,c,(a+b)/2,.012)); o.append(B('panel',(.026,pw-.05,b-a-.05),(x,c,(a+b)/2),'mah',.011))
    j=join(o,'Door',(X0-.028,DY[1]-.006,0))
    k=[]
    yk=DY[0]+.062; zk=.98
    for s in (1,-1):
        k.append(B('pl',(.006,.05,.17),(x+s*.021,yk,zk-.02),'brass',.002)); k.append(lathe('kn',[(0,0),(.010,0),(.010,.028),(.022,.034),(.030,.048),(.028,.062),(.016,.072),(0,.074)],(x+s*.022,yk,zk+.02),'brass',24,(0,s*pi/2,0))); k.append(B('kh',(.002,.008,.024),(x+s*.0245,yk,zk-.055),'dark',.0))
    kn=join(k,'DoorKnob',(X0-.028,yk,zk+.02))
    c=[]
    for d,xx in ((1,X0+.011),(-1,X0-TH-.011)): c+=[B('cs',(.024,.09,DZ+.0),(xx,DY[0]-.045,DZ/2),'trim',.006),B('cs',(.024,.09,DZ+.0),(xx,DY[1]+.045,DZ/2),'trim',.006),B('cs',(.028,DY[1]-DY[0]+.22,.11),(xx,y,DZ+.055),'trim',.007),B('cs',(.05,DY[1]-DY[0]+.27,.025),(xx,y,DZ+.12),'trim',.007)]
    c+=[B('jb',(TH,.014,DZ),(X0-TH/2,DY[0]-.002,DZ/2),'trim',.003),B('jb',(TH,.014,DZ),(X0-TH/2,DY[1]+.002,DZ/2),'trim',.003),B('jb',(TH,DY[1]-DY[0],.014),(X0-TH/2,y,DZ+.002),'trim',.003),B('th',(TH+.03,DY[1]-DY[0],.012),(X0-TH/2,y,.0),'mah',.004)]
    join(c,'DoorFrame')
    # how tall she was, in pencil, on the side of the frame nearest the bed
    p=[]; yy=DY[1]+.045
    for n,z in (('3',.79),('4',.86),('5',.925),('6',.985),('7',1.05)):
        p.append(B('m',(.0012,.050,.0045),(X0+.0236,yy-.012,z),'pencil',0,rot=(RND.uniform(-.06,.06),0,0))); p.append(text(n,.038,(X0+.0236,yy+.044,z-.010),(pi/2,0,pi/2),'pencil')); 
    for q in p[1::2]: q.location.y=yy+.018
    join(p,'HeightMarks')
    # the passage outside: black
    for s,l in (((.30,.02,2.3),(X0-TH-.19,DY[0]-.14,1.15)),((.30,.02,2.3),(X0-TH-.19,DY[1]+.14,1.15)),((.02,1.16,2.3),(X0-TH-.34,y,1.15)),((.32,1.16,.02),(X0-TH-.19,y,2.3)),((.32,1.16,.02),(X0-TH-.19,y,-.01))): B('Passage',s,l,'dark',0)
def curtains():
    y0,y1=WY; zt=2.31; x=X1-.105
    tube('CurtainRod',[(x,y0-.28,zt),(x,y1+.28,zt)],.011,'brass',14)
    for y in (y0-.29,y1+.29): lathe('Finial',[(0,-.03),(.018,-.02),(.024,0),(.018,.02),(0,.03)],(x,y,zt),'brass',18)
    for y in (y0-.22,y1+.22): B('Bracket',(.11,.014,.014),(x+.05,y,zt),'brass',.003)
    def panel(nm,mt,a,b,xo,z0,wave,n,tie=None,uv=(1,1),sd=0):
        """a runs at the wall side, b toward the middle of the window"""
        def f(u,v):
            z=z0+(zt-.008-z0)*v; g=1.0
            if tie:
                q=(z-tie[0])/(zt-tie[0]) if z>tie[0] else (tie[0]-z)/(tie[0]-z0)*.45
                g=tie[1]+(1-tie[1])*min(1,q)**(.62 if z>tie[0] else 1.2)
            y=a+(b-a)*u*g; amp=wave*(.55+.45*g if tie else 1)*(1+.25*math.sin(u*9+sd)); ph=2*pi*n*u+.7*math.sin(3*u+sd)+.5*(1-v)*math.sin(7*u+sd)
            return (x-xo+amp*math.sin(ph)*(1-.35*v)+.012*(1-v)*math.sin(u*5+sd),y+.006*math.sin(ph*2+1)*(1-v),z+.010*math.sin(ph)*(v<.02))
        o=sheet(nm,f,150,50,mt,uv); return o
    m=(y0+y1)/2
    panel('Lace.A','lace',y0-.05,m-.10,-.018,WZ[0]-.10,.020,9,(1.45,.62),(3.2,1.9),1); panel('Lace.B','lace',y1+.05,m+.10,-.018,WZ[0]-.10,.020,9,(1.45,.62),(3.2,1.9),4)
    for nm,a,b,s in (('Drape.A',y0-.27,y0+.13,2),('Drape.B',y1+.27,y1-.13,5)):
        o=panel(nm,'red',a,b,.030,.10,.030,6,(1.12,.50),(5,18),s); md=o.modifiers.new('s','SOLIDIFY'); md.thickness=.004
        yy=a+(b-a)*.25; t=[(x-.030+math.cos(q)*.060,yy+math.sin(q)*.115,1.12+.012*math.cos(q)) for q in np.linspace(0,2*pi,25)]; tube('Tie',t,.010,'brass',8,False)
# ------------------------------------------------------------------ outside of the house
def outside():
    zb=-.10
    for nm,s,l in (('Plinth1',(W+.62,D+.72,.10),(0,D/2-.02,zb-.05)),('Plinth2',(W+.80,D+.90,.13),(0,D/2-.02,zb-.165)),('Plinth3',(W+.72,D+.82,.03),(0,D/2-.02,zb-.10))): B(nm,s,l,'trim' if nm!='Plinth2' else 'redpaint',.014,seg=3)
    B('PlinthTop',(W+.40,D+.46,.05),(0,D/2-.02,-.085),'trim',.01)
    ZT=-.33
    # the keyhole, and the plate round it
    kp=[lathe('kp',[(0,0),(.055,0),(.055,.006),(.048,.010),(0,.010)],(0,-.485,-.262),'brass',32,(pi/2,0,0)),lathe('kh',[(0,0),(.013,0),(.013,.003),(0,.003)],(0,-.4955,-.252),'dark',18,(pi/2,0,0)),B('kh2',(.012,.004,.030),(0,-.497,-.272),'dark',0)]; join(kp,'Keyhole')
    clap('Clad.R',1,X1+TH,0,D+TH,.0,H,1,[(WY[0]-.05,WY[1]+.05,WZ[0]-.03,WZ[1]+.03)]); clap('Clad.L',1,X0-TH,0,D+TH,.0,H,-1,[(DY[0]-.09,DY[1]+.09,0,DZ+.1)])
    windowframe('Window',1,X1+TH/2,WY,WZ,1)
    for s in (1,-1): B('Corner',(.05,.12,H),(s*(X1+TH+.02),D+.03,H/2),'trim',.006)
    # roof
    ze=H+.12; hw=(D+TH)/2+.34; cy=(D+TH)/2-.02; hr=1.50; L=W+2*TH+.56; sl=math.atan2(hr,hw); run=math.hypot(hr,hw)
    for s in (-1,1): B('RoofDeck',(L,run,.05),(0,cy+s*hw/2,ze+hr/2),'trim',.004,rot=(sl if s<0 else -sl,0,0))
    sh=[]; rows=15; rl=run/rows
    for s in (-1,1):
        for r in range(rows):
            x=-L/2-(.07 if r%2 else 0)
            while x<L/2-.01:
                w=RND.uniform(.13,.20); a=max(x,-L/2); b=min(x+w,L/2); x+=w
                if b-a<.02: continue
                d=(r+.5)*rl; t=RND.uniform(-.012,.012); yy=cy+s*(hw-math.cos(sl)*d); zz=ze+math.sin(sl)*d; nrm=Vector((0,s*math.sin(sl),math.cos(sl))); p=Vector(((a+b)/2,yy,zz))+nrm*(.040+RND.uniform(0,.004))
                if s<0 and abs(p.x+1.25)<.40 and .22<(p.z-ze)/hr<.70: continue
                sh.append(B('sh',(b-a-.005,rl*1.32,.014),p,'shingle',.003,rot=((sl-.055 if s<0 else -sl+.055),t,0),grain=1,col=RND.randrange(8)))
    join(sh,'Shingles'); tube('Ridge',[(-L/2-.01,cy,ze+hr+.05),(L/2+.01,cy,ze+hr+.05)],.045,'trim',16)
    for s in (-1,1):
        x=s*(W/2+TH); prism('Gable',[(-hw+.30,0),(hw-.30,0),(0,hr*(1-.30/hw)+.0)],.05,(x-s*.03,cy,ze-.02),'redpaint',(0,0,pi/2),0)
        for k in (-1,1): B('Barge',(.04,run+.05,.13),(s*L/2,cy+k*hw/2,ze+hr/2+.0),'trim',.008,rot=(sl if k<0 else -sl,0,0))
        lathe('GableFinial',[(0,0),(.03,0),(.035,.03),(.018,.05),(.018,.12),(.045,.17),(.050,.20),(.035,.24),(.012,.27),(.008,.34),(0,.36)],(s*L/2,cy,ze+hr+.05),'trim',20)
    # eaves with cut-out scallops
    fy=cy-hw+.02; B('Fascia',(L,.03,.10),(0,fy,ze-.03),'trim',.006); n=44; w=L/n; pts=[]
    sc=[]
    for i in range(n):
        x=-L/2+(i+.5)*w; pl=[(x-w/2,.02)]+[(x+w/2*math.cos(a),-.055*math.sin(a)-.01) for a in np.linspace(pi,0,9)][0:]+[(x+w/2,.02)]; sc.append(prism('sc',pl,.014,(0,fy-.016,ze-.085),'trim',bev=0))
    join(sc,'Scallops'); B('Soffit',(L-.06,hw-(D+TH)/2+.02,.02),(0,cy-hw+.19,ze-.05),'trim',.003)
    # a dormer: the attic window nobody has mentioned
    dx=-1.25; dy=cy-hw*.72; dz=ze+hr*.26; o=[B('d',(.62,.75,.62),(dx,dy+.32,dz+.20),'redpaint',.005)]
    fw=.31; o.append(prism('dg',[(-fw-.02,0),(fw+.02,0),(0,.30)],.72,(dx,dy+.31,dz+.51),'redpaint',bev=.0))
    join(o,'Dormer')
    for s in (-1,1): B('DormerRoof',(.50,.98,.035),(dx+s*.185,dy+.38,dz+.675),'shingle',.005,rot=(0,s*.76,0),grain=1,col=3)
    r=.135; ring=lathe('DormerWin',[(r,-.02),(r,.03),(r+.05,.035),(r+.055,.0),(r+.055,-.02)],(dx,dy-.055,dz+.26),'trim',40,(pi/2,0,0)); lathe('DormerDark',[(0,0),(r+.01,0)],(dx,dy-.066,dz+.26),'dark',40,(pi/2,0,0)); B('mx',(.018,.02,2*r),(dx,dy-.078,dz+.26),'trim',.002); B('mz',(2*r,.02,.018),(dx,dy-.078,dz+.26),'trim',.002)
    # chimney
    ch=[]; cx,cyy=1.45,cy-.42; z0=ze+hr*.55; 
    for i in range(17):
        z=z0+i*.066
        for (sx,sy,px,py) in ((.20,.10,-.11,-.16),(.20,.10,.11,-.16),(.20,.10,-.11,.16),(.20,.10,.11,.16),(.10,.21,-.16,0),(.10,.21,.16,0)):
            q=1 if i%2 else -1; ch.append(B('b',(sx-.008,sy-.008,.058),(cx+px*(1 if i%2 else 1)+(.05*q if sx>.15 and False else 0),cyy+py,z),'brick',.006))
    join(ch,'Chimney'); B('ChimneyCore',(.36,.36,1.12),(cx,cyy,z0+.52),'stone',.004); B('ChimneyCap',(.54,.54,.06),(cx,cyy,z0+1.14),'stone',.014); lathe('Pot',[(.09,0),(.10,.03),(.085,.05),(.075,.20),(.095,.22),(.095,.25),(.07,.25),(.065,.05)],(cx,cyy,z0+1.17),'brick',24)
def facade():
    """the front of the house, in two halves, swung open on brass hinges"""
    hw=W/2+TH; hh=H+.02
    for s,nm in ((-1,'L'),(1,'R')):
        o=[]; w0=(.72,1.78); z=(.92,2.05); y=0
        # modelled closed along +x from the hinge at 0, outside facing -y
        for a,b,c,d in ((0,w0[0],0,hh),(w0[1],hw,0,hh),(w0[0],w0[1],z[1],hh),(w0[0],w0[1],0,z[0])): o.append(B('c',(b-a,.05,d-c),((a+b)/2,0,(c+d)/2),'trim',.003)); q=quad('q','paper',[(a+.03*(a==0),.0262,c+.03*(c==0)),(b-.03*(b==hw),.0262,c+.03*(c==0)),(b-.03*(b==hw),.0262,d-.03*(d==hh)),(a+.03*(a==0),.0262,d-.03*(d==hh))]); o.append(q)
        o.append(clap('cl',0,-.025,.05,hw-.02,0,hh,-1,[(w0[0]-.03,w0[1]+.03,z[0]-.03,z[1]+.03)])); o.append(windowframe('w',0,0,w0,z,1,depth=.05))
        for k,xx in ((-1,w0[0]-.215),(1,w0[1]+.215)): sh=shutter(1.16); sh.location=(xx,-.062,(z[0]+z[1])/2); o.append(sh)
        for xx in (.03,hw-.03): o.append(B('e',(.06,.07,hh),(xx,-.005,hh/2),'trim',.006))
        o.append(B('sk',(hw-.06,.02,.13),(hw/2,.034,.065),'trim',.006))
        j=join(o,'Facade.'+nm)
        if s>0: 
            for v in j.data.vertices: v.co.x*=-1
            bm=bmesh.new(); bm.from_mesh(j.data); bmesh.ops.reverse_faces(bm,faces=bm.faces); bm.to_mesh(j.data); bm.free()
        ang=math.radians(104); j.location=(s*(W/2+TH+.075),-.10,.0); j.rotation_euler=(0,0,s*ang if s>0 else -ang)
        for z_ in (.35,1.35,2.35): lathe('Hinge',[(0,-.07),(.014,-.07),(.014,-.024),(.011,-.022),(.014,-.02),(.014,.024),(.011,.026),(.014,.028),(.014,.07),(0,.07)],(s*(W/2+TH+.080),-.10,z_),'brass',16)
