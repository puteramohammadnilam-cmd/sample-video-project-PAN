"""One extra dive level (Esri z17, ~1.2 m) under an existing state_tex dive, so the camera can hold at ~3 km.
usage (project root): /usr/bin/python3 dive_z17.py <slug> [margin]"""
import importlib.util, json, os, sys

ROOT = os.getcwd()
spec = importlib.util.spec_from_file_location('state_tex', os.path.join(ROOT, 'tools', 'state_tex.py'))
st = importlib.util.module_from_spec(spec)
spec.loader.exec_module(st)

slug = sys.argv[1]
margin = float(sys.argv[2]) if len(sys.argv) > 2 else 2.2
path = os.path.join(st.FILMS, slug, 'dive.json')
d = json.load(open(path))
lat, lon = d['target']
name = st.shape_name(d['state'])
max_m = round(d['reliefKm'] * 1000)
last = d['patches'][-1]
i = len(d['patches'])  # state + dive1..n -> next index
if any('dive%d' % i in p['tex'] for p in d['patches']):
    sys.exit('level already present')
prev = st.box_width_m(last['box']) / st.Image.open(os.path.join(st.PUBLIC, last['tex'])).size[0]
z = 17
r = st.rt.mpp(z, lat)
box = st.frame_box(lat, lon, margin * prev / st.TAKEOVER_K)
width = round(st.box_width_m(box) / r)
tex, mask, height = f'{slug}/dive{i}.jpg', f'{slug}/dive{i}_mask.png', f'{slug}/dive{i}_h.png'
st.texture(z, box, width, os.path.join(st.PUBLIC, tex), match=(os.path.join(st.PUBLIC, last['tex']), last['box']))
st.rt.mask(st.GEOJSON, name, *box, width, os.path.join(st.PUBLIC, mask))
size = st.height_png(z, box, width, max_m, os.path.join(st.PUBLIC, height))
d['patches'].append({'tex': tex, 'box': box, 'maskA': mask, 'height': height})
d['ground'].append(st.ground_grid(z, box))
st.write_dive(path, d)
print(f'dive{i} z{z} {r:.2f} m/texel, box {st.box_width_m(box) / 1000:.2f} km, {width} px, height {size}')
