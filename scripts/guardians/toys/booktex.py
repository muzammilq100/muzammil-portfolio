import cairocffi as C,numpy as np,cv2,math,random
R=random.Random(4)
def S(w,h): s=C.ImageSurface(C.FORMAT_ARGB32,w,h); c=C.Context(s); c.set_line_cap(C.LINE_CAP_ROUND); c.set_line_join(C.LINE_JOIN_ROUND); return s,c
def arr(s): s.flush(); a=np.frombuffer(s.get_data(),np.uint8).reshape(s.get_height(),s.get_stride()//4,4).astype(np.float32)/255; a=a.copy(); al=a[...,3:]; a[...,:3]/=np.maximum(al,1e-4); return a
def col(c,h,a=1): c.set_source_rgba(int(h[0:2],16)/255,int(h[2:4],16)/255,int(h[4:6],16)/255,a)
def blob(c,pts,h,close=True,a=1,line=None,lw=5):
    n=len(pts); c.new_path()
    for i in range(n if close else n-1):
        p0,p1,p2,p3=[pts[(i+k)%n] if close else pts[max(0,min(n-1,i+k))] for k in(-1,0,1,2)]
        if i==0: c.move_to(*p1)
        c.curve_to(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,*p2)
    if h: col(c,h,a); (c.fill_preserve if line else c.fill)()
    if line: col(c,line); c.set_line_width(lw); c.stroke()
def ell(c,x,y,rx,ry,h,rot=0,a=1): c.save(); c.translate(x,y); c.rotate(rot); c.scale(rx,ry); c.arc(0,0,1,0,2*math.pi); c.restore(); col(c,h,a); c.fill()
def stroke(c,pts,h,lw,a=1): blob(c,pts,None,False,a,h,lw)
def fur(c,pts,h,n,L,ang,lw=3,j=.4):
    """short brush strokes inside a region given as (x,y,rx,ry)"""
    for _ in range(n):
        x,y,rx,ry=R.choice(pts); t=R.random()*6.28; q=math.sqrt(R.random()); X=x+rx*q*math.cos(t); Y=y+ry*q*math.sin(t); g=ang+R.uniform(-j,j); col(c,h,R.uniform(.15,.5)); c.set_line_width(lw*R.uniform(.5,1.2)); c.move_to(X,Y); c.line_to(X+L*math.cos(g),Y+L*math.sin(g)); c.stroke()
def leaves(c,x,y,rx,ry,cols,n,s=16):
    for i in range(n):
        t=R.random()*6.28; q=math.sqrt(R.random()); k=R.random(); h=cols[min(len(cols)-1,int(k*len(cols)))]; X=x+rx*q*math.cos(t); Y=y+ry*q*math.sin(t); ell(c,X,Y,s*R.uniform(.6,1.2),s*.5,h,R.random()*3.1,.9)
def forest():
    s,c=S(1500,760)
    for (x,w,H,t,g) in [(120,70,600,'4b3a35',('24413b','2f5246','3c6350')),(360,60,680,'53403a',('2c4c40','3a6049','4c7455')),(620,54,400,'5c4a42',('355a48','487051','5c855c')),(900,60,640,'53403a',('2c4c40','3a6049','4c7455')),(1150,64,600,'4b3a35',('24413b','2f5246','3c6350')),(1380,70,690,'53403a',('2c4c40','3a6049','4c7455'))]:
        blob(c,[(x-w*.7,760),(x-w*.35,560),(x-w*.28,760-H*.7),(x+w*.28,760-H*.7),(x+w*.35,560),(x+w*.75,760)],t)
        for k in range(16): X=x+R.uniform(-w*.3,w*.3); stroke(c,[(X,R.uniform(300,740)),(X+R.uniform(-6,6),R.uniform(300,740))],'2e2320',4,.35)
        cy=760-max(H,560)+190
        for dx,dy,r in((0,-70,130),(-95,20,115),(95,20,115),(0,60,125)): ell(c,x+dx,cy+dy,r,r*.86,g[0])
        leaves(c,x,cy,200,170,g,420,18)
    blob(c,[(0,760),(0,690),(200,665),(500,690),(800,668),(1100,692),(1500,664),(1500,760)],'34513a'); leaves(c,750,715,750,40,('2c4a35','4a6b42','6b8650'),420,12); return s
def kid(c,skin,hair): pass
def tree():
    s,c=S(760,1240)
    blob(c,[(250,1240),(300,1090),(318,800),(300,560),(200,420),(222,400),(330,480),(352,300),(392,300),(402,500),(560,396),(580,420),(440,600),(446,820),(470,1090),(560,1240)],'5a3d2c')
    for k in range(60): x=R.uniform(318,440); y=R.uniform(560,1200); stroke(c,[(x,y),(x+R.uniform(-8,8),y+R.uniform(30,90))],R.choice(('3a261b','7a573d')),R.uniform(3,7),.5)
    for dx,dy,r in((380,170,190),(190,270,170),(570,270,170),(380,320,150)): ell(c,dx,dy,r,r*.85,'2f4f36')
    leaves(c,380,235,350,215,('2a4731','3b5f3b','547a45','7a9a53','c08a3a'),900,20)
    # the friend who climbed: hugging the trunk, looking down
    stroke(c,[(330,790),(290,850),(330,905)],'2f3f5c',44); stroke(c,[(430,800),(480,860),(446,925)],'2f3f5c',44)
    ell(c,335,915,30,18,'3a231a',.3); ell(c,442,935,30,18,'3a231a',-.3)
    blob(c,[(310,650),(450,650),(470,760),(440,830),(320,830),(292,760)],'b8472f'); 
    for y in(690,730,770): stroke(c,[(300,y),(380,y+10),(464,y)],'e2c58d',9,.8)
    stroke(c,[(318,672),(262,700),(300,760)],'b8472f',36); stroke(c,[(442,672),(500,700),(462,760)],'b8472f',36); ell(c,304,764,17,17,'d9a27c'); ell(c,460,764,17,17,'d9a27c')
    ell(c,380,585,74,72,'d9a27c'); blob(c,[(304,585),(306,520),(350,488),(420,490),(458,530),(456,590),(438,548),(390,540),(340,548),(322,590)],'2a1a14')
    ell(c,352,604,9,12,'20140f'); ell(c,408,604,9,12,'20140f'); ell(c,355,600,3,3,'ffffff'); ell(c,411,600,3,3,'ffffff'); stroke(c,[(340,580),(352,574),(364,580)],'2a1a14',5); stroke(c,[(396,580),(408,574),(420,580)],'2a1a14',5); ell(c,380,634,9,11,'7a2f26'); ell(c,330,622,13,9,'d97f63',0,.5); ell(c,430,622,13,9,'d97f63',0,.5)
    leaves(c,210,470,90,40,('3b5f3b','547a45','7a9a53'),60,20); leaves(c,560,470,90,40,('3b5f3b','547a45','7a9a53'),60,20); return s
def bear():
    s,c=S(1000,720); B='4a2f22'; D='2e1c14'; L='6f4a35'
    # far legs, then the body, bent down to smell
    blob(c,[(690,430),(800,430),(800,640),(822,690),(700,690),(690,560)],D); blob(c,[(330,430),(430,430),(424,620),(440,690),(318,690),(330,560)],D)
    blob(c,[(180,400),(240,270),(360,190),(520,170),(680,130),(820,170),(910,290),(920,440),(860,520),(700,520),(540,520),(400,520),(270,500)],B)
    blob(c,[(770,420),(900,400),(916,560),(930,690),(796,690),(790,580),(752,500)],B); blob(c,[(380,440),(500,440),(486,600),(500,690),(372,690),(376,560)],B)
    blob(c,[(90,520),(110,420),(190,350),(300,350),(350,430),(330,530),(250,600),(170,620),(104,590)],B)   # the head
    ell(c,210,352,38,36,B); ell(c,212,356,20,19,'8a5f47'); ell(c,306,356,38,36,B); ell(c,304,362,20,19,'8a5f47')
    ell(c,128,568,66,46,L,-.15); ell(c,82,560,24,18,'120b08',-.2); stroke(c,[(84,580),(104,606),(150,604)],'1c110c',6)
    ell(c,186,478,11,13,'0e0806'); ell(c,183,474,4,4,'ffffff'); stroke(c,[(168,452),(186,446),(206,454)],D,7)
    P=[(560,330,320,140),(840,340,70,140),(240,470,90,90),(440,560,50,110),(850,560,50,110)]
    fur(c,P,L,1300,34,.7); fur(c,P,D,900,34,.8); fur(c,[(600,240,280,60)],'9a6c4c',360,30,.5)
    for x in(390,425,460,815,850,885): stroke(c,[(x,672),(x-6,692)],'d8c6a6',7)
    return s
def scream():
    """the friend who screams: arms up, the mouth as wide as it goes"""
    s,c=S(760,1000); T='b8472f'; sk='d9a27c'
    for k in range(26):
        a=-math.pi/2+(k-12.5)*.135; r0=250+(k%2)*26; r1=r0+(74 if k%2 else 46); stroke(c,[(380+r0*math.cos(a),400+r0*math.sin(a)*1.06),(380+r1*math.cos(a),400+r1*math.sin(a)*1.06)],'f2dfb4',11,.95)
    stroke(c,[(350,770),(330,870),(300,950)],'2f3f5c',50); stroke(c,[(412,770),(440,860),(470,950)],'3c4a63',50); ell(c,284,964,42,22,'3a231a'); ell(c,490,964,42,22,'3a231a')
    blob(c,[(300,570),(460,570),(478,690),(470,800),(292,800),(284,690)],T)
    for y in(610,656,702,750): stroke(c,[(288,y),(380,y+11),(474,y)],'e2c58d',11,.85)
    stroke(c,[(306,596),(226,560),(204,470)],T,42); stroke(c,[(454,596),(536,560),(556,470)],T,42)
    for x,f in((202,-1),(558,1)):
        ell(c,x,446,23,24,sk)
        for d in(-.7,-.2,.3,.8): stroke(c,[(x,440),(x+36*math.sin(d),440-38*math.cos(d))],sk,12)
    ell(c,380,440,104,110,sk); blob(c,[(272,440),(268,360),(310,300),(350,316),(372,280),(404,314),(446,290),(484,350),(490,440),(466,384),(424,366),(380,372),(330,366),(292,388)],'2a1a14')
    for x in(342,420): ell(c,x,420,23,28,'fbf3e4'); ell(c,x,424,8,10,'20140f'); 
    stroke(c,[(316,384),(340,372),(362,380)],'2a1a14',8); stroke(c,[(400,380),(424,372),(446,384)],'2a1a14',8)
    ell(c,381,500,36,45,'5c1a18'); ell(c,381,524,23,18,'b8524a'); blob(c,[(356,468),(381,460),(406,468),(400,478),(362,478)],'fbf3e4'); ell(c,300,470,20,13,'d97f63',0,.5); ell(c,462,470,20,13,'d97f63',0,.5)
    for i in range(150): x=R.uniform(200,570); h=R.uniform(18,46); stroke(c,[(x,1000),(x+R.uniform(-10,10),1000-h)],R.choice(('35553a','4f7543','6b8f4f','83a45a')),R.uniform(4,6),.95)
    return s
def fed():
    """the bear afterwards: sitting, very full, her striped scarf and one shoe still to go"""
    s,c=S(900,900); B='4a2f22'; D='2e1c14'; L='6f4a35'
    ell(c,250,800,120,74,D,-.12); ell(c,650,800,120,74,D,.12); ell(c,188,806,52,56,'8a5f47',-.1); ell(c,712,806,52,56,'8a5f47',.1)
    blob(c,[(450,330),(600,400),(700,560),(690,720),(570,830),(450,850),(330,830),(210,720),(200,560),(300,400)],B); ell(c,450,650,190,176,L); ell(c,450,660,168,152,'8a5f47',0,.75)
    stroke(c,[(330,470),(236,560),(330,640)],B,92); stroke(c,[(570,470),(664,560),(570,640)],B,92); ell(c,344,642,50,44,D); ell(c,556,642,50,44,D)
    for x in(322,344,366,534,556,578): stroke(c,[(x,662),(x+(450-x)*.10,688)],'d8c6a6',8)
    ell(c,306,150,58,56,B); ell(c,308,156,32,31,'8a5f47'); ell(c,594,150,58,56,B); ell(c,592,156,32,31,'8a5f47')
    blob(c,[(450,110),(572,140),(640,250),(628,360),(540,430),(450,444),(360,430),(272,360),(260,250),(328,140)],B); ell(c,330,350,66,54,L); ell(c,570,350,66,54,L)
    fur(c,[(450,600,230,220),(450,270,160,140),(250,560,50,80),(650,560,50,80)],L,1000,32,1.5); fur(c,[(450,720,220,110),(450,390,150,40)],D,520,32,1.5)
    ell(c,450,650,150,140,'9a6c4c',0,.5); ell(c,450,336,104,72,L); ell(c,450,296,40,26,'120b08'); ell(c,438,288,11,6,'6a5548')
    for x in(366,534): ell(c,x,244,17,19,'0e0806'); ell(c,x-4,238,6,6,'ffffff'); stroke(c,[(x-32,214),(x,204),(x+32,214)],D,10)
    stroke(c,[(366,372),(410,394),(450,386),(490,394),(534,372)],'1c110c',9)
    # what is left of her, hanging from his mouth
    blob(c,[(470,384),(506,384),(520,440),(508,520),(524,580),(474,586),(478,520),(466,440)],'b8472f')
    for y in(412,446,480,514,548): stroke(c,[(470,y),(516,y+3)],'e2c58d',10,.9)
    for x in(478,492,506,518): stroke(c,[(x,582),(x+3,606)],'b8472f',6)
    ell(c,800,850,58,28,'3a231a',-.06); blob(c,[(752,846),(758,800),(796,796),(810,832)],'3a231a'); stroke(c,[(764,812),(796,810)],'e2c58d',7)
    for i in range(170): x=R.uniform(80,860); h=R.uniform(18,44); stroke(c,[(x,900),(x+R.uniform(-10,10),900-h)],R.choice(('35553a','4f7543','6b8f4f','83a45a')),R.uniform(4,6),.95)
    return s
def lying():
    s,c=S(1100,330)
    blob(c,[(0,330),(0,262),(200,240),(520,254),(820,238),(1100,262),(1100,330)],'46683f'); 
    # the friend who lies still: on the back, eyes shut, holding the breath
    stroke(c,[(560,214),(700,196),(850,214)],'3c4a63',50); stroke(c,[(560,226),(710,222),(860,228)],'2f3b52',46); ell(c,888,190,20,40,'3a231a',.12); ell(c,900,206,20,38,'2c1a13',.12)
    blob(c,[(330,190),(420,168),(570,180),(590,236),(430,248),(330,238)],'d4a03c'); stroke(c,[(370,200),(450,222),(520,196)],'d4a03c',34); stroke(c,[(372,200),(450,226),(522,200)],'b3812a',4,.6); ell(c,528,194,17,15,'e0b08c')
    blob(c,[(180,216),(196,150),(250,128),(300,150),(312,206),(262,246),(204,246)],'5b3320'); ell(c,262,190,58,54,'e0b08c'); blob(c,[(196,196),(212,142),(262,126),(306,146),(262,150),(232,170),(222,214)],'5b3320')
    stroke(c,[(262,176),(272,183),(284,178)],'3b2016',5); stroke(c,[(296,176),(304,182),(312,176)],'3b2016',5); ell(c,300,210,8,6,'b3604e'); ell(c,268,204,14,9,'d97f63',0,.5)
    for i in range(420): x=R.uniform(0,1100); y=R.uniform(262,325); h=R.uniform(26,64); stroke(c,[(x,y+20),(x+R.uniform(-6,6),y+20-h*.6),(x+R.uniform(-16,16),y+20-h)],R.choice(('35553a','4f7543','6b8f4f','83a45a')),R.uniform(3,6),.95)
    for x,y in((70,250),(610,262),(960,250),(1030,262)):
        for k in range(6): ell(c,x+11*math.cos(k*1.047),y+11*math.sin(k*1.047),7,7,'efe3cf')
        ell(c,x,y,6,6,'d8a23a')
    return s
def finish(s,border=13,seed=1):
    a=arr(s); p=border+4; a=cv2.copyMakeBorder(a,p,2,p,p,cv2.BORDER_CONSTANT,value=0); m=(a[...,3]>.5).astype(np.uint8); d=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*border+1,)*2)); al=cv2.GaussianBlur(d.astype(np.float32),(0,0),1.1); h,w=al.shape
    r=np.random.default_rng(seed); g=cv2.GaussianBlur(r.normal(0,1,(h,w)).astype(np.float32),(0,0),1.2)*.05+cv2.resize(r.normal(0,1,(h//40+2,w//40+2)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)*.035
    base=np.array([.72,.84,.90],np.float32); rgb=a[...,:3]*a[...,3:]+base*(1-a[...,3:]); rgb=rgb*(1+g[...,None]); rgb=rgb*.94+np.array([.015,.03,.045],np.float32); return np.dstack([np.clip(rgb,0,1),np.clip(al*1.6-.3,0,1)])
TXT={'L':('','Two friends','went walking','in the wood.'),'L2':('','A bear came.','','One of them','screamed.'),'L3':('So the bear','ate him.','','The other','lay very still.')}
def page(kind):
    s,c=S(620,820); col(c,'ead9b8'); c.paint(); col(c,'b08a50',.8); c.set_line_width(5); c.rectangle(34,34,552,752); c.stroke(); c.set_line_width(2); c.rectangle(46,46,528,728); c.stroke()
    if kind in TXT:
        c.select_font_face('DejaVu Serif',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_NORMAL); col(c,'3b2a1c')
        for i,t in enumerate(TXT[kind]): c.set_font_size(44); w=c.text_extents(t)[2]; c.move_to(310-w/2,210+i*62); c.show_text(t)
        leaves(c,310,120,150,16,('547a45','7a9a53','c08a3a'),60,10); leaves(c,310,715,150,16,('547a45','7a9a53','c08a3a'),60,10)
    else: blob(c,[(60,760),(60,560),(200,530),(400,560),(560,520),(560,760)],'8fa36a',a=.8); leaves(c,310,680,250,70,('6b8f4f','83a45a','a4b56f'),200,12)
    a=arr(s)[...,:3]; r=np.random.default_rng(3); g=cv2.resize(r.normal(0,1,(22,17)).astype(np.float32),(620,820),interpolation=cv2.INTER_CUBIC)*.014; a=a*(1+g[...,None]); yy,xx=np.mgrid[0:820,0:620]; e=np.minimum(np.minimum(xx,619-xx),np.minimum(yy,819-yy)); a*=(1-.22*np.exp(-e/26))[...,None]; return np.dstack([np.clip(a,0,1),np.ones((820,620),np.float32)])
def walk():
    """the two friends, hand in hand, before anything has happened"""
    s,c=S(480,440); c.scale(.80,.80)
    stroke(c,[(60,536),(300,528),(540,536)],'4f7543',22)
    for x,top,hair,stripe,girl in((180,'d4a03c','5b3320',None,1),(410,'b8472f','2a1a14','e2c58d',0)):
        f=1 if girl else -1
        stroke(c,[(x-16,380),(x-30*f,450),(x-40*f,512)],'2f3f5c',34); stroke(c,[(x+16,380),(x+26*f,450),(x+18*f,516)],'3c4a63',34); ell(c,x-50*f+8,520,24,13,'3a231a'); ell(c,x+22*f+6,524,24,13,'3a231a')
        stroke(c,[(x-44*f,262),(x-78*f,310),(x-86*f,352)],top,28); ell(c,x-87*f,362,14,14,'e0b08c')
        blob(c,[(x-48,236),(x+48,236),(x+58,330),(x+52,396),(x-52,396),(x-58,330)],top)
        if stripe: [stroke(c,[(x-50,y),(x,y+8),(x+50,y)],stripe,7,.85) for y in(272,306,340,372)]
        stroke(c,[(x+44*f,262),(x+72*f,310),(295,344)],top,28); ell(c,295,350,17,16,'e0b08c')
        if girl: blob(c,[(x-74,150),(x-60,86),(x,60),(x+62,88),(x+76,160),(x+70,232),(x+20,236),(x-40,238),(x-72,222)],hair)
        ell(c,x,160,60,60,'e0b08c' if girl else 'd9a27c')
        blob(c,[(x-62,160),(x-60,104),(x-22,80),(x+30,80),(x+60,106),(x+63,160),(x+40,126),(x,118),(x-40,126)],hair)
        for e in(-22,22): ell(c,x+e+6,168,7,9,'20140f'); ell(c,x+e+8,165,2.4,2.4,'ffffff'); ell(c,x+e*1.7+4,188,11,8,'d97f63',0,.5)
        stroke(c,[(x-12,194),(x+6,204),(x+24,194)],'7a2f26',6)
    for i in range(120): x=R.uniform(50,550); h=R.uniform(16,34); stroke(c,[(x,540),(x+R.uniform(-9,9),540-h)],R.choice(('35553a','4f7543','6b8f4f','83a45a')),R.uniform(3,5),.95)
    return s
def front():
    s,c=S(620,840); col(c,'5b1c1c'); c.paint(); col(c,'d0a350'); c.set_line_width(8); c.rectangle(30,30,560,780); c.stroke(); c.set_line_width(3); c.rectangle(48,48,524,744); c.stroke()
    c.save(); c.translate(128,360); c.scale(.36,.36); G='d0a350'
    blob(c,[(180,400),(240,270),(360,190),(520,170),(680,130),(820,170),(910,290),(920,440),(930,690),(796,690),(780,520),(500,530),(500,690),(372,690),(330,530),(250,600),(170,620),(90,560),(110,420)],G); ell(c,210,352,38,36,G); ell(c,306,356,38,36,G); c.restore()
    for x in(130,490):
        c.set_line_width(12); stroke(c,[(x,640),(x,500)],G,9); [ell(c,x+dx,500+dy,34,30,G) for dx,dy in((0,-30),(-24,0),(24,0))]
    c.select_font_face('DejaVu Serif',C.FONT_SLANT_NORMAL,C.FONT_WEIGHT_BOLD); col(c,G)
    for t,y,z in(('The Two Friends',170,54),('and the Bear',240,54)): c.set_font_size(z); w=c.text_extents(t)[2]; c.move_to(310-w/2,y); c.show_text(t)
    a=arr(s)[...,:3]; r=np.random.default_rng(6); a*=1+cv2.GaussianBlur(r.normal(0,1,(840,620)).astype(np.float32),(0,0),1)[...,None]*.12; return np.dstack([np.clip(a,0,1),np.ones((840,620),np.float32)])
def cover():
    s,c=S(620,420); col(c,'5b1c1c'); c.paint(); col(c,'c79a4a'); c.set_line_width(7); c.rectangle(26,26,568,368); c.stroke(); a=arr(s)[...,:3]; r=np.random.default_rng(5); a*=1+cv2.GaussianBlur(r.normal(0,1,(420,620)).astype(np.float32),(0,0),1)[...,None]*.12; return np.dstack([np.clip(a,0,1),np.ones((420,620),np.float32)])
W=2560; H=3080; A=np.zeros((H,W,4),np.float32); A[...,:3]=(.72,.84,.90); P={}
for n,im,x,y in (('forest',finish(forest()),0,0),('scream',finish(scream(),seed=2),1560,0),('fed',cv2.resize(finish(fed(),seed=8),(626,616),interpolation=cv2.INTER_AREA),0,2440),('bear',finish(bear(),seed=3),0,800),('lying',finish(lying(),seed=4),0,1560),('pageL',page('L'),1160,1300),('pageR',page('R'),1800,1300),('cover',cover(),0,2000),('walk',finish(walk(),9,5),1043,810),('pageL2',page('L2'),640,2136),('pageL3',page('L3'),1270,2136),('front',front(),1900,2136)):
    h,w=im.shape[:2]; print(n,x,y,w,h); assert x+w<=W and y+h<=H; A[y:y+h,x:x+w]=im; P[n]=(x/W,1-(y+h)/H,(x+w)/W,1-y/H,w,h)
cv2.imwrite('book.png',(A*255).astype(np.uint8)); import json; json.dump(P,open('book.json','w')); v=A[...,:3]*A[...,3:]+.45*(1-A[...,3:]); cv2.imwrite('book_v.jpg',cv2.resize((v*255).astype(np.uint8),(1280,1540),interpolation=cv2.INTER_AREA))
