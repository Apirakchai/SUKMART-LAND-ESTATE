"""Portrait crops of the owner's drone photos for the front page:  python3 _src/tools/home_tiles.py"""
import cv2
from pathlib import Path
R = Path(__file__).resolve().parents[2] / 'images'
# source photo, centre across (0…1), top and bottom of the crop (0…1)
TILES = {'phetchabun': ('phetchabun/gallery-03', .47, 0, 1), 'salaya': ('salaya/main-01', .53, .2, .97), 'kanchanaburi': ('kanchanaburi/overview-01', .63, 0, .97), 'farm1': ('home/main-04', .47, 0, 1), 'farm3': ('home/main-05', .47, 0, 1)}
for slug, (src, cx, y0, y1) in TILES.items():
    im = cv2.imread(str(R / f'{src}.jpg')); im = im[int(im.shape[0] * y0):int(im.shape[0] * y1)]; h, w = im.shape[:2]; cw = int(h * 3 / 4); x = int(min(max(cx * w - cw / 2, 0), w - cw)); t = im[:, x:x + cw]
    if cw > 640: t = cv2.resize(t, (640, int(h * 640 / cw)), interpolation=cv2.INTER_AREA)
    f = R / 'home' / f'tile-{slug}.webp'; cv2.imwrite(str(f), t, [cv2.IMWRITE_WEBP_QUALITY, 80]); print(f.name, t.shape[1], 'x', t.shape[0], f.stat().st_size // 1024, 'KB')
