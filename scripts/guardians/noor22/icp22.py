import bpy,numpy as np; from scipy.spatial import cKDTree as K
def hand(f):
    bpy.ops.wm.open_mainfile(filepath=f); N=[o for o in bpy.data.objects if o.type=='MESH'][0]; A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; g=N.vertex_groups['hand.R'].index; n=len(N.data.vertices); V=np.empty(n*3,np.float32)
    (N.data.shape_keys.key_blocks[0].data if N.data.shape_keys else N.data.vertices).foreach_get('co',V); V=V.reshape(-1,3).astype(float); w=np.array([sum(q.weight for q in v.groups if q.group==g) for v in N.data.vertices]); return V[w>.5],np.array(A.data.bones['hand.R'].matrix_local)
a,Ma=hand('h22_rig.blend'); b,Mb=hand('h07_rig.blend'); print(len(a),len(b),a.min(0),a.max(0),b.min(0),b.max(0)); T7=K(b); best=None
for it0 in range(1):
    R=Mb[:3,:3]@Ma[:3,:3].T; s=1.; T=b.mean(0)-s*R@a.mean(0)
    for it in range(120):
        q=(s*(R@a.T)).T+T; d,i=T7.query(q); k=d<np.quantile(d,.92); P,Q=a[k],b[i[k]]; mp,mq=P.mean(0),Q.mean(0); U,S,Vt=np.linalg.svd((Q-mq).T@(P-mp)); D=np.diag([1,1,np.sign(np.linalg.det(U@Vt))]); R=U@D@Vt; s=(S*np.diag(D)).sum()/((P-mp)**2).sum(); s=min(max(s,.8),1.25); T=mq-s*R@mp
print('scale',s,'err',d.mean(),np.quantile(d,.9)); np.savez('hand22.npz',s=s,R=R,T=T)
