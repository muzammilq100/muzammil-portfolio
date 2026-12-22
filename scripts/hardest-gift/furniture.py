"""The new furniture, made ready for the bake: the coffee table and the stool Muzammil
supplied, and a wooden box record player modelled here.
  python3 furniture.py <table.fbx> <table.png> <stool.fbx> <stool.png> <planks.jpg> <stage dir>"""
import bpy, bmesh, sys, math, numpy as np
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw, ImageFilter, ImageFont
tf, tt, sf, st, planks, out = sys.argv[1:7]
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name, img=None, col=(1, 1, 1), rough=.6, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if img: i = m.node_tree.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(img); m.node_tree.links.new(i.outputs[0], b.inputs['Base Color'])
    return m
def save(f): bpy.ops.export_scene.gltf(filepath=out + '/' + f, export_apply=True, export_yup=True)
def only(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
def fbx(f, name, m):
    bpy.ops.import_scene.fbx(filepath=f); o = [x for x in bpy.data.objects if x.type == 'MESH'][0]; only(o); bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(); o.name = o.data.name = name; o.data.materials.clear(); o.data.materials.append(m); return o
reset(); Image.open(tt).convert('RGB').resize((1024, 1024), Image.LANCZOS).save(out + '/t_table.png')
o = fbx(tf, 'table', mat('table', out + '/t_table.png')); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = 9000 / (len(o.data.polygons)); bpy.ops.object.modifier_apply(modifier='d'); bpy.ops.object.shade_smooth(); save('table.glb'); print('table', len(o.data.polygons))
reset(); Image.open(st).convert('RGB').save(out + '/t_stool.png'); o = fbx(sf, 'stool', mat('stool', out + '/t_stool.png', rough=.8))
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-4); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
parts = [x for x in bpy.data.objects if x.type == 'MESH']; seat = max(parts, key=lambda x: max(v.co.z for v in x.data.vertices)); only(seat)      # only the cushion is rounded; the legs keep their shape
q = seat.modifiers.new('s', 'SUBSURF'); q.levels = 2; bpy.ops.object.modifier_apply(modifier='s'); bpy.ops.object.shade_smooth()
for x in parts:
    if x is not seat: only(x); bpy.ops.object.shade_smooth(); x.data.set_sharp_from_angle(angle=math.radians(50))
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active = seat; bpy.ops.object.join(); o = seat; o.name = o.data.name = 'stool'
save('stool.glb'); print('stool', len(o.data.polygons))
# --- the record player
rng = np.random.default_rng(3)
w = Image.open(planks).convert('RGB').crop((60, 100, 560, 2040)).resize((512, 1024)); a = np.asarray(w).astype(np.float32) / 255; g = a.mean(-1, keepdims=True); g = (g - g.min()) / (g.max() - g.min()); a = np.array([.13, .045, .02]) * (1 - g) + np.array([.52, .25, .12]) * g; Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(out + '/t_wood.png')
N = 1024; y, x = np.mgrid[0:N, 0:N]; r = np.hypot(x - N / 2 + .5, y - N / 2 + .5) / (N / 2); th = np.arctan2(y - N / 2, x - N / 2)
v = .035 + .02 * np.sin(r * 700) + .012 * rng.standard_normal((N // 2 + N, 1))[(r * N / 2).astype(int), 0]; v += .05 * np.exp(-((np.cos(th * 1 + .5)) / .16) ** 2) * (r > .36); v = np.where((np.abs(r - .52) < .006) | (np.abs(r - .69) < .005) | (np.abs(r - .84) < .005), .012, v)
im = np.repeat(np.clip(v, .01, .3)[..., None], 3, -1) * np.array([1, .97, .95]); lab = r < .335; im[lab] = np.array([.42, .05, .035]); im[(np.abs(r - .315) < .006) | (np.abs(r - .13) < .004)] = np.array([.75, .55, .25]); im[r < .02] = .02
D = Image.fromarray((im * 255).astype(np.uint8)); dr = ImageDraw.Draw(D)
try: f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', 26); f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', 17)
except Exception: f1 = f2 = ImageFont.load_default()
for yy, t, f in ((-104, 'Kabhi Hum', f1), (-76, 'Khoobsurat Thay', f1), (74, 'Nayyara Noor', f2), (98, '33 1/3 RPM', f2)): dr.text((N / 2, N / 2 + yy), t, font=f, fill=(214, 172, 96), anchor='mm')
D.save(out + '/t_disc.png')
c = rng.standard_normal((512, 512)); c = (c - c.min()) / (c.max() - c.min()); c = np.asarray(Image.fromarray((c * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))).astype(np.float32) / 255; weave = .5 + .5 * np.sin(np.arange(512) * 1.6)[None] * np.sin(np.arange(512) * 1.6)[:, None]; Image.fromarray((np.clip(np.array([.33, .05, .05]) * (.55 + .5 * c + .25 * weave)[..., None], 0, 1) * 255).astype(np.uint8)).save(out + '/t_felt.png')
reset(); T, R = Matrix.Translation, Matrix.Rotation; S = lambda *k: Matrix.Diagonal((*k, 1))
M = {'case': mat('case', out + '/t_wood.png', rough=.45), 'felt': mat('felt', out + '/t_felt.png', rough=1), 'brass': mat('brass', None, (.62, .42, .17), .32, .55), 'disc': mat('disc', out + '/t_disc.png', rough=.28), 'black': mat('black', None, (.02, .02, .02), .5)}
obs = {k: bmesh.new() for k in ('player_case', 'player_felt', 'MOVE_brass', 'MOVE_disc')}
def box(k, sx, sy, sz, m, bevel=.004):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1, matrix=S(sx, sy, sz)); bmesh.ops.bevel(b, geom=b.edges[:], offset=bevel, segments=3, profile=.6, affect='EDGES'); b.transform(m); me = bpy.data.meshes.new('t'); b.to_mesh(me); obs[k].from_mesh(me); b.free()
def cyl(k, r1, r2, h, m, n=48, bevel=0):
    b = bmesh.new(); bmesh.ops.create_cone(b, cap_ends=True, segments=n, radius1=r1, radius2=r2, depth=h)
    if bevel: bmesh.ops.bevel(b, geom=[e for e in b.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6 and len(e.link_faces) == 2], offset=bevel, segments=2, profile=.6, affect='EDGES')
    b.transform(m); me = bpy.data.meshes.new('t'); b.to_mesh(me); obs[k].from_mesh(me); b.free()
