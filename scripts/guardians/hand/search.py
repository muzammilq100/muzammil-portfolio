"""look for a way to hold something that touches nothing else"""
import sys,pickle; sys.path.insert(0,'/home/claude/w/hand'); from fit import *; from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
FULL={}
def hand_all(w,tri,fan):
    k=(round(w,2),tri,fan)
    if k in FULL: return FULL[k]
    import json as J; p=pose(w,tri,fan); M=h.fk(p); q=lambda f:M[h.ix[G['pads'][f]['b']]][:3,:3]@np.array(G['pads'][f]['p'])+M[h.ix[G['pads'][f]['b']]][:3,3]; ti,tt=q('index'),q('thumb'); ti=(ti+q('middle'))/2 if tri else ti; v,_=h.skin(p,M=M)
    sel=v[:,1]>1.2; ix=-np.ones(len(v),int); ix[sel]=np.arange(sel.sum()); F=h.F[sel[h.F].all(1)]; E=np.concatenate([ix[F][:,[0,1]],ix[F][:,[1,2]],ix[F][:,[2,0]]]); E=E[E[:,0]<E[:,1]]
    FULL[k]=(v[sel],E,(ti+tt)/2,(ti-tt)/np.linalg.norm(ti-tt),M[h.ix['hand']][:3,3],M[h.ix['forearm']][:3,3]); return FULL[k]
# the sleeve, as a tube along the forearm: rings of points joined lengthwise
def sleeve(wr,e):
    u=np.cross(e,[0,0,1.]); u/=np.linalg.norm(u); w=np.cross(e,u); a=np.arange(14)*2*np.pi/14; r=np.stack([np.cos(a),np.sin(a)],1); o=[]
    P=wr+(r[:,:1]*u+r[:,1:]*w)*.285+e*.42; L=5.2; return P,np.repeat(e[None],14,0),np.full(14,L)
def scene(meshes):
    V=[];F=[];n=0
    for v,f in meshes: V.append(v);F.append(f+n);n+=len(v)
    s=rs.EmbreeScene(); TriangleMesh(s,np.vstack(V).astype(np.float32),np.vstack(F).astype(np.int32)); return s
def hits(sc,a,d,L): t=sc.run(a.astype(np.float32),d.astype(np.float32),query='DISTANCE'); return t<L
def search(d,at,w,tri=0,fan=.2,ignore=(),fixed=None,tilt=(0,),elbows=None,cam=None,top=6,round_=True,verbose=True,allow_below=-.45,axes=None,tip=0,maxn=400):
    ms=[m for k,m in {**d['st'],**d['D']}.items() if k!='hand' and not any(i in k for i in ignore)]; sc=scene(ms); at=np.array(at,float); V,E,mid,ax,wr,_=hand_all(w,tri,fan); mid=mid+np.array([0,0,tip]); out=[]; elbow0=None
    elbows=elbows or [(x,-1,z) for x in(-.45,-.2,.0,.2) for z in(.0,.15,.3)]
    e0=np.array([-1.25,-54,-23.]); e0/=np.linalg.norm(e0)
    AX=axes or ([fixed,[-c for c in fixed]] if fixed is not None else [(np.cos(t)*np.cos(k),np.sin(t)*np.cos(k),np.sin(k)) for t in np.arange(0,2*np.pi,np.pi/10) for k in tilt])
    for A in AX:
        A=np.array(A,float); A/=np.linalg.norm(A); b1=np.cross(A,[0,0,1.]) if abs(A[2])<.9 else np.cross(A,[1.,0,0]); b1/=np.linalg.norm(b1); b2=np.cross(A,b1)
        for ph in np.arange(0,2*np.pi,np.pi/12):
            aim=b1*np.cos(ph)+b2*np.sin(ph); R=basis(A,aim)@basis(ax,np.array([0,0,1.])).T; X=R[:,0]; W=(wr-mid)@R.T*S+at
            if W[1]>at[1]+.1 or X[2]<allow_below: continue
            f0=R@e0; el=[np.array(e,float)/np.linalg.norm(e) for e in elbows]; bends=[np.degrees(np.arccos(np.clip(f0@e,-1,1))) for e in el]
            if min(bends)>62: continue
            v=(V-mid)@R.T*S+at; a=v[E[:,0]]; dd=v[E[:,1]]-a; L=np.linalg.norm(dd,axis=1); ok=L>1e-6; n=int(hits(sc,a[ok],dd[ok]/L[ok][:,None],L[ok]).sum())
            if n>maxn: continue
            for e,b in zip(el,bends):
                if b>62: continue
                sl=int(hits(sc,*sleeve(W,e)).sum()); 
                vis=0
                if cam is not None:
                    c=np.array(cam); q=at+np.array([[0,0,-.12],[0,0,-.06],[.05,0,-.1],[-.05,0,-.1]]); hs=scene([(v,FACES(w,tri,fan))]); vis=int(hits(hs,np.repeat(c[None],4,0),(q-c)/np.linalg.norm(q-c,axis=1)[:,None],np.linalg.norm(q-c,axis=1)-.02).sum()) if n<60 else 4
                un=max(0,-X[2])*30+max(0,X[0])*25+b*.25
                out.append((n+sl*12+un+vis*6,n,sl,vis,round(b),A.round(2).tolist(),aim.round(2).tolist(),e.round(2).tolist(),W.round(2).tolist(),X.round(2).tolist()))
    out.sort(key=lambda o:o[0])
    if verbose: [print('  ',round(o[0]),*o[1:]) for o in out[:top]]
    return out
_F={}
def FACES(w,tri,fan):
    if 1 not in _F: p=pose(w,tri,fan); v,_=h.skin(p); sel=v[:,1]>1.2; ix=-np.ones(len(v),int); ix[sel]=np.arange(sel.sum()); _F[1]=ix[h.F[sel[h.F].all(1)]]
    return _F[1]
def load(f): return pickle.load(open(f,'rb'))
