"""a knitted sleeve for the hand: follows the forearm, a little wider -> sleeve.json, knit pictures; and which of the arm's faces it hides"""
import numpy as np,json,cv2; from rigio import *
h=Hand(); v,n=h.skin(); M=h.fk(); f=h.V if 0 else v
ys=np.arange(-58,4,2.); C=[];R=[]
A=(v[:,1]<3.5)
for y in ys:
    s=A&(np.abs(v[:,1]-y)<2.2); q=v[s][:,[0,2]]; c=(q.max(0)+q.min(0))/2; C.append(c); R.append((q.max(0)-q.min(0))/2)
C=np.array(C);R=np.array(R)
for y,c,r in list(zip(ys,C,R))[::3]: print(y,c.round(2),r.round(2))
sm=lambda a:np.array([np.convolve(np.pad(a[:,i],3,'edge'),np.ones(7)/7,'valid') for i in range(a.shape[1])]).T
C=sm(C);R=sm(R)
Y0=1.6; prof=[]   # from inside the cuff, over its lip, down the arm
for t in np.linspace(0,1,5): prof.append((Y0-2.0*(1-t),.18+.10*t,0))
prof+=[(Y0+.10,.36,0),(Y0+.13,.48,0),(Y0+.08,.60,1),(Y0-.1,.68,1)]
for y in np.linspace(Y0-.5,Y0-4.6,16): prof.append((y,.70+.04*np.sin((Y0-y)*2.1),1))
prof+=[(Y0-4.75,.62,1),(Y0-4.85,.50,0),(Y0-5.0,.50,0)]
for y in np.concatenate([np.linspace(Y0-5.4,-22,34),np.linspace(-23.5,-51,12)]): prof.append((y,.60,2))
nu=72; P=[];UV=[];rng=np.random.default_rng(4); ph=rng.uniform(0,6.3,(9,)); L=0; last=None
for j,(y,off,k) in enumerate(prof):
    c=np.array([np.interp(y,ys,C[:,i]) for i in(0,1)]); r=np.array([np.interp(y,ys,R[:,i]) for i in(0,1)])
    if last is not None: L+=np.hypot(y-last[0],off-last[1])
    last=(y,off)
    for i in range(nu+1):
        a=i/nu*2*np.pi; d=off
        if k==1: d+=.055*np.cos(a*56/1)*(1 if i%2==0 else 1)*0
        if k==2:   # it bunches a little behind the cuff
            e=np.exp((y-(Y0-5))/6.); d+=(.16*np.sin(y*1.15+1.3*np.sin(a+ph[0])+ph[1])+.10*np.sin(y*2.1+1.7*np.sin(a*2+ph[2])+ph[3]))*(.35+.65*e)*(.6+.4*np.sin(a+ph[4]))+.10*(1-e)
        P.append((c[0]+np.cos(a)*(r[0]+d),y,c[1]+np.sin(a)*(r[1]+d))); UV.append((i/nu*9,L*.40))
P=np.array(P); m=len(prof); F=[]
for j in range(m-1):
    for i in range(nu): a=j*(nu+1)+i; b=a+nu+1; F+=[(a,a+1,b),(a+1,b+1,b)]
F=np.array(F); fn=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); N=np.zeros_like(P); [np.add.at(N,F[:,i],fn) for i in range(3)]; I=np.arange(m)*(nu+1); s=N[I]+N[I+nu]; N[I]=N[I+nu]=s; N/=np.linalg.norm(N,axis=1,keepdims=True)
mid=P[(m-5)*(nu+1)]; print('outward?',N[(m-5)*(nu+1)],(mid-[C[3,0],mid[1],C[3,1]]).round(2))
if N[(m-5)*(nu+1)]@(mid-np.array([C[3,0],mid[1],C[3,1]]))<0: N=-N; F=F[:,::-1]
# back into the mesh's own bind space for the forearm bone
k=h.joints.index(h.ix['forearm']); X=np.linalg.inv(M[h.ix['forearm']]@h.ibm[k]); B=(P@X[:3,:3].T)+X[:3,3]; BN=N@np.linalg.inv(X[:3,:3]); BN/=np.linalg.norm(BN,axis=1,keepdims=True)
keep=(v[h.F][:,:,1].max(1)>Y0-1.2); print('faces kept',keep.sum(),'of',len(keep),'sleeve',len(F))
# clearance of the skin inside the cuff
json.dump(dict(P=B.ravel().tolist(),N=BN.ravel().tolist(),UV=np.array(UV).ravel().tolist(),F=F.ravel().tolist(),j=k,keep=np.where(keep)[0].tolist()),open('sleeve.json','w'))
# knit: columns of small v-shaped stitches
S=512; n=12; yy,xx=np.mgrid[0:S,0:S]/S; u=(xx*n)%1; V=yy*n*1.25*0+yy*15; hgt=np.zeros((S,S),np.float32)
for side in(0,1):
    uu=(u-(.27 if side==0 else .73))/.27; q=(V+(uu*.35 if side==0 else -uu*.35))%1; hgt=np.maximum(hgt,np.sqrt(np.clip(1-uu**2,0,1))*(.45+.55*np.sin(np.pi*q)**.6))
r=rng.normal(0,1,(S,S)).astype(np.float32); fz=cv2.GaussianBlur(np.tile(r,(2,2)),(0,0),1.2)[S//2:S+S//2,S//2:S+S//2]; fz=np.roll(fz,(S//2,S//2),(0,1)); hgt+=fz*.10; gx=(np.roll(hgt,-1,1)-np.roll(hgt,1,1))*3.2; gy=(np.roll(hgt,-1,0)-np.roll(hgt,1,0))*3.2; Nn=np.dstack([-gx,gy,np.ones_like(gx)]); Nn/=np.linalg.norm(Nn,axis=2,keepdims=True); cv2.imwrite('knit_n.png',((Nn[...,::-1]*.5+.5)*255).astype(np.uint8))
b=np.clip(.35+.65*hgt,0,1.2)[...,None]*np.array([.112,.098,.092])*1.0; b=np.clip(b*(1+.25*fz[...,None]),0,1)**(1/2.2); cv2.imwrite('knit.png',(b*255).astype(np.uint8))
