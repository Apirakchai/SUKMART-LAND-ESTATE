"""27 Dec 2026: the approximate outline of the Kanchanaburi plot ended at the long shed, about 11 m short of the real south wall.
The owner's own marking on the drone photo (images/kanchanaburi/main-01.jpg) runs round the wall and the ditch; matched to the satellite
view with 14 points and the three lot areas written on it (3-0-12, 3-0-5, 3-0-19), the outline below encloses 14,54x m2 = the deed (9-0-36).
    python3 _src/land/tools/fix_kanchanaburi.py     needs pyproj"""
import json, math, pathlib
import numpy as np
from pyproj import Geod
F = pathlib.Path(__file__).resolve().parents[1] / 'kanchanaburi.json'; d = json.loads(F.read_text(encoding='utf8')); G = Geod(ellps='WGS84')
OLD = np.array([[104.18, 213.48], [97.17, 151.23], [53.61, 0.0], [0.0, 4.52], [40.84, 221.07]]); LL = np.array([[99.5887303, 14.04941536], [99.588664, 14.04885266], [99.58825706, 14.04748632], [99.58776065, 14.04752836], [99.58814388, 14.04948543]])
NEW = np.array([[104.18, 213.48], [97.17, 151.23], [50.4, -11.0], [-3.2, -6.4], [39.64, 221.21]])
aff = lambda a, b: np.linalg.lstsq(np.c_[a, np.ones(len(a))], b, rcond=None)[0]; use = lambda M, p: np.c_[p, np.ones(len(p))] @ M
ll = use(aff(OLD, LL), NEW); n = len(NEW); E = []
for i in range(n):
    a, _, L = G.inv(*ll[i], *ll[(i + 1) % n]); E.append(dict(i=i, len=round(L, 2), brg=round(a % 360, 1), out=round((a - 90) % 360, 1), side=[0, 0, 1, 2, 3][i]))
d['outline'] = NEW.round(2).tolist(); d['outline_lonlat'] = ll.round(8).tolist(); d['edges'] = E; d['outline_checked'] = '2026-12-27 owner\'s drone marking'
for s in d['sides']:
    s['parts'] = [E[i]['len'] for i in s['edges']]; s['len'] = round(sum(s['parts']), 2)
    vx = sum(math.sin(math.radians(E[i]['out'])) * E[i]['len'] for i in s['edges']); vy = sum(math.cos(math.radians(E[i]['out'])) * E[i]['len'] for i in s['edges']); s['out'] = round(math.degrees(math.atan2(vx, vy)) % 360, 1)
area = abs(G.polygon_area_perimeter(ll[:, 0], ll[:, 1])[0]); a, b = NEW[0], NEW[2]; u = (b - a) / np.hypot(*(b - a)); dep = [abs((p - a) @ np.array([u[1], -u[0]])) for p in NEW]
d['stats'].update(perimeter=round(sum(e['len'] for e in E), 1), area_poly_m2=round(area), frontage=d['sides'][0]['len'], depth_far=round(max(dep), 1), depth_sides=sorted([round(d['sides'][1]['len'], 1), round(d['sides'][3]['len'], 1)]))
from shapely.geometry import Polygon
c = Polygon(NEW).representative_point(); d['deeds'][0].update(ring=NEW[[4, 3, 2, 1, 0]].round(2).tolist(), c=[round(c.x, 2), round(c.y, 2)], area_m2_poly=round(area))
T = np.array(d['tex3d']['A']).reshape(2, 3); d['tex3d']['outline_px'] = (np.c_[NEW, np.ones(n)] @ T.T).round(1).tolist()
SAT = np.array([[432.6, 106.0], [420.3, 210.4], [344.8, 463.9], [252.7, 456.1], [323.8, 93.0]]); d['sat']['outline'] = use(aff(OLD, SAT), NEW).round(1).tolist()
F.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf8'); print(d['stats'], [s['len'] for s in d['sides']], f"{area / d['area_deed_m2'] * 100 - 100:+.2f}% of the deed")
