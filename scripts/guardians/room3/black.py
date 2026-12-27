"""At thirty she has painted over everything she ever made: her six pictures and the one on the easel, in black, by hand, at random.  python3 black.py"""
import numpy as np,cv2; from scipy.interpolate import splprep,splev
src=open('/home/claude/w/girl/mania.py').read(); defs=src[src.index('def line'):src.index("T=S*2; back=")]
SZ=dict(hers1=(.30,None),hers2=(.30,None),hers3=(.30,None),hers4=(.42,.52),hers5=(.52,.66),hers6=(.66,.46),painting22=(.60,None)); out=[]
for i,(n,(w,h)) in enumerate(SZ.items()):
    im=cv2.imread(f'/home/claude/w/room/tex/{n}.jpg'); ih,iw=im.shape[:2]; w=w or .5; h=w*ih/iw; k=1600/max(iw,ih); W,H=int(iw*k),int(ih*k); R=np.random.default_rng(300+i*7); A=np.zeros((H,W),np.uint8); PX=W/w; exec(defs); B=(0,0,1,1,0,h,(0,0,W,H)); m=min(w,h)
    full=n=='painting22'
    # first across it in long pulls of a wide brush, then back and forth, then round and round
    for _ in range(5 if full else R.integers(4,6)): slash(B,R.uniform(.15,.85)*w,R.uniform(.15,.85)*h,R.uniform(.7,1.25)*max(w,h),R.uniform(-1.4,1.4),R.uniform(.08,.14)*m)
    for _ in range(2): scribble(B,R.uniform(.3,.7)*w,R.uniform(.3,.75)*h,w*R.uniform(.6,1.0),h*R.uniform(.35,.7),int(R.integers(7,12)),R.uniform(.06,.11)*m,R.uniform(-.8,.8))
    rings(B,R.uniform(.35,.65)*w,R.uniform(.5,.7)*h,m*R.uniform(.16,.26),6,.045*m)
    for _ in range(26): cv2.circle(A,(int(R.uniform(0,W)),int(R.uniform(0,H))),int(R.uniform(2,13)),235,-1,cv2.LINE_AA)
    a=cv2.GaussianBlur(A,(0,0),1.1).astype(np.float32)/255; a=np.clip((a-.25)/.4,0,1); gr=cv2.GaussianBlur(A,(0,0),2.2).astype(np.float32)/255; lx=cv2.Sobel(gr,cv2.CV_32F,1,0,ksize=5)*.010-cv2.Sobel(gr,cv2.CV_32F,0,1,ksize=5)*.010
    base=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32); r_=lx/(np.abs(lx).max()+1e-6)*6; ink=np.array([15,13,14],np.float32)*(1+np.clip(r_,-.6,2.2)[...,None])+np.clip(r_,0,1)[...,None]*22
    o=base*.80*(1-a[...,None])+ink*a[...,None]; o=np.clip(o,0,255).astype(np.uint8); s=1024/max(W,H); o=cv2.resize(o,(int(W*s),int(H*s)),interpolation=cv2.INTER_AREA); cv2.imwrite(f'/home/claude/w/room/tex/{n}b.jpg',o,[1,95]); print(n,iw,ih,'covered',round(float((a>.5).mean()),2)); t=np.zeros((420,420,3),np.uint8); q=420/max(o.shape[:2]); z=cv2.resize(o,None,fx=q,fy=q); t[:z.shape[0],:z.shape[1]]=z; out.append(t)
out.append(np.zeros((420,420,3),np.uint8)); cv2.imwrite('/tmp/v/black.jpg',np.vstack([np.hstack(out[:4]),np.hstack(out[4:])]))
