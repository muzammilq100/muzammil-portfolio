"""charcoal drawings for her wall and her sketchbook: tones and strokes laid on toothy paper (after Seurat's conté and Redon's noirs), from his painting and from the room itself"""
import cv2,numpy as np; R=np.random.default_rng(15)
def nz(h,w,s,seed): r=np.random.default_rng(seed); return cv2.resize(r.random((max(2,int(h/s)),max(2,int(w/s)))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
def paper(h,w,seed=0): 
    t=.55*nz(h,w,1.6,seed)+.30*nz(h,w,3.2,seed+1)+.15*nz(h,w,7,seed+2); t=(t-t.mean())/t.std(); return t
def streak(h,w,ang,L,seed):
    n=np.random.default_rng(seed).random((h,w)).astype(np.float32); k=np.zeros((L,L),np.float32); c=L//2; d=np.array([np.cos(ang),np.sin(ang)])*c; cv2.line(k,(int(c-d[0]),int(c-d[1])),(int(c+d[0]),int(c+d[1])),1,1); k/=k.sum(); s=cv2.filter2D(n,-1,k); return (s-s.mean())/s.std()
def charcoal(src,W=512,H=680,mask=None,gain=1.,inv=False,line=1.,seed=1,lift=0.,sig=None):
    g=cv2.cvtColor(src,cv2.COLOR_BGR2GRAY); h0,w0=g.shape; k=max(W/w0,H/h0); g=cv2.resize(g,(int(w0*k+.5),int(h0*k+.5)),interpolation=cv2.INTER_CUBIC); y=(g.shape[0]-H)//2; x=(g.shape[1]-W)//2; g=g[y:y+H,x:x+W]
    g=cv2.bilateralFilter(g,9,28,9); g=cv2.createCLAHE(2.2,(4,5)).apply(g).astype(np.float32)/255; lo,hi=np.percentile(g,[3,97]); g=np.clip((g-lo)/(hi-lo),0,1).astype(np.float32); d=1-g if not inv else g
    d=np.clip(d*gain-lift,0,1); s=cv2.GaussianBlur(g,(0,0),1.6)-cv2.GaussianBlur(g,(0,0),4.5); e=np.clip(-s*7*line,0,1)+np.clip(np.hypot(cv2.Sobel(cv2.GaussianBlur(g,(0,0),1.5),5,1,0),cv2.Sobel(cv2.GaussianBlur(g,(0,0),1.5),5,0,1))*1.3*line-.15,0,.8)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); u=(xx/W-.5)*2; v=(yy/H-.5)*2; m=1-np.clip((np.maximum(abs(u),abs(v))+.10*(nz(H,W,60,seed+9)-.5)*2+.05*streak(H,W,.8,61,seed+3)*.4-.80)/.16,0,1)
    if mask is not None: cx,cy,rx,ry,soft=mask; q=np.hypot((xx/W-cx)/rx,(yy/H-cy)/ry); m*=1-np.clip((q-1)/soft+.25*streak(H,W,.8,81,seed+4)*.5,0,1)
    d=(d*m).astype(np.float32); e=e*m; T=paper(H,W,seed); S1=streak(H,W,.85,31,seed+5); S2=streak(H,W,-.5,21,seed+6)
    ink=d*1.15+.10*d*S1*(1-d)*2+.07*S2*d*(1-d)*2+e*.75; tooth=np.clip((ink-.42-.16*T)/.34+.5*ink,0,1); a=.62*tooth+.38*np.clip(ink,0,1)**1.3; a=np.clip(a,0,1)
    smud=cv2.GaussianBlur(d,(0,0),22)*.10*(1+.4*nz(H,W,40,seed+7)); a=np.clip(a*.94+smud,0,.93)
    pc=np.array([196,214,222],np.float32)*(1+.018*T[...,None])*(1-.05*nz(H,W,90,seed+8)[...,None]); ink_=np.array([52,50,53],np.float32); out=pc*(1-a[...,None])+ink_*a[...,None]; return np.clip(out,0,255).astype(np.uint8)
L=lambda n:cv2.imread(f'/tmp/v/src_{n}.png'); P=L('paint'); out={}
out['char1']=charcoal(P[60:470,95:560],600,528,(.50,.46,.56,.50,.35),gain=.80,seed=1)
out['char2']=charcoal(P[440:800,400:707][:,:300],480,576,(.55,.50,.50,.52,.35),gain=.80,seed=2)
D=L('door'); D=D.astype(np.float32); D=np.clip(D*2.1,0,255).astype(np.uint8); out['char3']=charcoal(D[60:640,90:530],512,672,None,gain=.86,line=.5,seed=3)
out['char4']=charcoal(P[330:440,400:545],600,456,(.52,.5,.50,.55,.4),gain=.80,seed=4,line=1.2)
S=L('shut'); S[:34,:90]=S[60,60]; out['char5']=charcoal(S[20:270,90:320],480,522,(.55,.5,.62,.6,.3),gain=.84,seed=5,lift=.10)
# the bear, for once, from the front
A=cv2.imread('/home/claude/w/toys/book.png',-1); S=1024; im=np.zeros((S,S,4),np.float32); yy,xx=np.mgrid[0:S,0:S].astype(np.float32); r=np.random.default_rng(4)
def blob(cx,cy,rx,ry,c,rough=.03): 
    t=np.arctan2(yy-cy,xx-cx); q=np.hypot((xx-cx)/rx,(yy-cy)/ry)+rough*np.sin(t*37+np.sin(t*11)*3)*.6+rough*.6*np.sin(t*83); a=np.clip((1-q)*min(rx,ry)/2,0,1)[...,None]; im[...,:3]=im[...,:3]*(1-a)+np.array(c[::-1],np.float32)*a; im[...,3:]=np.maximum(im[...,3:],a*255)
D=(62,38,28);B=(92,58,42);M=(140,96,66)
blob(512,980,400,420,D); blob(512,900,350,330,B,.04); [blob(x,215,92,95,B) for x in(270,754)]; [blob(x,222,52,55,M,.02) for x in(270,754)]; blob(512,430,310,285,B,.045)
for i in range(5200):
    a=r.uniform(0,6.28); q=r.uniform(.15,.97)**.5; x=512+300*q*np.cos(a); y=430+275*q*np.sin(a); 
    if i%2: x=512+330*q*np.cos(a); y=860+300*q*np.sin(a)
    l=r.uniform(14,34); d=a+r.uniform(-.5,.5); c=B if r.random()<.5 else D if r.random()<.5 else (124,82,58); 
    if y<1010: cv2.line(im,(int(x),int(y)),(int(x+l*np.cos(d)*.6),int(y+l*abs(np.sin(d))*.8+6)),tuple(float(v) for v in c[::-1])+(255.,),2,cv2.LINE_AA)
blob(512,545,150,118,M,.02); blob(512,492,58,38,(26,20,20),.01); cv2.ellipse(im,(512,560),(78,46),0,18,162,(26.,22.,30.,255.),8,cv2.LINE_AA); cv2.line(im,(512,528),(512,604),(26.,22.,30.,255.),7,cv2.LINE_AA)
for x in(398,626): blob(x,400,36,38,(22,16,16),0); blob(x-9,388,9,9,(250,244,226),0)
cv2.imwrite('/home/claude/w/room/tex/bearfront.png',np.clip(im,0,255).astype(np.uint8)); b=np.clip(im,0,255); cv2.imwrite('/tmp/v/bf.jpg',cv2.resize(b[...,:3]*(b[...,3:]/255)+200*(1-b[...,3:]/255),(430,430)))
bf=(b[...,:3]*(b[...,3:]/255)+205*(1-b[...,3:]/255)).astype(np.uint8)
T={'elephant':(L('elephant')[60:560,10:630],(.50,.52,.52,.56,.25)),'clown':(L('clown')[30:560,30:590],(.5,.5,.50,.52,.25)),'monkey':(L('monkey')[50:610,170:640],(.45,.5,.50,.55,.25)),'train':(L('train')[225:560,0:290],(.5,.52,.55,.5,.3)),'book':(bf[60:1000,60:964],(.5,.55,.56,.60,.25))}
for i,(n,(s,m)) in enumerate(T.items()): s=np.clip(s.astype(np.float32)*(1.0 if n=='book' else 1.5),0,255).astype(np.uint8); out['toy_'+n]=charcoal(s,560,620,m,gain=.78,seed=10+i,line=1.3,inv=False)
for n,i in out.items(): cv2.imwrite(f'/home/claude/w/room/tex/{n}.jpg',i,[1,94])
r=[cv2.resize(i,(int(i.shape[1]*430/i.shape[0]),430)) for i in out.values()]; a=np.hstack(r[:5]); b=np.hstack(r[5:]); w=max(a.shape[1],b.shape[1]); pad=lambda q:np.pad(q,((0,0),(0,w-q.shape[1]),(0,0))); cv2.imwrite('/tmp/v/ch.jpg',np.vstack([pad(a),pad(b)]))

