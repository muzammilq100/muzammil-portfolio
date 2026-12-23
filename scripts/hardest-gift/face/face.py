"""Her face as the robin sees it, from very near. Built from the model's own features: the surface is
smoothed, the painted eyes give way to real ones with lids that can close, and hair, brows and lashes are strands.
   python3 face.py <px> <samples> <out> [close 0..1] [border x0,x1,y0,y1]"""
import bpy, sys, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from scipy import ndimage as nd
PX, SPP, OUT = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; SHUT = float(sys.argv[4]) if len(sys.argv) > 4 else 0
N, S, CX, CZ = 720, .24, 0., 1.575; P = S / N; rng = np.random.default_rng(3)
X_ = lambda c: CX - S / 2 + (np.asarray(c) + .5) * P
Z_ = lambda r: CZ + S / 2 - (np.asarray(r) + .5) * P
sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
lin = lambda c: np.where(np.asarray(c) <= .04045, np.asarray(c) / 12.92, ((np.asarray(c) + .055) / 1.055) ** 2.4)
F = np.load('front.npz'); D, C = F['D'].astype(float), F['C'].astype(float); M = np.load('mesh.npz')
from PIL import Image, ImageDraw
def poly(pts, blur):
    im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([tuple(p) for p in pts], fill=255); return nd.gaussian_filter(np.asarray(im) / 255., blur)
SKIN = [(335, 230), (300, 233), (255, 245), (220, 268), (195, 300), (180, 335), (175, 380), (171, 430), (175, 480), (189, 540), (214, 600), (240, 650), (300, 690), (355, 702), (410, 690), (450, 650), (470, 600), (496, 520), (505, 450), (505, 400), (501, 340), (489, 295), (455, 265), (410, 245), (370, 235)]
hard = poly(SKIN, .1) > .5
EYES = [dict(name='R', inner=(288.5, 440), outer=(211, 434.5), up=[(211, 434.5), (216, 430), (222, 427), (232, 423.5), (250, 421.5), (265, 424.5), (278, 431.5), (285, 437.5), (288.5, 440)], lo=[(211, 434.5), (217, 440), (225, 446), (238, 450.5), (255, 451), (270, 448.5), (282, 443.5), (288.5, 440)], cr=[(199, 431), (212, 422), (222, 415.5), (235, 411), (250, 410), (265, 413), (278, 420), (290, 432), (299, 441)]),
        dict(name='L', inner=(369.5, 437), outer=(446, 430), up=[(369.5, 437), (374, 431.5), (385, 425), (400, 419.5), (414, 418.5), (430, 422), (440, 427), (446, 430)], lo=[(369.5, 437), (376, 442), (390, 446.5), (405, 448.5), (420, 447.5), (432, 442.5), (441, 434.5), (446, 430)], cr=[(359, 438), (368, 429), (378, 418.5), (390, 411), (402, 407), (416, 406), (430, 409), (443, 417), (457, 426)])]
from scipy.interpolate import PchipInterpolator, CubicSpline
for e in EYES:
    for k in ('up', 'lo', 'cr'): a = np.array(sorted(e[k])); e[k + 'f'] = PchipInterpolator(a[:, 0], a[:, 1], extrapolate=False)
    e['x0'], e['x1'] = min(e['inner'][0], e['outer'][0]), max(e['inner'][0], e['outer'][0])
R, Cc = np.mgrid[0:N, 0:N].astype(float)
# ---- the surface
ap = np.zeros((N, N), bool)
for e in EYES:
    cs = np.arange(int(e['x0']) + 1, int(e['x1'])); u, l = e['upf'](cs), e['lof'](cs)
    for c, a, b in zip(cs, u, l): ap[int(a) - 1:int(b) + 2, c] = True
valid = hard & ~nd.binary_dilation(ap, iterations=3)
def fill(A, ok, s):
    w = nd.gaussian_filter(ok.astype(float), s) + 1e-9; return nd.gaussian_filter(np.where(ok, A, 0), s) / w
