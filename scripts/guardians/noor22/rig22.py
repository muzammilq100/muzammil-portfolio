"""Bones for Noor at twenty-two: loose hair with bones of its own, two legs inside one skirt.  python3 rig22.py -> h22_rig.blend"""
import sys; sys.path.insert(0,'/home/claude/w/noor'); import bpy,numpy as np,bmesh; from mathutils import Vector
from rig import ss
import scipy.sparse as sp
bpy.ops.wm.open_mainfile(filepath='noor22.blend'); o=[x for x in bpy.data.objects if x.type=='MESH'][0]
d=np.load('/tmp/n22.npz'); V=d['V'].astype(float); C=d['C']; F=d['F']; n=len(V); x,y,z=V.T; ax_=np.abs(x); r,g,b=C.T; mx=C.max(1)
AO=np.array([.178,-.015,.680]); AD=np.array([.062,-.036,-.090]); AD/=np.linalg.norm(AD); T_EL,T_WR=.012,.108; HIP=.560; KN=.300; ANK=.060
hair=(mx<.42)&(r>g*1.5)&(z>.58)&(r<.40)&((ax_>.09)|(y>.03)|(z>.92)); red=(r>g*2.0)&(r>.30); skin=(r>.5)&(r>g*1.12)&~red; lab=np.where(hair,1,np.where(red,2,np.where(skin,3,0)))
_,inv=np.unique(np.round(V*2e5).astype(np.int64),axis=0,return_inverse=True); inv=inv.ravel(); m=inv.max()+1; e=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]; e=inv[e]; A=sp.coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(m,m)).tocsr(); A.data[:]=1
L=np.zeros((m,4)); ok=~np.isnan(mx); np.add.at(L,(inv[ok],lab[ok]),1); L/=np.maximum(L.sum(1,keepdims=True),1e-9)
for _ in range(6): L=A@L*.6+L*2; L/=np.maximum(L.sum(1,keepdims=True),1e-9)
lab=L.argmax(1)[inv]; hair,red,skin=lab==1,lab==2,lab==3; ax=np.abs(x); 
hair|=(z>1.0)&(y>-.01)&~skin; hair&=(z>.58); hair|=(ax>.095)&(y>.034)&(z>.60)&(z<.93); hair&=~((ax>.095)&(y<-.02)&(z<.88)); hair|=(y>.030)&(z>.74)&(ax<.16)
B=['root','hips','pelvis','spine','chest','neck','head','hair1','hair2']+[q+s for s in('.L','.R') for q in('upperarm','forearm','hand','thigh','shin','foot')]; ix={q:i for i,q in enumerate(B)}; W=np.zeros((n,len(B)))
arm={}
for s,sg in(('.L',1),('.R',-1)):
    X=x*sg; edge=np.interp(z,[.66,.72,.80,.87,.90],[.098,.096,.099,.105,.112]); arm[s]=~hair&(((X>edge)&(z>.64)&(z<.885))|((X>.125)&(z<.72)&(z>.45)))&~(red&(X<.125))
ab=arm['.L']|arm['.R']; rad=np.hypot(x,y-.012)
nk=~ab&~hair&skin&(rad<.046)&(z>.84)&(z<.962)&(y>-.055); hd=~ab&~hair&~nk&(z>.935)&~((lab==0)&(z<.96)); body=~ab&~hair&~nk&~hd
h=np.where(hair)[0]; k=ss(.90,1.0,z[h]); u=ss(.80,.68,z[h]); W[h,ix['head']]=k; W[h,ix['hair1']]=(1-k)*(1-u); W[h,ix['hair2']]=(1-k)*u
W[hd,ix['head']]=1; k=ss(.925,.950,z[nk]); W[nk,ix['head']]=k; W[nk,ix['neck']]=1-k
up=ss(.655,.76,z); ch=ss(.74,.84,z); leg=ss(HIP+.055,HIP-.055,z); a=np.clip(leg*2,0,1); t=np.clip(leg*2-1,0,1)
W[body,ix['chest']]=(up*ch)[body]; W[body,ix['spine']]=(up*(1-ch))[body]; W[body,ix['hips']]=((1-up)*(1-a))[body]; W[body,ix['pelvis']]=((1-up)*(a-t))[body]
low=body&(z<.62); sk=low&red; q0=ss(.275,.215,z)*(~red); wl=ss(-.075,.075,x)*(1-q0)+(x>0)*q0
for s,q in(('.L',wl),('.R',1-wl)):
    th=(t*q)[low]; zz=z[low]; kn=ss(KN+.03,KN-.03,zz)*(.45+.55*q0[low]); f=ss(ANK+.005,ANK-.005,zz)*(~red[low]); W[low,ix['thigh'+s]]=th*(1-kn); W[low,ix['shin'+s]]=th*kn*(1-f); W[low,ix['foot'+s]]=th*kn*f
