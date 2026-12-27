"""The monkey when she is thirty: worked out as one distance field on the bones of the big clown (longer arms and fingers, shorter legs), cut to triangles, given weights, fur and teeth.
   node unpack.mjs clown30.glb open.glb, then python3 sculpt.py <open.glb> <out.glb> [coarse]"""
import sys,json,struct,numpy as np; from skimage import measure
from sk import load,acc
SRC,OUT=sys.argv[1:3]; Q=1.6 if len(sys.argv)>3 else 1.0; rng=np.random.default_rng(7)
j,B=load(SRC); sk=j['skins'][0]; ib=acc(j,B,sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); N=j['nodes']; par={c:i for i,n in enumerate(N) for c in n.get('children',[])}
drop=('Hat1','Hat2','Yarn_L','Yarn_R'); J=[n for n in sk['joints'] if N[n]['name'] not in drop]; W0={n:np.linalg.inv(m) for n,m in zip(sk['joints'],ib)}; U=np.linalg.norm(W0[J[0]][:3,0])
# ---------------------------------------------------------------- the bones, drawn out
def stretch(n):
    if n in('LeftForeArm','RightForeArm'): return 1.30
    if n in('LeftHand','RightHand'): return 1.30
    if 'Hand' in n and n[-1]=='1': return 1.10 if 'Thumb' not in n else 1.2
    if 'Hand' in n: return 1.38
    if n.endswith(('Leg','Foot')) and 'Up' not in n: return 1.04
    if n in('Spine1','Spine2'): return 1.12
    if n.endswith('Shoulder'): return 1.12
    if n.endswith('Arm') and 'Fore' not in n: return 1.22
    return 1.0
local={}; W={}
for n in J:
    p=par.get(n); L=np.linalg.inv(W0[p])@W0[n] if p in W0 else W0[n].copy(); L[:3,3]*=stretch(N[n]['name']) if p in W0 else 1; local[n]=L; W[n]=W[p]@L if p in W else L
name={N[n]['name']:n for n in J}; X0=W[name['Hips']][0,3]; lo=min(W[name[s+'ToeBase']][1,3] for s in('Left','Right'))
P={k:W[v][:3,3]-[X0,0,0] for k,v in name.items()}
# ---------------------------------------------------------------- shapes
F=np.float32
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def ell(p,c,r):
    q=(p-np.array(c,F)); r=np.array(r,F); k0=np.linalg.norm(q/r,axis=1); k1=np.linalg.norm(q/(r*r),axis=1); return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(p,a,b,ra,rb):
    a=np.array(a,F); b=np.array(b,F); d=b-a; t=np.clip((p-a)@d/max(d@d,1e-9),0,1); return np.linalg.norm(p-a-t[:,None]*d,axis=1)-(ra+(rb-ra)*t)
def rot(v,ax,a): ax=np.array(ax,float); ax/=np.linalg.norm(ax); return v*np.cos(a)+np.cross(ax,v)*np.sin(a)+ax*(v@ax)*(1-np.cos(a))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def h3(i): i=i.astype(np.int64); n=(i[...,0]*73856093)^(i[...,1]*19349663)^(i[...,2]*83492791); n=(n^(n>>13))*1274126177; return ((n^(n>>16))&0xffff)/65535.
def noise(p,s,seed=0):
    q=p*s+seed*17.3; i=np.floor(q); f=q-i; f=f*f*(3-2*f); r=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): r=r+h3(i+[a,b,c])*np.where(a,f[:,0],1-f[:,0])*np.where(b,f[:,1],1-f[:,1])*np.where(c,f[:,2],1-f[:,2])
    return r
