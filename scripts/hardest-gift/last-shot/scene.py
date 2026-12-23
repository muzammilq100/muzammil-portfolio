"""The open drawer of the last shot: Muzammil's feathers, laid one after the other so that each rests on what lies under it.
  python3 scene.py <wide|tall|top> <width px> <samples> <out.png>"""
import bpy, numpy as np, sys, cv2, os, json
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates
VIEW, PX, SPP, OUT = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
S_ = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
W2 = 18.1; G = 10; N = int(W2 * 2 * G); HM = np.zeros((N, N))          # the ground so far, in cm, ten points to a cm
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def link(o): sc.collection.objects.link(o); return o
def img(p, raw=False): i = bpy.data.images.load(p, check_existing=True); i.colorspace_settings.name = 'Non-Color' if raw else 'sRGB'; return i
def mat_vane(k, tint):
    key = f'v{k}{tint}'
    if key in bpy.data.materials: return bpy.data.materials[key]
    m = bpy.data.materials.new(key); m.use_nodes = True; T = m.node_tree; n, l = T.nodes, T.links; b = n['Principled BSDF']
    t = n.new('ShaderNodeTexImage'); t.image = img(f'//hi/{k}.png' if 0 else f'hi/{k}.png'); t.interpolation = 'Cubic'; h = n.new('ShaderNodeTexImage'); h.image = img(f'hi/{k}_h.png', True)
    col = t.outputs['Color']
    if tint:
        hs = n.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = tint[0]; hs.inputs['Value'].default_value = 1; l.new(col, hs.inputs['Color'])
        g = n.new('ShaderNodeGamma'); g.inputs['Gamma'].default_value = tint[1]; l.new(hs.outputs['Color'], g.inputs['Color']); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs['Factor'].default_value = 1; l.new(g.outputs['Color'], x.inputs[6]); x.inputs[7].default_value = (*tint[2], 1); col = x.outputs[2]
    l.new(col, b.inputs['Base Color']); b.inputs['Roughness'].default_value = .48; b.inputs['Specular IOR Level'].default_value = .16 if tint and tint[1] > 2 else .35; b.inputs['Sheen Weight'].default_value = 0 if tint and tint[1] > 2 else .12; b.inputs['Sheen Roughness'].default_value = .4
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .012; l.new(h.outputs['Color'], bu.inputs['Height']); l.new(bu.outputs['Normal'], b.inputs['Normal'])
    tr = n.new('ShaderNodeBsdfTranslucent'); l.new(col, tr.inputs['Color']); mx = n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .06 if tint and tint[1] > 2 else .22; l.new(b.outputs[0], mx.inputs[1]); l.new(tr.outputs[0], mx.inputs[2])
    tp = n.new('ShaderNodeBsdfTransparent'); m2 = n.new('ShaderNodeMixShader'); l.new(t.outputs['Alpha'], m2.inputs[0]); l.new(tp.outputs[0], m2.inputs[1]); l.new(mx.outputs[0], m2.inputs[2]); l.new(m2.outputs[0], n['Material Output'].inputs['Surface']); return m
def mat_shaft(c, dark):
    m = bpy.data.materials.new('shaft'); m.use_nodes = True; n = m.node_tree.nodes; b = n['Principled BSDF']; a = n.new('ShaderNodeVertexColor'); a.layer_name = 'c'; m.node_tree.links.new(a.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .30; b.inputs['Subsurface Weight'].default_value = .0 if dark else .25; b.inputs['Subsurface Radius'].default_value = (.1, .06, .04); b.inputs['Subsurface Scale'].default_value = .2; return m
def mesh(name, V, F, mt, uv=None, col=None):
    me = bpy.data.meshes.new(name); me.from_pydata(V.tolist(), [], F.tolist()); me.materials.append(mt); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); li = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', li)
    if uv is not None: u = me.uv_layers.new(); u.data.foreach_set('uv', uv[li].astype(np.float32).ravel())
    if col is not None: c = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[col, np.ones(len(col))].astype(np.float32).ravel())
    return link(bpy.data.objects.new(name, me))
