"""bones for the two soft toys.  python3 rig2.py [look]"""
import sys; from lk import *; from mathutils import Matrix,Quaternion
def L(n,p,h,t): return (n,p,h,t)
def mir(b): return [b]+[(b[0].replace('L','R'),b[1].replace('L','R') if b[1].endswith('L') else b[1],(-b[2][0],*b[2][1:]),(-b[3][0],*b[3][1:]))]
MONKEY=[L('body',None,(0,.07,.012),(0,.065,.15)),L('head','body',(0,.062,.158),(0,.05,.27))]+mir(L('armL','body',(.066,.078,.142),(.090,.082,.066)))+mir(L('foreL','armL',(.090,.082,.066),(.112,.052,.022)))+mir(L('handL','foreL',(.112,.052,.022),(.155,.0,.014)))+mir(L('legL','body',(.048,.035,.028),(.050,-.085,.022)))+mir(L('footL','legL',(.050,-.085,.022),(.050,-.105,.062)))
CLOWN=[L('body',None,(0,-.005,.135),(0,-.005,.225)),L('head','body',(0,-.005,.232),(0,-.01,.345)),L('hat','head',(0,.03,.335),(0,.078,.225))]+mir(L('armL','body',(.050,-.01,.208),(.073,-.015,.145)))+mir(L('legL','body',(.026,-.018,.138),(.032,-.020,.062)))+mir(L('footL','legL',(.032,-.020,.055),(.033,-.045,.008)))
def rig(f,BN,out):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'raw0/{f}.glb'); ms=[o for o in bpy.data.objects if o.type=='MESH']
    for o in ms: m=o.matrix_world.copy(); o.parent=None; o.data.transform(m); o.matrix_world=Matrix()
    for o in list(bpy.data.objects):
        if o not in ms: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in ms]; bpy.context.view_layer.objects.active=ms[0]
    if len(ms)>1: bpy.ops.object.join()
    o=bpy.context.object; o.name=f.capitalize(); a=bpy.data.armatures.new('a'); A=bpy.data.objects.new(f+'Rig',a); bpy.context.scene.collection.objects.link(A); bpy.ops.object.select_all(action='DESELECT'); A.select_set(True); bpy.context.view_layer.objects.active=A; bpy.ops.object.mode_set(mode='EDIT')
    for n,p,h,t in BN: b=a.edit_bones.new(n); b.head=h; b.tail=t; b.parent=a.edit_bones[p] if p else None
    bpy.ops.object.mode_set(mode='OBJECT'); part(o) if f=='monkey' else None; V=np.array([v.co[:] for v in o.data.vertices]); W=weights(f,V,BN,o); print('W',f,len(V),(W>0).sum(0))
    for i,(n,*_) in enumerate(BN):
        g=o.vertex_groups.new(name=n); 
        for v in np.where(W[:,i]>.004)[0]: g.add([int(v)],float(W[v,i]),'REPLACE')
    md=o.modifiers.new('r','ARMATURE'); md.object=A; o.parent=A; return A,o
def armof(V):
    x,y,z=V.T; ax=np.abs(x); flank=np.interp(z,[0,.03,.06,.10,.13,.15,.17],[.068,.068,.066,.063,.058,.054,.052]); a=ax>flank; a&=~((y<-.028)&(ax<.098)&(z<.075)); a&=~(y<-.040); a&=~((ax<.078)&(z<.045)&(y<.02)); return a
