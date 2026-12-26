"""What she paints at twenty-two: somebody in a doorway, the face left bare.  And the page on which she herself is a drawing."""
import numpy as np,cv2,cairocffi as C,math,random,sys
W,H=1024,1331; rg=np.random.default_rng(3); R=random.Random(3)
def base():
    s=C.ImageSurface(C.FORMAT_ARGB32,W,H); c=C.Context(s)
    def poly(p,col): c.new_path(); [c.line_to(*q) for q in p]; c.close_path(); c.set_source_rgb(*col); c.fill()
    c.set_source_rgb(.13,.045,.040); c.paint()
    for i in range(9): c.set_source_rgb(.12+.03*(i%2),.045+.008*(i%3),.040); c.rectangle(i*120,0,114,H); c.fill()
    poly([(300,190),(730,190),(745,1140),(285,1140)],(.055,.030,.026))                      # the frame
    g=C.LinearGradient(0,220,0,1140); g.add_color_stop_rgb(0,.50,.36,.20); g.add_color_stop_rgb(.5,.86,.68,.40); g.add_color_stop_rgb(1,.72,.46,.24); c.rectangle(335,225,360,915); c.set_source(g); c.fill()
    poly([(335,1140),(695,1140),(860,1331),(160,1331)],(.55,.33,.17)); poly([(695,225),(790,170),(800,1190),(695,1140)],(.09,.035,.030))   # light on the floor; the door itself, open
    poly([(430,1331),(452,1140),(590,1140),(640,1331)],(.10,.045,.035))                       # his shadow comes in first
    coat=(.075,.075,.095); poly([(445,1140),(440,860),(418,640),(440,548),(488,520),(548,520),(598,548),(616,640),(596,860),(592,1140),(530,1140),(520,900),(508,1140)],coat); poly([(430,1128),(508,1128),(508,1152),(424,1152)],(.03,.022,.022)); poly([(528,1128),(604,1128),(612,1152),(528,1152)],(.03,.022,.022))
    poly([(500,470),(536,470),(538,536),(498,536)],(.66,.50,.38)); c.save(); c.translate(518,432); c.scale(46,60); c.arc(0,0,1,0,7); c.restore(); c.set_source_rgb(.80,.70,.57); c.fill()
    c.save(); c.translate(518,392); c.scale(52,34); c.arc(0,0,1,math.pi,2*math.pi); c.restore(); c.set_source_rgb(.10,.05,.035); c.fill()
    poly([(598,560),(640,700),(600,800),(560,770),(590,700),(572,600)],coat); poly([(560,690),(600,700),(590,850),(566,850)],(.18,.24,.15))
    for x,y,r in((548,672,24),(584,648,26),(618,668,24),(570,700,22),(604,702,22),(584,676,20)): c.arc(x,y,r,0,7); c.set_source_rgb(.55,.05+.02*(r%3),.05); c.fill()
    # she has painted herself too: in front, turned away from him, a red cloth over her eyes; and out of the dark a big hand that lies on her shoulder
    def ell(x,y,rx,ry,col,rot=0): c.save(); c.translate(x,y); c.rotate(rot); c.scale(rx,ry); c.arc(0,0,1,0,7); c.restore(); c.set_source_rgb(*col); c.fill()
    def curve(p,col,lw): c.new_path(); c.move_to(*p[0]); c.curve_to(*p[1],*p[2],*p[3]); c.set_source_rgb(*col); c.set_line_width(lw); c.set_line_cap(C.LINE_CAP_ROUND); c.stroke()
    hair=(.075,.038,.030); skin=(.86,.72,.58); shade_=(.62,.45,.34); blouse=(.80,.76,.60); red=(.62,.055,.050)
    poly([(150,560),(170,455),(236,405),(312,415),(362,480),(374,600),(392,800),(372,930),(330,960),(176,960),(132,900),(140,720)],hair)
    poly([(158,1331),(176,1010),(208,960),(318,960),(352,1010),(378,1331)],red); poly([(262,1331),(268,980),(300,975),(330,1331)],(.42,.035,.035))
    poly([(172,970),(150,840),(160,730),(214,690),(312,690),(368,730),(378,840),(350,970)],blouse); poly([(268,970),(266,700),(312,692),(366,732),(376,840),(350,970)],(.62,.57,.43))
    poly([(160,740),(120,860),(160,985),(222,1010),(230,980),(188,940),(176,860),(200,760)],blouse); poly([(368,740),(404,860),(362,985),(300,1012),(292,984),(338,940),(350,860),(330,760)],(.66,.61,.47)); ell(262,1000,40,24,skin)
    poly([(236,630),(292,630),(296,706),(232,706)],shade_); ell(262,560,66,84,skin); poly([(262,476),(320,520),(328,570),(312,620),(262,644)],(.74,.58,.45))
    c.save(); c.translate(262,500); c.scale(74,52); c.arc(0,0,1,math.pi,2*math.pi); c.restore(); c.set_source_rgb(*hair); c.fill(); poly([(190,500),(200,470),(214,560),(202,680),(178,700)],hair); poly([(334,500),(324,470),(314,560),(324,680),(348,700)],hair)
    poly([(196,540),(200,478),(262,462),(324,478),(330,540),(300,530),(262,526),(224,530)],hair)
    poly([(190,528),(262,518),(334,528),(336,574),(262,584),(188,574)],red); poly([(262,518),(334,528),(336,574),(262,584)],(.46,.035,.035)); poly([(330,540),(372,600),(396,700),(372,690),(350,610),(326,572)],red); poly([(330,548),(350,630),(352,720),(334,700),(322,576)],(.46,.035,.035))
    curve([(244,612),(254,606),(270,606),(282,613)],(.50,.18,.15),7)
    dark=(.36,.30,.28); poly([(0,540),(70,590),(130,650),(120,750),(40,735),(0,745)],(.050,.034,.036)); poly([(104,640),(150,656),(200,690),(192,744),(140,752),(96,742)],dark)
    for (x0,y0),(x1,y1) in (((150,672),(238,716)),((156,694),(238,744)),((150,716),(222,770)),((140,734),(196,790))): curve([(x0,y0),(x0+30,y0-4),(x1-14,y1-20),(x1,y1)],dark,25)
    s.flush(); a=np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[...,:3].astype(np.float32)/255; return a.copy()