for s,sg in(('.L',1),('.R',-1)):
    k=arm[s]; P=np.stack([x*sg,y,z],1)-AO; t_=P@AD; rr=np.linalg.norm(P-np.outer(t_,AD),axis=1); e_=ss(T_EL-.006,T_EL+.006,t_); e_=np.where((lab==0)&~skin,0,e_); w=ss(T_WR-.004,T_WR+.004,t_); dd=ss(0,.05,x*sg-.100); dd=np.where(z<.78,1,dd)
    W[k]=0; W[k,ix['hand'+s]]=(e_*w)[k]; W[k,ix['forearm'+s]]=(e_*(1-w))[k]; W[k,ix['upperarm'+s]]=((1-e_)*(.45+.55*dd))[k]; W[k,ix['chest']]=((1-e_)*.55*(1-dd))[k]
    q=body&(x*sg>.055)&(z>.77); d2=ss(.045,0,.100-x*sg)*.45; W[q]*=(1-d2[q])[:,None]; W[q,ix['upperarm'+s]]+=d2[q]
W/=np.maximum(W.sum(1,keepdims=True),1e-9)
# a little smoothing inside one stuff only (cloth with cloth, hair with hair)
G=np.zeros((m,len(B))); cnt=np.bincount(inv,minlength=m)[:,None]; np.add.at(G,inv,W); G/=cnt; cls=np.zeros(m,int); cls[inv]=np.where(hair,1,np.where(ab,2,np.where(skin,3,4))); co=A.tocoo(); same=cls[co.row]==cls[co.col]; A2=sp.coo_matrix((np.ones(same.sum()),(co.row[same],co.col[same])),(m,m)).tocsr(); dg=np.maximum(np.asarray(A2.sum(1)),1)
soft=(cls==1)|(cls==4)
for _ in range(5): S=(A2@G)/dg; G[soft]=.5*G[soft]+.5*S[soft]
G/=np.maximum(G.sum(1,keepdims=True),1e-9); W=G[inv]
# the dark that was painted where the sleeve lay against her side
import cv2; nt=o.data.materials[0].node_tree; im=[l.from_node.image for l in nt.links if l.to_socket.name=='Base Color'][0]; TW,TH=im.size; px=np.empty(TW*TH*4,np.float32); im.pixels.foreach_get(px); px=px.reshape(TH,TW,4); uvm=np.empty(len(o.data.loops)*2,np.float32); o.data.uv_layers[0].data.foreach_get('uv',uvm); uvm=uvm.reshape(-1,3,2)
zc=V[F].mean(1); hf=hair[F].sum(1); sf=skin[F].sum(1); armf=ab[F].sum(1)
def relight(faces,col,lo):
    mk=np.zeros((TH,TW),np.uint8); cv2.fillPoly(mk,[(uvm[f]%1*[TW,TH]).astype(np.int32) for f in faces],1); mk=cv2.dilate(mk,np.ones((3,3),np.uint8))>0; p=px[...,:3]; l=p.max(-1); skn=(p[...,0]>p[...,1]*1.22)&(p[...,0]>.5) if col[1]>.3 else np.zeros_like(mk); k=np.clip((lo-l)/(lo*.35),0,1)*mk*~skn; t=np.array(col)*(.80+.20*np.clip(l/lo,0,1))[...,None]; px[...,:3]=p*(1-k[...,None])+t*k[...,None]; print('relit',int((k>.1).sum()))
