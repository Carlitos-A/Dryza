import type { LayerSpecification, StyleSpecification } from "maplibre-gl";
import mapLibreUrl from "maplibre-gl/dist/maplibre-gl.js?url";
import "maplibre-gl/dist/maplibre-gl.css";
import area from "./area.json";
import { placeMarkers } from "./markers";

export interface Camera { lng: number; lat: number; zoom: number }
export interface Band { opacity: number }

// Let Vite fingerprint MapLibre's prebuilt browser distribution as an independent
// asset. Its UMD entry publishes maplibregl once, including the embedded worker.
export async function loadMap() {
	await import(/* @vite-ignore */ mapLibreUrl);
	const { maplibregl } = window as Window & { maplibregl: typeof import("maplibre-gl") };
	return maplibregl.Map;
}

function style(mobile: boolean, fillColor: string, edgeColor: string): StyleSpecification {
	const layers: LayerSpecification[] = [
		{ id: "paper", type: "background", paint: { "background-color": "#141216" } },
		{ id: "parks", type: "fill", source: "osm", "source-layer": "landcover", paint: {
			"fill-color": "#292329", "fill-opacity": .48,
		} },
		{ id: "water", type: "fill", source: "osm", "source-layer": "water", paint: { "fill-color": "#34404a" } },
		{ id: "rivers", type: "line", source: "osm", "source-layer": "waterway", paint: {
			"line-color": "#48515c", "line-width": 1.3,
		} },
		{ id: "roads", type: "line", source: "osm", "source-layer": "transportation",
			filter: ["in", "class", "motorway", "trunk", "primary", "secondary", "tertiary", "minor"],
			paint: { "line-color": "#393139", "line-width": ["interpolate", ["linear"], ["zoom"], 6, .9, 12, 2.3] } },
	];
	if (!mobile) layers.push(
		{ id: "highways", type: "line", source: "osm", "source-layer": "transportation",
			filter: ["in", "class", "motorway", "trunk"],
			paint: { "line-color": "#59444c", "line-width": 1.3 } },
		{ id: "states", type: "line", source: "osm", "source-layer": "boundary",
			filter: ["==", "admin_level", 4],
			paint: { "line-color": "#92727d", "line-width": 1, "line-dasharray": [4, 5], "line-opacity": .6 } },
	);
	for (const { minutes } of area.ranges.toReversed()) {
		const filter = ["==", "minutes", minutes] as ["==", string, number];
		layers.push(
			{ id: "fill" + minutes, type: "fill", source: "area", filter,
				paint: { "fill-color": fillColor, "fill-opacity": 0 } },
			{ id: "edge" + minutes, type: "line", source: "area", filter, layout: { "line-join": "round" },
				paint: { "line-color": edgeColor, "line-width": mobile ? 1.2 : 1.65, "line-opacity": 0 } },
		);
	}
	return {
		version: 8, transition: { duration: 0, delay: 0 },
		sources: {
			osm: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
			area: { type: "geojson", data: "/augusta.geojson", tolerance: .25 },
		},
		layers,
	};
}

export function createMap(CityMap: typeof import("maplibre-gl").Map, root: HTMLElement, mobile: boolean, camera: Camera, bands: Band[],
	signal: AbortSignal, onReady: () => void, fail: () => void) {
	const panel = root.querySelector<HTMLElement>(".area-map")!;
	const plot = panel.querySelector<HTMLElement>(".area-plot")!;
	const palette = getComputedStyle(root);
	const fill = palette.getPropertyValue("--color-primary-500").trim();
	const edge = palette.getPropertyValue("--color-primary-300").trim();
	const map = new CityMap({
		container: panel.querySelector<HTMLElement>(".area-tiles")!,
		style: style(mobile, fill, edge), center: [camera.lng, camera.lat], zoom: camera.zoom,
		interactive: false, attributionControl: false, trackResize: false, renderWorldCopies: false,
		fadeDuration: 0, pixelRatio: Math.min(devicePixelRatio, mobile ? 1.25 : 2),
	});
	let ready = false;
	const painted: number[] = [];
	let lastView: Camera | undefined;
	function render() {
		if (!ready || signal.aborted) return;
		bands.forEach(({ opacity }, i) => {
			if (opacity === painted[i]) return;
			painted[i] = opacity;
			const { minutes, fill, line } = area.ranges[i];
			map.setPaintProperty("fill" + minutes, "fill-opacity", fill * opacity);
			map.setPaintProperty("edge" + minutes, "line-opacity", line * opacity);
		});
		const { lng, lat, zoom } = camera;
		if (lastView?.lng === lng && lastView.lat === lat && lastView.zoom === zoom) return;
		lastView = { lng, lat, zoom };
		map.jumpTo({ center: [lng, lat], zoom });
		placeMarkers(plot, point => map.project(point), bands);
	}

	// A single unavailable background tile must not tear down the scroll sequence.
	map.on("error", event => { if (!("tile" in event)) fail(); });
	map.on("webglcontextlost", fail);
	map.once("load", () => {
		if (signal.aborted) return;
		ready = true;
		panel.toggleAttribute("data-ready", true);
		render();
		onReady();
	});
	signal.addEventListener("abort", () => {
		map.remove();
		panel.removeAttribute("data-ready");
	}, { once: true });
	return { render, resize() { lastView = undefined; map.resize(); render(); } };
}
