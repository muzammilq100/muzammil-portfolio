"""Each of Muzammil's feathers, drawn again strand by strand at twelve times the size.
The outline, the markings and every colour are read from his texture; only the strands between his pixels are new.
  python3 grow.py [ids]   ->  hi/<id>.png (straightened, tip at the top row's end), hi/<id>_h.png (height), hi/<id>.npz (its own bend, width)"""
import cv2, numpy as np, sys, os
os.makedirs('hi', exist_ok=True); R = np.load('rects.npy')
SH = {0: [(35,1),(33,15),(31,28),(25,63),(24,94),(25.5,129),(30,164),(33.5,199),(33,226),(32.5,243)],
 1: [(29,2),(31.8,35),(36,77),(37,122),(38,171),(38.8,225)],
 2: [(43.3,5),(36.7,28),(29.4,63),(27.6,98),(29.4,129),(35.7,161),(48.6,201)],
 3: [(5.8,51),(43,44),(86,37),(129,34),(177,33),(227,29.5)],
 4: [(85,6),(65.6,28),(46.4,50.6),(32.4,77),(23.7,108),(25.4,142)],
 5: [(28,5),(38.4,29.6),(47,57.6),(53,89),(55,117),(54,148),(51,175),(46,200)],
 6: [(23.6,5),(19.8,36.6),(17.3,68),(17.3,99.5),(19,138),(20.8,173),(25,231)],
 7: [(26.4,5),(32.7,40),(39,68),(43,103),(43,138),(41.4,173),(37.9,241)],
 8: [(38.3,5),(30.3,40),(25,75),(24,106.5),(25.7,138),(30.3,166),(33.8,208)],
 9: [(5.4,96),(33,91),(61.3,71.6),(78.8,47),(89,28),(98,6)],
 10: [(31,5),(26.7,43.6),(25,82),(27.4,117),(30.2,152),(32,187),(32,226)],
 11: [(35.6,2),(59.8,92),(79.8,177),(90,261),(92.7,341),(94,422),(97,505)],
 12: [(56,2),(80,38),(102.5,80),(114.5,108),(128.5,201),(133,281),(130.6,381),(96,454),(60,500)]}