HC=P['Head']+np.array([0,.06,.10]); H=lambda *v:HC+np.array(v)
mouthY=lambda x:-.115+1.15*x*x; mouthG=lambda x:.075*np.sqrt(np.clip(1-(x/.335)**2,0,1))
def head(p,masks=False):
    q=p-HC; x,y,z=q.T; ax=np.abs(x); m=np.stack([ax,y,z],1)
    d=ell(q,(0,.60,-.16),(.47,.46,.58)); d=smin(d,ell(q,(0,.40,.12),(.40,.36,.36)),.12)
    d=smin(d,cap(q,(0,.88,.25),(0,.98,-.35),.05,.07),.14)                                   # a ridge along the top of the skull
    d=smin(d,cap(m,(.02,.475,.52),(.34,.53,.34),.085,.085),.07)                              # brows
    d=smin(d,ell(m,(.335,.20,.33),(.13,.10,.17)),.09)                                        # cheekbones
    d=smin(d,ell(q,(0,.015,.44),(.315,.235,.37)),.10); d=smin(d,ell(q,(0,-.25,.36),(.255,.13,.34)),.09)   # muzzle and lower jaw
    d=smin(d,cap(m,(.26,-.20,.18),(.40,.12,.02),.10,.11),.10)
    d=smax(d,-ell(m,(.40,-.02,.42),(.10,.16,.20)),.10)                                       # hollow cheeks
    d=smax(d,-ell(m,(.40,.44,.16),(.09,.16,.15)),.10)                                        # hollow temples
    e=np.linalg.norm(m-np.array([.190,.335,.56],F),axis=1); d=smax(d,-(e-.165),.05); d=smin(d,np.abs(e-.185)*0+np.linalg.norm(np.stack([np.hypot(m[:,0]-.190,m[:,1]-.335)-.172,(z-.47-.10*(1-ax/.4))*.8],1),axis=1)-.030,.045)   # the rings that were once white plush
    d=smax(d,-ell(m,(.052,.185,.76),(.036,.075,.13)),.018); d=smax(d,-ell(q,(0,.235,.72),(.030,.060,.09)),.02)   # no nose, only where it was
    fold=ss(.34,.10,y)*ss(.02,.12,y)*ss(.40,.55,z); d=d-.016*fold*np.sin((y*1.0+ax*.70)*58)     # the snarl
    d=d-.006*np.sin(np.arctan2(m[:,1]-.335,m[:,0]-.19)*13+e*20)*np.exp(-((e-.245)/.05)**2)     # wrinkles round the eyes
    inm=ss(-.02,.12,z); my=mouthY(x); g=mouthG(x); slit=np.maximum(np.abs(y-my)-g,-(z-.10)); slit=np.where(ax<.34,slit,np.hypot(np.maximum(np.abs(y-my),0),ax-.33)); lips=np.exp(-((np.abs(y-my)-g-.030)/.024)**2)*ss(.37,.29,ax)*ss(.15,.35,z); d=d-.016*lips; d=smax(d,-slit,.020); d=smax(d,-ell(q,(0,-.11,.42),(.225,.135,.30)),.03)
    # ears: thin, chewed
    c=m-np.array([.515,.36,-.10],F); er=np.hypot(c[:,2]/.17,(c[:,1])/.24); plate=np.maximum(np.abs(c[:,0]-.055-.10*er*er*.6-.05*c[:,2])-.018,(er-1)*.17); plate=np.maximum(plate,-(np.hypot(c[:,1]-.20,c[:,2]+.10)-.075)); d=smin(d,plate,.035)
    d=smin(d,cap(p,P['Neck']+[0,.10,-.10],HC+[0,.05,-.12],.27,.30),.12)
    d=d-.012*(noise(p,9)-.5)-.005*(noise(p,26,3)-.5); return d
def limb(p,s):
    S=lambda n:P[s+n]; d=cap(p,S('Arm'),S('ForeArm'),.185,.115); d=smin(d,ell(p,S('Arm')+[0,.02,0],(.25,.23,.23)),.10); d=smin(d,np.linalg.norm(p-S('ForeArm'),axis=1)-.130,.05); a,b=S('ForeArm'),S('Hand'); d=smin(d,cap(p,a,a*.55+b*.45,.125,.118),.06); return smin(d,cap(p,a*.6+b*.4,b,.115,.080),.05)
def leg(p,s):
    S=lambda n:P[s+n]; k=S('Leg'); d=cap(p,S('UpLeg')-[0,.10,0],k,.24,.145); d=smin(d,np.linalg.norm(p-k-[0,0,.03],axis=1)-.150,.05); d=smin(d,cap(p,k,S('Foot'),.125,.085),.05); f=S('Foot'); t=S('ToeBase'); y0=t[1]-.02
    d=smin(d,cap(p,f,[f[0],y0+.08,f[2]-.08],.085,.10),.05); d=smin(d,cap(p,[f[0],y0+.05,f[2]-.14],[t[0],y0+.03,t[2]],.095,.085),.07); x=1 if s=='Left' else -1
    for i,o in enumerate((-.13,-.045,.045,.125)): e=[t[0]+o*x*1.15,y0,t[2]+.30-.05*abs(i-1.2)]; d=smin(d,cap(p,[t[0]+o*x*.8,y0+.045,t[2]],e,.048,.036),.025)
    return smin(d,cap(p,[f[0]-x*.05,y0+.05,f[2]+.05],[f[0]-x*.24,y0+.01,f[2]+.26],.055,.040),.04)
