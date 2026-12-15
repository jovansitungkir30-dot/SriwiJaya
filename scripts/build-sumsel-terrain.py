"""Builds public/terrain/* and src/data/geo/terrain.json for South Sumatra.
Imagery: Sentinel-2 cloudless 2018 by EOX (CC BY 4.0). Elevation: Mapterhorn terrarium tiles (Copernicus GLO-30 & others).
Land/sea: geoBoundaries IDN ADM2 (BPS), CC BY 3.0 IGO.
Usage: python -I scripts/build-sumsel-terrain.py <IDN-ADM2.geojson> <cache-dir>"""
import io, json, math, os, sys
import numpy as np, requests
from PIL import Image, ImageDraw

ADM2, CACHE = sys.argv[1], sys.argv[2]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, E, S, N = 101.75, 106.55, -5.25, -1.30
MASK_PPD = 230  # px per degree for masks
SAT_PPD = 460
H_PPD = 100
os.makedirs(CACHE, exist_ok=True)
sess = requests.Session()

def get(url, name):
    p = os.path.join(CACHE, name)
    if not os.path.exists(p):
        r = sess.get(url, timeout=120); r.raise_for_status(); open(p, 'wb').write(r.content)
    return open(p, 'rb').read()

# ---- height grid ----
Z = 8
def tile_xy(lon, lat):
    n = 2 ** Z
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
x0, y0 = tile_xy(W, N); x1, y1 = tile_xy(E, S)
tx0, tx1, ty0, ty1 = int(x0), int(x1), int(y0), int(y1)
mosaic = np.zeros(((ty1 - ty0 + 1) * 512, (tx1 - tx0 + 1) * 512), dtype=np.float32)
for ty in range(ty0, ty1 + 1):
    for tx in range(tx0, tx1 + 1):
        im = np.array(Image.open(io.BytesIO(get(f'https://tiles.mapterhorn.com/{Z}/{tx}/{ty}.webp', f'h{Z}_{tx}_{ty}.webp'))).convert('RGB')).astype(np.float32)
        mosaic[(ty - ty0) * 512:(ty - ty0 + 1) * 512, (tx - tx0) * 512:(tx - tx0 + 1) * 512] = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
cols, rows = round((E - W) * H_PPD), round((N - S) * H_PPD)
lon = W + (np.arange(cols) + 0.5) / cols * (E - W)
lat = N - (np.arange(rows) + 0.5) / rows * (N - S)
n = 2 ** Z
px = ((lon + 180) / 360 * n - tx0) * 512 - 0.5
py = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - ty0) * 512 - 0.5
ix, iy = np.clip(np.floor(px).astype(int), 0, mosaic.shape[1] - 2), np.clip(np.floor(py).astype(int), 0, mosaic.shape[0] - 2)
fx, fy = (px - ix)[None, :], (py - iy)[:, None]
a = mosaic[iy][:, ix] * (1 - fx) + mosaic[iy][:, ix + 1] * fx
b = mosaic[iy + 1][:, ix] * (1 - fx) + mosaic[iy + 1][:, ix + 1] * fx
height = np.clip(a * (1 - fy) + b * fy, 0, None).round().astype('<i2')
height.tofile(os.path.join(ROOT, 'public/terrain/height.bin'))
print('height', height.shape, height.min(), height.max())
json.dump({'west': W, 'east': E, 'south': S, 'north': N, 'columns': cols, 'rows': rows}, open(os.path.join(ROOT, 'src/data/geo/terrain.json'), 'w'))

# ---- masks ----
mw, mh = round((E - W) * MASK_PPD), round((N - S) * MASK_PPD)
def pix(c): return ((c[0] - W) / (E - W) * mw, (N - c[1]) / (N - S) * mh)
def raster(polys_list, size):
    im = Image.new('L', size, 0); d = ImageDraw.Draw(im)
    for polys in polys_list:
        for poly in polys:
            for k, ring in enumerate(poly):
                d.polygon([pix(c) for c in ring], fill=255 if k == 0 else 0)
    return np.array(im) > 0
