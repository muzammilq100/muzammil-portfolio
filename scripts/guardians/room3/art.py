"""The older storybook: pages gone brown, a wood in ink, a bear in jointed pieces, a girl who lies still.  -> book15.png + book15.json, rust.png, oldred.png"""
import cairocffi as C,numpy as np,cv2,math,random,json
R=random.Random(9); rg=np.random.default_rng(5); pi=math.pi
def S(w,h): s=C.ImageSurface(C.FORMAT_ARGB32,w,h); c=C.Context(s); c.set_line_cap(C.LINE_CAP_ROUND); c.set_line_join(C.LINE_JOIN_ROUND); return s,c
def arr(s): s.flush(); a=np.frombuffer(s.get_data(),np.uint8).reshape(s.get_height(),s.get_stride()//4,4).astype(np.float32)/255; a=a.copy(); a[...,:3]/=np.maximum(a[...,3:],1e-4); return a
def path(c,p,close=True):
    n=len(p); c.new_path()
    for i in range(n if close else n-1):
        q=[p[(i+k)%n] if close else p[max(0,min(n-1,i+k))] for k in(-1,0,1,2)]
        if i==0: c.move_to(*q[1])
        c.curve_to(q[1][0]+(q[2][0]-q[0][0])/6,q[1][1]+(q[2][1]-q[0][1])/6,q[2][0]-(q[3][0]-q[1][0])/6,q[2][1]-(q[3][1]-q[1][1])/6,*q[2])
def ink(c,p,w,a=.8,close=False,col=(.05,.04,.045)):
    for _ in range(2): path(c,[(x+R.uniform(-1.5,1.5),y+R.uniform(-1.5,1.5)) for x,y in p],close); c.set_source_rgba(*col,a*.6); c.set_line_width(w*R.uniform(.7,1.2)); c.stroke()
def fill(c,p,col,a=1): path(c,p); c.set_source_rgba(*col,a); c.fill()
def inside(p,x,y):
    r=False; n=len(p)
    for i in range(n):
        (x1,y1),(x2,y2)=p[i],p[i-1]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: r=not r
    return r
def fur(c,p,n,L,flow,col,lw=2.4,a=(.25,.75)):
    xs=[q[0] for q in p]; ys=[q[1] for q in p]
    for _ in range(n):
        x,y=R.uniform(min(xs),max(xs)),R.uniform(min(ys),max(ys))
        if not inside(p,x,y): continue
        g=flow(x,y)+R.uniform(-.35,.35); l=L*R.uniform(.5,1.3); k=R.uniform(-.3,.3); c.set_source_rgba(*col,R.uniform(*a)); c.set_line_width(lw*R.uniform(.5,1.3)); c.move_to(x,y); c.curve_to(x+l*.33*math.cos(g+k),y+l*.33*math.sin(g+k),x+l*.66*math.cos(g+k),y+l*.66*math.sin(g+k),x+l*math.cos(g),y+l*math.sin(g)); c.stroke()
BR=(.155,.100,.070); BL=(.30,.205,.145); DK=(.035,.024,.020)
def noise(h,w,s,seed=0): q=np.random.default_rng(seed).random((max(2,int(h/s)+2),max(2,int(w/s)+2)),np.float32); return cv2.resize(q,(w,h),interpolation=cv2.INTER_CUBIC)
def cut(a,edge=7,al0=.5):
    """cut out with scissors: a thin edge of bare paper; worn a little"""
    h,w=a.shape[:2]; m=(a[...,3]>al0).astype(np.uint8); d=cv2.dilate(m,cv2.getStructuringElement(2,(edge*2+1,)*2)); d=cv2.GaussianBlur(d.astype(np.float32),(0,0),1.2); al=np.clip((d-.4)/.2,0,1); pap=np.ones((h,w,3),np.float32)*[.66,.58,.44]; n=noise(h,w,90,3)*.5+noise(h,w,9,4)*.25; pap=pap*(.80+.35*n[...,None]); k=a[...,3:]; o=a[...,:3][...,::-1]*k+pap*(1-k); o*=(.86+.22*noise(h,w,40,6))[...,None]; cr=np.abs(noise(h,w,130,8)-.5)<.006; o=np.where(cr[...,None],o*.5+np.array([.7,.62,.5])*.35,o); return np.dstack([o.clip(0,1),al])
def body():
    s,c=S(900,1300); p=[(300,1300),(250,1100),(150,900),(140,650),(215,420),(330,300),(450,270),(570,300),(690,420),(765,650),(750,900),(650,1100),(610,1300)]; fill(c,p,BR); fur(c,p,5200,46,lambda x,y:pi/2+(x-450)/700,DK); fur(c,p,2600,40,lambda x,y:pi/2+(x-450)/700,BL,2.0,(.15,.5)); q=[(330,760),(360,560),(450,500),(540,560),(570,760),(540,960),(450,1030),(360,960)]; fill(c,q,(.30,.21,.15),.55); fur(c,q,900,34,lambda x,y:pi/2,(.45,.34,.25),2,(.15,.5))
    ink(c,[(450,520),(455,700),(446,900),(452,1040)],4,.7)      # somebody has sewn him up
    for y in range(545,1040,38): ink(c,[(425,y-6),(476,y+7)],4.5,.9)
    ink(c,p,5,.6,True); return cut(arr(s))
def head():
    s,c=S(760,700); p=[(380,650),(250,625),(150,530),(110,400),(130,270),(95,190),(110,110),(180,80),(245,120),(300,140),(380,125),(460,140),(515,120),(580,80),(650,110),(665,190),(630,270),(650,400),(610,530),(510,625)]; fill(c,p,BR); fur(c,p,4200,34,lambda x,y:math.atan2(y-330,x-380),DK); fur(c,p,2000,30,lambda x,y:math.atan2(y-330,x-380),BL,2,(.15,.55))
    for x in(172,588): fill(c,[(x-34,170),(x,128),(x+34,170),(x,212)],(.07,.04,.035))
    m=[(380,610),(285,585),(255,500),(300,425),(380,400),(460,425),(505,500),(475,585)]; fill(c,m,(.33,.235,.165)); fur(c,m,900,24,lambda x,y:math.atan2(y-440,x-380),(.10,.07,.05),2)
    fill(c,[(335,432),(380,410),(425,432),(405,470),(380,482),(355,470)],(.025,.018,.018)); c.set_source_rgba(.75,.7,.65,.35); c.arc(364,434,9,0,7); c.fill()
    mo=[(286,520),(330,512),(380,505),(430,512),(474,520),(440,566),(380,585),(320,566)]; fill(c,mo,(.045,.016,.018)); ink(c,[(380,482),(380,506)],5)
    for i in range(9):  # small teeth, too many and too even
        x=302+i*19.5; y=516-abs(i-4)*-.6; fill(c,[(x-8,y-3),(x+8,y-3),(x+6,y+17),(x-6,y+17)],(.74,.68,.55))
    for i in range(7): x=322+i*19.5; y=570-abs(i-3)*3.5; fill(c,[(x-7,y+3),(x+7,y+3),(x+5,y-13),(x-5,y-13)],(.66,.60,.48))
    a=arr(s); b=cut(a); yy,xx=np.mgrid[0:700,0:760]
    for x in(262,498):   # the eyes are holes; what looks out moves behind them
        d=np.hypot((xx-x)/40,(yy-335)/36); b[...,3]*=np.clip((d-1)*14,0,1); k=np.clip(1-np.abs(d-1.12)*5,0,1)[...,None]; b[...,:3]=b[...,:3]*(1-k*.85)
    return b
def eyes():
    s,c=S(760,200)
    c.set_source_rgba(.70,.62,.45,1); c.rectangle(0,0,760,200); c.fill()
    for x in(262,498): 
        g=C.RadialGradient(x,100,6,x,100,30); g.add_color_stop_rgba(0,.02,.012,.012,1); g.add_color_stop_rgba(.52,.03,.015,.01,1); g.add_color_stop_rgba(.58,.42,.16,.03,1); g.add_color_stop_rgba(1,.22,.07,.02,1); c.set_source(g); c.arc(x,100,25,0,7); c.fill(); c.set_source_rgba(1,1,.95,.9); c.arc(x-8,91,5,0,7); c.fill()
    a=arr(s); a[...,:3]=a[...,:3][...,::-1]; return a
def arm():
    s,c=S(360,900); p=[(110,60),(180,24),(255,60),(285,200),(280,420),(300,640),(315,760),(270,850),(180,872),(95,850),(52,760),(72,640),(90,420),(80,200)]; fill(c,p,BR); fur(c,p,2600,40,lambda x,y:pi/2,DK); fur(c,p,1200,34,lambda x,y:pi/2,BL,2,(.15,.5))
    for i in range(5): x=85+i*48; ink(c,[(x,800),(x-4,850)],5,.9); fill(c,[(x-12,846),(x+12,846),(x+4,892),(x-3,896)],(.78,.72,.60))
    c.set_source_rgba(.55,.42,.16,1); c.arc(182,105,21,0,7); c.fill(); c.set_source_rgba(.2,.13,.05,1); c.set_line_width(5); c.arc(182,105,21,0,7); c.stroke(); ink(c,[(170,98),(194,112)],4); ink(c,p,5,.6,True); return cut(arr(s))
def girl(gone=False):
    s,c=S(1100,330); red=(.42,.055,.045); sk=(.62,.47,.37); cr=(.56,.52,.42)
    fill(c,[(40,300),(300,276),(620,282),(1060,300),(1060,330),(40,330)],(.10,.13,.09)); 
    dress=[(330,250),(420,205),(560,190),(720,205),(830,235),(820,285),(600,296),(360,290)]; fill(c,dress,red); fur(c,dress,260,60,lambda x,y:0,(.18,.02,.02),3,(.2,.5)); fill(c,[(250,236),(330,205),(430,212),(440,262),(340,284),(262,274)],cr); 
    for y in(238,262): fill(c,[(815,y),(930,y+4),(985,y+2),(1000,y+14),(985,y+24),(930,y+20),(815,y+20)],sk)
    fill(c,[(330,262),(420,268),(505,258),(512,272),(420,288),(325,282)],sk)
    hair=[(60,268),(90,190),(170,160),(250,180),(275,240),(240,286),(120,296)]; fill(c,hair,(.10,.055,.04)); fur(c,hair,400,50,lambda x,y:pi+.2,(.03,.02,.02),3); f=[(140,262),(150,210),(195,185),(240,206),(250,252),(215,284),(165,284)]; fill(c,f,sk); fill(c,[(112,214),(150,170),(205,158),(216,176),(160,190),(128,232)],red)
    ink(c,[(196,222),(206,232),(196,240)],4); ink(c,[(196,252),(204,260),(196,266)],4); ink(c,[(228,240),(232,246),(228,252)],3)   # eyes shut
    a=arr(s)
    if gone: a[...,:3]=0
    return cut(a)
def wood():
    s,c=S(1500,1000)
    for i in range(26):
        x=R.uniform(0,1500); w=R.uniform(16,60); d=R.random(); col=(.05+.10*d,.05+.09*d,.055+.08*d); y=R.uniform(-40,200); L=R.uniform(-60,60); fill(c,[(x-w*.7,1000),(x-w*.3+L*.3,600),(x-w*.2+L,y),(x+w*.2+L,y),(x+w*.35+L*.3,600),(x+w*.8,1000)],col)
        for _ in range(7): yy=R.uniform(80,620); sg=R.choice((-1,1)); l=R.uniform(60,240); ink(c,[(x+L*(1-yy/600),yy),(x+sg*l*.5,yy-l*.35),(x+sg*l,yy-l*.45-R.uniform(0,60))],R.uniform(3,12),.95,False,col)
    for _ in range(1500): x=R.uniform(0,1500); y=R.uniform(850,1000); ink(c,[(x,y+40),(x+R.uniform(-12,12),y-R.uniform(10,60))],2.4,.6,False,(.05,.07,.05))
    a=arr(s); a[...,3]=np.where(np.mgrid[0:1000,0:1500][0]>930,1,a[...,3]); return cut(a,5,.35)
def paper(h,w,seed): 
    n=noise(h,w,260,seed)*.5+noise(h,w,60,seed+1)*.3+noise(h,w,7,seed+2)*.2; p=np.ones((h,w,3),np.float32)*[.63,.545,.40]*(.66+.52*n[...,None]); yy,xx=np.mgrid[0:h,0:w]; e=np.minimum(np.minimum(xx,w-xx)/w,np.minimum(yy,h-yy)/h); p*=(.50+.5*np.clip(e*9+noise(h,w,50,seed+4)*.4,0,1))[...,None]
    for _ in range(3): x,y,r=rg.uniform(.1,.9)*w,rg.uniform(.1,.9)*h,rg.uniform(60,150); d=np.hypot(xx-x,yy-y)/r+noise(h,w,40,seed+9)*.15; p*=(1-.28*np.exp(-((d-1)/.05)**2)-.08*(d<1))[...,None]
    return p
def page(lines,seed,big=None):
    h,w=1200,900; p=paper(h,w,seed); s,c=S(w,h); c.select_font_face('DejaVu Serif'); 
    y=170
    for t in lines: c.set_font_size(50); c.set_source_rgba(.10,.07,.06,.86); e=c.text_extents(t); c.move_to(w/2-e[4]/2,y); c.show_text(t); y+=82
    if big: big(c)
    a=arr(s); k=a[...,3:]*(.72+.5*noise(h,w,5,seed+7)[...,None]).clip(0,1); return np.dstack([(p*(1-k)+a[...,:3][...,::-1]*k).clip(0,1),np.ones((h,w))])
def scr(c):   # what a child has done to the page: the friend in the tree is scratched out
    for _ in range(90): ink(c,[(R.uniform(250,650),R.uniform(620,1040)),(R.uniform(250,650),R.uniform(620,1040))],R.uniform(3,7),.8)
def steps(c):
    c.new_path()
    for i in range(7): x=300+i*46+(i%2)*60; y=1050-i*62; c.save(); c.translate(x,y); c.rotate(.5); c.scale(1,1.4); c.set_source_rgba(.09,.05,.04,.8); c.arc(0,0,20,0,7); c.fill(); [ (c.arc(-20+13*j,-24,6,0,7),c.fill()) for j in range(4)]; c.restore()
P={'pageL':page(['One friend climbed the tree.','The other lay down','and did not breathe.'],20,scr),'pageR':page(['If you do not move,','it will go away.'],40,steps),'body':body(),'head':head(),'eyes':eyes(),'arm':arm(),'girl':girl(),'wood':wood()}
cov=paper(400,400,70)*[.42,.16,.14]; P['cover']=np.dstack([cov.clip(0,1),np.ones((400,400))])
W=3072; pos={'pageL':(0,0),'pageR':(910,0),'body':(1830,0),'arm':(2700,0),'head':(0,1210),'eyes':(0,1920),'cover':(0,2130),'wood':(770,1310),'girl':(770,2320)}; H=2688; A=np.zeros((H,W,4),np.float32); J={}
pos['arm']=(2712,0)
for k,(x,y) in pos.items(): q=P[k]; h,w=q.shape[:2]; assert x+w<=W and y+h<=H,(k,x+w,y+h); A[y:y+h,x:x+w]=q; J[k]=[x/W,1-(y+h)/H,(x+w)/W,1-y/H,w,h]
rgb=A[...,:3]; m=A[...,3]>.5; f=cv2.inpaint((rgb*255).astype(np.uint8)[::4,::4],(~m).astype(np.uint8)[::4,::4],3,cv2.INPAINT_TELEA); f=cv2.resize(f,(W,H)).astype(np.float32)/255; rgb=np.where(m[...,None],rgb,f); cv2.imwrite('book15.png',(np.dstack([rgb[...,::-1],A[...,3]])*255).astype(np.uint8)); json.dump(J,open('book15.json','w'))
# iron that has rusted, red paint that has come off
h=w=1024; T=lambda s,seed:(lambda q:cv2.resize(np.pad(q,((0,1),(0,1)),'wrap'),(w,h),interpolation=cv2.INTER_CUBIC))(np.random.default_rng(seed).random((max(2,h//s),max(2,w//s)),np.float32))
n=T(128,1)*.45+T(40,2)*.3+T(12,3)*.25; k=np.clip((n-.54)*7,0,1)[...,None]; iron=np.array([.055,.057,.064])*(.7+.6*T(20,4)[...,None]); rust=np.array([.30,.115,.040])*(.5+.9*T(6,5)[...,None]); cv2.imwrite('iron.png',((iron*(1-k)+rust*k)[...,::-1].clip(0,1)*255).astype(np.uint8))
n=T(100,11)*.4+T(30,12)*.35+T(8,13)*.25; k=np.clip((n-.60)*16,0,1)[...,None]; red=np.array([.36,.040,.034])*(.65+.6*T(50,14)[...,None]); wd=np.array([.16,.105,.07])*(.6+.8*T(5,15)[...,None]); ln=((np.arange(h)%170)<5)[:,None,None]; o=(red*(1-k)+wd*k)*np.where(ln,.25,1); cv2.imwrite('oldred.png',(o[...,::-1].clip(0,1)*255).astype(np.uint8))
