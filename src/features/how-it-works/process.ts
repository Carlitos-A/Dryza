import { gsap, ScrollTrigger, motionQueries, refreshScrollLayout } from "../../shared/ui/scrollMotion";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

// Scene lengths are relative. Scroll distance controls playback speed.
const timing = {
	desktopVh: 450,
	mobileVh: 275,
	scrub: 0.8,
	contact: 21,
	estimate: 18,
	wall: 22,
	transition: 10,
	closing: 9,
};

function illustrate(mobile: boolean) {
	const inkStart = mobile ? { opacity: 0 } : { drawSVG: 0 };
	const contact = gsap.timeline()
		.to(".photo", {
			x: (i) => i ? -132 : 150, y: (i) => i ? 134 : 2,
			rotation: (i) => i ? -19 : 6, scale: .34, transformOrigin: "50% 50%",
			duration: 1, stagger: .38, ease: "power2.inOut",
		}, .18);

	const estimate = gsap.timeline()
		.from(".estimate-row", { scaleX: 0, duration: .32, stagger: .16, transformOrigin: "0% 50%" }, 0)
		.from(".badge", { scale: .7, opacity: 0, transformOrigin: "center", ease: "back.out(1.6)", duration: .55 }, .28)
		.from(".hands", { rotation: -360, svgOrigin: "0 -25", duration: 1.35 }, .28)
		.from(".signature", { ...inkStart, duration: .43 }, 1.04)
		.from(".seal", { scale: 0, transformOrigin: "center", ease: "back.out(1.6)", duration: .32 }, 1.32)
		.from(".check", { ...inkStart, duration: .32 }, 1.54);

	const wall = gsap.timeline()
		.from(".board", {
			x: (i) => i === 0 ? -150 : 150, y: -38, opacity: 0,
			duration: .54, stagger: .21, ease: "power2.out",
		}, .32)
		.from(".fasteners", { opacity: 0, duration: .15 }, 1.19)
		.fromTo(".trowel", { x: -10 }, { x: 358, duration: 1, ease: "sine.inOut" }, 1.45)
		.to(".trowel", { opacity: 1, duration: .18 }, 1.35)
		.from(".sweep", { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "sine.inOut" }, 1.45)
		.to(".trowel", { opacity: 0, duration: .18 }, 2.37)
		.from(".spark", { scale: 0, rotation: -45, transformOrigin: "center", duration: .35, stagger: .08, ease: "back.out(2)" }, 2.38);

	if (!mobile) {
		contact.from(".wave", { opacity: .2, duration: .45, stagger: .15 }, 0);
		wall.to(".spark", { scale: .65, duration: .32 }, 2.94);
	}
	return [contact, estimate, wall];
}