def at(M, x, y): return map_coordinates(M, [np.clip((y + W2) * G - .5, 0, N - 1), np.clip((x + W2) * G - .5, 0, N - 1)], order=1)
def lay(k, x, y, ang, L, tint=None, flip=False, bow=.25, droop=.16, seed=0, stiff=9, curl=0., show=True):
    global HM
    if tint is BLK and os.environ.get('NOHERO'): return
    if tint is not BLK and os.environ.get('ONLYHERO'): show = False
    r = np.random.default_rng(seed + k * 7); D = np.load(f'hi/{k}.npz'); q = D['q'].copy(); hw = float(D['half']) * L; ns, nd = 220, 41
    t0 = np.linspace(0, 1, len(q)); q = np.stack([np.interp(np.linspace(0, 1, ns), t0, gaussian_filter1d(q[:, i], 1.5)) for i in (0, 1)], 1); q[:, 1] *= -1 if not flip else 1
    dr = q[-1] - q[0]; a = np.radians(ang) - np.arctan2(dr[1], dr[0]); R = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]); q = (q - (q[0] + q[-1]) / 2) @ R.T * L + (x, y); T = np.gradient(q, axis=0); T /= np.hypot(*T.T)[:, None]; Nn = np.stack([T[:, 1], -T[:, 0]], 1) * (1 if not flip else -1)
    u = np.linspace(0, 1, ns); d = np.linspace(-1, 1, nd); P = q[:, None] + Nn[:, None] * (d[None, :, None] * hw)
    g = at(HM, P[..., 0], P[..., 1]); al = cv2.imread(f'hi/{k}.png', -1)[..., 3]; al = cv2.resize(al, (nd, ns), interpolation=cv2.INTER_AREA) / 255.; rad = (.0072 * L) * (1 - .86 * u ** .8)
    # the shaft is stiff: it bridges from one thing to the next, and bends only a little under its own weight
    hs = np.maximum(at(HM, *q.T), g[:, nd // 2 - 2:nd // 2 + 3].max(1)); z = hs.copy()
    for _ in range(60): z = np.maximum(gaussian_filter1d(z, stiff, mode='nearest'), hs)
    z = gaussian_filter1d(z, 4, mode='nearest') + rad + .02 + bow * 4 * u * (1 - u) * (1 - u * .3) + curl * S_(u, .55, 1) ** 1.6
    # the vane is soft: it hangs from the shaft until it touches something
    e = np.abs(d)[None]; V = z[:, None] + droop * (np.sin(np.minimum(e * 2.6, 2.2)) * .45 * hw * .35 - e ** 1.7 * hw * .75) + .035 * hw * np.sin(u[:, None] * r.uniform(7, 12) + d[None] * 1.5 + r.uniform(0, 6)) * e
    V = np.maximum(V, g + .03); V = .5 * V + .5 * gaussian_filter(V, (4, 1.6), mode='nearest'); V = np.maximum(V, g + .018); V[:, nd // 2] = z - rad * .4
    v = np.dstack([P, V]).reshape(-1, 3); i = np.arange((ns - 1) * nd).reshape(ns - 1, nd)[:, :-1].ravel(); F = np.stack([i, i + 1, i + nd + 1, i + nd], 1); uv = np.stack([np.tile((d + 1) / 2, ns), 1 - np.repeat(u, nd)], 1)
    if show:
        o = mesh(f'f{k}', v, F, mat_vane(k, tint), uv); sb = o.modifiers.new('s', 'SUBSURF'); sb.levels = sb.render_levels = 1
        VANE.append((o, k, (np.c_[T, np.zeros(ns)][:, None] * .78 + np.c_[Nn, np.zeros(ns)][:, None] * np.sign(d)[None, :, None] * .62).reshape(-1, 3)))
        if tint is BLK: HERO.update(q0=q[0].tolist(), q1=q[-1].tolist(), z0=float(z[0]), z1=float(z[-1]), L=L)
        # its shaft
        m = 10; A = np.linspace(0, 2 * np.pi, m, endpoint=False); C = np.c_[q, z]; up = np.array([0, 0, 1.]); ring = C[:, None] + rad[:, None, None] * (np.cos(A)[None, :, None] * np.c_[Nn, np.zeros(ns)][:, None] + np.sin(A)[None, :, None] * up * .85); j = np.arange((ns - 1) * m).reshape(ns - 1, m); F2 = np.stack([j, np.roll(j, -1, 1), np.roll(j, -1, 1) + m, j + m], -1).reshape(-1, 4)
        sh = D['shaft']; sh = np.stack([np.interp(u, np.linspace(0, 1, len(sh)), gaussian_filter1d(sh[:, c], 6)) for c in range(3)], 1); lum = sh.mean(1, keepdims=True); horn = np.array([.86, .78, .66]); c = np.clip(1.18 * (.35 * sh + .65 * horn * np.maximum(lum, .6)), 0, 1) ** 2.2; dk = bool(tint and tint[1] > 2)
        if dk: c = c * (.10 + .55 * (1 - S_(u, .05, .30)) + .35 * S_(u, .80, .90))[:, None]
        mesh(f's{k}', ring.reshape(-1, 3), F2, mat_shaft(None, dk), None, np.repeat(c, m, 0))
    fu, fd = np.meshgrid(np.linspace(0, ns - 1, 900), np.linspace(0, nd - 1, 240), indexing='ij'); c_ = lambda M: map_coordinates(M, [fu, fd], order=1); X, Y, Z, A_ = c_(P[..., 0]), c_(P[..., 1]), c_(V), c_(al); ix, iy = ((X + W2) * G).astype(int), ((Y + W2) * G).astype(int); ok = (A_ > .35) & (ix >= 0) & (iy >= 0) & (ix < N) & (iy < N); np.maximum.at(HM, (iy[ok], ix[ok]), Z[ok] + .02)
    fx = np.linspace(0, ns - 1, 1500); cx, cy, cz = (np.interp(fx, np.arange(ns), w) for w in (q[:, 0], q[:, 1], z + rad)); ix, iy = ((cx + W2) * G).astype(int), ((cy + W2) * G).astype(int); ok = (ix >= 0) & (iy >= 0) & (ix < N) & (iy < N); np.maximum.at(HM, (iy[ok], ix[ok]), cz[ok] + .02)
# ---- the drawer
def wood(name, scale, rot, off=(0, 0), dark=1.):
    m = bpy.data.materials.new(name); m.use_nodes = True; T = m.node_tree; n, l = T.nodes, T.links; b = n['Principled BSDF']; tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / scale,) * 3; mp.inputs['Rotation'].default_value = (0, 0, rot); mp.inputs['Location'].default_value = (*off, 0); l.new(tc.outputs['UV'], mp.inputs[0]); t = [n.new('ShaderNodeTexImage') for _ in range(3)]
    for x, f in zip(t, ('diff', 'arm', 'nor_gl')): x.image = img(f'./wood/brown_planks_09_{f}.jpg', f != 'diff'); l.new(mp.outputs[0], x.inputs[0])
    g = n.new('ShaderNodeGamma'); g.inputs['Gamma'].default_value = 1.75; l.new(t[0].outputs[0], g.inputs[0]); x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs['Factor'].default_value = 1; l.new(g.outputs[0], x.inputs[6]); x.inputs[7].default_value = (.62 * dark, .36 * dark, .23 * dark, 1); l.new(x.outputs[2], b.inputs['Base Color'])
    r = n.new('ShaderNodeMath'); r.operation = 'MULTIPLY'; r.inputs[1].default_value = .72; s = n.new('ShaderNodeSeparateColor'); l.new(t[1].outputs[0], s.inputs[0]); l.new(s.outputs[1], r.inputs[0]); l.new(r.outputs[0], b.inputs['Roughness']); nm = n.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = .9; l.new(t[2].outputs[0], nm.inputs['Color']); l.new(nm.outputs[0], b.inputs['Normal']); b.inputs['Specular IOR Level'].default_value = .3; return m
def board(x0, x1, y0, y1, z0, z1, mt, along='x'):
    v = np.array([(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], float); F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]; me = bpy.data.meshes.new('b'); me.from_pydata(v.tolist(), [], F); me.materials.append(mt); u = me.uv_layers.new()
    for p in me.polygons:
        nn = np.abs(np.array(p.normal)); 
        for li in p.loop_indices:
            c = v[me.loops[li].vertex_index]; a, b = (c[0], c[1]) if nn[2] > .5 else (c[0], c[2]) if nn[1] > .5 else (c[1], c[2]); u.data[li].uv = (a, b) if along == 'x' or nn[2] < .5 else (b, a)
    o = link(bpy.data.objects.new('b', me)); be = o.modifiers.new('b', 'BEVEL'); be.width = .12; be.segments = 3; return o
H = 5.6; ot = bpy.data.materials.new('out'); ot.use_nodes = True; ot.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.006, .0035, .0025, 1); ot.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .02; ot.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 1; fl, wl = wood('floor', 46, 0, (.13, .02)), wood('wall', 46, 0, (.4, .31), .85)
board(-19, 19, -19, 19, -1, 0, fl); board(-19.6, 19.6, W2, W2 + 1.5, -1, H, wl); board(-19.6, 19.6, -W2 - 1.5, -W2, -1, H, wl); board(-60, 60, W2 + 1.6, 60, H - 3, H + .5, ot); board(-60, 60, -60, -W2 - 1.6, H - 6, H - 1, ot); board(-60, -W2 - 1.6, -19, 19, H - 6, H - 1, ot); board(W2 + 1.6, 60, -19, 19, H - 6, H - 1, ot); board(-W2 - 1.5, -W2, -W2, W2, -1, H, ot); board(W2, W2 + 1.5, -W2, W2, -1, H, ot)
for a, b in ((0, 2 * W2), (90, 2 * W2)): pass
board(-19.8, -W2 - .05, -19.7, 19.7, H + .001, H + .05, ot); board(-19.8, 19.8, -19.8, -W2 - .1, H + .001, H + .05, ot)
VANE = []; HERO = {}
exec(open('layout.py').read())
# ---- light and lens
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.30, .40, .55, 1); w.node_tree.nodes['Background'].inputs[1].default_value = AMB
from mathutils import Vector
def aim(o, p): o.rotation_euler = (Vector(p) - o.location).to_track_quat('-Z', 'Y').to_euler()
def spot(loc, to, power, col, size, ang, blend=1.):
    l = bpy.data.lights.new('s', 'SPOT'); l.energy = power; l.color = col; l.shadow_soft_size = size; l.spot_size = np.radians(ang); l.spot_blend = blend; o = link(bpy.data.objects.new('s', l)); o.location = loc; aim(o, to)
