import { gsap, motionQueries, refreshScrollLayout, ScrollTrigger } from "../../shared/ui/scrollMotion";
import area from "./area.json";
import type { Camera, createMap } from "./map";
import { placeMarkers } from "./markers";

// Scroll distances are in viewport heights. Timeline durations are relative.
const timing = {
	desktopVh: 355, mobileVh: 225, scrub: .75, mobileScrub: .45,
	startZoom: 11.25, mobileZoom: 10, zoomOffset: 0,
	intro: .3, step: 1, fade: .48, pop: .28, closing: 1.15,
};

type Frame = { lng: number; lat: number; width: number; height: number };

function setup(root: HTMLElement, mobile: boolean, still: boolean, fallback: () => void) {
	const controller = new AbortController();
	const { signal } = controller;
	const stage = root.querySelector<HTMLElement>(".area-stage")!;
	const plot = root.querySelector<HTMLElement>(".area-plot")!;
	const readout = root.querySelector<HTMLElement>(".area-readout span")!;
	const closing = root.querySelector<HTMLElement>(".area-closing")!;
	const frames: Frame[] = JSON.parse(root.dataset.frames!);
	const start = { lng: area.center[0], lat: area.center[1], zoom: mobile ? timing.mobileZoom : timing.startZoom };
	function view(i: number): Camera {
		if (i < 0) return start;
		const { width, height, lng, lat } = frames[i];
		const scale = Math.min(plot.clientWidth / width, plot.clientHeight / height);
		return { lng, lat, zoom: Math.log2(scale / 512) + timing.zoomOffset };
	}

	const camera = { ...view(still ? frames.length - 1 : -1) };
	const bands = frames.map(() => ({ opacity: still ? 1 : 0 }));
	let map: ReturnType<typeof createMap> | undefined;
	let timeout: number;
	let visible = false;
	const visibility = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		stage.toggleAttribute("data-in-view", visible);
		if (visible) map?.render();
	});
	visibility.observe(stage);
	const fail = () => queueMicrotask(() => { if (!signal.aborted) fallback(); });
	const observer = new IntersectionObserver(entries => {
		if (!entries.some(e => e.isIntersecting)) return;
		observer.disconnect();
		timeout = window.setTimeout(fail, 15000);
		import("./map").then(async ({ createMap, loadMap }) => {
			const CityMap = await loadMap();
			if (signal.aborted) return;
			map = createMap(CityMap, root, mobile, camera, bands, signal, () => {
				clearTimeout(timeout);
			}, fail);
		}).catch(fail);
	}, { rootMargin: "100% 0px" });
	observer.observe(root);

	function resize() {
		if (still) Object.assign(camera, view(frames.length - 1));
		map?.resize();
	}
	ScrollTrigger.addEventListener("refresh", resize);
	refreshScrollLayout(root, signal, root.querySelector(".area-layout"));

	if (!still) {
		stage.setAttribute("data-animated", "");
		const { intro, step, fade, closing: finish, pop } = timing;
		const end = intro + step * frames.length;
		const clock = { minutes: 0 };
		const bars = root.querySelectorAll("li span");
		const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
		function update() {
			const minutes = Math.round(clock.minutes);
			const time = (minutes < 60 ? "00" : Math.floor(minutes / 60)) + ":" + String(minutes % 60).padStart(2, "0");
			if (readout.textContent !== time) readout.textContent = time;
			closing.toggleAttribute("data-active", tl.time() >= end + finish * .38);
			if (visible) map?.render();
		}

		tl.from("h2 em", { color: getComputedStyle(stage).color, duration: step }, 0)
			.fromTo(".area-intro", { y: mobile ? 0 : 16 }, { y: 0, duration: end }, 0);

		// Explicit camera endpoints allow a refresh at any scroll depth, even before tiles arrive.
		const pose = (i: number) => ({
			lng: () => view(i).lng, lat: () => view(i).lat, zoom: () => view(i).zoom,
		});
		area.ranges.forEach(({ minutes }, i) => {
			const at = intro + i * step;
			const cities = root.querySelectorAll(`[data-band="${i}"]:not([data-side=base]) .area-pin`);
			tl.fromTo(camera, pose(i - 1), { ...pose(i), duration: step, ease: "sine.inOut", immediateRender: false }, at)
				.fromTo(clock, { minutes: area.ranges[i - 1]?.minutes ?? 0 },
					{ minutes, duration: step * .9, immediateRender: false }, at)
				.fromTo(bands[i], { opacity: 0 }, { opacity: 1, duration: step * fade, ease: "sine.out" }, at + step * (1 - fade))
				.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: step * .9 }, at);
			if (cities.length) tl.fromTo(cities, { scale: .7, opacity: 0 }, {
				scale: 1, opacity: 1, duration: pop, ease: "back.out(1.7)",
			}, at + step * .77);
		});
		// Keep the full closing interval, including a brief hold after the CTA settles.
		tl.to({}, { duration: finish }, end)
			.fromTo(".area-closing p", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: finish * .4 }, end)
			.fromTo(".area-entrance", { opacity: 0, scale: .48 }, {
				opacity: 1, scale: 1, duration: finish * .56, ease: "back.out(1.85)",
			}, end + finish * .21);
		tl.eventCallback("onUpdate", update);
		update();

		const trigger = ScrollTrigger.create({
			trigger: stage, animation: tl, pin: true, start: "top top", anticipatePin: 1,
			end: () => "+=" + stage.offsetHeight * (mobile ? timing.mobileVh : timing.desktopVh) / 100,
			scrub: mobile ? timing.mobileScrub : timing.scrub, invalidateOnRefresh: true,
			// ScrollTrigger may restore a completed timeline without firing onUpdate.
			onRefresh: update,
		});
		if (!mobile) {
			const button = closing.querySelector<HTMLElement>(".cta")!;
			const moveX = gsap.quickTo(button, "x", { duration: .35 });
			const moveY = gsap.quickTo(button, "y", { duration: .35 });
			button.addEventListener("pointermove", event => {
				if (event.pointerType !== "mouse") return;
				const bounds = button.parentElement!.getBoundingClientRect();
				moveX((event.clientX - bounds.left - bounds.width / 2) * .16);
				moveY((event.clientY - bounds.top - bounds.height / 2) * .24);
			}, { signal });
			button.addEventListener("pointerleave", () => { moveX(0); moveY(0); }, { signal });
		}
		closing.addEventListener("focusin", () => {
			if (closing.hasAttribute("data-active")) return;
			window.scrollTo({ top: trigger.end, behavior: "instant" });
			trigger.update();
			trigger.getTween()?.progress(1);
			tl.progress(1);
		}, { signal });
	}

	return () => {
		controller.abort();
		// A failed WebGL constructor can leave a canvas before returning a map.
		if (!map) root.querySelector(".area-tiles")!.replaceChildren();
		clearTimeout(timeout);
		observer.disconnect();
		visibility.disconnect();
		stage.removeAttribute("data-in-view");
		ScrollTrigger.removeEventListener("refresh", resize);
		closing.removeAttribute("data-active");
		stage.removeAttribute("data-animated");
		readout.textContent = "2:00";
	};
}

class DryzaArea extends HTMLElement {
	private media?: gsap.MatchMedia;
	private observer?: ResizeObserver;

	connectedCallback() {
		if (this.observer) return;
		const plot = this.querySelector<HTMLElement>(".area-plot")!;
		this.observer = new ResizeObserver(() => {
			if (!plot.closest("[data-ready]")) placeMarkers(plot);
		});
		this.observer.observe(plot);
		const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
		if (connection?.saveData || !("WebGL2RenderingContext" in window)) return;
		const media = this.media = gsap.matchMedia(this);
		media.add(motionQueries, ({ conditions }) => {
			if (conditions?.reduced) return;
			const tall = this.querySelector(".area-layout")!.clientHeight > window.innerHeight + 1;
			return setup(this, !!conditions?.mobile, !!conditions?.short || tall, () => {
				media.revert();
				ScrollTrigger.refresh();
			});
		});
	}

	disconnectedCallback() {
		this.observer?.disconnect();
		this.observer = undefined;
		this.media?.revert();
		this.media = undefined;
	}
}

if (!customElements.get("dryza-area")) customElements.define("dryza-area", DryzaArea);