D0 = np.where(np.isfinite(D), D, np.nanmax(D)); ref = fill(D0, valid, 14); wide = np.where(hard, D0, ref); wide = np.where(ap, ref, wide)
s3 = fill(np.where(ap, ref, D0), hard, 2.6); s7 = fill(np.where(ap, ref, D0), hard, 6.5); s12 = fill(np.where(ap, ref, D0), hard, 13)
detail = np.maximum.reduce([np.exp(-(((Cc - 330) / 34) ** 2 + ((R - 505) / 62) ** 2) ** 2), np.exp(-(((Cc - 330) / 62) ** 2 + ((R - 600) / 34) ** 2) ** 2)] + [.8 * np.exp(-(((Cc - np.mean([e['x0'], e['x1']])) / 58) ** 2 + ((R - 428) / 34) ** 2) ** 2) for e in EYES])
mid = np.exp(-(((Cc - 330) / 175) ** 2 + ((R - 470) / 130) ** 2) ** 3); base = s12 * (1 - mid) + s7 * mid; base = base * (1 - detail) + s3 * detail
soft = poly(SKIN, 9)
# ---- the colour of the skin, cleaned: brows and lids are taken out and made again as hair and folds
brow = np.zeros((N, N), bool)
BROWS = [[(292, 398), (282, 396), (268, 391), (252, 386), (236, 383), (220, 383), (206, 388), (196, 396)], [(362, 391), (376, 390), (392, 384), (408, 379), (424, 376), (440, 377), (452, 383), (462, 392)]]
im = Image.new('L', (N, N)); dr = ImageDraw.Draw(im)
for b in BROWS: dr.line(b, fill=255, width=30)
lids = np.zeros((N, N))
for e in EYES: lids = np.maximum(lids, np.exp(-(((Cc - np.mean([e['x0'], e['x1']])) / 54) ** 2 + ((R - 430) / 30) ** 2) ** 3))
brow = np.asarray(im) > 0; okc = hard & ~brow & ~(lids > .3) & (poly(SKIN, 6) > .8); G = lambda s: np.stack([fill(C[..., k], okc, s) for k in range(3)], -1)
skin = G(7) * .6 + G(18) * .4; lip = np.exp(-(((Cc - 329) / 60) ** 2 + ((R - 601) / 28) ** 2) ** 4)[..., None]; nose = np.exp(-(((Cc - 330) / 44) ** 2 + ((R - 528) / 26) ** 2) ** 3)[..., None]; near = np.stack([nd.gaussian_filter(C[..., k], 1.2) for k in range(3)], -1)
skin = skin * (1 - lip) + near * lip; skin = skin * (1 - nose * .7) + near * nose * .7
def tint(w, col, k): global skin; w = np.clip(w * k, 0, 1)[..., None]; skin = skin * (1 - w) + skin * np.asarray(col) * w
g2 = lambda x, y, sx, sy: np.exp(-(((Cc - x) / sx) ** 2 + ((R - y) / sy) ** 2))
rand = lambda s: (lambda a: (a - a.mean()) / a.std())(nd.gaussian_filter(rng.normal(size=(N, N)), s))
skin *= (1 + .012 * rand(14) + .010 * rand(4) + .012 * rand(1.4))[..., None]; skin[..., 0] *= 1 + .010 * rand(9); skin[..., 2] *= 1 - .010 * rand(9)
# she has been crying: a little red round the lids, the end of the nose and high on the cheeks
for x, s in ((250, -1), (408, 1)): tint(g2(x, 455, 56, 15), (1., .80, .80), .62); tint(g2(x - 40 * s, 445, 16, 14), (1., .74, .74), .6); tint(g2(x, 414, 50, 11), (.96, .82, .82), .5); tint(g2(x + 34 * s, 515, 62, 42), (1., .84, .82), .55)
tint(g2(330, 520, 34, 30), (1., .80, .79), .55); tint(g2(250, 474, 44, 9) + g2(408, 474, 44, 9), (.90, .84, .88), .45)
fr = np.zeros((N, N)); q = rng.integers(0, 1 << 30, 1); k = 420; fx = np.concatenate([rng.normal(330, 78, k), rng.normal(330, 110, 160)]); fy = np.concatenate([rng.normal(492, 34, k), rng.normal(330, 60, 160)])
for x, y in zip(fx, fy):
    i, j = int(y), int(x)
    if 3 < i < N - 4 and 3 < j < N - 4: fr[i, j] += rng.uniform(1.5, 5)
tint(np.clip(nd.gaussian_filter(fr, .95), 0, 1), (.80, .66, .55), .55)
skin = np.clip(skin, 0, 1); smoothskin = np.stack([nd.gaussian_filter(skin[..., k], 7) for k in range(3)], -1)

