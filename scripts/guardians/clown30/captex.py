import numpy as np,cv2; from noise import *; from scipy.ndimage import distance_transform_edt as DT
W=1024; toy=cv2.imread('/tmp/toy_clown_colour.png').astype('f')[:,:,::-1]/255; img=np.zeros((W,W,4),'f'); img[...,3]=1; yy,xx=np.mgrid[0:W,0:W].astype('f'); u=(xx+.5)/W; v=1-(yy+.5)/W; hm=np.zeros((W,W),'f')
a=2*np.pi*u.ravel(); Q=np.stack([np.cos(a)*.16,np.sin(a)*.16,v.ravel()*1.1],1); n1=fbm(Q,7,5,1).reshape(W,W); n2=fbm(Q,22,4,5).reshape(W,W); n3=fbm(Q*[1,1,.15],40,3,9).reshape(W,W)
f=lambda t:1-np.abs((t%2)-1)
def tex(b,p,q): return cv2.remap(toy,(b[0]+f(p)*(b[2]-b[0])).astype('f'),(b[1]+f(q)*(b[3]-b[1])).astype('f'),cv2.INTER_LINEAR)
lum=lambda c:(c@np.array([.3,.59,.11],'f'))[...,None]
cl=v>.25; t=1-(v-.27)/.71; RA=[.056,.054,.045,.034,.026,.019,.012,.006]; rad=np.interp(t.ravel()*7,range(8),RA).reshape(W,W).astype('f'); C=np.ones((W,W,3),'f')*np.array([.235,.085,.165],'f')*(.75+.5*n2[...,None]); rg=np.random.default_rng(8); LN=.40
for row in range(26):
    t0=(row+.5)/26; r0=np.interp(t0*7,range(8),RA); nn=max(2,int(2*np.pi*r0/.030))
    for j in range(nn):
        uc=((j+.5*(row%2)+rg.uniform(-.16,.16))/nn)%1; tc=t0+rg.uniform(-.006,.006); du=np.abs(u-uc); du=np.minimum(du,1-du)*2*np.pi*rad; dv=(t-tc)*LN; q=(np.hypot(du,dv)<rg.uniform(.0036,.0050)*(1+.5*(n2-.5)))&cl; C[q]=np.array([[.60,.52,.38],[.20,.36,.34],[.58,.36,.16]][rg.integers(3)])*(.7+.5*n2[q])[:,None]
C=C*.62+(lum(C)*.8+.05)*np.array([1.05,.93,.85])*.38; wv=.5+.25*np.sin(xx*1.6)+.25*np.sin(yy*1.6); C*=(.95+.08*wv)[...,None]; b=ss(.55,.68,n2)*cl; C=C*(1-.5*b[...,None])+np.array([.30,.26,.22])*(.85+.25*wv[...,None])*.5*b[...,None]; hm+=.06*wv
C*=(1-.6*ss(.48,.7,n1))[...,None]*(1-.45*ss(.55,.7,n3))[...,None]
rim=(v<=.25)&(v>.155); R=tex((900,350,1400,540),u*3,v*9)*np.array([.62,.54,.42]); R*=(.35+.8*n2)[...,None]*(1-.6*ss(.45,.65,n1))[...,None]; C[rim]=R[rim]; hm[rim]+=1.5*n2[rim]
ya=v<=.155; Y=tex((1420,345,1990,560),u*1.0,(v/.15))*np.array([.62,.42,.40]); Y*=(.55+.8*fbm(Q,60,3,13).reshape(W,W))[...,None]; C[ya]=Y[ya]; hm[ya]+=2*lum(Y)[ya,0]*2
img[...,:3]=C; rng=np.random.default_rng(3)
def hole(cx,cy,w,h,an):
    c,s=np.cos(an),np.sin(an); dx,dy=(u-cx)*W,(v-cy)*W; X,Y=dx*c+dy*s,-dx*s+dy*c; r=np.hypot(X/w,Y/h)+1.5*(n2-.5); q=(r<.8)&cl; e=(r>=.8)&(r<1.3)&cl; img[e,:3]=img[e,:3]*.35+np.array([.20,.17,.13])*.6
    for i in range(6): t=rng.uniform(-.8,.8)*w; k=np.abs(X-t-4*np.sin(Y/8+i))<1.3; q&=~k; img[k&(r<.8)&cl,:3]=[.22,.18,.15]
    img[q,3]=0
hole(.80,.72,26,46,.3); hole(.62,.55,16,34,-.5); hole(.12,.64,20,28,.8); hole(.33,.80,18,40,.1); hole(.5,.42,30,16,.2)
# a patch of his suit
cx,cy,w,h=.70,.86,150,90; X,Yy=(u-cx)*W+4*(n2-.5),(v-cy)*W+4*(n1-.5); q=(np.abs(X)<w/2)&(np.abs(Yy)<h/2); S=tex((8,1430,420,2030),X/w*.5+.5,Yy/h*.25+.5)*np.array([.72,.66,.55])*(1-.5*ss(.45,.7,n2))[...,None]; img[q,:3]=S[q]; hm[q]+=1
for t in range(-68,70,16):
    for s in(-1,1): img[(np.abs(X-t)<2)&(np.abs(Yy-s*h/2)<9),:3]=[.04,.02,.02]
for t in range(-38,40,16):
    for s in(-1,1): img[(np.abs(Yy-t)<2)&(np.abs(X-s*w/2)<9),:3]=[.04,.02,.02]
cv2.imwrite('t_cap.png',np.clip(img[...,[2,1,0,3]]*255,0,255).astype('u8')); hm=cv2.GaussianBlur(hm,(0,0),.8); n=np.zeros((W,W,3),'f'); n[...,0]=1; n[...,2]=-cv2.Sobel(hm,cv2.CV_32F,1,0,ksize=3)/8*1.2; n[...,1]=cv2.Sobel(hm,cv2.CV_32F,0,1,ksize=3)/8*1.2; n/=np.linalg.norm(n,axis=2,keepdims=True); cv2.imwrite('n_cap.png',((n*.5+.5)*255).astype('u8'))
