import numpy as np,cv2; from noise import *; from scipy.ndimage import distance_transform_edt as DT
W=2048; d=np.load('m_cloth.npz'); m=d['m']; ok=m!=-1; mm=np.where(m<-1,-2-m,m); P=d['p'][ok]; N=d['n'][ok]; k=mm[ok]; yy,xx=np.nonzero(ok)
src=cv2.imread('pack/Tex_Mesh_Clown.png')[:,:,:3]; src=cv2.resize(src,(W,W)); toy=cv2.imread('/tmp/toy_clown_colour.png').astype('f')[:,:,::-1]/255
C=src[ok][:,::-1].astype('f')/255; H=np.zeros(len(C),'f'); al=np.ones(len(C),'f'); x,y,z=P.T
vest=k==351; leg=(k==114)|(k==909); slv=(k==487)|(k==1144); ruff=np.isin(k,[1453,1573,1647,1717]); shoe=np.isin(k,[584,666,1241,1324]); sus=np.isin(k,[3904,3928,4084,4108]); btn=np.isin(k,[2252,2293]); hair=(k>=1837)&(k<=2199)
lum=lambda c:(c@np.array([.3,.59,.11]))[:,None]
def samp(box,u,v,mirror=True):
    x0,y0,x1,y1=box; f=lambda t:1-np.abs((t%2)-1); n=len(u); q=lambda a:np.pad(a.astype('f'),(0,-n%1000)).reshape(-1,1000); return cv2.remap(toy,q(x0+f(u)*(x1-x0)),q(y0+f(v)*(y1-y0)),cv2.INTER_LINEAR).reshape(-1,3)[:n]
# the jacket is cut from the same two cloths as the small clown: his star cloth and his dotted cloth
SUIT=(8,1430,420,2030); DOT=(10,880,320,1290); sh=np.clip(lum(C)/np.where(x<0,.10,.55)[:,None],.45,1.2)
u=np.where(np.abs(N[:,0])>.7,y,x)*7.5; v=(1-z)*7.5; a=samp(SUIT,u*1.05,v*.72); b=samp(DOT,u*1.3+.2,v*1.0); C[vest]=(np.where((x<0)[:,None],b*1.25,a)*np.clip(sh,.6,1.1))[vest]
# colour gone out of everything
fade=np.where(vest,.30,np.where(ruff,.2,np.where(hair,.35,np.where(shoe,.1,.56))))+.35*(fbm(P,9,4,1)-.5); fade=np.clip(fade,0,.92)[:,None]; C=C*(1-fade)+(lum(C)*.85+.07)*np.array([1.08,.98,.80])*fade
C[ruff]=C[ruff]*[1.0,.93,.78]; C[hair]*=[.62,.38,.32]; C[btn]=C[btn]*.45+np.array([.10,.02,.02])
fab=~(shoe|btn|hair)
wv=.5+.25*np.sin(xx*1.55)+.25*np.sin(yy*1.55); C[fab]*=(.95+.08*wv)[fab,None]; H+=.05*wv*fab
bare=ss(.56,.68,fbm(P,20,4,8))*fab; C=C*(1-.55*bare[:,None])+np.array([.36,.32,.25])*(.85+.25*wv)[:,None]*.55*bare[:,None]
# damp from the floor, water lines, mould, dirt that ran
wl=z+.05*(fbm(P,8,3,11)-.5)*2; damp=ss(.30,.05,wl)*fab; C*=(1-.62*damp)[:,None]
for h0,s in((.17,.8),(.27,.5),(.71,.45),(.80,.3)): C*=(1-s*.55*ss(.006,.0,np.abs(wl-h0))*fab*(fbm(P,12,2,int(h0*99))>.42))[:,None]
st=fbm(P*[1,1,.09],34,3,14); C*=(1-.5*ss(.56,.72,st)*fab)[:,None]
g=fbm(P,7,5,17); C*=(1-.55*ss(.50,.70,g))[:,None]; mo=ss(.60,.66,fbm(P,38,4,19)+.12*ss(.35,.0,z))*(fbm(P,6,2,21)>.46)*(~hair); C=C*(1-.8*mo[:,None])+np.array([.025,.035,.02])*.8*mo[:,None]
bl=ss(.12,.02,z-.655+.05*(fbm(P,22,3,24)-.5))*vest+ss(.05,.0,np.abs(z-.555))*slv*.8; C*=(1-.4*np.clip(bl,0,1))[:,None]
drip=(ss(.60,.68,fbm(P*[1,1,.12],60,2,27))*ss(.70,.86,z)*vest*(y<.02)+ss(.55,.75,fbm(P,26,4,28))*ruff*(y<-.01)*(z<.88)); C=C*(1-.75*drip[:,None])+np.array([.10,.014,.012])*.75*drip[:,None]
C=np.where(shoe[:,None],C*1.2,np.where(ruff[:,None],C*.92*[1,.98,.95],C*1.45)); C[ruff]*=(1-.55*ss(.42,.62,fbm(P,13,4,51)))[ruff,None]; img=np.zeros((W,W,4),'f'); img[ok,:3]=C; img[ok,3]=1; hm=np.zeros((W,W),'f'); hm[ok]=H
pm=np.full((W,W,3),9.,'f'); pm[ok]=d['p'][ok]; km=np.where(ok,mm,-9)
def at(p,ks):
    q=np.isin(km,ks); D=np.where(q,((pm-p)**2).sum(2),9); i=np.unravel_index(D.argmin(),D.shape); return i[1],i[0]
