"""Peninsular map + station data for the haze-schools film.
Usage: python3 -I tools/build_jerebu.py <research_dir> <out_json>
Reads research/geo/*.geojson, the newest research/apims_raw/mapcaqm_*.json and
research/apims_raw/national_hourly_merged_*.json (see haze fact file for how those were pulled)."""
import glob, json, sys

LON0, LON1, LAT0, LAT1 = 99.6, 104.6, 1.2, 6.8  # Peninsular Malaysia
K = 140  # px per degree -> 700 x 784 map, fits left of TikTok's button rail
SIMPLIFY_PX = 0.7
DAYS = ["2026-10-07", "2026-10-08", "2026-10-09"]
LIMIT = 150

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
    mid = len(full) // 2
    pts = dp(full[: mid + 1], SIMPLIFY_PX)[:-1] + dp(full[mid:], SIMPLIFY_PX)
    if len(pts) < 4:
        return ""
    return "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z"

def geom_path(g):
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
    return "".join(ring_path(p[0]) for p in polys)

root, out = sys.argv[1], sys.argv[2]
adm1 = json.load(open(f"{root}/geo/mys_adm1.geojson"))
states = {f["properties"]["shapeName"]: geom_path(f["geometry"]) for f in adm1["features"]}
states = {k: v for k, v in states.items() if v}
ne = json.load(open(f"{root}/geo/ne50_countries.geojson"))
neighbours = {f["properties"]["ADMIN"]: geom_path(f["geometry"]) for f in ne["features"] if f["properties"]["ADMIN"] in {"Thailand", "Indonesia", "Singapore"}}

now_file = sorted(glob.glob(f"{root}/apims_raw/mapcaqm_*.json"))[-1]
now = json.load(open(now_file))["data"]
hourly = json.load(open(sorted(glob.glob(f"{root}/apims_raw/national_hourly_merged_*.json"))[-1]))

stations = []
for r in now:
    lon, lat = r["LONGITUDE"], r["LATITUDE"]
    if not (LON0 <= lon <= LON1 and LAT0 <= lat <= LAT1) or not r.get("API"):
        continue
    series = hourly.get(r["STATION_LOCATION"].upper(), {})
    if not series:  # JOHAN SETIA is listed without its state in one feed
        series = next((v for k, v in hourly.items() if k.startswith(r["STATION_LOCATION"].upper().split(",")[0])), {})
    day_mins = [min((a for dt, a in series.items() if dt.startswith(d)), default=0) for d in DAYS]
    x, y = proj(lon, lat)
    stations.append({
        "id": r["STATION_ID"],
        "name": r["STATION_LOCATION"].split(",")[0].title(),
        "state": r["STATE_NAME"],
        "x": round(x, 1), "y": round(y, 1),
        "api": r["API"],
        "above150_3d": all(m > LIMIT for m in day_mins),
        "day_min": day_mins,
    })

json.dump({
    "proj": {"lon0": LON0, "lat1": LAT1, "k": K, "width": round((LON1 - LON0) * K), "height": round((LAT1 - LAT0) * K)},
    "reading_time": now[0]["RECORD_DT"],
    "states": states,
    "neighbours": neighbours,
    "stations": sorted(stations, key=lambda s: -s["api"]),
}, open(out, "w"), separators=(",", ":"))

over180 = [s for s in stations if s["api"] > 180]
flag = [s for s in stations if s["above150_3d"]]
print(f"{len(stations)} peninsular stations at {now[0]['RECORD_DT']}; >180: {len(over180)}; >150 every hour 7–9 Oct: {len(flag)}")
assert len(flag) == 26, "expected 26 stations from the fact file; check the hourly merge"
