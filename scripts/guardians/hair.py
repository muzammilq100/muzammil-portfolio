"""takes the red cap off her head: hair is combed back under the red band instead.  python3 hair.py in.blend out.blend 07|15"""
import bpy,sys,numpy as np,cv2,math
fi,fo,age=sys.argv[1:4]; bpy.ops.wm.open_mainfile(filepath=fi); o=[x for x in bpy.data.objects if x.type=='MESH'][0]; me=o.data
if 'capless' in me: sys.exit('already done')
SEAM={'07':[(-.046,1.168),(.042,1.096),(.103,1.0175)],'15':[(-.037,1.171),(.0375,1.109),(.1145,1.031)]}[age]; POLE={'07':(.118,.095,1.005),'15':(.098,.075,.965)}[age]; C0=np.array([0,.03,1.055])
n=len(me.vertices); V=np.empty(n*3,np.float32); me.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); me.calc_loop_triangles(); T=np.array([t.vertices[:] for t in me.loop_triangles]); TL=np.array([t.loops[:] for t in me.loop_triangles])
uv=np.empty(len(me.loops)*2,np.float32); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
nt=me.materials[0].node_tree; base=[l.from_node.image for l in nt.links if l.to_socket.name=='Base Color'][0]
def get(im): W,H=im.size; p=np.empty(W*H*4,np.float32); im.pixels.foreach_get(p); return p.reshape(H,W,4)
A=get(base); H,W=A.shape[:2]; tc=uv[TL].mean(1); col=A[(tc[:,1]%1*H).astype(int).clip(0,H-1),(tc[:,0]%1*W).astype(int).clip(0,W-1),:3]; P=V[T].mean(1)
d=np.array(SEAM[2])-np.array(SEAM[0]); d/=np.linalg.norm(d); m=np.array([-d[1],d[0]]); m=m if m[1]>0 else -m; o0=np.array(SEAM[1])
co=lambda Q:((Q[:,1:]-o0)@d,(Q[:,1:]-o0)@m)
t,q=co(P); dark=(col.max(1)<.36)&(col[:,0]-col[:,2]<.12); near=dark&(np.abs(q)<(.013 if age=='07' else .022))&(np.abs(t)<(.085 if age=='07' else .10))&(P[:,2]>1.0)&(np.hypot(P[:,0],P[:,1]-.02)<.150)
B=lambda t,x:np.stack([np.ones_like(t),t,t*t,x*x]+([] if age=='07' else [x*x*t]),1)
k=near
for _ in range(4): c,*_r=np.linalg.lstsq(B(t[k],P[k,0]),q[k],rcond=None); r=q-B(t,P[:,0])@c; k=near&(np.abs(r)<.010)
print('seam',k.sum(),c.round(4),'spread',np.abs(r[k]).max().round(4))
def above(Q): t,q=co(Q); return q-B(np.clip(t,-.115,.13),Q[:,0])@c
red=(col[:,0]>col[:,1]*1.9)&(col[:,0]>.22); h=above(P); cap=(h>0)&(P[:,2]>(.945 if age=='07' else .99))&(red|dark)&(red|(np.hypot(P[:,0],P[:,1]-.02)<.150))
if age=='07': cap&=~((P[:,2]<1.035)&(np.abs(P[:,0])>.108)&(P[:,1]<.125)&~((h>.03)&(P[:,1]>.10)&(np.abs(P[:,0])<.112)))
print('cap tris',cap.sum())
# only what hangs together with the crown
S=np.sign
def azim(Q):
    s=np.where(Q[:,0]>=0,1.,-1.); X=Q-C0; X=X/np.linalg.norm(X,axis=1,keepdims=True); X=X*np.stack([s,np.ones_like(s),np.ones_like(s)],1); p=np.array(POLE)-C0; p/=np.linalg.norm(p); e1=np.cross(p,[0,0,1.]); e1/=np.linalg.norm(e1); e2=np.cross(p,e1); return np.arctan2(X@e2,X@e1),np.arccos(np.clip(X@p,-1,1)),s
rg=np.random.default_rng(3); N1=[np.interp(np.arange(8192)/8192*k_,np.arange(k_+1),np.r_[(z:=rg.random(k_)),z[0]]) for k_ in(2600,1100,300,60)]
def strands(Q,low=False):
    a,l,s=azim(Q); a=a+.018*np.sin(l*3+a*2)+.006*np.sin(l*7+a*5); i=((a+np.pi)/(2*np.pi)*8192+np.where(s>0,0,3331)).astype(int)%8192; f=[z[i] for z in N1]; v=.34*f[0]+.30*f[1]+.24*f[2]+.12*f[3]; return (f[3] if low else v),l
