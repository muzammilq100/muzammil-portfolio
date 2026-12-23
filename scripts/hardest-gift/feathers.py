"""The feathers in the drawer, grown barb by barb, and the pictures of them that the room shows.
   python3 feathers.py drawer <px> <samples> <out.png> [hero]   the whole drawer from above, 36.2 x 36.2 cm
   python3 feathers.py quill <px> <samples> <out.png>           the robin's black feather alone, on nothing
Measures are centimetres. x: to her right, y: away from her (towards the window), z: up."""
import bpy, sys, math, os, numpy as np
FLOW = bool(os.environ.get("FLOW"))   # instead of the picture: how loose each point is (red) and which way its barb runs (green, blue)
from mathutils import Vector
rng = np.random.default_rng(7)
def sm(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def lerp(a, b, t): t = np.asarray(t)[..., None]; return np.asarray(a) * (1 - t) + np.asarray(b) * t
def srgb(h): c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255; return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def noise1(n, k, r): p = r.normal(size=k + 3); x = np.linspace(0, k, n); i = np.floor(x).astype(int); f = x - i; f = f * f * (3 - 2 * f); return p[i] * (1 - f) + p[i + 1] * f

# ------------------------------------------------------------------ the colours of each kind: u along a barb, t along the shaft, s side
def c_hero(u, t, s, r):
    base = lerp(srgb('#08090d'), srgb('#141925'), sm(u, .1, 1) * .7 + .15 * np.sin(t * 40) ** 2)
    out = base
    for k in range(5):
        tc = .36 + .115 * k; d = np.hypot((u - (.55 - .03 * k)) * 1.0, (t + .055 * u - tc - .03) * 15.); w = (1 - sm(d, .24, .40)) * (s > 0); out = lerp(out[..., :], srgb('#f3efe4'), w) if False else out * (1 - w[..., None]) + srgb('#f3efe4') * w[..., None]
    return out
def bars(dark, light, n, slope=.10, duty=.42, soft=.10, wob=.02):
    def f(u, t, s, r):
        ph = (t + slope * u + wob * np.sin(u * 9 + t * 30)) * n; q = np.abs((ph % 1) - .5) * 2; w = 1 - sm(q, duty - soft, duty + soft)
        c = lerp(srgb(light), srgb(dark), w); edge = sm(u, .82, 1); return c * (1 - .25 * edge[..., None]) + srgb(light) * .25 * edge[..., None]
    return f
def grad(*cs):
    def f(u, t, s, r):
        x = np.clip(t + .06 * u, 0, .9999) * (len(cs) - 1); i = np.floor(x).astype(int); C = np.array([srgb(c) for c in cs]); return lerp3(C[i], C[np.minimum(i + 1, len(cs) - 1)], x - i)
    return f
def lerp3(a, b, t): return a * (1 - t[..., None]) + b * t[..., None]
def mottled(a, b, c):
    A, B, C = srgb(a), srgb(b), srgb(c)
    def f(u, t, s, r):
        w = .5 + .5 * np.sin(t * 46 + 5 * np.sin(u * 5 + s) + 9 * u); v = .5 + .5 * np.sin(t * 190 + u * 37); k = sm(w, .35, .75) * (.65 + .35 * v); m = A * (1 - k[..., None]) + B * k[..., None]; e = sm(u, .55, 1) * .5; return m * (1 - e[..., None]) + C * e[..., None]
    return f
def jay(u, t, s, r):
    q = np.abs(((t + .05 * u) * 17 % 1) - .5) * 2; w = (1 - sm(q, .30, .44)) * (s > 0) * sm(u, .05, .2); b = lerp(srgb('#3d5872'), srgb('#7f9db4'), sm(u, .1, .9)) if True else 0
    b = np.where((s > 0)[..., None], b, srgb('#3a4047') * np.ones_like(b)); b = b * (1 - w[..., None]) + srgb('#151a22') * w[..., None]; k = sm(t, .86, .97); return b * (1 - k[..., None]) + srgb('#d9dcdc') * k[..., None]
KIND = {
    'hero': dict(col=c_hero, w=(.90, 1.15), shaft='#14161c', down='#2a2d34'),
    'hawk': dict(col=bars('#4a3423', '#cdb795', 7), w=(.85, 1.5), shaft='#d8c7a5', down='#d9cdb8'),
    'owl': dict(col=mottled('#c9ab7c', '#6b4a2c', '#e0cda8'), w=(1.0, 1.45), shaft='#8d6b43', down='#d8c9b0'),
    'grey': dict(col=grad('#8f9397', '#a9acae', '#83888d', '#4f545b'), w=(.8, 1.35), shaft='#c9c6bf', down='#b9b9b8'),
    'ivory': dict(col=grad('#d9d0bf', '#e9e2d3', '#efe9dc', '#e5dac4'), w=(1.0, 1.35), shaft='#e8dcc3', down='#efe8da'),
    'rust': dict(col=grad('#6b5145', '#86503a', '#8a4128', '#4a2a1e'), w=(1.1, 1.3), shaft='#5b3824', down='#a89a90'),
    'jay': dict(col=jay, w=(.7, 1.1), shaft='#23262b', down='#8d949c'),
    'plume': dict(col=grad('#efe9dd', '#f4efe4'), w=(1.5, 1.6), shaft='#efe6d2', down='#f1ebdf'),
    'smoke': dict(col=grad('#a7a6a4', '#c9c6c0', '#b1aeaa'), w=(1.2, 1.35), shaft='#d9d2c4', down='#cfcbc4'),
    'dusk': dict(col=bars('#2d2a2b', '#8b8078', 11, .14, .5, .12, .03), w=(.9, 1.25), shaft='#57504a', down='#a29a94'),
}
MATS = {}
def hair_mat(name, rough=.45, trans=.35, sheen=0):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); o = n.nodes.new('ShaderNodeOutputMaterial'); a = n.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'col'
    d = n.nodes.new('ShaderNodeBsdfDiffuse'); t = n.nodes.new('ShaderNodeBsdfTranslucent'); g = n.nodes.new('ShaderNodeBsdfHair') if False else n.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = rough; mx = n.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = trans; m2 = n.nodes.new('ShaderNodeMixShader'); m2.inputs[0].default_value = .055 + sheen
    for q in (d, t): n.links.new(a.outputs['Color'], q.inputs['Color'])
    g.inputs['Color'].default_value = (.75, .8, .9, 1); n.links.new(d.outputs[0], mx.inputs[1]); n.links.new(t.outputs[0], mx.inputs[2]); n.links.new(mx.outputs[0], m2.inputs[1]); n.links.new(g.outputs[0], m2.inputs[2]); n.links.new(m2.outputs[0], o.inputs[0]); MATS[name] = m; return m
