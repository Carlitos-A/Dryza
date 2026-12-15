// Build-time only. GeoNames cities1000 (2026-12-14), coordinates in [longitude, latitude].
import { readFileSync } from "node:fs";
import area from "./area.json";

type Polygon = number[][][];
type Contour = {
	properties: { minutes: number };
	geometry: { type: "Polygon"; coordinates: Polygon } | { type: "MultiPolygon"; coordinates: Polygon[] };
};
const data = JSON.parse(readFileSync("public/augusta.geojson", "utf8"));
const origin = data.request.locations[0];
if (origin.lon !== area.center[0] || origin.lat !== area.center[1]) throw new Error("Regenerate the Augusta contours");

function inside([x, y]: number[], ring: number[][]) {
	let hit = false;
	for (let i = 1; i < ring.length; i++) {
		const [a, b] = ring[i - 1];
		const [c, d] = ring[i];
		if ((b > y) !== (d > y) && x < a + (c - a) * (y - b) / (d - b)) hit = !hit;
	}
	return hit;
}

const bands = area.ranges.map(({ minutes }) => {
	const contour = data.features.find((f: Contour) => f.properties.minutes === minutes) as Contour;
	const shape = contour.geometry;
	const polygons = shape.type === "Polygon" ? [shape.coordinates] : shape.coordinates;
	const contains = (p: number[]) => polygons.some(([shell, ...holes]) =>
		inside(p, shell) && !holes.some(hole => inside(p, hole)));
	if (!contains(area.center)) throw new Error(`Augusta outside ${minutes} min contour`);
	return { polygons, contains };
});

// Project the SVG and camera bounds in the same Web Mercator space as MapLibre.
const mercator = (lat: number) => Math.asinh(Math.tan(lat * Math.PI / 180)) / (2 * Math.PI);
export const frames = bands.map(({ polygons }) => {
	const points = polygons.flatMap(([shell]) => shell);
	const xs = points.map(p => p[0]);
	const ys = points.map(p => mercator(p[1]));
	const west = Math.min(...xs), east = Math.max(...xs);
	const north = Math.max(...ys), south = Math.min(...ys);
	return {
		lng: (west + east) / 2, lat: Math.atan(Math.sinh(Math.PI * (north + south))) * 180 / Math.PI,
		width: (east - west) / 360, height: north - south, west, north,
	};
});

const outer = frames.at(-1)!;
export const ratio = outer.width / outer.height;
function project([lng, lat]: number[]) {
	return [(lng - outer.west) / 360 / outer.width, (outer.north - mercator(lat)) / outer.height];
}

const firstBand = (point: number[]) => bands.findIndex(band => band.contains(point));
const cities = area.cities.filter(city => bands.at(-1)!.contains(city.point))
	.map(city => ({ ...city, band: firstBand(city.point) }))
	.sort((a, b) => b.population - a.population);
export const markers = [
	{ name: area.base, point: area.center, side: "base", band: 0, population: 0 },
	...cities,
].map(city => ({ ...city, position: project(city.point) }));

// Compact, resolution-independent fallback. Keep polygon holes via SVG evenodd.
export const paths = bands.map(({ polygons }) => polygons.flat().map(ring => {
	let last = "";
	const points = [];
	for (const point of ring) {
		const [x, y] = project(point);
		const next = Math.round(x * 1000) + "," + Math.round(y * 1000);
		if (next !== last) points.push(next);
		last = next;
	}
	return "M" + points.join(" ") + "Z";
}).join(""));
