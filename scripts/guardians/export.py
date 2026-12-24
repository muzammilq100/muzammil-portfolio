"""Step 3: the baked room -> raw/room.glb (own attributes for the light) + the light pictures.  python3 export.py <lo|hi>"""
import bpy,sys,json,struct,numpy as np,cv2,os,math
Q=sys.argv[1]; O='/home/claude/w/web/stage/'; IN=O+Q+'/'; RAW='/home/claude/w/web/raw/'
RD,RW,RC,RV=2.5,2.5,8.,8.   # the light is stored as sqrt(x/R)
import pyoidn
def den(a):
    """noise out, holes filled"""
    a=a.astype(np.float32); m=a[...,3]>.5; c=np.clip(a[...,:3],0,50); k=m.astype(np.float32); f=c*k[...,None]; w=k.copy()
    for s in(1,2,4,8):    # neighbours grow over the empty places first
        b=cv2.GaussianBlur(f,(0,0),s); bw=cv2.GaussianBlur(w,(0,0),s); h=(w<=0)&(bw>1e-3); f[h]=b[h]/bw[h][...,None]; w[h]=1
    r=np.zeros_like(f); d=pyoidn.Device() if hasattr(pyoidn,'Device') else None
    try: r=OIDN(f)
    except Exception as e: print('no denoiser',e); r=f
    return r
import ctypes
def OIDN(img):
    import pyoidn.capi as C
    L=getattr(C,'lib',None) or getattr(C,'_lib',None); return denoise_lib(img)
def denoise_lib(img):
    p=os.path.join(os.path.dirname(pyoidn.__file__),'oidn/lib'); ctypes.CDLL(p+'/libtbb.so.12',mode=ctypes.RTLD_GLOBAL); f=[x for x in sorted(os.listdir(p)) if x.startswith('libOpenImageDenoise.so')][-1]
    l=ctypes.CDLL(p+'/'+f,mode=ctypes.RTLD_GLOBAL); V=ctypes.c_void_p; S=ctypes.c_size_t
    for n,r,a in(('oidnNewDevice',V,[ctypes.c_int]),('oidnCommitDevice',None,[V]),('oidnNewFilter',V,[V,ctypes.c_char_p]),('oidnSetSharedFilterImage',None,[V,ctypes.c_char_p,V,ctypes.c_int,S,S,S,S,S]),('oidnSetFilterBool',None,[V,ctypes.c_char_p,ctypes.c_bool]),('oidnCommitFilter',None,[V]),('oidnExecuteFilter',None,[V]),('oidnGetDeviceError',ctypes.c_int,[V,ctypes.POINTER(ctypes.c_char_p)])): g=getattr(l,n); g.restype=r; g.argtypes=a
    img=np.ascontiguousarray(img,np.float32); out=np.zeros_like(img); h,w=img.shape[:2]; d=l.oidnNewDevice(1); l.oidnCommitDevice(d); F=l.oidnNewFilter(d,b'RTLightmap'); l.oidnSetSharedFilterImage(F,b'color',img.ctypes.data,3,w,h,0,0,0); l.oidnSetSharedFilterImage(F,b'output',out.ctypes.data,3,w,h,0,0,0); l.oidnSetFilterBool(F,b'hdr',True); l.oidnCommitFilter(F); l.oidnExecuteFilter(F); e=ctypes.c_char_p(); c=l.oidnGetDeviceError(d,ctypes.byref(e)); assert c==0,e.value
    return out
def save(a,f,R):
    a=np.sqrt(np.clip(a/R,0,1)); a=a[::-1]; r=np.random.default_rng(1).random(a.shape[:2])[...,None]; cv2.imwrite(f,(a[...,::-1]*255+r).clip(0,255).astype(np.uint8))   # (row 0 = v 1)
