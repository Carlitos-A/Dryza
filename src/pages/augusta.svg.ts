import area from "../features/service-area/area.json";
import { paths } from "../features/service-area/coverage";

// Keep the coordinate strings out of the home page's initial HTML.
export function GET() {
	const rings = paths.map((d, i) => {
		const { fill, line } = area.ranges[i];
		return `<path d="${d}" vector-effect="non-scaling-stroke"
			fill-opacity="${fill}" stroke-opacity="${line}" />`;
	});
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
		<g stroke="#e397aa" fill="#b83c5f" fill-rule="evenodd" stroke-width="1.45" stroke-linejoin="round">
			${rings.join("")}
		</g>
	</svg>`;
	return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
