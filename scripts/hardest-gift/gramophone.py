"""The gramophone Muzammil supplied: pictures assigned and shrunk, everything joined
but the record, which turns.   python3 gramophone.py <raw.glb> <textures dir> <stage dir>"""
import bpy, sys, math, numpy as np
from mathutils import Vector, Matrix
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
raw, tex, out = sys.argv[1:4]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=raw); bpy.context.view_layer.update()
def pic(n, s, o, mode='RGB'): Image.open(f'{tex}/{n}.png').convert(mode).resize((s, s), Image.LANCZOS).save(f'{out}/{o}.png'); return f'{out}/{o}.png'
A = pic('base_col', 2048, 't_gram'); V = pic('base_col_1', 1024, 't_vinyl'); N = pic('Nrm', 1024, 't_gram_n'); NV = pic('Nrm_2', 1024, 't_vinyl_n')
def orm(r, m, o, s=1024): r = Image.open(f'{tex}/{r}.png').convert('L').resize((s, s), Image.LANCZOS); m = Image.open(f'{tex}/{m}.png').convert('L').resize((s, s), Image.LANCZOS); Image.merge('RGB', (Image.new('L', (s, s), 255), r, m)).save(f'{out}/{o}.png'); return f'{out}/{o}.png'
O = orm('Rough', 'Metal', 't_gram_o'); OV = orm('Rough_4', 'Metal_5', 't_vinyl_o')
def mat(name, c, n, o):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']
    def im(f, srgb): i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(f); i.image.colorspace_settings.name = 'sRGB' if srgb else 'Non-Color'; return i
    t.links.new(im(c, 1).outputs[0], b.inputs['Base Color']); s = t.nodes.new('ShaderNodeSeparateColor'); t.links.new(im(o, 0).outputs[0], s.inputs[0]); t.links.new(s.outputs[1], b.inputs['Roughness']); t.links.new(s.outputs[2], b.inputs['Metallic']); nm = t.nodes.new('ShaderNodeNormalMap'); t.links.new(im(n, 0).outputs[0], nm.inputs[1]); t.links.new(nm.outputs[0], b.inputs['Normal']); return m
G, VI = mat('gram', A, N, O), mat('vinyl', V, NV, OV); obs = [o for o in bpy.data.objects if o.type == 'MESH']
for o in obs:
    q = np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]); print('PART', o.name, q.min(0).round(0), q.max(0).round(0)); v = 'vinyl_01' in o.name; o.data.materials.clear(); o.data.materials.append(VI if v else G)
# the lid, swung fully open about its hinge so the turning record is seen
for o in obs:
    if 'lid_01' in o.name: o.matrix_world = Matrix.Translation((57, 0, 88)) @ Matrix.Rotation(math.radians(52), 4, 'Y') @ Matrix.Translation((-57, 0, -88)) @ o.matrix_world
def join(l, name): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in l]; bpy.context.view_layer.objects.active = l[0]; bpy.ops.object.join() if len(l) > 1 else None; o = l[0]; o.name = o.data.name = name; return o
junk = [o for o in obs if 'Plane001' in o.name]; dl = [o for o in obs if 'vinyl_01' in o.name]; rl = [o for o in obs if o not in junk and o not in dl]; d = join(dl, 'MOVE_disc'); rest = join(rl, 'gram_body')
for o in junk: bpy.data.objects.remove(o)
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active = d; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply()
for o in (d, rest):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.01); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth(); o.data.set_sharp_from_angle(angle=math.radians(42))
bpy.context.scene.cursor.location = (0, 0, 0); p = np.array([v.co[:] for v in d.data.vertices]); c = Vector((p.min(0) + p.max(0)) / 2); d.data.transform(Matrix.Translation(-c)); d.location = c
bpy.ops.export_scene.gltf(filepath=out + '/gramophone.glb', export_apply=True); print('disc', len(d.data.polygons), 'body', len(rest.data.polygons))
