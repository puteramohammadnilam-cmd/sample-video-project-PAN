"""Project Natural Earth + geoBoundaries + FIRMS into compact SVG-ready JSON for the haze film.
Usage: python3 -I tools/build_geo.py <research_dir> <out_json>"""
import json, sys

LON0, LON1, LAT0, LAT1 = 94.0, 120.0, -7.0, 8.0
K = 1080 / (LON1 - LON0)  # px per degree (equirectangular, fine at the equator)
SIMPLIFY_PX = 0.8

def proj(lon, lat):
    return ((lon - LON0) * K, (LAT1 - lat) * K)

def dp(pts, eps):
    """Douglas-Peucker simplification."""
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = (dx * dx + dy * dy) ** 0.5 or 1e-9
    idx, dmax = 0, 0.0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            idx, dmax = i, d
    if dmax <= eps:
        return [pts[0], pts[-1]]
    return dp(pts[: idx + 1], eps)[:-1] + dp(pts[idx:], eps)

def ring_path(ring):
    lons = [p[0] for p in ring]; lats = [p[1] for p in ring]
    if max(lons) < LON0 - 1 or min(lons) > LON1 + 1 or max(lats) < LAT0 - 1 or min(lats) > LAT1 + 1:
        return ""
    full = [proj(*p) for p in ring]
    mid = len(full) // 2  # closed rings have first == last, so simplify each half
    pts = dp(full[: mid + 1], SIMPLIFY_PX)[:-1] + dp(full[mid:], SIMPLIFY_PX)
    if len(pts) < 4:
        return ""
    return "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z"

def geom_path(g):
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return "".join(ring_path(p[0]) for p in polys)

root, out = sys.argv[1], sys.argv[2]
ne = json.load(open(f"{root}/geo/ne50_countries.geojson"))
keep = {"Indonesia", "Malaysia", "Singapore", "Brunei", "Thailand", "Philippines", "Cambodia", "Vietnam", "East Timor"}
countries = {f["properties"]["ADMIN"]: geom_path(f["geometry"]) for f in ne["features"] if f["properties"]["ADMIN"] in keep}
adm1 = json.load(open(f"{root}/geo/mys_adm1.geojson"))
johor = next(geom_path(f["geometry"]) for f in adm1["features"] if f["properties"]["shapeName"] == "Johor")

fires = json.load(open(f"{root}/fires/fires_region.json"))["NOAA-20"]
pts = []
for lon, lat, conf, reg in fires["points"]:
    x, y = proj(lon, lat)
    pts.append([round(x, 1), round(y, 1), conf, reg])

json.dump({
    "proj": {"lon0": LON0, "lat1": LAT1, "k": K, "width": 1080, "height": round((LAT1 - LAT0) * K)},
    "countries": countries,
    "johor": johor,
    "fires": {"satellite": "NOAA-20 VIIRS", "time_range_utc": fires["time_range"], "counts": fires["counts"], "points": pts},
}, open(out, "w"), separators=(",", ":"))
print("countries", {k: len(v) for k, v in countries.items()}, "johor", len(johor), "fires", len(pts))
