"""Clip Natural Earth's physical map to the atlas, without political polygons."""
from pathlib import Path
import json
import sys

root = Path(sys.argv[1])
def clip(poly, axis, edge, sign):
    out = []
    for a, b in zip(poly[-1:] + poly, poly):
        inside = sign*(b[axis]-edge) >= 0
        if inside != (sign*(a[axis]-edge) >= 0):
            t = (edge-a[axis]) / (b[axis]-a[axis])
            out.append([a[i] + t*(b[i]-a[i]) for i in range(2)])
        if inside:
            out.append(b)
    return out

def land(features):
    for f in features:
        geom = f["geometry"]
        rings = geom["coordinates"]
        if geom["type"] == "MultiPolygon":
            rings = [r for polygon in rings for r in polygon]
        for ring in rings:
            for axis, edge, direction in [(0,-24,1),(0,72,-1),(1,9,1),(1,67,-1)]:
                ring = clip(ring, axis, edge, direction)
            if len(ring)>2:
                yield [[round(lon,4),round(lat,4)] for lon,lat in ring]

polys = list(land(json.loads((root/"land.geojson").read_text())["features"]))
lakes = json.loads((root/"water.json").read_text())
Path("src/coast.json").write_text(json.dumps([polys, [r[0] for r in lakes]], separators=(",",":")))
