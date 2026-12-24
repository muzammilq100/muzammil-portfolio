import cv2,numpy as np,math,random
R=np.random.default_rng(7); random.seed(7)
def noise(h,w,cx,cy,seed=0,tile=True):
    r=np.random.default_rng(seed); g=r.random((max(2,cy),max(2,cx))).astype(np.float32)
    g=np.pad(g,((2,2),(2,2)),mode='wrap'); s=cv2.resize(g,((cx+4)*max(1,w//cx),(cy+4)*max(1,h//cy)),interpolation=cv2.INTER_CUBIC); ox=2*max(1,w//cx); oy=2*max(1,h//cy)
    return cv2.resize(s[oy:-oy,ox:-ox],(w,h))
def fbm(h,w,cx,cy,o=4,seed=0):
    a=np.zeros((h,w),np.float32); k=1;t=0
    for i in range(o): a+=k*noise(h,w,min(w,cx*2**i),min(h,cy*2**i),seed+i); t+=k; k*=.55
    return a/t
def save(n,a): cv2.imwrite(f'tex/{n}',np.clip(a,0,255).astype(np.uint8)[...,::-1] if a.ndim==3 else np.clip(a,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93] if n.endswith('jpg') else [])
def normal(hm,k): 
    gx=(np.roll(hm,-1,1)-np.roll(hm,1,1))*k; gy=(np.roll(hm,-1,0)-np.roll(hm,1,0))*k; n=np.stack([-gx,gy,np.ones_like(gx)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); return (n*.5+.5)*255
def lerp(a,b,t): return np.array(a,np.float32)*(1-t[...,None])+np.array(b,np.float32)*t[...,None]
def wood(name,dark,light,seed,W=1024,H=1024,cols=1,tone=.0,nk=2.0):
    """grain runs up the picture"""
    out=np.zeros((H,W,3),np.float32); hm=np.zeros((H,W),np.float32); cw=W//cols
    for c in range(cols):
        yy,xx=np.mgrid[0:H,0:cw].astype(np.float32); warp=fbm(H,cw,3,1,3,seed+c*13)*1.1; x=xx/cw*(2.2 if cols>1 else 4)+warp
        ring=.5+.5*np.sin(x*9+fbm(H,cw,4,2,2,seed+c*17+3)*7); fine=fbm(H,cw,min(cw//2,170),4,3,seed+c*19+5); pore=(noise(H,cw,cw//2,H//32,seed+c*23+7)>.80).astype(np.float32)
        t=np.clip(.50*ring**1.5+.65*fine-.10,0,1); k=1+tone*(np.random.default_rng(seed+c).random()*2-1); hue=np.random.default_rng(seed+c+90).uniform(-.022,.022,3)
        col=lerp(dark,light,t)*k*(1+hue)*(1-.16*pore[...,None]); out[:,c*cw:(c+1)*cw]=col[:, :cw]; hm[:,c*cw:(c+1)*cw]=t*.5-pore*.5
    save(name+'.jpg',out); save(name+'_n.png',normal(cv2.GaussianBlur(hm,(0,0),.8),nk)); g=out.mean(-1); save(name+'_r.png',255*np.clip(.42-.10*(g-g.mean())/g.std()+.16*(fbm(H,W,5,5,3,seed+44)-.5),.18,.85))
wood('mahogany',(48,14,9),(120,44,25),1)
wood('floor',(92,55,31),(176,118,72),20,2048,1024,8,.20,1.5)
wood('walnut',(38,24,16),(92,60,38),50,2048,2048,1,0,1.2)
wood('painted',(214,203,182),(232,223,205),70,512,512,1,0,1.0)
wood('shingle',(50,46,50),(104,96,98),100,1024,512,8,.28,2.2)
wood('oak',(120,76,42),(186,130,80),130,1024,1024)
def flower(im,x,y,r,cols,rot=0,petals=5,leaf=None,s=1):
    if leaf:
        for a in (rot+.6,rot+2.7,rot+4.6):
            cv2.ellipse(im,(int((x+math.cos(a)*r*1.5)*16),int((y+math.sin(a)*r*1.5)*16)),(int(r*.85*16),int(r*.32*16)),math.degrees(a),0,360,leaf,-1,cv2.LINE_AA,4)
    for q,col in enumerate(cols[:-1]):
        rr=r*(1-.32*q)
        for i in range(petals): a=rot+i*2*math.pi/petals+q*.5; cv2.circle(im,(int((x+math.cos(a)*rr*.62)*16),int((y+math.sin(a)*rr*.62)*16)),int(rr*.50*16),col,-1,cv2.LINE_AA,4)
    cv2.circle(im,(int(x*16),int(y*16)),int(r*.28*16),cols[-1],-1,cv2.LINE_AA,4)
def wallpaper():
    S=1024; im=np.full((S,S,3),(212,205,178),np.uint8)
    for i in range(8):
        x=i*128; cv2.rectangle(im,(x,0),(x+63,S),(205,199,171),-1)
        for d in (0,63): cv2.line(im,(x+d,0),(x+d,S),(184,180,148),1,cv2.LINE_AA)
    for i in range(8):
        for j in range(5):
            x=i*128+32+64*(0); y=(j*204.8+(102 if i%2 else 0))%S
            for oy in (-S,0,S):
                for k in range(26): t=k/25; cv2.circle(im,(int(x+math.sin(t*6.28)*11),int(y+oy-52+t*104)),1,(138,146,110),-1,cv2.LINE_AA)
                for sx,dy in ((1,-24),(-1,8),(1,34)): cv2.ellipse(im,(int(x+sx*15),int(y+oy+dy)),(9,4),-35*sx,0,360,(146,154,118),-1,cv2.LINE_AA)
                flower(im,x,y+oy-6,11,[(176,92,84),(198,126,112),(222,190,140)],.3); flower(im,x-13,y+oy-36,5.5,[(190,120,108),(222,190,140)],1); flower(im,x+13,y+oy+22,5.5,[(190,120,108),(222,190,140)],2)
    a=im.astype(np.float32); f=fbm(S,S,6,6,5,5)-.5; g=R.normal(0,1,(S,S)).astype(np.float32); a*=(1+f*.16+g*.012)[...,None]; lin=noise(S,S,512,64,9)*.5+noise(S,S,64,512,10)*.5; a*=(1+(lin-.5)*.08)[...,None]
    save('wallpaper.jpg',a); save('wallpaper_n.png',normal(lin,1.1))
wallpaper()
def rug():
    """a quarter is drawn, then mirrored, as a weaver would"""
    W,H=2200,1540; cw,ch=W//2,H//2; Rd=(128,16,24); Dk=(26,26,52); Cr=(222,196,150); Bl=(58,84,112); Pk=(196,92,80); Gn=(82,92,60); Dr=(92,10,18); Go=(190,136,70)
    q=np.full((ch,cw,3),Rd,np.uint8)
    def vine(p,a,l,curl,col,w,depth):
        x,y=p; pts=[(x,y)]
        for i in range(int(l)): a+=curl/l*(1+i/l*2.2); x+=math.cos(a)*3.2; y+=math.sin(a)*3.2; pts.append((x,y))
        cv2.polylines(q,[np.array([(int(u*16),int(v*16)) for u,v in pts],np.int32)],False,col,w,cv2.LINE_AA,4)
        for i in range(8,len(pts)-2,9):
            u,v=pts[i]; d=math.atan2(pts[i+1][1]-v,pts[i+1][0]-u); sd=1 if (i//9)%2 else -1; b=d+sd*1.0; cv2.ellipse(q,(int((u+math.cos(b)*8)*16),int((v+math.sin(b)*8)*16)),(8*16,3*16),math.degrees(b),0,360,random.choice([Gn,Bl,Go,Cr]),-1,cv2.LINE_AA,4)
        flower(q,*pts[-1],random.uniform(11,16),random.choice([[Cr,Pk,Dr],[Pk,Cr,Dk],[Bl,Cr,Rd],[Go,Dr,Cr]]),random.random()*6,random.choice([5,6,8]))
        if depth:
            for t in (.35,.68): i=int(len(pts)*t); u,v=pts[i]; vine((u,v),a-curl*(1-t)*1.3+random.uniform(-.3,.3),l*.62,-curl*random.uniform(.8,1.1),col,w,depth-1)
    rnd=random.Random(3); random.seed(11)
    for i in range(46): vine((rnd.uniform(180,cw),rnd.uniform(180,ch)),rnd.uniform(0,6.28),rnd.uniform(38,62),rnd.choice([-1,1])*rnd.uniform(3.4,5),random.choice([Go,Dk,Cr]),2,1)
    for i in range(420): flower(q,rnd.uniform(150,cw),rnd.uniform(150,ch),rnd.uniform(4,7),rnd.choice([[Cr,Dr],[Pk,Cr],[Go,Dk],[Bl,Cr]]),rnd.random()*6,rnd.choice([4,5,6]))
    # medallion (centre sits at the quarter's far corner)
    yy,xx=np.mgrid[0:ch,0:cw].astype(np.float32); dx=(cw-xx)/1.32; dy=ch-yy; r=np.hypot(dx,dy); th=np.arctan2(dy,dx); lob=1+.10*np.abs(np.cos(th*8))+.03*np.cos(th*16)
    for rr,c in ((330,Dk),(316,Cr),(308,Dk),(300,Dr),(228,Go),(222,Dk),(150,Cr),(143,Rd),(80,Dk),(74,Cr)): q[r<rr*lob]=c
    for n_,rr,s,cs in ((16,264,17,[Cr,Pk,Dk]),(16,190,14,[Go,Rd,Cr]),(8,112,15,[Cr,Bl,Dr])):
        for i in range(n_//4+1): a=i*2*math.pi/n_; 
        for i in range(n_): a=(i+.5)*2*math.pi/n_; flower(q,cw+math.cos(a)*rr*1.32,ch+math.sin(a)*rr,s,cs,a,8,Gn)
    flower(q,cw,ch,48,[Rd,Pk,Go,Dk],0,10)
    # corner piece
    r2=np.hypot(xx-150,(yy-150)*1.1); th2=np.arctan2(yy-150,xx-150); l2=1+.09*np.abs(np.cos(th2*8)); m=(xx>150)&(yy>150)
    for rr,c in ((300,Dk),(288,Cr),(281,Bl)): q[m&(r2<rr*l2)]=c
    random.seed(5)
    for i in range(26): a=rnd.uniform(.08,1.5); d=rnd.uniform(40,250); flower(q,150+math.cos(a)*d,150+math.sin(a)*d/1.1,rnd.uniform(9,17),rnd.choice([[Cr,Pk,Dr],[Pk,Cr,Dk],[Go,Dr,Cr]]),a,rnd.choice([5,6,8]),Gn)
    # borders
    def band(a,b,c): 
        d=np.minimum(xx,yy); q[(d>=a)&(d<b)]=c
    for a,b,c in ((0,14,Dr),(14,20,Cr),(20,44,Bl),(44,50,Cr),(50,122,Dk),(122,128,Cr),(128,146,Rd),(146,152,Cr)): band(a,b,c)
    def along(off,step,fn):
        for ax,L in ((0,cw),(1,ch)):
            n_=int((L-off)/step); st=(L-off)/n_
            for i in range(n_+1): p=off+i*st; fn(p if ax==0 else off,off if ax==0 else p,i,ax)
    along(86,64,lambda x,y,i,a:flower(q,x,y,21 if i%2 else 25,[Cr,Pk,Rd,Go] if i%2 else [Rd,Go,Cr,Dk],.4*i,8,Gn))
    along(86,16,lambda x,y,i,a:cv2.circle(q,(int(x)+(0 if a==0 else int(26*math.sin(i*math.pi/2+.8))),int(y)+(int(26*math.sin(i*math.pi/2+.8)) if a==0 else 0)),4,Go,-1,cv2.LINE_AA))
    along(32,22,lambda x,y,i,a:flower(q,x,y,7,[Cr,Dr] if i%2 else [Go,Dk],0,4)); along(137,18,lambda x,y,i,a:flower(q,x,y,5,[Cr,Dk],.7,4)); along(7,16,lambda x,y,i,a:cv2.circle(q,(int(x),int(y)),3,Go,-1,cv2.LINE_AA))
    f=np.concatenate([np.concatenate([q,q[:,::-1]],1),np.concatenate([q[::-1],q[::-1,::-1]],1)],0)
    s=cv2.resize(cv2.resize(f,(W//2,H//2),interpolation=cv2.INTER_AREA),(W,H),interpolation=cv2.INTER_NEAREST); a=(.55*s+.45*f).astype(np.float32)
    k=noise(H,W,W//2,H//2,3); ab=noise(H,W,6,H//5,8); worn=fbm(H,W,7,5,4,31); a*=(.80+.30*k+.16*(ab-.5))[...,None]; a=a*(1-.16*np.clip(worn*2-.9,0,1)[...,None])+np.array((150,110,90))*.16*np.clip(worn*2-.9,0,1)[...,None]
    save('rug.jpg',a); save('rug_n.png',normal(cv2.GaussianBlur(k,(0,0),.7),1.6))
rug()
def lace():
    S=1024; a=np.zeros((S,S),np.uint8)
    for i in range(-S,2*S,13): cv2.line(a,(i,0),(i+S,S),120,1,cv2.LINE_AA); cv2.line(a,(i,0),(i-S,S),120,1,cv2.LINE_AA)
    r=random.Random(4)
    def put(x,y,R_):
        for ox in (-S,0,S):
            for oy in (-S,0,S):
                X,Y=x+ox,y+oy
                if not(-120<X<S+120 and -120<Y<S+120): continue
                for i in range(8): t=i*math.pi/4; cv2.ellipse(a,(int(X+math.cos(t)*R_*.6),int(Y+math.sin(t)*R_*.6)),(int(R_*.42),int(R_*.24)),math.degrees(t),0,360,245,-1,cv2.LINE_AA); cv2.ellipse(a,(int(X+math.cos(t)*R_*.6),int(Y+math.sin(t)*R_*.6)),(int(R_*.2),int(R_*.09)),math.degrees(t),0,360,90,-1,cv2.LINE_AA)
                cv2.circle(a,(int(X),int(Y)),int(R_*.2),255,-1,cv2.LINE_AA); cv2.circle(a,(int(X),int(Y)),int(R_*1.12),225,2,cv2.LINE_AA)
    for i in range(4):
        for j in range(4): put(i*256+(128 if j%2 else 0),j*256+60,74); 
    for i in range(4):
        for j in range(4):
            x,y=i*256+(0 if j%2 else 128),j*256+60
            for ox in (-S,0,S):
                p=[(x+ox+math.cos(t*.35)*(8+t*3.2),y+math.sin(t*.35)*(8+t*3.2)) for t in range(22)]; cv2.polylines(a,[np.array(p,np.int32)],False,240,9,cv2.LINE_AA); 
                for u in p[4::3]: cv2.circle(a,(int(u[0]),int(u[1])),8,250,-1,cv2.LINE_AA)
    rgb=np.full((S,S,3),(240,226,212),np.uint8); cv2.imwrite('tex/lace.png',np.dstack([rgb[...,::-1],np.maximum(a,26)]))
lace()
def quilt():
    n=9;m=11;p=128; im=np.zeros((m*p,n*p,3),np.float32); h=np.zeros((m*p,n*p),np.float32); r=random.Random(2)
    base=[(168,34,36),(206,200,168),(204,140,128),(226,212,184),(120,20,28),(150,156,122),(214,168,152),(186,64,58),(108,128,124)]; last=None
    for j in range(m):
        for i in range(n):
            c=r.choice([b for b in base if b!=last]); last=c; t=np.full((p,p,3),c,np.uint8); d=tuple(int(max(0,min(255,v*(.72 if sum(c)>420 else 1.5)))) for v in c); k=r.randrange(6)
            if k==0:
                for u in range(8,p,24):
                    for v in range(8,p,24): cv2.circle(t,(u+(12 if (v//24)%2 else 0),v),4,d,-1,cv2.LINE_AA)
            elif k==1:
                for u in range(0,p,14): cv2.rectangle(t,(u,0),(u+5,p),d,-1)
            elif k==2:
                for u in range(18,p,46):
                    for v in range(18,p,46): flower(t,u,v,11,[d,(230,214,180)],r.random()*6)
            elif k==3:
                for u in range(0,p,16): cv2.line(t,(u,0),(u,p),d,3); cv2.line(t,(0,u),(p,u),d,3)
            im[j*p:(j+1)*p,i*p:(i+1)*p]=t; g=np.hypot(*np.meshgrid(np.linspace(-1,1,p),np.linspace(-1,1,p))); yy=np.abs(np.linspace(-1,1,p)); e=np.maximum(*np.meshgrid(yy,yy)); h[j*p:(j+1)*p,i*p:(i+1)*p]=(1-e**5)*5
    H,W=h.shape; h+=fbm(H,W,30,36,3,4)*2.0; st=np.zeros((H,W),np.uint8)
    for j in range(m+1):
        for x in range(0,W,14): cv2.line(st,(x,j*p-9),(x+7,j*p-9),255,2); cv2.line(st,(x,j*p+9),(x+7,j*p+9),255,2)
    for i in range(n+1):
        for y in range(0,H,14): cv2.line(st,(i*p-9,y),(i*p-9,y+7),255,2); cv2.line(st,(i*p+9,y),(i*p+9,y+7),255,2)
    im=im*(1-.45*(st[...,None]/255.))+np.array((236,226,204))*.45*(st[...,None]/255.); im*=(.90+.2*noise(H,W,W//3,H//3,6))[...,None]; save('quilt.jpg',im); save('quilt_n.png',normal(cv2.GaussianBlur(h,(0,0),1.2),.55))
quilt()
def cloth(n,c,seed):
    S=512; w=(.5+.5*np.sin(np.arange(S)*2*np.pi/4))[None,:]*.5+(.5+.5*np.sin(np.arange(S)*2*np.pi/4))[:,None]*.5; t=.86+.12*w+.14*(noise(S,S,256,32,seed)-.5)+.14*(noise(S,S,32,256,seed+1)-.5); save(n+'.jpg',np.array(c,np.float32)*t[...,None]); save(n+'_n.png',normal(w.astype(np.float32),.5))
cloth('cream',(232,220,198),1); cloth('ochre',(196,122,54),3); cloth('red',(150,18,24),5)
def paper(n,fn,w=420,h=560,bg=(238,230,210)):
    im=np.full((h,w,3),bg,np.uint8); fn(im); a=im.astype(np.float32)*(.95+.08*fbm(h,w,4,5,4,len(n)))[...,None]; save(n+'.jpg',a)
rr=random.Random(9)
def cr(im,pts,c,w=7):
    P=[]
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        k=max(2,int(math.hypot(x1-x0,y1-y0)/9))
        for i in range(k): t=i/k; P.append((x0+(x1-x0)*t+rr.uniform(-1.6,1.6),y0+(y1-y0)*t+rr.uniform(-1.6,1.6)))
    P.append(pts[-1]); lay=np.zeros(im.shape[:2],np.uint8); cv2.polylines(lay,[np.array(P,np.int32)],False,255,w,cv2.LINE_AA); g=np.random.default_rng(int(P[0][0])+len(P)).random(im.shape[:2]); a=(lay/255.*(.45+.55*(g>.28)))[...,None]; im[:]=(im*(1-a)+np.array(c)*a).astype(np.uint8)
def scrib(im,x0,y0,x1,y1,c,s=9,w=6): 
    p=[]; y=y0; k=0
    while y<y1: p.append((x0+rr.uniform(-4,4) if k%2 else x1+rr.uniform(-4,4),y)); y+=s; k+=1
    cr(im,p,c,w)
def circ(im,x,y,r,c,w=7,ry=None): cr(im,[(x+math.cos(t*.42)*r,y+math.sin(t*.42)*(ry or r)) for t in range(16)],c,w)
def man(im,x,y,h,c,hair=None):
    circ(im,x,y,h*.13,(60,44,38),5); cr(im,[(x,y+h*.13),(x,y+h*.55)],c,9); cr(im,[(x-h*.2,y+h*.30),(x+h*.2,y+h*.30)],c,6); cr(im,[(x,y+h*.55),(x-h*.12,y+h*.85)],c,6); cr(im,[(x,y+h*.55),(x+h*.12,y+h*.85)],c,6)
    for d in (-1,1): cv2.circle(im,(int(x+d*h*.045),int(y-h*.02)),3,(40,30,30),-1,cv2.LINE_AA)
def d1(im): cr(im,[(110,330),(110,470),(310,470),(310,330),(110,330),(210,220),(310,330)],(176,28,30)); scrib(im,120,340,300,462,(214,150,120),12,5); cr(im,[(190,470),(190,390),(235,390),(235,470)],(80,46,34),8); circ(im,340,90,38,(232,176,40),9); scrib(im,20,490,400,540,(96,130,70),9,6); [cr(im,[(340+math.cos(a)*50,90+math.sin(a)*50),(340+math.cos(a)*78,90+math.sin(a)*78)],(232,176,40),6) for a in np.arange(0,6.2,.8)]
def d2(im): scrib(im,120,250,300,370,(236,190,48),8,8); circ(im,210,310,96,(200,140,20),7,66); circ(im,330,270,48,(200,140,20),7); scrib(im,300,245,355,300,(236,190,48),8,7); cr(im,[(372,285),(392,340),(376,390),(350,400)],(200,140,20),10); [cr(im,[(x,370),(x,440)],(200,140,20),12) for x in (150,190,240,280)]; circ(im,212,215,34,(176,28,30),8,18); scrib(im,180,205,245,226,(176,28,30),7,5)
def d3(im): man(im,110,190,260,(70,90,140)); man(im,235,230,220,(176,28,30)); man(im,335,330,130,(190,120,60)); scrib(im,20,470,400,520,(96,130,70),9,6)
def d4(im): cr(im,[(130,490),(130,130),(300,130),(300,490),(130,490)],(74,42,30),10); scrib(im,142,142,290,480,(104,60,40),11,7); circ(im,276,320,9,(210,30,30),9); cr(im,[(110,498),(320,498)],(20,16,20),12)
for i,f in enumerate((d1,d2,d3,d4)): paper(f'draw{i+1}',f)
def book(im):
    h,w=im.shape[:2]; cv2.line(im,(w//2,0),(w//2,h),(190,180,160),3)
    x=w*.26; circ(im,x,h*.33,84,(30,28,28),4,74); circ(im,x-66,h*.20,26,(30,28,28),4); circ(im,x+66,h*.20,26,(30,28,28),4); circ(im,x,h*.38,30,(30,28,28),4,22); [cv2.circle(im,(int(x+d),int(h*.29)),7,(30,28,28),-1,cv2.LINE_AA) for d in(-30,30)]; circ(im,x,h*.68,98,(30,28,28),4,112); circ(im,x-70,h*.90,34,(30,28,28),4,26); circ(im,x+70,h*.90,34,(30,28,28),4,26); circ(im,x-108,h*.60,26,(30,28,28),4,42); circ(im,x+108,h*.60,26,(30,28,28),4,42); scrib(im,int(x-62),int(h*.56),int(x+60),int(h*.78),(196,28,30),9,9)
    x=w*.75; cr(im,[(x-90,h*.8),(x-90,h*.42),(x,h*.2),(x+90,h*.42),(x+90,h*.8),(x-90,h*.8)],(30,28,28),4); cr(im,[(x-22,h*.8),(x-22,h*.58),(x+22,h*.58),(x+22,h*.8)],(30,28,28),4); cr(im,[(x-66,h*.48),(x-36,h*.48),(x-36,h*.6),(x-66,h*.6),(x-66,h*.48)],(30,28,28),4)
paper('colouring',book,900,600,(244,240,226))
def pic(n,fn,w=300,h=380): im=np.full((h,w,3),(224,212,184),np.uint8); fn(im,w,h); save(n+'.jpg',im.astype(np.float32)*(.93+.12*fbm(h,w,3,4,4,len(n)+50))[...,None])
def sil(im,w,h): cv2.ellipse(im,(w//2,h//2),(int(w*.42),int(h*.42)),0,0,360,(206,190,158),-1,cv2.LINE_AA); c=(34,28,28); cv2.ellipse(im,(int(w*.50),int(h*.40)),(44,54),0,0,360,c,-1,cv2.LINE_AA); cv2.circle(im,(int(w*.66),int(h*.36)),24,c,-1,cv2.LINE_AA); cv2.fillPoly(im,[np.array([(.36*w,.42*h),(.31*w,.45*h),(.36*w,.47*h)],np.int32)],c,cv2.LINE_AA); cv2.rectangle(im,(int(w*.47),int(h*.5)),(int(w*.58),int(h*.64)),c,-1); cv2.ellipse(im,(w//2+6,int(h*.80)),(80,72),0,180,360,c,-1,cv2.LINE_AA)
def fern(im,w,h):
    for k in range(5): 
        a0=-1.57+(k-2)*.28; x,y=w/2,h*.86
        for i in range(24): x+=math.cos(a0)*9; y+=math.sin(a0)*9; a0+=(k-2)*.012; [cv2.ellipse(im,(int(x+math.cos(a0+s*1.1)*8),int(y+math.sin(a0+s*1.1)*8)),(int(10*(1-i/28)),3),math.degrees(a0+s*1.1),0,360,(86,92,58),-1,cv2.LINE_AA) for s in (-1,1)]
    flower(im,w/2,h*.36,26,[(170,60,60),(206,120,104),(226,190,120)],0,6)
def sea(im,w,h):
    for y in range(h): t=y/h; im[y]=(196-40*t,190-20*t,170+10*t) if t<.55 else (70,96,100)
    cv2.circle(im,(int(w*.68),int(h*.46)),26,(230,170,110),-1,cv2.LINE_AA); cv2.fillPoly(im,[np.array([(.3*w,.62*h),(.5*w,.62*h),(.46*w,.67*h),(.33*w,.67*h)],np.int32)],(60,36,30)); cv2.fillPoly(im,[np.array([(.4*w,.36*h),(.4*w,.6*h),(.53*w,.6*h)],np.int32)],(230,216,190),cv2.LINE_AA)
pic('pic1',sil); pic('pic2',fern); pic('pic3',sea,380,300)
def clock():
    S=512; im=np.full((S,S,3),(236,226,200),np.uint8); c=S//2
    for i in range(60): a=i*math.pi/30; cv2.line(im,(int(c+math.cos(a)*225),int(c+math.sin(a)*225)),(int(c+math.cos(a)*(200 if i%5 else 180)),int(c+math.sin(a)*(200 if i%5 else 180))),(40,30,26),2 if i%5 else 9,cv2.LINE_AA)
    for a,l,w in ((math.radians(-90+30*6.75),110,14),(math.radians(-90+270),170,9)): cv2.line(im,(c,c),(int(c+math.cos(a)*l),int(c+math.sin(a)*l)),(24,18,18),w,cv2.LINE_AA)
    cv2.circle(im,(c,c),14,(24,18,18),-1,cv2.LINE_AA); save('clock.jpg',im.astype(np.float32))
clock()
def flame():
    H,W=512,512; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); y=1-yy/H; x=xx/W*2-1; n=fbm(H,W,5,3,4,77)-.5; n2=fbm(H,W,14,7,3,78)-.5; a=np.zeros((H,W),np.float32)
    for cx,hh,w in ((-.38,.62,.26),(-.05,.92,.32),(.32,.70,.26),(.58,.42,.16),(-.62,.36,.15)):
        t=np.clip(y/hh,0,1); ww=w*(np.sqrt(np.clip(t*3,0,1))*(1-t)**.8)+1e-3; a=np.maximum(a,np.clip(1.25-np.abs(x-cx+(n*1.1+n2*.35)*t)/ww,0,1)*(t<1))
    c=np.stack([255*np.clip(a*2.2,0,1),255*np.clip(a*1.5-.25,0,1),255*np.clip(a*1.6-1.0,0,1)],-1); cv2.imwrite('tex/flame.png',np.dstack([c[...,::-1],255*np.clip(a*1.6,0,1)]).astype(np.uint8))
flame()
def globe():
    H,W=512,1024; f=fbm(H,W,7,4,6,63); im=np.where((f>.53)[...,None],np.array((186,148,88)),np.array((96,124,122))).astype(np.float32); im[(np.abs(f-.53)<.006)]=(80,58,40)
    for i in range(0,W,85): im[:,i:i+2]*=.8
    for i in range(0,H,64): im[i:i+2]*=.8
    save('globe.jpg',im)
globe()

cloth('redpaint_c',(140,26,24),11)
a=fbm(1024,1024,5,5,5,201); b=fbm(1024,1024,120,6,3,202); wr=np.clip((fbm(1024,1024,24,24,4,203)-.66)*14,0,1)*np.clip((b-.45)*6,0,1); save('redpaint.jpg',np.array((138,24,22),np.float32)*(.86+.28*a+.10*(b-.5))[...,None]*(1-wr[...,None])+np.array((176,128,96))*wr[...,None])
save('creampaint.jpg',np.array((226,214,188),np.float32)*(.93+.12*fbm(1024,1024,4,4,5,211))[...,None])
S=256; yy=np.linspace(-1,1,S)[:,None]; xx=np.linspace(0,1,512)[None,:]; sh=np.clip(1-np.abs(yy)**3,0,1)*(1-xx)**.75*np.clip(xx*14,0,1); cv2.imwrite('tex/shaft.png',(np.dstack([sh]*3)*255).astype(np.uint8))
def backdrop():
    H,W=700,1600; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); a=np.zeros((H,W,3),np.float32); a[:]=(9,7,8)
    def glow(x,y,r,c,k): a[:]=a+np.array(c,np.float32)*(k*np.exp(-((xx-x)**2+(yy-y)**2)/(2*r*r)))[...,None]
    glow(430,330,260,(150,74,34),.34); glow(1250,240,200,(120,64,40),.26); glow(820,640,420,(90,40,22),.30)
    lay=np.zeros((H,W,3),np.float32); r=random.Random(21)
    for i in range(34):
        x,y=r.uniform(40,W-40),r.uniform(60,H*.62); d=np.zeros((H,W),np.float32); R_=int(r.uniform(16,40)); cv2.circle(d,(int(x),int(y)),R_,1,-1,cv2.LINE_AA); cv2.circle(d,(int(x),int(y)),R_,1.5,2,cv2.LINE_AA); c=r.choice([(255,150,70),(255,120,50),(255,186,110),(200,60,40)]); lay+=np.array(c,np.float32)*(d*r.uniform(.05,.26))[...,None]
    # a tall window far across the big room
    d=np.zeros((H,W),np.float32)
    for i in range(2):
        for j in range(3): cv2.rectangle(d,(1290+i*74,120+j*88),(1354+i*74,198+j*88),1,-1)
    lay+=np.array((120,130,160),np.float32)*(cv2.GaussianBlur(d,(0,0),13)*.42)[...,None]
    save('backdrop.jpg',cv2.GaussianBlur(a+cv2.GaussianBlur(lay,(0,0),2.2),(0,0),1)+R.normal(0,.8,(H,W,1)))
backdrop()
a=cv2.imread('tex/rug.jpg').astype(np.float32); g=a.mean(-1,keepdims=True); save('rug.jpg',(g+(a-g)*1.18)[...,::-1]*1.04)