def torso(p):
    x,y,z=p.T; hp,s0,s1,s2,nk=[P[n] for n in('Hips','Spine','Spine1','Spine2','Neck')]
    d=ell(p,hp+[0,-.03,0],(.36,.30,.29)); d=smin(d,cap(p,hp,s1,.29,.28),.22); c=s2+np.array([0,-.10,.03]); d=smin(d,ell(p,c,(.52,.62,.42)),.16); d=smin(d,ell(p,s2+[0,.28,-.10],(.52,.24,.27)),.14)
    d=smin(d,cap(p,s2+[0,.35,-.04],nk+[0,.12,-.08],.25,.26),.14)
    for s in('Left','Right'): d=smin(d,cap(p,P[s+'Shoulder'],P[s+'Arm'],.17,.20),.13)
    side=ss(.05,.25,np.abs(x))*ss(c[1]-.72,c[1]-.45,y)*ss(c[1]+.42,c[1]+.15,y); d=d-.028*side*np.sin((y+np.abs(x)*.42-z*.10)*40)      # ribs
    d=smax(d,-ell(p,s0+[0,.18,.42],(.27,.30,.22)),.12)                                       # nothing in his belly
    for k in np.linspace(0,1,15): b=hp+(nk-hp)*k; r=.42 if .35<k<.95 else .30; d=smin(d,np.linalg.norm((p-b-[0,.04,-(r*.62+.16*np.sin(np.pi*k))])/[1,.8,1],axis=1)-.050,.045)
    return d-.02*(noise(p,5)-.5)
def body(p): d=torso(p); return np.minimum.reduce([smin(d,smin(limb(p,'Left'),limb(p,'Right'),.02),.10),smin(d,smin(leg(p,'Left'),leg(p,'Right'),.02),.20)])-.008*(noise(p,13,5)-.5)
FG=('Index','Middle','Ring','Pinky','Thumb')
def tip(s,f): a,b=P[s+'Hand'+f+'2'],P[s+'Hand'+f+'3']; d=(b-a)/np.linalg.norm(b-a); return b+d*np.linalg.norm(b-a)*.72,d
def hand(p,s):
    h=P[s+'Hand']; K=[P[s+'Hand'+f+'1'] for f in FG]; mid=(K[0]+K[1]+K[2]+K[3])/4; d=cap(p,P[s+'ForeArm']*.25+h*.75,h,.088,.082); d=smin(d,cap(p,h,h*.45+mid*.55,.080,.095),.05)
    for i,f in enumerate(FG):
        a,b,c=[P[s+'Hand'+f+k] for k in'123']; e,_=tip(s,f); r=.050 if f!='Pinky' else .042
        d=smin(d,cap(p,h*.6+a*.4,a,.055,.052),.045); 
        for u,v,ra,rb in((a,b,r*.86,r*.78),(b,c,r*.78,r*.70),(c,e,r*.72,r*.50)): d=smin(d,cap(p,u,v,ra,rb),.012)
        for q,k in((a,1.14),(b,1.10),(c,1.02)): d=smin(d,np.linalg.norm(p-q,axis=1)-r*k,.018)      # knuckles
    return d-.006*(noise(p,30,2)-.5)
# ---------------------------------------------------------------- cut to triangles
def cut(f,lo,hi,h,want,keep=None):
    lo,hi=np.array(lo),np.array(hi); h*=Q; n=np.ceil((hi-lo)/h).astype(int)+1; g=np.stack(np.meshgrid(*[lo[i]+h*np.arange(n[i]) for i in range(3)],indexing='ij'),-1).reshape(-1,3).astype(F); v=np.concatenate([f(g[i:i+200000]) for i in range(0,len(g),200000)]).reshape(n)
    V,T,_,_=measure.marching_cubes(v,0,spacing=(h,)*3); V=V+lo; T=T[:,::-1]
    import trimesh; c=trimesh.Trimesh(V,T,process=False).split(only_watertight=False); c=max(c,key=lambda m:len(m.vertices)); V,T=np.array(c.vertices),np.array(c.faces)
    if keep is not None: k=keep(V)[T].any(1); T=T[k]; u,i=np.unique(T,return_inverse=True); V,T=V[u],i.reshape(-1,3)
    e=.004; G=np.stack([f((V+np.eye(3)[i]*e).astype(np.float64))-f((V-np.eye(3)[i]*e).astype(np.float64)) for i in range(3)],1); G/=np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-9)
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); 
    if (n*G[T[:,0]]).sum()<0: T=T[:,::-1]
    o=np.clip(np.mean([f(V+G*r)/r for r in(.05,.12,.22)],0),0,1)   # how open the place is
    print(f.__name__ if hasattr(f,'__name__') else 'part',len(V),len(T)); return V,T,G,o
