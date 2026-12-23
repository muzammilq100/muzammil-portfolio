"""The last touch, as a film is graded: deeper shadows, a soft glow where the light falls, darker corners.   python3 grade.py in.png out.png"""
import cv2, numpy as np, sys
a = cv2.imread(sys.argv[1]).astype(np.float32) / 255; h, w = a.shape[:2]
l = a.mean(-1, keepdims=True); s = a + .0; x = np.clip(s, 0, 1); s = x + .44 * (x - .36) * x * (1 - x) * 2.0 - .035 * (1 - x) ** 3          # contrast
g = cv2.resize(cv2.GaussianBlur(cv2.resize(np.clip(a - .55, 0, 1), (w // 4, h // 4)), (0, 0), w / 160), (w, h)); s = s + g * .16
y, x_ = np.mgrid[0:h, 0:w].astype(np.float32); d = ((x_ / w - .5) ** 2 * 1.0 + (y / h - .55) ** 2 * .9); s *= (1 - .75 * np.clip(d - .06, 0, 1))[..., None]
m = s.mean(-1, keepdims=True); s = s * (1 - .06) + m * .06; s += (np.array([.012, .002, -.010]) * (1 - m) ** 4 + np.array([-.012, 0, .012]) * m ** 2)          # a little blue in the dark, warmth in the light
s += np.random.default_rng(1).normal(size=(h, w, 1)).astype(np.float32) * .0022; cv2.imwrite(sys.argv[2], (np.clip(s, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 3])
