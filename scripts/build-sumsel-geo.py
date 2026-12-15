"""Builds src/data/geo/sumatera-selatan.json (17 regencies/cities) from geoBoundaries IDN ADM2.
Source: geoBoundaries gbOpen IDN ADM2 (BPS, WFP, OCHA ROAP, 2020), CC BY 3.0 IGO.
Usage: python -I scripts/build-sumsel-geo.py <geoBoundaries-IDN-ADM2_simplified.geojson> <out.json>"""
import json, sys

REGIONS = [  # (source shapeName, id, display name, type)
    ('Ogan Komering Ulu', 'oku', 'Ogan Komering Ulu', 'kabupaten'),
    ('Ogan Komering Ilir', 'oki', 'Ogan Komering Ilir', 'kabupaten'),
    ('Muara Enim', 'muara-enim', 'Muara Enim', 'kabupaten'),
    ('Lahat', 'lahat', 'Lahat', 'kabupaten'),
    ('Musi Rawas', 'musi-rawas', 'Musi Rawas', 'kabupaten'),
    ('Musi Banyuasin', 'musi-banyuasin', 'Musi Banyuasin', 'kabupaten'),
    ('Banyu Asin', 'banyuasin', 'Banyuasin', 'kabupaten'),
    ('Ogan Komering Ulu Timur', 'oku-timur', 'Ogan Komering Ulu Timur', 'kabupaten'),
    ('Ogan Komering Ulu Selatan', 'oku-selatan', 'Ogan Komering Ulu Selatan', 'kabupaten'),
    ('Ogan Ilir', 'ogan-ilir', 'Ogan Ilir', 'kabupaten'),
    ('Empat Lawang', 'empat-lawang', 'Empat Lawang', 'kabupaten'),
    ('Penukal Abab Lematang Ilir', 'pali', 'Penukal Abab Lematang Ilir', 'kabupaten'),
    ('Musi Rawas Utara', 'muratara', 'Musi Rawas Utara', 'kabupaten'),
    ('Kota Palembang', 'kota-palembang', 'Palembang', 'kota'),
    ('Kota Prabumulih', 'kota-prabumulih', 'Prabumulih', 'kota'),
    ('Kota Pagar Alam', 'kota-pagar-alam', 'Pagar Alam', 'kota'),
    ('Kota Lubuklinggau', 'kota-lubuklinggau', 'Lubuklinggau', 'kota'),
]
src, out = sys.argv[1], sys.argv[2]
by = {f['properties']['shapeName']: f['geometry'] for f in json.load(open(src, encoding='utf-8'))['features']}
r4 = lambda ring: [[round(x, 4), round(y, 4)] for x, y in ring]
res = []
for key, id_, name, typ in REGIONS:
    g = by[key]
    polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
    res.append({'id': id_, 'name': name, 'type': typ, 'polygons': [[r4(r) for r in p] for p in polys]})
json.dump(res, open(out, 'w', encoding='utf-8'), separators=(',', ':'))
allp = [c for d in res for p in d['polygons'] for c in p[0]]
xs, ys = [c[0] for c in allp], [c[1] for c in allp]
print(len(res), 'regions; bbox', min(xs), max(xs), min(ys), max(ys))
