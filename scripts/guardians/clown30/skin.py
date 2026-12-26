import numpy as np,cv2; from noise import *
W=2048; d=np.load('m_skin.npz'); m=d['m']; ok=m!=-1; mm=np.where(m<-1,-2-m,m); P=d['p'][ok]; N=d['n'][ok]; k=mm[ok]
def crop(f): 
    a=cv2.imread(f)[:,:,:3]; h,w=a.shape[:2]; return cv2.resize(a[0:int(h*.445)+1,0:int(w*.64)],(W,W),interpolation=cv2.INTER_CUBIC)
src=crop('pack/Tex_Mesh_Clown.png').astype('f')/255; nr=crop('pack/NRM_Mesh_Clown.png').astype('f')/255
C=src[ok][:,::-1].copy(); H=np.zeros(len(C),'f'); RG=np.full(len(C),.82,'f')
x,y,z=P.T; hd=k==4264; nose=k==4480; ear=(k==4811)|(k==5000); eye=(k==5111)|(k==5152); nail=np.isin(k,[2570,2733,2885,2971,3071,3357,3518,3670,3756,3856]); hand=((k==2334)|(k==3119))
def mix(sel,c,a): 
    a=np.asarray(a)[:,None] if np.ndim(a) else a; C[sel]=C[sel]*(1-a)+np.array(c)*a
L=C@[.3,.59,.11]; sat=C.max(1)-C.min(1)
# --- the painted face
red=hd&(C[:,0]>C[:,1]*2.0)&(C[:,0]>.12); 
teeth=hd&(np.abs(x)<.0125+.0068*(z-.838)/.039)&(z<.8795)&(z>.8375)&(y<-.085)&(L>.25)&~red
inmouth=hd&(np.abs(x)<.0185+.0085*(z-.834)/.045)&(z<.8650+22*x*x)&(z>.830)&(y<-.08)
plain=hd|ear|hand
cloth=(np.array([.40,.355,.29])*(.75+.5*fbm(P,60,3)[:,None])); wv=.5+.25*np.sin(x*2600+2*fbm(P,90,2,3))+.25*np.sin(z*2600+2*fbm(P,90,2,5)); cloth*=(.72+.4*wv)[:,None]      # the toy's own cloth, underneath
white=np.array([.80,.765,.69])*(.52+.62*np.clip(L/np.maximum(np.percentile(L[hd],70),.1),.15,1.15))[:,None]
f=(hd&~inmouth&(sat<.33)); wsel=ss(.33,.2,sat)*(hd&~red&~inmouth)
C[hd]=C[hd]*(1-.85*wsel[hd,None])+white[hd]*.85*wsel[hd,None]
warp=P+.006*np.stack([vn(P,55,i)-.5 for i in(1,2,3)],1); 
F1,F2,I=worley(warp,62,3); G1,G2,J=worley(warp+.31,150,5); H1,H2,K=worley(P,26,8)
eyd=np.minimum(np.hypot(x+.018,z-.92),np.hypot(x-.018,z-.92)); near=ss(.075,.02,eyd)
big=ss(.040,.006,(F2-F1)/(.35+1.3*vn(P,40,71)))*ss(.47,.56,fbm(P,17,3,4)+.12*near); fine=ss(.06,.012,G2-G1)*ss(.52,.60,fbm(P,22,3,9)+.10*near)
flake=((I>.80-.12*near)&(fbm(P,30,4,12)+.10*(F2-F1)>.555))|(fbm(P,34,4,15)>.70); flake&=hd&~inmouth&(eyd>.0165); fe=flake.astype('f')
paint=hd&~inmouth
C[flake]=cloth[flake]*.9; H[paint]+=.9*(1-fe[paint])
cr=np.maximum(big,.55*fine)*paint*(1-fe)*(eyd>.013); C*=(1-.86*cr)[:,None]; H-=1.1*cr
# grime settling into everything
g=fbm(P,16,5,20); C[hd]*=(1-.42*ss(.45,.72,g)[hd])[:,None]; C[hd]*=(1-.35*ss(.06,.0,-y-.03)[hd])[:,None]
# paint that ran from the eyes
run=np.zeros(len(C),'f')
for e in(-.018,.018):
    for j,(ox,w,ln) in enumerate([(-.007,.0011,.055),(-.0035,.0016,.085),(.0005,.0012,.04),(.004,.0019,.092),(.0075,.001,.06),(.010,.0008,.034)]):
        cx=e+ox*(1 if e>0 else -1.05)+.0016*(vn(np.stack([z*0+j,z*0+e*99,z],1),70,j)-.5)*2; t=(.913-z)/ln; a=ss(w*(1.5-.9*t),w*(.5-.3*np.clip(t,0,1)),np.abs(x-cx))*(t>0)*ss(1,.82,t)*(y<-.08)*hd; run=np.maximum(run,a*(.95-.25*np.clip(t,0,1)))
