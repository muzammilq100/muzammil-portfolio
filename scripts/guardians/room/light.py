from lib import *
OUT=''
SUN=Vector((-1,-.10,-.42)).normalized()
def lights(shafts=True):
    sc=bpy.context.scene; C=sc.collection
    def add(kind,nm,loc,e,col,at=None,**k):
        l=bpy.data.lights.new(nm,kind); l.energy=e; l.color=col
        for a,v in k.items(): setattr(l,a,v)
        o=bpy.data.objects.new(nm,l); C.objects.link(o); o.location=loc
        if at is not None: o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
        return o
    s=add('SUN','Sun',(8,2,5),34,(1,.60,.28),angle=.012); s.rotation_euler=SUN.to_track_quat('-Z','Y').to_euler()
    add('AREA','WindowSky',(3.05,1.7,1.75),75,(.72,.82,1),(0,1.7,1.0),size=1.4)
    add('POINT','LampLight',(-2.29,2.39,.86),9,(1,.55,.24),shadow_soft_size=.05); add('POINT','FireLight',(.62,3.60,.20),7,(1,.36,.09),shadow_soft_size=.06)
    add('AREA','Front',(-1.8,-6.5,4.2),210,(1,.86,.72),(0,1.5,1.0),size=4.0); add('AREA','Rim',(-3.5,8.0,6.0),420,(.55,.68,1),(0,2,3.6),size=3); add('AREA','TableGlow',(5.0,-3.4,3.2),60,(1,.66,.38),(1.5,-1.6,-.3),size=1.2)
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.020,.017,.020,1); w.node_tree.nodes['Background'].inputs[1].default_value=1
    # curtains of light: soft slices through the window along the sun's path
    if shafts:
        m=bpy.data.materials.new('shaft'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); a=nt.nodes.new('ShaderNodeAddShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); em=nt.nodes.new('ShaderNodeEmission'); t=nt.nodes.new('ShaderNodeTexImage'); t.image=img('shaft.png'); mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=.021; mu.name='K'; em.inputs[0].default_value=(1,.66,.34,1); nt.links.new(t.outputs[0],mu.inputs[0]); nt.links.new(mu.outputs[0],em.inputs[1]); nt.links.new(tr.outputs[0],a.inputs[0]); nt.links.new(em.outputs[0],a.inputs[1]); nt.links.new(a.outputs[0],out.inputs[0]); M['shaft']=m; SC['shaft']=1
        y0,y1=1.30,2.10; z0,z1=1.00,2.12; n=18
        for i in range(n):
            y=y0+(y1-y0)*(i+.5)/n; p=lambda u,v:Vector((2.44,y,z0+(z1-z0)*v))+SUN*(u*4.6)
            q=sheet(f'Shaft{i}',p,1,1,'shaft'); q.visible_shadow=False; q.visible_diffuse=False; q.visible_glossy=False
        r=random.Random(8); bm=bmesh.new()
        for i in range(420):
            u=r.random(); c=Vector((2.4,r.uniform(y0,y1),r.uniform(z0,z1)))+SUN*u*4.4
            if c.z<.03 or c.x<-2.45: continue
            bmesh.ops.create_icosphere(bm,subdivisions=1,radius=r.uniform(.0010,.0028),matrix=Matrix.Translation(c))
        me=bpy.data.meshes.new('Dust'); bm.to_mesh(me); bm.free(); mat('dust',(.9,.8,.65),rough=1,Emission_Color=(1,.7,.4,1),Emission_Strength=.35); link(me,'Dust','dust').visible_shadow=False
def setup(samples):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; c=sc.cycles; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.max_bounces=7; c.diffuse_bounces=4; c.glossy_bounces=3; c.transparent_max_bounces=28; c.sample_clamp_indirect=4; c.blur_glossy=1; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=0; sc.render.use_persistent_data=True; sc.render.image_settings.file_format='PNG'
def shot(fn,loc,at,lens,w,h,f=0,fstop=2.8,k=1):
    f=f or (Vector(at)-Vector(loc)).length
    sc=bpy.context.scene
    if not sc.camera: cd=bpy.data.cameras.new('c'); o=bpy.data.objects.new('Cam',cd); sc.collection.objects.link(o); sc.camera=o
    o=sc.camera; o.data.lens=lens; o.data.clip_start=.02; o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); d=o.data.dof; d.use_dof=f>0
    if f: d.focus_distance=f; d.aperture_fstop=fstop
    sc.render.resolution_x=int(w*k); sc.render.resolution_y=int(h*k); sc.render.filepath='/home/claude/w/room/'+(OUT+fn); bpy.ops.render.render(write_still=True)
