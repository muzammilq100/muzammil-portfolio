"""the small clown's own cap and yarn hair, grown and gone to rags"""
import bpy,sys,numpy as np,cv2; from mathutils import Vector,Matrix; from mathutils.bvhtree import BVHTree; from mathutils.noise import noise
rng=np.random.default_rng(11)
def cat(K,t):
    K=np.array(K,float); n=len(K)-1; s=min(max(t,0),1)*n; i=min(int(s),n-1); f=s-i; p=[K[max(i-1,0)],K[i],K[i+1],K[min(i+2,n)]]
    return .5*(2*p[1]+(p[2]-p[0])*f+(2*p[0]-5*p[1]+4*p[2]-p[3])*f*f+(3*p[1]-p[0]-3*p[2]+p[3])*f**3)
SP=[(.002,-.058,.955),(.004,-.054,1.005),(-.004,-.046,1.050),(-.034,-.044,1.074),(-.074,-.056,1.046),(-.101,-.076,.985),(-.112,-.094,.915),(-.114,-.104,.862)]
RA=[.056,.054,.045,.034,.026,.019,.012,.006]
class B:
    def __init__(s): s.v=[];s.f=[];s.uv=[];s.w=[]
    def tube(s,pts,rad,frames,ns,uvf,wf,wob=0,cap=0):
        n0=len(s.v); 
        for i,(p,r,(a,b)) in enumerate(zip(pts,rad,frames)):
            for j in range(ns):
                q=2*np.pi*j/ns; rx,ry=(r if np.ndim(r) else (r,r)); d=a*np.cos(q)*rx+b*np.sin(q)*ry; v=p+d
                s.v.append(v+ (d/np.linalg.norm(d)*wob(v,i,j) if wob else 0)); s.w.append(wf(i/(len(pts)-1)))
        for i in range(len(pts)-1):
            for j in range(ns): k=(j+1)%ns; s.f.append((n0+i*ns+j,n0+i*ns+k,n0+(i+1)*ns+k,n0+(i+1)*ns+j)); s.uv.append([uvf(i,j),uvf(i,j+1),uvf(i+1,j+1),uvf(i+1,j)])
        return n0
def frames(pts,ref):
    F=[]; P=np.array(pts); T=np.gradient(P,axis=0)
    a=np.array(ref,float)
    for t in T: t=t/np.linalg.norm(t); a=a-t*(a@t); a/=np.linalg.norm(a); F.append((a.copy(),np.cross(t,a)))
    return F
