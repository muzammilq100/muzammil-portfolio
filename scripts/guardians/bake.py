"""Step 2: the light. python3 bake.py <layer day0|sun|warm> <A B C V P ...> size samples -> stage/<at>_<layer>.npy"""
import bpy,sys,numpy as np,time,math
from mathutils import Vector
lay,ats,SIZE,SPP=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); O='/home/claude/w/web/stage/'; OUT=O+(sys.argv[5] if len(sys.argv)>5 else '')
bpy.ops.wm.open_mainfile(filepath=O+'prep.blend'); D=bpy.data; S=bpy.context.scene
S.render.engine='CYCLES'; c=S.cycles; c.device='CPU'; c.samples=SPP; c.use_adaptive_sampling=False; c.use_denoising=False; c.max_bounces=6; c.diffuse_bounces=5; c.glossy_bounces=1; c.transparent_max_bounces=10; c.sample_clamp_indirect=5; c.sample_clamp_direct=0; c.caustics_reflective=False; c.caustics_refractive=False; c.use_light_tree=True; S.render.threads_mode='AUTO'
ON={'closed':('Front','Rim','TableGlow','WindowSky','Sun'),'day0':('Front','Rim','TableGlow','WindowSky'),'sun':('Sun',),'warm':('LampLight','FireLight')}[lay]
for o in D.objects:
    if o.type=='LIGHT': o.hide_render=o.name not in ON
if lay=='closed':   # the fronts shut: the light on the outside of the house before a visitor opens it
    from mathutils import Matrix
    for n,s_ in(('Facade.L',1),('Facade.R',-1)): o=D.objects[n]; h=o.matrix_world.translation.copy(); o.matrix_world=Matrix.Translation(h+Vector((.075*s_,0,0)))@Matrix.Rotation(s_*math.radians(104),4,'Z')@Matrix.Translation(-h)@o.matrix_world
S.world.node_tree.nodes['Background'].inputs[1].default_value=1 if lay in('day0','closed') else 0
for m in D.materials:
    if not m.node_tree: continue
    b=m.node_tree.nodes.get('Principled BSDF'); 
    if not b: continue
    for l in list(b.inputs['Normal'].links): m.node_tree.links.remove(l)
    b.inputs['Coat Weight'].default_value=0; b.inputs['Metallic'].default_value=0
    e=(m.name in('evening',) and lay in('day0','closed')) or (m.name in('ember','bulb','shade') and lay=='warm')
    if not e:
        b.inputs['Emission Strength'].default_value=0
PASS={'DIRECT','INDIRECT'}
def nodes(img,obs):
    for m in {s.material for o in obs for s in o.material_slots}:
        n=m.node_tree.nodes.get('BK') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name='BK'; n.image=img; m.node_tree.nodes.active=n
def go(obs,ps,**k):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.bake(type='DIFFUSE',pass_filter=ps,use_clear=True,**k)
for at in ats:
    t0=time.time(); ps=PASS if not(lay=='sun' and at!='C') else {'INDIRECT'}
    if at in 'ABC':
        obs=[o for o in D.objects if o.type=='MESH' and o.get('at')==at]
        for o in obs: o.data.uv_layers.active=o.data.uv_layers['Light']
        img=D.images.new('bk'+at,SIZE,SIZE,alpha=True,float_buffer=True); img.colorspace_settings.name='Non-Color'; img.generated_color=(0,0,0,0); nodes(img,obs); go(obs,ps,margin=0); a=np.empty(SIZE*SIZE*4,np.float32); img.pixels.foreach_get(a); np.save(OUT+f'{at}_{lay}.npy',a.reshape(SIZE,SIZE,4))
    else:
        if at=='V': obs=[o for o in D.objects if o.type=='MESH' and o.get('at')=='V']
        else:   # P: a lattice of tiny cubes; each face tells what light comes from its side
            X=np.linspace(-2.25,2.25,8); Y=np.linspace(-1.2,3.45,8); Z=np.array([.10,.35,.75,1.3,2.0,2.45]); np.savez(O+'probe_grid.npz',X=X,Y=Y,Z=Z); r=.006; vs=[];fs=[]; q=[(1,2,6,5),(0,4,7,3),(3,7,6,2),(0,1,5,4),(4,5,6,7),(0,3,2,1)]
            for z in Z:
                for y in Y:
                    for x in X: i=len(vs); vs+=[(x+sx*r,y+sy*r,z+sz*r) for sz in(-1,1) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))]; fs+=[tuple(i+k for k in f) for f in q]
            me=D.meshes.new('P'); me.from_pydata(vs,[],fs); m=D.materials.new('P'); m.use_nodes=True; me.materials.append(m); o=D.objects.new('P',me); S.collection.objects.link(o); o.visible_diffuse=o.visible_shadow=o.visible_glossy=False; obs=[o]
        for o in obs: 
            at_=o.data.color_attributes.new('BK','FLOAT_COLOR','CORNER'); o.data.color_attributes.active_color=at_
        go(obs,ps,target='VERTEX_COLORS'); out={}
        for o in obs: a=np.empty(len(o.data.loops)*4,np.float32); o.data.color_attributes['BK'].data.foreach_get('color',a); out[o.name]=a.reshape(-1,4)[:,:3]
        np.savez(OUT+f'{at}_{lay}.npz',**out)
    print('BAKED',at,lay,round(time.time()-t0),'s',flush=True)
