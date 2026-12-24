from sk import *; from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
import sys
f='/mnt/user-data/uploads/d738c527-clown.glb'; g=G(f); m=g.M[0]; c=np.load('c.npz'); l=c['l']; F=m['F']
print({n:sorted({x['sampler'] and 0 for x in a['channels']}) and (len(a['channels']),a['samplers'][0].get('interpolation')) for n,a in g.an.items()}, m['P'].dtype)
def sc(V,Fa): s=rs.EmbreeScene(); TriangleMesh(s,V.astype(np.float32),Fa.astype(np.int32)); return s
col=l==66; cf=F[col[F].all(1)]; und=np.isin(l,[584,1,90]); P=m['P'].copy()
def poke(P,show=False):
    r=[]
    for cl,D in(('Idle',4),('StandUp',3),('Dance',4),('Wave',2),('LookAtYou',4),('Freeze',1)):
        k=0
        for t in np.linspace(0,D,9):
            B=g.bones(cl,t); V=g.skin(B,m,P); C=B[g.names.index('Chest')][:3,:3]; dn=-C[:,1]; up=C[:,1]; q=np.where(und)[0]; nk=B[g.names.index('Neck')][:3,3]; d=(V[q]-nk)@C; q=q[(np.hypot(d[:,0],d[:,2])>.012)&(d[:,1]<.03)]
            s=sc(V,cf); h=s.run(V[q].astype(np.float32),np.tile(dn,(len(q),1)).astype(np.float32),query='DISTANCE'); h2=s.run(V[q].astype(np.float32),np.tile(up,(len(q),1)).astype(np.float32),query='DISTANCE'); k=max(k,int(((h<.05)&(h2>.05)).sum()))
        r.append((cl,k))
    return r
print('before',poke(P))
# collar: a touch higher and wider;  shoulders and chest: tucked under it
for gx,gy in((1,0),(1.08,.003),(1.12,.004)):
    Q=P.copy(); Q[col]=(Q[col]-[0,.366,0])*[gx,1,gx]+[0,.366+gy,0]; s=sc(Q,cf); q=np.where(und&(np.hypot(P[:,0],P[:,2])<.0745)&(P[:,1]>.33))[0]
    low=np.full(len(q),9.)
    for dx in np.linspace(-.006,.006,5):
        for dz in np.linspace(-.006,.006,5):
            o=np.c_[Q[q,0]+dx,np.full(len(q),.30),Q[q,2]+dz].astype(np.float32); h=s.run(o,np.tile([0,1,0],(len(q),1)).astype(np.float32),query='DISTANCE'); low=np.minimum(low,np.where(h<1,.30+h,9))
    for mg in(.002,.006,.010):
        R=Q.copy(); y=np.minimum(R[q,1],np.maximum(low-mg,.335)); d=R[q,1]-y; R[q,1]=y; print(gx,gy,mg,'moved',(d>0).sum(),d.max().round(4),poke(R)); np.save(f'cP_{gx}_{mg}.npy',R)
print('--- weights'); R=np.load('cP_1.08_0.006.npy'); J0,W0=m['J'].copy(),m['W'].copy(); jn=[g.names[k] for k in g.sk['joints']]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
for bone in('UpperArm','Shoulder'):
    for k in(.25,.4,.55):
        J,W=J0.copy(),W0.copy(); w=np.zeros((len(W),4)); 
        i=np.where(col)[0]; a=k*ss(.022,.058,abs(R[i,0])); J=J.copy(); W=W.astype(float); J[i]=0; W[i]=0; J[i,0]=jn.index('Chest'); W[i,0]=1-a; J[i,1]=np.where(R[i,0]>0,jn.index(bone+'_L'),jn.index(bone+'_R')); W[i,1]=a; m['J'],m['W']=J,W; print(bone,k,poke(R)); np.savez(f'cw_{bone}_{k}.npz',J=J,W=W)