def add(o,A):
    dg=bpy.context.evaluated_depsgraph_get(); M=o.matrix_world; me=o.data; pt=np.array([a.value for a in me.attributes['part'].data]); V=[M@v.co for v in me.vertices]
    def bvh(ks): return BVHTree.FromPolygons(V,[tuple(p.vertices) for p in me.polygons if pt[p.vertices[0]] in ks])
    head=bvh([4264]); solid=bvh([4264,4811,5000,1453,1573,1647,1717,351,5111,5152,4480]); hc=Vector((0,-.06,.93))
    b=B(); n=44; ns=40; pts=[cat(SP,i/(n-1)) for i in range(n)]; rad=[np.interp(i/(n-1)*(len(RA)-1),range(len(RA)),RA) for i in range(n)]; R=[(r*(.90 if i<14 else 1),r*(1.08 if i<14 else .8)) for i,r in enumerate(rad)]
    wv=lambda v,i,j:(.0045*noise(Vector(v)*38)+.0022*noise(Vector(v)*95)+.0022*np.sin(i*1.35+2*noise(Vector(v)*20))*np.clip((i-9)/8,0,1))*min(1,rad[i]/.02)
    w1=lambda t:{'Head':1.} if t<.34 else {'Head':1-(t-.34)/.12,'Hat1':(t-.34)/.12} if t<.46 else {'Hat1':1.} if t<.64 else {'Hat1':1-(t-.64)/.12,'Hat2':(t-.64)/.12} if t<.76 else {'Hat2':1.}
    b.tube(pts,R,frames(pts,(1,0,0)),ns,lambda i,j:(j/ns,.27+.71*(1-i/(n-1))),w1,wv)
    def out(v,tree,m):
        v=Vector(v)
        for _ in range(4):
            h=tree.find_nearest(v)
            if h[0] is None: break
            d=v-h[0]; s=d.dot(h[1]); dist=d.length
            if s>=0 and dist>=m or (s<0 and dist>.03): break
            v=h[0]+h[1]*(m*1.02) if s<0 or dist<1e-6 else h[0]+d*(m*1.02/dist)
        return np.array(v)
    for i in range(n*ns//2): 
        if b.v[i][2]<1.02: b.v[i]=out(b.v[i],head,.0035)
    ring=np.array(b.v[0:ns])
    # the rolled edge
    m=72; rp=[]
    for i in range(m+1): q=(i%m)/m*ns; j=int(q); f=q-j; rp.append(ring[j]*(1-f)+ring[(j+1)%ns]*f+np.array([0,0,.0015*np.sin(i*2*np.pi/m*5)]))
    rr=[.0062+.0016*noise(Vector(p)*70) for p in rp]; rf=[((lambda d:d/np.linalg.norm(d))(np.array([p[0],p[1]+.058,0.])),np.array([0,0,1.])) for p in rp]; b.tube(rp,rr,rf,9,lambda i,j:(i/m,.165+.075*j/9),lambda t:{'Head':1.},lambda v,i,j:.0012*noise(Vector(v)*180))
    # pom-pom, half its wool gone
    c=np.array(SP[-1])+[0,-.002,-.014]; q=[]; 
    for i in range(13): a=np.pi*(i+.02)/12.04; q.append((c+[0,0,np.cos(a)*.016],max(.0004,np.sin(a)*.0165)))
    b.tube([a for a,_ in q],[r for _,r in q],[(np.array([1.,0,0]),np.array([0,1.,0]))]*13,16,lambda i,j:(.1+.25*j/16,.170+.065*i/12),lambda t:{'Hat2':1.},lambda v,i,j:.0065*noise(Vector(v)*150)-.0005)
    def strand(p0,ln,r,wn,wool=0,out0=None,seg=15):
        p=np.array(p0,float); L=[p.copy()]; ph=rng.uniform(0,9); o=np.array(out0) if out0 is not None else np.zeros(3)
        for i in range(seg-1):
            t=i/(seg-1); d=np.array([.10*np.sin(ph+i*.8),.10*np.cos(ph*1.7+i*.7),-1.])+o*max(0,.75-2.2*t); d/=np.linalg.norm(d); p=p+d*ln/(seg-1); p=out(p,solid,r+.0025); L.append(p.copy())
        for _ in range(3): L=[L[0]]+[(L[i-1]+2*L[i]+L[i+1])/4 for i in range(1,seg-1)]+[L[-1]]
        L=[L[0]]+[out(q,solid,r+.0012) for q in L[1:]]
        ra=[r*(1.0-.25*i/(seg-1))*(1+.18*np.sin(i*2.1+ph)) for i in range(seg)]; ra[-1]*=.25; u0=rng.uniform(0,.35)
        b.tube(L,ra,frames(L,(1,.01,0)),6,(lambda i,j:(u0+.6*i/(seg-1),.012+.13*j/6)) if not wool else (lambda i,j:(.5+.4*i/(seg-1),.17+.06*j/6)),wn)
    for i in range(9): a=rng.uniform(0,6.28); strand(c+np.array([np.cos(a)*.010,np.sin(a)*.010,-.008]),rng.uniform(.015,.05),.0011,lambda t:{'Hat2':1.},1,None,8)
    angs=[*np.linspace(38,150,21),*(-np.linspace(38,150,21)),*np.linspace(152,208,7),21,-26]+list(rng.uniform(45,130,7))+list(-rng.uniform(45,130,7))
    for a in angs:
        s=np.radians(a); j=np.argmin([abs(np.angle(np.exp(1j*(np.arctan2(p[0],-(p[1]+.058))-s)))) for p in ring]); p=ring[j]*.985+np.array([0,-.058,.955])*.015+[0,0,.004]; front=abs(a)<30
        ln=rng.uniform(.05,.075) if front else rng.uniform(.085,.165)*(1 if abs(a)<120 else .8); side='Yarn_L' if np.sin(s)>0 else 'Yarn_R'; back=abs(a)>150
        strand(p,ln,.0021 if front else rng.uniform(.0034,.0050),(lambda t:{'Head':1.}) if back or front else (lambda t,side=side:{'Head':1-min(1,t*1.1),side:min(1,t*1.1)}),0,(np.sin(s)*.55,-np.cos(s)*.55,0))
    Mi=A.matrix_world.inverted(); me=bpy.data.meshes.new('CapAndYarn'); me.from_pydata([Mi@Vector(v) for v in b.v],[],b.f); u=me.uv_layers.new(name='UVMap'); L=0
    for p,q in zip(me.polygons,b.uv):
        p.use_smooth=True
        for l,x in zip(p.loop_indices,q): u.data[l].uv=x
    h=bpy.data.objects.new('CapAndYarn',me); bpy.context.scene.collection.objects.link(h); h.parent=A; bpy.context.view_layer.objects.active=A; bpy.ops.object.mode_set(mode='EDIT'); E=A.data.edit_bones
    for nm,p0,p1,pa in(('Hat1',cat(SP,.40),cat(SP,.70),'Head'),('Hat2',cat(SP,.70),cat(SP,1),'Hat1'),('Yarn_L',(.05,-.06,.945),(.055,-.06,.84),'Head'),('Yarn_R',(-.05,-.06,.945),(-.055,-.06,.84),'Head')):
        e=E.new(nm); e.head=Mi@Vector(p0); e.tail=Mi@Vector(p1); e.parent=E[pa]
    bpy.ops.object.mode_set(mode='OBJECT'); G={}
    for i,w in enumerate(b.w):
        for k,x in w.items():
            if x>0: (G.get(k) or G.setdefault(k,h.vertex_groups.new(name=k))).add([i],x,'REPLACE')
    md=h.modifiers.new('Armature','ARMATURE'); md.object=A; import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); print('QQ cap',len(b.v),len(b.f)*2); return h