def spl(P, n):
    from scipy.interpolate import CubicSpline
    P = np.array(P, float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; f = CubicSpline(t, P); q = f(np.linspace(0, t[-1], n)); L = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
    q = np.stack([np.interp(np.linspace(0, L[-1], n), L, q[:, k]) for k in (0, 1)], 1); T = np.gradient(q, axis=0); T /= np.hypot(*T.T)[:, None]; return q, np.stack([-T[:, 1], T[:, 0]], 1), L[-1]
S_ = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise1(n, k, r): p = r.normal(size=k + 4); x = np.linspace(0, k, n); i = x.astype(int); f = x - i; f = f * f * (3 - 2 * f); return p[i] * (1 - f) + p[i + 1] * f
def grow(k, H=3072):
    r = np.random.default_rng(k + 5)
    if k < 11: x, y, w, h = R[k]; a = cv2.imread('ft/0.webp', -1)[y:y + h, x:x + w].astype(np.float32) / 255
    else: a = cv2.imread(f'ft/{3 if k == 11 else 4}.webp', -1).astype(np.float32) / 255
    if k < 11:   # only this feather, not a neighbour's edge
        n, lab, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > .08).astype(np.uint8), connectivity=8); big = 1 + st[1:, 4].argmax(); a[..., 3] *= cv2.dilate((lab == big).astype(np.uint8), np.ones((3, 3))) > 0
    unit = 1. if k < 11 else (.5 if k == 11 else .5)            # his bigger pictures have finer pixels
    q, N, L = spl(SH[k], H)
    # clean the small picture's colour noise (its light stays), and let its colours run on past the outline
    m = (a[..., 3] > .6).astype(np.float32); c = a[..., :3] * m[..., None]; w_ = m.copy(); fill = c.copy()
    for z in (3, 5, 9, 17, 33): b = cv2.blur(c, (z, z)); bw = cv2.blur(m, (z, z)); g = (w_ < .5) & (bw > .02); fill[g] = b[g] / bw[g][..., None]; w_[g] = 1
    lab_ = cv2.cvtColor(fill, cv2.COLOR_BGR2Lab); z = 5 if k < 11 else 7
    for ch in (1, 2): lab_[..., ch] = cv2.GaussianBlur(cv2.medianBlur(lab_[..., ch], 5), (0, 0), 1.3)
    pr = np.dstack([np.clip(cv2.cvtColor(lab_, cv2.COLOR_Lab2BGR), 0, 1), a[..., 3]]).astype(np.float32)
    hal = int(np.ceil(max(np.abs(((np.argwhere(a[..., 3] > .3)[:, ::-1] - q[::24, None]) * N[::24, None]).sum(-1))[np.abs(((np.argwhere(a[..., 3] > .3)[:, ::-1] - q[::24, None]) * np.stack([N[::24, 1], -N[::24, 0]], -1)[:, None]).sum(-1)) < 1.].max(), 8) + 3)); sc = H / L; W = int(2 * hal * sc)
    d = (np.arange(W, dtype=np.float32) + .5) / sc - hal; s = np.arange(H, dtype=np.float32) / sc; ad = np.abs(d); side = np.sign(d)
    def src(sv, dv, blur=0):
        i = np.clip(sv * sc, 0, H - 1); X = (np.interp(i, np.arange(H), q[:, 0]) + dv * np.interp(i, np.arange(H), N[:, 0])).astype(np.float32); Y = (np.interp(i, np.arange(H), q[:, 1]) + dv * np.interp(i, np.arange(H), N[:, 1])).astype(np.float32)
        return cv2.remap(pr, X, Y, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE if False else cv2.BORDER_CONSTANT)
    # how far each strand runs towards the tip as it leaves the shaft (his pixels per pixel out)
    hw = hal * .8; run = lambda t, S: (.82 + .35 * S / L) * t + (.85 + .3 * S / L) * t * t / hw
    DS = .36 / (sc / 12.8) ** .0 / unit * .9; nb = int(L / DS) + 200
    A0 = src(np.repeat(s[:, None], W, 1)[::8], np.repeat(d[None], H, 0)[::8])[..., 3]; dens = (A0 > .5).sum(1) / sc; full = np.percentile(dens, 90); start = np.argmax(dens > .30 * full) * 8; first = np.argmax(dens > .10 * full) * 8
    out = np.zeros((H, W, 4), np.float32); hgt = np.zeros((H, W), np.float32); loose = np.zeros((H, W), np.float32)
    for sg in (-1, 1):
        cols = np.where(side == sg)[0]; D = ad[cols][None]; Sv = s[:, None]
        jit = noise1(nb, 26, r) * .55 + noise1(nb, 90, r) * .22 + r.normal(size=nb) * .05                       # neighbouring strands lean together
        b0 = (Sv - run(D, Sv) + 60 * DS) / DS; lean = jit[np.clip(b0.astype(int), 0, nb - 1)] * (D / hw) ** 1.6 * 1.1 / unit
        # where the vane has parted: strands of one side draw back, those of the other stay
        for _ in range(r.integers(2, 5)):
            p = r.uniform(.30, .93) * nb; g = r.uniform(.5, 1.5) / unit; m = np.exp(-np.clip((b0 - p) / r.uniform(18, 40), -40, 40) ** 2 if False else -np.clip(b0 - p, 0, 400) / r.uniform(14, 34)) * (b0 > p); lean = lean + m * g * S_(D / hw, r.uniform(.25, .6), 1.)
        B = b0 + lean / DS; bi = np.clip(np.floor(B).astype(int), 0, nb - 1); f = B - np.floor(B) - .5
        tone = 1 + .075 * r.normal(size=nb) + .05 * noise1(nb, 40, r); sj = r.normal(size=nb) * .16 / unit + noise1(nb, 160, r) * .30 / unit; ln = r.normal(size=nb) * .014
        sq = (bi + .5 - 60) * DS + run(D, Sv) + sj[bi]                                                            # along one strand: one line of his picture
        c = src(sq, sg * np.maximum(D, 1.7 / unit) * np.ones_like(Sv)); al = np.clip(c[..., 3], 0, 1); col = c[..., :3]
        # each strand ends where his outline ends, a little sooner or later than its neighbour
        c2 = src(sq, sg * D * (1 + ln[bi]) + sg * .4); e = np.clip(c2[..., 3], 0, 1); wd = np.clip((e - .34) * 5.5, 0, 1)
        near = S_(np.clip(e, 0, 1), .45, .97); half = .5 * (.30 + .72 * near) * np.minimum(1, wd * 1.5); px = 1 / (DS * sc) * 1.0
        cov = np.clip((half - np.abs(f)) / px + .5, 0, 1) * (wd > .02); cov = cov * ((Sv > first / sc - 2) | (D < 4 / unit));
        # the loose down near the quill is drawn as hairs of its own (below): here only what is dense stays
        prof = np.sqrt(np.clip(1 - (f * 1.75) ** 2, .05, 1)); shade = (.80 + .22 * prof) * tone[bi]; fine = 1.
        out[:, cols, :3] = col * (shade * fine)[..., None]; out[:, cols, 3] = cov; hgt[:, cols] = prof * .5 + .5 * jit[bi] * .15; loose[:, cols] = S_(D / hw, .45, 1.) * (1 - .4 * near) + (1 - near) * .6
    # down: soft long hairs where his picture has wisps
    import cairocffi as cairo
    A0 = src(np.repeat(s[:, None], W, 1)[::8], np.repeat(d[None], H, 0)[::8])[..., 3]; dens = (A0 > .5).sum(1) / sc; full = np.percentile(dens, 90); start = np.argmax(dens > .30 * full) * 8; first = np.argmax(dens > .10 * full) * 8
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); cx = cairo.Context(surf); cx.set_line_cap(cairo.LINE_CAP_ROUND); nh = int(330 if k not in (3, 9, 12) else 160); zone = (max(first - 90, 40), min(start + 420, H - 1))
    for j in range(nh):
        u = r.beta(1.3, 1.7); y0 = zone[0] + u * (zone[1] - zone[0]); sg = r.choice((-1, 1)); ln = hal * sc * (.35 + .55 * r.random()) * (1 - .35 * abs(u - .5)); an = np.radians(r.uniform(15, 80) - 40 * u + 10); n = 14; P = [(W / 2 + sg * 2, y0)]; cu = r.normal() * .10; cc = src(np.array([[y0 / sc + 6]]), np.array([[sg * 4.]]))[0, 0]; cc = cc[:3]; cc = np.clip(cc * .75 + .25 * np.array([.80, .84, .86]), 0, 1) * r.uniform(.82, 1.08)
        for i in range(n): st_ = ln / n; P.append((P[-1][0] + sg * np.cos(an) * st_, P[-1][1] + np.sin(an) * st_)); an += cu + r.normal() * .10
        for i in range(n): cx.set_source_rgba(*np.clip(cc[::-1], 0, 1), .85 * (1 - (i / n) ** 2 * .7)); cx.set_line_width(2.3 * (1 - .7 * i / n)); cx.move_to(*P[i]); cx.line_to(*P[i + 1]); cx.stroke()
    h_ = np.frombuffer(surf.get_data(), np.uint8).reshape(H, surf.get_stride() // 4, 4)[:, :W].astype(np.float32) / 255; o = out[..., 3:]; ha = h_[..., 3:]
    na = o + ha * (1 - o); out[..., :3] = (out[..., :3] * o + h_[..., :3] * (1 - o)) / np.maximum(na, 1e-3); out[..., 3:] = na; loose = np.maximum(loose, ha[..., 0] * (1 - o[..., 0]))
    # under the shaft the vane is closed; spread colour under clear pixels so nothing dark shows at an edge
    near = np.clip(1.6 / unit - ad, 0, 1)[None]; vs = S_(np.arange(H), start - 60, start + 200)[:, None]; out[..., 3] = np.maximum(out[..., 3], near * vs)
    m = out[..., 3:]; bl = cv2.blur(out[..., :3] * m, (9, 9)) / np.maximum(cv2.blur(m, (9, 9))[..., None] if m.shape[-1] == 1 else m, 1e-3); out[..., :3] = np.where(m > .4, out[..., :3], bl)
    shc = src(s[::16, None], np.zeros((len(s[::16]), 1)))[:, 0]; shc = shc[:, :3]
    cv2.imwrite(f'hi/{k}.png', (np.clip(out, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 1]); cv2.imwrite(f'hi/{k}_h.png', (np.clip(hgt, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 1]); cv2.imwrite(f'hi/{k}_l.png', cv2.resize((np.clip(loose, 0, 1) * 255).astype(np.uint8), None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA))
    np.savez(f'hi/{k}.npz', q=(q[::32] / L), half=hal / L, shaft=shc[:, ::-1], start=start / H); print(k, 'L', round(L), 'W', W, H, 'start', round(start / H, 2), flush=True)
if __name__ == '__main__':
    for k in ([int(v) for v in sys.argv[1:]] or SH): grow(k)
