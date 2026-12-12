"""Nested dive patches for a target outside Malaysia. Same levels and tone match as tools/state_tex.py dive, no state mask.
usage: world_dive.py <lat> <lon> <slug> <start_texel_m> <start_box lon0 lat0 lon1 lat1>"""
import importlib.util, json, math, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
spec = importlib.util.spec_from_file_location('st', os.path.join(ROOT, 'tools', 'state_tex.py'))
st = importlib.util.module_from_spec(spec); spec.loader.exec_module(st)
lat, lon, slug, r0 = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4])
box0 = [float(x) for x in sys.argv[5:9]]
pub = st.PUBLIC
os.makedirs(os.path.join(pub, slug), exist_ok=True)
width0 = min(st.MAX_W, round(st.box_width_m(box0) / r0))
r0 = st.box_width_m(box0) / width0
tex0 = f'{slug}/dive0.jpg'
st.texture(st.zoom_for(r0, lat), box0, width0, os.path.join(pub, tex0))
patches = [{'tex': tex0, 'box': box0}]
parent, prev = (os.path.join(pub, tex0), box0), r0
texels, r = [], r0 / 4
while r > st.STOP_M:
    texels.append((r, None)); r /= 4
texels.append((st.rt.mpp(st.NATIVE_Z, lat), st.NATIVE_Z))
for i, (r, z) in enumerate(texels, 1):
    box = st.frame_box(lat, lon, st.MARGIN * prev / st.TAKEOVER_K)
    width = round(st.box_width_m(box) / r)
    if width > st.MAX_W: sys.exit(f'dive{i}: {width} px over {st.MAX_W}')
    z = z or st.zoom_for(r, lat)
    tex = f'{slug}/dive{i}.jpg'
    st.texture(z, box, width, os.path.join(pub, tex), match=parent)
    parent = (os.path.join(pub, tex), box)
    patches.append({'tex': tex, 'box': box})
    print(f'dive{i} z{z} texel {r:.2f} m box {st.box_width_m(box)/1000:.1f} km {width}px')
    prev = r
out = os.path.join(st.FILMS, slug, 'dive.json')
os.makedirs(os.path.dirname(out), exist_ok=True)
json.dump({'state': 'Pakistan', 'target': [lat, lon], 'patches': patches}, open(out, 'w'))
print(out)