bones=[N[n]['name'] for n in J]+['Jaw']; bi={b:i for i,b in enumerate(bones)}; JAW=HC+np.array([0,.06,.02])
seg={}
for s in('Left','Right'):
    for a,b in(('Shoulder','Arm'),('Arm','ForeArm'),('ForeArm','Hand'),('UpLeg','Leg'),('Leg','Foot'),('Foot','ToeBase')): seg[s+a]=(P[s+a],P[s+b])
    seg[s+'ToeBase']=(P[s+'ToeBase'],P[s+'ToeBase']+[0,0,.3]); mid=np.mean([P[s+'Hand'+f+'1'] for f in FG[:4]],0); seg[s+'Hand']=(P[s+'Hand'],mid)
    for f in FG: a,b,c=[P[s+'Hand'+f+k] for k in'123']; e,_=tip(s,f); seg[s+'Hand'+f+'1']=(a,b); seg[s+'Hand'+f+'2']=(b,c); seg[s+'Hand'+f+'3']=(c,e+(e-c))
seg['Hips']=(P['Hips']-[0,.15,0],P['Spine']); seg['Spine']=(P['Spine'],P['Spine1']); seg['Spine1']=(P['Spine1'],P['Spine2']); seg['Spine2']=(P['Spine2'],P['Neck']-[0,.12,0]); seg['Neck']=(P['Neck']-[0,.1,0],P['Neck']+[0,.12,0]); seg['Head']=(HC,HC+[0,.6,0])
wide={'Hips':.33,'Spine':.27,'Spine1':.36,'Spine2':.45,'Neck':.26,'Head':.5}
def weights(V,names,sharp=5.):
    D=[]
    for n in names:
        a,b=seg[n]; r=wide.get(n,.16 if 'Hand' not in n or n.endswith('Hand') else .05); d=cap(V,a,b,0,0)/r; D.append(np.exp(-sharp*d))
    A=np.array(D).T; A/=np.maximum(A.sum(1,keepdims=True),1e-30); I=np.argsort(-A,1)[:,:4]; w=np.take_along_axis(A,I,1); w[w<.02]=0; w/=w.sum(1,keepdims=True); I=np.array([bi[n] for n in names])[I]; 
    if I.shape[1]<4: k=4-I.shape[1]; I=np.pad(I,((0,0),(0,k))); w=np.pad(w,((0,0),(0,k)))
    return I,w
def headW(V):
    q=V-HC; x,y,z=q.T; ax=np.abs(x); wj=ss(1,-1,(y-mouthY(np.minimum(ax,.36)))/(.05+.18*ss(.24,.42,ax)))*ss(-.12,.16,z); nk=ss(-.05,-.40,y)*ss(.20,-.05,z); nk=np.maximum(nk,ss(-.12,-.38,y)*ss(.30,.05,z)); wj=wj*(1-nk); I=np.tile([bi['Head'],bi['Jaw'],bi['Neck'],0],(len(V),1)); return I,np.stack([(1-wj)*(1-nk),wj,nk,0*x],1)
