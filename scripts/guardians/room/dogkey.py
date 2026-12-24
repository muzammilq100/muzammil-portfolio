"""The key that winds the house: the three Dobermans of the painting, cast in relief, shiny black"""
import numpy as np,cv2,math,bpy,bmesh; from mathutils import Vector,Matrix,geometry
# outlines followed on the painting (pixels), ears and all
A=[(172,640),(163,560),(161,400),(155,330),(165,230),(173,130),(186,68),(212,112),(235,180),(248,226),(266,226),(273,170),(288,110),(301,60),(318,110),(334,180),(346,234),(398,246),(450,262),(498,298),(560,309),(640,318),(690,325),(712,345),(708,374),(680,397),(650,425),(600,443),(540,446),(470,442),(425,452),(398,480),(388,540),(384,600),(392,660),(300,690),(210,680)]
def spline(P,n=9):
    P=np.array(P,float); o=[]; N=len(P)
    for i in range(N):
        a,b,c,d=P[i-1],P[i],P[(i+1)%N],P[(i+2)%N]
        sharp=lambda q:False
        for k in range(n): t=k/n; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
def head(flip=False,rot=0,s=1.,ears='up'):
    """one head: outline and carved lines, in the key's own plane; the neck ends at 0,0"""
    P=list(A)
    if ears=='back': P=P[:4]+[(120,262),(60,250),(20,262),(70,292),(140,312),(176,300),(200,258),(236,228),(262,224)]+P[17:]
    o=np.array([290,640.])
    def f(q): q=(np.array(q,float)-o)*np.array([1,-1])/560.*s; q=q*np.array([-1,1]) if flip else q; c,sn=math.cos(rot),math.sin(rot); return q@np.array([[c,sn],[-sn,c]])
    lines=[('cut',[(706,392),(650,412),(600,424),(545,430),(505,420),(470,404)],7,1.0),('cut',[(400,300),(432,292),(462,306)],6,.8),('cut',[(404,318),(436,326),(462,314)],5,.8),('cut',[(676,342),(690,340),(700,350),(692,360)],6,1.),('cut',[(372,330),(362,390),(384,440)],9,.6),('ridge',[(470,300),(560,330),(640,336)],14,.6),('ridge',[(230,470),(226,560),(240,640)],22,.6),('ridge',[(330,480),(330,560),(320,650)],20,.5),('cut',[(286,470),(280,560),(286,650)],10,.5)]
    if ears=='up': lines+=[('cut',[(190,120),(196,190),(206,250),(200,290)],15,1.1),('cut',[(302,110),(300,170),(296,220)],10,1.)]
    else: lines+=[('cut',[(70,268),(130,276),(190,282)],10,1.)]
    dots=[((432,310),15,.9),((390,385),52,.9),((600,385),40,.5),((690,345),16,.5)]
    return f(spline(P)),[(k,np.array([f(q) for q in spline_open(l)]),w/560*s,h) for k,l,w,h in lines],[(f(c),r/560*s,h) for c,r,h in dots]
def front(s=1.):
    """the third head, face on: tall ears, narrow brow, long muzzle"""
    h=[(0,150),(34,146),(60,120),(74,80),(80,40),(90,-60),(84,-150),(70,-205),(52,-90),(40,-22),(20,-8)]
    P=[(-x,y) for x,y in h[:0:-1]]; P=[(x,y) for x,y in h]+P
    h=[(20,-10),(38,-26),(58,-110),(84,-215),(98,-120),(98,-30),(92,20),(86,60),(70,100),(56,140),(50,185),(40,222),(20,240),(0,244)]
    R=h; L=[(-x,y) for x,y in h[::-1][1:]]; P=R+L
    f=lambda q:np.array(q,float)*np.array([1,-1])/560.*s*1.05
    sym=lambda l:[l,[(-x,y) for x,y in l]]; ln=[]
    for l,w,hh,k in(([(84,-180),(76,-110),(72,-50)],14,1.1,'cut'),([(30,40),(50,30),(68,40)],7,1.1,'cut'),([(22,90),(26,150),(30,200)],8,.7,'cut'),([(0,216),(18,226),(34,216)],6,1.,'cut')): ln+=[(k,np.array([f(q) for q in spline_open(m)]),w/560*s,hh) for m in sym(l)]
    ln+=[('ridge',np.array([f(q) for q in spline_open([(0,-6),(0,80),(0,170)])]),26/560*s,.9)]
    return f(spline(P)),ln,[(f(c),r/560*s,hh) for c,r,hh in(((50,46),11,1.2),((-50,46),11,1.2),((0,196),20,1.1))]
def spline_open(P,n=10):
    P=np.array(P,float); o=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]
        for k in range(n): t=k/n; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-1]]
