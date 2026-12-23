"""The model's eyeballs end in a hard edge near the corners of the eyes. This paints the white of the eye and the pink corner
   over that edge, in the open picture and in each step of the closing lids (only where the eyeball still shows).
   python3 eyes.py   (after retouch.py; keeps the untouched lids as lid*_raw.png)"""
import cv2, numpy as np, glob, os, shutil
def rd(f): a = cv2.imread(f, -1); return (a / 257 + .5).astype(np.uint8) if a.dtype == np.uint16 else a
S = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
AREAS = [((730, 1190), [(10, 9), (16, 14.5), (30, 20.5), (41, 26), (49, 34), (45, 39), (40, 44.5), (30, 48), (20, 52.5), (11, 56), (14, 47), (15.4, 35), (14.3, 20)], [(745, (146, 139, 141)), (758, (166, 154, 154)), (768, (172, 142, 138)), (778, (176, 122, 116))]),
         ((1165, 1170), [(5, 9), (16, 11), (30, 13.5), (45, 18.5), (53, 20), (59, 25), (63, 30), (60, 44), (50, 43.5), (42, 49), (33, 55.5), (22, 61.5), (12, 66), (15.5, 52), (16.6, 38), (13, 22)], [(1181, (128, 121, 124)), (1196, (152, 143, 145)), (1212, (160, 138, 136)), (1226, (164, 112, 104))]),
         ((1005, 1185), [(11, 29), (20, 22), (32, 13), (33.5, 47), (28, 43), (19, 35)], [(1016, (150, 98, 92)), (1026, (160, 126, 124)), (1037, (160, 158, 164))])]
raw = rd('open_raw.png')[..., :3]; H, W = raw.shape[:2]; X = np.arange(W, dtype=np.float32); T = np.zeros((H, W, 3), np.float32); M = np.zeros((H, W), np.float32); rng = np.random.default_rng(3)
grain = cv2.GaussianBlur(rng.normal(size=(H, W)).astype(np.float32), (0, 0), 2.2) * 9
for (ox, oy), P, C in AREAS:
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.int32((np.array(P) + (ox, oy)) * 16)], 255, cv2.LINE_AA, 4); d = cv2.distanceTransform((m > 127).astype(np.uint8), cv2.DIST_L2, 5)
    top = np.zeros((H, W), np.float32); on = m > 127; first = np.where(on.any(0), on.argmax(0), 0); yy = np.arange(H)[:, None] - first[None]; shade = .70 + .30 * S(yy / 13.)
    c = np.stack([np.interp(X, [k[0] for k in C], [k[1][2 - b] for k in C]) for b in range(3)], -1)[None] * shade[..., None] + grain[..., None] * .5
    f = cv2.GaussianBlur(m, (0, 0), 1.1).astype(np.float32) / 255; T = np.where(f[..., None] > M[..., None], c, T); M = np.maximum(M, f)
# how far the lid has come down over each corner at each step, and where the clear front of the eyeball shows through a lid
DOWN = ([0, .16, .30, .44, .58, .72, .86, .93, 1], [0, 0, .2, .42, .55, .76, .95, 1.3, 1.3]); BOT = np.zeros(W, np.float32); TOP = np.zeros(W, np.float32)
on = M > .5; TOP[:] = np.where(on.any(0), on.argmax(0), 0); BOT[:] = np.where(on.any(0), H - on[::-1].argmax(0), 0)
GLASS = {'.51': [(168, 190, 243, 254), (594, 678, 226, 242)], '.58': [(168, 190, 245, 262), (594, 678, 234, 250)], '.65': [(168, 190, 249, 262), (594, 678, 236, 252)], '.72': [(168, 190, 250, 265), (594, 678, 239, 256)], '.79': [(168, 190, 257, 270), (594, 678, 245, 260)], '.86': [(168, 190, 261, 272), (594, 678, 250, 261)]}
def unglass(a, n):
    for x0, x1, y0, y1 in GLASS.get(n, []):
        t = np.linspace(0, 1, x1 - x0, dtype=np.float32)[None, :, None]; L = cv2.blur(a[y0:y1, x0 - 9:x0 - 2, :3].astype(np.float32), (7, 1))[:, 3:4]; R = cv2.blur(a[y0:y1, x1 + 2:x1 + 9, :3].astype(np.float32), (7, 1))[:, 3:4]; r = a[y0:y1, x0:x1, :3].astype(np.float32)
        k = np.ones((y1 - y0, x1 - x0), np.float32); k[0] = .3; k[1] = .7; k[-1] = .4; k[:, 0] = k[:, -1] = .5; a[y0:y1, x0:x1, :3] = (r + (L + (R - L) * t - r) * k[..., None]).astype(np.uint8)
def paint(a, o, c=0.):
    d = np.abs(cv2.GaussianBlur(a[..., :3], (0, 0), 1.2).astype(np.float32) - cv2.GaussianBlur(raw, (0, 0), 1.2)).max(-1); q = np.interp(c, *DOWN); k = (M * (1 - S((d - 12) / 26)) * (S((np.arange(H)[:, None] - (TOP + (BOT - TOP) * q)[None]) / 2.5 + .5) if q > 0 else 1.)).astype(np.float32)[..., None]; k = cv2.GaussianBlur(k, (0, 0), .8)[..., None]
    o[..., :3] = np.clip(o[..., :3] * (1 - k) + T * k, 0, 255).astype(np.uint8); return o
o = rd('open.png'); cv2.imwrite('open.png', paint(raw, o), [cv2.IMWRITE_PNG_COMPRESSION, 3])
for f in sorted(glob.glob('lid*.png')):
    if f.endswith('_raw.png'): continue
    r = f[:-4] + '_raw.png'
    if not os.path.exists(r): shutil.copy(f, r)
    a = rd(r); n = f[3:-4]; unglass(a, n); full = a.shape[0] == H
    if not full: x0, y0 = round(.24 * W), round((1 - .53) * H); b = np.zeros((H, W, a.shape[2]), np.uint8); b[y0:y0 + a.shape[0], x0:x0 + a.shape[1]] = a; q = paint(b, b.copy(), float(n))[y0:y0 + a.shape[0], x0:x0 + a.shape[1]]
    else: q = paint(a, a.copy(), float(n))
    cv2.imwrite(f, q, [cv2.IMWRITE_PNG_COMPRESSION, 3]); print(f, a.shape)
