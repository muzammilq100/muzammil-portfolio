"""The same drawer from above, for the story just before: graded like the last shot, the robin's feather as black as there. No new render.   python3 match.py"""
import cv2, numpy as np
def tone(a): x = np.clip(a, 0, 1); return np.clip(x + .88 * (x - .36) * x * (1 - x) - .035 * (1 - x) ** 3, 0, 1)
S = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
for L in ('wide', 'tall'):
    a, b = (cv2.imread(f'c_{k}_{L}.png').astype(np.float32) / 255 for k in ('top', 'toph')); d = np.abs(a - b).max(-1); m = cv2.morphologyEx((d > .05).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)); n, lab, st, _ = cv2.connectedComponentsWithStats(m); m = cv2.GaussianBlur((lab == 1 + st[1:, 4].argmax()).astype(np.float32), (0, 0), 1.2)[..., None]
    v = b.mean(-1, keepdims=True); b = b * (1 - m * .24 * (1 - S(v, .32, .60)))
    for k, p in (('top', a), ('toph', b)): cv2.imwrite(f'm_{k}_{L}.png', (tone(p) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 3])