parts=[]   # V,T,N,masks(fur,open,raw,hard),I,W,material
def add(V,T,G,m,I,w,mat): parts.append((V,T,G,m,I,w,mat))
V,T,G,o=cut(head,HC-[.80,.78,.85],HC+[.80,1.15,.98],.0235,0,lambda V:V[:,1]>P['Neck'][1]-.12); q=V-HC; x,y,z=q.T; ax=np.abs(x)
face=ss(.52,.40,np.hypot(ax*1.0,(y-.30)*.95))*ss(.12,.30,z); face=np.maximum(face,ss(.12,.30,z)*ss(.30,.10,y)*ss(-.42,-.30,y)); ear=ss(.50,.56,ax); er=np.hypot(np.hypot(ax-.190,y-.335),0); ring=np.exp(-((er-.185)/.045)**2)*ss(.30,.42,z); inside=ss(.02,-.03,np.abs(y-mouthY(x))-mouthG(x)-.012)*ss(.36,.32,ax)*ss(.0,.1,z)
add(V,T,G,np.stack([np.clip(1-face-ear,0,1),o,inside,ring],1),*headW(V),'skin'); parts_head=len(parts)-1
V,T,G,o=cut(body,[-2.6,lo-.35,-1.9],[2.6,HC[1]+.25,.85],.050,0,lambda V:(V[:,1]<P['Neck'][1]+.05)|(np.abs(V[:,0])>.36)); 
# (his hands are cut finer, by themselves)
names=[n for n in seg if ('Hand' not in n or n.endswith('Hand')) and n!='Head']; hd=np.minimum(*[np.linalg.norm(V-(P[s+'ForeArm']*.12+P[s+'Hand']*.88),axis=1) for s in('Left','Right')]); I,w=weights(V,names,6.)
x,y,z=V.T; chest=np.exp(-((x/.32)**2+((y-P['Spine2'][1]-.05)/.42)**2)**1.5)*ss(-.45,-.25,z); bare=np.zeros(len(V))
for s in('Left','Right'): a,b=P[s+'ForeArm'],P[s+'Hand']; t=((V-a)@(b-a))/((b-a)@(b-a)); nr=np.linalg.norm(V-(a+np.clip(t,0,1)[:,None]*(b-a)),axis=1)<.3; bare=np.maximum(bare,nr*ss(.55,.95,t)); bare=np.maximum(bare,ss(P[s+'Foot'][1]+.25,P[s+'Foot'][1]+.02,y)*(np.abs(x-P[s+'Foot'][0])<.5))
patch=ss(.60,.72,noise(V,2.6,9)); add(V,T,G,np.stack([np.clip(1-np.maximum(np.maximum(chest,bare),patch*.95),0,1),o,0*x,0*x],1),I,w,'skin'); parts_body=len(parts)-1
for s in('Left','Right'):
    A=np.array([P[s+'Hand'+f+k] for f in FG for k in'123']+[tip(s,f)[0] for f in FG]+[P[s+'Hand'],P[s+'ForeArm']*.25+P[s+'Hand']*.75]); hf=lambda p,s=s:hand(p,s); hf.__name__='hand'; V,T,G,o=cut(hf,A.min(0)-.16,A.max(0)+.16,.0165,0); I,w=weights(V,[n for n in seg if n.startswith(s+'Hand')]+[s+'ForeArm'],7.); add(V,T,G,np.stack([0*o,o,0*o,0*o],1),I,w,'skin')
# ---------------------------------------------------------------- nails, teeth, eyes
def tube(C,R,n=8,flat=1.,up=None):
    C=np.array(C,float); V=[]; T=[]
    for i,c in enumerate(C):
        d=C[min(i+1,len(C)-1)]-C[max(i-1,0)]; d/=np.linalg.norm(d); u=np.cross(d,up if up is not None else [0,1,.3]); u/=np.linalg.norm(u); v=np.cross(d,u)
        for k in range(n): a=2*np.pi*k/n; V.append(c+R[i]*(u*np.cos(a)+v*np.sin(a)*flat))
    m=len(C)
    for i in range(m-1):
        for k in range(n): a=i*n+k; b=i*n+(k+1)%n; T+=[[a,b,a+n],[b,b+n,a+n]]
    V.append(C[0]); T+=[[len(V)-1,(k+1)%n,k] for k in range(n)]; V=np.array(V); T=np.array(T); N_=np.zeros_like(V); f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); [np.add.at(N_,T[:,k],f) for k in range(3)]; N_/=np.maximum(np.linalg.norm(N_,axis=1,keepdims=True),1e-9); c=C.mean(0)
    if ((V-c)*N_).sum()<0: T=T[:,::-1]; N_=-N_
    return V,T,N_
