"""Ground colour for the "as it is" state: the owner's drone photo, laid flat on the plan and with everything that
stands on the land taken out. Output: assets/land3d/salaya-soil.webp (rect -8..246 east, -8..146 north, 4 px per metre)."""
import json, sys, cv2, numpy as np
from pathlib import Path
from scipy.interpolate import RBFInterpolator
R = Path(__file__).resolve().parents[3]
d = json.load(open(R / '_src/land/salaya.json')); O = np.float32(d['outline'])
A = np.float32(d['aerial']['outline']); H, _ = cv2.findHomography(O, A, 0)
S, x0, x1, y0, y1 = 4.0, -8, 246, -8, 146
W, Hh = int((x1 - x0) * S), int((y1 - y0) * S)
# (where a homography of the photo puts a point) → (where it really is, in metres: deed outline / satellite view)
PAIRS = [((57.0, 132.9), (62.8, 128.4)), ((63.1, 132.4), (70.7, 126.0)), ((62.7, 104.3), (68.1, 101.6)), ((53.4, 106.0), (60.0, 104.7)), ((44.8, 80.4), (51.6, 80.2)),
         ((44.2, 70.1), (50.89, 71.33)), ((0.7, 71.3), (9.73, 75.22)), ((-3, -0.3), (0, 6.12)), ((14.8, -5.3), (19.05, 0)), ((40.6, 50.2), (49.91, 47.83)), ((25.3, 19.1), (31, 17.8)),
         ((233.6, 84.4), (233.86, 87.73)), ((204.4, 5.6), (203.13, 4.17)), ((162.8, 41.4), (160.7, 40.3)), ((170.8, 63.6), (168.4, 61.3)), ((131.1, 85.6), (131.7, 80.0)), ((122.6, 57.2), (121.7, 55.0)),
         ((88.3, 108.9), (93.9, 106.7)), ((85, 76), (86.1, 78.3)), ((133, 111.4), (138.6, 108.3)), ((117.2, 121.1), (117.2, 120.4)), ((180, 100.8), (180, 102.9)), ((120, 29.2), (120, 27.8)), ((80, 38.6), (80, 39.2)), ((160, 18.6), (160, 16.6)), ((54.0, 139.5), (60.9, 136.67))]