v0,l=strands(V,True); inc=np.zeros(n,bool); inc[T[cap].ravel()]=True; key=np.unique(np.round(V,5),axis=0,return_inverse=True)[1].ravel(); kk=np.zeros(key.max()+1,bool); kk[key[inc]]=True; hv=above(V); w=np.clip(hv/.016,0,1)*kk[key]*(np.clip((V[:,2]-.957)/.02,0,1) if age=='07' else 1); w=w*w*(3-2*w)
R=V-C0; new=C0+R*(1-(.030*w))[:,None]; new+=(R/np.linalg.norm(R,axis=1,keepdims=True))*((v0-.5)*.0040*w)[:,None]; new-=(R/np.linalg.norm(R,axis=1,keepdims=True))*(.004*np.exp(-(V[:,0]/.004)**2)*w)[:,None]; D=new-V
if me.shape_keys:
    for kb in me.shape_keys.key_blocks: q_=np.empty(n*3,np.float32); kb.data.foreach_get('co',q_); kb.data.foreach_set('co',(q_.reshape(-1,3)+D).astype(np.float32).ravel())
me.vertices.foreach_set('co',(V+D).astype(np.float32).ravel()); me.update()
# paint
maskI=np.zeros((H,W),np.uint8); pos=np.zeros((H,W,3),np.float32)
for f in np.where(cap)[0]:
    u=uv[TL[f]]%1*[W,H]-.5; x0,y0=np.floor(u.min(0)-1.5).astype(int).clip(0); x1,y1=np.ceil(u.max(0)+1.5).astype(int); x1=min(x1,W-1); y1=min(y1,H-1); xx,yy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); a,b,c_=u; de=(b[1]-c_[1])*(a[0]-c_[0])+(c_[0]-b[0])*(a[1]-c_[1])
    if abs(de)<1e-9: continue
    l1=((b[1]-c_[1])*(xx-c_[0])+(c_[0]-b[0])*(yy-c_[1]))/de; l2=((c_[1]-a[1])*(xx-c_[0])+(a[0]-c_[0])*(yy-c_[1]))/de; l3=1-l1-l2; e=1.5/max(1.,math.sqrt(abs(de))); i=(l1>-e)&(l2>-e)&(l3>-e)
    if maskI[y0:y1+1,x0:x1+1].any(): i&=(maskI[y0:y1+1,x0:x1+1]==0)|((l1>=0)&(l2>=0)&(l3>=0))
    pos[yy[i],xx[i]]=(l1[i][:,None]*V[T[f,0]]+l2[i][:,None]*V[T[f,1]]+l3[i][:,None]*V[T[f,2]]); maskI[yy[i],xx[i]]=1
yy,xx=np.where(maskI); Q=pos[yy,xx].astype(float); v,l=strands(Q); hh=above(Q); srgb=lambda x:x
bright=.74+.62*(v-.5)*1.7; sheen=np.exp(-((l-1.0)/.30)**2)*.16; k_=(bright+sheen); part=np.exp(-(Q[:,0]/.0022)**2)*(Q[:,2]>1.03); base_=np.array([.225,.138,.108]) ; colr=base_[None]*k_[:,None]; colr=colr*(1-.55*np.exp(-(np.clip(hh,0,1)/.007)))[:,None]; colr=colr*(1-.35*part)[:,None]
al=np.clip(hh/.0016,0,1)
if age=='07': al=al*np.clip((Q[:,2]-.957-.25*Q[:,0]**2)/.0016,0,1)
al=al[:,None]; A[yy,xx,:3]=A[yy,xx,:3]*(1-al)+np.clip(colr,0,1)*al; base.pixels.foreach_set(A.ravel()); base.update(); base.pack()
for im in bpy.data.images:
    if im is base or im.size[0]<2: continue
    M=get(im); h2,w2=M.shape[:2]; m2=cv2.resize(maskI,(w2,h2),interpolation=0)>0
    if 'normal' in im.name: M[m2,:3]=[.5,.5,1.]
    else: M[m2,1]=.60; M[m2,2]=0 
    im.pixels.foreach_set(M.ravel()); im.update(); im.pack()
me['capless']=1; bpy.ops.wm.save_as_mainfile(filepath=fo); print('saved')