# ---- the grid of points; round each eye its rows are drawn together so that they run along the lids
zz = np.repeat(np.arange(N)[:, None] * 1., N, 1); dep = base.copy(); col = skin.copy(); gone = np.zeros((N, N), bool); lidw = np.zeros((N, N)); info = []
def samp(A, r, c): return nd.map_coordinates(A, [np.atleast_1d(r), np.atleast_1d(c)], order=1, mode='nearest')
for e in EYES:
    xm = (e['x0'] + e['x1']) / 2; rc = (e['upf'](xm) + e['lof'](xm)) / 2; rad = .0121; cx, cz = X_(xm), Z_(rc + 2.0); lidd = min(samp(s3, e['upf'](xm) - 2, xm)[0], samp(s3, e['lof'](xm) + 2, xm)[0]); cy = lidd + .0004 + rad
    e['ball'] = (cx, cy, cz, rad); ball = lambda x, z, r=rad: cy - np.sqrt(np.clip(r ** 2 - (x - cx) ** 2 - (z - cz) ** 2, 1e-9, None)); T0, T1 = 384, 486; n1, n2, n3 = 26, 24, 4; nb = T1 - T0 - n1 - n2 - 2 * n3
    for c in range(int(e['x0']) - 26, int(e['x1']) + 27):
        inside = e['x0'] < c < e['x1']; t = np.clip((c - e['x0']) / (e['x1'] - e['x0']), 0, 1); yl = e['y0'] = (min(e['up'], key=lambda p: p[0])[1] * (1 - t) + max(e['up'], key=lambda p: p[0])[1] * t)
        up = float(e['upf'](c)) if inside else yl; lo = float(e['lof'](c)) if inside else yl
        cr = float(e['crf'](np.clip(c, e['cr'][0][0] + .01, e['cr'][-1][0] - .01))); cr = min(cr, up - 3.2)
        # sorrow draws the inner end of the upper lid and brow a little upwards
        # the closing: the upper lid travels, the lower one only rises a little
        lift = (lo - up) * .10; lo2 = lo - lift * SHUT; seam = lo2 - .4; up2 = up + (seam - up) * SHUT; cr2 = cr + SHUT * 2.2 * (1 if inside else sm(26 - (e['x0'] - c if c < e['x0'] else c - e['x1']), 0, 26))
        rows = np.concatenate([np.linspace(T0, cr2, n1, endpoint=False), np.linspace(cr2, up2, n2), np.full(n3, up2), np.full(n3, lo2), np.linspace(lo2, T1, nb + 1)[:nb]])
        rest = np.concatenate([np.linspace(T0, cr, n1, endpoint=False), np.linspace(cr, up, n2), np.full(n3, up), np.full(n3, lo), np.linspace(lo, T1, nb + 1)[:nb]])
        ii = np.arange(T0, T1); fallx = 1 if inside else float(sm(26 - (e['x0'] - c if c < e['x0'] else c - e['x1']), 0, 26)); rows = ii * (1 - fallx) + rows * fallx; rest = ii * (1 - fallx) + rest * fallx; x = X_(c); z = Z_(rows); dd = samp(base, rest, np.full(len(rest), c))
        # over the eyeball the lids ride on it, about a millimetre thick
        s_ = np.arange(len(ii)); rho = np.sqrt((x - cx) ** 2 + (z - cz) ** 2) / rad; on = ball(x, z) - .00105 + .25 * np.clip(rho - .80, 0, None) ** 2; k_ = .0030; h_ = np.clip(.5 + .5 * (on - dd) / k_, 0, 1); both = on * (1 - h_) + dd * h_ - k_ * h_ * (1 - h_)
        tap = float(sm(min(c - e['x0'] + 1, e['x1'] - c + 1), 0, 16)); m1, m2 = n1 + n2 - 1, n1 + n2 + 2 * n3; wm = np.where(s_ <= m1, sm(s_, m1 - 9, m1 - 1), np.where(s_ >= m2, 1 - sm(s_, m2 + 1, m2 + 9), 1)) * tap
        dd = (dd * (1 - fallx) + both * fallx) * (1 - wm) + np.where(rho < .97, on, both) * wm
        crn = float(sm(min(c - e['x0'] - 1, e['x1'] - c - 1), 0, 24)); fold = np.exp(-((s_ - n1) / 2.6) ** 2) * (1 - .72 * SHUT) * crn; puff = np.exp(-((s_ - n1 + 7) / 6.) ** 2) * (1 - .5 * SHUT) * crn; dd += .00125 * fold - .00075 * puff
        bag = np.exp(-((s_ - (n1 + n2 + 2 * n3 + 9)) / 6.) ** 2) * fallx; dd -= .00035 * bag
        # the thin edge of each lid turns in to the eye
        for q in range(n3): dd[n1 + n2 + q] = dd[n1 + n2 - 1] + (q + 1) / n3 * .00125 * (1 if inside else 0); dd[n1 + n2 + n3 + q] = dd[n1 + n2 + 2 * n3] + (n3 - q) / n3 * .00125 * (1 if inside else 0)
        rows[n1 + n2:n1 + n2 + n3] += np.linspace(.2, .5, n3) * inside; rows[n1 + n2 + n3:n1 + n2 + 2 * n3] -= np.linspace(.5, .2, n3) * inside * (1 - SHUT)
        zz[ii, c] = rows; dep[ii, c] = dd; cc = np.stack([samp(skin[..., k_], rest, np.full(len(rest), c)) for k_ in range(3)], -1); even = np.stack([samp(smoothskin[..., k_], rest, np.full(len(rest), c)) for k_ in range(3)], -1); ew = (sm(s_, n1 - 4, n1 + 3) * (s_ < n1 + n2) * fallx)[:, None] * .9; cc = cc * (1 - ew) + even * ew; e.setdefault('my', {})[c] = (dd[n1 + n2 - 1], dd[n1 + n2 + 2 * n3]); a = np.stack([np.exp(-((s_ - n1) / 2.2) ** 2) * .55 * (1 - .5 * SHUT) * crn, np.exp(-((s_ - n1 - n2 + 1) / 4.) ** 2) * .75, ((s_ >= n1 + n2) & (s_ < n1 + n2 + 2 * n3)) * .75, np.exp(-((s_ - n1 - n2 - 2 * n3) / 4.) ** 2) * .5]) * fallx
        for w_, m_ in zip(a, ((.70, .52, .50), (.80, .55, .54), (1., .68, .66), (.96, .70, .70))): cc = cc * (1 - w_[:, None]) + cc * np.array(m_) * w_[:, None]
        col[ii, c] = cc; lidw[ii, c] = np.where((s_ >= n1) & (s_ < n1 + n2 + 2 * n3 + 4), 1, 0) * fallx
        if inside and lo2 - up2 > .8: gone[ii[n1 + n2 + n3 - 1], c] = True
    cs = np.linspace(e['x0'] + .6, e['x1'] - .6, 260); U = e['upf'](cs); Lo = e['lof'](cs); L2 = Lo - (Lo - U) * .10 * SHUT; U2 = U + (L2 - .4 - U) * SHUT; e.update(cs=cs, U2=U2, L2=L2, bally=ball)
