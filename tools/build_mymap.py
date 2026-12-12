# Malaysian states -> SVG paths for the SEA Games cluster map (equirectangular, 936 px wide).
import json, sys
src, out = sys.argv[1], sys.argv[2]
LON0, LON1, LAT0, LAT1 = 99.5, 119.4, 0.75, 7.45
K = 936 / (LON1 - LON0)
def proj(lon, lat): return ((lon - LON0) * K, (LAT1 - lat) * K)
def dp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    n = (dx * dx + dy * dy) ** 0.5 or 1e-9
    idx, dm = 0, 0.0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / n
        if d > dm: idx, dm = i, d
    if dm <= eps: return [pts[0], pts[-1]]
    return dp(pts[: idx + 1], eps)[:-1] + dp(pts[idx:], eps)
def ring(r):
    full = [proj(*p) for p in r]
    mid = len(full) // 2
    pts = dp(full[: mid + 1], 0.6)[:-1] + dp(full[mid:], 0.6)
    return "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z" if len(pts) >= 4 else ""
def geom(g):
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return "".join(ring(p[0]) for p in polys)
d = json.load(open(src))
states = {f["properties"]["shapeName"]: geom(f["geometry"]) for f in d["features"]}
pins = {"Kuala Lumpur": (101.69, 3.14), "Penang": (100.33, 5.40), "Johor": (103.74, 1.49), "Sarawak": (110.35, 1.55), "Sabah": (116.07, 5.98)}
json.dump({"w": 936, "h": round((LAT1 - LAT0) * K), "states": states, "pins": {k: [round(c, 1) for c in proj(*v)] for k, v in pins.items()}}, open(out, "w"), separators=(",", ":"))
print("h", round((LAT1 - LAT0) * K), {k: len(v) for k, v in states.items()})