load=lambda n: np.load(IN+n+'.npy')
if '--geo' not in sys.argv:
    for at in 'ABC':
        a=load(at+'_day0'); b=load(at+'_sun'); d=den(a); s=den(b)
        if s.shape!=d.shape: s=cv2.resize(s,d.shape[1::-1],interpolation=cv2.INTER_LINEAR)
        d=d+s
        if at=='C' and os.path.exists(IN+'C_closed.npy'): e=den(load('C_closed')); e=e if e.shape==d.shape else cv2.resize(e,d.shape[1::-1]); save(e,RAW+'C_shut.png',RC)
        print(at,'day p50/99/max',np.percentile(d[a[...,3]>.5],(50,99,99.9)).round(3)); save(d,RAW+at+'_day.png',RC if at=='C' else RD)
        if at!='C': w=den(load(at+'_warm')); print(at,'warm',np.percentile(w,(50,99,99.9)).round(3)); save(w,RAW+at+'_warm.png',RW)
# light at points in the air, for whatever moves: 6 sides each
g=np.load(O+'probe_grid.npz') if os.path.exists(O+'probe_grid.npz') else np.load(IN+'probe_grid.npz'); P={l:np.load(IN+f'P_{l}.npz')['P'].reshape(-1,6,4,3).mean(2) for l in('day0','sun','warm')}; day=P['day0']+P['sun']; X,Y,Z=g['X'],g['Y'],g['Z']; sh=(len(Z),len(Y),len(X),6,3); day=day.reshape(sh); warm=P['warm'].reshape(sh)
bpy.ops.wm.open_mainfile(filepath=O+'prep.blend'); D=bpy.data
# a point inside a piece of furniture sees nothing: it takes its neighbours' light
bad=(day.max((-1,-2))<.012); print('blind points',bad.sum(),'of',bad.size)
for _ in range(6):
    if not bad.any(): break
    nb=bad.copy()
    for i in np.argwhere(bad):
        z,y,x=i; s=[]; 
        for dz,dy,dx in((0,0,1),(0,0,-1),(0,1,0),(0,-1,0),(1,0,0)):
            j=(z+dz,y+dy,x+dx)
            if all(0<=a<b for a,b in zip(j,bad.shape)) and not bad[j]: s.append(j)
        if s: day[z,y,x]=np.mean([day[j] for j in s],0); warm[z,y,x]=np.mean([warm[j] for j in s],0); nb[z,y,x]=False
    bad=nb
# sides are +x -x +y -y +z -z here -> three: x, z=-y, y=z  => order +x -x +y(up) -y(down) +z(front) -z(back)
o6=[0,1,4,5,3,2]; pr=np.stack([day[...,o6,:],warm[...,o6,:]]).astype(np.float16); pr.tofile(RAW+'probes.bin'); json.dump(dict(x=X.tolist(),y=Y.tolist(),z=Z.tolist()),open(RAW+'probes.json','w'))
VL={l:np.load(IN+f'V_{l}.npz') for l in('day0','sun','warm')}
# ---- geometry
srgb=lambda c:np.where(c<=.0031308,12.92*c,1.055*np.maximum(c,1e-9)**(1/2.4)-.055); C3=lambda p:np.stack([p[:,0],p[:,2],-p[:,1]],1)
TEX={}
def info(m):
    b=m.node_tree.nodes['Principled BSDF']; tx=[n for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.image and n.name!='BK']; col=b.inputs['Base Color'].default_value[:3]; return bool(tx),col,b.inputs['Roughness'].default_value,b.inputs['Metallic'].default_value,[n.image.name for n in tx],b.inputs['Coat Weight'].default_value
mi={m.name:info(m) for m in D.materials if m.node_tree and 'Principled BSDF' in m.node_tree.nodes}; json.dump({k:[v[0],v[4],v[2],v[5]] for k,v in mi.items()},open(RAW+'mats.json','w'),indent=0)
SPECIAL=('ember','bulb','shade','glass','evening')
groups={}
# the sun outside, for the small pieces (in the room the page draws the sun itself, so that shadows can move)
from mathutils import Vector; from mathutils.bvhtree import BVHTree
SD=Vector((1,.10,.42)).normalized(); SC=np.array([1,.60,.28])*23/math.pi; OUTV=('Shingles','Chimney','Scallops','GableFinial','DormerWin','TableFar','Hinge','WindingKey','Keyhole','mx','mz'); vv=[];ff=[];b0=0
for o in D.objects:
    if o.type=='MESH' and o['at']!='E': M_=o.matrix_world; vv+=[M_@v.co for v in o.data.vertices]; ff+=[tuple(b0+i for i in p.vertices) for p in o.data.polygons]; b0+=len(o.data.vertices)
