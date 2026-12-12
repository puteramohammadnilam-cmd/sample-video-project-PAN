"""Natural Earth countries inside a lon/lat box -> SVG paths (equirectangular) + named points, for map backdrops.
Usage: python3 -I tools/build_flightmap.py <ne50_countries.geojson> <out.json> <lon0> <lon1> <lat0> <lat1> <width> name:lon:lat ..."""
import json, sys

src, out = sys.argv[1], sys.argv[2]
LON0, LON1, LAT0, LAT1, WIDTH = map(float, sys.argv[3:8])
K = WIDTH / (LON1 - LON0)
proj = lambda lon, lat: ((lon - LON0) * K, (LAT1 - lat) * K)

def dp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    n = (dx * dx + dy * dy) ** 0.5 or 1e-9
    idx, dm = 0, 0.0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / n
        if d > dm:
            idx, dm = i, d
    if dm <= eps:
        return [pts[0], pts[-1]]
    return dp(pts[: idx + 1], eps)[:-1] + dp(pts[idx:], eps)

def ring(r):
    lons = [p[0] for p in r]; lats = [p[1] for p in r]
    if max(lons) < LON0 - 2 or min(lons) > LON1 + 2 or max(lats) < LAT0 - 2 or min(lats) > LAT1 + 2:
        return ""
    full = [proj(*p) for p in r]
    mid = len(full) // 2
    pts = dp(full[: mid + 1], 0.7)[:-1] + dp(full[mid:], 0.7)
    return "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z" if len(pts) >= 4 else ""

def geom(g):
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return "".join(ring(p[0]) for p in polys)

ne = json.load(open(src))
countries = {f["properties"]["ADMIN"]: d for f in ne["features"] if (d := geom(f["geometry"]))}
pts = {}
for a in sys.argv[8:]:
    name, lon, lat = a.split(":")
    pts[name] = [round(c, 1) for c in proj(float(lon), float(lat))]
json.dump({"w": WIDTH, "h": round((LAT1 - LAT0) * K), "countries": countries, "points": pts}, open(out, "w"), separators=(",", ":"))
print("countries", len(countries), "h", round((LAT1 - LAT0) * K), pts)
