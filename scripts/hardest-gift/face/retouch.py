"""Closes the holes of the model's hair along her parting in the rendered picture: hair from beside each hole is laid over it.
   python3 retouch.py open.png  (keeps the untouched one as open_raw.png)"""
import cv2, numpy as np, sys, os, shutil
F = sys.argv[1]; R = F.replace('.png', '_raw.png')
if not os.path.exists(R): shutil.copy(F, R)
a = cv2.imread(R, -1); a = (a / 257 + .5).astype(np.uint8) if a.dtype == np.uint16 else a; X0, Y0 = 720, 520
def lay(poly, dx, dy, soft=2.2, light=1.):
    m = np.zeros(a.shape[:2], np.uint8); cv2.fillPoly(m, [np.int32(np.array(poly) + (X0, Y0))], 255); m = cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5), np.uint8)), (0, 0), soft).astype(np.float32)[..., None] / 255
    s = cv2.warpAffine(a, np.float32([[1, 0, dx], [0, 1, dy]]), (a.shape[1], a.shape[0]))
    a[..., :3] = np.clip(a[..., :3] * (1 - m) + s[..., :3] * m * light, 0, 255).astype(np.uint8)
lay([(194, 58), (222, 36), (244, 38), (242, 70), (228, 100), (204, 100)], -46, 0, 3, .97)     # crown: hair from the right
lay([(146, 116), (164, 120), (164, 134), (148, 134)], 0, 14)
lay([(56, 154), (62, 142), (100, 134), (160, 126), (160, 134), (100, 146), (64, 158)], 0, 24, 2.4)
lay([(262, 126), (304, 126), (308, 138), (262, 140)], 0, 16)
lay([(258, 138), (276, 138), (276, 163), (258, 163)], 26, 1)
lay([(264, 170), (290, 179), (290, 188), (264, 186)], 0, -30, 1.6)
lay([(58, 152), (76, 152), (80, 176), (62, 180)], 24, 8)
cv2.imwrite(F, a, [cv2.IMWRITE_PNG_COMPRESSION, 3])
