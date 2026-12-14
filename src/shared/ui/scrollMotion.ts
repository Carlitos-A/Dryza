import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const motionQueries = {
	mobile: "(max-width: 759px)",
	desktop: "(min-width: 760px)",
	reduced: "(prefers-reduced-motion: reduce)",
	short: "(max-height: 469px)",
};

let refreshFrame = 0;

// Coalesce font and image events from adjacent sections into one layout pass.
export function refreshScrollLayout(root: HTMLElement, signal: AbortSignal, viewport?: Element | null) {
	function schedule() {
		if (signal.aborted || refreshFrame) return;
		refreshFrame = requestAnimationFrame(() => {
			refreshFrame = 0;
			ScrollTrigger.refresh();
		});
	}

	schedule();
	document.fonts.ready.then(schedule);
	document.fonts.addEventListener("loadingdone", schedule, { signal });
	window.addEventListener("load", schedule, { once: true, signal });
	for (const image of root.querySelectorAll("img")) {
		if (!image.complete) image.addEventListener("load", schedule, { once: true, signal });
	}
	if (viewport) {
		// A 100svh reference resizes on rotation or a new viewport width.
		// Showing the mobile address bar leaves its dimensions alone.
		const observer = new ResizeObserver(schedule);
		observer.observe(viewport);
		signal.addEventListener("abort", () => observer.disconnect(), { once: true });
	}
}