def one(V,b): return np.tile([bi[b],0,0,0],(len(V),1)),np.tile([1.,0,0,0],(len(V),1))
for s in('Left','Right'):
    h=P[s+'Hand']; K=np.mean([P[s+'Hand'+f+'1'] for f in FG[:4]],0); x=1 if s=='Left' else -1; f0=(K-h)/np.linalg.norm(K-h); palm=np.array([f0[1]*x,-abs(f0[0]),0]); palm-=f0*(palm@f0); palm/=np.linalg.norm(palm)
    for f in FG:
        e,d=tip(s,f); L=.30 if f!='Thumb' else .22; L*=rng.uniform(.82,1.12); C=[e-d*.035-palm*.012+d*L*t+palm*L*.42*t*t for t in np.linspace(0,1,8)]; V,T,G=tube(C,[.030*(1-t**1.7)+.0015 for t in np.linspace(0,1,8)],8,.62,up=np.cross(d,palm)); add(V,T,G,np.tile([0,1,0,1.],(len(V),1)),*one(V,s+'Hand'+f+'3'),'nail')
    y0=P[s+'ToeBase'][1]-.02; t0=P[s+'ToeBase']
    for i,o_ in enumerate((-.13,-.045,.045,.125)): c=np.array([t0[0]+o_*x*1.15,y0,t0[2]+.30-.05*abs(i-1.2)]); V,T,G=tube([c+[0,.01-.05*t*t,.17*t] for t in np.linspace(0,1,6)],[.027*(1-t**1.6)+.001 for t in np.linspace(0,1,6)],7); add(V,T,G,np.tile([0,1,0,1.],(len(V),1)),*one(V,s+'ToeBase'),'nail')
for up in(1,0):
    n=15 if up else 13
    for i in range(n):
        a=(i/(n-1)-.5)*2*1.32; X=.232*np.sin(a); Z=.40+.335*np.cos(a)**.8-(0 if up else .035); X*=1 if up else .92; k=abs(i-(n-1)/2); fang=k==(4 if up else 3); L=(.225 if fang else .115+.03*rng.random())*(1 if up else .86)*(1-.25*(k>5)); yb=mouthY(X)+(.085 if up else -.085); yb=min(yb,.02) if up else yb; dn=-1 if up else 1; lean=rng.normal(0,.10,2); r0=.034 if fang else .026+.006*rng.random()
        C=[HC+[X+lean[0]*L*t,yb+dn*L*t,Z+.012+lean[1]*L*t*.6+(.03*np.sin(t*2) if fang else 0)] for t in np.linspace(0,1,7)]; V,T,G=tube(C,[r0*(1-(t**(1.5 if fang else 3.2))*.93) for t in np.linspace(0,1,7)],7,.72,up=[1,0,.01]); t_=np.abs(V[:,1]-HC[1]-yb)/L; add(V,T,G,np.stack([0*t_,.45+.55*t_,1-ss(0,.35,t_),1+0*t_],1),*one(V,'Head' if up else 'Jaw'),'nail')
import trimesh
for x in(1,-1):
    e=trimesh.creation.uv_sphere(radius=.112,count=[18,24]); V=np.array(e.vertices)+HC+[.190*x,.335,.475]; add(V,np.array(e.faces),np.array(e.vertex_normals),np.tile([0,1,0,0.],(len(V),1)),*one(V,'Head'),'eyes')