sock=ss(.024,.0125,eyd+.004*(fbm(P,80,3,30)-.5)*2)*hd*(y<-.085); mix(slice(None),[.035,.02,.03],np.clip(.97*sock**.8,0,1)); mix(slice(None),[.03,.018,.022],np.clip(run,0,1)*(~teeth*.55+.35)); H-=.3*run
# a smile that goes on past the mouth, sewn open
ax=np.abs(x); t=np.clip((ax-.026)/.019,0,1); cz=.886+.030*t**1.35; sd=np.abs(z-cz); on=(ax>.0245)&(ax<.0455)&hd&(N[:,1]<.5)
wd=.0030*(1-t)+.0009; sm=ss(wd*2.6,wd*.8,sd+.0012*(fbm(P,160,2,41)-.5)*2)*on; mix(slice(None),[.25,.012,.014],.9*sm); cut=ss(wd*.75,wd*.3,sd)*on; mix(slice(None),[.03,.004,.005],cut); H-=1.6*cut
ph=(ax-.026)/.0040; st=(np.abs(ph-np.round(ph))<.13)&(sd<.0052)&on&(ph<4.7); C[st]=[.045,.03,.03]; H[st]+=1.6
lip=hd&red; C[lip]=C[lip]*[.62,.35,.35]
sme=ss(.62,.40,fbm(P*[1,1,.35],70,3,44))*ss(.042,.028,np.hypot(x*1.0,(z-.857)*.72))*hd*~inmouth*(y<-.07)*(z<.9); mix(slice(None),[.30,.025,.025],.42*sme*(1-ss(.62,.4,fbm(P,50,3,46))*.6))
# teeth nobody has cleaned for twenty-three years
tz=(z-.866)/.026; C[teeth]=C[teeth]*np.array([.80,.66,.42])*(.40+.60*fbm(P[teeth],120,3,50))[:,None]; rot=ss(.35,1.0,np.abs(tz))*teeth; mix(slice(None),[.10,.055,.025],.8*rot); bad=(vn(np.stack([np.round(x*175),z*0,np.sign(tz)],1),1.37,52)>.72)&teeth; C[bad]*=[.42,.34,.3]
# his small green star, the one he has always had
def star(px,pz,r,n=5,rot=.2):
    a=np.arctan2(px,pz)+rot; q=np.pi/n; b=np.abs((a%(2*q))-q)/q; return np.hypot(px,pz)<r*(.42+.58*b**1.5)
s=star((x+.0305),(z-.8965),.0088)&hd&(y<-.05)&(N[:,1]<0)&(fbm(P,130,3,60)>.34); C[s]=C[s]*.15+np.array([.03,.36,.29])*.85
# nose, ears, hands
C[nose]*=np.array([.50,.40,.40]); C[nose]*=(.35+.9*fbm(P[nose],60,4,66))[:,None]; w=nose&((fbm(P,70,4,61)>.6)|(F2-F1<.03)); C[w]=cloth[w]*.8
C[ear]=C[ear]*[.62,.57,.52]
h=hand|nail; C[h]=(C[h]@[.3,.59,.11])[:,None]*np.array([1.12,1.03,.90]); tip=ss(.505,.43,z); C[h]*=(1-.80*tip[h]*(.55+.6*fbm(P[h],45,3,62)))[:,None]; C[h]*=(1-.5*ss(.5,.7,fbm(P[h],30,4,63)))[:,None]; cr2=np.maximum(ss(.05,.012,F2-F1)*(fbm(P,18,2,64)>.5),0)*hand; C*=(1-.7*cr2)[:,None]; H-=.8*cr2; C[nail]=[.05,.04,.035]
# eyes: his glass-brown toy eyes, gone small in the middle
img=src.copy(); img[ok]=C[:,::-1]
u=(np.arange(W)+.5)/W*.64; v=1-(np.arange(W)+.5)/W*.445
U,V=np.meshgrid(u,v); er=np.hypot((U-.2358),(V-.5868)); cx,cy=.2358,.5868
E=(U>.2)&(U<.275)&(V<.625); yel=img[E]; g=yel@np.array([.11,.59,.3]); 
rr=er[E]/.031; an=np.arctan2(V[E]-cy,U[E]-cx); vein=np.clip(yel[:,2]-yel[:,0],0,1); base=np.array([.36,.50,.56])*(.95-.60*ss(.45,1.0,rr))[:,None]; base=base*(1-.9*vein[:,None])+np.array([.03,.03,.36])*.9*vein[:,None]
rs=.5+.5*np.sin(an*37+3*np.sin(an*5)); iris=np.array([.015,.085,.25])*(.55+.7*rs)[:,None]*(1.25-.8*ss(.12,.30,rr))[:,None]
IR=.285; a=ss(IR,IR*.92,rr)[:,None]; base=base*(1-a)+iris*a; ring=ss(.05,.0,np.abs(rr-IR))[:,None]; base*=1-.85*ring; pu=ss(.085,.07,rr)[:,None]; base*=1-pu; img[E]=base
from scipy.ndimage import distance_transform_edt as DT
ix=DT(~(ok|E),return_indices=True)[1]; img=img[ix[0],ix[1]]
cv2.imwrite('t_skin.png',np.clip(img*255,0,255).astype('u8'))
hm=np.zeros((W,W),'f'); hm[ok]=H; hm=hm[ix[0],ix[1]]; hm=cv2.GaussianBlur(hm,(0,0),.9); gx=cv2.Sobel(hm,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(hm,cv2.CV_32F,0,1,ksize=3)/8
n=nr*2-1; n[...,1:]*=.0; n[...,2]-=gx*1.6; n[...,1]+=gy*1.6; n[...,0]=np.maximum(n[...,0],.05); n/=np.linalg.norm(n,axis=2,keepdims=True); n[E]=[1,0,0]; cv2.imwrite('n_skin.png',((n*.5+.5)*255).astype('u8'))