# rows whose heights changed: between eyes and beyond, ease back to the plain grid
XX = X_(Cc); ZZ = Z_(zz); edge = (1 - soft); dep = dep + .006 * sm(1 - poly(SKIN, 5), .5, 1)
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene
def mesh(name, V, Fc, colr=None, smooth=True):
    m = bpy.data.meshes.new(name); m.vertices.add(len(V)); m.vertices.foreach_set('co', np.asarray(V, np.float32).ravel()); k = Fc.shape[1]; m.loops.add(Fc.size); m.loops.foreach_set('vertex_index', Fc.astype(np.int32).ravel()); m.polygons.add(len(Fc)); m.polygons.foreach_set('loop_start', np.arange(0, Fc.size, k, dtype=np.int32)); m.polygons.foreach_set('loop_total', np.full(len(Fc), k, np.int32)); m.update(calc_edges=True); m.validate()
    if colr is not None: a = m.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([lin(colr), np.ones((len(V), 1))], 1).astype(np.float32).ravel())
    if smooth: m.polygons.foreach_set('use_smooth', np.ones(len(m.polygons), bool))
    o = bpy.data.objects.new(name, m); SC.collection.objects.link(o); return o
keep = nd.binary_dilation(hard, iterations=7); idx = np.arange(N * N).reshape(N, N); a, b, c_, d = idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]; f = keep[:-1, :-1] & keep[1:, 1:] & keep[:-1, 1:] & keep[1:, :-1] & ~(gone[:-1, :-1] | gone[:-1, 1:])
FC = np.stack([a[f], d[f], c_[f], b[f]], 1); face = mesh('face', np.stack([XX, dep, ZZ], -1).reshape(-1, 3), FC, col.reshape(-1, 3))
def nodes(name): m = bpy.data.materials.new(name); m.use_nodes = True; return m, m.node_tree, m.node_tree.nodes['Principled BSDF']
def skinmat():
    m, t, b = nodes('skin'); at = t.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'col'; t.links.new(at.outputs['Color'], b.inputs['Base Color']); b.inputs['Subsurface Weight'].default_value = .85; b.inputs['Subsurface Radius'].default_value = (1., .34, .17); b.inputs['Subsurface Scale'].default_value = .0048; b.inputs['Roughness'].default_value = .47; b.inputs['Specular IOR Level'].default_value = .42; b.inputs['Coat Weight'].default_value = .10; b.inputs['Coat Roughness'].default_value = .28
    tc = t.nodes.new('ShaderNodeTexCoord'); v = t.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 1500; v.feature = 'SMOOTH_F1'; v2 = t.nodes.new('ShaderNodeTexNoise'); v2.inputs['Scale'].default_value = 700; v2.inputs['Detail'].default_value = 5; mx = t.nodes.new('ShaderNodeMath'); mx.operation = 'ADD'; bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .20; bp.inputs['Distance'].default_value = .00016
    for q in (v, v2): t.links.new(tc.outputs['Object'], q.inputs['Vector'])
    t.links.new(v.outputs['Distance'], mx.inputs[0]); t.links.new(v2.outputs['Fac'], mx.inputs[1]); t.links.new(mx.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], b.inputs['Normal']); return m
