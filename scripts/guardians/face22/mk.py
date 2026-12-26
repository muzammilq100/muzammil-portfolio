import sys,numpy as np; sys.path.insert(0,'/home/claude/w/face22'); from f import keys
D=sys.argv[1]; P=np.fromfile(D+'/P.bin',np.float32).reshape(-1,3); I=np.fromfile(D+'/I.bin',np.uint32).reshape(-1,3); print(P.min(0),P.max(0)); V0=np.stack([P[:,0],-P[:,2],P[:,1]],1); R=np.load(D+'/V.npy'); assert len(R)==len(P); K_=(R[:,2].max()-R[:,2].min())/(V0[:,2].max()-V0[:,2].min()); T_=(R-V0*K_).mean(0); print('scale',K_,T_,np.abs(R-V0*K_-T_).max()); V=(V0*K_+T_).astype(np.float32)
_,inv=np.unique(np.round(P/2e-5).astype(np.int64),axis=0,return_inverse=True); inv=inv.ravel()
def nor(Q):
    a,b,c=Q[I[:,0]],Q[I[:,1]],Q[I[:,2]]; f=np.cross(b-a,c-a); n=np.zeros((inv.max()+1,3)); [np.add.at(n,inv[I[:,k]],f) for k in range(3)]; n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12); return n[inv]
n0=nor(P.astype(float))
for k,d in keys(V).items():
    q=(np.stack([d[:,0],d[:,2],-d[:,1]],1)/K_).astype(np.float32); q.tofile(f'{D}/{k}_p.bin'); mv=np.linalg.norm(q,axis=1)>1e-7; n=(nor(P.astype(float)+q)-n0); far=np.zeros(len(P),bool); far[np.unique(I[mv[I].any(1)])]=True; n[~far]=0; n.astype(np.float32).tofile(f'{D}/{k}_n.bin'); print(k,mv.sum(),round(float(np.abs(n).max()),2))
