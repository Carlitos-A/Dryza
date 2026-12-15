# Service area

The source for both MapLibre and the static SVG is [augusta.geojson](../../../public/augusta.geojson). No routing API runs during page loads or Astro builds.

## Geographic data

- The origin is the [GeoNames reference point for Augusta](https://www.geonames.org/4180531/augusta.html). It represents the city, not a specific business address. Place names and reference points come from [GeoNames cities1000](https://download.geonames.org/export/dump/) (14 December 2026, CC BY 4.0).
- Road data is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL, via Geofabrik [Georgia](https://download.geofabrik.de/north-america/us/georgia.html) and [South Carolina](https://download.geofabrik.de/north-america/us/south-carolina.html) extracts dated 13 December 2026.
- The local [Valhalla isochrone](https://valhalla.github.io/valhalla/api/isochrone/api-reference/) uses outbound driving times without live traffic. Times refer to the model, not a guaranteed arrival time. The request and generation timestamp are stored in the GeoJSON.
- The basemap uses the [OpenFreeMap public instance](https://openfreemap.org/) and the OpenMapTiles schema. Keep the visible credits when changing the map.

## Updating coverage

Build local Valhalla 3.9.3 tiles from merged OSM extracts covering the whole drive. For this snapshot the inputs were road and ferry ways in the surrounding region, their nodes and turn restrictions. Driveway imports were disabled. Some time-dependent conditions in the source extracts could not be parsed. Keep the road graph and development tools outside the site.

After archiving the previous GeoJSON, run `python scripts/generate-service-area.py <tile-directory>` from the project root with the standalone pyvalhalla 3.9.3 tool. Update the extract date in the generator when changing sources. The generator requests all contours together and refuses to overwrite the file.

`area.json` contains the origin, ranges, candidate city points and page copy. At build time `coverage.ts` checks each point against the outermost polygon and all its holes, then finds its earliest band. Changing the center or times requires new contours.

## City labels

Each candidate uses a GeoNames reference point, a preferred label side and the population field from the same extract. Population determines display priority only. Augusta always has space reserved. At each zoom, the remaining labels try their preferred side and then the other three sides. If none fit, the marker stays hidden until there is room. Adding a place does not require a routing request.

## Motion

On phones, the stage sticks inside the track reserved by `#service-area` in `src/pages/index.astro`. Adjust the `svh` part of `--track-height` to change the mobile scroll distance. For desktop, adjust `desktopVh` in `motion.ts`. Increase `scrub` or `mobileScrub` for more smoothing. The relative durations of `intro`, four equal `step` intervals and `closing` divide that distance. `startZoom` and `mobileZoom` set the opening camera. The final view fits the bounds of the last polygon to the responsive plot in `area.css`.