skm = skinmat(); face.data.materials.append(skm)
# ---- the rest of her head and shoulders, from the model, drawn back a little where the new face lies over it
V, T, uv, L = M['V'].copy(), M['T'], M['uv'], M['L']; pc = (V[:, 0] - CX + S / 2) / P - .5; pr = (CZ + S / 2 - V[:, 2]) / P - .5; ms = nd.map_coordinates(soft, [pr, pc], order=1, mode='constant'); front = V[:, 1] < nd.map_coordinates(base, [pr, pc], order=1, mode='nearest') + .012; V[:, 1] += .0075 * sm(ms, .35, .95) * front
im = Image.open('her_body_color.png').convert('RGB'); tex = np.asarray(im)[::-1] / 255.; vc = np.zeros((len(V), 3)); vn = np.zeros(len(V)); u_ = uv[L.ravel()]; cc = tex[np.clip((u_[:, 1] * tex.shape[0]).astype(int), 0, tex.shape[0] - 1), np.clip((u_[:, 0] * tex.shape[1]).astype(int), 0, tex.shape[1] - 1)]; np.add.at(vc, T.ravel(), cc); np.add.at(vn, T.ravel(), 1); vc /= np.maximum(vn, 1)[:, None]
up_ = (V[T].mean(1)[:, 2] > 1.36); rest_ = mesh('head', V, T[up_], vc)
hm, t, b = nodes('head'); at = t.nodes.new('ShaderNodeTexImage'); at.image = bpy.data.images.load('./her_body_color.png'); ul = rest_.data.uv_layers.new(name='uv'); ul.data.foreach_set('uv', uv[L[up_].ravel()].astype(np.float32).ravel()); hs = t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value = .50; hs.inputs['Saturation'].default_value = 1.08; t.links.new(at.outputs['Color'], hs.inputs['Color']); t.links.new(hs.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .7; b.inputs['Subsurface Weight'].default_value = .25; b.inputs['Subsurface Scale'].default_value = .004; rest_.data.materials.append(hm)
# ---- the eyes
def eye(e):
    cx, cy, cz, r = e['ball']; n = 96; th = np.linspace(0, math.pi * .62, n); ph = np.linspace(0, 2 * math.pi, 128, endpoint=False); A, B = np.meshgrid(th, ph, indexing='ij'); look = Vector((LOOK[0] - cx, LOOK[1] - cy, LOOK[2] - cz)).normalized(); q = Vector((0, 0, 1)).rotation_difference(look); Rm = np.array(q.to_matrix()); ri = .0062
    p = np.stack([np.sin(A) * np.cos(B), np.sin(A) * np.sin(B), np.cos(A)], -1); s = np.sin(A) * r; flat = np.where(s < ri, 1, 0); rr = np.full_like(s, r); W = p * rr[..., None]; W[..., 2] = np.where(s < ri, W[..., 2] - .0011 * (1 - (s / ri) ** 2) - .0003, W[..., 2]); u = s / ri; ang = B
    rg = np.random.default_rng(9); f1 = sum(np.sin(ang * k + rg.uniform(0, 6)) * rg.uniform(.3, 1) for k in (17, 23, 31, 44, 59, 73)) / 3.; pup = .36; g = lin(np.array([.37, .43, .40]))[None, None]; dk = lin(np.array([.13, .16, .16])); li = lin(np.array([.60, .60, .48])); mixr = sm(u, pup, .72)[..., None]; ir = li * (1 - mixr) * .55 + g * (.45 + .55 * mixr); ir = ir * (1 + .42 * f1 * sm(u, pup, .55))[..., None]; ir = ir * (1 - sm(u, .78, .99)[..., None] * .86) + dk * sm(u, .78, .99)[..., None] * .5; ir *= sm(u, pup - .05, pup + .045)[..., None]
    sc = lin(np.array([.86, .835, .82])) * np.ones_like(ir); vein = (np.abs(np.sin(ang * 9 + 6 * u + 1.5 * np.sin(ang * 23 + u * 3))) < .05) * sm(u, 1.35, 2.0) * .35; pink = np.clip(sm(u, 1.25, 2.1) * .62 + vein + .10, 0, 1)[..., None]; sc = sc * (1 - pink) + sc * np.array([.98, .55, .53]) * pink; k = sm(u, .955, 1.05)[..., None]; cl = np.clip(ir, .0006, 1) * (1 - k) + sc * k
    vv = (W @ Rm.T + np.array([cx, cy, cz])).reshape(-1, 3); ix = np.arange(n * 128).reshape(n, 128); a, b_, c, d = ix[:-1], np.roll(ix, -1, 1)[:-1], np.roll(ix, -1, 1)[1:], ix[1:]; FF = np.stack([a.ravel(), d.ravel(), c.ravel(), b_.ravel()], 1); o = mesh('eye', vv, FF); at = o.data.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.concatenate([cl.reshape(-1, 3), np.ones((n * 128, 1))], 1).astype(np.float32).ravel())
    m, t, b = nodes('ball'); aa = t.nodes.new('ShaderNodeAttribute'); aa.attribute_name = 'col'; t.links.new(aa.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .5; b.inputs['Subsurface Weight'].default_value = .25; b.inputs['Subsurface Scale'].default_value = .002; o.data.materials.append(m)
    # the clear wet front, with its bulge
    def keep_(o_, W3):
        import bmesh; q = (W3 @ Rm.T + np.array([cx, cy, cz])).reshape(-1, 3); pcx = (q[:, 0] - CX + S / 2) / P - .5; pry = (CZ + S / 2 - q[:, 2]) / P - .5; u_ = np.interp(pcx, e['cs'], e['U2']); l_ = np.interp(pcx, e['cs'], e['L2']); ok = (pcx > e['x0'] - 1.5) & (pcx < e['x1'] + 1.5) & (pry > u_ - 4) & (pry < l_ + 3.2); bm = bmesh.new(); bm.from_mesh(o_.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.where(~ok)[0]], context='VERTS'); bm.to_mesh(o_.data); bm.free()
    keep_(o, W); W = p * (r + .00012 + .0010 * np.exp(-(s / (ri * 1.02)) ** 4))[..., None]; o = mesh('cornea', (W @ Rm.T + np.array([cx, cy, cz])).reshape(-1, 3), FF); m = bpy.data.materials.new('wet'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); ou = t.nodes.new('ShaderNodeOutputMaterial'); mx = t.nodes.new('ShaderNodeMixShader'); tr = t.nodes.new('ShaderNodeBsdfTransparent'); gl = t.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02; fr_ = t.nodes.new('ShaderNodeFresnel'); fr_.inputs[0].default_value = 1.45; t.links.new(fr_.outputs[0], mx.inputs[0]); t.links.new(tr.outputs[0], mx.inputs[1]); t.links.new(gl.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], ou.inputs[0]); o.data.materials.append(m); keep_(o, W)
