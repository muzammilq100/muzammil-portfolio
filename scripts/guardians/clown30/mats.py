import bpy,numpy as np
SK=[4264,4480,4811,5000,2334,2570,2733,2885,2971,3071,3119,3357,3518,3670,3756,3856]; EY=[5111,5152]
def mat(n,col,nrm,rough,alpha=False):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(col,check_existing=True); nt.links.new(t.outputs[0],b.inputs['Base Color'])
    if alpha: nt.links.new(t.outputs[1],b.inputs['Alpha']); m.blend_method='CLIP'
    if nrm: q=nt.nodes.new('ShaderNodeTexImage'); q.image=bpy.data.images.load(nrm,check_existing=True); q.image.colorspace_settings.name='Non-Color'; k=nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(q.outputs[0],k.inputs['Color']); nt.links.new(k.outputs[0],b.inputs['Normal'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Specular IOR Level'].default_value=.35; return m
def dress(o,cloth=('pack/Tex_Mesh_Clown.png',None)):
    me=o.data; D='/home/claude/w/clown30/'; me.materials.clear()
    me.materials.append(mat('cloth',D+cloth[0],cloth[1] and D+cloth[1],.95,cloth[1] is not None)); me.materials.append(mat('skin',D+'t_skin.png',D+'n_skin.png',.62)); me.materials.append(mat('eyes',D+'t_skin.png',None,.12))
    pt=np.array([a.value for a in me.attributes['part'].data]); uv=me.uv_layers[0].data
    for p in me.polygons:
        k=pt[p.vertices[0]]; p.use_smooth=True; p.material_index=1 if k in SK else 2 if k in EY else 0
        if p.material_index:
            for l in p.loop_indices: u=uv[l].uv; uv[l].uv=(u[0]/.64,(u[1]-.555)/.445)