t=trimesh.creation.icosphere(3); V=np.array(t.vertices)*[.13,.035,.24]+[0,0,0]; V[:,1]+=-.05*(V[:,2]/.24)**2+.02*np.cos(V[:,0]*18); V=V+HC+[0,-.215,.44]; add(V,np.array(t.faces),np.array(t.vertex_normals),np.tile([0,.6,1,0.],(len(V),1)),*one(V,'Jaw'),'skin')
# ---------------------------------------------------------------- his fur: wet locks, each a thin blade that hangs
def locks(k,count,length,wid,seed):
    V,T,G,m,I,w,_=parts[k]; r=np.random.default_rng(seed); A=np.linalg.norm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]),axis=1); fu=m[T,0].mean(1); p=A*np.clip(fu-.15,0,1); t=r.choice(len(T),count,p=p/p.sum()); b=r.dirichlet([1,1,1],count); R=np.einsum('ij,ijk->ik',b,V[T[t]]); n=np.einsum('ij,ijk->ik',b,G[T[t]]); n/=np.linalg.norm(n,axis=1,keepdims=True); f=np.einsum('ij,ij->i',b,m[T[t],0]); near=T[t][np.arange(count),b.argmax(1)]
    c=np.floor(R*5.2).astype(int); cl=np.stack([h3(c),h3(c+91),h3(c+37)],1)-.5       # locks near one another cling together
    flow=np.array([0,-1.,-.25])+cl*.9+r.normal(0,.22,(count,3)); flow-=n*np.einsum('ij,ij->i',flow,n)[:,None]*.9; flow/=np.linalg.norm(flow,axis=1,keepdims=True); L=length(R)*f**.6*r.uniform(.55,1.35,count); s_=np.cross(flow,n); s_/=np.maximum(np.linalg.norm(s_,axis=1,keepdims=True),1e-6); W_=wid*r.uniform(.6,1.4,count)
    out=[]; nn=[]; ms=[]; S=[0,.34,.70,1.]
    for q in S:
        c_=R-n*.015+n*(L*.42*q*(1-.55*q))[:,None]+flow*(L*q)[:,None]+np.array([0,-1,0])*(L*.35*q*q)[:,None]
        for e in((1,-1) if q<1 else (0,)): out.append(c_+s_*(W_*(1-.55*q)*e)[:,None]); nn.append(n*.8+s_*.45*e+flow*-.1); ms.append(np.stack([np.full(count,1.),np.full(count,min(1,q*1.1+.05)),cl[:,0]+.5,np.zeros(count)],1))
    nv=len(out); VV=np.stack(out,1).reshape(-1,3); NN=np.stack(nn,1).reshape(-1,3); NN/=np.linalg.norm(NN,axis=1,keepdims=True); M=np.stack(ms,1).reshape(-1,4); tr=[]
    for a in(0,2): tr+=[[a,a+1,a+2],[a+1,a+3,a+2]]
    tr+=[[4,5,6]]; TT=(np.arange(count)[:,None,None]*nv+np.array(tr)).reshape(-1,3); add(VV,TT,NN,M,np.repeat(I[near],nv,0),np.repeat(w[near],nv,0),'fur')
back=lambda R:.30+.26*ss(-.55,-1.0,R[:,2])+.10*ss(P['Spine2'][1]-.3,P['Neck'][1],R[:,1])
locks(parts_body,int(12500/Q**2),back,.0155*Q,3); locks(parts_head,int(3600/Q**2),lambda R:.17+.22*ss(.10,-.45,R[:,2]-HC[2])+.05*ss(.3,-.3,R[:,1]-HC[1]),.0105*Q,4)
# ---------------------------------------------------------------- written down as glTF
BIN=bytearray(); g=dict(asset=dict(version='2.0',generator='sculpt.py'),scene=0,scenes=[dict(nodes=[0])],nodes=[],meshes=[],materials=[],skins=[],animations=[],accessors=[],bufferViews=[],buffers=[{}])
def put(a,comp,typ,target=None,mm=False):
    while len(BIN)%4: BIN.append(0)
    a=np.ascontiguousarray(a); v=dict(buffer=0,byteOffset=len(BIN),byteLength=a.nbytes); 
    if target: v['target']=target
    BIN.extend(a.tobytes()); g['bufferViews'].append(v); c=dict(bufferView=len(g['bufferViews'])-1,componentType=comp,count=len(a),type=typ)
    if mm: c['min']=np.atleast_1d(a.min(0)).tolist(); c['max']=np.atleast_1d(a.max(0)).tolist()
    g['accessors'].append(c); return len(g['accessors'])-1
def trs(M):
    s=np.linalg.norm(M[:3,:3],axis=0); R=M[:3,:3]/s; t=np.trace(R)
    if t>0: k=np.sqrt(t+1)*2; q=[(R[2,1]-R[1,2])/k,(R[0,2]-R[2,0])/k,(R[1,0]-R[0,1])/k,k/4]
    else:
        i=int(np.argmax(np.diag(R))); a,b=(i+1)%3,(i+2)%3; k=np.sqrt(1+R[i,i]-R[a,a]-R[b,b])*2; q=[0]*4; q[i]=k/4; q[a]=(R[a,i]+R[i,a])/k; q[b]=(R[b,i]+R[i,b])/k; q[3]=(R[b,a]-R[a,b])/k
    return dict(translation=M[:3,3].tolist(),rotation=(np.array(q)/np.linalg.norm(q)).tolist(),scale=s.tolist())