LOOK = (.02, -.40, 1.535)
if SHUT < .93:
    for e in EYES: eye(e)
    # the little pink flesh in the inner corner, and the line of water along the lower lid
    for e in EYES:
        sx = 1 if e['inner'][0] > e['outer'][0] else -1; c = e['inner'][0] - 4.2 * sx; bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, location=(X_(c), e['bally'](X_(c), Z_(e['inner'][1])) - .0001, Z_(e['inner'][1] + .3))); o = bpy.context.object; o.scale = (.0018, .0011, .0013); m, t, b = nodes('flesh'); b.inputs['Base Color'].default_value = (.62, .22, .20, 1); b.inputs['Roughness'].default_value = .18; b.inputs['Subsurface Weight'].default_value = .5; b.inputs['Subsurface Scale'].default_value = .002; o.data.materials.append(m); bpy.ops.object.shade_smooth()
# ---- hair
def hairmat(name, colr, mel=None, rough=.32):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); h = t.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization = 'COLOR'; a = t.nodes.new('ShaderNodeAttribute'); a.attribute_name = 'col'; t.links.new(a.outputs['Color'], h.inputs['Color']); h.inputs['Roughness'].default_value = rough; h.inputs['Radial Roughness'].default_value = .45; t.links.new(h.outputs[0], o.inputs[0]); return m
def strands(name, Pn, Rn, Cn, mat):
    n, m = Pn.shape[:2]; h = bpy.data.hair_curves.new(name); h.add_curves([m] * n); h.points.foreach_set('position', Pn.astype(np.float32).ravel()); h.points.foreach_set('radius', np.broadcast_to(Rn, (n, m)).astype(np.float32).ravel()); a = h.attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([np.broadcast_to(Cn, (n, m, 3)), np.ones((n, m, 1))], -1).astype(np.float32).ravel()); h.materials.append(mat); o = bpy.data.objects.new(name, h); SC.collection.objects.link(o)
red = hairmat('red', None); u8 = np.linspace(0, 1, 8)
hexl = lambda h: lin(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255)
surfd = lambda r, c: samp(dep, r, c)
rowof = lambda r, c: r
# brows: short hairs that lie outwards and up, thickest in the middle; the inner ends raised a little by grief
for bi, b in enumerate(BROWS):
    pts = np.array(b, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]; s /= s[-1]; n = 900; t_ = rng.beta(1.15, 1.25, n); cx_ = np.interp(t_, s, pts[:, 0]); cy_ = np.interp(t_, s, pts[:, 1]); half = np.interp(t_, [0, .12, .5, .85, 1], [4.6, 6.6, 5.6, 3., 1.]); off = rng.uniform(-1, 1, n); cy_ = cy_ + off * half - 3.0 * (1 - sm(t_, 0, .35)); sg = -1 if bi == 0 else 1
    an = np.radians(np.interp(t_, [0, .15, .5, 1], [74, 46, 16, -12]) - off * 14 + rng.normal(0, 7, n)); ln = np.interp(t_, [0, .4, 1], [15, 19, 12]) * rng.uniform(.65, 1.15, n); pr_ = cy_[:, None] - np.sin(an[:, None] - .35 * u8) * u8 * ln[:, None]; pc_ = cx_[:, None] + sg * np.cos(an[:, None] - .35 * u8) * u8 * ln[:, None]; y = nd.map_coordinates(base, [pr_, pc_], order=1) - .00022 - .0009 * np.sin(np.pi * u8 * .8)
    strands('brow', np.stack([X_(pc_), y, Z_(pr_)], -1), .000029 * (1 - .8 * u8) , (hexl('#553522') * rng.uniform(.5, 1.2, (n, 1)))[:, None], red)
# lashes
for e in EYES:
    out = np.sign(e['outer'][0] - e['inner'][0]); cen = (e['x0'] + e['x1']) / 2
    for low in (0, 1):
        n = 170 if not low else 85; i = np.clip((rng.beta(1.25, 1.05, n) if out > 0 else 1 - rng.beta(1.25, 1.05, n)) * 259, 6, 253).astype(int); c = e['cs'][i]; r = (e['L2'] if low else e['U2'])[i]; tt = (c - cen) / (e['x1'] - e['x0']) * 2 * out; x, z = X_(c), Z_(r + (.5 if low else 0)); y = np.array([e['my'][int(q)][low] for q in c]) - .00015; ln = (.0070 + .0026 * sm(tt, -.6, .8)) * rng.uniform(.7, 1.1, n) * (.55 if low else 1)
        sp = tt * .62 * out + rng.normal(0, .07, n); u = np.linspace(0, 1, 10)[None]; dn = 1 if low else SHUT * 1.25 - (1 - SHUT) * .20; el = -.95 * dn; curl = (1.0 * (1 - .35 * SHUT)) if not low else -.25
        a_ = el + curl * u * 1.25; st = ln[:, None] / 10; fy = np.cumsum(np.cos(a_) * st, 1); fz = np.cumsum(np.sin(a_) * st, 1); fx = np.cumsum(np.ones_like(u) * st, 1) * sp[:, None]
        cl_ = rng.integers(0, 9, n) * .02; strands('lash', np.stack([x[:, None] + fx, y[:, None] - fy * .92, z[:, None] + fz], -1), .000046 * (1 - .82 * u[0]) * (.75 if low else 1), hexl('#3a2114') * np.ones((1, 1, 3)), red)
