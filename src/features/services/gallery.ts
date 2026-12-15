function initGallery(root: HTMLElement, signal: AbortSignal) {
	const photos = [...root.querySelectorAll<HTMLAnchorElement>(".gallery-photo")];
	const thumbs = [...root.querySelectorAll<HTMLButtonElement>(".gallery-thumbs button")];
	const dialog = root.querySelector("dialog")!;
	const enlarged = new Image();
	enlarged.draggable = false;
	dialog.querySelector(".lightbox-photo")!.append(enlarged);
	const count = photos.length;
	const progress = root.querySelector<HTMLElement>(".gallery-progress span");
	const live = root.querySelector<HTMLElement>("[data-live]");
	const play = root.querySelector<HTMLButtonElement>("[data-play]");
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	let current = 0;
	let timer: number | undefined;
	let playing = false;
	let hovering = false;
	let visible = false;

	function schedule() {
		clearInterval(timer);
		if (playing && visible && !hovering && !document.hidden) {
			timer = window.setInterval(() => select(current + 1), 5500);
		}
	}

	function autoplay(enabled: boolean) {
		playing = enabled && !reduced.matches;
		play?.setAttribute("aria-pressed", String(playing));
		play?.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
		schedule();
	}

	function showFull() {
		const photo = photos[current];
		const preview = photo.querySelector("img")!;
		enlarged.alt = preview.alt;
		enlarged.width = preview.naturalWidth;
		enlarged.height = preview.naturalHeight;
		enlarged.sizes = "100vw";
		enlarged.srcset = photo.dataset.fullSrcset ?? "";
		enlarged.src = photo.href;
	}

	function select(index: number) {
		current = (index + count) % count;
		const active = photos[current];
		if (photos.some(photo => photo === document.activeElement)) {
			active.dataset.position = "current";
			active.removeAttribute("aria-hidden");
			active.focus({ preventScroll: true });
		}
		photos.forEach((photo, i) => {
			const offset = (i - current + count) % count;
			photo.dataset.position = offset === 0 ? "current" : offset === 1 ? "next"
				: offset === count - 1 ? "previous" : "hidden";
			photo.tabIndex = i === current ? 0 : -1;
			photo.setAttribute("aria-hidden", String(i !== current));
			const thumb = thumbs[i];
			if (i === current) thumb?.setAttribute("aria-current", "true");
			else thumb?.removeAttribute("aria-current");
		});
		for (const counter of root.querySelectorAll("[data-current]")) {
			counter.textContent = String(current + 1).padStart(2, "0");
		}
		progress?.style.setProperty("--progress", String((current + 1) / count));
		if (dialog.open) showFull();
		else if (live && !playing) {
			live.textContent = `Photo ${current + 1} of ${count}. ${active.querySelector("img")!.alt}`;
		}
		const thumb = thumbs[current];
		if (thumb && thumb.offsetWidth) {
			const strip = thumb.parentElement!;
			strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
		}
	}

	function navigate(index: number) {
		autoplay(false);
		select(index);
	}

	photos.forEach((photo, i) => {
		photo.addEventListener("click", event => {
			if (event.ctrlKey || event.metaKey || event.shiftKey) return;
			event.preventDefault();
			if (i !== current) return navigate(i);
			autoplay(false);
			showFull();
			dialog.showModal();
		}, { signal });
	});
	dialog.querySelector("[data-close]")!.addEventListener("click", () => dialog.close(), { signal });
	signal.addEventListener("abort", () => enlarged.remove());
	dialog.addEventListener("click", event => {
		if (event.target === dialog) dialog.close();
	}, { signal });
	dialog.addEventListener("close", () => photos[current].focus({ preventScroll: true }), { signal });
	select(0);
	root.dataset.ready = "";
	if (count < 2) return;

	thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => navigate(i), { signal }));
	for (const button of root.querySelectorAll<HTMLButtonElement>("[data-step]")) {
		button.addEventListener("click", () => navigate(current + Number(button.dataset.step)), { signal });
	}
	root.addEventListener("keydown", event => {
		if (event.altKey || event.ctrlKey || event.metaKey) return;
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		event.preventDefault();
		navigate(current + (event.key === "ArrowLeft" ? -1 : 1));
		if (thumbs.some(thumb => thumb === event.target)) thumbs[current].focus({ preventScroll: true });
	}, { signal });

	for (const stage of root.querySelectorAll<HTMLElement>("[data-swipe]")) {
		bindSwipe(stage, step => navigate(current + step), reduced, signal);
	}
	play?.addEventListener("click", () => autoplay(!playing), { signal });
	root.addEventListener("pointerenter", event => {
		hovering = event.pointerType === "mouse";
		schedule();
	}, { signal });
	root.addEventListener("pointerleave", () => { hovering = false; schedule(); }, { signal });
	root.addEventListener("pointerdown", event => {
		if (!play?.contains(event.target as Node)) autoplay(false);
	}, { signal });
	root.addEventListener("focusin", event => {
		if (event.target !== play) autoplay(false);
	}, { signal });
	document.addEventListener("visibilitychange", schedule, { signal });
	reduced.addEventListener("change", () => autoplay(false), { signal });
	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		schedule();
	});
	observer.observe(root);
	signal.addEventListener("abort", () => { observer.disconnect(); clearInterval(timer); });
}

// Capture only horizontal drags. Vertical scrolling and pinch zoom stay native.
function bindSwipe(stage: HTMLElement, move: (step: number) => void, reduced: MediaQueryList, signal: AbortSignal) {
	let start: PointerEvent | undefined;
	let dragged = false;
	stage.addEventListener("pointerdown", event => {
		if (!event.isPrimary || event.button !== 0) return;
		start = event;
		dragged = false;
	}, { signal });
	stage.addEventListener("pointermove", event => {
		if (start?.pointerId !== event.pointerId) return;
		const delta = event.clientX - start.clientX;
		if (!dragged) {
			if (Math.abs(delta) < 8 || Math.abs(delta) <= Math.abs(event.clientY - start.clientY)) return;
			stage.setPointerCapture(event.pointerId);
			dragged = true;
		}
		if (!reduced.matches) stage.style.setProperty("--drag", `${Math.max(-90, Math.min(90, delta * .55))}px`);
	}, { signal });
	function reset() {
		start = undefined;
		stage.style.removeProperty("--drag");
	}
	stage.addEventListener("pointerup", event => {
		if (start?.pointerId !== event.pointerId) return;
		const delta = event.clientX - start.clientX;
		if (dragged && Math.abs(delta) >= 32) move(delta < 0 ? 1 : -1);
		reset();
	}, { signal });
	stage.addEventListener("pointercancel", reset, { signal });
	stage.addEventListener("pointerleave", () => { if (!dragged) reset(); }, { signal });
	stage.addEventListener("click", event => {
		if (dragged && event.detail) {
			event.preventDefault();
			event.stopPropagation();
		}
	}, { capture: true, signal });
}

class DryzaGallery extends HTMLElement {
	private controller?: AbortController;
	connectedCallback() {
		this.controller = new AbortController();
		initGallery(this, this.controller.signal);
	}
	disconnectedCallback() {
		this.controller?.abort();
	}
}

customElements.define("dryza-gallery", DryzaGallery);