b=base(); out=b*0+np.array([.16,.22,.34])*.9; hgt=np.zeros((H,W),np.float32); gx=cv2.Sobel(cv2.GaussianBlur(b.sum(2),(0,0),9),5,1,0); gy=cv2.Sobel(cv2.GaussianBlur(b.sum(2),(0,0),9),5,0,1)
out=(out*255).astype(np.uint8).copy(); hh=np.zeros((H,W),np.uint8)
for wd,L,n,bl in((34,110,2600,9),(17,62,7000,4),(8,34,9000,1.5)):
    q=cv2.GaussianBlur(b,(0,0),bl)
    for _ in range(n):
        x,y=rg.integers(0,W),rg.integers(0,H)
        face=((x-518)/50)**2+((y-436)/62)**2<1 or ((x-262)/90)**2+((y-560)/100)**2<1
        if wd<17 and (y>1200 or x<70 or x>800) and rg.random()<.75: continue      # she has not finished the edges
        if face and wd>30: continue
        an=math.atan2(gy[y,x],gx[y,x])+math.pi/2 if abs(gx[y,x])+abs(gy[y,x])>.05 else math.pi/2+rg.normal(0,.35); an+=rg.normal(0,.18); col=(q[y,x]*(1+rg.normal(0,.10))+rg.normal(0,.012,3)).clip(0,1)
        l=L*rg.uniform(.5,1.2)*(.42 if face else 1); dx,dy=math.cos(an)*l/2,math.sin(an)*l/2; nb=max(3,wd//4)
        for k in range(nb): o=(k/(nb-1)-.5)*wd; ox,oy=-math.sin(an)*o,math.cos(an)*o; e=rg.uniform(.75,1); t=max(1,int(wd/nb+1)); cc=(col*(1+rg.normal(0,.07))*255).clip(0,255); p0=(int(x+ox-dx*e),int(y+oy-dy*e)); p1=(int(x+ox+dx*e),int(y+oy+dy*e)); cv2.line(out,p0,p1,cc.tolist(),t,16); cv2.line(hh,p0,p1,int(rg.uniform(60,255)),t,16)
h=cv2.GaussianBlur(hh.astype(np.float32)/255,(0,0),1.1); l=(cv2.Sobel(h,5,1,0)+cv2.Sobel(h,5,0,1))*-.10; o=out/255.*(1+l[...,None])+np.clip(l,0,1)[...,None]*.05; cv2.imwrite('painting22.png',(o.clip(0,1)*255).astype(np.uint8))
