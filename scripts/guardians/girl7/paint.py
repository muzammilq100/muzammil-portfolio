"""The clothes of the seven-year-old, as they are when nobody looks after them: patches she has sewn on herself, dirt, icing, a hem that has come down.  python3 paint.py"""
import bpy,numpy as np,cv2,os,subprocess
S=2048; bpy.ops.wm.open_mainfile(filepath='g0.blend'); N=[o for o in bpy.data.objects if o.type=='MESH'][0]; me=N.data; me.calc_loop_triangles()
nl=len(me.loops); uv=np.empty(nl*2,np.float32); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); vi=np.empty(nl,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); no=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('normal',no); no=no.reshape(-1,3)
lt=np.empty(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('loops',lt); D=np.hstack([uv[lt],co[vi[lt]],no[vi[lt]]]).astype(np.float32)
with open('tri.bin','wb') as f: f.write(np.int32(len(lt)//3).tobytes()); f.write(D.tobytes())
subprocess.check_call(['./ras',str(S)]); P=np.fromfile('pos.bin',np.float32).reshape(S,S,6); x,y,z,nx,ny,nz=[P[...,i] for i in range(6)]; on=(np.abs(P[...,:3]).sum(-1)>0)
C=cv2.resize(cv2.imread('t1.png')[...,:3],(S,S),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
rng=np.random.default_rng(5)
# noise in the round, so that it does not break at the seams of the picture
def noise(f,seed):
    g=np.random.default_rng(seed).random((32,32,32),dtype=np.float32); p=[(q*f+7.3*(i+1)+400) for i,q in enumerate((x,y,z))]; I=[np.floor(q).astype(np.int32) for q in p]; F=[(lambda t:t*t*(3-2*t))(q-i) for q,i in zip(p,I)]; r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1): r=r+g[(I[0]+a)%32,(I[1]+b)%32,(I[2]+c)%32]*(F[0] if a else 1-F[0])*(F[1] if b else 1-F[1])*(F[2] if c else 1-F[2])
    return r
n1,n2,n3,n4=noise(9,1),noise(28,2),noise(90,3),noise(260,4); fb=n1*.45+n2*.3+n3*.17+n4*.08
r,g,b=C[...,0],C[...,1],C[...,2]; red=(r>g*1.75)&(r>b*1.6)&on; skirt=red&(z<.66)&(z>.20); band=red&(z>.90); sash=red&(z>.64)&(z<.72); blouse=on&(z>.63)&(z<.915)&(g>=r*.93)&(g>b*1.05); sleeve=blouse&(np.abs(x)>.112)
skin=on&~red&~blouse&((z<.24)|((np.abs(x)>.13)&(z<.72))); face=on&(z>.90)&(z<1.10)&(ny<-.1)&(r>.62)&~red
mix=lambda M,c,k: C.__setitem__(M,(C*(1-k[...,None])+np.array(c,np.float32)*k[...,None])[M])
lum=lambda:C@np.array([.3,.59,.11],np.float32)
# washed out, unevenly; the colour has gone on the parts that rub
for M,k,t in ((skirt|sash|band,.62,(.47,.30,.27)),(blouse,.38,(.60,.56,.44))): L=lum(); q=(k*(.55+.9*n1)).clip(0,.8); T=np.array(t,np.float32)*(L/(L[M].mean()))[...,None]; C[M]=(C*(1-q[...,None])+T*q[...,None])[M]
C[skirt|blouse|sash]*=(.80+.36*fb)[skirt|blouse|sash][:,None]
# dirt: up from the hem, on the cuffs, on her knees and feet and hands, a wiped nose
mud=(.17,.125,.085); mix(skirt,mud,(ss(.40,.235,z+.07*(n1-.5)+.05*(n2-.5))*.80*(.45+.75*n2)).clip(0,.9)); mix(skirt,mud,ss(.60,.70,fb+.06*np.exp(-((x-.02)/.05)**2-((z-.47)/.07)**2))*.55); mix(blouse,mud,ss(.56,.70,fb+.08*ss(.72,.66,z)+.08*ss(.885,.905,z))*.38)
mix(skin,mud,(ss(.40,.78,n1*.5+n2*.35+n3*.15+.20*ss(.075,.0,z)*(z<.2)+.09*np.exp(-((z-.20)/.03)**2)*(z<.3)+.05*ss(.60,.54,z)*(z>.4))*.52)); 
for cx,cz,rx,rz,k in ((.052,.975,.020,.011,.42),(-.060,.955,.014,.016,.38),(.004,1.0,.007,.02,.10),(-.03,.925,.018,.007,.34)): mix(face,(.33,.23,.16),k*np.exp(-((x-cx)/rx)**2-((z-cz)/rz)**2)*ss(.25,.62,n3*.6+n2*.4))
# icing: wiped on the blouse, a little on the cheek
ice=(.93,.80,.79)
for cx,cz,rx,rz,M in ((.045,.755,.020,.010,blouse),(.060,.738,.012,.014,blouse),(-.075,.60,.016,.024,skirt),(-.058,.575,.010,.020,skirt),(.071,.957,.008,.0045,face)): mix(M&(ny<.2),ice,.88*ss(.32,.55,np.exp(-((x-cx)/rx)**2-((z-cz)/rz)**2)*(.6+.8*n3)))
# tea, long dried, with a dark edge
d=np.hypot((x+.045)/.030,(z-.80)/.024)+.5*(n2-.5); mix(blouse&(ny<0),(.40,.29,.16),.26*ss(1.02,.95,d)+.40*np.exp(-((d-1)/.06)**2))
# ---- patches. u runs round her, v is height
R=.092; th=np.arctan2(x,-(y-.01)); U0=th*R
rose=cv2.imread('/home/claude/w/girl/cloth.png'); 
def weave(u,v): return .93+.07*np.sin(u*3300)*np.sin(v*3300)
def gingham(u,v): a=(np.floor(u/.0062)%2); c=(np.floor(v/.0062)%2); s=(a+c)/2; return np.stack([.80-.55*s,.80-.42*s,.78-.24*s],-1)
def spots(u,v): a=u/.013; c=v/.013+.5*(np.floor(a)%2); d=np.hypot(a%1-.5,c%1-.5); s=ss(.27,.20,d); return np.stack([.70+.2*s,.49+.37*s,.15+.62*s],-1)
def harlequin(u,v): a=np.floor(u/.017+v/.026); c=np.floor(u/.017-v/.026); k=((a*2+c)%4).astype(int); return np.array([[.60,.12,.10],[.80,.66,.24],[.10,.22,.17],[.13,.12,.14]],np.float32)[k]
def flowers(u,v): a=u/.017; c=v/.017+.5*(np.floor(a)%2); d=np.hypot(a%1-.5,c%1-.5); q=np.arctan2(c%1-.5,a%1-.5); s=ss(.30,.24,d*(1+.22*np.cos(q*5))); e=ss(.10,.07,d); col=np.stack([.78+0*u,.74+0*u,.63+0*u],-1); col=col*(1-s[...,None])+np.array([.62,.24,.26])*s[...,None]; return col*(1-e[...,None])+np.array([.85,.70,.30])*e[...,None]
def cord(u,v): s=.5+.5*np.sin(u/.0036*2*np.pi/1.0); return np.stack([.36+.10*s,.23+.07*s,.13+.05*s],-1)
def stripe(u,v): s=ss(.35,.5,np.abs((u/.010)%1-.5)*2); return np.stack([.26+.50*s,.33+.42*s,.47+.24*s],-1)
def patch(M,u,v,cu,cv_,w,h,a,cloth,thread,gone=None):
    c,s=np.cos(a),np.sin(a); p=(u-cu)*c+(v-cv_)*s; q=-(u-cu)*s+(v-cv_)*c; wob=.0040*(n2-.5)+.0016*(n4-.5); p=p+.0035*np.sin(q*70+cu*90); dx,dy=np.abs(p)-w/2,np.abs(q)-h/2; d=np.maximum(dx,dy)+wob; near=M&(d<.03)
    if not near.any(): print('nothing',cu,cv_); return
    k=ss(.0085,.0,d); C[near]*=(1-.38*k*(d>0))[near][:,None]                                                      # it stands a little off the cloth
    col=cloth(p,q)*weave(p,q)[...,None]*(.70+.42*fb)[...,None]; col=col*(1-.45*ss(-.005,0,d))[...,None]; m=near&(d<0); C[m]=col.astype(np.float32)[m]
    e=near&(np.abs(d)<.0016)&(n4>.42); C[e]=C[e]*.4+np.array([.62,.56,.46])*.6                                       # the edge has frayed
    # stitches: big, crooked, each across the edge, some of them missing
    along=np.where(dx>dy,q,p); st=.0118; i=np.floor(along/st); rs=np.sin(i*12.9+np.where(dx>dy,np.sign(p)*3.1,np.sign(q)*7.7)+cu*50)*43758.5; rs=rs-np.floor(rs); t=along/st-i-.5+(rs-.5)*.35+(d/.0118)*(rs-.5)*1.1; L=(np.abs(d+.0010)<.0064+.002*rs)&(rs>.10)
    sh=near&L&(np.abs(t-.12)<.15); C[sh]*=.62; ln=near&L&(np.abs(t)<.105); C[ln]=(np.array(thread)*(.80+.3*n4[...,None]))[ln]
fr=ny<.55
BL,CR,OR=(.055,.05,.06),(.86,.82,.70),(.70,.33,.10)
patch(skirt,U0,z,.040,.452,.074,.082,.13,gingham,CR); patch(skirt,U0,z,-.052,.352,.066,.060,-.20,harlequin,BL); patch(skirt,U0,z,.050,.318,.044,.050,-.10,cord,CR); patch(skirt,U0,z,-.062,.545,.046,.050,.24,spots,BL)
patch(skirt,U0,z,.185,.40,.070,.090,.1,stripe,CR); patch(skirt,U0,z,-.185,.46,.075,.070,-.15,cord,OR); patch(skirt,U0,z,.27,.50,.08,.08,.2,spots,BL)
patch(blouse&~sleeve,U0,z,.043,.822,.046,.044,-.16,flowers,BL); patch(blouse&~sleeve,U0,z,-.052,.742,.036,.034,.3,stripe,CR)
for s_,cl,td,a in ((1,cord,CR,.2),(-1,gingham,BL,-.25)): patch(sleeve&(x*s_>0),(y)*s_*-1,z,.004,.745,.058,.056,a,cl,td)
patch(sleeve&(x<0),x,z,-.150,.775,.034,.036,.5,spots,BL)
# holes: nothing behind them but dark, with threads across
for M,u,cu,cv_,rx,rz in ((skirt,U0,.008,.385,.011,.017),(skirt,U0,-.022,.285,.016,.009),(blouse&~sleeve,U0,.006,.735,.007,.010),(sleeve&(x>0),x,.158,.80,.009,.012)):
    e=np.hypot((u-cu)/rx,(z-cv_)/rz)+.55*(n3-.5)+.2*(n4-.5); near=M&(e<1.6)&(ny<.3); C[near&(e<1.25)&(e>1)]=C[near&(e<1.25)&(e>1)]*.5+np.array([.60,.45,.38])*.5; m=near&(e<1); C[m]=np.array([.035,.020,.020]); t=m&(np.abs(((z-cv_)/.0042+.6*np.sin(u*300))%1-.5)<.12); C[t]=np.array([.50,.30,.26])
# hair nobody has brushed: dull, with dust in it
hair=on&(z>.90)&(r<.45)&~red&(lum()<.40); C[hair]*=(.75+.7*n3)[hair][:,None]; mix(hair,(.42,.36,.30),.30*ss(.52,.70,fb))
# her ribbon: washed to nothing, thin where it folds, its edges coming apart, and holes in it
B=cv2.morphologyEx((band&(ny<.9)).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); edge=cv2.distanceTransform(B,cv2.DIST_L2,5)/S; W=cv2.dilate(band.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&on&(z>.90)
L=lum(); pale=np.array([.50,.27,.235],np.float32)*(L/max(L[W].mean(),.01))[...,None]; k=(.30+.75*ss(.35,.65,n1*.6+n2*.4)).clip(0,.85); C[W]=(C*(1-k[...,None])+pale*k[...,None])[W]
thr=(.86+.14*np.sin(x*2100+n2*5)*np.sin((y+z)*2100+n1*5)); C[W]*=(thr*(.72+.5*fb))[W][:,None]                              # the weave shows
mix(W,mud,ss(.54,.72,fb)*.45); fray=W&(edge<.0012+.0050*ss(.45,.75,n3)*(n4>.35)); C[fray]=C[fray]*.35+np.array([.20,.13,.11])*.65; th_=W&(edge<.0065)&(edge>.0008)&(n2>.42)&(np.abs(((x*1.3+y+z)/.0046+n2*2)%1-.5)<.16); C[th_]=np.array([.66,.52,.46])*(.7+.5*n4[th_][:,None])
for cx,cz,rx,rz in ((-.052,1.128,.017,.010),(.030,1.140,.011,.008),(.092,1.075,.010,.015),(-.105,1.05,.008,.016)):
    e=np.hypot((x-cx)/rx,(z-cz)/rz)+.6*(n3-.5)+.25*(n4-.5); near=W&(ny<.35); q=near&(e<1.35)&(e>=1); C[q]=C[q]*.45+np.array([.70,.55,.48])*.55; q=near&(e<1); C[q]=np.array([.085,.055,.045])*(.7+.8*n4[q][:,None]); q=q&(np.abs(((x+z*.4)/.0050+n2)%1-.5)<.13); C[q]=np.array([.55,.40,.35])
patch(W&(ny<.2),x,z,.060,1.122,.040,.032,.30,stripe,CR)
# a child who does not sleep: less colour in her cheeks, shadows under her eyes
rosy=face&(z<1.0); q=ss(.10,.40,r-g)*.62; g2=C@np.array([.3,.59,.11],np.float32); T=np.stack([g2*1.13,g2*.96,g2*.86],-1); C[rosy]=(C*(1-q[...,None])+T*q[...,None])[rosy]
for s_ in (-1,1): mix(face,(.40,.27,.28),.40*np.exp(-((x-s_*.045)/.024)**2-((z-.982)/.0075)**2))
mix(face,(.52,.38,.32),.26*np.exp(-((np.abs(x)-.062)/.016)**2-((z-.952)/.018)**2))
C=np.clip(C,0,1); o=(C[...,::-1]*255).astype(np.uint8); m=(~on).astype(np.uint8); k=np.ones((3,3),np.uint8); f=o.copy(); f[~on]=0; w=on.astype(np.uint8)
for _ in range(10): d_=cv2.dilate(f,k); f=np.where(w[...,None]>0,f,d_); w=cv2.dilate(w,k)
cv2.imwrite('girl7.png',np.where(w[...,None]>0,f,o)); print('ok',skirt.sum(),blouse.sum(),sleeve.sum(),face.sum(),hair.sum())