land_polys = []
for f in json.load(open(ADM2, encoding='utf-8'))['features']:
    g = f['geometry']; ps = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
    xs = [c[0] for p in ps for c in p[0]]; ys = [c[1] for p in ps for c in p[0]]
    if max(xs) >= W and min(xs) <= E and max(ys) >= S and min(ys) <= N: land_polys.append(ps)
land = raster(land_polys, (mw, mh))
prov = json.load(open(os.path.join(ROOT, 'src/data/geo/sumatera-selatan.json'), encoding='utf-8'))
ids = np.zeros((mh, mw), dtype=np.uint8)
for i, d in enumerate(prov, 1):
    ids[raster([d['polygons']], (mw, mh))] = i

def distance(mask):
    """Chamfer distance (px) from True cells."""
    INF = 1e9; d = np.where(mask, 0.0, INF); h, w = d.shape
    for i in range(h):
        if i:
            d[i] = np.minimum(d[i], d[i - 1] + 1)
            d[i, 1:] = np.minimum(d[i, 1:], d[i - 1, :-1] + 1.414); d[i, :-1] = np.minimum(d[i, :-1], d[i - 1, 1:] + 1.414)
        for j in range(1, w): d[i, j] = min(d[i, j], d[i, j - 1] + 1)
    for i in range(h - 1, -1, -1):
        if i < h - 1:
            d[i] = np.minimum(d[i], d[i + 1] + 1)
            d[i, 1:] = np.minimum(d[i, 1:], d[i + 1, :-1] + 1.414); d[i, :-1] = np.minimum(d[i, :-1], d[i + 1, 1:] + 1.414)
        for j in range(w - 2, -1, -1): d[i, j] = min(d[i, j], d[i, j + 1] + 1)
    return d
dist_prov = distance(ids > 0)
g_prov = np.clip(dist_prov / (1.0 * MASK_PPD), 0, 1) * 255
rgba = np.zeros((mh, mw, 4), dtype=np.uint8); rgba[..., 0] = ids; rgba[..., 1] = g_prov.astype(np.uint8); rgba[..., 3] = 255
Image.fromarray(rgba).save(os.path.join(ROOT, 'public/terrain/districts.png'), optimize=True)
dist_land = distance(land)
coast = np.where(land, 255, np.clip(1 - dist_land / (0.35 * MASK_PPD), 0, 1) * 255)
w_ = np.zeros((mh, mw, 4), dtype=np.uint8); w_[..., 0] = np.where(land, 0, 255); w_[..., 1] = coast.astype(np.uint8); w_[..., 3] = 255
Image.fromarray(w_).save(os.path.join(ROOT, 'public/terrain/water.png'), optimize=True)
print('masks', (mw, mh), 'land share', land.mean())

# ---- satellite ----
sw, sh = round((E - W) * SAT_PPD), round((N - S) * SAT_PPD)
sat = Image.new('RGB', (sw, sh)); step = 1024
for y in range(0, sh, step):
    for x in range(0, sw, step):
        w_px, h_px = min(step, sw - x), min(step, sh - y)
        bw, be = W + x / sw * (E - W), W + (x + w_px) / sw * (E - W)
        bn, bs = N - y / sh * (N - S), N - (y + h_px) / sh * (N - S)
        url = f'https://tiles.maps.eox.at/wms?service=WMS&request=GetMap&version=1.1.1&layers=s2cloudless-2018&styles=&srs=EPSG:4326&bbox={bw},{bs},{be},{bn}&width={w_px}&height={h_px}&format=image/jpeg'
        sat.paste(Image.open(io.BytesIO(get(url, f's{x}_{y}.jpg'))).convert('RGB'), (x, y))
sat.save(os.path.join(ROOT, 'public/terrain/satellite.webp'), quality=82, method=6)
print('satellite', sat.size)