def flat():
    if 'flat' in MATS: return MATS['flat']
    m = bpy.data.materials.new('flat'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); o = n.nodes.new('ShaderNodeOutputMaterial'); a = n.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'col'; e = n.nodes.new('ShaderNodeEmission'); n.links.new(a.outputs['Color'], e.inputs[0]); n.links.new(e.outputs[0], o.inputs[0]); MATS['flat'] = m; return m
def curves(name, P, R, C, mat):
    """P: n x m x 3 points, R: n x m, C: n x m x 3"""
    n, m = P.shape[:2]
    if FLOW:
        d = np.gradient(P[..., :2], axis=1); d /= np.linalg.norm(d, axis=-1, keepdims=True) + 1e-9; u = np.linspace(0, 1, m)[None] * np.ones((n, 1)); w = {'vane': .75 * u ** 2.2, 'wisps': .75 + .25 * u, 'down': .35 + .65 * u, 'floss': .9 + 0 * u}.get(name, 0 * u); C = np.stack([w, d[..., 0] * .5 + .5, d[..., 1] * .5 + .5], -1); R = np.maximum(R, .012); mat = flat()
    h = bpy.data.hair_curves.new(name); h.add_curves([m] * n); h.points.foreach_set('position', P.astype(np.float32).ravel()); h.points.foreach_set('radius', R.astype(np.float32).ravel())
    a = h.attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([C, np.ones((n, m, 1))], -1).astype(np.float32).ravel()); h.materials.append(mat); o = bpy.data.objects.new(name, h); bpy.context.scene.collection.objects.link(o); return o