function animate(root: HTMLElement, mobile: boolean) {
	const { contact, estimate, wall, transition, closing, desktopVh, mobileVh, scrub } = timing;
	const durations = [contact, estimate, wall];
	const scenes = Array.from(root.querySelectorAll<HTMLElement>(".scene"));
	const endCard = root.querySelector<HTMLElement>(".closing")!;
	const path = root.querySelector<SVGPathElement>(".trail")!;
	const stops = root.querySelectorAll(".stops span");
	const controller = new AbortController();
	const { signal } = controller;
	root.setAttribute("data-pinned", "");

	const art = illustrate(mobile);
	const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
	let start = 0;
	const changes: number[] = [];
	scenes.forEach((scene, i) => {
		const exit = start + durations[i];
		const next = scenes[i + 1];
		changes.push(exit + transition * .5);
		tl.add(art[i].duration(durations[i]), start)
			.to(scene.querySelector(".copy"), { opacity: 0, duration: transition * .34 }, exit)
			.to(scene, { opacity: 0, scale: .78, y: -20, duration: transition * .62, ease: "sine.in" }, exit);
		if (!mobile) {
			// Crossfade a static soft copy instead of animating a blur filter.
			const soft = scene.querySelector(".soft")!;
			gsap.set(soft, { attr: { href: `#${scene.querySelector(".sharp > g")!.id}` } });
			tl.to(soft, { opacity: 1, duration: transition * .45 }, exit)
				.to(scene.querySelector(".sharp"), { opacity: 0, duration: transition * .45 }, exit);
		}
		if (next) {
			tl.from(next, { scale: .85, y: mobile ? 22 : 42, opacity: 0, duration: transition * .65, ease: "sine.out" }, exit + transition * .35);
		}
		start = exit + transition;
	});

	const total = start + closing;
	const travel = changes[1] + transition / 2;
	if (mobile) {
		tl.from(".trail-mask", { scaleX: 0, transformOrigin: "left center", duration: travel }, 0);
	} else {
		tl.fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%", duration: travel }, 0)
			.to(".glow", { xPercent: -38, yPercent: -12, opacity: .5, duration: travel / 2 }, 0)
			.to(".glow", { xPercent: -8, yPercent: 8, opacity: 1, duration: travel / 2 }, travel / 2)
			.to(".glow", { xPercent: -32, scale: 1.5, duration: total - travel }, travel)
			.to(".dust", { yPercent: -12, xPercent: 4, duration: total }, 0);
	}
	tl.to(".traveler", { motionPath: { path }, duration: travel }, 0)
		.to(".estimate-glow", { opacity: 1, duration: transition }, contact)
		.to(".estimate-glow", { opacity: 0, duration: transition }, travel - transition)
		.to([".intro", ".route"], { opacity: 0, y: -18, duration: transition * .6 }, start - transition)
		.from(".closing h3, .arches", { opacity: 0, scale: .86, y: 20, duration: transition * .7, ease: "power2.out" }, start - transition * .45)
		.from(".entrance", { opacity: 0, scale: .48, duration: closing * .68, ease: "back.out(1.85)" }, start - 1);

	gsap.set(stops, { opacity: .65 });
	stops.forEach((stop, i) => {
		tl.to(stop, { opacity: 1, duration: i ? 2 : 0 }, i ? changes[i - 1] - 1 : 0)
			.to(stop, { opacity: .65, duration: 2 }, changes[i] - 1);
	});

	const cards = [...scenes, endCard];
	let active = -1;
	function updateLinks() {
		const index = changes.filter(time => time <= tl.time()).length;
		if (index === active) return;
		active = index;
		cards.forEach((card, i) => card.toggleAttribute("data-active", i === index));
	}
	tl.eventCallback("onUpdate", updateLinks);
	updateLinks();

	const trigger = ScrollTrigger.create({
		trigger: root, animation: tl, pin: true, start: "top top",
		end: () => "+=" + root.offsetHeight * (mobile ? mobileVh : desktopVh) / 100,
		scrub, anticipatePin: 1, refreshPriority: 1,
	});

	// Keep both links in the native tab order. Focus reveals the corresponding frame.
	root.addEventListener("focusin", event => {
		const link = event.target as HTMLElement;
		if (!link.matches("a:focus-visible")) return;
		const finish = endCard.contains(link);
		window.scrollTo({ top: finish ? trigger.end : trigger.start, behavior: "instant" });
		trigger.update();
		trigger.getTween()?.progress(1);
		tl.progress(finish ? 1 : 0);
	}, { signal });

	if (!mobile) {
		const button = root.querySelector<HTMLElement>(".cta")!;
		const moveX = gsap.quickTo(button, "x", { duration: .35 });
		const moveY = gsap.quickTo(button, "y", { duration: .35 });
		button.addEventListener("pointermove", event => {
			if (event.pointerType !== "mouse") return;
			const box = button.parentElement!.getBoundingClientRect();
			moveX((event.clientX - box.left - box.width / 2) * .16);
			moveY((event.clientY - box.top - box.height / 2) * .24);
		}, { signal });
		button.addEventListener("pointerleave", () => { moveX(0); moveY(0); }, { signal });
	}

	const visibility = new IntersectionObserver(([entry]) => {
		root.toggleAttribute("data-in-view", entry.isIntersecting);
	});
	visibility.observe(root);
	refreshScrollLayout(root, signal, root.closest("dryza-process")?.querySelector(".process-viewport"));
	return () => {
		controller.abort();
		visibility.disconnect();
		root.removeAttribute("data-in-view");
		root.removeAttribute("data-pinned");
		cards.forEach(card => card.removeAttribute("data-active"));
	};
}

// Keep the host outside the element ScrollTrigger moves into its pin spacer.
class ProcessHost extends HTMLElement {
	private media?: gsap.MatchMedia;

	connectedCallback() {
		const root = this.querySelector<HTMLElement>(".process-stage")!;
		this.media = gsap.matchMedia(root);
		this.media.add(motionQueries, ({ conditions }) => {
			if (conditions?.reduced || conditions?.short) return;
			return animate(root, !!conditions?.mobile);
		});
	}

	disconnectedCallback() {
		this.media?.revert();
	}
}

if (!customElements.get("dryza-process")) customElements.define("dryza-process", ProcessHost);
