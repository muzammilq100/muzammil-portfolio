import json,struct,numpy as np
def load(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; T={5126:np.float32,5123:np.uint16,5121:np.uint8,5125:np.uint32}[a['componentType']]; c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0); sz=np.dtype(T).itemsize*c
        r=np.frombuffer(B,T,a['count']*c,o).reshape(-1,c) if not st or st==sz else np.stack([np.frombuffer(B,T,c,o+k*st) for k in range(a['count'])]); r=r.astype(np.float64) if T==np.float32 else r
        return r/ {5123:65535,5121:255}[a['componentType']] if a.get('normalized') else r
    return j,acc
def qm(q): x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def eul(x,y,z):  # three's Euler XYZ, degrees
    x,y,z=np.radians([x,y,z]); cx,sx,cy,sy,cz,sz=np.cos(x),np.sin(x),np.cos(y),np.sin(y),np.cos(z),np.sin(z)
    return np.array([[cy*cz,-cy*sz,sy],[cx*sz+sx*sy*cz,cx*cz-sx*sy*sz,-sx*cy],[sx*sz-cx*sy*cz,sx*cz+cx*sy*sz,cx*cy]])
class Hand:
    def __init__(s,f='/home/claude/w/hand/hand.glb'):
        j,acc=load(f); s.j=j; N=j['nodes']; s.name=[n.get('name','') for n in N]; s.par=[-1]*len(N)
        for i,n in enumerate(N):
            for c in n.get('children',[]): s.par[c]=i
        s.T=[np.array(n.get('translation',[0,0,0]),float) for n in N]; s.R=[qm(n.get('rotation',[0,0,0,1])) for n in N]; s.S=[np.array(n.get('scale',[1,1,1]),float) for n in N]
        sk=j['skins'][0]; s.joints=sk['joints']; s.ibm=acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); p=j['meshes'][0]['primitives'][0]; a=p['attributes']; s.V=acc(a['POSITION']); s.N=acc(a['NORMAL']); s.J=acc(a['JOINTS_0']).astype(int); s.W=acc(a['WEIGHTS_0']); s.W/=s.W.sum(1,keepdims=True); s.F=acc(p['indices']).reshape(-1,3).astype(int)
        s.order=[]; 
        def go(i): s.order.append(i); [go(c) for c in N[i].get('children',[])]
        [go(i) for i in range(len(N)) if s.par[i]<0]; s.ix={n:i for i,n in enumerate(s.name)}
    def fk(s,pose={}):
        M=[None]*len(s.T)
        for i in s.order:
            r=s.R[i]; d=pose.get(s.name[i]); r=r@eul(*d) if d is not None else r; m=np.eye(4); m[:3,:3]=r*s.S[i]; m[:3,3]=s.T[i]; M[i]=m if s.par[i]<0 else M[s.par[i]]@m
        return M
    def skin(s,pose={},sel=slice(None),M=None):
        M=M or s.fk(pose); A=np.stack([M[j]@s.ibm[k] for k,j in enumerate(s.joints)]); V=s.V[sel]; J=s.J[sel]; W=s.W[sel]; B=np.einsum('ni,nijk->njk',W,A[J]); v=np.einsum('nij,nj->ni',B[:,:3,:3],V)+B[:,:3,3]; n=np.einsum('nij,nj->ni',B[:,:3,:3],s.N[sel]); return v,n/np.linalg.norm(n,axis=1,keepdims=True)
if __name__=='__main__':
    h=Hand(); v,n=h.skin(); print('bounds',v.min(0).round(2),v.max(0).round(2)); M=h.fk()
    for b in('hand','f_index.01','f_index.03','thumb.01','thumb.03','f_middle.03'): m=M[h.ix[b]]; print(b,m[:3,3].round(2),'x',m[:3,0].round(2),'y',m[:3,1].round(2),'z',m[:3,2].round(2))
    for f in('index','thumb','middle','ring','pinky'):
        b='thumb.03' if f=='thumb' else f'f_{f}.03'; k=h.joints.index(h.ix[b]); w=(h.W*(h.J==k)).sum(1); s_=np.where(w>.6)[0]; m=np.linalg.inv(M[h.ix[b]]); l=(v[s_]-M[h.ix[b]][:3,3])@m[:3,:3].T; print(f,len(s_),'local min',l.min(0).round(2),'max',l.max(0).round(2))
