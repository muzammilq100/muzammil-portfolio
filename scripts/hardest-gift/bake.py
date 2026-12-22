"""Step 2: the light.
Bakes the room twice in Cycles, with the furniture that used to be there and with
what is there now, and corrects the existing light maps by the difference (so the
look of the room is kept, without the shadows of things that are gone). The new
furniture gets a light map of its own (C), in the same units.
  python3 bake.py <stage dir> <lm in dir> <extras.json> <out dir> [size] [samples]
stage: room_struct.glb, gone.glb. Coordinates in extras.json are three.js ones (y up)."""
import bpy, sys, json, math, os, numpy as np, cv2
from mathutils import Vector, Matrix
stage, lmin, exf, out = sys.argv[1:5]; SIZE = int(sys.argv[5]) if len(sys.argv) > 5 else 1024; SPP = int(sys.argv[6]) if len(sys.argv) > 6 else 64
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.use_denoising = False
S.cycles.max_bounces = 5; S.cycles.diffuse_bounces = 5; S.cycles.sample_clamp_indirect = 6
B = lambda x, y, z: Vector((x, -z, y))
def load(f):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); return [o for o in bpy.data.objects if o not in before]
def avg(img):
    a = np.empty(img.size[0] * img.size[1] * 4, np.float32); img.pixels.foreach_get(a); a = a.reshape(-1, 4)[::97, :3]; return a.mean(0) ** 2.2
STONE = {'medieval_blocks_03': (.16, .14, .11), 'large_sandstone_blocks_01': (.2, .17, .13), 'grey_plaster_02': (.3, .28, .25), 'brown_planks_09': (.09, .055, .035)}
def flat(o, col=None):
    """a plain matte material of the piece's average colour (enough for bounced light)"""
    for s in o.material_slots:
        m = s.material; c = col
        if c is None:
            c = (.25, .22, .18)
            for k, v in STONE.items():
                if k in m.name: c = v
            for n in (m.node_tree.nodes if m.node_tree else []):
                if n.type == 'TEX_IMAGE' and n.image and n.outputs[0].is_linked: c = tuple(avg(n.image)); break
        n = bpy.data.materials.new('flat'); n.use_nodes = True; b = n.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = (*[min(.8, float(x)) for x in c], 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
        s.material = n
room = load(stage + '/room_struct.glb'); gone = load(stage + '/gone.glb')
bake = {}
for o in room + gone:
    if o.type == 'MESH': flat(o)
for o in room: 
    if o.type == 'MESH' and o.get('bake') in 'AB': bake.setdefault(o['bake'], []).append(o)
# --- the new furniture
extras = json.load(open(exf)); new = []
def standin(kind):
    import bmesh
    def ob(name, col):
        me = bpy.data.meshes.new(name); o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
        m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = .6; me.materials.append(m); return o
    def add(o, fn, M=Matrix(), **k):
        bm = bmesh.new(); bm.from_mesh(o.data); fn(bm, matrix=M, **k); bm.to_mesh(o.data); bm.free()
    T, R = Matrix.Translation, Matrix.Rotation; Sc = lambda x, y, z: Matrix.Diagonal((x, y, z, 1)); cyl = bmesh.ops.create_cone; cube = bmesh.ops.create_cube
    r = []
    if kind == 'stool':
        w = ob('stool_wood', (.11, .045, .02)); c = ob('stool_cushion', (.22, .03, .035))
        for i in range(4):
            a = math.pi / 4 + i * math.pi / 2; add(w, cyl, T((.13 * math.cos(a), .13 * math.sin(a), .2)), cap_ends=True, segments=14, radius1=.014, radius2=.022, depth=.4)
        add(w, cyl, T((0, 0, .41)), cap_ends=True, segments=40, radius1=.19, radius2=.19, depth=.04)
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=20, radius=1)
        for v in bm.verts: v.co.z = math.copysign(abs(v.co.z) ** .6, v.co.z); v.co.x *= .19; v.co.y *= .19; v.co.z = .465 + v.co.z * .042
        bm.to_mesh(c.data); bm.free(); r = [w, c]
    if kind == 'table':
        w = ob('table_wood', (.10, .045, .022)); add(w, cube, T((0, 0, .375)) @ Sc(.92, .44, .035), size=1); add(w, cube, T((0, 0, .335)) @ Sc(.82, .36, .05), size=1)
        for x in (-.4, .4):
            for y in (-.17, .17): add(w, cyl, T((x, y, .165)), cap_ends=True, segments=16, radius1=.014, radius2=.026, depth=.33)
    
        r = [w]
    if kind == 'player':
        w = ob('player_case', (.13, .055, .025)); m = ob('player_metal', (.55, .45, .3)); d = ob('MOVE_disc', (.012, .012, .013)); lb = ob('MOVE_label', (.45, .06, .04))
        add(w, cube, T((0, 0, .06)) @ Sc(.42, .34, .12), size=1); add(w, cube, T((0, .185, .22)) @ R(math.radians(-14), 4, 'X') @ Sc(.42, .03, .22), size=1)
        add(m, cyl, T((-.04, -.01, .125)), cap_ends=True, segments=48, radius1=.145, radius2=.145, depth=.012)
        add(d, cyl, T((-.04, -.01, .134)), cap_ends=True, segments=64, radius1=.148, radius2=.148, depth=.003); add(lb, cyl, T((-.04, -.01, .1362)), cap_ends=True, segments=32, radius1=.048, radius2=.048, depth=.0015)
        add(m, cyl, T((.155, .11, .15)), cap_ends=True, segments=20, radius1=.022, radius2=.018, depth=.05)
        a, b = Vector((.155, .11, .168)), Vector((.05, -.06, .15)); q = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
        add(m, cyl, T((a + b) / 2) @ q, cap_ends=True, segments=12, radius1=.006, radius2=.005, depth=(b - a).length); add(m, cube, T(b) @ q @ Sc(.018, .014, .035), size=1)
        for i in range(2): add(m, cyl, T((.165, -.12 + i * .05, .128)), cap_ends=True, segments=18, radius1=.013, radius2=.011, depth=.018)
        r = [w, m, d, lb]
    for o in r:
        for p in o.data.polygons: p.use_smooth = True
        o.data.set_sharp_from_angle(angle=math.radians(35))
        uv = o.data.uv_layers.new(name='UVMap'); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.1); bpy.ops.object.mode_set(mode='OBJECT')
    return r