# the hair of her head, combed from the parting down and back over the model's own shape
key = np.unique(np.round(V / 2e-5).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); nk = key.max() + 1; Vw = np.zeros((nk, 3)); cnt = np.zeros(nk); np.add.at(Vw, key, V); np.add.at(cnt, key, 1); Vw /= cnt[:, None]; Tw = key[T]
from scipy.sparse import coo_matrix
ed = np.concatenate([Tw[:, [0, 1]], Tw[:, [1, 2]], Tw[:, [2, 0]]]); Adj = coo_matrix((np.ones(len(ed) * 2), (np.r_[ed[:, 0], ed[:, 1]], np.r_[ed[:, 1], ed[:, 0]])), shape=(nk, nk)).tocsr(); Adj.data[:] = 1; deg = np.asarray(Adj.sum(1)).ravel(); cw = np.zeros((nk, 3)); np.add.at(cw, key, vc); cw /= cnt[:, None]
crown = (Vw[:, 2] > 1.545) & (np.abs(Vw[:, 0]) < .083 - .25 * np.clip(1.575 - Vw[:, 2], 0, 1)) & (Vw[:, 1] < .10) & ((cw[:, 0] - cw[:, 2] > .22) | (Vw[:, 2] > 1.625)); Vs = Vw.copy()
for q_ in range(70): Vs[crown] = Vs[crown] * .45 + (Adj @ Vs / np.maximum(deg, 1)[:, None])[crown] * .55
Vs[crown] += (Vs[crown] - np.array([0, .02, 1.55])) * .022; V = Vs[key]; rest_.data.vertices.foreach_set('co', V.astype(np.float32).ravel()); rest_.data.update()
bv = BVHTree.FromPolygons([tuple(v) for v in V], [tuple(t) for t in T[up_]]); fc = V[T[up_]]; ce = fc.mean(1); fcol = vc[T[up_]].mean(1); nr = np.cross(fc[:, 1] - fc[:, 0], fc[:, 2] - fc[:, 0]); ar = np.linalg.norm(nr, axis=1); ishair = (fcol[:, 0] - fcol[:, 2] > .30) & (fcol[:, 0] < .86) & (ce[:, 2] > 1.50) & (ce[:, 1] < .10); pr_ = (CZ + S / 2 - ce[:, 2]) / P; pc_ = (ce[:, 0] - CX + S / 2) / P
earring = (np.abs(ce[:, 0]) > .052) & (ce[:, 2] < 1.535); ishair &= ~earring; w = ar * ishair; NS = 21000; pk = rng.choice(len(w), NS, p=w / w.sum()); bc = rng.dirichlet((1, 1, 1), NS); roots = (fc[pk] * bc[..., None]).sum(1); PART = X_(336); pz = rng.uniform(150, 240, 1600); px_ = 336 + rng.choice([-1, 1], 1600) * rng.uniform(.0, 6, 1600); pt = np.array([bv.find_nearest(Vector((float(X_(a)), float(samp(wide, b, a)[0]) - .002, float(Z_(b)))))[0] for a, b in zip(px_, pz)]); 
hl = np.array([p for p in SKIN if p[1] < 400], float); qa = np.array(sorted(hl[hl[:, 0] <= 336].tolist(), key=lambda p: p[1])); qb = np.array(sorted(hl[hl[:, 0] > 336].tolist(), key=lambda p: p[1])); t_ = rng.uniform(0, 1, 5200); sd_ = rng.random(5200) < .5; g_ = lambda q, t, k: np.interp(t, np.linspace(0, 1, len(q)), q[:, k])   # along the hairline itself, unevenly
hx = np.where(sd_, g_(qa, t_, 0), g_(qb, t_, 0)) + np.where(sd_, 1, -1) * np.abs(rng.normal(0, 5, 5200)) - np.where(sd_, 2, -2); hy = np.where(sd_, g_(qa, t_, 1), g_(qb, t_, 1)) + np.abs(rng.normal(0, 6, 5200)) - 2; ph = np.array([bv.find_nearest(Vector((float(X_(a)), float(samp(base, b, a)[0]), float(Z_(b)))))[0] for a, b in zip(hx, hy)])
roots = np.concatenate([roots, pt, ph]); NFINE = 5200; NS += 1600 + NFINE; m = 34; H = np.zeros((NS, m, 3))
clump = np.floor(roots[:, 0] * 420 + roots[:, 2] * 160).astype(int); cr_ = np.random.default_rng(5); cj = cr_.normal(size=(5000, 3)); step = .0062
for k in range(NS):
    p = Vector(roots[k]); sd = 1 if p.x > PART else -1; j = cj[clump[k] % 5000]; lift = .0008 + .0022 * abs(j[0]) + rng.uniform(0, .0012); wv = rng.uniform(0, 6)
    for q in range(m):
        loc, nn, ii, dist = bv.find_nearest(p); nn = nn if nn.dot(loc - Vector((0, .03, 1.55))) > 0 else -nn; H[k, q] = loc + nn * (lift * min(1, q / 5 + .1) * max(0, 1 - .8 * q / m) + .0003 * math.sin(q * .9 + wv)); a = min(1, abs(p.x - PART) / .055)
        dv = Vector((sd * (1.15 - .75 * a) + .10 * j[1], .55 + .45 * a, -.20 - .95 * a + .08 * j[2])); dv = (dv - nn * dv.dot(nn)).normalized(); p = loc + dv * step
