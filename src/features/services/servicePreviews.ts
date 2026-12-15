import { gsap } from "gsap";

// Mouse and touch share the cover lift, staggered photos and text reveal.
export function cardTimeline(card: HTMLAnchorElement, reduced: boolean) {
	const template = card.querySelector<HTMLTemplateElement>("template[data-previews]");
	template?.replaceWith(template.content);
	const cover = card.querySelector(".cover");
	const images = card.querySelectorAll(".panel img");
	const copy = card.querySelectorAll("h3, p");
	const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });

	if (reduced) {
		return tl.to(cover, { autoAlpha: 0, duration: 0.2 }, 0)
			.to([...images, ...copy], { autoAlpha: 1, duration: 0.2 }, 0);
	}

	return tl.to(cover, { yPercent: -100, duration: 0.6, ease: "power3.inOut" })
		.fromTo(images, { y: 14 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.35, ease: "power2.out" }, "-=0.35")
		.fromTo(copy, { y: 10 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.28, ease: "power2.out" }, "-=0.32");
}

// Shared by the project prints and the service grid. Only one preview stays open.
gsap.matchMedia().add("(hover: none), (pointer: coarse)", () => {
	const controller = new AbortController();
	const { signal } = controller;
	const timelines = new Map<HTMLAnchorElement, gsap.core.Timeline>();
	let open: HTMLAnchorElement | undefined;
	function close() {
		if (!open) return;
		timelines.get(open)?.reverse();
		open.removeAttribute("data-open");
		open = undefined;
	}

	async function reveal(card: HTMLAnchorElement) {
		let tl = timelines.get(card);
		if (!tl) {
			tl = cardTimeline(card, matchMedia("(prefers-reduced-motion: reduce)").matches);
			timelines.set(card, tl);
		}
		// Keep the cover in place until the requested pictures can paint.
		const images = card.querySelectorAll<HTMLImageElement>(".previews img");
		await Promise.allSettled(Array.from(images, image => {
			image.loading = "eager";
			return image.decode();
		}));
		if (!signal.aborted && open === card) tl.play();
	}

	document.addEventListener("click", event => {
		const card = (event.target as Element).closest<HTMLAnchorElement>("a[data-service-preview]");
		// Keep native link activation for keyboard, assistive technology and the second tap.
		if (!card || card === open || !event.detail || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		close();
		open = card;
		card.setAttribute("data-open", "");
		if (card.matches(".service-card")) void reveal(card);
	}, { signal });
	document.addEventListener("pointerdown", event => {
		if (open && !open.contains(event.target as Node)) close();
	}, { signal });
	document.addEventListener("keydown", event => {
		if (event.key === "Escape") close();
	}, { signal });
	return () => {
		controller.abort();
		close();
		for (const timeline of timelines.values()) timeline.revert();
	};
});
