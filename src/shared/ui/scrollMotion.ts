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

// Mobile stages stick natively. Measure their stationary parent instead.
export function stageScroll(stage: HTMLElement, mobile: boolean, desktopVh: number) {
	if (mobile) return { trigger: stage.parentElement!, start: "top top", end: "bottom bottom" };
	return {
		trigger: stage, pin: true, anticipatePin: 1, start: "top top",
		end: () => "+=" + stage.offsetHeight * desktopVh / 100,
	};
}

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

	// ScrollTrigger already refreshes on DOMContentLoaded, load and resize.
	// Sized images reserve their space. Only late fonts or actual box changes
	// need another pass through every pinned timeline.
	document.fonts.addEventListener("loadingdone", schedule, { signal });
	for (const image of root.querySelectorAll<HTMLImageElement>("img:not([width]), img:not([height])")) {
		if (!image.complete) image.addEventListener("load", schedule, { once: true, signal });
	}
	if (viewport) {
		// A 100svh reference resizes on rotation or a new viewport width.
		// Showing the mobile address bar leaves its dimensions alone.
		let previous: DOMRectReadOnly | undefined;
		const observer = new ResizeObserver(([{ contentRect }]) => {
			if (previous && (previous.width !== contentRect.width || previous.height !== contentRect.height)) schedule();
			previous = contentRect;
		});
		observer.observe(viewport);
		signal.addEventListener("abort", () => observer.disconnect(), { once: true });
	}
}
