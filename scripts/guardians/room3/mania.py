"""Black paint on her walls at twenty-two: strokes with bristles that run dry, scribbles gone over and over, drips.  python3 mania.py
One picture for three walls: the top half is the back wall (5.0 x 2.5 m), below it the wall with the door and the wall with the window (each 4.0 x 2.5 m)."""
import numpy as np,cv2; from scipy.interpolate import splprep,splev
S=2048; R=np.random.default_rng(22); A=np.zeros((S*2,S*2),np.uint8); PX=S*2/5.0   # drawn at twice the size
def line(c,box,w,dry=.5,n=None,ink=1.):
    """c: points in metres on a wall (along, up); box: where that wall is in the picture"""
    ox,oy,W,H,kx,ky=box[:6]; c=np.array(c,float); k=min(3,len(c)-1); tck,_=splprep(c.T+R.normal(0,.0015,c.T.shape),s=0,k=k); L=np.hypot(*np.diff(c,axis=0).T).sum(); m=max(24,int(L*90)); t=np.linspace(0,1,m); P=np.array(splev(t,tck)).T; d=np.gradient(P,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9; nrm=np.stack([-d[:,1],d[:,0]],1)
    press=np.clip(np.sin(np.pi*np.clip(t*.94+.05,0,1))**.35,0,1)*(1+.12*np.sin(t*9+R.random()*6)); nb=int(max(14,w*620)); out=np.zeros_like(A)
    for b in range(nb):
        o=(b+.5)/nb-.5+R.normal(0,.01); e=np.clip(R.normal(1.12-dry*.62,.22)-(abs(o)*2)**4*.25,.18,1.4); st=np.clip(R.normal(0,.012),0,1); wob=np.cumsum(R.normal(0,.0009,m)); Q=P+nrm*((o*w*press)+wob)[:,None]; on=(t>st)&(t<e); gap=np.convolve(R.random(m),np.ones(5)/5,'same'); late=np.clip((t-(e-.45))/.45,0,1); on&=~((gap<.34+.16*late)&(late>.05)); px=np.stack([ox+(Q[:,0]-kx)*PX*W,oy+(ky-Q[:,1])*PX*H],1); 
        i=np.where(on)[0]; 
        if len(i)<2: continue
        for g in np.split(i,np.where(np.diff(i)>1)[0]+1):
            if len(g)>1: cv2.polylines(out,[np.round(px[g]*8).astype(np.int32)],False,int(np.clip(ink*R.normal(235,22),120,255)),max(1,int(round(w*PX/nb*R.uniform(1.0,1.9)))),cv2.LINE_AA,3)
    x0,y0,x1,y1=box[6]; m_=np.zeros_like(A); m_[y0:y1,x0:x1]=255; np.maximum(A,cv2.min(out,m_),out=A)
def drip(box,x,z,l,w=.006): line([(x,z),(x+R.normal(0,.004),z-l*.5),(x+R.normal(0,.006),z-l)],box,w,.0); ox,oy,W,H,kx,ky=box[:6]; cv2.circle(A,(int(ox+(x-kx)*PX*W),int(oy+(ky-z+l)*PX*H)),int(w*PX*.62),240,-1,cv2.LINE_AA)
def slash(box,x,z,l,a,w): dx,dz=np.cos(a)*l/2,np.sin(a)*l/2; b=R.normal(0,l*.07); line([(x-dx,z-dz),(x-dz*.0+b*np.sin(a),z+b*np.cos(a)),(x+dx,z+dz)],box,w,R.uniform(.25,.8)); [drip(box,x+dx*q,z+dz*q-w*.3,R.uniform(.08,.42),R.uniform(.004,.008)) for q in R.uniform(-.8,.4,R.integers(0,3))]
def scribble(box,x,z,wx,wz,n,w,a=0.):   # back and forth, back and forth, and then across it again
    for k in range(3):
        p=[]; N_=int(n*R.uniform(.7,1.3)); a2=a+(k and R.normal(0,.55)); cx=cz=0.
        for i in range(N_): s=1 if i%2 else -1; cx+=R.normal(0,wx*.05); cz+=R.normal(0,wz*.06); u=s*wx*R.uniform(.10,.62)+cx; v=wz*((i/(N_-1))-.5)*R.uniform(.7,1.2)+cz; p.append((x+u*np.cos(a2)-v*np.sin(a2),z+u*np.sin(a2)+v*np.cos(a2)))
        line(p,box,w*R.uniform(.55,1.25),R.uniform(.2,.7))
    [drip(box,x+R.uniform(-.4,.4)*wx,z-wz*.3,R.uniform(.12,.55),R.uniform(.004,.009)) for _ in range(5)]
def rings(box,x,z,r,n,w):
    for k in range(2): t=np.linspace(0,2*np.pi*n*R.uniform(.5,1),int(n*7)); d=np.cumsum(R.normal(0,r*.07,(len(t),2)),0); q=r*np.interp(t,np.linspace(0,t[-1],9),R.uniform(.35,1.35,9)); f=R.uniform(.6,1.3); line(np.stack([x+np.cos(t+k)*q*f,z+np.sin(t+k)*q/f],1)+d*.6,box,w*R.uniform(.7,1.2),R.uniform(.2,.6))
    [drip(box,x+R.uniform(-.7,.7)*r,z-r*.8,R.uniform(.15,.5)) for _ in range(4)]
T=S*2; back=(0,0,1,1,-2.5,2.42,(0,0,T,S)); left=(0,S,S/(4.0*PX),1,-.12,2.42,(0,S,S,T)); right=(S,S,S/(4.0*PX),1,-.12,2.42,(S,S,T,T))
# over the bed and round what is pinned there
scribble(back,-1.25,1.62,1.15,.55,11,.075,.10); slash(back,-1.9,1.35,1.3,1.15,.11); slash(back,-.55,1.75,1.1,-1.0,.09); rings(back,-2.02,1.95,.20,5,.045); slash(back,-1.1,2.12,1.7,.10,.12)
# by the chimney and the frames
scribble(back,.22,1.95,.55,.60,9,.060,-.5); slash(back,.95,1.95,1.25,.55,.12); slash(back,1.05,1.98,1.2,-.72,.10); rings(back,1.86,1.72,.26,6,.050); scribble(back,2.05,1.05,.60,.42,8,.070,.3); slash(back,-.05,1.05,.9,1.35,.08); slash(back,1.55,2.2,1.3,-.06,.09)
# the wall with the door: worst round the door
rings(left,2.12,1.62,.24,7,.050); scribble(left,2.35,1.15,.75,.62,11,.070,.25); slash(left,1.85,1.35,1.5,1.42,.11); slash(left,2.9,1.7,1.4,-.85,.12); scribble(left,.30,1.55,.55,.85,11,.065,-.2); slash(left,.35,1.95,.9,.5,.10); slash(left,3.35,1.25,1.1,1.1,.09); slash(left,1.15,2.24,1.5,.03,.09); rings(left,3.30,2.02,.17,5,.040)
# the wall with the window
slash(right,.35,1.5,1.5,1.2,.11); scribble(right,.32,1.9,.55,.5,8,.065,.3); rings(right,3.2,1.75,.25,6,.050); slash(right,3.15,1.2,1.2,-.9,.10); scribble(right,3.3,1.05,.6,.4,8,.06)
for b,m in ((back,26),(left,20),(right,14)):
    lo,hi=(-2.4,2.4) if b is back else (0,3.7)
    for _ in range(m): x,z=R.uniform(lo,hi),R.uniform(.95,2.3); cv2.circle(A,(int(b[0]+(x-b[4])*PX*b[2]),int(b[1]+(b[5]-z)*PX)),int(R.uniform(2,11)),235,-1,cv2.LINE_AA)
    for _ in range(m): slash(b,R.uniform(lo,hi),R.uniform(.95,2.25),R.uniform(.25,1.15)*R.uniform(.6,1.2),R.normal(.9,.75)*R.choice([-1,1]),R.uniform(.022,.10))
B=cv2.resize(A,(S,S),interpolation=cv2.INTER_AREA); print('covered',(B>120).mean()); cv2.imwrite('/home/claude/w/room/tex/mania.png',cv2.merge([B,B,B])); cv2.imwrite('/tmp/v/mania.jpg',255-cv2.resize(B,(1400,1400),interpolation=cv2.INTER_AREA))
