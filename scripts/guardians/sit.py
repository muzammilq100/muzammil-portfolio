import sys; sys.path.insert(0,'/home/claude/w/noor'); from rig import *
X,Y,Z=(1,0,0),(0,1,0),(0,0,1)
def sit(A):
    for b in A.pose.bones: b.rotation_mode='QUATERNION'; b.rotation_quaternion=(1,0,0,0)
    # legs straight out in front; the waist gives a little
    turn(A,'pelvis',X,-46); turn(A,'legs',X,-46); turn(A,'spine',X,9); turn(A,'chest',X,7); turn(A,'chest',Z,6)
    turn(A,'head',X,-9); turn(A,'head',Z,-4); turn(A,'head',Y,7); turn(A,'neck',X,2)
    turn(A,'upperarm.R',X,-26); turn(A,'upperarm.R',Y,4); turn(A,'forearm.R',X,-18)
    turn(A,'upperarm.L',X,-34); turn(A,'upperarm.L',Y,22); turn(A,'forearm.L',X,-34); turn(A,'forearm.L',Z,-18)
    turn(A,'foot.L',X,8); turn(A,'foot.L',Z,8); turn(A,'foot.R',X,14); turn(A,'foot.R',Z,-6)
def lap(o):
    """seated, the skirt lies down over the legs and closes at the hem"""
    if not o.data.shape_keys: o.shape_key_add(name='Basis')
    k=o.shape_key_add(name='Sit'); n=len(o.data.vertices); V=np.empty(n*3,np.float32); o.data.vertices.foreach_get('co',V); V=V.reshape(-1,3).astype(float); x,y,z=V.T
    c=.016; d=y-c; m=(z>.215)&(np.abs(x)<.14); w=ss(.56,.27,z)*m; lim=.039; a=np.abs(d); t=np.where(a>lim,lim+(a-lim)*.10,a); y2=c+np.sign(d)*(a*(1-w)+t*w)
    # between the legs the cloth sinks a little; at the sides it hugs them
    ax=np.abs(x); X=np.where(ax>.086,.086+(ax-.086)*.35,ax); x2=np.sign(x)*(ax*(1-w)+X*w); gap=np.exp(-(x/.022)**2)*w*(a>lim); y2-=np.sign(d)*gap*.012
    V[:,0]=x2; V[:,1]=y2; k.data.foreach_set('co',V.astype(np.float32).ravel()); k.value=1
if __name__=='__main__':
    sys.path.insert(0,'/home/claude/w/doll'); from stage import *
    bpy.ops.wm.open_mainfile(filepath='noor07.blend'); o=[x for x in bpy.data.objects if x.type=='MESH'][0]; A=rig(o); lap(o); bpy.ops.wm.save_as_mainfile(filepath='noor07_rig.blend'); sit(A); bpy.context.view_layer.update()
    dg=bpy.context.evaluated_depsgraph_get(); me=o.evaluated_get(dg).to_mesh(); q=np.array([v.co[:] for v in me.vertices]); lo=q.min(0); print('bounds',lo.round(3),q.max(0).round(3)); c=(0,-.15,lo[2]+.33)
    fl=bpy.data.meshes.new('f'); fl.from_pydata([(-3,-3,lo[2]),(3,-3,lo[2]),(3,3,lo[2]),(-3,3,lo[2])],[],[(0,1,2,3)]); fo=bpy.data.objects.new('f',fl); bpy.context.scene.collection.objects.link(fo)
    stage(14,(.35,.35,.36)); area((-1.2,-1.8,1.9),c,46,1.2); area((1.5,-.9,1),c,14,1.2)
    for n,a,e in (('a',20,.35),('b',-50,.35),('c',-15,.1),('d',-90,.4)): cam((1.9*math.sin(math.radians(a)),-.15-1.9*math.cos(math.radians(a)),c[2]+e),c,62,560,560,f's_{n}.png')
    from PIL import Image
    W=Image.new('RGB',(2240,560)); [W.paste(Image.open(f's_{n}.png').convert('RGB'),(i*560,0)) for i,n in enumerate('abcd')]; W.save('s.png')