for s in LIGHTS: spot(*s)
c = bpy.data.cameras.new('c'); o = link(bpy.data.objects.new('c', c)); sc.camera = o; c.clip_end = 500
if VIEW == 'top': c.type = 'ORTHO'; c.ortho_scale = 2 * W2; o.location = (0, 0, 60); ASP = 1
elif VIEW == 'quill': c.type = 'ORTHO'; c.ortho_scale = 17; o.location = (0, 0, 60); ASP = .25
else:
    C = CAM[VIEW]; o.location = C['at']; aim(o, C['to']); c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.lens = C['lens']; ASP = C['asp']; c.dof.use_dof = True; c.dof.focus_distance = (Vector(C['focus']) - o.location).dot((Vector(C['to']) - o.location).normalized()); c.dof.aperture_fstop = C['f'] ; sc.unit_settings.scale_length = 1.
R = sc.render; R.engine = 'CYCLES'; R.resolution_x = PX; R.resolution_y = round(PX * ASP); cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 2; cy.transmission_bounces = 3; cy.transparent_max_bounces = 24; cy.sample_clamp_indirect = 4
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = EXP; R.image_settings.file_format = 'PNG'; R.filepath = OUT if OUT[0] == '/' else __import__('os').path.abspath(OUT); R.threads_mode = 'AUTO'
json.dump(HERO, open('hero_%s.json' % (VIEW + '_' + LAYOUT), 'w')) if HERO else 0
if os.environ.get('ONLYHERO') or VIEW == 'quill':
    R.film_transparent = True
    for ob in list(sc.objects):
        if ob.name[0] == 'b' and ob.type == 'MESH': ob.is_holdout = False; ob.visible_camera = False