rng=np.random.default_rng(4); dn=np.random.default_rng(1).random((W//6,W//6)).astype('f'); N2=cv2.resize(dn,(W,W),interpolation=cv2.INTER_CUBIC); N3=cv2.resize(np.random.default_rng(2).random((W//24,W//24)).astype('f'),(W,W),interpolation=cv2.INTER_CUBIC); YY,XX=np.mgrid[0:W,0:W].astype('f')
def loc(cx,cy,ang): c,s=np.cos(ang),np.sin(ang); dx,dy=XX-cx,YY-cy; return dx*c+dy*s,-dx*s+dy*c
def patch(p,ks,w,h,ang,box,tint=1.0,cols=(.05,.03,.03)):
    cx,cy=at(p,ks); X,Y=loc(cx,cy,ang); X=X+3*(N3-.5); Y=Y+3*(N3-.5); e=np.maximum(np.abs(X)-w/2,np.abs(Y)-h/2); q=(e<3*(N2-.5))&np.isin(km,ks); x0,y0,x1,y1=box
    t=cv2.remap(toy,np.clip(x0+(X/w+.5)*(x1-x0),x0,x1).astype('f'),np.clip(y0+(Y/h+.5)*(y1-y0),y0,y1).astype('f'),cv2.INTER_LINEAR); l=t@np.array([.3,.59,.11],'f'); t=t*.62+l[...,None]*np.array([1.05,.95,.8])*.30
    dirt=(1-.45*ss(.45,.75,N3))*(1-.55*ss(-9,0,e)); img[q,:3]=(t*dirt[...,None]*tint)[q]; hm[q]+=1.1; o=(e>0)&(e<7)&~q&np.isin(km,ks); img[o,:3]*=.5
    for i,(L,ax) in enumerate(((w,0),(h,1))):          # big uneven stitches
        for sg in(-1,1):
            for t0 in np.arange(-L/2+8,L/2-4,17):
                t1=t0+rng.uniform(-3,3); dv=rng.uniform(-4,4); a,b=(X,Y) if ax==0 else(Y,X); o=(h if ax==0 else w)/2*sg; dd=np.hypot(a-t1-dv*(b-o)/10,np.maximum(np.abs(b-o)-9,0)); q=dd<1.9; img[q,:3]=cols; hm[q]+=1.5
def tear(p,ks,w,h,ang,lines=5):
    cx,cy=at(p,ks); X,Y=loc(cx,cy,ang); K=np.isin(km,ks); r=np.hypot(X/w,Y/h)+.75*(N3-.5)+.42*(N2-.5); hole=(r<.8)&K; edge=(r>=.8)&(r<1.35)&K
    e=ss(1.35,.8,r)[...,None]; img[edge,:3]=(img[...,:3]*(1-.75*e)+np.array([.30,.26,.19])*.55*e*(.5+N2[...,None]))[edge]; hm[edge]+=.8
    for i in range(lines): t0=rng.uniform(-.8,.8)*w; sl=rng.uniform(-.35,.35); th=(np.abs(X-t0-sl*Y-4*np.sin(Y/9+i))<rng.uniform(.8,1.7)); hole&=~th; q=th&(r<.8)&K; img[q,:3]=np.array([.30,.27,.2])*rng.uniform(.5,1)
    img[hole,3]=0
L_,R_=[114],[909]          # her left / his right sides are named by x: 114 is x>0
patch((.055,-.03,.34),L_,150,165,.12,DOT); patch((-.06,-.03,.50),R_,130,120,-.2,(1112,1812,1190,1890)); patch((-.05,-.03,.16),R_,120,140,.25,SUIT,.9); patch((.07,.0,.20),L_,96,96,-.3,(165,1662,270,1745))
patch((.062,-.02,.72),[351],150,130,.10,DOT); patch((-.07,-.02,.70),[351],130,120,-.15,(165,1662,270,1745)); patch((-.16,.03,.76),[1144],105,120,.3,SUIT); patch((.21,.03,.66),[487],100,100,-.2,DOT)
tear((-.055,-.03,.345),R_,62,38,.15,8); tear((.05,-.03,.12),L_,30,74,.1,6); tear((.045,-.03,.52),L_,24,58,-.25,5); tear((-.045,-.03,.775),[351],34,66,.35,6); tear((.03,-.03,.675),[351],52,26,.1,5); tear((-.205,.08,.67),[1144],34,60,.2,6); tear((.17,.02,.75),[487],24,52,-.3,5); tear((.06,.11,.76),[351],50,70,.3,6); tear((-.06,.04,.24),R_,34,60,0,5)
A=img[ok,3]; fr=(fbm(P*[1,1,.12],120,2,33)-.35)*1.9
hem=lambda sel,z0,amp:sel&(z<z0+amp*np.clip(fr,0,1.2)*ss(.3,.7,fbm(P,18,2,35)))
A[hem(leg,.021,.075)]=0; A[hem(vest,.638,.016)]=0; A[hem(slv,.545,.032)]=0; dm=DT(np.isin(km,[1453,1573,1647,1717])); 
rr=dm[ok]; A[ruff&(rr<70*np.clip(fbm(P,30,4,36)-.44,0,1)*3)&(np.hypot(x,(z-.875))>.055)]=0; A[ruff&(fbm(P,48,4,38)>.735)]=0; img[ok,3]=A
q=(img[...,3]>0)&(DT(img[...,3]>0)<7)&ok&np.isin(km,[1453,1573,1647,1717,114,909,351,487,1144]); img[q,:3]*=.62
ix=DT(~ok,return_indices=True)[1]; img=img[ix[0],ix[1]]; hm=hm[ix[0],ix[1]]
# colour under the holes stays cloth colour, so nothing glows at their edges
o=np.clip(img[...,[2,1,0,3]]*255,0,255).astype('u8'); cv2.imwrite('t_cloth.png',o)
nr=cv2.resize(cv2.imread('pack/NRM_Mesh_Clown.png')[:,:,:3],(W,W)).astype('f')/255*2-1; nr[...,1:]*=.8; hm=cv2.GaussianBlur(hm,(0,0),.8); nr[...,2]-=cv2.Sobel(hm,cv2.CV_32F,1,0,ksize=3)/8*1.3; nr[...,1]+=cv2.Sobel(hm,cv2.CV_32F,0,1,ksize=3)/8*1.3; nr[...,0]=np.maximum(nr[...,0],.05); nr/=np.linalg.norm(nr,axis=2,keepdims=True); cv2.imwrite('n_cloth.png',np.clip((nr*.5+.5)*255,0,255).astype('u8'))