def part(o):
    """the plush was scanned with its arms lying against it: cut them free below the armpit and close the seams"""
    import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); V=np.array([v.co[:] for v in bm.verts]); a=armof(V); bm.verts.index_update(); d=[f for f in bm.faces if len({bool(a[v.index]) for v in f.verts})==2 and max(v.co.z for v in f.verts)<.118]
    bmesh.ops.delete(bm,geom=d,context='FACES')
    key={}; up={}; find=lambda k:k if up[k]==k else find(up[k])
    for v in bm.verts: up.setdefault(tuple(round(c,5) for c in v.co),tuple(round(c,5) for c in v.co))
    sys.setrecursionlimit(99999)
    for f in bm.faces:
        ks=[find(tuple(round(c,5) for c in v.co)) for v in f.verts]
        for k in ks[1:]: up[find(k)]=find(ks[0])
    from collections import Counter; nf=Counter(find(tuple(round(c,5) for c in f.verts[0].co)) for f in bm.faces); print('W islands',nf.most_common(9)); bmesh.ops.delete(bm,geom=[f for f in bm.faces if nf[find(tuple(round(c,5) for c in f.verts[0].co))]<60],context='FACES')
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS'); n0=len(bm.faces); uv=bm.loops.layers.uv.active; bm.faces.ensure_lookup_table()
    # stuffing, so that no seam shows a hollow toy: it has the colour of the fur on its back
    q=min(bm.verts,key=lambda v:(v.co-Vector((.058,.10,.085))).length).link_loops[0][uv].uv.copy()
    def egg(c,r,ax=None):
        k=bmesh.ops.create_uvsphere(bm,u_segments=18,v_segments=12,radius=1); M=Matrix.Translation(Vector(c))@((Vector((0,0,1)).rotation_difference(Vector(ax).normalized())).to_matrix().to_4x4() if ax else Matrix())@Matrix.Diagonal((*r,1)); bmesh.ops.transform(bm,matrix=M,verts=k['verts'])
        for v in k['verts']:
            for l in v.link_loops: l[uv].uv=q+Vector(((v.co.x-c[0])*.12,(v.co.z-c[2])*.12))
    egg((0,.078,.088),(.0600,.036,.074)); [egg((s_*.050,-.028,.030),(.020,.020,.060),(0,-.1,0)) for s_ in(1,-1)]; [egg((s_*.079,.079,.100),(.0135,.0175,.052),(s_*.024,.004,-.076)) for s_ in(1,-1)]
    print('W cut',len(d),'filled',len(bm.faces)-n0); bm.to_mesh(o.data); bm.free(); o.data.update()
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def seg(V,h,t): h=np.array(h);t=np.array(t); d=t-h; k=np.clip(((V-h)@d)/(d@d),0,1); return np.linalg.norm(V-h-k[:,None]*d,axis=1),k
def weights(f,V,BN,o):
    x,y,z=V.T; ax=np.abs(x); I={b[0]:i for i,b in enumerate(BN)}; W=np.zeros((len(V),len(BN)))
    if f=='monkey':
        # the arm: outside the body's flank
        hd=ss(.150,.172,z+np.maximum(0,.04-y)*.25)*(ax<.085); 
        flank=np.interp(z,[0,.03,.06,.10,.13,.15,.17],[.068,.068,.066,.063,.058,.054,.052]); arm=ss(-.007,.010,ax-flank)*(1-hd)*(y>-.03); foot=(y<.0)&(ax<.095)&(z<.075); arm=np.where(z<.112,armof(V)*1.,arm)
        fore=ss(.082,.052,z); hand=ss(.102,.120,ax)*ss(.055,.035,z); leg=ss(.012,-.022,y)*ss(.075,.055,z)*(1-arm)*ss(.004,.018,ax); ft=ss(-.070,-.092,y)
        for s,sg in(('L',1),('R',-1)):
            q=(x*sg>0); W[:,I['arm'+s]]=arm*(1-fore)*q; W[:,I['fore'+s]]=arm*fore*(1-hand)*q; W[:,I['hand'+s]]=arm*fore*hand*q; W[:,I['leg'+s]]=leg*(1-ft)*q; W[:,I['foot'+s]]=leg*ft*q
        W[:,I['head']]=hd*(1-arm); W[:,I['body']]=np.clip(1-W.sum(1),0,1)
    else:
        hd=ss(.226,.242,z+np.clip(-y-.02,0,.05)*.2); hat=hd*ss(.022,.050,y)*ss(.352,.315,z)*(z>.2); hat=np.where((y>.055)&(z>.19),1,hat); arm=ss(.043,.057,ax-np.interp(z,[.14,.18,.21],[0,0,.004]))*ss(.228,.212,z)*(z>.128)*(1-hd); leg=ss(.146,.128,z)*(1-arm); fo=ss(.066,.046,z)
        lx=ss(-.006,.006,x)
        for s,sg in(('L',1),('R',-1)): q=(x*sg>0); k=lx if sg>0 else 1-lx; W[:,I['arm'+s]]=arm*q; W[:,I['leg'+s]]=leg*(1-fo)*k; W[:,I['foot'+s]]=leg*fo*k
        W[:,I['hat']]=hat*(1-arm); W[:,I['head']]=np.clip(hd-W[:,I['hat']],0,1); W[:,I['body']]=np.clip(1-W.sum(1),0,1)
    # soften over the surface
    n=len(V); e=np.array([ed.vertices[:] for ed in o.data.edges]); key={}; w=np.zeros(n,int)
    for i,p in enumerate(np.round(V,5)): w[i]=key.setdefault(tuple(p),i)
    e=w[e]; deg=np.bincount(e.ravel(),minlength=n).astype(float)
    for _ in range(4 if f=='monkey' else 10): S_=np.zeros_like(W); np.add.at(S_,e[:,0],W[e[:,1]]); np.add.at(S_,e[:,1],W[e[:,0]]); ok=deg>0; W[ok]=.5*W[ok]+.5*S_[ok]/deg[ok][:,None]; W=W[w]
    t=np.sort(W,1)[:,-4:-3]; W=np.where(W<t,0,W); return W/W.sum(1,keepdims=True)
def turn(A,b,ax,deg):
    bpy.context.view_layer.update(); p=A.pose.bones[b]; h=p.head.copy(); p.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(deg),4,Vector(ax))@Matrix.Translation(-h)@p.matrix; bpy.context.view_layer.update()
import math
if __name__=='__main__':
    R=[]
    for f,BN in(('monkey',MONKEY),('clown',CLOWN)):
        A,o=rig(f,BN,f)
        if len(sys.argv)>1:
            S,C=setup()
            def cover(k):
                for s,sg in(('L',1),('R',-1)): turn(A,'arm'+s,(1,0,0),-118*k); turn(A,'arm'+s,(0,0,1),-sg*28*k); turn(A,'fore'+s,(0,0,1),-sg*40*k); turn(A,'hand'+s,(0,0,1),-sg*30*k); turn(A,'leg'+s,(1,0,0),70*k)
            def funny(k): turn(A,'head',(0,1,0),24); turn(A,'armL',(0,1,0),-80); turn(A,'armR',(0,1,0),95); turn(A,'legL',(1,0,0),-50); turn(A,'legR',(0,1,0),35); turn(A,'hat',(0,1,0),40); turn(A,'footL',(1,0,0),-30)
            (cover if f=='monkey' else funny)(1); z=.13 if f=='monkey' else .18; R.append(np.hstack([shot(S,C,'/tmp/a.png',d,(0,0,z),.42) for d in((0,-1,0),(1,0,0),(-.7,-.7,.5),(0,1,0))]))
        else:
            for q in A.pose.bones: q.matrix_basis=Matrix()
            [x.select_set(True) for x in(A,o)]; bpy.ops.export_scene.gltf(filepath=f'web/{f}.glb',use_selection=True,export_animations=False,export_skins=True)
    if R: cv2.imwrite('/tmp/rig.jpg',np.vstack(R))
