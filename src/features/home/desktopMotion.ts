import { gsap } from "../../shared/ui/scrollMotion";

const hero = document.querySelector<HTMLElement>("[data-hero]");
if (hero) {
	gsap.matchMedia().add("(min-width: 640px) and (prefers-reduced-motion: no-preference)", () => {
		gsap.to(".hero-copy", {
			y: -60,
			autoAlpha: 0,
			ease: "none",
			scrollTrigger: {
				trigger: hero,
				start: "top top",
				end: "60% top",
				scrub: 0.4,
			},
		});
	});
}

const section = document.querySelector<HTMLElement>("[data-who-section]");

if (section) {
	const visual = section.querySelector<HTMLElement>("[data-who-visual]");
	const stack = section.querySelector<HTMLElement>(".who-photo-stack");
	const cards = section.querySelectorAll<HTMLElement>("[data-who-card]");
	const titleLines = Array.from(section.querySelectorAll<HTMLElement>("[data-who-title] > span > span"));
	const copy = Array.from(section.querySelectorAll<HTMLElement>("[data-who-copy]"));
	const tag = section.querySelector<HTMLElement>("[data-who-tag]");

	gsap.matchMedia().add("(min-width: 760px) and (prefers-reduced-motion: no-preference)", () => {
		const sequence = gsap.timeline({
			scrollTrigger: {
				trigger: section,
				start: "top 90%",
				end: "center 35%",
				scrub: 0.8,
			},
		});

		// Las cubiertas se abren desde un centro común. Cada foto flota
		// por separado para que ese movimiento continúe al parar el scroll.
		if (visual && stack) {
			const fan = gsap.timeline({
				scrollTrigger: {
					trigger: visual,
					start: "top 98%",
					end: "center 30%",
					scrub: 0.55,
					invalidateOnRefresh: true,
					toggleClass: "is-floating",
				},
			});

			fan.from(stack, { opacity: 0, duration: 0.13, ease: "sine.out" }, 0)
				.from(cards, {
					x: (_, card) => (stack.clientWidth - card.offsetWidth) / 2 - card.offsetLeft,
					y: (_, card) => stack.clientHeight * 0.38 - card.offsetHeight / 2 - card.offsetTop,
					rotation: (i) => [-13, 11, -5][i],
					rotationX: -12,
					scale: 0.84,
					duration: 0.4,
					stagger: 0.035,
					ease: "sine.inOut",
				}, 0)
				.fromTo(stack.querySelectorAll(".who-reflection"),
					{ xPercent: -100 },
					{ xPercent: 100, duration: 0.25, stagger: 0.06, ease: "sine.inOut" },
					0.12,
				)
				.to(cards, {
					yPercent: (i) => [-26, -6, -17][i],
					rotation: (i) => [4, 3, -5][i],
					duration: 0.53,
					ease: "sine.inOut",
				}, 0.47);
		}

		sequence
			.fromTo(titleLines,
				{ yPercent: 125, rotationX: -32, opacity: 0 },
				{ yPercent: 0, rotationX: 0, opacity: 1, duration: 0.34, stagger: 0.06, ease: "power3.out" },
				0.08,
			)
			.to(titleLines, { y: -22, duration: 0.6, ease: "none" }, 0.4)
			.fromTo(copy,
				{ y: 54, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" },
				0.2,
			)
			.to(copy, { y: -18, duration: 0.4, ease: "none" }, 0.6)
			.fromTo(tag,
				{ x: 72, y: 64, rotation: 8, scale: 0.78, opacity: 0 },
				{ x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.5)" },
				0.3,
			)
			.to(tag, { y: -34, rotation: -2, duration: 0.4, ease: "none" }, 0.6);
	});
}
