import bpy,sys,cv2,numpy as np; sys.path.insert(0,'/home/claude/w/noor'); import view; from mathutils import Vector
def load(f): bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'/home/claude/w/web/raw/{f}.glb'); view.setup(12,.35); bpy.data.lights['s'].energy=2.5
def one(roots,p,a,l=60,s=460):
    keep=set(); 
    for r in roots: keep|={r}|set(bpy.data.objects[r].children_recursive[i].name for i in range(len(bpy.data.objects[r].children_recursive)))
    for o in bpy.data.objects:
        if o.type=='MESH': o.hide_render=o.name not in keep
    return view.shot(p,a,l,s,s)
R=[]
load('props3'); R+=[one(['Easel','Stretcher'],(1.6,-2.6,1.4),(0,.1,.95)),one(['Stool'],(.6,-1.1,1.0),(0,0,.45)),one(['Turned'],(.6,-1.8,.8),(0,0,.3)),one(['Candle2'],(.1,-.25,.45),(0,.05,.03)),one(['Brush','Phone'],(.1,-.3,.4),(0,0,0)),one(['Plate','Knob'],(.25,-.5,.15),(0,0,0),70),one(['Track'],(1.5,-2.6,1.6),(0,0,0)),one(['Coat'],(.3,-.6,.45),(0,0,.05)),one(['HisBooks','Dinner'],(.3,-.6,.45),(0,0,.05)),one(['Petal'],(.05,-.15,.12),(0,0,.01))]
load('train15'); bpy.data.objects['Carriage'].location=(-.135,0,0); R+=[one(['Engine','Carriage'],(.30,-.16,.09),(.0,0,.05),75),one(['Engine'],(.30,-.03,.05),(.03,0,.052),110),one(['Engine','Carriage'],(-.05,-.42,.12),(-.06,0,.045),70)]
load('book15'); R+=[one(['Book15'],(.12,-.62,.36),(0,0,.12),70),one(['Book15'],(-.35,-.42,.20),(0,0,.12),70)]
R+=[np.zeros_like(R[0])]*(-len(R)%5); cv2.imwrite('/tmp/v/p3.jpg',np.vstack([np.hstack(R[i:i+5]) for i in range(0,len(R),5)]))