if os.environ.get('FLOW'):
    # how loose each point is (red) and which way its strand runs on the screen (green, blue)
    M = np.array(o.rotation_euler.to_matrix()); still = bpy.data.materials.new('still'); still.use_nodes = True; n = still.node_tree.nodes; e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = (0, .5, .5, 1); still.node_tree.links.new(e.outputs[0], n['Material Output'].inputs[0])
    for ob in sc.objects:
        if ob.type == 'MESH' and ob.name[0] != 'f': ob.data.materials.clear(); ob.data.materials.append(still)
    for ob, k, dv in VANE:
        c2 = np.stack([dv @ M[:, 0], dv @ M[:, 1]], 1); c2 /= np.maximum(np.hypot(*c2.T)[:, None], 1e-3); at_ = ob.data.color_attributes.new('dir', 'FLOAT_COLOR', 'POINT'); at_.data.foreach_set('color', np.c_[np.zeros(len(c2)), c2 * .5 + .5, np.ones(len(c2))].astype(np.float32).ravel())
        m = bpy.data.materials.new('fl'); m.use_nodes = True; T_ = m.node_tree; n, l = T_.nodes, T_.links; A = n.new('ShaderNodeVertexColor'); A.layer_name = 'dir'; I = n.new('ShaderNodeTexImage'); I.image = img(f'hi/{k}_l.png', True); I2 = n.new('ShaderNodeTexImage'); I2.image = img(f'hi/{k}.png'); s1 = n.new('ShaderNodeSeparateColor'); s2 = n.new('ShaderNodeSeparateColor'); cc = n.new('ShaderNodeCombineColor')
        l.new(A.outputs[0], s1.inputs[0]); l.new(I.outputs[0], s2.inputs[0]); l.new(s2.outputs[0], cc.inputs[0]); l.new(s1.outputs[1], cc.inputs[1]); l.new(s1.outputs[2], cc.inputs[2]); e = n.new('ShaderNodeEmission'); l.new(cc.outputs[0], e.inputs[0]); t = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); l.new(I2.outputs[1], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(e.outputs[0], x.inputs[2]); l.new(x.outputs[0], n['Material Output'].inputs[0]); ob.data.materials.clear(); ob.data.materials.append(m)
    w.node_tree.nodes['Background'].inputs[0].default_value = (0, .5, .5, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1; cy.use_denoising = False; cy.max_bounces = 0; sc.view_settings.view_transform = 'Raw'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0
bpy.ops.render.render(write_still=True)
