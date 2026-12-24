from sk import *; from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
g=G('/mnt/user-data/uploads/d738c527-clown.glb'); m=g.M[0]; P=np.load('cP_1.08_0.006.npy'); z=np.load('cw_UpperArm_0.55.npz'); m['J'],m['W']=z['J'],z['W']; F=m['F']; dom=np.load('c.npz')['dom']
def sc(V,Fa): s=rs.EmbreeScene(); TriangleMesh(s,V.astype(np.float32),Fa.astype(np.int32)); return s
def cr(V,Fa,Fb):
    if not len(Fa) or not len(Fb): return 0
    n=0
    for A,B in((Fa,Fb),(Fb,Fa)):
        s=sc(V,B); e=np.concatenate([A[:,[0,1]],A[:,[1,2]],A[:,[2,0]]]); a=V[e[:,0]]; d=V[e[:,1]]-a; L=np.linalg.norm(d,axis=1); ok=L>1e-7; h=s.run(a[ok].astype(np.float32),(d[ok]/L[ok][:,None]).astype(np.float32),query='DISTANCE'); n+=int((h<L[ok]-1e-7).sum())
    return n
fs=lambda bs:F[np.isin(dom,bs)[F].all(1)]
import math
def rotz(a): c,s=math.cos(a),math.sin(a); return np.array([[c,-s,0,0],[s,c,0,0],[0,0,1,0],[0,0,0,1]])
def B_(clip,t,ab):  # ab: degrees each arm is lifted away from the body, in the chest's own frame
    B=g.bones(clip,t); I=g.names.index
    for s,x in(('_L',1),('_R',-1)):
        if ab[s]==0: continue
        C=B[I('Chest')].copy(); o=B[I('UpperArm'+s)][:3,3]; R=np.eye(4); q=C[:3,:3]@rotz(math.radians(ab[s])*x)[:3,:3]@C[:3,:3].T; R[:3,:3]=q; R[:3,3]=o-q@o
        for b in('UpperArm','Forearm','Hand'): B[I(b+s)]=R@B[I(b+s)]
    return B
if __name__=='__main__':
    for clip,D in(('Idle',4),('StandUp',3),('Dance',4),('Freeze',1),('LookAtYou',4)):
        for ab in(0,5,10,15):
            out={}
            for t in np.arange(0,D+.01,1/8):
                V=g.skin(B_(clip,t,dict(_L=ab,_R=ab)),m,P)
                for s in('_L','_R'):
                    hand=fs(['Hand'+s,'Forearm'+s]); 
                    for nm,o in(('legs',['Thigh_L','Thigh_R','Shin_L','Shin_R','Hips']),('head',['Head','Hat1','Hat2']),('torso',['Chest','Spine'])):
                        n=cr(V,hand,fs(o)); 
                        if n: out.setdefault(nm+s,[]).append((round(float(t),2),n))
            print(clip,ab,{k:(len(v),v[0][0],v[-1][0],max(x[1] for x in v)) for k,v in out.items()},flush=True)