def cast(h,T,name,off,res=.0135):
    """an outline with rounded edges and carved lines, the same on both faces"""
    out,lines,dots=h; lo,hi=out.min(0)-.05,out.max(0)+.05; px=260; W=int((hi[0]-lo[0])*px)+1; H=int((hi[1]-lo[1])*px)+1; tp=lambda q:((np.array(q)-lo)*px)
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.round(tp(out)*16).astype(np.int32)],255,cv2.LINE_AA,4); D=cv2.distanceTransform((m>127).astype(np.uint8),cv2.DIST_L2,5)/px; e=np.clip(D/.075,0,1); z=.62+.38*np.sqrt(np.clip(1-(1-e)**2,0,1))+.22*np.clip(D/.16,0,1)
    for k,l,w,hh in lines:
        q=np.zeros((H,W),np.uint8); cv2.polylines(q,[np.round(tp(l)*16).astype(np.int32)],False,255,max(1,int(w*px*.8)),cv2.LINE_AA,4); q=cv2.GaussianBlur(q.astype(np.float32)/255,(0,0),max(1.,w*px*.45)); z+=(-.42 if k=='cut' else .22)*hh*q
    yy,xx=np.mgrid[0:H,0:W]
    for c,r,hh in dots: c=tp(c); g=np.exp(-((xx-c[0])**2+(yy-c[1])**2)/(2*(r*px*.62)**2)); z+=.24*hh*g
    z=cv2.GaussianBlur(z.astype(np.float32),(0,0),1.6); pts=[Vector(p) for p in out[::1]]; n0=len(pts); r=np.random.default_rng(2)
    xs=np.arange(lo[0],hi[0],res)
    for i,x in enumerate(xs):
        for y in np.arange(lo[1]+(i%2)*res/2,hi[1],res):
            a,b=tp((x,y)); 
            if 0<=int(b)<H and 0<=int(a)<W and D[int(b),int(a)]>res*.62: pts.append(Vector((x,y)))
    v,ed,fa,*_=geometry.delaunay_2d_cdt(pts,[(i,(i+1)%n0) for i in range(n0)],[list(range(n0))],1,1e-6)
    V=np.array([(p.x,p.y) for p in v]); q=tp(V); zz=np.array([z[min(H-1,max(0,int(round(b)))),min(W-1,max(0,int(round(a))))] for a,b in q]); fr=np.column_stack([V,zz*T/2+off]); bk=np.column_stack([V,-zz*T/2+off]); N=len(V); F=[tuple(f) for f in fa]; from collections import Counter; ec=Counter(); 
    for f in F:
        for i in range(3): a,b=f[i],f[(i+1)%3]; ec[(a,b)]+=1
    rim=[(a,b) for (a,b) in ec if (b,a) not in ec]; fs=F+[tuple(N+i for i in f[::-1]) for f in F]+[(b,a,N+a,N+b) for a,b in rim]
    me=bpy.data.meshes.new(name); me.from_pydata(np.vstack([fr,bk]).tolist(),[],fs); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def make(mat_black,brass):
    """in units of its own: x away from the house, y up; the collar at 0,0"""
    T=.17; big=cast(head(s=1.0),T,'d1',0); second=cast(head(flip=True,s=.86),T*.92,'d2',0); low=cast(front(1.05),T*1.5,'d3',0)
    big.data.transform(Matrix.Translation((.20,-.06,0))@Matrix.Rotation(.0,4,'Z')); second.data.transform(Matrix.Translation((-.22,-.10,0))); low.data.transform(Matrix.Translation((-.0,.02,0))); return [big,second,low]
if __name__=='__main__':
    import sys; sys.path.insert(0,'/home/claude/w/toys'); from lk import *
    bpy.ops.wm.read_factory_settings(use_empty=True); obs=make(None,None); m=bpy.data.materials.new('k'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.008,.008,.009,1); b.inputs['Roughness'].default_value=.16
    for o in obs:
        o.data.materials.append(m); [setattr(p,'use_smooth',True) for p in o.data.polygons]; o.data.set_sharp_from_angle(angle=.9); P=np.array([v.co[:] for v in o.data.vertices]); print('K',o.name,len(o.data.polygons),P.min(0).round(2),P.max(0).round(2))
    S,C=setup(); S.world.node_tree.nodes['Background'].inputs[0].default_value=(.35,.33,.3,1); C.data.type='ORTHO'; C.data.ortho_scale=2.6; out=[]
    for rot,loc in(((0,0,0),(0,.1,5)),((.75,.0,.45),None)):
        import mathutils; C.rotation_euler=rot; R=C.rotation_euler.to_matrix(); C.location=R@Vector((0,0,5))+Vector((0,.1,0)); S.render.filepath='/tmp/a.png'; bpy.ops.render.render(write_still=True); out.append(cv2.imread('/tmp/a.png'))
    cv2.imwrite('/tmp/key.jpg',np.hstack(out))