def feather(kind, L, at, ang, z0=.05, bend=.35, arch=.5, tilt=0, seed=0, down=.16, width=1., tipz=0, splits=5):
    """at: the middle of the feather; ang: degrees, where its tip points"""
    K = KIND[kind]; r = np.random.default_rng(100 + seed); T = np.linspace(0, 1, 90)
    # the shaft, in its own plane: y along, x sideways, z up
    sx = bend * L * .1 * (T - .5) ** 2 * 4 - bend * L * .1 * .5; sy = (T - .5) * L; sz = arch * (1 - (2 * T - 1) ** 2) + tipz * T ** 3
    S = np.stack([sx, sy, sz], -1); at_t = lambda t: np.stack([np.interp(t, T, S[:, k]) for k in range(3)], -1); D = np.gradient(S, axis=0); D /= np.linalg.norm(D, axis=1, keepdims=True); dir_t = lambda t: np.stack([np.interp(t, T, D[:, k]) for k in range(3)], -1)
    objs = []; q0 = .13; wmax = K['w']; W = L / 15 * width * 2.05; plume = kind == 'plume'
    ang = math.radians(ang) - math.pi / 2; ca, sa = math.cos(ang), math.sin(ang); ct, st = math.cos(tilt), math.sin(tilt)
    def world(P): x, y, z = P[..., 0], P[..., 1], P[..., 2]; x, z = x * ct + z * st, -x * st + z * ct; return np.stack([x * ca - y * sa + at[0], x * sa + y * ca + at[1], np.maximum(z, -.02) + z0], -1)
    for side in (1, -1):
        n = int(L * (1 - q0) / (.030 if not plume else .11)); t = q0 + (1 - q0) * (np.arange(n) + r.uniform(-.3, .3, n)) / n; t = np.clip(t, q0, .999); m = 12; u = np.linspace(0, 1, m)[None, :]
        half = W * (wmax[0] if side < 0 else wmax[1]) * .5
        prof = lambda x: sm(x, q0 - .05, q0 + .16) * (1 - sm(x, .72, 1.02) ** 1.6 * .93) * (1 + .06 * np.sin(x * 7 + seed))
        al = np.radians(np.interp(t, [q0, .35, .8, 1], [66, 47, 36, 14]) + r.normal(0, 1.1, n) + 2.2 * noise1(n, 26, r))
        ln = half * prof(t) / np.sin(np.maximum(al, .5)) * (1 + .035 * r.normal(size=n) + .05 * noise1(n, 40, r)); ln = np.maximum(ln, .12)
        # little partings where the barbs have come unhooked from one another
        gap = np.zeros(n)
        for c in r.uniform(q0 + .1, .93, splits): k = (t - c) * L; gap += np.sign(k) * np.exp(-np.abs(k) / r.uniform(.12, .3)) * r.uniform(.05, .13)
        b0 = at_t(t); d0 = dir_t(t); nx = np.stack([d0[:, 1], -d0[:, 0], np.zeros(n)], -1) * side
        curl = .32 + .05 * r.normal(size=n); a = al[:, None] - curl[:, None] * u * .9 - gap[:, None] * u ** 1.5
        st_ = ln[:, None] / (m - 1); dx = np.sin(a) * st_; dy = np.cos(a) * st_; X = np.concatenate([np.zeros((n, 1)), np.cumsum(dx[:, 1:], 1)], 1); Y = np.concatenate([np.zeros((n, 1)), np.cumsum(dy[:, 1:], 1)], 1)
        camber = -.16 * (X / max(half, .01)) ** 2 * half * .55 + .012 * r.normal(size=(n, 1)) * u ** 2 + .03 * noise1(n, 18, r)[:, None] * u ** 2 + .05 * half * np.sin(np.pi * u) * .5
        P = b0[:, None, :] + nx[:, None, :] * X[..., None] + d0[:, None, :] * Y[..., None] + np.stack([np.zeros_like(X), np.zeros_like(X), camber], -1)
        R = .0165 * (1 - .72 * u ** 1.4) * np.ones((n, 1)) * (.9 + .2 * r.random((n, 1))); tt = np.repeat(t[:, None], m, 1); uu = np.repeat(u, n, 0); C = K['col'](uu, (tt - q0) / (1 - q0), np.full_like(uu, side), r) * (1 + .10 * r.normal(size=(n, 1, 1)) + .07 * noise1(n, 60, r)[:, None, None]); C = np.clip(C, .002, 1)
        P = world(P); objs.append(curves('vane', P, R, C, hair_mat('vane' + kind)))
        # the fine ends: every barb goes out in a few hairs, thinner than can quite be seen
        nf = 4; e = np.repeat(P[:, -3:, :], nf, 0); dr = e[:, 2] - e[:, 0]; dr /= np.linalg.norm(dr, axis=1, keepdims=True) + 1e-9; k = len(dr); wv = r.normal(size=(k, 3)) * [.55, .55, .5]; ln2 = r.uniform(.05, .24, k) * (1 + .6 * (np.repeat(t, nf) < .3)); s5 = np.linspace(0, 1, 5)[None, :, None]; start = e[:, 0] + (e[:, 2] - e[:, 0]) * r.random((k, 1))
        F = start[:, None] + dr[:, None] * s5 * ln2[:, None, None] + wv[:, None] * s5 ** 2 * ln2[:, None, None] * .7; F[..., 2] = np.maximum(F[..., 2], .01); objs.append(curves('wisps', F, .0030 * (1 - .75 * s5[..., 0]) * np.ones((k, 1)), np.repeat(np.repeat(C[:, -1:], nf, 0), 5, 1) * .9 + .06, hair_mat('fine', .5, .5)))
        # the down at its foot
        nd = int(170 * down / .16 * L / 15 * (1.5 if plume else 1)); td = r.uniform(.07, min(.99, .07 + down * 1.35), nd); m = 16; u = np.linspace(0, 1, m)[None, :]; b0 = at_t(td); d0 = dir_t(td); nx = np.stack([d0[:, 1], -d0[:, 0], np.zeros(nd)], -1) * side; ln = half * r.uniform(.5, 1.25, nd) * ((1 - .8 * sm(td, .45, 1.)) if plume else (1 - .35 * sm(td, .07 + down, .07 + down * 1.4))); a = np.radians(r.uniform(58, 118, nd))[:, None] - .9 * u * r.uniform(-.5, 1.3, (nd, 1)); ph = r.uniform(0, 6.3, (nd, 2))
        X = np.cumsum(np.sin(a), 1) * ln[:, None] / m; Y = np.cumsum(np.cos(a), 1) * ln[:, None] / m; wob = np.sin(u * 9 + ph[:, :1]) * .05 * u * ln[:, None]
        P = b0[:, None] + nx[:, None] * (X + wob)[..., None] + d0[:, None] * (Y + wob * .6)[..., None]; P[..., 2] += (.5 if plume else .22) * np.sin(np.pi * u) * r.uniform(-.1, 1, (nd, 1)) * half + .05 * np.sin(u * 7 + ph[:, 1:]) * u; dc = srgb(K['down']); P = world(P); P[..., 2] = np.maximum(P[..., 2], .01)
        objs.append(curves('down', P, .0042 * (1 - .6 * u) * np.ones((nd, 1)), np.ones((nd, m, 1)) * dc * r.uniform(.85, 1.1, (nd, 1, 1)), hair_mat('fine', .5, .5)))
        nb = 15; idx = r.integers(2, m - 1, (nd, nb)); base = P[np.arange(nd)[:, None], idx].reshape(-1, 3); k = len(base); v = r.normal(size=(k, 3)) * [1, 1, .6]; v /= np.linalg.norm(v, axis=1, keepdims=True); ln3 = r.uniform(.08, .26, k); s4 = np.linspace(0, 1, 5)[None, :, None]; F = base[:, None] + v[:, None] * s4 * ln3[:, None, None] + r.normal(size=(k, 1, 3)) * s4 ** 2 * .05; F[..., 2] = np.maximum(F[..., 2], .008)
        objs.append(curves('floss', F, .0019 * (1 - .6 * s4[..., 0]) * np.ones((k, 1)), np.ones((k, 5, 1)) * dc * 1.05, hair_mat('fine', .5, .5)))
    # the shaft
    m = 60; t = np.linspace(0, 1, m); P = world(at_t(t) + np.array([0, 0, .02]))[None]; R = (.052 * L / 15 * (1 - t) ** .62 + .006)[None] * np.where(t < .02, .35 + 32 * t, 1); c = srgb(K['shaft']); q = srgb('#d8c9a8') if kind != 'hero' else srgb('#8d8577'); C = lerp(q, c, sm(t, .03, .22))[None]; objs.append(curves('shaft', P, R, C, hair_mat('shaft', .28, .12, .06))); return objs

