"""Makes what the room needs from the rendered face: the picture, the sheet of closing eyelids, how far each
   point is, and where the tears run.   python3 prep.py <out dir>"""
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as nd
OUT = sys.argv[1]; G = np.load('grid.npz'); X, Y, Z, M = G['X'], G['Y'], G['Z'], G['cam']; Mi = np.linalg.inv(M); f = 1 / np.tan(np.radians(42) / 2)
def proj(P): q = np.concatenate([P, np.ones(P.shape[:-1] + (1,))], -1) @ Mi.T; d = -q[..., 2]; return np.stack([q[..., 0] / d * f * .5 + .5, .5 - q[..., 1] / d * f * .5], -1), d
def at(c, r): i = [np.atleast_1d(r).astype(float), np.atleast_1d(c).astype(float)]; ZZ = lambda A: nd.map_coordinates(A, i, order=1); return np.stack([-.12 + (np.atleast_1d(c) + .5) / 3000., ZZ(Y), 1.575 + .12 - (np.atleast_1d(r) + .5) / 3000.], -1)
# the picture: colour carried out a little past the edges, so that no dark rim shows
def bleed(im):
    a = np.asarray(im.convert('RGBA')).astype(np.float32); al = a[..., 3:] / 255; w = al; c = a[..., :3] * al; o = np.where(al > .02, a[..., :3], 0)
    for s in (2, 6, 20): b = np.stack([nd.gaussian_filter(c[..., k], s) for k in range(3)], -1); n = nd.gaussian_filter(w[..., 0], s)[..., None]; est = b / np.maximum(n, 1e-4); k = np.clip(1 - al * 1.4, 0, 1) * (n > .002); o = np.where((al < .9) & (n > .002) & (o.sum(-1, keepdims=True) * (al > .9) == 0) , est, o) if s == 2 else np.where((o.sum(-1, keepdims=True) == 0) & (n > .002), est, o)
    return Image.fromarray(np.concatenate([np.clip(o, 0, 255), a[..., 3:]], -1).astype('uint8'))
im = bleed(Image.open('open.png')); im.save(OUT + '/face.png')
names = ['.16', '.23', '.30', '.37', '.44', '.51', '.58', '.65', '.72', '.79', '.86', '.93', '1']; w, h = 896, 408; cols = 3; sh = Image.new('RGB', (w * cols, h * 5))
for i, n in enumerate(names): a = Image.open(f'lid{n}.png'); size = a.size; sh.paste(a.convert('RGB').resize((w, h), Image.LANCZOS), (i % cols * w, i // cols * h))
sh.save(OUT + '/lids.png')
# how far: the nearest of the new face and the model's hair, on a small grid
V = np.load('mesh.npz')['V']; R = 128; D = np.full((R, R), 9., np.float32)
for P in (V[V[:, 2] > 1.36], np.stack([X, Y, Z], -1)[100:, 150:530].reshape(-1, 3)):
    p, d = proj(P); i = (p * R).astype(int); ok = (i >= 0).all(1) & (i < R).all(1) & (d > .1); np.minimum.at(D, (i[ok, 1], i[ok, 0]), d[ok])
D = nd.grey_closing(np.where(D > 8, 0, D), 5); D = np.where(D < .05, np.nan, D); idx = nd.distance_transform_edt(np.isnan(D), return_distances=False, return_indices=True); D = D[tuple(idx)]; D = nd.gaussian_filter(nd.median_filter(D, 3), 1.1); np.round(D * 30000).astype('<u2').tofile(OUT + '/face-depth.bin'); print('depth', D.min(), D.max())
# the ways of the tears: out over the lower lid near the inner corner, down beside the nose
T = [[(284, 443.5), (284.5, 449), (287, 458), (290, 470), (290.5, 484), (287, 500), (281, 517), (273, 536), (264, 556)], [(375, 441.5), (373, 448), (370, 458), (367.5, 470), (367.5, 484), (371, 500), (377.5, 517), (386, 536), (395, 556)]]
Lw = [[(214, 437.5), (221, 443), (230, 447.5), (241, 450.6), (254, 451), (267, 449), (277, 445.8), (286, 441.5)], [(372.5, 439.5), (381, 443.6), (391, 446.6), (403, 448.4), (416, 448), (427, 444.8), (436, 438.8), (443, 432)]]
pr = lambda L: np.round(proj(at(*np.array(L).T) + np.array([0, -.0006, 0]))[0], 5).tolist()
mm = float(np.linalg.norm(proj(at(300, 450))[0] - proj(at(330, 450))[0]) / 10.)   # one millimetre in the picture
# eyes, and the middle of the nose
json.dump(dict(cam=M[:3, 3].tolist(), rot=M[:3, :3].tolist(), fov=42, tears=[pr(t) for t in T], lids=[pr(l) for l in Lw], mm=mm, crop=[.24, .68, .33, .53], frames=len(names), cols=cols, rows=5, eyes=proj(at([250, 408], [434, 432]))[0].tolist()), open(OUT + '/face.json', 'w')); print(open(OUT + '/face.json').read()[:600])