BV=BVHTree.FromPolygons(vv,ff)
GONE=('Wardrobe','Cake','CakeStand','Paper1','Paper2','Paper3','Teacup','DeskBooks','Keyhole','WindingKey','PencilJar','Globe','GlobeStand','HatBox','HatBoxBand','Suitcase')   # (scene one brings its own: room/props.py)
for o in sorted(D.objects,key=lambda o:o.name):
    if o.type!='MESH' or o.name in GONE: continue
    me=o.data; me.calc_loop_triangles(); nt=len(me.loop_triangles); lt=np.empty(nt*3,np.int32); me.loop_triangles.foreach_get('loops',lt); mt=np.empty(nt,np.int32); me.loop_triangles.foreach_get('material_index',mt); nl=len(me.loops); vi=np.empty(nl,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    no=np.empty(nl*3,np.float32); me.corner_normals.foreach_get('vector',no); no=no.reshape(-1,3); M=np.array(o.matrix_world,np.float64); N=np.linalg.inv(M[:3,:3]).T; at=o['at']; own=o['own']
    uv=np.zeros(nl*2,np.float32); me.uv_layers['UVMap'].data.foreach_get('uv',uv) if 'UVMap' in me.uv_layers else 0; uv=uv.reshape(-1,2)
    org=np.array(D.objects[own].matrix_world.translation) if own else np.zeros(3); p=(co@M[:3,:3].T+M[:3,3]-org)[vi]; n=no@N.T; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12
    if at in 'ABC': u2=np.empty(nl*2,np.float32); me.uv_layers['Light'].data.foreach_get('uv',u2); u2=u2.reshape(-1,2); lv=lw=np.zeros((nl,3),np.float32)
    elif at=='V':
        d=np.clip(VL['day0'][o.name]+VL['sun'][o.name],0,20).astype(np.float64)
        if o.name.startswith(OUTV) and not own.startswith('Facade'):
            wp=p+org; nd=n@np.array(SD); hit=np.array([1. if nd[i]>0 and BV.ray_cast(Vector(wp[i]+n[i]*.004),SD,40)[0] is None else 0. for i in range(nl)]); d+=(np.maximum(nd,0)*hit)[:,None]*SC
        w=np.clip(VL['warm'][o.name],0,20); key=np.round(np.hstack([p*2000,n*6])).astype(np.int64); _,inv,cnt=np.unique(key,axis=0,return_inverse=True,return_counts=True); inv=inv.ravel()
        av=lambda q:np.stack([np.bincount(inv,q[:,k])/cnt for k in range(3)],1)[inv]; lv,lw=av(d),av(w); u2=np.zeros((nl,2),np.float32)
        if o.name.startswith(('Lace','Drape','Quilt','Pillow','Mattress','LampShade')) or n.std()>9: # smooth cloth: a little more smoothing, along the mesh
            E=np.empty(len(me.edges)*2,np.int32); me.edges.foreach_get('vertices',E); E=E.reshape(-1,2); nv=len(co); c=np.bincount(vi,minlength=nv)
            def sm(q):
                v=np.stack([np.bincount(vi,q[:,k],nv)/np.maximum(c,1) for k in range(3)],1); dg=np.bincount(E.ravel(),minlength=nv)[:,None]
                for _ in range(3): s=np.zeros_like(v); np.add.at(s,E[:,0],v[E[:,1]]); np.add.at(s,E[:,1],v[E[:,0]]); v=(v+s)/(1+dg)
                return v[vi]
            lv,lw=sm(lv),sm(lw)
    else: u2=np.zeros((nl,2),np.float32); lv=lw=np.ones((nl,3),np.float32)
    enc=lambda q,R:(np.sqrt(np.clip(q/R,0,1))*65535+.5).astype(np.uint16)
    for k in np.unique(mt):
        nm=me.materials[k].name; tx,col,ro,met,_,coat=mi[nm]; L=lt.reshape(-1,3)[mt==k].ravel()
        key=nm if tx or nm in SPECIAL else ('metal' if met>.3 else 'plain'); a4=np.full((len(L),1),65535,np.uint16)
        if own.startswith(('Drape','Lace')): key=nm+'_thin'
        c=np.tile((np.array([*srgb(np.array(col)),ro])*255+.5).astype(np.uint8),(len(L),1))
        g=groups.setdefault((own or 'S',key,at),[]); g.append((C3(p[L]),C3(n[L]),np.stack([uv[L,0],1-uv[L,1]],1) if tx else np.zeros((len(L),2),np.float32),np.stack([u2[L,0],1-u2[L,1]],1),c,np.hstack([enc(lv[L],RV),a4]),np.hstack([enc(lw[L],RV),a4])))
# ---- one file
bin_=bytearray(); G=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],materials=[],accessors=[],bufferViews=[],buffers=[{}])
def acc(a,typ,ct,norm=False,target=34962,mm=False):
    a=np.ascontiguousarray(a); 
    while len(bin_)%4: bin_.append(0)
    G['bufferViews'].append(dict(buffer=0,byteOffset=len(bin_),byteLength=a.nbytes,target=target)); bin_.extend(a.tobytes()); d=dict(bufferView=len(G['bufferViews'])-1,componentType=ct,count=len(a) if a.ndim>1 else a.size,type=typ)
    if norm: d['normalized']=True
    if mm: d['min']=a.min(0).tolist(); d['max']=a.max(0).tolist()
    G['accessors'].append(d); return len(G['accessors'])-1