def world_light(back=.12):
    W = bpy.data.worlds.new('w'); bpy.context.scene.world = W; W.use_nodes = True; b = W.node_tree.nodes['Background']; b.inputs[0].default_value = (.42, .52, .70, 1); b.inputs[1].default_value = back
def area(loc, at, size, power, col, sy=None):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size; l.energy = power; l.color = col; o = bpy.data.objects.new('a', l); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def setup(px, spp, w, cam=(0, 0), transparent=False, py=None):
    S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = spp; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02; S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.max_bounces = 5; S.cycles.diffuse_bounces = 3; S.cycles.transmission_bounces = 3; S.cycles.caustics_reflective = S.cycles.caustics_refractive = False
    S.cycles_curves.shape = 'RIBBONS'; S.render.resolution_x = px; S.render.resolution_y = py or px; S.render.film_transparent = transparent; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast' if not transparent else 'None'; S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_depth = '16'; S.render.image_settings.color_mode = 'RGBA' if transparent else 'RGB'
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = w; o = bpy.data.objects.new('c', c); S.collection.objects.link(o); o.location = (cam[0], cam[1], 60); c.clip_end = 200; S.camera = o
def box(x0, x1, y0, y1, z0, z1, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); o = bpy.context.object; o.scale = (x1 - x0, y1 - y0, z1 - z0); o.data.materials.append(mat); return o
def cloth():
    m = bpy.data.materials.new('lining'); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .95; b.inputs['Specular IOR Level'].default_value = .1; b.inputs['Sheen Weight'].default_value = .35
    tc = n.nodes.new('ShaderNodeTexCoord'); nz = n.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .16; nz.inputs['Detail'].default_value = 8; cr = n.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = (*srgb('#3a2c24'), 1); cr.color_ramp.elements[0].position = .3; cr.color_ramp.elements[1].color = (*srgb('#6a5240'), 1); cr.color_ramp.elements[1].position = .75
    w1 = n.nodes.new('ShaderNodeTexWave'); w1.inputs['Scale'].default_value = 5.2; w1.inputs['Distortion'].default_value = 1.2; w1.inputs['Detail'].default_value = 3; w1.bands_direction = 'X'; w2 = n.nodes.new('ShaderNodeTexWave'); w2.inputs['Scale'].default_value = 5.2; w2.inputs['Distortion'].default_value = 1.2; w2.inputs['Detail'].default_value = 3; w2.bands_direction = 'Y'; ad = n.nodes.new('ShaderNodeMath'); ad.operation = 'MULTIPLY'; bp = n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .03
    for q in (nz, w1, w2): n.links.new(tc.outputs['Object'], q.inputs['Vector'])
    n.links.new(nz.outputs['Fac'], cr.inputs[0]); n.links.new(cr.outputs[0], b.inputs['Base Color']); n.links.new(w1.outputs['Fac'], ad.inputs[0]); n.links.new(w2.outputs['Fac'], ad.inputs[1]); n.links.new(ad.outputs[0], bp.inputs['Height']); n.links.new(bp.outputs[0], b.inputs['Normal']); return m
