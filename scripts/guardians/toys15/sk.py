from g import *
def qm(q):
    x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
class G:
    def __init__(s,f):
        s.f=f; s.j,s.B=load(f); s.N=s.j['nodes']; s.par={c:i for i,x in enumerate(s.N) for c in x.get('children',[])}; s.names=[x.get('name') for x in s.N]; s.sk=s.j['skins'][0]; s.ib=acc(s.j,s.B,s.sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); s.an={a['name']:a for a in s.j['animations']}; s.M=[]
        for i,x in enumerate(s.N):
            if 'mesh' in x:
                for p in s.j['meshes'][x['mesh']]['primitives']:
                    a=p['attributes']; s.M.append(dict(node=x['name'],pr=p,P=acc(s.j,s.B,a['POSITION']).copy(),J=acc(s.j,s.B,a['JOINTS_0']) if 'JOINTS_0' in a else None,W=acc(s.j,s.B,a['WEIGHTS_0']) if 'WEIGHTS_0' in a else None,F=acc(s.j,s.B,p['indices']).reshape(-1,3).astype(int)))
    def bones(s,clip=None,t=0,extra={}):
        L=[[np.array(x.get('translation',[0,0,0]),float),np.array(x.get('rotation',[0,0,0,1]),float),np.array(x.get('scale',[1,1,1]),float)] for x in s.N]
        if clip:
            for c in s.an[clip]['channels']:
                sm=s.an[clip]['samplers'][c['sampler']]; T_=acc(s.j,s.B,sm['input']).ravel(); V=acc(s.j,s.B,sm['output']); k={'translation':0,'rotation':1,'scale':2}.get(c['target']['path']); 
                if k is None: continue
                i=min(max(np.searchsorted(T_,t)-1,0),len(T_)-2) if len(T_)>1 else 0
                if len(T_)>1:
                    u=min(max((t-T_[i])/(T_[i+1]-T_[i]),0),1); a,b=V[i].astype(float),V[i+1].astype(float)
                    if k==1 and a@b<0: b=-b
                    v=a+(b-a)*u
                else: v=V[0].astype(float)
                L[c['target']['node']][k]=v/np.linalg.norm(v) if k==1 else v
        for n,d in extra.items(): L[s.names.index(n)][0]=L[s.names.index(n)][0]+d
        W={}
        def w(i):
            if i not in W:
                m=np.eye(4); m[:3,:3]=qm(L[i][1])*L[i][2]; m[:3,3]=L[i][0]; W[i]=w(s.par[i])@m if i in s.par else m
            return W[i]
        return [w(i) for i in range(len(s.N))]
    def skin(s,B,m,P=None):
        P=m['P'] if P is None else P; A=np.stack([B[k]@s.ib[i] for i,k in enumerate(s.sk['joints'])]); H=np.c_[P,np.ones(len(P))]; return np.einsum('ni,nijk,nk->nj',m['W'],A[m['J']],H)[:,:3]
