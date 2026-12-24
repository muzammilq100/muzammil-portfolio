import cv2,numpy as np,math
S=1024
def disc():
    """the drum skin: a painted star with our own small birds and moons"""
    im=np.full((S,S,3),(236,226,200),np.uint8); c=S//2
    seg=[(196,40,38),(36,92,150),(58,130,74),(232,176,48),(196,40,38),(36,92,150),(58,130,74),(232,176,48)]
    for i,k in enumerate(seg): cv2.ellipse(im,(c,c),(470,470),0,i*45-22.5,i*45+22.5,k,-1,cv2.LINE_AA)
    for i in range(8): a=math.radians(i*45-22.5); cv2.line(im,(c,c),(int(c+math.cos(a)*470),int(c+math.sin(a)*470)),(236,226,200),9,cv2.LINE_AA)
    cv2.circle(im,(c,c),470,(236,226,200),12,cv2.LINE_AA); cv2.circle(im,(c,c),250,(236,226,200),-1,cv2.LINE_AA); cv2.circle(im,(c,c),226,(196,40,38),-1,cv2.LINE_AA)
    P=np.array([(c+(196 if i%2==0 else 82)*math.sin(i*math.pi/6),c-(196 if i%2==0 else 82)*math.cos(i*math.pi/6)) for i in range(12)],np.int32); cv2.fillPoly(im,[P],(236,226,200),cv2.LINE_AA); cv2.circle(im,(c,c),46,(36,92,150),-1,cv2.LINE_AA)
    for i in range(8):
        a=math.radians(i*45); x,y=int(c+math.cos(a)*362),int(c+math.sin(a)*362)
        if i%2: cv2.circle(im,(x,y),40,(236,226,200),-1,cv2.LINE_AA); cv2.circle(im,(x+17,y-9),34,seg[i],-1,cv2.LINE_AA)
        else: cv2.circle(im,(x-14,y+22),18,(236,226,200),-1,cv2.LINE_AA); cv2.line(im,(x+2,y+20),(x+2,y-40),(236,226,200),8,cv2.LINE_AA); cv2.line(im,(x+2,y-40),(x+30,y-22),(236,226,200),12,cv2.LINE_AA)
    # where the sticks have landed for years
    r=np.random.default_rng(3); a=im.astype(np.float32); yy,xx=np.mgrid[0:S,0:S]
    for sx in (-1,1):
        w=np.exp(-(((xx-c-sx*120)/95.)**2+((yy-c+30)/85.)**2)); n=cv2.GaussianBlur(r.random((S,S)).astype(np.float32),(0,0),3); n=(n-n.min())/np.ptp(n); m=np.clip((w*1.15+n*.55-1.02)*5,0,1)[...,None]; a=a*(1-m*.75)+np.array((205,190,160))*m*.75
    cv2.imwrite('drumskin.png',np.clip(a,0,255).astype(np.uint8)[...,::-1])
def shell():
    W,H=2048,512; im=np.full((H,W,3),(36,92,150),np.uint8); n=12; w=W/n
    for i in range(n):
        x=i*w; P=np.array([(x,H),(x+w/2,0),(x+w,H)],np.int32); cv2.fillPoly(im,[P],(196,40,38),cv2.LINE_AA); cv2.polylines(im,[P],False,(236,226,200),12,cv2.LINE_AA)
        cv2.circle(im,(int(x+w/2),int(H*.70)),26,(232,176,48),-1,cv2.LINE_AA); cv2.circle(im,(int(x)%W,int(H*.28)),20,(236,226,200),-1,cv2.LINE_AA)
    cv2.imwrite('drumshell.png',im[...,::-1])
def scuff():
    """fine scratches and handling marks for the plastic: a roughness map"""
    r=np.random.default_rng(9); a=np.full((S,S),58,np.float32)
    for i in range(420): x,y=r.integers(0,S,2); t=r.uniform(0,6.28); l=r.uniform(12,110); cv2.line(a,(int(x),int(y)),(int(x+math.cos(t)*l),int(y+math.sin(t)*l)),float(r.uniform(74,130)),1,cv2.LINE_AA)
    n=cv2.GaussianBlur(r.random((S,S)).astype(np.float32),(0,0),40); n=(n-n.min())/np.ptp(n); cv2.imwrite('scuff.png',np.clip(a+n*26,0,255).astype(np.uint8))
def eye():
    im=np.full((512,512,3),(244,242,234),np.uint8); c=256
    for r,k in ((178,(20,22,30)),(166,(44,104,150)),(120,(28,70,112)),(88,(10,10,14))): cv2.circle(im,(c,c),r,k,-1,cv2.LINE_AA)
    cv2.circle(im,(c-62,c-66),40,(250,250,250),-1,cv2.LINE_AA); cv2.circle(im,(c+52,c+56),16,(200,214,226),-1,cv2.LINE_AA); cv2.imwrite('eye.png',im[...,::-1])
disc(); shell(); scuff(); eye()
