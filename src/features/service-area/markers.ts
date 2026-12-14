type Box = { x: number; y: number; w: number; h: number };

function intersects(a: Box, b: Box, gap: number) {
	return a.x < b.x + b.w + gap && a.x + a.w + gap > b.x &&
		a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;
}

// Reserve Augusta first, then try the largest visible towns in population order.
// Measure at full size so the entrance animation cannot displace another label.
export function placeMarkers(plot: HTMLElement, project?: (point: [number, number]) => { x: number; y: number },
	opacities?: { opacity: number }[]) {
	const panel = plot.parentElement!;
	const width = plot.clientWidth, height = plot.clientHeight;
	const left = plot.offsetLeft, top = plot.offsetTop;
	const right = panel.clientWidth - left, bottom = panel.clientHeight - top;
	const occupied: Box[] = [];
	const gap = panel.clientWidth < 500 ? 5 : 8;
	const fits = (box: Box) => box.x >= 4 - left && box.x + box.w <= right - 4 &&
		box.y >= 4 - top && box.y + box.h <= bottom - 4 &&
		!occupied.some(other => intersects(box, other, gap));

	// Batch reads before writing CSS to avoid recalculating layout per city.
	const positions = Array.from(plot.querySelectorAll<HTMLElement>(".area-point"), element => {
		const { side, point, band } = element.dataset;
		const label = element.querySelector("span")!;
		const base = side === "base";
		if (!base && opacities && opacities[Number(band)].opacity < .45) return { element };

		const projected = project?.(point!.split(",").map(Number) as [number, number]);
		const x = projected ? projected.x - left : width * parseFloat(element.style.getPropertyValue("--x")) / 100;
		const y = projected ? projected.y - top : height * parseFloat(element.style.getPropertyValue("--y")) / 100;
		const w = label.offsetWidth, h = label.offsetHeight;
		const marker = project ? `translate3d(${x}px,${y}px,0)` : "";
		if (base) {
			occupied.push({ x: x - 12, y: y - 12, w: 24, h: 24 }, { x: x - w / 2, y: y + label.offsetTop, w, h });
			return { element, marker };
		}

		const dot = { x: x - 5, y: y - 5, w: 10, h: 10 };
		if (!fits(dot)) return { element };
		const offsets: Record<string, number[]> = {
			right: [9, -h / 2], left: [-w - 9, -h / 2],
			top: [-w / 2, -h - 8], bottom: [-w / 2, 8],
		};
		for (const direction of new Set([side!, ...Object.keys(offsets)])) {
			const [dx, dy] = offsets[direction];
			const box = { x: x + dx, y: y + dy, w, h };
			if (!fits(box)) continue;
			occupied.push(dot, box);
			return { element, marker, label, offset: `translate(${dx}px,${dy}px)` };
		}
		return { element };
	});

	for (const { element, marker, label, offset } of positions) {
		element.style.visibility = marker === undefined ? "hidden" : "visible";
		if (marker !== undefined) element.style.transform = marker;
		if (label) label.style.transform = offset;
	}
}