def wood():
    m = bpy.data.materials.new('wood'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*srgb('#3a1c14'), 1); b.inputs['Roughness'].default_value = .5; return m

HERO = dict(kind='hero', L=15.5, at=(.6, -3.4), ang=200, z0=1.95, bend=.55, arch=.55, seed=1, tipz=.35, splits=4)
# kind, length, middle (x, y), where the tip points, height, bend, arch, seed
PILE = [('smoke', 21, (-9.5, 11.5), 160, .1, .5, .6, 2), ('grey', 23, (5, 13.2), 8, .1, .4, .6, 3), ('dusk', 21, (13.6, 6), 80, .15, -.5, .6, 4), ('owl', 22, (-14.2, -1), 98, .2, .5, .7, 5), ('grey', 20, (13.6, -8), 112, .2, .4, .7, 6), ('smoke', 21, (6.5, -14.2), 172, .2, .6, .7, 7), ('hawk', 21, (-7, -13.6), 10, .3, -.5, .7, 8), ('ivory', 20, (0, 6), 60, .3, .5, .6, 21), ('grey', 19, (-4.5, -4), 118, .3, -.5, .6, 22), ('ivory', 21, (6, -4.5), 30, .35, .5, .6, 23),
        ('hawk', 22, (-4.4, 9.4), 150, .75, .5, .8, 9), ('jay', 13.5, (8.2, 9.2), 52, .85, .5, .7, 10), ('rust', 13.5, (-10.2, 3.6), 58, .95, -.6, .7, 11), ('ivory', 18, (10.6, 1.4), 104, .95, .6, .8, 12), ('dusk', 17, (-9.6, -7.4), 156, 1.0, .5, .8, 13), ('owl', 18, (7.4, -10.2), 24, 1.0, -.45, .8, 14), ('smoke', 15, (-2.4, 3.4), 20, 1.3, .6, .8, 15),
        ('plume', 7.5, (-14, -14), 40, .5, 1.1, .7, 16), ('plume', 6.5, (13.6, 14), 200, .5, -1.2, .7, 17), ('rust', 8, (14.4, -14), 130, .5, 1, .6, 18), ('jay', 9.5, (-15.4, 8.6), 80, .6, .8, .6, 19), ('plume', 7, (3.6, 2.2), 325, 1.7, 1.3, .7, 20), ('plume', 8, (-7.4, -2.2), 75, 1.5, 1.1, .7, 24), ('plume', 6, (10.4, -5.4), 250, 1.6, -1.2, .7, 25), ('plume', 7, (-1.5, -9.2), 190, 1.4, 1, .7, 26), ('plume', 5.5, (-5.2, 14.4), 20, .9, 1.2, .7, 27)]
