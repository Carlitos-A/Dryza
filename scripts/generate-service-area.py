"""Run once with Python 3.13 and the standalone pyvalhalla 3.9.3 tool.

python scripts/generate-service-area.py <local Valhalla road tile directory>

The public Valhalla instance caps drive time at 60 min. Use local tiles built
from merged Geofabrik Georgia and South Carolina OSM extracts (2026-12-13).
No network requests, API credentials, or routing dependencies in the site.
"""

import json
import sys
from datetime import datetime, timezone
from pathlib import Path

import valhalla

root = Path(__file__).resolve().parents[1]
output = root / "public/augusta.geojson"
if output.exists():
    sys.exit("Archive the existing augusta.geojson before recalculating.")

area = json.loads((root / "src/features/service-area/area.json").read_text("utf-8"))
lon, lat = area["center"]
request = {
    "locations": [{"lon": lon, "lat": lat}],
    "costing": "auto",
    "contours": [{"time": r["minutes"]} for r in area["ranges"]],
    "polygons": True,
    "generalize": 150,
    "denoise": 0.1,
}
config = valhalla.get_config(tile_extract="", tile_dir=sys.argv[1])
config["service_limits"]["isochrone"]["max_time_contour"] = 120
result = valhalla.Actor(config).isochrone(request)
collection = {
    "type": "FeatureCollection",
    "source": f"Valhalla {valhalla.__version__}, Geofabrik GA + SC (2026-12-13)",
    "attribution": "© OpenStreetMap contributors (ODbL)",
    "generated": datetime.now(timezone.utc).isoformat(),
    "request": request,
    "features": [],
}
for contour in request["contours"]:
    minutes = contour["time"]
    shapes = [f["geometry"] for f in result["features"] if f["properties"]["contour"] == minutes]
    if not shapes or any(s["type"] != "Polygon" for s in shapes):
        raise ValueError(f"Unexpected geometry for {minutes} minutes")
    geometry = shapes[0] if len(shapes) == 1 else {
        "type": "MultiPolygon", "coordinates": [s["coordinates"] for s in shapes]
    }
    collection["features"].append({
        "type": "Feature", "properties": {"minutes": minutes}, "geometry": geometry,
    })

with output.open("x", encoding="utf-8") as file:
    json.dump(collection, file, separators=(",", ":"))
    file.write("\n")
