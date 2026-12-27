"""The wall behind the last picture: old silk damask, one repeat (0.62 x 0.93 m).  python3 damask.py"""
import cairocffi as c,numpy as np,cv2,math
W,H=1024,1536; s=c.ImageSurface(c.FORMAT_ARGB32,W,H); g=c.Context(s); g.set_source_rgb(0,0,0); g.paint(); g.set_source_rgb(1,1,1); g.set_line_cap(1)
def leaf(l,w,b=0.):   # from 0,0 upwards
    g.move_to(0,0); g.curve_to(w,-l*.25,w*.9+b,-l*.70,b,-l); g.curve_to(-w*.9+b,-l*.70,-w,-l*.25,0,0); g.fill()
def vein(l,b=0.): g.save(); g.set_source_rgb(0,0,0); g.set_line_width(5); g.move_to(0,-l*.10); g.curve_to(0,-l*.4,b*.6,-l*.6,b,-l*.88); g.stroke(); g.restore()
def scroll(x,y,r,d,w=13):
    g.save(); g.translate(x,y); g.scale(d,1); g.set_line_width(w); n=60
    for i in range(n+1): t=i/n*2*math.pi*1.45; q=r*(1-i/n*.86); (g.move_to if i==0 else g.line_to)(q*math.cos(t),-q*math.sin(t))
    g.stroke(); g.arc(0,0,r*.17,0,7); g.fill(); g.restore()
def motif(cx,cy,k):
    g.save(); g.translate(cx,cy); g.scale(k,k)
    for a in (-78,-52,-26,0,26,52,78): g.save(); g.rotate(math.radians(a)); L=235-abs(a)*.85; g.translate(0,-26); leaf(L,36-abs(a)*.08,0); vein(L); g.restore()
    for a in (-65,-39,-13,13,39,65): g.save(); g.rotate(math.radians(a)); g.translate(0,-(250-abs(a)*.7)); g.arc(0,0,9,0,7); g.fill(); g.restore()
    for d in (-1,1):
        scroll(d*74,46,46,d); scroll(d*150,-6,34,-d,10)
        g.save(); g.translate(d*22,60); g.rotate(math.radians(d*128)); leaf(210,34,d*-46); vein(210,d*-46); g.restore()
        g.save(); g.translate(d*14,92); g.rotate(math.radians(d*158)); leaf(180,24,d*-26); vein(180,d*-26); g.restore()
    g.save(); g.rotate(math.pi); g.translate(0,-70); leaf(190,26); vein(190); g.restore(); g.set_source_rgb(0,0,0); g.arc(0,10,30,0,7); g.fill(); g.set_source_rgb(1,1,1); g.arc(0,10,19,0,7); g.fill(); g.restore()
for cx,cy in((W/2,H*.27),(0,H*.77),(W,H*.77)): motif(cx,cy,1.42)
# the ribbon that runs between: two waves that meet and part
for y0 in(-H,0,H):
    for d in(-1,1):
        for w,o in((26,0),(5,24),(5,-24)):
            g.set_line_width(w)
            for x0 in(-W,0,W):
                for i in range(121): y=i/120*H; x=x0+W/2+d*(W*.25+math.cos(2*math.pi*(y/H-.27))*W*.205)+o; (g.move_to if i==0 else g.line_to)(x,y+y0)
                g.stroke()
a=np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[:,:,0].astype(np.float32); a=cv2.GaussianBlur(a,(0,0),1.3); a=cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA).astype(np.uint8); cv2.imwrite('/home/claude/w/room/tex/damask.png',cv2.merge([a,a,a])); cv2.imwrite('/tmp/v/dam.jpg',cv2.resize(np.tile(cv2.resize(a,(512,768)),(1,2)),(800,600)))