relight(np.where((hf==0)&(sf==0)&(zc[:,2]>.712)&(zc[:,2]<.90)&(zc[:,1]<.03))[0],(.68,.63,.50),.62); relight(np.where((hf==0)&(sf==0)&(armf==3)&(zc[:,2]>.655)&(zc[:,2]<.72)&(np.abs(zc[:,0])>.125))[0],(.68,.63,.50),.58); relight(np.where((hf==0)&(sf==0)&(armf==0)&(zc[:,2]>.27)&(zc[:,2]<.705))[0],(.60,.125,.125),.44)
im.pixels.foreach_set(px.ravel()); im.update(); im.pack()
ad=bpy.data.armatures.new('Noor'); R=bpy.data.objects.new('NoorRig',ad); bpy.context.scene.collection.objects.link(R); bpy.context.view_layer.objects.active=R; [q.select_set(False) for q in bpy.data.objects]; R.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb=ad.edit_bones
def bone(nm,h_,t_,par): q=eb.new(nm); q.head=h_; q.tail=t_; q.roll=0; q.parent=eb[par] if par else None
bone('root',(0,0,0),(0,0,.1),None); bone('hips',(0,0,.62),(0,0,.70),'root'); bone('spine',(0,0,.70),(0,.005,.78),'hips'); bone('chest',(0,.005,.78),(0,.012,.895),'spine'); bone('neck',(0,.012,.895),(0,.010,.942),'chest'); bone('head',(0,.010,.942),(0,.010,1.16),'neck'); bone('hair1',(0,.080,.92),(0,.105,.76),'chest'); bone('hair2',(0,.105,.76),(0,.110,.60),'hair1'); bone('pelvis',(0,0,.605),(0,0,HIP),'hips')
for s,sg in(('.L',1),('.R',-1)):
    f=lambda p:Vector((p[0]*sg,p[1],p[2])); el=AO+AD*T_EL; wr=AO+AD*T_WR; bone('upperarm'+s,f((.108,.004,.855)),f(el),'chest'); bone('forearm'+s,f(el),f(wr),'upperarm'+s); bone('hand'+s,f(wr),f(wr+AD*.09),'forearm'+s)
    bone('thigh'+s,f((.050,0,HIP)),f((.052,-.006,KN)),'pelvis'); bone('shin'+s,f((.052,-.006,KN)),f((.053,.006,ANK)),'thigh'+s); bone('foot'+s,f((.053,.006,ANK)),f((.062,-.06,.02)),'shin'+s)
bpy.ops.object.mode_set(mode='OBJECT')
for q,i in ix.items():
    vg=o.vertex_groups.new(name=q); w=np.round(W[:,i],2); 
    for val in np.unique(w):
        if val>0: vg.add(np.where(w==val)[0].tolist(),float(val),'REPLACE')
o.parent=R; Wv=W
def strained():      # faces that join two things which move apart: hair and sleeve, sleeve and side
    import act22 as T; from mathutils import Matrix
    bad=np.zeros(len(F),bool); E=[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]; L0=[np.linalg.norm(V[e[:,0]]-V[e[:,1]],axis=1) for e in E]
    for nm in('danceA','danceB','ears','stepL','stepR','palm','carry','back','paint'):
        T.rest(R); dict(T.POSES)[nm](R); bpy.context.view_layer.update(); H=np.c_[V,np.ones(n)]; Q=np.zeros((n,3))
        for q,i in ix.items(): M=np.array(R.pose.bones[q].matrix@R.data.bones[q].matrix_local.inverted()); Q+=Wv[:,i:i+1]*(H@M.T)[:,:3]
        for e,l in zip(E,L0): u=np.linalg.norm(Q[e[:,0]]-Q[e[:,1]],axis=1); bad|=(u>l*2.6)&(u>l+.010)&(V[F].mean(1)[:,2]>.63)&(hair[F].sum(1)<3)&(V[F].mean(1)[:,1]<.050)
    T.rest(R); return bad