for e in extras:
    obs = standin(e['standin']) if 'standin' in e else [o for o in load(e['file']) if o.type == 'MESH' and not any(h in o.name for h in e.get('hide', []))]
    bpy.context.view_layer.update()
    pre = Matrix.Rotation(math.radians(e.get('pitch', 0)), 4, 'X')
    mats = {o: pre @ o.matrix_world.copy() for o in obs}
    pts = np.array([(mats[o] @ v.co)[:] for o in obs for v in o.data.vertices]); lo, hi = pts.min(0), pts.max(0)
    ax = {'x': 0, 'z': 1, 'y': 2}; s = e['fit'][1] / (hi - lo)[ax[e['fit'][0]]] if 'fit' in e else 1
    M = Matrix.Translation(B(*e['pos'])) @ Matrix.Rotation(math.radians(e.get('rot', 0)), 4, 'Z') @ Matrix.Scale(s, 4) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2]))
    for o in obs:
        o.parent = None; o.matrix_world = M @ mats[o]; o['item'] = e['name']
        if o.name.split('.')[0] in e.get('move', []) and not o.name.startswith('MOVE_'): o.name = 'MOVE_' + e['move'][o.name.split('.')[0]] if isinstance(e['move'], dict) else 'MOVE_' + o.name
        new.append(o)
    print('extra', e['name'], 'size', ((hi - lo) * s).round(3), [o.name for o in obs])
# the blanket over the sofa's arm never had light of its own: it goes with the new pieces
blanket = [o for o in room if o.type == 'MESH' and o.get('dark')]
CSET = new + blanket
real = {o: [s.material for s in o.material_slots] for o in CSET}
for o in CSET:
    if len(o.data.uv_layers) == 0: o.data.uv_layers.new(name='UVMap')
    while len(o.data.uv_layers) > 1: o.data.uv_layers.remove(o.data.uv_layers[-1])
    o.data.uv_layers.new(name='Light', do_init=False); o.data.uv_layers.active = o.data.uv_layers['Light']
    if o.data.users > 1: o.data = o.data.copy()
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
bpy.ops.object.select_all(action='DESELECT')
for o in CSET: o.select_set(True)
bpy.context.view_layer.objects.active = CSET[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.004); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT')
for o in CSET: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=out + '/extras_raw.glb', use_selection=True, export_extras=True, export_yup=True, export_apply=False, export_image_format='AUTO')
for o in CSET: flat(o, (.12, .12, .13) if o.get('dark') else None)
bake['C'] = CSET
# --- the lights of the room (as in room.js), day and night
def rgb(h): return [((h >> k & 255) / 255) ** 2.2 for k in (16, 8, 0)]
L = {'day': [], 'night': []}
def point(t, col, cd, pos, r=.03):
    l = bpy.data.lights.new('p', 'POINT'); l.color = rgb(col); l.energy = cd * 4 * math.pi ** 2 / math.pi; l.shadow_soft_size = r; o = bpy.data.objects.new('p', l); o.location = B(*pos); S.collection.objects.link(o)
    for k in t: L[k].append(o)
def spot(t, col, cd, pos, tgt, ang, blend, r=.06):
    l = bpy.data.lights.new('s', 'SPOT'); l.color = rgb(col); l.energy = cd * 4 * math.pi ** 2 / math.pi; l.spot_size = 2 * ang; l.spot_blend = blend; l.shadow_soft_size = r; o = bpy.data.objects.new('s', l); o.location = B(*pos); o.rotation_euler = (B(*tgt) - B(*pos)).to_track_quat('-Z', 'Y').to_euler(); S.collection.objects.link(o)
    for k in t: L[k].append(o)
