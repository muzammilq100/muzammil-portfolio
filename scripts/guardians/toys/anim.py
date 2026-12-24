import bpy,math
from mathutils import Vector,Quaternion,Matrix
FPS=30; X,Y,Z=(1,0,0),(0,1,0),(0,0,1); pi=math.pi; LOOP=.8
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(b-a))))
def swing(ph):
    """one arm: rests on the skin at 0, floats out, comes back fast"""
    ph%=1; return math.sin(pi*ph**1.45)**.9 if 0<ph<1 else 0
def hits(ph): return math.exp(-((ph%.5)/.055))
def drum(ph,amp=1.,key=True):
    """ph counts loops; left lands on 0, right on a half"""
    L,R=swing(ph),swing(ph+.5); s=math.sin(2*pi*ph); h=hits(ph)*amp; p={}
    p['arm.L']=[(Z,21*L*amp),(X,-5*L*amp)]; p['arm.R']=[(Z,-21*R*amp),(X,-5*R*amp)]
    p['body']=[(Y,2.2*math.cos(2*pi*ph)*amp),(X,-1.2*h)]; p['head']=[(Z,8*s*amp),(Y,-3.2*math.cos(2*pi*ph)*amp),(X,4.5*h)]
    p['drum']=[(Y,1.6*h*(1 if ph%1<.5 else -1))]
    for n,sg in (('L',1),('R',-1)): p['ear.'+n]=[(Z,sg*(5+6*math.sin(4*pi*ph-1.1))*amp)]
    for i in range(4): p[f'trunk{i+1}']=[(Y,3.2*math.sin(2*pi*ph-.55*(i+1))*amp),(X,-1.6*math.sin(4*pi*ph-.6*i)*amp)]
    if key: p['key']=[(Y,-180*ph)]
    return p
def add(p,q):
    for k,v in q.items(): p[k]=p.get(k,[])+v
    return p
def wind(t):          # 2.0 s: three turns of the key, then he looks at you
    p={}; a=0; j=0
    for k in range(3): u=ss(k*.50,k*.50+.34,t); a+=180*u; j+=math.sin(pi*u)
    p['key']=[(Y,a)]; tr=math.sin(t*70)*.55*j; p['body']=[(Y,2.6*j),(Z,tr)]; p['head']=[(Y,-2*j),(Z,14*ss(.1,.5,t)*(1-ss(1.45,1.7,t))),(X,3*ss(1.55,1.68,t)*(1-ss(1.72,1.95,t)))]
    e=26*ss(.1,.3,t)*(1-ss(1.50,1.56,t)); p['eye.L']=[(Z,e)]; p['eye.R']=[(Z,e)]
    for n,sg in (('L',1),('R',-1)): p['ear.'+n]=[(Z,sg*9*math.exp(-((t-1.66)/.10)**2))]; p['arm.'+n]=[(Z,sg*21*swing(.62)*ss(1.6,1.95,t)*(0 if n=='L' else 0))]
    return p,(0,0,0,0)
def play(t): return drum(t/LOOP),(0,0,0,0)
def path(t):          # bump-and-go: forward, bump, back, turn, forward   -> x,y,heading,distance rolled
    v1=1.05; d=v1*min(t,1.35); y=-d; h=0; x=0; roll=d
    if t>1.35: b=.16*ss(1.35,1.62,t); y+=b; roll-=b
    h=118*ss(1.60,2.45,t); r=math.radians(h)
    if t>2.40: e=v1*(t-2.40)*ss(2.40,2.70,t)**.5; x+=math.sin(r)*e; y-=math.cos(r)*e; roll+=e
    return x,y,h,roll
def drive(t):
    p=drum(t/LOOP); x,y,h,roll=path(t); j=math.exp(-((t-1.38)/.05)**2) if t<1.38 else math.exp(-(t-1.38)/.16)*math.cos((t-1.38)*26)
    add(p,{'body':[(X,7*j if t>1.2 else 0)],'head':[(X,9*j if t>1.2 else 0),(Z,16*math.sin(pi*ss(1.5,2.5,t)))]}); a=-math.degrees(roll/.07)
    p['axle.front']=[(X,-a)]; p['axle.back']=[(X,-a)]; return p,(x,y,h,roll)
def down(t):          # 4.0 s: the spring gives out; one last tap when you think he has stopped
    ph=0; k=1/LOOP; T=2.15; ph=k*(t-t*t/(2*T)) if t<T else k*T/2; ph=ph if t<T else ph
    full=k*T/2; end=round(full*2)/2; ph*=end/full; am=1-.35*ss(0,T,t); p=drum(ph,am)
    dr=ss(1.5,2.6,t)*(1-.18*ss(3.05,3.12,t)*(1-ss(3.12,3.5,t))); add(p,{'head':[(X,15*dr)],'trunk2':[(X,9*dr)],'trunk3':[(X,12*dr)],'trunk4':[(X,10*dr)],'ear.L':[(Z,-7*dr)],'ear.R':[(Z,7*dr)]})
    u=(t-2.72)/.42
    if 0<u<1: add(p,{'arm.R':[(Z,-15*math.sin(pi*u**1.7)**.9)],'key':[(Y,-24*ss(0,1,u))]})
    elif u>=1: add(p,{'key':[(Y,-24)]})
    z=ss(3.35,3.45,t); add(p,{'eye.L':[(X,-9*z)],'eye.R':[(X,-9*z)]}); return p,(0,0,0,0)
def apply(A,p,root=(0,0,0,0),z0=0):
    for b in A.pose.bones:
        b.rotation_mode='QUATERNION'; R=b.bone.matrix_local.to_3x3().inverted(); q=Quaternion()
        for ax,dg in p.get(b.name,[]): q=Quaternion(R@Vector(ax),math.radians(dg))@q
        b.rotation_quaternion=q
    r=A.pose.bones['root']; R=r.bone.matrix_local.to_3x3().inverted(); r.location=R@Vector((root[0],root[1],z0)); r.rotation_quaternion=Quaternion(R@Vector(Z),math.radians(root[2]))
ACTS=[('Wind',wind,2.0),('Drum',play,LOOP),('Drive',drive,4.0),('RunDown',down,4.0)]
def bake(A):
    A.animation_data_create(); sc=bpy.context.scene; sc.render.fps=FPS
    for nm,f,T in ACTS:
        ac=bpy.data.actions.new(nm); A.animation_data.action=ac; n=round(T*FPS); last={}
        for i in range(n+1):
            p,r=f(i/FPS); apply(A,p,r)
            for b in A.pose.bones:
                q=b.rotation_quaternion
                if b.name in last and last[b.name].dot(q)<0: b.rotation_quaternion=-q
                last[b.name]=b.rotation_quaternion.copy(); b.keyframe_insert('rotation_quaternion',frame=i)
            A.pose.bones['root'].keyframe_insert('location',frame=i)
        tr=A.animation_data.nla_tracks.new(); tr.name=nm; st=tr.strips.new(nm,0,ac); tr.mute=True; A.animation_data.action=None
    apply(A,{})
if __name__=='__main__':
    bpy.ops.wm.open_mainfile(filepath='elephant.blend'); A=bpy.data.objects['ElephantRig']; bake(A); bpy.ops.wm.save_as_mainfile(filepath='elephant_rig.blend')
    for o in bpy.data.objects: o.select_set(o.name in('Elephant','ElephantRig'))
    for t in A.animation_data.nla_tracks: t.mute=False
    bpy.ops.export_scene.gltf(filepath='Drummer elephant.glb',use_selection=True,export_animation_mode='NLA_TRACKS',export_image_format='AUTO',export_yup=True)