import act; from mathutils import Vector as _V; act.grip_c=_V((-.27,-.08,.53)); act.grip_ax=_V((.53,-.78,-.33)); bad=strained(); print('cut',bad.sum()); bm=bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
# a lining inside the blouse and the sash, seen where the arm used to be joined to the side
dl=bm.verts.layers.deform.active; ul=bm.loops.layers.uv.active; uvs={}
def texel(col,zr):
    dd=np.abs(C-np.array(col)).max(1)+np.where((z>zr[0])&(z<zr[1])&(y<-.05),0,9); return bm.verts[int(np.nanargmin(dd))].link_loops[0][ul].uv.copy()
bad_=[f for f,q in zip(bm.faces,bad) if q]; hu=bm.verts[int(np.nanargmin(np.abs(C-np.array((.17,.10,.055))).max(1)+np.where((z>.8)&(y>.09),0,9)))].link_loops[0][ul].uv.copy(); cu=texel((.76,.71,.59),(.72,.88)); ru=texel((.62,.13,.13),(.60,.70)); prof=[(.590,.098,.074,-.010,.056),(.640,.088,.064,-.018,.050),(.672,.079,.060,-.022,.044),(.705,.078,.058,-.022,.036),(.735,.0845,.060,-.026,.024),(.790,.0905,.060,-.026,.016),(.835,.0935,.053,-.018,.014),(.868,.084,.038,-.008,.012),(.885,.045,.020,-.004,.010)]; rows=[]
for zz,rx,ry,cy,my in prof:
    row=[]
    for j in range(28):
        t_=j/28*2*np.pi; v=bm.verts.new((rx*np.cos(t_),min(cy+ry*np.sin(t_),my),zz)); u_=float(ss(.655,.76,zz)); c_=float(ss(.74,.84,zz))
        for q,w in(('chest',u_*c_),('spine',u_*(1-c_)),('hips',1-u_)):
            if w>.004: v[dl][o.vertex_groups[q].index]=w
        row.append(v)
    rows.append(row)
for a_,b_,p_ in zip(rows,rows[1:],prof):
    for j in range(28):
        f=bm.faces.new((a_[j],a_[(j+1)%28],b_[(j+1)%28],b_[j])); f.smooth=True
        for l_ in f.loops: l_[ul].uv=ru if p_[0]<.705 else (hu if sum(q.co.y for q in f.verts)/4>.004 else cu)

for s_,sg in(('.L',1),('.R',-1)):     # and one inside each sleeve
    a0=np.array([.104,.004,.850]); a1=AO+AD*(-.004); L_=np.linalg.norm(a1-a0); ax_1=(a1-a0)/L_; e1=np.cross(ax_1,[0,1,0]); e1/=np.linalg.norm(e1); e2=np.cross(ax_1,e1); rows=[]
    for f_,r_ in((0,.028),(.14,.036),(.35,.043),(.60,.048),(.80,.045),(.93,.036),(1.0,.030)):
        c_=a0+ax_1*L_*f_+np.array([0,-.004,-.004])*np.sin(f_*3.14); row=[]
        for j in range(16):
            q=c_+(e1*np.cos(j/8*np.pi)+e2*np.sin(j/8*np.pi))*r_*.94; v=bm.verts.new((q[0]*sg,min(q[1],.030),q[2])); w=.45*(1-min(1,f_/.35)); v[dl][o.vertex_groups['upperarm'+s_].index]=1-w
            if w>.004: v[dl][o.vertex_groups['chest'].index]=w
            row.append(v)
        rows.append(row)
    for a_,b_ in zip(rows,rows[1:]):
        for j in range(16):
            f=bm.faces.new((a_[j],a_[(j+1)%16],b_[(j+1)%16],b_[j])); f.smooth=True
            for l_ in f.loops: l_[ul].uv=cu
bmesh.ops.delete(bm,geom=bad_,context='FACES'); bm.to_mesh(o.data); bm.free()
md=o.modifiers.new('rig','ARMATURE'); md.object=R; bpy.ops.wm.save_as_mainfile(filepath='h22_rig.blend'); print('ok',{q:int((W[:,i]>.5).sum()) for q,i in ix.items()})