sun = lambda t, c, cd: spot(t, c, cd * 11.5 ** .4, (-11.5, 4.4, 1.8), (-.2, 0, -.5), .5, .32, .12)
sun(['day'], 16762506, 620); sun(['night'], 9414870, 110)
both = ['day', 'night']
point(both, 16747068, 12, (0, .45, -3.45), .16); spot(both, 16756848, 14, (0, .35, -3), (0, 4.5, -4), .7, .8, .1)
for x, z, r in [(-3.98, 2.75, 90), (-3.98, -2.75, 90), (3.98, -1.4, -90), (-2.6, -3.98, 0), (2.6, -3.98, 0), (.2, 3.98, 180)]:
    a = math.radians(r); point(['night'], 16754266, 2.6, (x + .33 * math.sin(a), 2.65, z + .33 * math.cos(a)), .02)
point(['night'], 16753752, 5, (3.5, 1.06, 3.3), .02); point(['night'], 16753752, 1.4, (-1.3, 2.72, -3.6), .02); point(['night'], 16753752, 1.4, (1.3, 2.72, -3.6), .02); point(['night'], 16753752, 2, (-3.5, .16, 3.68), .03)
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; bg = W.node_tree.nodes['Background']
SKY = {'day': ((.62, .7, .8), 2.6), 'night': ((.12, .17, .3), .12)}
def run(objs, layer, size, name):
    img = bpy.data.images.new(name, size, size, alpha=True, float_buffer=True); img.generated_color = (0, 0, 0, 0)
    seen = set()
    for o in objs:
        o.data.uv_layers.active = o.data.uv_layers[layer if layer in o.data.uv_layers else len(o.data.uv_layers) - 1]
        for s in o.material_slots:
            if s.material.name in seen: continue
            seen.add(s.material.name); n = s.material.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; s.material.node_tree.nodes.active = n
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=3, use_clear=True)
    a = np.empty(size * size * 4, np.float32); img.pixels.foreach_get(a); return a.reshape(size, size, 4)[::-1].copy()
def soft(a, s):
    m = (a[..., :3].sum(-1) > 1e-7).astype(np.float32); return cv2.GaussianBlur(a[..., :3] * m[..., None], (0, 0), s) / np.maximum(cv2.GaussianBlur(m, (0, 0), s), 1e-3)[..., None], m
import time
for t in both:
    for k in both:
        for o in L[k]: o.hide_render = True
    for o in L[t]: o.hide_render = False
    bg.inputs[0].default_value = (*SKY[t][0], 1); bg.inputs[1].default_value = SKY[t][1]
    K = None
    for at in 'AB':
        t0 = time.time(); r = {}
        for which in ('old', 'new'):
            for o in gone: o.hide_render = which == 'new'
            for o in new: o.hide_render = which == 'old'
            r[which] = run(bake[at], 'UVMap.001', SIZE, at + t + which)
        o_, m = soft(r['old'], 1.6); n_, _ = soft(r['new'], 1.6); floor = np.percentile(o_[m > 0].mean(-1), 60) * .02
        q = np.clip((n_ + floor) / (o_ + floor), .12, 6); q = np.exp(cv2.medianBlur(np.log(q).astype(np.float32), 5)); d = np.abs(np.log(q)).max(-1); q = 1 + (q - 1) * np.clip((d - .09) / .12, 0, 1)[..., None]; q[m == 0] = 1
        src = cv2.imread(f'{lmin}/{at}_{t}.webp').astype(np.float32) / 255; H = src.shape[0]
        Q = cv2.resize(q[..., ::-1], (H, H), interpolation=cv2.INTER_LINEAR); res = np.clip(src * np.sqrt(Q), 0, 1)
        cv2.imwrite(f'{out}/{at}_{t}.png', (res * 255 + np.random.rand(*res.shape) * .999).astype(np.uint8)); cv2.imwrite(f'{out}/dbg_{at}_{t}.png', np.clip(np.log2(q) * 60 + 128, 0, 255).astype(np.uint8))
        if at == 'A':
            sm = cv2.resize(src, (SIZE, SIZE), interpolation=cv2.INTER_AREA)[..., ::-1] ** 2; ok = (m > 0) & (o_.mean(-1) > np.percentile(o_[m > 0].mean(-1), 55)) & (sm.mean(-1) > .002) & (d < .06)
            K = np.median(sm[ok] / np.maximum(o_[ok], 1e-6), 0); print(t, 'scale to the old light', K)
        print(at, t, 'seconds', round(time.time() - t0), flush=True)
    for o in gone: o.hide_render = True
    for o in new: o.hide_render = False
    c, m = soft(run(bake['C'], 'Light', SIZE, 'C' + t), .8); c = np.sqrt(np.clip(c * K, 0, 1)); cv2.imwrite(f'{out}/C_{t}.png', (c[..., ::-1] * 255).astype(np.uint8))