if __name__ == '__main__':
    mode, px, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; bpy.ops.wm.read_factory_settings(use_empty=True)
    if mode == 'drawer':
        setup(px, spp, 36.2); li = cloth(); wd = wood(); box(-30, 30, -30, 30, -1, 0, li); h = 6.4
        for b in ((-20, -17.7, -30, 30), (17.7, 20, -30, 30), (-30, 30, 18.05, 20), (-30, 30, -20, -18.05)): box(*b, 0, h, wd)
        for k, L, at, ang, z0, bend, arch, seed in PILE: feather(k, L, at, ang, z0, bend, arch, seed=seed, down=.72 if k == 'plume' else .26 if k in ('ivory', 'smoke') else .17, width=1.25 if L < 9 else 1.)
        if len(sys.argv) > 5: feather(**HERO)
        # the grey light of the window comes low from the far side, a little warmth of the room from behind her
        world_light(.20); area((-26, 60, 38), (0, 0, 0), 26, 165000, (.80, .89, 1.), 34); area((30, -48, 40), (0, 0, 0), 26, 30000, (1., .66, .38))
        if len(sys.argv) > 6: bpy.context.scene.render.border_min_x, bpy.context.scene.render.border_max_x, bpy.context.scene.render.border_min_y, bpy.context.scene.render.border_max_y = map(float, sys.argv[6].split(',')); bpy.context.scene.render.use_border = bpy.context.scene.render.use_crop_to_border = True
    else:
        setup(px, spp, 17, transparent=True, py=px // 4); H = dict(HERO); H.update(at=(0, 0), ang=0, bend=.45, arch=.5, z0=.3); feather(**H); world_light(.55); area((-10, 40, 60), (0, 0, 0), 40, 42000, (.9, .95, 1.))
    if FLOW:
        S = bpy.context.scene; S.view_settings.view_transform = 'Raw'; S.view_settings.look = 'None'; S.cycles.max_bounces = 0; S.cycles.use_denoising = False; S.render.film_transparent = True; S.render.image_settings.color_mode = 'RGBA'; S.world.node_tree.nodes['Background'].inputs[1].default_value = 0
        for q in list(S.objects):
            if q.type in ('MESH', 'LIGHT'): bpy.data.objects.remove(q)
    bpy.context.scene.render.filepath = out; bpy.ops.render.render(write_still=True)