src, dst = np.float64([p[0] for p in PAIRS]), np.float64([p[1] for p in PAIRS])
gx, gy = np.meshgrid(np.arange(0, W + 8, 8), np.arange(0, Hh + 8, 8)); G = np.stack([x0 + gx.ravel() / S, y1 - gy.ravel() / S], 1)
off = RBFInterpolator(dst, src - dst, kernel='thin_plate_spline', smoothing=2.0)(G)      # true metres → photo metres
P = cv2.perspectiveTransform((G + off).reshape(-1, 1, 2).astype(np.float64), H.astype(np.float64)).reshape(gx.shape + (2,)).astype(np.float32)
M = cv2.resize(P, (gx.shape[1] * 8, gx.shape[0] * 8), interpolation=cv2.INTER_LINEAR)
# resize samples cell centres: rebuild an exact map instead
xx, yy = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(Hh, dtype=np.float32)); M = cv2.remap(P, xx / 8, yy / 8, cv2.INTER_LINEAR)
im = cv2.imread(str(R / 'images/salaya/plot-aerial.jpg')); g = cv2.remap(im, M[..., 0], M[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT)
if len(sys.argv) > 1: cv2.imwrite(sys.argv[1] + '-warp.jpg', g)
# what is not ground
px = lambda Q: np.int32([[(x - x0) * S, (y1 - y) * S] for x, y in Q])
F = lambda u, v: (203.13 - 0.9617 * u + 0.2741 * v, 4.17 + 0.2741 * u + 0.9617 * v)
mask = np.zeros((Hh, W), np.uint8)
def rect(u0, u1, v0, v1, m=1.6): cv2.fillPoly(mask, [px([F(u0 - m, v0 - m), F(u1 + m, v0 - m), F(u1 + m, v1 + m), F(u0 - m, v1 + m)])], 255)
for r in [(50, 92, 24, 66), (92, 132, 27, 70), (73, 135, 56, 70), (157, 169, 55, 84), (-3, 8, 38, 67), (84, 98, 78, 88)]: rect(*r)
ins = np.zeros((Hh, W), np.uint8); cv2.fillPoly(ins, [px(O)], 255)
hsv = cv2.cvtColor(g, cv2.COLOR_BGR2HSV); h, s, v = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
b, gr, r = [g[..., i].astype(int) for i in range(3)]
green = ((gr > r + 2) & (gr > b + 8)) | ((v < 78)); green = cv2.morphologyEx(green.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); green = cv2.dilate(green, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
for (x, y, rr) in [(184, 88, 5.5), (195, 86, 5.5), (188, 78, 6), (185.5, 75.5, 6), (189, 69, 5.5), (199, 70, 6), (182.5, 63, 6), (185.5, 57.5, 6), (184, 51, 5.5), (180, 48, 6), (194.5, 55, 5), (194, 47, 5.5), (166, 36, 7), (172.5, 37, 6), (193, 34, 6), (70, 121, 9), (74, 112, 5)]: cv2.circle(mask, tuple(int(q) for q in px([(x, y)])[0]), int(rr * S), 255, -1)
inner = cv2.erode(ins, np.ones((5, 5), np.uint8)); mask = cv2.bitwise_or(mask, green); mask[(inner == 0)] = 255; mask[(g.sum(2) == 0)] = 255
if len(sys.argv) > 1: q = g.copy(); q[mask > 0] = (255, 0, 255); cv2.imwrite(sys.argv[1] + '-mask.jpg', q)
# fill the holes from their surroundings (push–pull), then give the filled parts the grain of the real soil
def fill(img, m):
    a = [(img.astype(np.float32) * (m == 0)[..., None], (m == 0).astype(np.float32))]
    while min(a[-1][1].shape) > 4: i, w = a[-1]; a.append((cv2.pyrDown(i), cv2.pyrDown(w)))
    o = a[-1][0] / np.maximum(a[-1][1], 1e-4)[..., None]
    for i, w in reversed(a[:-1]): u = cv2.pyrUp(o, dstsize=(w.shape[1], w.shape[0])); k = np.clip(w, 0, 1)[..., None]; o = i + u * (1 - k) if k.max() <= 1 else i
    return o
f = fill(g, mask); low = cv2.GaussianBlur(f, (0, 0), 5); hi = f - low
keep = cv2.GaussianBlur((mask == 0).astype(np.float32), (0, 0), 2.0)[..., None]
rng = np.random.default_rng(5); N = sum(cv2.resize(rng.normal(0, 1, (Hh // k + 2, W // k + 2)).astype(np.float32), (W, Hh), interpolation=cv2.INTER_CUBIC) * a for k, a in [(2, .6), (5, .8), (14, 1.0), (40, 1.2)]); N /= N.std()
f = low + hi * 1.15 + (1 - keep) * N[..., None] * np.float32([5.5, 6.0, 6.5])
# even out the photo's own light and lift it to a daylight albedo
wide = cv2.GaussianBlur(cv2.cvtColor(np.clip(f, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32), (0, 0), 60); f *= (wide.mean() / wide)[..., None] ** 0.6
gy_ = f.mean(2, keepdims=True); f = (gy_ + (f - gy_) * .86) * np.float32([1.32, 1.32, 1.34]) + np.float32([9, 9, 9])
out = np.clip(f, 0, 255).astype(np.uint8)
dst_dir = R / 'assets/land3d'; dst_dir.mkdir(parents=True, exist_ok=True)
cv2.imwrite(str(dst_dir / 'salaya-soil.webp'), out, [cv2.IMWRITE_WEBP_QUALITY, 78]); print('salaya-soil.webp', out.shape, (dst_dir / 'salaya-soil.webp').stat().st_size // 1024, 'KB')
if len(sys.argv) > 1: cv2.imwrite(sys.argv[1] + '-out.jpg', out)