matn={}; nodes={}; tt=0
for (own,key,at),ps in groups.items():
    p,n,u,u2,c,lv,lw=[np.concatenate([q[i] for q in ps]) for i in range(7)]
    rec=np.hstack([np.round(p*1e5).astype(np.int32),np.round(n*200).astype(np.int32),np.round(u*8192).astype(np.int32),np.round(u2*32768).astype(np.int32),c.astype(np.int32),(lv//128).astype(np.int32),(lw//128).astype(np.int32)]); rec=np.ascontiguousarray(rec); v=rec.view(np.dtype((np.void,rec.dtype.itemsize*rec.shape[1]))).ravel(); _,first,inv=np.unique(v,return_index=True,return_inverse=True); inv=inv.ravel(); tt+=len(inv)//3
    A=dict(POSITION=acc(p[first].astype(np.float32),'VEC3',5126,mm=True),NORMAL=acc(n[first].astype(np.float32),'VEC3',5126),_C=acc(c[first],'VEC4',5121,True))
    if u.any(): A['TEXCOORD_0']=acc(u[first].astype(np.float32),'VEC2',5126)
    if at in 'ABC': A['TEXCOORD_1']=acc(u2[first].astype(np.float32),'VEC2',5126)
    else: A['_LV']=acc(lv[first],'VEC4',5123,True); A['_LW']=acc(lw[first],'VEC4',5123,True)
    mk=key+'|'+at
    if mk not in matn: matn[mk]=len(G['materials']); G['materials'].append(dict(name=mk,doubleSided=True))
    pr=dict(attributes=A,indices=acc(inv.astype(np.uint32),'SCALAR',5125,target=34963),material=matn[mk])
    if own=='S': G['meshes'].append(dict(name='S_'+mk,primitives=[pr])); G['nodes'].append(dict(name='S_'+mk,mesh=len(G['meshes'])-1)); G['scenes'][0]['nodes'].append(len(G['nodes'])-1)
    else:
        if own not in nodes: t=D.objects[own].matrix_world.translation; nodes[own]=len(G['nodes']); G['nodes'].append(dict(name=own,translation=[t.x,t.z,-t.y],children=[])); G['scenes'][0]['nodes'].append(nodes[own])
        G['meshes'].append(dict(name=own+'_'+mk,primitives=[pr])); G['nodes'].append(dict(name=own+'_'+mk,mesh=len(G['meshes'])-1)); G['nodes'][nodes[own]]['children'].append(len(G['nodes'])-1)
while len(bin_)%4: bin_.append(0)
G['buffers'][0]['byteLength']=len(bin_); j=json.dumps(G).encode(); j+=b' '*(-len(j)%4)
open(RAW+'room.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(bin_))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bin_),0x4E4942)+bin_)
print('triangles',tt,'pieces',len(G['meshes']),'things that move',sorted(nodes),round(len(bin_)/1e6,1),'MB')