eye_ = Vector((.026, -.392, 1.531)); mid_ = np.array([0., .01, 1.56])   # nothing stands off her head but a few loose hairs
for k in range(NS):
    if rng.random() < .012: continue
    for q in range(1, m):
        g_ = Vector(mid_ + (H[k, q] - mid_) * .985)
        if q > 3 and bv.ray_cast(eye_, (g_ - eye_).normalized())[0] is None: H[k, q:] = H[k, q - 1]; break
hr_, hc_ = (CZ + S / 2 - H[..., 2]) / P - .5, (H[..., 0] - CX + S / 2) / P - .5; lay = nd.map_coordinates(dep, [hr_, hc_], order=1, mode='nearest') - .0005 - .0007 * rng.random((NS, 1)); inm = nd.map_coordinates(poly(SKIN, 2.5), [hr_, hc_], order=1, mode='constant'); deepin = nd.map_coordinates(poly(SKIN, 13), [hr_, hc_], order=1, mode='constant'); H[..., 1] = np.where((inm > .04) & (hr_ < 430 + rng.normal(0, 22, (NS, 1))) & (deepin < .84 - .36 * sm(hr_, 290, 400) + rng.normal(0, .03, (NS, 1))) & (H[..., 1] - lay < .022), np.minimum(H[..., 1], lay), H[..., 1])
cols = np.stack([hexl('#8c4722'), hexl('#6d3418'), hexl('#a35a2b'), hexl('#7a3c1c')])[rng.integers(0, 4, NS)] * rng.uniform(.75, 1.2, (NS, 1)); u = np.linspace(0, 1, m); thick = np.where(np.arange(NS) >= NS - NFINE, .000030, .000048)[:, None]; strands('hair', H, thick * (1 - .55 * u ** 3), cols[:, None], red)
# a couple of loose strands that have come down by the temples
n = 46; sd = np.where(np.arange(n) % 2 == 0, -1, 1); u = np.linspace(0, 1, 30)[None]; x0 = np.where(sd < 0, 196, 487) + rng.normal(0, 5, n); r0 = 318 + rng.normal(0, 8, n); pcs = x0[:, None] + sd[:, None] * (-10 * np.sin(u * 2.6) + 12 * u) + rng.normal(0, 5, (n, 1)) * u + 2 * np.sin(u * 9 + rng.uniform(0, 1, (n, 1))); prs = r0[:, None] + u * rng.uniform(170, 330, (n, 1)); y = nd.map_coordinates(base, [prs, pcs], order=1) - .003 - .006 * np.sin(u * 3); strands('loose', np.stack([X_(pcs), y, Z_(prs)], -1), .000040 * (1 - .5 * u[0]), (hexl('#8f4d25') * rng.uniform(.8, 1.2, (n, 1)))[:, None], red)
# ---- light: the open window before her, four panes of it; the dark warm room behind
W_ = bpy.data.worlds.new('w'); SC.world = W_; W_.use_nodes = True; bg = W_.node_tree.nodes['Background']; bg.inputs[0].default_value = (.55, .66, .85, 1); bg.inputs[1].default_value = .10
def area(loc, at, sx, sy, pw, c):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y, l.energy, l.color = sx, sy, pw, c; o = bpy.data.objects.new('a', l); SC.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
for i in (-1, 1):
    for k in (-1, 1): area((-.62 + .235 * i, -.98 - .10 * i, 1.90 + .30 * k), (-.02, -.06, 1.56), .42, .54, 2.5, (.80, .90, 1.))
area((.75, .10, 1.75), (0, -.02, 1.58), .3, .6, 2.6, (1., .62, .34)); area((.5, -.9, 1.25), (0, 0, 1.55), .9, .5, .7, (1., .80, .62))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); SC.collection.objects.link(co); SC.camera = co; co.location = (.026, -.392, 1.531); co.rotation_euler = (Vector((.004, -.08, 1.572)) - co.location).to_track_quat('-Z', 'Y').to_euler(); cam.sensor_width = 36; cam.angle = math.radians(42); cam.clip_start = .01; cam.dof.use_dof = True; cam.dof.focus_distance = .300; cam.dof.aperture_fstop = 3.2 * 5
SC.render.engine = 'CYCLES'; SC.cycles.device = 'CPU'; SC.cycles.samples = SPP; SC.cycles.use_adaptive_sampling = True; SC.cycles.adaptive_threshold = .02; SC.cycles.use_denoising = True; SC.cycles.max_bounces = 6; SC.cycles.transparent_max_bounces = 12; SC.cycles.caustics_reflective = SC.cycles.caustics_refractive = False; SC.cycles_curves.shape = 'THICK' if False else 'RIBBONS'; SC.render.film_transparent = True; SC.render.resolution_x = SC.render.resolution_y = PX; SC.view_settings.view_transform = 'AgX'; SC.view_settings.look = 'AgX - Base Contrast'; SC.view_settings.exposure = .75; SC.render.image_settings.file_format = 'PNG'; SC.render.image_settings.color_mode = 'RGBA'; SC.render.image_settings.color_depth = '16'
if len(sys.argv) > 5: r = SC.render; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = map(float, sys.argv[5].split(',')); r.use_border = r.use_crop_to_border = True
if __name__ == '__main__': SC.render.filepath = OUT; bpy.ops.render.render(write_still=True)
if '--data' in sys.argv: np.savez('grid.npz', X=XX, Y=dep, Z=ZZ, cam=np.array(co.matrix_world))