def tube(k, pts, rad, n=10):
    b = bmesh.new(); P = [Vector(p) for p in pts]; rings = []
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); q = t.to_track_quat('Z', 'Y'); rings.append([b.verts.new(p + q @ Vector((rad * math.cos(a), rad * math.sin(a), 0))) for a in np.linspace(0, 2 * math.pi, n, False)])
    for i in range(len(rings) - 1):
        for j in range(n): b.faces.new((rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]))
    b.faces.new(rings[0][::-1]); b.faces.new(rings[-1]); me = bpy.data.meshes.new('t'); b.to_mesh(me); obs[k].from_mesh(me); b.free()
W, Dp, H = .40, .335, .115
for m in (T((0, -Dp / 2 + .007, H / 2)) @ S(1, 1, 1),): box('player_case', W, .014, H, m)
box('player_case', W, .014, H, T((0, Dp / 2 - .007, H / 2))); box('player_case', .014, Dp - .026, H, T((-W / 2 + .0075, 0, H / 2 - .0005))); box('player_case', .014, Dp - .026, H, T((W / 2 - .0075, 0, H / 2 - .0005))); box('player_case', W + .016, Dp + .016, .014, T((0, 0, .007)))
box('player_felt', W - .02, Dp - .02, .008, T((0, 0, H - .018)), .001)
lid = T((0, Dp / 2, H + .004)) @ R(math.radians(-104), 4, 'X') @ T((0, -Dp / 2, .02))     # the lid, leaning back on its hinges
box('player_case', W, Dp, .012, lid @ T((0, 0, .016)))
for m, sx, sy in (((-W / 2 + .0065, 0), .012, Dp - .022), ((W / 2 - .0065, 0), .012, Dp - .022), ((0, -Dp / 2 + .006), W, .012), ((0, Dp / 2 - .006), W, .012)): box('player_case', sx, sy, .04, lid @ T((*m, 0)), .003)
box('player_felt', W - .026, Dp - .026, .004, lid @ T((0, 0, .008)), .001)
cx, cy, top = -.042, -.008, H - .014
cyl('MOVE_brass', .146, .146, .012, T((cx, cy, top + .008)), 72, .002); cyl('MOVE_disc', .15, .15, .0024, T((cx, cy, top + .0156)), 96); cyl('MOVE_brass', .0032, .0026, .012, T((cx, cy, top + .021)), 14, .001)
ax, ay = .158, .105; cyl('MOVE_brass', .024, .021, .014, T((ax, ay, top + .007)), 32, .003); cyl('MOVE_brass', .011, .009, .03, T((ax, ay, top + .026)), 24, .002)
tube('MOVE_brass', [(ax + .004, ay + .045, top + .044), (ax, ay, top + .046), (ax - .006, ay - .05, top + .046), (ax - .012, ay - .1, top + .044), (ax - .03, ay - .135, top + .04), (ax - .058, ay - .152, top + .034), (ax - .078, ay - .158, top + .03)], .0042, 12)
cyl('MOVE_brass', .012, .012, .024, T((ax + .005, ay + .055, top + .044)) @ R(math.pi / 2, 4, 'X'), 24, .003); hd = T((ax - .094, ay - .161, top + .0275)) @ R(math.radians(12), 4, 'Z'); box('MOVE_brass', .034, .017, .01, hd, .002); cyl('MOVE_brass', .0008, .0002, .008, hd @ T((-.012, 0, -.007)) @ R(math.pi, 4, 'X'), 8)
for i in range(2): cyl('MOVE_brass', .0125, .0105, .016, T((.166, -.135 + i * .04, top + .008)), 28, .002)
for sx in (-.12, .12): box('MOVE_brass', .035, .006, .02, T((sx, Dp / 2 + .001, H - .002)), .001)
box('MOVE_brass', .045, .005, .022, T((0, -Dp / 2 - .001, H - .018)), .001)
for k, b in obs.items():
    me = bpy.data.meshes.new(k); b.to_mesh(me); o = bpy.data.objects.new(k, me); bpy.context.scene.collection.objects.link(o); me.materials.append(M[{'player_case': 'case', 'player_felt': 'felt', 'MOVE_brass': 'brass', 'MOVE_disc': 'disc'}[k]]); only(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.cube_project(cube_size=.45); bpy.ops.object.mode_set(mode='OBJECT')
    if k == 'MOVE_disc':
        for l in me.loops: v = me.vertices[l.vertex_index].co; me.uv_layers[0].data[l.index].uv = ((v.x - cx) / .30 + .5, (v.y - cy) / .30 + .5)
    bpy.ops.object.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(40))
    if k == 'MOVE_disc': o.location = (0, 0, 0); me.transform(T((-cx, -cy, -(top + .0156)))); o.location = (cx, cy, top + .0156)
save('player.glb'); print('player', {o.name: len(o.data.polygons) for o in bpy.data.objects})