# the size he has: as the clown, so that one measure (CR) serves both
Kk=.158*.98; top=dict(name='ApeRig',scale=[Kk]*3,translation=[-X0*Kk,-(lo-.05)*Kk,.62*Kk],children=[]); g['nodes'].append(top); idx={}
for n in J: idx[n]=len(g['nodes']); g['nodes'].append(dict(name=N[n]['name'],**trs(local[n] if par.get(n) in W else W[n])))
for n in J: p=par.get(n); (g['nodes'][idx[p]] if p in idx else top).setdefault('children',[]).append(idx[n])
Wj=np.eye(4); Wj[:3,:3]=W[name['Head']][:3,:3]; Wj[:3,3]=JAW+[X0,0,0]; g['nodes'].append(dict(name='Jaw',**trs(np.linalg.inv(W[name['Head']])@Wj))); ji=len(g['nodes'])-1; g['nodes'][idx[name['Head']]].setdefault('children',[]).append(ji)
IB=np.stack([np.linalg.inv(W[n]) for n in J]+[np.linalg.inv(Wj)]).transpose(0,2,1).reshape(-1,16).astype(F); g['skins']=[dict(joints=[idx[n] for n in J]+[ji],inverseBindMatrices=put(IB,5126,'MAT4'),skeleton=idx[name['Root']] if 'Root' in name else idx[J[0]])]
mats=['skin','nail','eyes','fur']; prims={}
for m in mats:
    S=[p for p in parts if p[6]==m]; off=0; V,T,G,M,I,w=[],[],[],[],[],[]
    for p in S: V.append(p[0]); T.append(p[1]+off); G.append(p[2]); M.append(p[3]); I.append(p[4]); w.append(p[5]); off+=len(p[0])
    V=np.vstack(V)+[X0,0,0]; T=np.vstack(T); w=np.vstack(w); w8=np.round(w*255).astype(int); w8[np.arange(len(w8)),w8.argmax(1)]+=255-w8.sum(1); g['materials'].append(dict(name=m,pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.6),doubleSided=m=='fur'))
    a=dict(POSITION=put(V.astype(F),5126,'VEC3',34962,True),NORMAL=put(np.vstack(G).astype(F),5126,'VEC3',34962),_MASK=put(np.clip(np.vstack(M),0,1).astype(F),5126,'VEC4',34962),JOINTS_0=put(np.vstack(I).astype(np.uint8),5121,'VEC4',34962),WEIGHTS_0=put(w8.astype(np.uint8),5121,'VEC4',34962)); g['accessors'][a['WEIGHTS_0']]['normalized']=True
    g['meshes'].append(dict(name=m,primitives=[dict(attributes=a,indices=put(T.astype(np.uint32).reshape(-1),5125,'SCALAR',34963),material=len(g['materials'])-1)])); g['nodes'].append(dict(name='Ape_'+m,mesh=len(g['meshes'])-1,skin=0)); top['children'].append(len(g['nodes'])-1); print(m,len(V),'points',len(T),'triangles')
# the clips: turning only, since his bones have other lengths; and where his hips are
for an in j['animations']:
    ch=[]; sa=[]; ti={}
    for c in an['channels']:
        n=c['target']['node']; 
        if n not in idx or not(c['target']['path']=='rotation' or c['target']['path']=='translation' and N[n]['name'] in('Root','Hips')): continue
        q=an['samplers'][c['sampler']]; mv=c['target']['path']=='translation'
        if q['input'] not in ti: ti[q['input']]=put(acc(j,B,q['input']).astype(F).reshape(-1),5126,'SCALAR',None,True)
        r=acc(j,B,q['output']).astype(np.float64); r=r if mv else r/np.linalg.norm(r,axis=1,keepdims=True); sa.append(dict(interpolation=q.get('interpolation','LINEAR'),input=ti[q['input']],output=put(r.astype(F),5126,'VEC3' if mv else 'VEC4'))); ch.append(dict(sampler=len(sa)-1,target=dict(node=idx[n],path=c['target']['path'])))
    g['animations'].append(dict(name=an['name'],channels=ch,samplers=sa))
while len(BIN)%4: BIN.append(0)
g['buffers'][0]['byteLength']=len(BIN); s=json.dumps(g,separators=(',',':'),default=float).encode(); s+=b' '*(-len(s)%4); open(OUT,'wb').write(struct.pack('<III',0x46546C67,2,28+len(s)+len(BIN))+struct.pack('<II',len(s),0x4E4F534A)+s+struct.pack('<II',len(BIN),0x004E4942)+bytes(BIN)); print(OUT,len(BIN)/1e6)
